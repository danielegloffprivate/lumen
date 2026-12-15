// Token usage of your API key, per month — so you see what generating costs.
// Stored on this device only (kv 'usage'): { 'YYYY-MM': { calls, input, output, cacheRead, cacheWrite, searches, usd, byLabel: { label: usd } } }
import { db } from './db.js';

// $ per million tokens: input, output, cache read. Cache writes (5-minute) cost 1.25× input.
const PRICES = {
  'claude-opus-5-5': [4, 20, 0.2],
  'claude-sonnet-5-5': [2, 10, 0.1],
  'claude-haiku-5-5': [0.1, 0.5, 0.01],
};
const SEARCH_USD = 10 / 1000;

const month = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

export function costOf(model, u = {}) {
  const [inp, out, read] = PRICES[model] || PRICES['claude-opus-5-5'];
  const searches = u.server_tool_use?.web_search_requests || 0;
  return ((u.input_tokens || 0) * inp + (u.output_tokens || 0) * out + (u.cache_read_input_tokens || 0) * read
    + (u.cache_creation_input_tokens || 0) * inp * 1.25) / 1e6 + searches * SEARCH_USD;
}

let queue = Promise.resolve();
/** Add one response's usage to this month's total (serialised, so parallel calls don't overwrite each other). */
export function recordUsage(model, u, label = '') {
  if (!u) return;
  queue = queue.then(async () => {
    const r = (await db.get('kv', 'usage'))?.value || {};
    const m = r[month()] ||= { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, searches: 0, usd: 0, byLabel: {} };
    const usd = costOf(model, u);
    m.calls++;
    m.input += u.input_tokens || 0;
    m.output += u.output_tokens || 0;
    m.cacheRead += u.cache_read_input_tokens || 0;
    m.cacheWrite += u.cache_creation_input_tokens || 0;
    m.searches += u.server_tool_use?.web_search_requests || 0;
    m.usd += usd;
    const key = label || 'other';
    m.byLabel[key] = (m.byLabel[key] || 0) + usd;
    await db.put('kv', { key: 'usage', value: r });
  }).catch(() => {});
  return queue;
}

export async function getUsage() {
  const r = (await db.get('kv', 'usage'))?.value || {};
  return { thisMonth: r[month()] || null, months: r };
}

/** Rough price of finding sources and writing blocks for one Lernziel (for the confirm dialog). */
export function lernzielEstimate(model) {
  const [inp, out, read] = PRICES[model] || PRICES['claude-opus-5-5'];
  // ~4 searches, ~60k tokens read while searching, ~3 blocks: 40k cached reads each, ~14k output incl. thinking each, + checks.
  const usd = (60000 * inp + 30000 * inp * 1.25 + 3 * 40000 * read + 4000 * out + 3 * 16000 * out) / 1e6 + 4 * SEARCH_USD;
  return usd;
}
