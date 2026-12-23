// What happens next?: a causal chain that grows downwards. The learner picks the event that follows directly from the last link;
// the picked card moves up into the chain. At the end the whole chain stands there with its reasons.
// Also holds the few helpers that decide.js and clues.js share with it.
import { exercise, h, rich, shuffle } from './kit.js';
import { calm } from '../../core/motion.js';

/** language of the task texts, so that long words are hyphenated and read out correctly */
export const langOf = (ctx) => ({ englisch: 'en', franzoesisch: 'fr' })[ctx.option] || 'de';
/** a piece of task text that wraps anywhere rather than running off the screen */
export const words = (ctx, text, props = {}) => h('div', { lang: langOf(ctx), ...props, style: { hyphens: 'auto', overflowWrap: 'anywhere', minWidth: 0, ...props.style } }, rich(text));
/** Scrolls just far enough to show `low`, but never so far that `high` leaves the top. */
export function show(high, low = high) {
  const by = Math.min(low.getBoundingClientRect().bottom - innerHeight + 20, high.getBoundingClientRect().top - 76);
  if (by > 4) scrollBy({ top: by, behavior: calm() ? 'auto' : 'smooth' });
}
export const move = (el, frames, ms = 240) => { if (!calm()) el.animate(frames, { duration: ms, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); };
/** Ignores taps for a moment, so that a double tap doesn't hit what has just appeared under the finger. */
export const guard = (ms = 250) => { const t = performance.now(); return (f) => (e) => { if (performance.now() - t > ms) f(e); }; };
/** Puts screen reader and keyboard on something new. */
export const focus = (el) => { el.tabIndex = -1; el.style.outline = 'none'; el.focus({ preventScroll: true }); };

const arrow = () => {
  const el = h('div', { 'aria-hidden': 'true', style: { height: '26px', width: '16px', marginLeft: '1.1rem', color: 'var(--accent)', transformOrigin: 'top' } });
  el.innerHTML = '<svg viewBox="0 0 16 26" width="16" height="26" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M8 0V23M2 16l6 7 6-7"/></svg>';
  return el;
};

export default exercise({
  id: 'chain', name: 'What happens next?', icon: 'bolt', blurb: 'Build the chain of causes, link by link',

  play(stage, t, ctx) {
    const n = t.steps.length, chain = h('div'), ask = h('div', { style: { marginTop: 0 } });
    const whys = [];
    stage.append(chain, ask);
    const link = (label, text) => h('div', { class: 'card', style: { margin: 0, padding: '.8rem 1rem' } }, h('div', { class: 'small muted' }, label), words(ctx, text, { style: { fontWeight: 600, lineHeight: 1.45 } }));
    let last = link('It starts here', t.goal);
    chain.append(last);

    function place(i, from) {
      const s = t.steps[i], why = words(ctx, s.why, { class: 'small muted', style: { marginTop: '.35rem', lineHeight: 1.5 } }), line = arrow();
      whys.forEach((w) => { w.hidden = true; }); // only the newest reason is open while the chain grows
      whys.push(why);
      last = link(`${i + 1} of ${n}`, s.o[0]); last.append(why);
      chain.append(line, last);
      if (i + 1 < n) draw(i + 1); else { whys.forEach((w) => { w.hidden = false; }); ask.remove(); }
      if (from) { const to = last.getBoundingClientRect(); move(last, [{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }]); }
      move(line, [{ transform: 'scaleY(0)' }, { transform: 'none' }]);
      focus(last);
      if (i + 1 < n) show(last, ask); else ctx.done(true, t.end);
    }
    function draw(i) {
      const tap = guard(i ? 250 : 0), s = t.steps[i];
      const go = (from) => { ctx.say(); place(i, from); };
      const options = shuffle(s.o.map((text, k) => h('button', { class: 'option', onclick: tap((e) => {
        const b = e.currentTarget;
        if (!k) return go(b.getBoundingClientRect());
        b.disabled = true; b.classList.add('wrong');
        ctx.slip('This does not follow directly. Look at the last link: what does it set off right away?');
        show(last, stage.nextElementSibling);
      }) }, words(ctx, text))));
      const line = arrow(); line.style.opacity = 0.45;
      ask.replaceChildren(line, h('div', { class: 'ex-do', style: { padding: '.6rem 1rem', margin: '0 0 .75rem' } }, h('b', null, 'What happens next?')),
        h('div', { class: 'options' }, options),
        h('button', { class: 'btn ghost block', style: { marginTop: '.75rem' }, onclick: tap(() => { ctx.slip(); go(); }) }, 'Show me the next link'));
    }
    draw(0);
  },

  verify(t) {
    const bad = [];
    if (!t.goal || !t.end) bad.push('goal or end missing');
    if (!(t.steps?.length >= 2)) return [...bad, 'too few steps'];
    t.steps.forEach((s, i) => {
      if (!(s.o?.length >= 2) || s.o.some((x) => typeof x !== 'string' || !x.trim())) bad.push(`step ${i + 1}: options`);
      else if (new Set(s.o).size !== s.o.length) bad.push(`step ${i + 1}: the same option twice`);
      if (!s.why) bad.push(`step ${i + 1}: why missing`);
    });
    return bad;
  },
});
