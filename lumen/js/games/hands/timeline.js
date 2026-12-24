// Put it in line: one card already lies on the line, the next one waits on top. Tap the gap where it belongs (or drag it there), then its date appears.
import { exercise, h, rich, shuffle, vibrate, feedbackBox, wayOut } from './kit.js';
import { calm } from '../../core/motion.js';
import { icon } from '../../core/icons.js';
import { words, pile, drag } from './sort.js';

const MOVE = { duration: 250, easing: 'cubic-bezier(.22, 1, .36, 1)' };

export default exercise({
  id: 'timeline', name: 'Put it in line', icon: 'order', blurb: 'Each card into the right gap',

  play(stage, t, ctx) {
    const text = words(ctx.option), [first, ...queue] = shuffle(t.items.map(([s, v, shown]) => ({ s, v, shown, tries: 0 })));
    const line = [first];
    let at = 0, slips = 0;
    const waiting = queue.map((c) => h('div', { class: 'card', style: { position: 'relative', margin: 0, padding: '.7rem .9rem', display: 'grid', placeItems: 'center', minHeight: '3.6rem', textAlign: 'center', fontSize: 'var(--t-l)', lineHeight: 1.35, background: 'var(--float)' } }, h('div', text, rich(c.s))));
    const note = h('div', { class: 'small', 'aria-live': 'polite', style: { marginTop: '.5rem', minHeight: '1.6em' } });
    // stays in view while the line below scrolls
    const top = h('div', { style: { position: 'sticky', top: 'env(safe-area-inset-top, 0px)', zIndex: 8, background: 'var(--bg)', padding: '.5rem 0 .35rem', boxShadow: '0 10px 10px -8px rgb(4 10 11 / .5)' } }, pile(waiting), note);
    const goal = h('p', { class: 'ex-goal', ...text }, rich(t.goal));
    const end = (s) => h('div', { class: 'small muted', style: { padding: '.15rem 0 .15rem 2.6rem' } }, h('span', text, rich(s)));
    const rail = h('i', { 'aria-hidden': 'true', style: { position: 'absolute', left: '13px', top: '.8rem', bottom: '.8rem', width: '3px', background: 'var(--line-2)' } });
    const fill = h('i', { 'aria-hidden': 'true', style: { position: 'absolute', inset: 0, background: 'var(--accent)', transformOrigin: 'top', transition: 'transform .25s' } });
    rail.append(fill);
    const list = h('div'), track = h('div', { style: { position: 'relative' } }, rail, end(t.from), list, end(t.to));
    const show = wayOut('Show me the place', () => {
      const c = queue[at];
      slips += 2; c.tries++; ctx.slip(); put();
      if (at < queue.length) say(`«${c.s}»: ${c.shown}. Next card.`);
    });
    const say = (s) => note.replaceChildren(h('span', { class: 'muted' }, rich(s)));
    const ask = () => say(queue.length - at > 1 ? `Where does it belong? ${queue.length - at} cards left` : 'Where does it belong? The last card');
    const place = (c) => { const i = line.findIndex((x) => x.v > c.v); return i < 0 ? line.length : i; };
    waiting.forEach((el) => drag(el, (x) => x.closest('[data-gap]:not(:disabled)'), (x) => choose(+x.dataset.gap)));

    const row = (c) => (c.el ??= h('div', { 'data-item': '', style: { position: 'relative', paddingLeft: '2.6rem' } },
      h('i', { 'aria-hidden': 'true', style: { position: 'absolute', left: '8px', top: 'calc(50% - 6.5px)', width: '13px', height: '13px', background: 'var(--accent)' } }),
      h('div', { class: 'card', style: { margin: 0, padding: '.55rem .8rem', lineHeight: 1.35 } },
        h('div', text, rich(c.s)), h('b', { class: 'small', ...text, style: { ...text.style, display: 'block', color: 'var(--accent)' } }, rich(c.shown)))));
    // 44 px high for the finger, but only 28 px of room: the rest lies over the tiles beside it
    const gap = (i) => h('button', { 'data-gap': i, 'aria-label': i === 0 ? 'Put it at the top' : i === line.length ? 'Put it at the bottom' : `Put it between ${line[i - 1].s} and ${line[i].s}`.replace(/[*$]/g, ''), onclick: () => choose(i),
      style: { position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '.7rem', width: '100%', height: '44px', margin: '-8px 0', padding: '0 0 0 3px', border: 0, background: 'none', color: 'var(--text)', cursor: 'pointer' } },
    h('span', { style: { display: 'grid', placeItems: 'center', flex: 'none', width: '24px', height: '24px', background: 'var(--float)', boxShadow: 'var(--lift-s)' } }, icon('plus', 16)),
    h('span', { style: { flex: 1, borderTop: '2px dashed var(--line-2)' } }));

    function choose(i) {
      const c = queue[at], right = c && place(c);
      if (!c) return;
      if (i === right) { vibrate(10); return put(); }
      c.tries++;
      const down = i < right;
      // everything on the wrong side is ruled out
      list.querySelectorAll('[data-gap]').forEach((g) => { const k = +g.dataset.gap; if (down ? k <= i : k >= i) { g.disabled = true; g.style.opacity = 0.3; g.style.cursor = 'default'; } });
      if (!calm()) waiting[at].animate([0, -7, 6, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 240 });
      if (++slips === 1) vibrate(25); else ctx.slip(); // one miss is free
      note.replaceChildren(feedbackBox(false, 'Not there', `It belongs further ${down ? 'down' : 'up'}, towards «${down ? t.to : t.from}».`));
    }
    function put() {
      const c = queue[at], from = waiting[at].getBoundingClientRect(), before = new Map(line.map((x) => [x, x.el.getBoundingClientRect().top]));
      line.splice(place(c), 0, c);
      waiting[at++].style.visibility = 'hidden';
      draw();
      if (!calm()) {
        const to = c.el.lastChild.getBoundingClientRect();
        c.el.lastChild.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }], MOVE);
        c.el.style.zIndex = 9; setTimeout(() => { c.el.style.zIndex = ''; }, 260);
        for (const [x, y] of before) { const d = y - x.el.getBoundingClientRect().top; if (d) x.el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], MOVE); }
      }
      if (at === queue.length) ctx.done(true, t.end);
    }
    function draw() {
      const over = at === queue.length;
      fill.style.transform = `scaleY(${line.length / t.items.length})`;
      if (over) {
        top.remove(); show.remove();
        line.forEach((c) => { row(c).style.marginBottom = '.6rem'; if (c.tries) c.el.lastChild.append(h('div', { class: 'small muted' }, 'Look at this one again')); });
        return list.replaceChildren(...line.map(row));
      }
      list.replaceChildren(...line.flatMap((c, i) => [gap(i), row(c)]), gap(line.length));
      waiting[at].style.visibility = '';
      ask();
    }
    stage.append(goal, top, track, show);
    draw();
  },

  verify(t) {
    const bad = [];
    if (!t.goal || !t.end || !t.from || !t.to) bad.push('goal, from, to or end is missing');
    if (!(t.items?.length >= 3)) return [...bad, 'too few items'];
    t.items.forEach(([s, v, shown]) => { if (!s || !shown) bad.push(`item without text or value: ${s}`); if (!Number.isFinite(v)) bad.push(`no sort value: ${s}`); });
    if (new Set(t.items.map((i) => i[1])).size !== t.items.length) bad.push('two items share a value');
    if (new Set(t.items.map((i) => i[0])).size !== t.items.length) bad.push('the same item twice');
    return bad;
  },
});
