// You choose the step: the learner picks what to do on both sides, Lumen calculates exactly, until the letter stands alone.
import { exercise, h, rich, tex, R, poly, linesEl, reveal } from './kit.js';
import { parse, evaluate, freeVars } from '../../math/expr.js';
import {
  bank,
  begin,
  read,
  sumKey,
  has,
  isOne,
  split,
  way,
  apply,
  REL,
  FLIP,
  termTex,
  bracket,
  sumTex,
  value,
  SPECIAL,
  solutions,
  isLetter,
  movesOf,
  keysOf,
  stateKey,
  solved,
  shortestSystem,
  sysEq,
  comboOf,
  factorsFor,
} from '../../data/exercises/maths/choose.js';

const oder = ' \\;\\text{oder}\\; ';
const lineOf = (st) =>
  st.sols
    ? (st.pm
        ? st.sols.filter((s) => !s.length || s[0].c[0] > 0).map((s) => `${st.x} = ${s.length ? '\\pm ' : ''}${sumTex(s)}`)
        : st.sols.map((s) => `${st.x} = ${sumTex(s)}`)
      ).join(oder)
    : `${sumTex(st.L)} ${REL[st.rel]} ${sumTex(st.R)}`;
const big = (s) => {
  const n = s.replace(/\\(left|right|frac|cdot|sqrt|;|text)|[{}_^\s\\]/g, '').length;
  return `${n > 34 ? '\\footnotesize ' : n > 24 ? '\\small ' : ''}\\displaystyle ${s}`;
}; // long lines a little smaller
const keyTex = (k) => termTex(k.t);
function opTex(mv, st) {
  if (mv.sp) return mv.sp === 'root' && st?.pm ? '\\pm\\sqrt{\\;}' : SPECIAL[mv.sp].op;
  const s = keyTex(mv.key),
    f = Object.keys(mv.key.t.f).length,
    wrap = /^-/.test(s) || (mv.op === ':' && (f > 1 || (f && !isOne(mv.key.t.c)) || mv.key.t.c[1] > 1));
  return `${{ '+': '+', '-': '-', '*': '\\cdot ', ':': ':' }[mv.op]}${wrap ? bracket(s) : s}`;
}
function reason(mv, t) {
  if (mv.sp)
    return {
      expand: 'Ohne Klammer kannst du die Summanden einzeln verschieben.',
      root: 'Die Wurzel hebt das Quadrat auf.',
      square: 'Quadrieren hebt die Wurzel auf.',
      ln: 'Der Logarithmus holt die Unbekannte aus dem Exponenten.',
      binom: 'Als Quadrat geschrieben steht $x$ nur noch einmal da.',
      factor: 'Jeder Summand enthält $x$, also kannst du es ausklammern.',
      zero: 'Ein Produkt ist 0, wenn einer der Faktoren 0 ist.',
    }[mv.sp];
  const s = `$${keyTex(mv.key)}$`;
  if (mv.op === '+' || mv.op === '-')
    return t.extra?.includes('binom') && mv.op === '+' && !has(mv.key.t, t.x)
      ? `${s} addieren bringt dich zum vollständigen Quadrat oder räumt die Zahl weg.`
      : `So fällt ${s} auf einer Seite weg.`;
  return mv.op === '*' ? `Mal ${s}: Der Nenner fällt weg.` : `Geteilt durch ${s}: Der Faktor vor der Unbekannten fällt weg.`;
}

/* ---------------- playing ---------------- */
const press = (on, o, content) =>
  h(
    'button',
    {
      class: 'btn',
      type: 'button',
      'aria-pressed': String(on),
      style: { minHeight: '46px', whiteSpace: 'nowrap', ...o.style },
      onclick: o.onclick,
    },
    content,
  );
const OPS = [
  ['+', '+', 'plus'],
  ['-', '−', 'minus'],
  ['*', '·', 'times'],
  [':', ':', 'divided by'],
];

function play(stage, t0, ctx) {
  let t = t0.sys ? null : t0,
    tries = 0,
    slowed = false;
  const st = t && begin(t),
    top = []; // lines of the two-equation part
  if (t) t = ready(t);
  let hist = t ? [{ st }] : [],
    pick = {},
    finished = false;
  const sysBest = t0.sys && shortestSystem(t0.sys),
    least = () => (t0.sys ? sysBest.n : best.length);
  const best = t && way(st, t);
  const eq = (r) =>
    `${poly([r[0], 0])}${r[1] ? (r[1] > 0 && r[0] ? '+' : '') + poly([r[1], 0], 'y') : ''}`.replace(/^0(?=.)/, '') + `=${r[2]}`;
  const lines = () => [
    ...(t && top.length ? top.slice(0, -1) : top).map((l) => ({ ...l })),
    ...hist.map((x, i) => ({ tex: big(lineOf(x.st)), op: hist[i + 1]?.op, note: i || !top.length ? null : top.at(-1).note })),
  ];
  const used = () => top.filter((l) => l.step).length + Math.max(0, hist.length - 1);
  if (t0.sys) t0.sys.forEach((r, i) => top.push({ tex: `\\text{${i ? 'II' : 'I'}:}\\quad{${eq(r)}}` }));

  const draw = (scroll) => {
    const goal = h('p', { class: 'ex-goal' }, rich(t0.goal)),
      card = h('div', { class: 'card' }, linesEl(lines()));
    if (t && solved(hist.at(-1).st, t)) return end(goal, card);
    stage.replaceChildren(
      goal,
      card,
      ...(t ? controls() : sysControls()),
      h(
        'div',
        { class: 'btn-row' },
        h('button', { class: 'btn', disabled: !used(), onclick: undo }, 'Undo'),
        h('button', { class: 'btn', disabled: !used(), onclick: restart }, 'Start again'),
      ),
      h('button', { class: 'btn ghost', onclick: help }, 'Show me a good step'),
    );
    if (scroll) reveal(card);
  };
  function controls() {
    const cur = hist.at(-1).st,
      keys = keysOf(cur, t),
      sel = pick.sp ? { sp: pick.sp } : pick.op && pick.key ? { op: pick.op, key: pick.key } : null;
    const set = (o) => () => {
      pick = o;
      ctx.say();
      draw();
    };
    return [
      h('div', { class: 'small muted' }, 'Do this on both sides:'),
      h(
        'div',
        { class: 'pick-row' },
        OPS.map(([op, s, name]) => {
          const b = press(pick.op === op, { onclick: set({ op, key: pick.key }) }, s);
          b.setAttribute('aria-label', name);
          return b;
        }),
      ),
      h(
        'div',
        { class: 'pick-row' },
        keys.map((key) =>
          press(
            pick.key?.id === key.id,
            { style: { flex: '1 1 auto', minWidth: '48px' }, onclick: set({ op: pick.op, key }) },
            tex(keyTex(key)),
          ),
        ),
      ),
      t.extra?.length
        ? h(
            'div',
            { class: 'pick-row' },
            t.extra.map((sp) =>
              press(
                pick.sp === sp,
                { style: { flex: '1 1 auto', fontWeight: '500', paddingInline: '.7rem' }, onclick: set({ sp }) },
                rich(SPECIAL[sp].name),
              ),
            ),
          )
        : null,
      h(
        'button',
        { class: 'btn primary block', onclick: () => go(sel) },
        'Apply ',
        sel ? (sel.sp ? rich(SPECIAL[sel.sp].name) : tex(opTex(sel))) : '',
      ),
    ].filter(Boolean);
  }
  function go(mv) {
    if (!mv)
      return ctx.say(null, pick.op ? 'Now pick what to use it with.' : pick.key ? 'Now pick +, −, · or : for it.' : 'Pick a step first.');
    const cur = hist.at(-1).st,
      next = apply(cur, mv, t);
    if (next.hint) return ctx.say(null, next.hint);
    if (cur.rel !== '=' && (mv.op === '*' || mv.op === ':')) return askSign(mv, cur, next);
    ctx.say();
    push(mv, next);
  }
  function push(mv, next) {
    hist.push({ st: next, op: opTex(mv, next) });
    pick = {};
    count();
    draw(true);
  }
  function count() {
    tries++;
    if (slowed || tries <= 3 * least() + 6) return;
    slowed = true;
    ctx.slip(
      `Du bist schon ${tries} Schritte unterwegs, es geht in ${least()}. Überlege bei jedem Schritt: Was steht noch bei der Unbekannten, und wie wird man es los?`,
    );
  }
  function askSign(mv, cur, next) {
    const m = mv.key.t,
      neg = m.c[0] < 0,
      op = opTex(mv);
    const opt = (rel) =>
      h(
        'button',
        {
          class: 'option',
          onclick: (e) => {
            if (rel !== next.rel) {
              e.currentTarget.classList.add('wrong');
              e.currentTarget.disabled = true;
              return ctx.slip(
                `${neg ? `$${keyTex(mv.key)}$ ist negativ: Das Zeichen dreht um.` : `$${keyTex(mv.key)}$ ist positiv: Das Zeichen bleibt.`} Zum Vergleich: $2 < 3$, aber $-2 > -3$.`,
                { at: e.currentTarget },
              );
            }
            ctx.say();
            push(mv, next);
          },
        },
        tex(big(lineOf({ ...next, rel }))),
      );
    const shown = [cur.rel, FLIP[cur.rel]];
    stage.replaceChildren(
      h('p', { class: 'ex-goal' }, rich(t0.goal)),
      h('div', { class: 'card' }, linesEl(lines().map((l, i, a) => (i === a.length - 1 ? { ...l, op } : l)))),
      h(
        'div',
        { class: 'ex-do' },
        h('b', null, rich(`Du rechnest auf beiden Seiten $${op}$.`)),
        h('div', null, 'Wohin zeigt das Zeichen jetzt?'),
      ),
      h('div', { class: 'options' }, shown.map(opt)),
      h(
        'button',
        {
          class: 'btn',
          onclick: () => {
            ctx.say();
            draw();
          },
        },
        'Back',
      ),
    );
    ctx.say();
  }
  function undo() {
    ctx.say();
    pick = {};
    if (hist.length > 1) hist.pop();
    else if (t0.sys) {
      top.pop();
      t = null;
      hist = [];
    }
    draw();
  }
  function restart() {
    ctx.say();
    pick = {};
    if (t0.sys) {
      top.length = 2;
      t = null;
      hist = [];
    } else hist.length = 1;
    draw();
  }
  function help() {
    ctx.slip();
    if (!t) {
      const { k, g, m } = sysBest;
      ctx.say(null, 'So haben beide Gleichungen bei einer Variablen gleich viele, und sie fällt weg.');
      return combine(k, g, m);
    }
    const cur = hist.at(-1).st,
      w = way(cur, t);
    if (!w) {
      ctx.say(null, 'Von hier aus wird es unnötig lang. Ich gehe eine Zeile zurück.');
      if (hist.length > 1) hist.pop();
      pick = {};
      return draw();
    }
    const next = apply(cur, w[0], t);
    ctx.say(null, `${reason(w[0], t)}${next.rel !== cur.rel ? ' Die Zahl ist negativ, also dreht das Zeichen.' : ''}`);
    push(w[0], next);
  }

  /* two equations */
  function sysControls() {
    const [k1, k2] = factorsFor(t0.sys);
    const row = (name, list, id) =>
      h(
        'div',
        { class: 'row', style: { gap: '.6rem', alignItems: 'center', flexWrap: 'nowrap' } },
        h('b', { style: { width: '2.3rem', flex: 'none' } }, name),
        h(
          'div',
          { class: 'pick-row', style: { flex: '1' } },
          list.map((n) =>
            press(
              pick[id] === n,
              {
                onclick: () => {
                  pick = { ...pick, [id]: n };
                  ctx.say();
                  draw();
                },
              },
              n === '-' ? '−' : String(n),
            ),
          ),
        ),
      );
    const ready = pick.k && pick.g && pick.m;
    return [
      h('div', { class: 'small muted' }, 'Multiply each equation, then add or subtract:'),
      row('I ·', k1, 'k'),
      row('', ['+', '-'], 'g'),
      row('II ·', k2, 'm'),
      h(
        'button',
        {
          class: 'btn primary block',
          onclick: () => {
            if (!ready) return ctx.say(null, 'Pick a number for I, a number for II, and + or −.');
            ctx.say();
            combine(pick.k, pick.g, pick.m);
          },
        },
        'Apply ',
        ready ? tex(comboTex(pick.k, pick.g, pick.m)) : '',
      ),
    ];
  }
  function combine(k, g, m) {
    const r = comboOf(t0.sys, k, g, m);
    pick = {};
    const l = { tex: eq(r), note: `$${comboTex(k, g, m)}$`, step: true };
    if (r[0] && r[1]) {
      top.push(l);
      ctx.say(null, 'Erlaubt, aber beide Variablen sind noch da. Achte darauf, dass vor $x$ oder vor $y$ am Schluss 0 steht.');
      count();
      return draw(true);
    }
    top.push(l);
    t = sysEq(r);
    const s = begin(t);
    hist = [{ st: s }];
    count();
    draw(true);
  }
  function end(goal, card) {
    if (finished) return;
    finished = true;
    const n = used(),
      min = least(),
      last = hist.at(-1).st,
      sols = solutions(last, t);
    let more = t0.why || '';
    if (t0.sys) {
      const [a, b, c] = t0.sys[0],
        x = (t0.sys[0][2] * t0.sys[1][1] - b * t0.sys[1][2]) / (a * t0.sys[1][1] - b * t0.sys[1][0]),
        y = (c - a * x) / b;
      more = `$${t.x} = ${t.x === 'x' ? x : y}$ in I eingesetzt gibt $${t.x === 'x' ? `y = ${y}` : `x = ${x}`}$. Die Lösung ist das Paar $(${x};\\, ${y})$.`;
    } else if (!t.formula && t.x === 'x' && last.rel === '=') {
      const good = sols.filter((s) => holds(t, value(s, {}))),
        bad = sols.filter((s) => !good.includes(s)),
        list = (l) => l.map((s) => `$x = ${sumTex(s)}$`).join(' und ');
      more = `${sols.length > 1 && !last.sols ? `Also ${list(good)}. ` : ''}${bad.length ? `${list(bad)} besteht die Probe nicht: Das ist eine Scheinlösung vom Quadrieren. ` : ''}${more}`;
    } else if (last.rel !== '=' && isLetter(last.R, t.x))
      more = `Von $x$ aus gelesen: $x ${REL[FLIP[last.rel]]} ${sumTex(last.L)}$. ${more}`;
    const parts = [goal, card];
    if (n > min && t0.start) {
      // the short way, to compare
      let s = begin(t);
      const short = [{ tex: big(lineOf(s)) }];
      for (const mv of best) {
        s = apply(s, mv, t);
        short.at(-1).op = opTex(mv, s);
        short.push({ tex: big(lineOf(s)) });
      }
      parts.push(h('div', { class: 'small muted' }, 'The short way:'), h('div', { class: 'card' }, linesEl(short)));
    }
    stage.replaceChildren(...parts);
    ctx.done(
      true,
      `Solved in ${n} step${n === 1 ? '' : 's'}. ${n <= min ? 'It can’t be done in fewer.' : `It works in ${min}.`} ${more}`.trim(),
    );
  }
  draw();
}
/** adds to a task: operands with x that are allowed, because the task excludes their zero, and the solution of a formula */
const ready = (t) => {
  const r = { ...t, allow: t.allow?.map((s) => sumKey(read(parse(s)))) },
    w = t.formula && way(begin(t), r);
  if (w)
    r.sol = solutions(
      w.reduce((st, mv) => apply(st, mv, r), begin(t)),
      r,
    )[0];
  return r;
};
const holds = (t, x) => {
  const [a, b] = split(t),
    p = evaluate(a, { [t.x]: x }),
    r = evaluate(b, { [t.x]: x });
  return Math.abs(p - r) < 1e-7 * Math.max(1, Math.abs(p));
};
const comboTex = (k, g, m) => `${k > 1 ? `${k} \\cdot ` : ''}\\text{I} ${g} ${m > 1 ? `${m} \\cdot ` : ''}\\text{II}`;

/** for the checker and its auto-player: the shortest list of clicks */
export const _test = {
  begin,
  way,
  apply,
  keysOf,
  movesOf,
  keyTex,
  opTex,
  solved,
  solutions,
  value,
  lineOf,
  shortestSystem,
  ready,
  stateKey,
};

export default exercise({
  id: 'choose',
  bank,
  play,

  verify(t) {
    const bad = [];
    for (const w of t.start?.match(/[A-Za-z]\w+/g) || [])
      if (t.formula && !t.names.includes(w) && !/^(pi|sqrt)$/.test(w)) bad.push(`unknown name ${w}`);
    if (t.sys) {
      // Cramer's rule, and the suggested step must remove exactly one variable
      const [[a, b, c], [d, e, f]] = t.sys,
        D = a * e - b * d,
        s = shortestSystem(t.sys);
      if (!D || !Number.isInteger((c * e - b * f) / D) || !Number.isInteger((a * f - c * d) / D)) bad.push('no whole-number solution');
      if (!s || s.n > 2) bad.push('no short way');
      return bad;
    }
    const [A, B, rel] = split(t),
      T1 = ready(t),
      s0 = begin(t),
      path = way(s0, T1);
    if (!path?.length) return [`no way to the solution, or solved at the start: ${t.start} for ${t.x}`];
    const states = [s0];
    for (const mv of path) states.push(apply(states.at(-1), mv, T1));
    // a few random legal steps must not change the solutions either
    let s = s0;
    for (let i = 0; i < 5; i++) {
      const mv = R.pick(movesOf(s, T1)),
        n = mv && apply(s, mv, T1);
      if (n && !n.hint && !solved(n, T1)) states.push((s = n));
    }
    for (const x of states) if (/undefined|NaN|null|--|\+-|\+\+|\{\}/.test(lineOf(x))) bad.push(`odd line ${lineOf(x)} from ${t.start}`);
    const end = states[path.length],
      sols = solutions(end, T1),
      near = (p, r) => Math.abs(p - r) < 2e-6 * Math.max(1, Math.abs(p), Math.abs(r));
    const cmp = (p, r, o) => {
      const eq = Math.abs(p - r) < 1e-11 * Math.max(1, Math.abs(p));
      return eq ? !!o[1] : o[0] === '<' ? p < r : p > r;
    };
    const ok = (x, env) =>
      x.sols ||
      (!x.L.length && Math.abs(value(x.R, env)) < 1e-3) ||
      (!x.R.length && Math.abs(value(x.L, env)) < 1e-3) ||
      [1, -1].some((g) => near(value(x.L, { ...env, '±': g }), value(x.R, { ...env, '±': g })));
    if (rel !== '=') {
      for (let x = -20.5; x < 21; x += 0.5)
        for (const z of states) {
          const e = { x };
          if (cmp(evaluate(A, e), evaluate(B, e), rel) !== cmp(value(z.L, e), value(z.R, e), z.rel))
            return [`${lineOf(z)} is not equivalent to ${t.start}`];
        }
      return bad;
    }
    const vars = [...freeVars(B, freeVars(A))].filter((v) => v !== t.x);
    let tested = 0;
    const miss = {};
    for (let k = 0; k < 60 && tested < 3; k++) {
      const env = Object.fromEntries(vars.map((v) => [v, /^(sin|cos)/.test(v) ? 0.1 + 0.8 * Math.random() : 0.3 + 4 * Math.random()]));
      for (const x of sols) {
        const e = { ...env, [t.x]: value(x, env) };
        if (!Number.isFinite(e[t.x]) || (t.formula && e[t.x] <= 0)) continue;
        const p = evaluate(A, e),
          r = evaluate(B, e);
        if (!Number.isFinite(p) || !Number.isFinite(r)) continue;
        tested++;
        if (!near(p, r)) bad.push(`${t.x} = ${sumTex(x)} does not solve ${t.start}`);
        states.forEach((z, i) => {
          if (
            !z.sols &&
            Number.isFinite(value(z.L, e)) &&
            Number.isFinite(value(z.R, e)) &&
            !ok(z, e) &&
            (i <= path.length || (miss[i] = (miss[i] || 0) + 1) > 1)
          )
            bad.push(`${lineOf(z)} does not follow from ${t.start}`);
        });
      }
    }
    if (!tested) bad.push(`never testable: ${t.start} for ${t.x}`);
    if (!vars.length) {
      // no root of the start line may be missing
      const f = (x) => evaluate(A, { x }) - evaluate(B, { x }),
        at = sols.map((x) => value(x, {}));
      for (let x = -80.013; x < 80; x += 0.05) {
        const p = f(x),
          r = f(x + 0.05);
        if (
          p * r < 0 &&
          Math.abs(p) + Math.abs(r) < 1e4 &&
          Math.abs(f(x + 0.025)) <= Math.max(Math.abs(p), Math.abs(r)) &&
          !at.some((v) => v > x - 0.01 && v < x + 0.06)
        )
          bad.push(`${t.start}: a solution near ${x.toFixed(2)} is missing`);
      }
    }
    return [...new Set(bad)];
  },
});
