// Shared base of the maths exercises (line by line, find the mistake, hit the curve, …).
// One exercise = one file here: a bank of task generators per block, a way to draw and play one task,
// and verify(task), which tools/exercises/check.js runs over hundreds of fresh tasks.
import { readExpr, freeVars, evaluate, toTex } from '../../math/expr.js';
import { localDecimals } from '../../math/decimals.js';
import { mathInput } from '../../math/input.js';
import { tex } from '../../math/render.js';
import { h, rich, feedback, vibrate, shuffle } from '../../core/ui.js';

export { h, rich, tex, shuffle, vibrate, mathInput };

/* ---------------- random numbers ---------------- */
export const R = {
  /** whole number from a to b, never one of `not` */
  int(a, b, ...not) { let v; do v = a + Math.floor(Math.random() * (b - a + 1)); while (not.includes(v)); return v; },
  pick: (list) => list[Math.floor(Math.random() * list.length)],
  shuffle,
};
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

/* ---------------- writing maths as typed text ("3x-4", "5x/3") ---------------- */
/** "+3" / "-3" / "" for 0 */
export const plus = (n) => (n > 0 ? `+${n}` : n < 0 ? String(n) : '');
/** poly([2,-3,5]) = "2x^2-3x+5" (highest power first) */
export function poly(coeffs, v = 'x') {
  const n = coeffs.length - 1;
  let s = '';
  coeffs.forEach((c, i) => {
    if (!c) return;
    const p = n - i, x = p > 1 ? `${v}^${p}` : p ? v : '';
    const a = Math.abs(c) === 1 && x ? '' : String(Math.abs(c));
    s += (c < 0 ? '-' : s ? '+' : '') + a + x;
  });
  return s || '0';
}
/** reduced fraction as text: frac(6,-4) = "-3/2" */
export const frac = (n, d) => { const g = gcd(n, d) * Math.sign(d) || 1; return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
/** German number for running text: 2.5 → "2,5", -3 → "−3" */
export const num = (v, digits = 6) => String(+(+v).toFixed(digits)).replace('.', ',').replace('-', '−');

/* ---------------- reading and comparing ---------------- */
/** An expression as LaTeX. names = variables with more than one character, e.g. ['v0']. */
export const exprTex = (src, names) => localDecimals(toTex(readExpr(src, names)), true);
/** An equation (or a plain expression) as LaTeX: "3x-4=2" */
export const lineTex = (src, names) => String(src).split('=').map((p) => exprTex(p, names)).join(' = ');
/** Reads "left = right"; throws when it isn't one equation. */
export function readLine(src, names) {
  const parts = String(src).split('=');
  if (parts.length !== 2) throw new Error('needs one =');
  return parts.map((p) => readExpr(p, names));
}
export const size = (ast) => (ast.t === 'bin' ? 1 + size(ast.a) + size(ast.b) : ast.args ? 1 + ast.args.reduce((n, x) => n + size(x), 0) : ast.a ? size(ast.a) + (ast.t === 'neg' ? 0 : 1) : 1);

const PTS = [0.37, 0.83, 1.37, 2.71, 4.3, 5.13, 7.9, 11.3];
/** Do two expressions (text or tree) always have the same value? positive: only try positive values (physics, roots). */
export function same(a, b, { names, positive = false, tol = 1e-7 } = {}) {
  const A = typeof a === 'string' ? readExpr(a, names) : a, B = typeof b === 'string' ? readExpr(b, names) : b;
  const vars = [...freeVars(B, freeVars(A))].sort();
  let tested = 0;
  for (const s of positive ? [1] : [1, -1]) {
    for (let k = 0; k < PTS.length; k++) {
      const pt = Object.fromEntries(vars.map((v, i) => [v, s * PTS[(k + i * 3) % PTS.length] * (1 + i * 0.13)]));
      const p = evaluate(A, pt), q = evaluate(B, pt);
      if (!Number.isFinite(q) && !Number.isFinite(p)) continue;
      if (!Number.isFinite(p) || !Number.isFinite(q) || Math.abs(p - q) > tol * Math.max(1e-9, Math.abs(p), Math.abs(q), vars.length ? 1 : 0)) return false;
      tested++;
    }
  }
  return tested >= 2;
}

/* ---------------- drawing ---------------- */
const NS = 'http://www.w3.org/2000/svg';
export const C = { a: 'var(--accent)', b: 'var(--draw-b)', c: 'var(--draw-c)', t: 'var(--text)', m: 'var(--faint)', g: 'var(--good)' };
/**
 * A coordinate plane that is redrawn as often as you like.
 *   const p = plane({ x: [-3, 5], y: [-5, 5], label: 'your curve and the target' });   el: p.el
 *   p.clear(); p.fn((x) => x * x, { c: 'a', w: 3 }); p.dot(1, 2); p.arrow([0,0], [2,1], { c: 'b' }); p.text(1, 2, 'P')
 * equal: true = same scale on both axes (vectors!). numbers: false hides the axis numbers. grid: step of the grid lines.
 */
export function plane({ x, y, height = 280, equal = false, grid = 1, gridY = grid, numbers = true, axes = true, xName = '', yName = '', label = '' }) {
  const W = 340, pad = { l: 26, r: 14, t: 16, b: 22 };
  const sx = (W - pad.l - pad.r) / (x[1] - x[0]);
  const H = equal ? (y[1] - y[0]) * sx + pad.t + pad.b : height;
  const sy = (H - pad.t - pad.b) / (y[1] - y[0]);
  const X = (v) => pad.l + (v - x[0]) * sx, Y = (v) => H - pad.b - (v - y[0]) * sy;
  const svg = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: `0 0 ${W} ${H.toFixed(1)}`, role: 'img', 'aria-label': label })) svg.setAttribute(k, v);
  svg.classList.add('plane');
  const el = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) { if (/var\(/.test(v)) e.style.setProperty(k, v); else e.setAttribute(k, typeof v === 'number' ? +v.toFixed(2) : v); }
    if (text != null) e.textContent = text;
    svg.append(e); return e;
  };
  const st = ({ c = 't', w = 2, dash = false } = {}) => ({ stroke: C[c] || c, 'stroke-width': w, 'stroke-dasharray': dash ? '6 6' : null, fill: 'none', 'stroke-linejoin': 'round' });
  const text = (px, py, s, { c = 'm', anchor = 'middle', size = 12 } = {}) => el('text', { x: px, y: py, fill: C[c] || c, 'text-anchor': anchor, 'font-size': size }, s);
  const base = () => {
    const [x0, x1] = x, [y0, y1] = y, ox = Math.min(Math.max(0, x0), x1), oy = Math.min(Math.max(0, y0), y1);
    for (let v = Math.ceil(x0 / grid) * grid; v <= x1 + 1e-9; v += grid) {
      el('path', { d: `M${X(v)} ${Y(y0)}V${Y(y1)}`, stroke: 'var(--line)', 'stroke-width': 1 });
      if (numbers && axes && Math.abs(v) > 1e-9) text(X(v), Y(oy) + 14, num(v, 3));
    }
    for (let v = Math.ceil(y0 / gridY) * gridY; v <= y1 + 1e-9; v += gridY) {
      el('path', { d: `M${X(x0)} ${Y(v)}H${X(x1)}`, stroke: 'var(--line)', 'stroke-width': 1 });
      if (numbers && axes && Math.abs(v) > 1e-9) text(X(ox) - 5, Y(v) + 4, num(v, 3), { anchor: 'end' });
    }
    if (axes) {
      el('path', { d: `M${X(x0)} ${Y(oy)}H${X(x1)}M${X(ox)} ${Y(y0)}V${Y(y1)}`, stroke: 'var(--faint)', 'stroke-width': 1.5 });
      if (xName) text(X(x1), Y(oy) - 6, xName, { anchor: 'end', c: 't' });
      if (yName) text(X(ox) + 6, Y(y1) + 2, yName, { anchor: 'start', c: 't' });
    }
  };
  const api = {
    el: h('div', { class: 'plane-box' }, svg), svg, X, Y, W, H,
    clear() { svg.replaceChildren(); base(); return api; },
    /** a function graph; leaves gaps where it leaves the plane or isn't defined */
    fn(f, o = {}) {
      const [a, b] = o.from != null ? [o.from, o.to] : x, n = 240; let d = '', pen = false, prev = null;
      const m = (y[1] - y[0]) * 0.02;
      for (let i = 0; i <= n; i++) {
        const t = a + ((b - a) * i) / n, v = f(t);
        const ok = Number.isFinite(v) && v >= y[0] - m && v <= y[1] + m && !(prev != null && Math.abs(v - prev) > (y[1] - y[0]) * 0.8);
        if (ok) { d += `${pen ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(v).toFixed(1)}`; }
        pen = ok; prev = Number.isFinite(v) ? v : null;
      }
      if (d) el('path', { d, ...st({ w: 3, ...o }) });
      return api;
    },
    line(p, q, o) { el('path', { d: `M${X(p[0])} ${Y(p[1])}L${X(q[0])} ${Y(q[1])}`, ...st(o) }); return api; },
    area(pts, o = {}) { el('path', { d: `M${pts.map((p) => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('L')}Z`, fill: C[o.c || 'a'], 'fill-opacity': o.o ?? 0.18, stroke: 'none' }); return api; },
    dot(px, py, { c = 'a', r = 5, ring = false } = {}) { el('circle', { cx: X(px), cy: Y(py), r, fill: ring ? 'none' : C[c] || c, stroke: ring ? C[c] || c : null, 'stroke-width': ring ? 2 : null, 'stroke-dasharray': ring ? '4 4' : null }); return api; },
    arrow(p, q, { c = 'a', w = 3.5 } = {}) {
      const a = [X(p[0]), Y(p[1])], b = [X(q[0]), Y(q[1])], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 1) return api;
      const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], hd = Math.min(11, L * 0.6), n = [-u[1] * hd * 0.5, u[0] * hd * 0.5], m = [b[0] - u[0] * hd, b[1] - u[1] * hd];
      el('path', { d: `M${a.map((v) => v.toFixed(1)).join(' ')}L${m.map((v) => v.toFixed(1)).join(' ')}`, ...st({ c, w }) });
      el('path', { d: `M${b.join(' ')}L${m[0] + n[0]} ${m[1] + n[1]}L${m[0] - n[0]} ${m[1] - n[1]}Z`, fill: C[c] || c });
      return api;
    },
    /** a label at a point; dx/dy shift it in drawing units (340 = full width) */
    text(px, py, s, { dx = 0, dy = -10, ...o } = {}) { text(X(px) + dx, Y(py) + dy, s, { c: 't', size: 13, ...o }); return api; },
    /** taps: f(x, y) in plane coordinates */
    onTap(f) { svg.addEventListener('click', (e) => { const r = svg.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W, py = ((e.clientY - r.top) / r.height) * H; f(x[0] + (px - pad.l) / sx, y[0] + (H - pad.b - py) / sy); }); return api; },
  };
  return api.clear();
}

/** A slider with its name (LaTeX) and value. onInput(value) */
export function slider({ name, min, max, step = 1, value, onInput, show = num, label = name }) {
  const out = h('b', { class: 'num' }, show(value));
  const input = h('input', { type: 'range', min, max, step, value, 'aria-label': label, oninput: () => { out.textContent = show(+input.value); onInput(+input.value); } });
  input.value = value; // after min/max, or the browser clips it
  return { el: h('div', { class: 'slide' }, h('span', null, tex(name)), input, out), input, set(v) { input.value = v; out.textContent = show(+v); }, value: () => +input.value, disable() { input.disabled = true; } };
}

/** The written lines of a solution: [{ tex, op? (LaTeX, shown on the right after the bar), note? }] */
export const linesEl = (lines) => h('div', { class: 'eq-lines' }, lines.map((l) => h('div', { class: 'eq-line' },
  l.note ? h('div', { class: 'small muted eq-note' }, rich(l.note)) : null,
  h('div', { class: 'eq-main' }, tex(l.tex)), l.op ? h('div', { class: 'eq-op' }, tex(l.op)) : null)));

/* ---------------- the frame around every exercise ---------------- */
const keyOf = (lb) => String(lb?.id || '').replace(/^rm-(sf-physik-am|mathematik|physik)-/, '');
/**
 * Turns an exercise into a minigame.
 *   bank    { 'mathematik-01-1': [() => task, …], … }     generators make a new task with fresh numbers each time
 *   play    (stage, task, ctx)   draws the task into stage. ctx.say(ok, text) shows feedback (ok: true/false/null = neutral);
 *                                ctx.done(right, text?) ends the task once: right = solved without a slip.
 *                                ctx.slip() notes a mistake (then ctx.done() counts as not right).
 *   verify  (task) => ['what is wrong', …]                 used by tools/exercises/check.js
 */
export function exercise({ bank, play, rounds = 3, ...def }) {
  return {
    minutes: 4, hands: true, ...def, bank, play,
    available: (lb) => (bank[keyOf(lb)]?.length || 0) > 0,
    mount(root, { lb, finish }) { playRounds(root, bank[keyOf(lb)], { play, rounds, finish }); },
  };
}
/** Plays `rounds` tasks one after the other; gens = functions that make a task. */
export function playRounds(root, gens, { play, rounds, finish }) {
  let queue = [], round = 0, score = 0;
  const pips = h('div', { class: 'streak-pips', 'aria-hidden': 'true' }), count = h('div', { class: 'small muted' }), stage = h('div');
  const marks = [];
  root.append(h('div', { class: 'row', style: { marginBottom: '1rem' } }, pips, count), stage);
  const next = () => {
    if (round >= rounds) return finish({ score, max: rounds });
    if (!queue.length) queue = shuffle(gens);
    const task = queue.pop()();
    round++;
    const paint = () => { pips.replaceChildren(...Array.from({ length: rounds }, (_, i) => h('i', { class: marks[i] === true ? 'on' : marks[i] === false ? 'off' : '' }))); count.textContent = `${round} of ${rounds}`; };
    paint();
    runTask(stage, task, play, (right) => {
      marks[round - 1] = right; if (right) score++;
      paint();
      const btn = h('button', { class: 'btn primary block', onclick: next }, round < rounds ? 'Next one' : 'See result');
      stage.append(btn);
      btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    window.scrollTo(0, 0);
  };
  next();
}
/** Plays one task in `stage`; calls onDone(right) once. Also used by the checker. */
export function runTask(stage, task, play, onDone) {
  let slips = 0, over = false;
  const body = h('div', { class: 'stack' }), fb = h('div', { class: 'ex-fb', 'aria-live': 'polite' });
  stage.replaceChildren(h('div', { class: 'stack fade-in' }, body, fb));
  const say = (ok, text) => fb.replaceChildren(!text ? '' : ok == null ? h('div', { class: 'small', style: { color: 'var(--warn)' } }, rich(text)) : feedback(ok, '', text));
  play(body, task, {
    say,
    slip(text) { slips++; vibrate([25, 30, 25]); if (text) say(false, text); },
    done(right = true, text) {
      if (over) return;
      over = true;
      const ok = right && !slips;
      if (right) vibrate(15);
      if (text) say(right, text);
      onDone(ok);
    },
  });
}
