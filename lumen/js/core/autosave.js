// Keeps half-finished work safe while you type or tap (see drafts.js for where it is stored).
//   const saver = autosave('exam:lb:42', () => state);  root.append(saver.note);
//   saver.now();   after a tap          saver.soon();   while typing: at once, then every 0.4 s
//   saver.stop();  leaving the screen   saver.clear();  finished: the draft goes away
import { h } from './ui.js';
import { saveDraft, clearDraft } from './drafts.js';

export function autosave(key, read) {
  let timer = 0, at = 0, off = false, last = Promise.resolve(true);

  const again = h('button', { class: 'btn', type: 'button', onclick: () => now() }, 'Try again');
  const note = h('div', { class: 'save-note', role: 'alert', hidden: true },
    h('p', null, 'Your last answers could not be saved on this device. They are still here: keep Lumen open and try again.'), again);

  function now() {
    clearTimeout(timer); timer = 0; at = Date.now();
    if (off) return last;
    last = (async () => {
      try { await saveDraft(key, read()); note.hidden = true; return true; } catch (e) { console.error(e); note.hidden = off; return false; }
    })();
    return last;
  }
  const flush = () => { if (timer) now(); };
  const hide = () => { if (document.hidden) flush(); };
  document.addEventListener('visibilitychange', hide);
  window.addEventListener('pagehide', flush);
  const quit = () => {
    off = true; note.hidden = true;
    document.removeEventListener('visibilitychange', hide);
    window.removeEventListener('pagehide', flush);
  };
  return {
    note,
    now,
    soon: () => {
      const wait = at + 400 - Date.now();
      if (wait <= 0) now(); else timer ||= setTimeout(now, wait);
    },
    stop: () => { flush(); quit(); return last; },
    // Waits for a save that is still running, so it can't bring the draft back.
    clear: async () => { clearTimeout(timer); timer = 0; quit(); await last; await clearDraft(key); },
  };
}
