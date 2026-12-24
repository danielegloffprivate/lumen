// The clock of a trial exam. A tap changes how it looks: minutes left, a bar without numbers, hidden.
// It never blocks anything: when the time is over it says so once and counts on.
// It stands still while you are away: another screen, another app, the phone locked.
import { h } from '../core/ui.js';

const LOOKS = ['time', 'bar', 'off'], KEY = 'lumen-exam-clock';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

/**
 * @param used   exam time already on the clock (ms)
 * @param limit  minutes; 0 = no limit, the clock only counts
 * @param told   names of the notices already shown (kept in the draft)
 * @param where  () => a sentence that says where you are
 * @param away   () => called when the clock stops because you left: save it
 */
export function examClock({ used = 0, limit = 0, told = [], where = () => '', away = () => {} }) {
  let from = document.hidden ? 0 : Date.now(), lock = null, stopped = false; // from: 0 = standing still
  const time = () => used + (from ? Date.now() - from : 0);
  // The screen stays on while the clock runs, so that working on paper doesn't lock the phone and stop the clock.
  async function stayOn() {
    if (!limit || document.hidden || stopped) return;
    try { const l = await navigator.wakeLock?.request('screen'); if (stopped) l?.release(); else lock = l; } catch { /* low battery or an old phone */ }
  }
  const seen = () => {
    if (document.hidden) { used = time(); from = 0; away(); } else { from ||= Date.now(); paint(); stayOn(); }
  };
  let look = LOOKS.includes(read()) ? read() : 'time';
  const el = h('button', { class: 'btn exam-count num', onclick: () => {
    look = LOOKS[(LOOKS.indexOf(look) + 1) % LOOKS.length];
    try { localStorage.setItem(KEY, look); } catch { /* storage blocked */ }
    paint();
  } });
  let shown = 0; // when the last notice came
  const note = h('p', { class: 'exam-notice', role: 'status' });

  const NOTICES = [
    ['over', () => time() >= limit * 60000, () => 'The time is over. Finish your sentence and hand in, or go on without the clock.'],
    ['last', () => limit > 20 && time() >= (limit - 10) * 60000, () => `10 minutes left. ${where()}`],
    ['half', () => time() >= limit * 30000, () => `Half of the time is over. ${where()}`],
  ];

  function paint() {
    const min = Math.floor(time() / 60000), left = limit - min, over = limit && left <= 0;
    const text = !limit ? `${min} min` : over ? `${-left} min over` : `${left} min left`;
    el.setAttribute('aria-label', `${look === 'off' ? 'Clock hidden' : text}. Change how the clock looks`);
    if (look === 'off') el.replaceChildren('Clock');
    else if (look === 'bar' && limit) el.replaceChildren(h('span', { class: 'bar' }, h('i', { style: { width: `${Math.min(100, (time() / (limit * 600)))}%` } })));
    else el.replaceChildren(text);
    if (!limit) return;
    const i = NOTICES.findIndex(([, due]) => due());
    if (i < 0 || told.includes(NOTICES[i][0])) return;
    told.push(...NOTICES.slice(i).map(([name]) => name).filter((x) => !told.includes(x))); // never an older one after a newer one
    note.textContent = NOTICES[i][2]();
    shown = Date.now();
  }
  paint();
  const timer = setInterval(paint, 1000);
  document.addEventListener('visibilitychange', seen);
  stayOn();
  return {
    el, note, used: time,
    /** On to the next task: a notice you had time to read goes away. */
    quiet: () => { if (Date.now() - shown > 5000) note.textContent = ''; paint(); },
    stop: () => { stopped = true; clearInterval(timer); document.removeEventListener('visibilitychange', seen); lock?.release().catch(() => {}); },
  };
}
