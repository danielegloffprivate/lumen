// Who or what is it?: clues lie face down and are turned over one by one, hard ones first. An answer can be tapped at any time.
// Clues cost nothing, but at the end it says how many were needed.
import { exercise, h, shuffle } from './kit.js';
import { words, show, move, focus } from './chain.js';

export default exercise({
  id: 'clues', name: 'Who or what is it?', icon: 'quiz', blurb: 'Solve the riddle with as few clues as you can',

  play(stage, t, ctx) {
    const n = t.clues.length, out = new Set(), list = h('div', { style: { display: 'grid', gap: '.5rem' } });
    let open = 1, used = 0;
    const order = shuffle(t.answers.map((_, i) => i));
    const word = Math.max(...t.answers.flatMap((a) => a.split(/[\s-]+/)).map((w) => w.length)), two = word <= 10 && t.answers.every((a) => a.length <= 22);
    const row = { display: 'grid', gridTemplateColumns: '1.5rem minmax(0, 1fr)', alignItems: 'baseline', textAlign: 'left', margin: 0, padding: '.7rem .9rem', lineHeight: 1.5 };
    const clue = (i) => h('div', { class: 'card', style: { ...row, opacity: used && i >= used ? 0.7 : 1 } }, h('b', { style: { color: 'var(--accent)' }, 'aria-label': `Clue ${i + 1}` }, i + 1),
      h('div', { style: { minWidth: 0 } }, used && i >= used ? h('div', { class: 'small muted' }, 'Not needed') : null, words(ctx, t.clues[i])));
    const tiles = () => {
      const rest = n - open;
      list.replaceChildren(...t.clues.slice(0, open).map((_, i) => clue(i)));
      if (rest) list.append(h('button', { class: 'btn', onclick: turn }, `Turn over clue ${open + 1} of ${n}`));
    };
    const turn = () => {
      open++; ctx.say(); tiles();
      const fresh = list.children[open - 1];
      fresh.style.transformOrigin = 'top';
      move(fresh, [{ transform: 'perspective(700px) rotateX(-80deg)', opacity: 0.3 }, { transform: 'none', opacity: 1 }]);
      focus(fresh); show(fresh, answers);
    };
    const pick = (i, b) => {
      if (!i) return finish(true);
      out.add(i); b.disabled = true; b.classList.add('wrong');
      ctx.slip(out.size === t.answers.length - 1 ? 'Only one is left now. Check it against the clues.' : open < n ? 'Not this one. Turn over the next clue and compare.' : 'Not this one. One of the clues rules it out: compare them one by one.');
      show(answers, stage.nextElementSibling);
    };
    const answers = h('div', { class: 'options', style: two ? { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } : {} }, order.map((i) => h('button', { class: 'option', style: two ? { paddingLeft: '.8rem' } : {}, onclick: (e) => pick(i, e.currentTarget) }, words(ctx, t.answers[i]))));
    function finish(found) {
      used = open; open = n; tiles();
      const how = !found ? 'This was the answer' : out.size ? `Found after ${out.size} wrong ${out.size > 1 ? 'guesses' : 'guess'}, with ${used} of ${n} clues` : used === n ? 'Solved with all the clues' : `Solved with ${used} of ${n} clues`;
      const top = h('div', { class: 'card', style: { margin: 0 } }, words(ctx, t.answers[0], { style: { fontSize: '1.35rem', fontWeight: 650, lineHeight: 1.3 } }),
        h('div', { class: 'small muted', style: { marginTop: '.3rem' } }, `${how}.${!found || out.size ? '' : used === 1 ? ' It does not get better than that.' : used < n ? ' The fewer, the more impressive.' : ' Next time, try with fewer: that is more impressive.'}`));
      stage.replaceChildren(top, list);
      move(top, [{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }]);
      focus(top);
      ctx.done(true, t.end);
    }
    stage.append(h('p', { class: 'ex-goal' }, 'Who or what is it? Answer as soon as you know. More clues cost nothing.'), list, answers,
      h('button', { class: 'btn ghost block', onclick: () => { ctx.slip(); finish(false); } }, 'Show me the answer'));
    tiles();
  },

  verify(t) {
    const bad = [], ok = (x) => typeof x === 'string' && x.trim();
    if (!(t.clues?.length >= 2) || !t.clues.every(ok)) bad.push('clues');
    if (!(t.answers?.length >= 2) || !t.answers.every(ok)) bad.push('answers');
    else if (new Set(t.answers.map((a) => a.trim().toLowerCase())).size !== t.answers.length) bad.push('the same answer twice');
    else if (t.clues?.some((c) => String(c).toLowerCase().includes(t.answers[0].toLowerCase()))) bad.push('a clue names the answer');
    if (!ok(t.end)) bad.push('end missing');
    return bad;
  },
});
