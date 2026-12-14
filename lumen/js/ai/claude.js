// Claude API access, straight from the browser with the user's own key.
// The official SDK is loaded on demand (only needed while generating, i.e. online).
import { getSettings } from '../core/store.js';

const SDK_URL = 'https://esm.sh/@anthropic-ai/sdk';
// Models that support the server-side refusal fallback ("default" routing).
const FALLBACK_MODELS = new Set(['claude-opus-5-5', 'claude-sonnet-5-5']);

let sdkPromise;
const loadSdk = () => (sdkPromise ||= import(SDK_URL).then((m) => m.default || m.Anthropic));

async function client() {
  const { apiKey, model } = await getSettings();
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
export async function generateJSON({ system, content, schema, effort = 'medium', maxTokens = 32000, signal }) {
  const { Anthropic, c, model } = await client();
  let msg;
  try {
    msg = await stream(c, model, {
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content }],
      output_config: { effort, format: { type: 'json_schema', schema } },
    }, signal).finalMessage();
  } catch (e) { throw friendly(e, Anthropic); }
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

/** Quick check that the key works (tiny request). */
export async function testKey() {
  const { Anthropic, c, model } = await client();
  try {
    await c.messages.create({ model, max_tokens: 16, messages: [{ role: 'user', content: 'Reply with OK.' }], output_config: { effort: 'low' } });
    return true;
  } catch (e) { throw friendly(e, Anthropic); }
}
