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
  if (!apiKey) throw new Error('This needs a Claude API key. Add it in Settings, or use a free Claude chat instead.');
  if (!navigator.onLine) throw new Error('You are offline. Claude needs a connection.');
  let Anthropic;
  try { Anthropic = await loadSdk(); } catch { sdkPromise = null; throw new Error('The connection broke off. Try again.'); }
  return { Anthropic, c: new Anthropic({ apiKey, dangerouslyAllowBrowser: true }), model };
}

/** An error in words that say what to do. Also takes errors from other places (network, files); the original stays in .cause. */
export function friendlyError(e, Anthropic = null) {
  if (e?.friendly) return e;
  const raw = String(e?.message ?? e ?? '');
  const say = (text) => Object.assign(new Error(text, { cause: e }), { friendly: true });
  const is = (kind) => !!Anthropic?.[kind] && e instanceof Anthropic[kind];
  if (is('APIUserAbortError') || e?.name === 'AbortError') return say('Cancelled.');
  if (is('AuthenticationError') || e?.status === 401) return say('Claude did not accept your API key. Check it in Settings.');
  if (is('PermissionDeniedError') || e?.status === 403) return say('Your API key is not allowed to use this model. Choose another one in Settings.');
  if (/credit balance|billing|spend limit/i.test(raw)) return say('Your Anthropic account has no credit left. Top it up at console.anthropic.com, then try again.');
  if (is('RateLimitError') || e?.status === 429) return say('Too many requests in a short time. Wait a minute and try again.');
  if (e?.status === 413 || /prompt is too long|too large|maximum.*tokens/i.test(raw)) return say('This is too much material at once. Use one chapter instead of the whole book.');
  if (e?.status >= 500 || /overloaded/i.test(raw)) return say('Claude is overloaded right now. Try again in a few minutes.');
  if (is('APIConnectionError') || /failed to fetch|networkerror|load failed|network request/i.test(raw)) {
    return say(navigator.onLine ? 'The connection to Claude broke off. Try again.' : 'You are offline. Try again when you are connected.');
  }
  if (is('BadRequestError') || e?.status === 400) return say('Claude could not work with this material. Try a smaller part of it, or paste the text.');
  if (e instanceof SyntaxError || /JSON/.test(raw)) return say('The answer was not complete. Try again.');
  if (e instanceof TypeError || e instanceof ReferenceError || !raw) return say('Something went wrong in Lumen. Your material is still here, try again.');
  return e instanceof Error ? e : new Error(raw);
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
  } catch (e) { throw friendlyError(e, Anthropic); }
  recordUsage(msg.model || model, msg.usage, label);
  if (msg.stop_reason === 'refusal') throw new Error('Claude declined to process this material.');
  if (msg.stop_reason === 'max_tokens') throw new Error('The answer was too long and was cut off. Try with less material at once.');
  try { return { data: JSON.parse(textOf(msg)), usage: msg.usage }; } catch { throw new Error('Claude’s answer was not complete. Try again.'); }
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

  onStep?.('The page cannot be read directly. Claude fetches it…');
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
      if (out.length < 200) throw new Error('This page could not be read. Copy its text and add it with “Paste text”.');
      const [first, ...rest] = out.split('\n');
      return { title: first.replace(/^#+\s*/, '').slice(0, 140), text: rest.join('\n').trim() };
    }
    throw new Error('Reading the page took too long. Copy its text and add it with “Paste text”.');
  } catch (e) { throw friendlyError(e, Anthropic); }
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
  } catch (e) { throw friendlyError(e, Anthropic); }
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
  if (!out.length) throw new Error('Claude found no good source for this Lernziel. Try again, or add your own material.');
  return out;
}

/** Quick check that the key works (tiny request). */
export async function testKey() {
  const { Anthropic, c, model } = await client();
  try {
    await c.messages.create({ model, max_tokens: 16, messages: [{ role: 'user', content: 'Reply with OK.' }], output_config: { effort: 'low' } });
    return true;
  } catch (e) { throw friendlyError(e, Anthropic); }
}
