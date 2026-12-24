// The last line of defence: an error nobody caught is noted on this device and shown once, in plain words.
// Only the message and the place in the code are kept, never answers, keys or other content.
import { toast } from './ui.js';

const KEY = 'lumen-errors', KEEP = 20, QUIET = 30e3;
let lastShown = 0;

/** Error text without anything the learner typed (browsers quote it in some messages) and without keys. */
export const tidy = (text) => String(text || 'unknown')
  .replace(/sk-ant-[\w-]+|eyJ[\w.-]+|sb_\w+/g, '[key]').replace(/"[^"]*"|“[^”]*”/g, '"…"').slice(0, 300);

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

/** The noted errors as text, for a "Copy error report" button. */
export const errorReport = () => read().map((e) => `${e.at} ${e.page} ${e.text}${e.where ? ` (${e.where})` : ''}`).join('\n');

/** quiet: the screen already says what is wrong, so only note it. */
export function noteError(err, { where = '', quiet = false } = {}) {
  if (err?.name === 'AbortError') return; // cancelled on purpose
  const page = (location.hash.slice(1) || '/').split('/').slice(0, 2).join('/').split('?')[0] || '/';
  const place = where || /[\w.-]+\.m?js[^\s)]*?:\d+:\d+/.exec(err?.stack || '')?.[0] || '';
  const list = [...read(), { at: new Date().toISOString(), page, text: tidy(err?.message || err), where: place }];
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(-KEEP))); } catch { /* storage full: still show it */ }
  const offline = err instanceof TypeError && /fetch|load failed|network/i.test(err.message); // the screens tell about that themselves
  if (quiet || offline || Date.now() - lastShown < QUIET) return;
  lastShown = Date.now();
  const storage = /Quota|InvalidState|TransactionInactive|UnknownError/.test(err?.name || '') || /indexed ?db|quota/i.test(err?.message || '');
  toast(storage ? 'This could not be saved on your device. Free some space or reload Lumen, then try again.'
    : 'Something did not work. If a button stays stuck, reload Lumen. Your progress is saved.', 'bad');
}

export function setupErrors() {
  window.addEventListener('error', (e) => {
    if (!e.message || /ResizeObserver loop/.test(e.message)) return;
    noteError(e.error || e.message, { where: e.filename ? `${e.filename.split('/').pop()}:${e.lineno}:${e.colno}` : '' });
  });
  window.addEventListener('unhandledrejection', (e) => noteError(e.reason));
}
