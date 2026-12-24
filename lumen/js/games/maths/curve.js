// Hit the curve: move the sliders until the yellow curve is the wanted one. The wanted one is either drawn (dashed) or only
// described by facts (points, period, mass and spring …), so you have to work out the numbers before you slide.
// A task holds one curve family, its sliders and the target; "right" means the same curve (or all facts true), never the same numbers.
import { h, rich as richText, tex, exercise, plane, slider, num, actions, reveal } from './kit.js';
import {
  bank,
  sameCurve,
  near,
  all,
  fOf,
  FAM,
  PI,
  sin,
  cos,
  piTex,
  quarter,
  N,
  nearest,
  off,
  startOf,
  slidersOf,
  solutions,
  right,
  factOk,
  FACT,
  squares,
  unclear,
} from '../../data/exercises/maths/curve.js';

const piText = (v) => {
  const [n, d] = quarter(v);
  return n ? `${v < 0 ? '−' : ''}${n > 1 ? n : ''}π${d > 1 ? `/${d}` : ''}` : '0';
};
// Keeps «x-Achse», short formulas and the full stop after a formula on one line.
const tidy = (s) =>
  String(s ?? '')
    .replace(/\b([xyU])-(?=[A-Z])/g, '$1-\u2060')
    .replace(/\$([^$]+)\$([.,;:?!]?)/g, (_, m, dot) => `$${m.length < 46 ? `{${m}}` : m}${dot ? `\\text{${dot}}` : ''}$`);
const rich = (s) => richText(tidy(s));
/** The formula with the numbers of p. */
const formula = (t, p) => {
  if (!t.tex) return FAM[t.fam].tex(p);
  const pis = FAM[t.fam].pi || [];
  return t.tex
    .replace(/\{([A-Za-z]\w*)(!?)\}/g, (m, k, raw) => {
      // {v} with unit, {v!} without
      const v = all(t, p)[k];
      if (v == null) return m;
      const s = pis.includes(k) ? piTex(v) : N(v) + (raw ? '' : t.units?.[k] || '');
      return v < 0 && !pis.includes(k) ? `(${s})` : s;
    })
    .replace(/<(\w+)>/g, (_, k) => (p[k] ? `${p[k] < 0 ? '+' : '-'}${piTex(p[k])}` : ''));
};
const factText = (t, k) => k.say || FACT[k.k].say(k, t);

export default exercise({
  id: 'curve',
  bank,

  play(stage, t, kitCtx) {
    const ctx = {
      say: (ok, s) => kitCtx.say(ok, s && tidy(s)),
      slip: (s) => kitCtx.slip(s && tidy(s)),
      done: (ok, s) => kitCtx.done(ok, s && tidy(s)),
    };
    const sols = solutions(t),
      start = startOf(t),
      best = off(start, nearest(sols, start)).length;
    const p = { ...start };
    let moves = 0,
      last = null,
      tries = 0,
      checked = '',
      hints = false,
      over = false;
    const ax = t.ax || ['x', 'y'];
    const pl = plane({
      x: t.x,
      y: t.y,
      grid: t.piAxis ? PI / 2 : t.grid || 1,
      gridY: t.gridY || 1,
      height: t.facts && t.y[1] - t.y[0] < 13 ? 240 : 280,
      equal: t.equal,
      numbers: !t.piAxis,
      xName: t.ax && t.y[0] < 0 ? '' : ax[0],
      yName: ax[1],
      label: t.facts ? 'Your curve' : 'Your curve and the dashed target',
    });
    const eq = h('div', {
      style: { textAlign: 'center', fontSize: '1.1rem', overflowX: 'auto', overflowY: 'hidden', padding: '.15rem 0' },
    });
    const count = h('div', { class: 'small muted', 'aria-live': 'polite' });
    const curve = (fam, q, o) => {
      if (fam !== 'circle') return pl.fn(fOf(fam, q), o);
      for (let i = 0; i < 48; i += o.dash ? 2 : 1) {
        const at = (j) => [q.u + q.r * cos((j * PI) / 24), q.v + q.r * sin((j * PI) / 24)];
        pl.line(at(i), at(i + 0.5), { ...o, dash: false }).line(at(i + 0.5), at(i + 1), { ...o, dash: false });
      }
    };
    const draw = () => {
      pl.clear();
      if (t.piAxis) {
        for (let i = -1; i <= 2; i++) if (i) pl.text(i * PI, 0, piText(i), { c: 'm', size: 12, dy: 14 });
        for (let y = t.y[0]; y <= t.y[1]; y++) if (y) pl.text(0, y, num(y), { c: 'm', size: 12, dx: -5, dy: 4, anchor: 'end' });
      }
      if (t.ax && t.y[0] < 0) pl.text(t.x[1], t.y[0], ax[0], { size: 12, dy: 15, anchor: 'end' });
      for (const e of t.extra || [])
        e.seg
          ? pl.line(...e.seg, { c: e.c || 'b', w: e.w || 2.5 })
          : curve(e.circle ? 'circle' : e.fam, e.circle || e.p, { c: 'b', w: 2.5 });
      const q = all(t, p),
        m = FAM[t.fam].m?.(q) || {};
      if (t.fam === 'sum') {
        pl.fn((x) => q.A1 * sin((2 * PI * x) / q.L), { c: 'b', w: 2 });
        pl.fn((x) => q.A * sin((2 * PI * (x - q.d)) / q.L), { c: 'c', w: 2 });
      }
      if (m.va != null) pl.line([m.va, t.y[0]], [m.va, t.y[1]], { c: 'm', w: 1.5, dash: true });
      if (m.ha != null) pl.line([t.x[0], m.ha], [t.x[1], m.ha], { c: 'm', w: 1.5, dash: true });
      if (t.pts) {
        const f = fOf(t.fam, q);
        for (const [x, y] of t.pts) pl.line([x, y], [x, f(x)], { c: 'c', w: 2 });
      }
      curve(t.fam, q, { c: 'a', w: 3.5 });
      if (!t.facts) curve(t.fam, all(t, t.target), { c: 't', w: 2, dash: true });
      for (const [x, y] of m.dots || []) if (x >= t.x[0] && x <= t.x[1] && y >= t.y[0] && y <= t.y[1]) pl.dot(x, y);
      for (const [x, y] of t.pts || []) pl.dot(x, y, { c: 'b' });
      if (hints)
        for (const k of t.facts || [])
          if (k.x != null && k.y != null && k.k !== 'hit' && k.x >= t.x[0] && k.x <= t.x[1] && k.y >= t.y[0] && k.y <= t.y[1])
            pl.dot(k.x, k.y, { c: 'g', r: 7, ring: true });
      const s = formula(t, p);
      eq.replaceChildren(
        tex((t.lhs || '') + s),
        t.pts
          ? h(
              'div',
              { class: 'small', style: { marginTop: '.3rem' } },
              rich(`$\\sum r_i^2=${N(+squares(t.pts, fOf(t.fam, q)).toFixed(2))}$`),
            )
          : '',
      );
      count.textContent = moves ? `Moves: ${moves}` : `Possible in ${best} ${best === 1 ? 'move' : 'moves'}`;
    };
    const ctl = slidersOf(t).map((s) =>
      slider({
        name: s.name,
        min: s.min,
        max: s.max,
        step: s.step,
        value: p[s.k],
        show: s.pi ? piText : num,
        label: s.name.replace(/[\\{}$]/g, ''),
        onInput: (v) => {
          v = +v.toFixed(6);
          if (v === p[s.k]) return;
          p[s.k] = v;
          if (last !== s.k) moves++;
          last = s.k;
          ctx.say();
          draw();
        },
      }),
    );
    slidersOf(t).forEach((s, i) => {
      ctl[i].input.dataset.k = s.k;
    });
    const given = (t.facts || []).map((k) => ({ k, el: h('div', { class: 'ex-fact' }, rich(factText(t, k))) }));
    const xs = t.facts?.filter((k) => k.k === 'pt') || [];
    const cell = { padding: '.35rem .3rem', textAlign: 'center', borderBottom: '1px solid var(--line)' };
    const card = !t.facts
      ? null
      : h(
          'div',
          { class: 'card' },
          t.table
            ? h(
                'table',
                { style: { width: '100%', borderCollapse: 'collapse' } },
                h(
                  'tr',
                  null,
                  h('th', { scope: 'row', style: cell }, rich('$x$')),
                  xs.map((k) => h('td', { style: cell }, num(k.x))),
                ),
                h(
                  'tr',
                  null,
                  h('th', { scope: 'row', style: { ...cell, borderBottom: 'none' } }, rich('$y$')),
                  xs.map((k) => h('td', { style: { ...cell, borderBottom: 'none' } }, num(k.y))),
                ),
              )
            : given.map((g) => g.el),
        );
    const check = h('button', { class: 'btn primary', onclick: test }, 'Check');
    const show = h(
      'button',
      {
        class: 'btn ghost',
        onclick: () => {
          ctx.slip();
          end(false);
        },
      },
      'Show me the curve',
    );
    const buttons = actions(check, show);
    stage.replaceChildren(
      h('p', { class: 'ex-goal' }, rich(t.goal)),
      ...(card ? [card] : []),
      pl.el,
      eq,
      h(
        'div',
        null,
        ctl.map((c) => c.el),
      ),
      count,
      buttons,
    );
    draw();

    function test() {
      if (!moves) return ctx.say(null, 'Move a slider first.');
      const now = JSON.stringify(p),
        ok = given.map((g) => factOk(t, p, g.k));
      if (!t.table)
        given.forEach((g, i) => {
          g.el.classList.toggle('ok', ok[i]);
        });
      if (right(t, p)) return end(true);
      if (now === checked) return ctx.say(null, 'Nothing has changed since your last check. Move a slider.');
      checked = now;
      tries++;
      if (t.facts) {
        hints = true;
        draw();
        const k = given[ok.indexOf(false)].k,
          got = k.tip || (FACT[k.k].got && FACT[k.k].got(t.fam === 'circle' ? null : fOf(t.fam, all(t, p)), k, t, all(t, p)));
        return ctx.slip(got || `Das ist noch nicht erfüllt: ${factText(t, k)}`);
      }
      const want = nearest(sols, p),
        wrong = off(p, want),
        s = slidersOf(t).find((x) => x.k === wrong[0]),
        n = Object.keys(p).length;
      const lead =
        wrong.length === n || n < 3 ? '' : `${n - wrong.length} von ${n} Reglern ${n - wrong.length === 1 ? 'stimmt' : 'stimmen'}. `;
      ctx.slip(
        `${lead}Schau auf $${s.name}$. ${s.tip}${tries > 1 ? ` $${s.name}$ muss ${want[s.k] > p[s.k] ? 'grösser' : 'kleiner'} sein.` : ''}`,
      );
    }
    function end(won) {
      if (over) return;
      over = true;
      if (!won) {
        Object.assign(p, nearest(sols, p));
        slidersOf(t).forEach((s, i) => ctl[i].set(p[s.k]));
        if (!t.table)
          given.forEach((g) => {
            g.el.classList.add('ok');
          });
      }
      ctl.forEach((c, i) => {
        c.disable();
        if (slidersOf(t)[i].pi) c.el.lastChild.textContent = piText(p[slidersOf(t)[i].k]);
      });
      hints = false;
      draw();
      count.textContent = !won
        ? ''
        : `${moves} ${moves === 1 ? 'move' : 'moves'}${moves > best ? `, ${best} would have been enough` : ''}.`;
      buttons.remove();
      if (!won || !t.ask) return ctx.done(won, t.why);
      // one short question about the idea behind it
      ctx.say(true, t.why);
      const opts = t.ask.opts.map((o, i) =>
        h(
          'button',
          {
            class: 'option',
            onclick: () => {
              opts.forEach((b, j) => {
                b.disabled = true;
                if (j === t.ask.right) b.classList.add('right');
              });
              if (i !== t.ask.right) {
                opts[i].classList.add('wrong');
                ctx.slip();
              }
              ctx.done(i === t.ask.right, t.ask.why, { missed: true });
            },
          },
          rich(o),
        ),
      );
      const box = h('div', { class: 'stack' }, h('p', { class: 'ex-goal' }, rich(t.ask.q)), h('div', { class: 'options' }, opts));
      stage.append(box);
      requestAnimationFrame(() => reveal(box));
    }
  },

  verify(t) {
    const bad = [],
      ss = slidersOf(t),
      start = startOf(t),
      text = JSON.stringify([
        t.goal,
        t.why,
        t.ask,
        (t.facts || []).map((k) => [factText(t, k), k.tip]),
        formula(t, t.target),
        formula(t, start),
      ]);
    if (/NaN|undefined|Infinity|ß|\{[A-Za-z]\w*\}!|<h>/.test(text)) bad.push(`odd text ${text.slice(0, 300)}`);
    if (/--|\+-|\+\+|\d\.\d/.test(text)) bad.push(`odd signs ${text.slice(0, 300)}`);
    if (ss.length !== Object.keys(t.target).length) bad.push('a target value has no slider');
    for (const s of ss) {
      const v = t.target[s.k],
        n = (v - s.min) / s.step,
        z = (s.start - s.min) / s.step;
      if (v < s.min || v > s.max || !near(n, Math.round(n))) bad.push(`${s.k}=${v} is not on its slider`);
      if (!near(z, Math.round(z)) || s.start < s.min || s.start > s.max) bad.push(`start ${s.k}=${s.start} is not on its slider`);
    }
    if (bad.length) return bad;
    if (right(t, start)) bad.push('solved at the start');
    if (!right(t, t.target))
      bad.push(`the target does not fulfil: ${(t.facts || []).filter((k) => !factOk(t, t.target, k)).map((k) => k.k)}`);
    // Every slider position that is accepted must give the same curve, unless several are meant to be right.
    const sols = solutions(t);
    if (!t.many && !sols.every((p) => sameCurve(t, p, t.target))) bad.push('a second, different curve is accepted');
    if (t.ask && (t.ask.right < 0 || new Set(t.ask.opts).size !== t.ask.opts.length)) bad.push('broken question');
    return [...bad, ...unclear(t)];
  },
});
