// One line on Home that says once that there are looks to choose from. Closed, or Settings opened: it never comes back.
import { h } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { currentLook } from '../core/look.js';

const KEY = 'lumen-look-news';
export const seenLookNews = () => { try { localStorage.setItem(KEY, 'seen'); } catch { /* storage blocked */ } };

/** The line, or null when it has been seen. For someone who has set Lumen up; a first day has enough to look at. */
export function lookNews() {
  try { if (localStorage.getItem(KEY) || currentLook() !== 'night') return null; } catch { return null; } // storage blocked: it would come back every time
  const el = h('div', { class: 'look-news' },
    h('a', { href: '#/settings?open=look', onclick: seenLookNews }, h('b', null, 'New:'), ' choose a look in Settings'),
    h('button', { class: 'iconbtn', 'aria-label': 'Close this note', onclick: () => { seenLookNews(); el.remove(); } }, icon('close', 20)));
  return el;
}
