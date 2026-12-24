// Put the proof in order: every line of a derivation is there, shuffled. You tap the one that comes next.
import { exercise, h, rich as plainRich, tex, plane, shuffle, reveal } from './kit.js';
import { bank, truth } from '../../data/exercises/maths/proof.js';

/** Texts with numbers from the task: a hyphen before a digit is a minus sign (outside the formulas). */
const rich = (s) =>
  plainRich(
    String(s)
      .split('$')
      .map((x, i) => (i % 2 ? x : x.replace(/(^|[\s(])-(?=\d)/g, '$1−')))
      .join('$'),
  );

/* ---------------- playing ---------------- */
const show = (s) => (s.startsWith('~') ? rich(s.slice(1)) : tex(`\\displaystyle ${s}`));
/** A line that shrinks a little when the screen is too narrow, or breaks in two at a comma or an equals sign. */
const box = (s) => h('div', { class: 'eq-main', 'data-fit': s, style: s.startsWith('~') ? { whiteSpace: 'normal' } : null }, show(s));
function halves(s) {
  let d = 0,
    at = 0,
    rank = 0;
  for (const m of s.matchAll(/\\left|\\right|\\begin|\\end|\\quad|\\Rightarrow|\\text\{ oder \}|\\approx|[={}()[\]|]/g)) {
    const x = m[0];
    if (/^(\\left|\\begin|[{([])$/.test(x)) d++;
    else if (/^(\\right|\\end|[})\]])$/.test(x)) d--;
    const k = d || !m.index ? 0 : /quad|Right|oder/.test(x) ? 2 : /=|approx/.test(x) ? 1 : 0;
    if (k && k >= rank) {
      rank = k;
      at = m.index;
    }
  }
  return at ? [s.slice(0, at), s.slice(at)] : null;
}
function fit(root) {
  const size = (e) => {
    e.style.fontSize = '';
    const k = e.clientWidth / e.scrollWidth;
    if (e.clientWidth && k < 1) e.style.fontSize = `${Math.max(0.6, k * 0.985)}em`;
    return k;
  };
  const go = () =>
    root.querySelectorAll('[data-fit]').forEach((e) => {
      const two = size(e) < 0.78 && !e.dataset.two && halves(e.dataset.fit);
      if (!two) return;
      e.dataset.two = 1;
      e.replaceChildren(...two.map((s, i) => h('div', { style: i ? { paddingLeft: '1.2em', marginTop: '.35em' } : null }, show(s))));
      size(e);
    });
  go();
  document.fonts?.ready.then(go);
}
const drawing = ({ x, y, lines = [], text = [], height }) => {
  const p = plane({ x, y, axes: false, numbers: false, grid: 1e9, height, equal: !height, label: 'sketch' });
  lines.forEach(([x1, y1, x2, y2, c = 't', dash]) => p.line([x1, y1], [x2, y2], { c, dash }));
  text.forEach(([a, c, s]) => p.text(a, c, s, { dy: 4 }));
  return p.el;
};

export default exercise({
  id: 'proof',
  bank,

  play(stage, t, ctx) {
    const pool = shuffle([...t.lines.map((l, i) => ({ ...l, i })), ...t.extra.map((l) => ({ ...l, i: -1 }))]);
    if (pool.length > 1 && pool[0].i === 0) pool.push(pool.shift());
    const placed = [],
      out = new Set();
    const has = (i) => placed.includes(i);
    const missing = (l) => (t.lines[l.i].need || t.lines.map((_, k) => k).slice(0, l.i)).find((k) => !has(k));
    const row = (l) =>
      h(
        'div',
        { class: 'eq-line' },
        l.why ? h('div', { class: 'small muted eq-note' }, rich(`${l.why}:`)) : null,
        h('div', { style: { gridColumn: '1 / -1', minWidth: 0 } }, box(l.tex)),
      );
    const falseLines = t.extra.length;
    function draw(first) {
      const goal = h('p', { class: 'ex-goal' }, rich(t.goal));
      const written = [...t.start.map((s) => ({ tex: s })), ...placed.map((i) => t.lines[i])];
      const list = written.length ? h('div', { class: 'card' }, h('div', { class: 'eq-lines' }, written.map(row))) : null;
      const top = [goal, t.fig ? drawing(t.fig) : null, list].filter(Boolean);
      const next = t.lines.findIndex((_, i) => !has(i));
      if (next < 0) {
        const no = falseLines
          ? h(
              'div',
              { class: 'card' },
              h(
                'div',
                { class: 'small muted', style: { marginBottom: '.6rem' } },
                falseLines > 1 ? 'These two lines were wrong' : 'This line was wrong',
              ),
              h(
                'div',
                { class: 'eq-lines' },
                t.extra.map((l) =>
                  h(
                    'div',
                    { class: 'eq-line' },
                    h('div', { style: { gridColumn: '1 / -1', minWidth: 0, opacity: 0.7 } }, box(l.tex)),
                    h('div', { class: 'small eq-note', style: { marginTop: '.35rem' } }, rich(l.no)),
                  ),
                ),
              ),
            )
          : null;
        stage.replaceChildren(...top, ...(no ? [no] : []));
        fit(stage);
        return ctx.done(true, t.end);
      }
      const quiz = t.ask?.i === next && t.lines.slice(0, next).every((_, i) => has(i));
      const place = (i) => {
        placed.push(i);
        ctx.say();
        draw();
      };
      const skip = h(
        'button',
        {
          class: 'btn ghost block',
          onclick: () => {
            ctx.slip();
            place(next);
          },
        },
        quiz ? 'Show me the reason' : 'Show me the next line',
      );
      let ask, options;
      if (quiz) {
        ask = h(
          'div',
          { class: 'ex-do' },
          h('div', { class: 'small', style: { marginBottom: '.3rem' } }, 'The next line is there. Which step leads to it?'),
          box(t.lines[next].tex),
        );
        options = shuffle([t.lines[next].why, ...t.ask.no]).map((w) =>
          h(
            'button',
            {
              class: 'option',
              onclick(e) {
                if (w === t.lines[next].why) return place(next);
                e.currentTarget.disabled = true;
                e.currentTarget.classList.add('wrong');
                ctx.slip('Not this step. Compare the line with the ones above: what exactly has changed?', { at: e.currentTarget });
              },
            },
            rich(w),
          ),
        );
      } else {
        const warn = falseLines - out.size;
        ask = h(
          'p',
          { class: 'small muted', style: { margin: '.9rem 0 .5rem' } },
          `${placed.length ? 'What comes next?' : t.start.length ? 'Which line follows?' : 'Which line comes first?'}${warn ? ` Careful: ${warn > 1 ? 'two lines are' : 'one line is'} wrong and never fit${warn > 1 ? '' : 's'}.` : ''}`,
        );
        options = pool
          .filter((l) => !has(l.i))
          .map((l) =>
            h(
              'button',
              {
                class: `option${out.has(l) ? ' wrong' : ''}`,
                disabled: out.has(l),
                style: { overflow: 'hidden' },
                onclick(e) {
                  stage.querySelectorAll('.option.wrong:not(:disabled)').forEach((x) => x.classList.remove('wrong'));
                  if (l.i < 0) {
                    out.add(l);
                    e.currentTarget.classList.add('wrong');
                    e.currentTarget.disabled = true;
                    ctx.slip(l.no, { at: e.currentTarget, title: 'This line is wrong' });
                    fit(stage);
                    return;
                  }
                  const m = missing(l);
                  if (m === undefined) return place(l.i);
                  e.currentTarget.classList.add('wrong');
                  fit(stage);
                  ctx.slip(m === t.ask?.i ? 'One step is still missing before it.' : `This step comes first: «${t.lines[m].why}».`, {
                    at: e.currentTarget,
                    title: 'True, but not yet',
                  });
                },
              },
              box(l.tex),
            ),
          );
      }
      stage.replaceChildren(...top, ask, h('div', { class: 'options' }, options), skip);
      fit(stage);
      if (!first) reveal(ask, 'center');
    }
    draw(true);
  },

  verify(t) {
    const bad = [],
      all = [...t.start, ...t.lines.map((l) => l.tex), ...t.extra.map((l) => l.tex)],
      words = JSON.stringify(t);
    if (/NaN|undefined|Infinity|\[object|--|\+-|\+\+|-\+|ß|\\cdot-|[\^_]\d\d/.test(words))
      bad.push(`odd text: ${words.match(/.{0,25}(NaN|undefined|Infinity|\[object|--|\+-|\+\+|-\+|ß|\\cdot-|[\^_]\d\d).{0,15}/)[0]}`);
    if (new Set(all).size !== all.length) bad.push(`the same line twice: ${all.find((x, i) => all.indexOf(x) !== i)}`);
    if (t.lines.length < 3) bad.push('too short');
    t.lines.forEach((l, i) => {
      if (l.need?.some((k) => k >= i)) bad.push('needs a later line');
      if (!l.why || !l.tex) bad.push('empty line');
    });
    if (t.ask && (t.ask.no.length < 2 || new Set([t.lines[t.ask.i].why, ...t.ask.no]).size !== t.ask.no.length + 1))
      bad.push('reasons are not different');
    if (bad.length) return bad;
    try {
      const w = truth(t);
      if (!w.points) bad.push('the equation has no solution');
      (t.startC || t.start).forEach((s) => {
        if (!w.ok(s)) bad.push(`given line does not hold: ${s}`);
      });
      t.lines.forEach((l) => {
        if (!w.ok(l)) bad.push(`true line does not hold: ${l.tex}`);
      });
      t.extra.forEach((l) => {
        if (l.c !== 0 && !w.wrong(l)) bad.push(`false line is true: ${l.tex}`);
      });
    } catch (e) {
      bad.push(`${e.message}`);
    }
    return bad;
  },
});
