// Mark it in the text: tap the pieces you are looking for, a highlighter runs over them, then Check.
import { exercise, h, rich } from './kit.js';
import { langOf, piece, plainPiece, tappable, wipe, showNote } from './spot.js';

const EDGE = '[\\s.,;:!?«»„“”"()…–—]*'; // spaces and punctuation at the ends of a piece are not highlighted
const cut = (p) => p.match(new RegExp(`^(${EDGE})([^]*?)(${EDGE})$`)).slice(1);
const wordy = (p) => /[\p{L}\p{N}]/u.test(p);

export default exercise({
  id: 'mark', name: 'Mark it in the text', icon: 'text', blurb: 'Take the highlighter and find them all',

  play(stage, t, ctx) {
    const lang = langOf(ctx), all = t.hits.length, on = new Set(), done = new Set(), els = {}, ink = {};
    let misses = 0;
    const text = h('div', { class: 'card', lang, style: { fontSize: '1.2rem', lineHeight: '2.75rem', whiteSpace: 'pre-line', overflowWrap: 'break-word', padding: '.6rem 1.15rem' } },
      t.parts.map((p, i) => {
        if (!wordy(p)) return p;
        const [a, b, c] = cut(p);
        els[i] = piece(i, rich(b), { paddingBlock: '.25em', hyphens: /\S{17}/.test(b) ? 'auto' : 'manual' }, { 'aria-pressed': 'false' }); ink[i] = wipe(els[i], 'var(--accent)');
        return [a, els[i], c];
      }));
    const count = h('p', { class: 'small muted', 'aria-live': 'polite' });
    const check = h('button', { class: 'btn primary', onclick: test }, 'Check');
    const show = h('button', { class: 'btn ghost', onclick: () => { ctx.slip(); finish(); } }, 'Show me');
    const row = h('div', { class: 'btn-row' }, show, check);
    const paint = () => { count.textContent = `${all} to find · ${on.size + done.size} marked${done.size ? `, ${done.size} of them right` : ''}`; };
    const set = (i, yes) => { if (yes) on.add(i); else on.delete(i); els[i].setAttribute('aria-pressed', String(yes)); els[i].style.color = yes ? 'var(--accent-ink)' : ''; ink[i](yes); };
    const lock = (i) => { on.delete(i); done.add(i); plainPiece(els[i]); els[i].style.color = 'var(--accent-ink)'; ink[i](); els[i].style.textDecoration = 'underline 3px'; els[i].style.textUnderlineOffset = '.2em'; }; // underlined = found, without moving the text

    tappable(text, (i) => { set(i, !on.has(i)); ctx.say(); paint(); });
    function test() {
      const n = on.size + done.size;
      if (n !== all) { ctx.say(null, n ? `There are ${all} to find, you have marked ${n}.` : 'Tap the places in the text first.'); return showNote(stage); }
      const wrong = [...on].filter((i) => !t.hits.includes(i));
      [...on].filter((i) => t.hits.includes(i)).forEach(lock);
      if (!wrong.length) return finish();
      wrong.forEach((i) => { set(i, false); plainPiece(els[i]); Object.assign(els[i].style, { textDecoration: 'line-through 2px var(--bad)', color: 'var(--muted)' }); });
      const before = misses; misses += wrong.length; paint();
      const note = `${wrong.length > 1 ? `${wrong.length} of your marks do` : 'One of your marks does'} not belong here (crossed out). ${t.why}`;
      if (!before && wrong.length === 1) ctx.say(false, note); else ctx.slip(note); // one single miss is free
      showNote(stage);
    }
    function finish() {
      [...on].forEach((i) => { if (!t.hits.includes(i)) set(i, false); });
      t.hits.forEach((i) => { if (!done.has(i)) lock(i); });
      Object.values(els).forEach(plainPiece);
      count.textContent = all > 2 ? `All ${all} places` : all > 1 ? 'Both places' : 'The place'; row.remove();
      ctx.done(true, t.end);
    }
    paint();
    stage.append(h('p', { class: 'ex-goal', lang }, rich(t.goal)), count, text, row);
  },

  verify(t) {
    const bad = [];
    if (!t.goal || !t.why || !t.end) bad.push('goal, why or end missing');
    if (!t.hits?.length || new Set(t.hits).size !== t.hits.length) bad.push('hits missing or twice');
    (t.hits || []).forEach((i) => { if (!wordy(t.parts?.[i] || '')) bad.push(`hit ${i} is no word`); });
    if ((t.parts || []).filter(wordy).length <= (t.hits || []).length) bad.push('nothing wrong to tap');
    (t.parts || []).forEach((p) => { if ((p.match(/\*/g) || []).length % 2 || (p.match(/\$/g) || []).length % 2) bad.push(`markup runs across pieces: ${p}`); });
    return bad;
  },
});
