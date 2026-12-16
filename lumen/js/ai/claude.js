// Claude API access, straight from the browser with the user's own key.
// The official SDK ships with the app and is loaded on demand (the API itself needs a connection).
import { getSettings } from '../core/store.js';
import { recordUsage } from '../core/usage.js';

// Stored with the app (esm.sh browser bundle of @anthropic-ai/sdk 1.21.0), so nothing loads from a CDN.
const SDK_URL = new URL('../../vendor/anthropic/sdk.mjs', import.meta.url).href;
// Models that support the server-side refusal fallback ("default" routing).
const FALLBACK_MODELS = new Set(['claude-opus-5-5', 'claude-sonnet-5-5']);

let sdkPromise;
const loadSdk = () => (sdkPromise ||= import(SDK_URL).then((m) => m.default || m.Anthropic));

// task 'small' = short checks and grading; it may use the cheaper model chosen in Settings.
async function client(task = 'main') {
  const { apiKey, model: main, smallModel } = await getSettings();
  const model = task === 'small' && smallModel ? smallModel : main;
  if (!apiKey) throw new Error('Add your Anthropic API key in Settings first (or use the free “Import pack” route).');
  if (!navigator.onLine) throw new Error('You are offline. Generating new blocks needs an internet connection.');
  let Anthropic;
  try { Anthropic = await loadSdk(); } catch { sdkPromise = null; throw new Error('Could not load the Anthropic SDK. Check your connection.'); }
  return { Anthropic, c: new Anthropic({ apiKey, dangerouslyAllowBrowser: true }), model };
}

function friendly(e, Anthropic) {
  if (!Anthropic || !(e instanceof Error)) return e;
  if (e instanceof Anthropic.AuthenticationError) return new Error('Your API key was rejected. Check it in Settings.');
  if (e instanceof Anthropic.PermissionDeniedError) return new Error('Your API key is not allowed to do this (permission denied).');
  if (e instanceof Anthropic.RateLimitError) return new Error('Rate limit reached. Wait a minute and try again.');
  if (e instanceof Anthropic.BadRequestError) return new Error(`The API rejected the request: ${e.message}`);
  if (e instanceof Anthropic.APIUserAbortError) return new Error('Cancelled.');
  if (e instanceof Anthropic.APIConnectionError) return new Error('Network problem while talking to Claude.');
  return e;
}

function stream(c, model, params, signal) {
  if (FALLBACK_MODELS.has(model)) {
    return c.beta.messages.stream({ ...params, model, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }, { signal });
  }
  return c.messages.stream({ ...params, model }, { signal });
}

const textOf = (msg) => msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');

/** Ask Claude for JSON matching `schema`. `content` is the user-message content array. */
export async function generateJSON({ system, content, schema, effort = 'medium', maxTokens = 32000, signal, task = 'main', label = '' }) {
  const { Anthropic, c, model } = await client(task);
  let msg;
  try {
    msg = await stream(c, model, {
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content }],
      output_config: { effort, format: { type: 'json_schema', schema } },
    }, signal).finalMessage();
  } catch (e) { throw friendly(e, Anthropic); }
  recordUsage(msg.model || model, msg.usage, label);
  if (msg.stop_reason === 'refusal') throw new Error('Claude declined to process this material.');
  if (msg.stop_reason === 'max_tokens') throw new Error('The answer was too long and got cut off.');
  try { return { data: JSON.parse(textOf(msg)), usage: msg.usage }; } catch { throw new Error('Claude returned malformed JSON.'); }
}

/** Get the readable text of a web page. Tries the browser first, then Claude's web-fetch tool. */
export async function fetchUrlText(url, { signal, onStep } = {}) {
  try {
    const res = await fetch(url, { signal });
    if (res.ok && /html|text/.test(res.headers.get('content-type') || '')) {
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      doc.querySelectorAll('script,style,noscript,nav,footer,header,aside,form,svg').forEach((n) => n.remove());
      const main = doc.querySelector('article, main') || doc.body;
      const text = (main?.innerText || main?.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
      if (text.length > 800) return { title: doc.title || url, text };
    }
  } catch { /* usually CORS — fall through to Claude */ }

  onStep?.('Page blocks direct access — asking Claude to fetch it…');
  const { Anthropic, c, model } = await client();
  const messages = [{ role: 'user', content: `Fetch ${url} and reply with the page title on the first line, then the complete main text of the page (the article/transcript itself, verbatim, without menus, ads or comments). Plain text only.` }];
  const tools = [{ type: 'web_fetch_20260318', name: 'web_fetch', max_uses: 3 }];
  try {
    for (let turn = 0; turn < 5; turn++) {
      const msg = await stream(c, model, { max_tokens: 64000, messages, tools, output_config: { effort: 'low' } }, signal).finalMessage();
      recordUsage(msg.model || model, msg.usage, 'fetch page');
      if (msg.stop_reason === 'pause_turn') { messages.push({ role: 'assistant', content: msg.content }); continue; }
      if (msg.stop_reason === 'refusal') throw new Error('Claude declined to fetch this page.');
      const out = textOf(msg).trim();
      if (out.length < 200) throw new Error('Could not read that page. Copy its text and use “Paste text” instead.');
      const [first, ...rest] = out.split('\n');
      return { title: first.replace(/^#+\s*/, '').slice(0, 140), text: rest.join('\n').trim() };
    }
    throw new Error('Fetching the page took too long.');
  } catch (e) { throw friendly(e, Anthropic); }
}

/**
 * Search the web for the best teaching sources on one Lernziel and read them.
 * Claude searches, fetches the candidates (web fetch returns the page text, so nothing has to be
 * written out again), and names the best 1–3. Returns [{ url, title, text?, pdfBase64?, why }].
 */
export async function findSources({ subjectName, lernziel, language = 'German', signal, onStep = () => {} }) {
  const { Anthropic, c, model } = await client();
  const tools = [
    { type: 'web_search_20250305', name: 'web_search', max_uses: 4 },
    // Page text is capped: enough for a chapter, without paying for a whole site.
    { type: 'web_fetch_20250910', name: 'web_fetch', max_uses: 4, max_content_tokens: 25000 },
  ];
  const prompt = `Find the best sources for a Swiss Matura candidate to learn this Lernziel in "${subjectName}":
"${lernziel.text}"${lernziel.area ? ` (area: ${lernziel.area})` : ''}

Requirements for a source:
- It TEACHES the Lernziel at Gymnasium/Matura level: clear explanations${/mathe|physik|chemie|wirtschaft|informatik/i.test(subjectName) ? ', worked examples with complete solutions, exercises' : ', examples, the key facts and terms'}.
- Reliable and correct: textbooks or scripts of schools and universities, educational sites (e.g. serlo.org, LEIFIphysik, Wikipedia for factual overviews), official or museum sites. No forums, no ads-heavy pages, no AI-generated content farms.
- In ${language} (the language of the exam), unless nothing good exists.
- Readable as text (an HTML page or a PDF), not a video.

Search (at most 4 searches), then fetch your 2–4 best candidates with web_fetch to check that they really cover the Lernziel. Pick the 1–3 best fetched pages that together cover the whole Lernziel, best first.
Reply with ONLY this JSON, no other text: {"sources":[{"url":"…","title":"…","why":"one sentence"}]}`;
  const messages = [{ role: 'user', content: prompt }];
  const fetched = new Map();
  let answer = '';
  try {
    for (let turn = 0; turn < 6; turn++) {
      onStep(turn ? 'Still searching…' : 'Searching the web for the best sources…');
      const msg = await stream(c, model, { max_tokens: 16000, messages, tools, output_config: { effort: 'medium' } }, signal).finalMessage();
      recordUsage(msg.model || model, msg.usage, 'find sources');
      for (const b of msg.content) {
        if (b.type !== 'web_fetch_tool_result' || b.content?.type !== 'web_fetch_result') continue;
        const doc = b.content.content;
        const src = doc?.source || {};
        const page = { url: b.content.url, title: doc?.title || b.content.url };
        if (src.type === 'base64' && src.media_type === 'application/pdf') page.pdfBase64 = src.data;
        else if (typeof src.data === 'string') page.text = src.data;
        if (page.pdfBase64 || (page.text || '').length > 600) fetched.set(page.url, page);
      }
      if (msg.stop_reason === 'pause_turn') { messages.push({ role: 'assistant', content: msg.content }); continue; }
      if (msg.stop_reason === 'refusal') throw new Error('Claude declined to search for this.');
      answer = textOf(msg);
      break;
    }
  } catch (e) { throw friendly(e, Anthropic); }
  let picks = [];
  try { picks = JSON.parse(answer.slice(answer.indexOf('{'), answer.lastIndexOf('}') + 1)).sources || []; } catch { /* use what was fetched */ }
  const norm = (u) => String(u || '').replace(/[#?].*$/, '').replace(/\/$/, '');
  const out = [];
  for (const p of picks.slice(0, 3)) {
    let page = fetched.get(p.url) || [...fetched.values()].find((f) => norm(f.url) === norm(p.url));
    if (!page) {
      try { onStep(`Reading ${p.title || p.url}…`); page = { url: p.url, ...(await fetchUrlText(p.url, { signal })) }; } catch { continue; }
    }
    out.push({ ...page, title: p.title || page.title, why: p.why || '' });
  }
  if (!out.length) out.push(...[...fetched.values()].slice(0, 2).map((f) => ({ ...f, why: '' })));
  if (!out.length) throw new Error('No usable source found for this Lernziel.');
  return out;
}

/** Quick check that the key works (tiny request). */
export async function testKey() {
  const { Anthropic, c, model } = await client();
  try {
    await c.messages.create({ model, max_tokens: 16, messages: [{ role: 'user', content: 'Reply with OK.' }], output_config: { effort: 'low' } });
    return true;
  } catch (e) { throw friendly(e, Anthropic); }
}
