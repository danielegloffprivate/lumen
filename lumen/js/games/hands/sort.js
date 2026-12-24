// Sort the cards: one card at a time lies on a small pile. Tap a box (or drag the card there) and it flies in; at the end the boxes open.
import { exercise, h, rich, shuffle, vibrate, feedbackBox, langFor, wayOut } from './kit.js';
import { calm } from '../../core/motion.js';

/* ---- shared with timeline.js ---- */
/** Texts of the task: right language for the hyphens, and no word ever leaves its tile */
export const words = (option) => ({ lang: langFor(option), style: { hyphens: 'auto', webkitHyphens: 'auto', overflowWrap: 'anywhere', minWidth: 0 } });
export const longest = (list) => Math.max(...list.map((t) => (/\$/.test(t) ? 99 : Math.max(...t.split(/[\s–-]+/).map((w) => w.length)))));
/** All cards in one grid cell, only one visible: the pile keeps its size, whatever the card says. */
export const pile = (cards) => h('div', { style: { display: 'grid' } }, cards.map((c) => { c.style.gridArea = '1 / 1'; c.style.visibility = 'hidden'; return c; }));
/** Dragging as an extra. find(element under the finger) → target or null, drop(target) */
export function drag(card, find, drop) {
  let start = null, over = null, was = '';
  const target = (e) => { const x = document.elementFromPoint(e.clientX, e.clientY); return x && find(x); };
  const mark = (x) => { if (x === over) return; if (over) over.style.background = was; over = x; if (x) { was = x.style.background; x.style.background = 'var(--float)'; } };
  const stop = () => { start = null; mark(null); card.style.transform = card.style.pointerEvents = card.style.zIndex = ''; };
  Object.assign(card.style, { touchAction: 'none', cursor: 'grab', userSelect: 'none', webkitUserSelect: 'none' });
  card.addEventListener('pointerdown', (e) => { if (e.button) return; start = [e.clientX, e.clientY]; card.setPointerCapture(e.pointerId); });
  card.addEventListener('pointermove', (e) => {
    if (!start) return;
    const x = e.clientX - start[0], y = e.clientY - start[1];
    if (!card.style.zIndex && Math.hypot(x, y) < 6) return;
    Object.assign(card.style, { transform: `translate(${x}px, ${y}px) scale(.9)`, pointerEvents: 'none', zIndex: 5 });
    mark(target(e));
  });
  card.addEventListener('pointerup', (e) => { const to = start && card.style.zIndex ? target(e) : null; if (to) drop(to); stop(); });
  card.addEventListener('pointercancel', stop);
}

/** A copy of the card flies into the box; the exercise itself goes on at once. */
function fly(card, box) {
  if (calm()) return;
  const a = card.getBoundingClientRect(), b = box.getBoundingClientRect(), copy = card.cloneNode(true);
  Object.assign(copy.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: 0, zIndex: 20, pointerEvents: 'none', transform: '', visibility: 'visible' });
  copy.setAttribute('aria-hidden', 'true');
  document.body.append(copy);
  const to = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.25)`;
  copy.animate([{ transform: 'none', opacity: 1 }, { opacity: 0.9, offset: 0.7 }, { transform: to, opacity: 0 }], { duration: 250, easing: 'ease-in' }).finished.catch(() => {}).then(() => copy.remove());
  box.animate([{ transform: 'none' }, { transform: 'scale(1.03)' }, { transform: 'none' }], { duration: 200, delay: 170 });
}

export default exercise({
  id: 'sort', name: 'Sort the cards', icon: 'cards', blurb: 'Every card into the right box',

  play(stage, t, ctx) {
    const text = words(ctx.option), cards = shuffle(t.cards.map(([s, box, hint]) => ({ s, box, hint, tries: 0 })));
    const two = t.boxes.length !== 3 && longest(t.boxes) <= 13; // long names get the whole width
    let at = 0, slips = 0;
    const els = cards.map((c) => h('div', { class: 'card', style: { position: 'relative', margin: 0, display: 'grid', placeItems: 'center', minHeight: '6rem', textAlign: 'center', fontSize: 'var(--t-l)', lineHeight: 1.4, background: 'var(--card-2)' } }, h('div', text, rich(c.s))));
    const under = [8, 4].map((d) => h('div', { 'aria-hidden': 'true', style: { gridArea: '1 / 1', background: 'var(--card)', boxShadow: 'var(--lift-s)', transform: `translateY(${d}px) scaleX(${1 - d / 160})` } }));
    const heap = pile(els); heap.prepend(...under); heap.setAttribute('aria-live', 'polite');
    // question and hints stand right between card and boxes, so nobody has to scroll for them
    const note = h('div', { class: 'small', 'aria-live': 'polite', style: { margin: '1rem 0 .5rem', minHeight: '1.6em' } });
    const say = (s) => note.replaceChildren(h('span', { class: 'muted' }, rich(s)));
    const boxes = t.boxes.map((b, i) => {
      const inside = h('span', { 'aria-hidden': 'true', style: { display: 'flex', gap: '4px', height: '6px', marginTop: '.55rem' } });
      const el = h('button', { class: 'option', 'data-box': i, style: { marginTop: 0 }, onclick: () => choose(i) }, h('b', { ...text, style: { ...text.style, display: 'block' } }, rich(b)), inside);
      return { el, inside };
    });
    const show = wayOut('Show me the box', () => {
      const c = cards[at];
      slips += 2; c.tries++; ctx.slip(); put();
      if (at < cards.length) note.replaceChildren(feedbackBox(null, `«${c.s}» belongs in «${t.boxes[c.box]}»`.replace(/[*$]/g, ''), '', c.hint, text.lang));
    });
    els.forEach((el) => drag(el, (x) => x.closest('[data-box]:not(:disabled)'), (x) => choose(+x.dataset.box)));

    function choose(i) {
      const c = cards[at];
      if (!c) return;
      if (i === c.box) { vibrate(10); return put(); }
      c.tries++;
      boxes[i].el.disabled = true; boxes[i].el.classList.add('wrong');
      if (!calm()) els[at].animate([0, -7, 6, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 240 });
      if (++slips === 1) vibrate(25); else ctx.slip(); // one miss is free
      note.replaceChildren(feedbackBox(false, 'Not in there', '', c.hint, text.lang));
    }
    function put() {
      const { box } = cards[at];
      fly(els[at], boxes[box].el);
      boxes[box].inside.append(h('i', { style: { width: '14px', background: 'var(--accent)' } }));
      els[at++].style.visibility = 'hidden';
      deal();
    }
    function deal() {
      if (at === cards.length) return open();
      boxes.forEach(({ el }, i) => { const n = boxes[i].inside.children.length; el.disabled = false; el.classList.remove('wrong'); el.setAttribute('aria-label', `${t.boxes[i].replace(/[*$]/g, '')}, ${n} ${n === 1 ? 'card' : 'cards'} inside`); });
      els[at].style.visibility = '';
      const left = cards.length - at;
      under[0].style.visibility = left > 2 ? '' : 'hidden'; under[1].style.visibility = left > 1 ? '' : 'hidden';
      say(left > 1 ? `Which box? ${left} cards left` : 'Which box? The last card');
    }
    /** the end: every box shows what is in it */
    function open() {
      const wide = t.boxes.length === 3 || longest([...t.boxes, ...t.cards.map((c) => c[0])]) > 13;
      stage.replaceChildren(goal, h('div', { style: { display: 'grid', gridTemplateColumns: wide ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', gap: '.75rem' } }, t.boxes.map((b, i) => h('div', { class: 'card fade-in', 'data-open': i, style: { margin: 0, padding: '.85rem .9rem' } },
        h('b', { ...text, style: { ...text.style, display: 'block', color: 'var(--accent)', marginBottom: '.3rem' } }, rich(b)),
        h('ul', { style: { listStyle: 'none', margin: 0, padding: 0 } }, cards.filter((c) => c.box === i).map((c) => h('li', { style: { padding: '.4rem 0', borderTop: '1px solid var(--line)', lineHeight: 1.4 } },
          h('div', text, rich(c.s)), c.tries ? h('div', { class: 'small muted' }, 'Look at this one again') : null)))))));
      ctx.done(true, t.end);
    }
    const goal = h('p', { class: 'ex-goal', ...text }, rich(t.goal));
    stage.append(goal, heap, note, h('div', { style: { display: 'grid', gridTemplateColumns: two ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)', gap: '.75rem', marginTop: 0 } }, boxes.map((b) => b.el)), show);
    deal();
  },

  verify(t) {
    const bad = [];
    if (!t.goal || !t.end) bad.push('goal or end is missing');
    if (!(t.boxes?.length >= 2 && t.boxes.length <= 4)) return [...bad, 'needs 2–4 boxes'];
    if (new Set(t.boxes).size !== t.boxes.length) bad.push('two boxes with the same name');
    if (!(t.cards?.length >= 4)) return [...bad, 'too few cards'];
    t.cards.forEach(([s, b, hint]) => { if (!s || !t.boxes[b]) bad.push(`card without text or box: ${s}`); if (!hint) bad.push(`no hint: ${s}`); });
    if (new Set(t.cards.map((c) => c[0])).size !== t.cards.length) bad.push('the same card twice');
    t.boxes.forEach((b, i) => { if (!t.cards.some((c) => c[1] === i)) bad.push(`empty box: ${b}`); });
    return bad;
  },
});
