// You decide: a little story. Every choice shows what follows from it; after a bad one the learner goes back and chooses again.
// The way taken so far stays visible, at the end the whole story can be read.
import { exercise, h, shuffle } from './kit.js';
import { words, show, move, guard, focus } from './chain.js';

export default exercise({
  id: 'decide', name: 'You decide', icon: 'matura', blurb: 'Make the call and see what follows',

  play(stage, t, ctx) {
    const n = t.steps.length, path = h('div', { class: 'stack' }), scene = h('div', { class: 'stack' });
    stage.append(words(ctx, t.role, { class: 'ex-goal' }), path, scene);
    path.hidden = true;
    const slim = { marginBottom: 0, padding: '.85rem 1rem', lineHeight: 1.55 };
    // what one choice leads to
    const outcome = (k, text) => h('div', { class: 'card', style: { ...slim, background: k ? 'oklch(.78 .11 28 / .1)' : 'oklch(.78 .11 150 / .11)' } },
      h('div', { class: 'small', style: { fontWeight: 600, color: k ? 'var(--bad)' : 'var(--good)', marginBottom: '.2rem' } }, k ? 'That goes wrong' : 'That works'), words(ctx, text));

    function step(i) {
      const s = t.steps[i], tried = new Set(), order = shuffle(s.o.map((_, k) => k));
      const where = h('div', { class: 'card', style: slim }, h('div', { class: 'small muted', style: { marginBottom: '.2rem' } }, `Situation ${i + 1} of ${n}`), words(ctx, s.text));
      function choose(first) {
        const tap = guard(first && !i ? 0 : 250);
        const buttons = order.map((k) => h('button', { class: `option${tried.has(k) ? ' wrong' : ''}`, disabled: tried.has(k), onclick: tap((e) => pick(k, e.currentTarget.getBoundingClientRect())) },
          words(ctx, s.o[k][0]), tried.has(k) ? words(ctx, s.o[k][1], { class: 'small muted', style: { marginTop: '.3rem' } }) : null));
        scene.replaceChildren(where, h('div', { class: 'small muted' }, h('b', null, tried.size ? 'Choose again' : 'What do you do?')), h('div', { class: 'options' }, buttons),
          h('button', { class: 'btn ghost block', onclick: tap(() => { ctx.slip(); pick(0); }) }, 'Show me the good choice'));
        if (first) move(where, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }]);
        if (!first || i) { focus(where); show(where, scene); }
      }
      function pick(k, from) {
        const tap = guard(), mine = h('div', { class: 'card', style: { ...slim } }, h('div', { class: 'small muted', style: { marginBottom: '.2rem' } }, 'Your choice'), words(ctx, s.o[k][0], { style: { fontWeight: 600 } }));
        const then = outcome(k, s.o[k][1]);
        if (k) { tried.add(k); ctx.slip(); }
        if (!k && i === n - 1) return finish();
        scene.replaceChildren(where, mine, then, h('button', { class: `btn block${k ? '' : ' primary'}`, onclick: tap(() => {
          if (k) return choose(false);
          path.hidden = false;
          path.append(h('div', { class: 'small', style: { display: 'grid', gridTemplateColumns: '1.4rem minmax(0, 1fr)', marginTop: '.4rem' } }, h('b', { style: { color: 'var(--good)' } }, i + 1), words(ctx, s.o[0][0], { class: 'muted' })));
          step(i + 1);
        }) }, k ? 'Go back and choose again' : 'Go on'));
        if (from) { const to = mine.getBoundingClientRect(); move(mine, [{ transform: `translateY(${from.top - to.top}px)` }, { transform: 'none' }]); }
        move(then, [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }]);
        focus(then); show(where, scene);
      }
      choose(true);
    }
    function finish() {
      path.remove();
      scene.replaceChildren(h('div', { class: 'small muted' }, h('b', null, 'Your story')), ...t.steps.map((s, i) => h('div', { class: 'card', style: slim },
        words(ctx, s.text, { class: 'small muted' }),
        h('div', { style: { display: 'grid', gridTemplateColumns: '1.4rem minmax(0, 1fr)', margin: '.45rem 0' } }, h('b', { style: { color: 'var(--good)' } }, i + 1), words(ctx, s.o[0][0], { style: { fontWeight: 600 } })),
        words(ctx, s.o[0][1], { class: 'small' }))));
      [...scene.children].forEach((c) => move(c, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }]));
      focus(scene.lastChild);
      ctx.done(true, t.end);
    }
    step(0);
  },

  verify(t) {
    const bad = [], ok = (x) => typeof x === 'string' && x.trim();
    if (!ok(t.role) || !ok(t.end)) bad.push('role or end missing');
    if (!(t.steps?.length >= 2)) return [...bad, 'too few steps'];
    t.steps.forEach((s, i) => {
      if (!ok(s.text)) bad.push(`step ${i + 1}: text missing`);
      if (!(s.o?.length >= 2) || s.o.some((o) => !Array.isArray(o) || !ok(o[0]) || !ok(o[1]))) bad.push(`step ${i + 1}: every choice needs a text and a consequence`);
      else if (new Set(s.o.map((o) => o[0])).size !== s.o.length) bad.push(`step ${i + 1}: the same choice twice`);
    });
    return bad;
  },
});
