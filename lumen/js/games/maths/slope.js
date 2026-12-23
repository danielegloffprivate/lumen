// Draw the derivative: read slopes off a curve and watch f′ appear – and backwards: areas become heights of F.
import { exercise, h, rich, tex, R, plus, exprTex, plane, slider, mathInput, num } from './kit.js';
import { readExpr, evaluate, calc } from '../../math/expr.js';

/* A graph is an expression in x ('x^2/2-1') or a list of pieces [[from, to, 'expression'], …].
   Tasks: { m: 'slope' | 'build' | 'which' | 'secant' | 'limit' | 'tap' | 'smooth' | 'tangent' | 'field' | 'euler', goal, …, why } */

/* ---------------- polynomials as text ---------------- */
const part = (c) => { for (const d of [1, 2, 3, 4, 6, 8, 12]) if (Math.abs(c * d - Math.round(c * d)) < 1e-9) return [Math.round(c * d), d]; return [c, 1]; };
/** P(1/3, 0, -1) = 'x^3/3-x' */
const P = (...cs) => cs.reduce((s, c, i) => {
  if (Math.abs(c) < 1e-9) return s;
  const [n, d] = part(c), p = cs.length - 1 - i, x = p > 1 ? `x^${p}` : p ? 'x' : '', a = Math.abs(n);
  return `${s}${n < 0 ? '-' : s ? '+' : ''}${a === 1 && x ? '' : a}${x}${d > 1 ? `/${d}` : ''}`;
}, '') || '0';
const dC = (cs) => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
const iC = (cs, C = 0) => [...cs.map((c, i) => c / (cs.length - i)), C];
const at = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
/** coefficients of p(x − u) for p up to degree 4 */
const shift = (cs, u) => cs.reduce((acc, c) => { const r = [...acc, 0]; acc.forEach((a, i) => { r[i + 1] -= u * a; }); r[r.length - 1] += c; return r; }, []);
const neg = (e) => (Array.isArray(e) ? e.map(([a, b, x]) => [a, b, `-(${x})`]) : `-(${e})`);
/** straight pieces through points */
const lines = (pts) => pts.slice(1).map(([x, y], i) => { const [p, q] = pts[i], m = (y - q) / (x - p); return [p, x, P(m, q - m * p)]; });
const seq = (a, n, d = 1) => Array.from({ length: n }, (_, i) => a + i * d);

/* ---------------- graphs ---------------- */
const cache = new Map();
const fnOf = (e) => {
  if (Array.isArray(e)) { const ps = e.map(([a, b, x]) => [a, b, fnOf(x)]); return (x) => { const p = ps.find((q, i) => x >= q[0] && (x < q[1] || (i === ps.length - 1 && x <= q[1]))); return p ? p[2](x) : NaN; }; }
  if (!cache.has(e)) { if (cache.size > 300) cache.clear(); cache.set(e, readExpr(e)); }
  const ast = cache.get(e);
  return (x) => { try { return evaluate(ast, { x }); } catch { return NaN; } };
};
const T = (e, v = 'x') => exprTex(e).replace(/(?<![a-z\\])x(?![a-z])/g, v).replace(/\\frac\{-/g, '-\\frac{').replace(/(\d) ?\\cdot ?(?=\\(sin|cos|ln))/g, '$1');
/** keeps formulas, their full stop and «s-t» on one line, and closes the gap in ]−∞ */
const tidy = (s) => String(s).replace(/\$([a-zA-Z])\$-\$([a-zA-Z])\$/g, '$$$1\\text{-}$2$$').replace(/\$-(?=[$A-Z])/g, '$\u2011').replace(/\$([^$]+)\$([.,:?]?)/g, (_, m, end) => { const x = m.replace(/\]-/g, ']{-}'); return `$${x.length < 60 ? `{${x}}` : x}${end ? `\\text{${end}}` : ''}$`; });
const said = (s) => rich(tidy(s));
const PI = Math.PI;
/** 1.57… → «π/2» when the axis counts in π */
const lab = (v, pi) => {
  if (!pi) return num(v, 2);
  const [n, d] = part(v / PI); if (!n) return '0';
  return `${n < 0 ? '−' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}π${d > 1 ? `/${d}` : ''}`;
};
const stepFor = (span, most = 7) => (span < 2.7 ? 0.5 : 0) || [1, 2, 5, 10, 20, 50, 100, 200].find((q) => span / q <= most) || 500;
const span = (es, a, b, extra = []) => {
  const v = [0, ...extra]; for (const e of es) { const f = fnOf(e); for (let i = 0; i <= 80; i++) { const y = f(a + ((b - a) * i) / 80); if (Number.isFinite(y)) v.push(y); } }
  const lo = Math.min(...v), hi = Math.max(...v), pad = (hi - lo) * 0.09 || 1; return [lo ? lo - pad : -pad * 0.4, hi ? hi + pad : pad * 0.4];
};
/** plane with its numbers in the margins, where no curve runs through them */
function board({ x, y, from = x[0], height = 182, up = '', xn = 'x', pi, gx = 1, label, equal }) {
  const gy = stepFor(y[1] - y[0]), grid = pi || gx;
  const p = plane({ x, y, height, grid, gridY: gy, numbers: false, equal, label });
  const clear = p.clear;
  p.clear = () => {
    clear(); const [x0, x1] = x, [y0, y1] = y;
    for (let v = Math.ceil(x0 / grid - 1e-9) * grid; v <= x1 + 1e-9; v += grid) if (xn.length > 1 || p.X(v) < p.W - 24) p.text(v, y0, lab(v, pi), { dy: 15, size: 12, c: 'm' });
    for (let v = Math.ceil(y0 / gy) * gy; v <= y1 + 1e-9; v += gy) if (p.Y(v) - p.Y(y1) > 4) p.text(x0, v, num(v, 2), { dx: -4, dy: 4, size: num(v, 2).length > 3 ? 11 : 12, anchor: 'end', c: 'm' });
    p.text(x0, y1, up, { dx: -24, dy: -5, anchor: 'start', size: 13 });
    if (xn.length > 1) p.text(x1, y1, `${xn} →`, { dx: 8, dy: -5, anchor: 'end', size: 13 }); else p.text(x1, y0, xn, { dx: 10, dy: 15, anchor: 'end', size: 13 });
    return p;
  };
  p.hole = (px, py, c) => { p.dot(px, py, { c, r: 4, ring: true }); const e = p.svg.lastChild; e.removeAttribute('stroke-dasharray'); e.style.fill = 'var(--card)'; return p; };
  /** the whole graph; pieces that do not meet end in a dot (belongs to it) or a ring */
  p.graph = (e, o = {}, ends = false) => {
    if (!Array.isArray(e)) return p.fn(fnOf(e), { from, to: x[1], ...o });
    e.forEach(([a, b, s]) => p.fn(fnOf(s), { from: Math.max(a, x[0]), to: Math.min(b, x[1]), ...o }));
    e.slice(1).forEach(([a, , s], i) => { const l = fnOf(e[i][2])(a), r = fnOf(s)(a); if (Math.abs(l - r) > 1e-6 && Math.max(Math.abs(l), Math.abs(r)) <= Math.max(-y[0], y[1])) { p.hole(a, l, o.c || 't'); if (ends) p.dot(a, r, { c: o.c || 't', r: 4 }); else p.hole(a, r, o.c || 't'); } });
    return p;
  };
  /** a short piece of a line with slope m, always the same length on the screen */
  p.piece = (px, py, m, { L = 34, ...o } = {}) => { const ux = p.X(1) - p.X(0), uy = p.Y(0) - p.Y(1), d = L / Math.hypot(ux, m * uy); const l = Math.max(px - d, x[0]), q = Math.min(px + d, x[1]); return p.line([l, py + m * (l - px)], [q, py + m * (q - px)], { c: 'a', w: 4, ...o }); };
  p.guide = (px) => p.line([px, y[0]], [px, y[1]], { c: 'a', w: 1.5, dash: true });
  return p.clear();
}
const btn = (text, f, cls = '') => h('button', { class: `btn ${cls}`, onclick: f }, text);
const goalEl = (t) => h('p', { class: 'ex-goal' }, said(t.goal));
const near = (a, b, tol = 1e-6) => a != null && b != null && Math.abs(a - b) <= tol;
const snap = (v, s) => +(Math.round(v / s) * s).toFixed(6);

/* ================ playing ================ */
const MODES = {
  /* the slope at each x, set as the height of a dot below */
  slope(stage, t, ctx) {
    const { xs, D } = t, n = t.n, L = (i) => `${n.v} = ${lab(xs[i], t.pi)}`, tol = t.tol || 1e-6;
    const G = xs.map(() => 0), touched = new Set(), f = fnOf(t.f);
    let sel = 0, over = false;
    const up = board({ x: t.x, y: span([t.f], t.from ?? t.x[0], t.x[1]), from: t.from, up: n.up, xn: n.xn, pi: t.pi, gx: t.gx, label: 'the given graph' });
    const low = board({ x: t.x, y: [-t.r * 1.08, t.r * 1.08], from: t.from, up: n.low, xn: n.xn, pi: t.pi, gx: t.gx, label: 'the slopes you set' });
    const picks = xs.map((x, i) => btn(lab(x, t.pi), () => pick(i)));
    const row = h('div', { class: 'pick-row', role: 'group', 'aria-label': 'Choose the place' }, picks);
    const sl = slider({ name: n.sl, min: -t.r, max: t.r, step: t.step, value: 0, label: 'slope', onInput: (v) => { G[sel] = v; touched.add(sel); draw(); } });
    const none = t.none ? btn('Not differentiable here', () => { G[sel] = null; touched.add(sel); draw(); }, 'ghost block') : null;
    const acts = h('div', { class: 'btn-row' }, btn('Check my derivative', check, 'primary'), btn('Show me', show, 'ghost'));
    const good = (i) => (D[i] == null ? G[i] === null : near(G[i], D[i], tol));
    low.onTap((x, y) => { if (over) return; sel = xs.reduce((b, q, i) => (Math.abs(q - x) < Math.abs(xs[b] - x) ? i : b), 0); G[sel] = Math.max(-t.r, Math.min(t.r, snap(y, t.step))); touched.add(sel); draw(); });
    const pick = (i) => { sel = i; draw(); };
    function draw() {
      up.clear(); low.clear();
      if (!over) { up.guide(xs[sel]); low.guide(xs[sel]); }
      up.graph(t.f, { c: 't' });
      if (over) low.graph(t.d, { c: 'g', w: 3 });
      xs.forEach((x, i) => {
        if (G[i] != null && (i === sel || over)) up.piece(x, f(x), G[i], over ? { c: 'a', w: 3, L: 20 } : {});
        up.dot(x, f(x), { c: i === sel && !over ? 'a' : 't', r: i === sel && !over ? 4.5 : 3.5 });
        const c = i === sel && !over ? 'a' : 'b';
        if (G[i] === null) low.text(x, 0, '×', { c, size: 24, dy: 8 });
        else low.dot(x, G[i], touched.has(i) || over ? { c, r: i === sel ? 7 : 6 } : { c, r: 6, ring: true });
      });
      sl.set(G[sel] ?? 0); if (G[sel] === null) sl.el.lastChild.textContent = '–';
      picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel && !over)));
      none?.setAttribute('aria-pressed', String(G[sel] === null));
    }
    function hint(i) {
      const d = D[i], g = G[i];
      if (d === null) return `Look closely at ${L(i)}: the curve has a corner. From the left it has another slope than from the right.`;
      if (g === null) return `At ${L(i)} the curve is smooth. One tangent fits there, so there is a slope.`;
      if (near(d, 0)) return `At ${L(i)} the curve is flat. Which slope does a horizontal tangent have?`;
      const dir = d > 0 ? 'rising' : 'falling';
      if (g * d <= 0) return `At ${L(i)} the curve is ${dir}, so the slope must be ${d > 0 ? 'positive' : 'negative'}.`;
      return `At ${L(i)} the curve is ${dir}, that is right, but it is ${Math.abs(d) > Math.abs(g) ? 'steeper' : 'less steep'} than your yellow line.`;
    }
    function check() {
      const i = xs.findIndex((_, k) => !good(k));
      if (i < 0) { over = true; draw(); row.remove(); none?.remove(); acts.remove(); sl.el.remove(); return ctx.done(true, t.why); }
      const known = xs.findIndex((_, k) => !good(k) && touched.has(k)), k = known < 0 ? i : known;
      sel = k; draw();
      if (known < 0) return ctx.say(null, `You have not set ${L(k)} yet. Turn the yellow line until it touches the curve there.`);
      ctx.slip(hint(k));
    }
    function show() {
      const i = xs.findIndex((_, k) => !good(k)); if (i < 0) return check();
      ctx.slip(); sel = i; G[i] = D[i]; touched.add(i); draw();
      ctx.say(null, D[i] === null ? `At ${L(i)} there is a corner: left and right slopes differ, so there is no derivative.` : `At ${L(i)} the slope is ${num(D[i], 2)}. Compare the yellow line with the curve.`);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, up.el, low.el), row, sl.el, none ?? '', acts); draw();
  },

  /* backwards: f is given, the heights of F are wanted. change of F = area under f */
  build(stage, t, ctx) {
    const { xs, V, fix } = t, n = t.n, tol = t.tol || 1e-6, L = (i) => lab(xs[i], t.pi), f = fnOf(t.f);
    const G = xs.map(() => V[fix]), touched = new Set([fix]);
    const order = [...seq(fix + 1, xs.length - fix - 1), ...seq(0, fix).reverse()];
    let sel = order[0], over = false;
    const from = (i) => (i > fix ? i - 1 : i + 1);
    const up = board({ x: t.x, y: span([t.f], t.from ?? t.x[0], t.x[1]), from: t.from, up: n.up, xn: n.xn, pi: t.pi, gx: t.gx, label: 'the given graph' });
    const [lo, hi] = t.r, low = board({ x: t.x, y: [lo - (hi - lo) * 0.05, hi + (hi - lo) * 0.05], from: t.from, up: n.low, xn: n.xn, pi: t.pi, gx: t.gx, label: 'the heights you set' });
    const picks = xs.map((x, i) => btn(L(i), () => { sel = i; draw(); })); picks[fix].disabled = true;
    const row = h('div', { class: 'pick-row', role: 'group', 'aria-label': 'Choose the place' }, picks);
    const sl = slider({ name: n.sl, min: lo, max: hi, step: t.step, value: V[fix], label: 'height', onInput: (v) => { G[sel] = v; touched.add(sel); draw(); } });
    const acts = h('div', { class: 'btn-row' }, btn('Check my graph', check, 'primary'), btn('Show me', show, 'ghost'));
    const good = (i) => near(G[i], V[i], tol);
    low.onTap((x, y) => { if (over) return; const i = xs.reduce((b, q, k) => (Math.abs(q - x) < Math.abs(xs[b] - x) ? k : b), 0); if (i === fix) return ctx.say(null, 'This dot is given. The others start from it.'); sel = i; G[i] = Math.max(lo, Math.min(hi, snap(y, t.step))); touched.add(i); draw(); });
    function draw() {
      up.clear(); low.clear();
      if (!over) {
        const [a, b] = [xs[from(sel)], xs[sel]].sort((p, q) => p - q), eps = 1e-9;
        for (const [s, c] of [[1, 'a'], [-1, 'c']]) up.area([[a, 0], ...seq(0, 61).map((k) => { const x = Math.min(b - eps, a + eps + ((b - a) * k) / 60); return [x, Math.max(0, f(x) * s) * s]; }), [b, 0]], { c, o: 0.35 });
        low.guide(xs[sel]);
      }
      up.graph(t.f, { c: 't' });
      if (over) low.graph(t.F, { c: 'g', w: 3 });
      xs.forEach((x, i) => { const c = i === fix ? 't' : i === sel && !over ? 'a' : 'b'; low.dot(x, G[i], touched.has(i) || over ? { c, r: i === sel && !over ? 7 : 6 } : { c, r: 6, ring: true }); });
      sl.set(G[sel]); picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel && !over)));
    }
    function hint(i) {
      const j = from(i), s = Math.sign(xs[i] - xs[j]), want = (V[i] - V[j]) * s, got = (G[i] - V[j]) * s, [a, b] = i > j ? [j, i] : [i, j], way = `From ${n.v} = ${L(a)} to ${L(b)},`;
      if (near(want, 0, tol)) return `${way} the areas above and below the axis cancel (or there is none). ${n.F} ends at the same height.`;
      const w = want > 0 ? 'rise' : 'fall';
      if (want * got <= 0) return `${way} the area lies ${want > 0 ? 'above' : 'below'} the axis, so ${n.F} must ${w}.${s < 0 ? ` That puts the dot at ${L(i)} ${want > 0 ? 'lower' : 'higher'} than the one at ${L(j)}.` : ''}`;
      return `${way} ${n.F} does ${w}, but ${Math.abs(want) > Math.abs(got) ? 'more' : 'less'} than you set. The change is the coloured area${t.formula ? '' : ': count the squares and mind the scale'}.`;
    }
    function check() {
      const bad = order.filter((i) => !good(i));
      if (!bad.length) { over = true; draw(); acts.remove(); sl.el.remove(); row.remove(); return ctx.done(true, t.why); }
      const set = bad.find((i) => touched.has(i) && good(from(i))) ?? bad[0]; sel = set; draw();
      if (!touched.has(sel)) return ctx.say(null, `You have not set ${n.v} = ${L(sel)} yet. The coloured area tells you how much ${n.F} changes.`);
      ctx.slip(hint(sel));
    }
    function show() {
      const i = order.find((k) => !good(k)); if (i == null) return check();
      ctx.slip(); sel = i; G[i] = V[i]; touched.add(i); draw(); const c = Math.abs(V[i] - V[from(i)]);
      ctx.say(null, `The area between ${n.v} = ${L(from(i))} and ${L(i)} is ${num(c, 2)}, so the height at ${L(i)} is ${num(V[i], 2)}.`);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, up.el, low.el), row, sl.el, acts); draw();
  },

  /* which of three small graphs belongs to it, and why? */
  which(stage, t, ctx) {
    const up = board({ x: t.x, y: span([t.f], ...t.x), height: 175, up: t.n.up, xn: t.n.xn, pi: t.pi, gx: t.gx, label: 'the given graph' });
    const guides = (p, w) => t.marks.forEach((x) => p.line([x, p.lo], [x, p.hi], { c: 'a', w, dash: true }));
    const yr = span([t.f], ...t.x); Object.assign(up, { lo: yr[0], hi: yr[1] }); guides(up, 1.2); up.graph(t.f, { c: 't' });
    const small = t.opts.map((o, i) => {
      const s = span([o.e], ...t.x), M = Math.max(-s[0], s[1]) * 1.05, p = plane({ x: t.x, y: [-M, M], height: 300, axes: false, numbers: false, grid: 1000, label: `graph ${'ABC'[i]}` });
      Object.assign(p, { lo: -M, hi: M }); p.line([t.x[0], 0], [t.x[1], 0], { c: 'm', w: 4 }); p.line([Math.max(0, t.x[0]), -M], [Math.max(0, t.x[0]), M], { c: 'm', w: 4 }); guides(p, 3);
      (Array.isArray(o.e) ? o.e : [[t.x[0], t.x[1], o.e]]).forEach(([a, b, e]) => p.fn(fnOf(e), { from: Math.max(a, t.x[0]), to: Math.min(b, t.x[1]), c: 'b', w: 9 }));
      return h('button', { class: 'option', style: { padding: '.3rem', textAlign: 'center' }, onclick: () => choose(i) }, p.el, h('b', null, 'ABC'[i]));
    });
    const grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '.5rem' } }, small), ask = h('div', { class: 'stack' });
    const right = t.opts.findIndex((o) => !o.hint);
    const show = btn('Show me', () => { ctx.slip(); ctx.say(); solved(); }, 'ghost');
    function choose(i) { if (i !== right) { small[i].classList.add('wrong'); small[i].disabled = true; return ctx.slip(t.opts[i].hint); } ctx.say(); solved(); }
    function solved() { small.forEach((b) => { b.disabled = true; }); small[right].classList.add('right'); show.remove(); askWhy(ask, t.then, ctx, t.why); }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, up.el), grid, ask, show);
  },

  /* the secant turns into the tangent */
  secant(stage, t, ctx) {
    const H = [2, 1, 0.5, 0.2, 0.1, 0.01], f = fnOf(t.f), { x0, n } = t, x = [x0 - 1.6, x0 + 2.4].map((v, i) => (t.pos && !i ? Math.max(0, v) : v));
    const p = board({ x, y: span([t.f], ...x), height: 215, up: n.up, xn: n.xn, label: 'curve and secant' }); let k = 0;
    const q = (d) => (f(x0 + d) - f(x0)) / d, out = h('div', { class: 'center' });
    const X0 = num(x0).replace(',', '{,}'), name = n.phys ? `\\frac{\\Delta ${n.F}}{\\Delta t}` : `\\frac{f(${X0}+h)-f(${X0})}{h}`;
    const sl = slider({ name: n.phys ? '\\Delta t' : 'h', min: 0, max: H.length - 1, value: 0, label: 'distance of the second point', show: (i) => num(H[i]), onInput: (i) => { k = i; draw(); } });
    const field = mathInput({ kind: 'number', pi: false, placeholder: 'the limit', onSubmit: check });
    const acts = h('div', { class: 'btn-row' }, btn('Check', check, 'primary'), btn('Show me', () => { ctx.slip(); end(false); }, 'ghost'));
    function draw(over) {
      const d = H[k], m = q(d); p.clear().graph(t.f, { c: 't' });
      if (over) p.fn((v) => f(x0) + t.a * (v - x0), { c: 'g', w: 3 }); else p.fn((v) => f(x0) + m * (v - x0), { c: 'b', w: 2.5 });
      if (d > 0.15 && !over) p.line([x0, f(x0)], [x0 + d, f(x0)], { c: 'a', w: 2, dash: true }).line([x0 + d, f(x0)], [x0 + d, f(x0 + d)], { c: 'a', w: 2, dash: true });
      if (!over) p.dot(x0 + d, f(x0 + d), { c: 'b' }); p.dot(x0, f(x0), { c: 'a' });
      out.replaceChildren(tex(`\\displaystyle ${over ? `${n.phys ? `${n.d}(${X0})` : `f'(${X0})`} = \\lim_{${n.phys ? '\\Delta t' : 'h'}\\to 0} ${name} = ${num(t.a).replace(',', '{,}').replace('−', '-')}` : `${name} = ${num(m, 4).replace(',', '{,}').replace('−', '-')}`}`));
    }
    function end(ok) { field.disable(); field.el.remove(); acts.remove(); sl.el.remove(); draw(true); ctx.done(ok, t.why); }
    function check() {
      const v = readNum(field.value()); if (v == null) return ctx.say(null, 'Type the number the slopes run towards.');
      if (near(v, t.a)) return end(true);
      field.mark(false);
      if (near(v, q(H[k]), 5e-4)) return ctx.slip(`That is still the slope of a secant, for a distance of ${num(H[k])}. Which number do these slopes approach?`);
      if (near(v, f(x0))) return ctx.slip('That is the height of the point. The slope of the line is wanted.');
      if (near(v, -t.a)) return ctx.slip('Size right, sign wrong. Does the line rise or fall?');
      ctx.slip(k < 3 ? 'Move the slider further: the closer the points, the clearer the limit.' : 'Compare the last few slopes: which simple number do they come closer and closer to?');
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, out), sl.el, field.el, acts); draw();
  },

  /* walk towards x0 from both sides and read f(x) */
  limit(stage, t, ctx) {
    const O = [-1, -0.5, -0.1, -0.01, 0.01, 0.1, 0.5, 1], { x0 } = t, f = fnOf(t.f), x = [x0 - 2.5, x0 + 2.5], y = span([t.f], ...x), out = h('div', { class: 'center' }); let k = 0;
    const p = board({ x, y, height: 215, up: 'f(x)', label: 'curve with a gap or a jump' });
    const sl = slider({ name: 'x', min: 0, max: O.length - 1, value: 0, show: (i) => num(x0 + O[i]), label: 'x comes closer', onInput: (i) => { k = i; draw(); } });
    const field = mathInput({ kind: 'number', pi: false, placeholder: 'the limit', onSubmit: check });
    const none = btn('There is no limit', () => (t.a === null ? end(true) : ctx.slip('Come close from the left and from the right: both sides run towards the same height. A hole in the graph does not matter.')), 'block');
    const acts = h('div', { class: 'btn-row' }, btn('Check', check, 'primary'), btn('Show me', () => { ctx.slip(); end(false); }, 'ghost'));
    function draw(over) {
      const v = x0 + O[k]; p.clear().graph(t.f, { c: 't' }, t.jump); if (!t.jump) p.hole(x0, fnOf(t.f[1][2])(x0), 't');
      if (over) { if (t.a !== null) p.line([x[0], t.a], [x[1], t.a], { c: 'g', w: 2, dash: true }); } else p.line([v, y[0]], [v, f(v)], { c: 'a', w: 2, dash: true }).line([x[0], f(v)], [v, f(v)], { c: 'a', w: 2, dash: true }).dot(v, f(v));
      out.replaceChildren(tex(over ? (t.a === null ? `\\displaystyle\\lim_{x\\to ${x0}} f(x)\\;\\text{existiert nicht}` : `\\displaystyle\\lim_{x\\to ${x0}} f(x) = ${t.a}`) : `f(${num(v).replace(',', '{,}').replace('−', '-')}) = ${num(f(v), 3).replace(',', '{,}').replace('−', '-')}`));
    }
    function end(ok) { field.el.remove(); none.remove(); acts.remove(); sl.el.remove(); draw(true); ctx.done(ok, t.why); }
    function check() {
      const v = readNum(field.value()); if (v == null) return ctx.say(null, 'Type the height the graph runs towards, or tap «There is no limit».');
      if (t.a !== null && near(v, t.a)) return end(true);
      field.mark(false);
      if (t.a === null) return ctx.slip(t.sides.some((s) => near(s, v)) ? 'That is true for one side only. Now come from the other side.' : 'Compare both sides: which height do you reach from the left, which from the right?');
      ctx.slip(near(v, x0) ? 'That is the place x. The height f(x) is wanted.' : near(v, 0) ? 'Zero divided by zero is not zero. Read the height next to the hole.' : 'Not that height. Move x close to the hole and read f(x).');
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, out), sl.el, field.el, none, acts); draw();
  },

  /* find high, low and inflection points on the curve */
  tap(stage, t, ctx) {
    const f = fnOf(t.f), names = { HP: 'Hochpunkt', TP: 'Tiefpunkt', WP: 'Wendepunkt' }, left = t.pts.map((p) => ({ ...p })), done = [], step = t.step || 0.5, d = 0.02;
    const [a, b] = t.on || t.x, y = span([t.f], a, b); y[0] -= (y[1] - y[0]) * 0.07; const p = board({ x: t.x, y, height: 235, up: t.n.up, xn: t.n.xn, gx: t.gx, label: 'the curve' });
    let x = t.start, over = false;
    const what = h('div', { class: 'ex-do' }), then = h('div', { class: 'stack' });
    const sl = slider({ name: 'x', min: Math.ceil(a / step - 1e-9) * step, max: Math.floor(b / step + 1e-9) * step, step, value: x, label: 'place on the curve', onInput: (v) => { x = v; draw(); } });
    const acts = h('div', { class: 'btn-row' }, btn('This is the point', check, 'primary'), btn('Show me', () => { ctx.slip(); ctx.say(); hit(left[0]); }, 'ghost'));
    p.onTap((px) => { if (!over) { x = snap(Math.min(b, Math.max(a, px)), step); sl.set(x); draw(); } });
    const slope = (v) => (f(v + d) - f(v - d)) / (2 * d), bend = (v) => (f(v + d) - 2 * f(v) + f(v - d)) / (d * d);
    const text = () => { const k = left[0].kind, n = left.filter((q) => q.kind === k).length; what.replaceChildren(h('b', null, `${n > 1 ? 'Finde einen' : done.some((q) => q.kind === k) ? 'Finde den anderen' : 'Finde den'} ${names[k]}.`), h('div', null, 'Tippe auf die Kurve oder schiebe den Punkt.')); };
    function draw() {
      p.clear().fn(f, { c: 't', from: a, to: b });
      if (!over && x > a && x < b) p.piece(x, f(x), slope(x));
      done.forEach((q) => p.dot(q.x, q.y, { c: 'g', r: 6 }).text(q.x, q.y, q.kind, { c: 'g', ...(q.kind === 'WP' ? { dx: 10 * (Math.sign(slope(q.x)) || 1), dy: 16, anchor: slope(q.x) > 0 ? 'start' : 'end' } : { dy: q.kind === 'HP' ? -10 : 20 }) }));
      if (!over) p.dot(x, f(x), { r: 7 });
    }
    function hit(q) { left.splice(left.indexOf(q), 1); done.push(q); if (!left.length) { over = true; draw(); what.remove(); acts.remove(); sl.el.remove(); return t.then ? askWhy(then, t.then, ctx, t.why) : ctx.done(true, t.why); } text(); draw(); }
    function check() {
      const k = left[0].kind, q = left.find((r) => r.kind === k && near(r.x, x)); if (q) { ctx.say(true, `${q.kind} (${num(q.x, 2)} | ${num(q.y, 2)})`); return hit(q); }
      if (done.some((r) => near(r.x, x))) return ctx.say(null, 'You have this one already. Look for the other.');
      const m = slope(x), c = bend(x), X = num(x, 2);
      if (k === 'WP') return ctx.slip(Math.abs(m) < 0.05 ? 'There the curve is flat, that is a high or low point. The inflection point is where the bend changes direction.' : `At x = ${X} the curve still bends to the ${c > 0 ? 'left' : 'right'}. Look for the place where the bend changes direction.`);
      if (Math.abs(m) < 0.05) return ctx.slip(`Flat, yes, but at x = ${X} it is a ${c < 0 ? 'high' : 'low'} point.`);
      ctx.slip(`At x = ${X} the curve is still ${m > 0 ? 'rising' : 'falling'}. The yellow line must be horizontal.`);
    }
    text(); stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el), what, sl.el, acts, then); draw();
  },

  /* smooth, corner or jump? */
  smooth(stage, t, ctx) {
    const f = fnOf(t.f), p = board({ x: t.x, y: span([t.f], ...t.x), height: 225, up: 'f(x)', label: 'a graph made of pieces' }), what = h('div', { class: 'ex-do' }); let i = 0;
    const kinds = [['glatt', 'differenzierbar'], ['knick', 'stetig, aber nicht differenzierbar'], ['sprung', 'nicht stetig']];
    const say = { glatt: 'the pieces join without a corner: left and right slope agree', knick: 'you can draw through without lifting the pen, but there is a corner', sprung: 'you must lift the pen: the graph jumps' };
    const opts = h('div', { class: 'options' }, kinds.map(([k, s]) => h('button', { class: 'option', onclick: () => pick(k) }, s)));
    const show = btn('Show me', () => { ctx.slip(); next(); }, 'ghost');
    function draw() { p.clear().graph(t.f, { c: 't' }, true); t.at.forEach((q, k) => { if (k < i) p.dot(q.x, f(q.x), { c: 'g', r: 5 }); }); if (t.at[i]) p.guide(t.at[i].x).dot(t.at[i].x, f(t.at[i].x), { r: 6 }); }
    const ask = () => what.replaceChildren(h('b', null, rich(`Stelle $x = ${t.at[i].x}$`)), h('div', null, 'Wie verhält sich f hier?'));
    function pick(k) {
      const q = t.at[i]; if (k === q.kind) return next();
      ctx.slip(q.kind === 'sprung' ? 'Follow the graph with your finger: can you pass this place without lifting it?' : k === 'sprung' ? 'The two pieces do meet here, so there is no jump.' : q.kind === 'knick' ? 'Compare the direction just before and just after this place. Would one single tangent fit?' : 'Look at the direction just before and just after: it does not change suddenly here.');
    }
    function next() { const q = t.at[i]; ctx.say(null); i++; draw(); if (t.at[i]) { ctx.say(true, `x = ${num(q.x)}: ${say[q.kind]}.`); ask(); } else { what.remove(); opts.remove(); show.remove(); ctx.done(true, t.why); } }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el), what, opts, show); draw(); ask();
  },

  /* two sliders lay the tangent on the curve */
  tangent(stage, t, ctx) {
    const f = fnOf(t.f), { x0 } = t, y0 = f(x0), p = board({ x: t.x, y: span([t.f], ...t.x), height: 235, up: 'y', label: 'curve and your line' }), eq = h('div', { class: 'center' });
    let m = 0, q = 0, over = false;
    const s1 = slider({ name: 'm', min: -6, max: 6, step: 0.5, value: 0, onInput: (v) => { m = v; draw(); } }), s2 = slider({ name: 'q', min: -12, max: 12, step: 0.5, value: 0, onInput: (v) => { q = v; draw(); } });
    const acts = h('div', { class: 'btn-row' }, btn('Check my tangent', check, 'primary'), btn('Show me', () => { ctx.slip(); m = t.a[0]; q = t.a[1]; end(false); }, 'ghost'));
    function draw() { p.clear().graph(t.f, { c: 't' }).fn((x) => m * x + q, { c: over ? 'g' : 'a', w: 3 }).dot(x0, y0, { c: 'b', r: 6 }).text(x0, y0, 'P', { dx: t.f.startsWith('-') ? 0 : 0, dy: t.a[2] > 0 ? 22 : -12 }); eq.replaceChildren(tex(`y = ${T(P(m, q))}`)); }
    function end(ok) { over = true; draw(); s1.el.remove(); s2.el.remove(); acts.remove(); ctx.done(ok, t.why); }
    function check() {
      if (near(m, t.a[0]) && near(q, t.a[1])) return end(true);
      const thru = near(m * x0 + q, y0);
      if (near(m, t.a[0])) return ctx.slip(`The slope is right. Now move the line ${m * x0 + q < y0 ? 'up' : 'down'} with q until it goes through P.`);
      ctx.slip(`${thru ? 'Your line goes through P. But' : 'Start with m:'} at P the curve ${near(t.a[0], 0) ? 'is flat' : `${t.a[0] > 0 ? 'rises' : 'falls'}${m * t.a[0] > 0 ? ` ${Math.abs(m) < Math.abs(t.a[0]) ? 'more' : 'less'} steeply` : ''}`}. m is the value of f′ at x = ${num(x0)}.`);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, eq), s1.el, s2.el, acts); draw();
  },

  /* slopes of the little lines for y′ = f(x, y) */
  field(stage, t, ctx) {
    const { pts, D } = t, F = rhs(t.e), G = pts.map(() => 0), touched = new Set(); let sel = 0, over = false;
    const p = board({ x: [-3.4, 3.4], y: [t.y0 - 0.4, t.y0 + 4.4], equal: true, up: 'y', label: 'direction field' });
    const what = h('div', { class: 'ex-do' }), picks = pts.map((_, i) => btn('ABCDE'[i], () => { sel = i; draw(); })), row = h('div', { class: 'pick-row' }, picks), good = (i) => near(G[i], D[i]);
    const sl = slider({ name: "y'", min: -4, max: 4, step: 0.5, value: 0, label: 'slope', onInput: (v) => { G[sel] = v; touched.add(sel); draw(); } });
    const acts = h('div', { class: 'btn-row' }, btn('Check my field', check, 'primary'), btn('Show me', show, 'ghost'));
    p.onTap((x, y) => { if (over) return; const dist = (q) => Math.hypot(q[0] - x, q[1] - y); sel = pts.reduce((b, q, i) => (dist(q) < dist(pts[b]) ? i : b), 0); draw(); });
    const name = (i) => `${'ABCDE'[i]} (${num(pts[i][0])} | ${num(pts[i][1])})`;
    function draw() {
      p.clear();
      if (over) {
        for (let x = -3; x <= 3; x++) for (let y = t.y0; y <= t.y0 + 4; y++) p.piece(x, y, F(x, y), { c: 'b', w: 2.5, L: 13 });
        for (const s of [1, -1]) { let [x, y] = t.start, prev = [x, y]; for (let k = 0; k < 400; k++) { [x, y] = rk(F, x, y, 0.02 * s); if (Math.abs(x) > 3.4 || y < t.y0 - 0.4 || y > t.y0 + 4.4) break; if (k % 5 === 4) { p.line(prev, [x, y], { c: 'g', w: 3 }); prev = [x, y]; } } }
        return p.dot(...t.start, { c: 'g' });
      }
      pts.forEach((q, i) => { const c = i === sel && !over ? 'a' : 'b'; p.piece(q[0], q[1], G[i], { c, w: i === sel ? 4.5 : 3.5, L: 20 }); p.dot(q[0], q[1], { c, r: 3.5, ring: false }); const s = G[i] >= 0 ? 1 : -1; p.text(q[0], q[1], 'ABCDE'[i], { c, dx: -9 * s - 2, dy: -8 }); });
      sl.set(G[sel]); picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel && !over)));
      what.replaceChildren(h('b', null, `Punkt ${name(sel)}.`), ' Welche Steigung hat das Strichlein?');
    }
    function check() {
      const bad = pts.map((_, i) => i).filter((i) => !good(i));
      if (!bad.length) { over = true; draw(); what.remove(); row.remove(); sl.el.remove(); acts.remove(); return ctx.done(true, t.why); }
      sel = bad.find((i) => touched.has(i)) ?? bad[0]; draw(); const [x, y] = pts[sel];
      if (!touched.has(sel)) return ctx.say(null, `You have not set ${name(sel)} yet.`);
      const put = [/x/.test(t.e) ? `x = ${num(x)}` : '', /y/.test(t.e) ? `y = ${num(y)}` : ''].filter(Boolean).join(' and ');
      ctx.slip(near(G[sel], -D[sel]) ? `At ${name(sel)} the size is right, the sign is not. Put ${put} into the right side again.` : near(D[sel], 0) ? `At ${name(sel)} the right side is zero for ${put}. Which slope is that?` : `At ${name(sel)} put ${put} into the right side. The result is the slope of the little line.`);
    }
    function show() { const i = pts.findIndex((_, k) => !good(k)); if (i < 0) return check(); ctx.slip(); sel = i; G[i] = D[i]; touched.add(i); draw(); ctx.say(null, `At ${name(i)} the right side gives ${num(D[i], 2)}. That is the slope.`); }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el), what, row, sl.el, acts); draw();
  },

  /* Euler: a straight step in the direction of the field, again and again */
  euler(stage, t, ctx) {
    const F = rhs(t.e), { h: H, n } = t, pts = [t.start], x1 = t.start[0] + H * n, p = board({ x: [t.start[0] - 0.3, x1 + 0.4], y: t.r, height: 235, up: 'y', gx: H, label: 'Euler steps' }), what = h('div', { class: 'ex-do' }), list = h('div', { class: 'small num', style: { lineHeight: 1.8 } }); let m = 0, over = false;
    const sl = slider({ name: "y'", min: -6, max: 6, step: 0.5, value: 0, label: 'slope', onInput: (v) => { m = v; draw(); } }), acts = h('div', { class: 'btn-row' }, btn('Take this step', () => check(), 'primary'), btn('Show me', () => { ctx.slip(); ctx.say(); m = F(...pts.at(-1)); go(); }, 'ghost'));
    const xy = (q) => `(${num(q[0], 3)} | ${num(q[1], 3)})`;
    function draw() {
      p.clear(); if (over) { let [x, y] = t.start, prev = [x, y]; for (let k = 0; k < H * n * 40 - 0.5; k++) { [x, y] = rk(F, x, y, 0.025); if (k % 4 === 3) { if (y < t.r[1] && y > t.r[0]) p.line(prev, [x, y], { c: 'g', w: 3 }); prev = [x, y]; } } }
      pts.slice(1).forEach((q, i) => p.line(pts[i], q, { c: 'b', w: 3 })); const [x, y] = pts.at(-1);
      if (!over) { const y2 = y + m * H, s = y2 > t.r[1] ? (t.r[1] - y) / (y2 - y) : y2 < t.r[0] ? (t.r[0] - y) / (y2 - y) : 1; p.line([x, y], [x + H * s, y + (y2 - y) * s], { c: 'a', w: 4 }); if (s === 1) p.dot(x + H, y2, { c: 'a', ring: true }); }
      pts.forEach((q, i) => p.dot(...q, { c: i === pts.length - 1 && !over ? 'a' : 'b' }));
      what.replaceChildren(h('b', null, `Schritt ${pts.length} von ${n}.`), ` Du stehst bei ${xy(pts.at(-1))}. Mit welcher Steigung geht es weiter?`);
    }
    function go() { const [x, y] = pts.at(-1), q = [x + H, y + m * H]; list.append(h('div', null, `y${'₁₂₃₄'[pts.length - 1]} = ${num(y, 3)} + ${num(H)} · ${m < 0 ? `(${num(m)})` : num(m)} = ${num(q[1], 3)}`)); pts.push(q); m = 0; sl.set(0); if (pts.length > n) { over = true; draw(); what.remove(); sl.el.remove(); acts.remove(); return ctx.done(true, t.why); } draw(); }
    function check() {
      const [x, y] = pts.at(-1), want = F(x, y); if (near(m, want)) { ctx.say(); return go(); }
      const put = [/x/.test(t.e) ? `x = ${num(x, 3)}` : '', /y/.test(t.e) ? `y = ${num(y, 3)}` : ''].filter(Boolean).join(' and ');
      ctx.slip(near(m * H, want) || near(m, want * H) ? `Slope and step are mixed up. The slider sets the slope y′ itself, the width ${num(H)} is taken care of.` : near(m, -want) ? 'Size right, sign wrong.' : `The slope comes from the point where you stand: put ${put} into y′.`);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, list), what, sl.el, acts); draw();
  },
};
const rhs = (e) => { const ast = readExpr(e); return (x, y) => evaluate(ast, { x, y }); };
const rk = (F, x, y, d) => { const a = F(x, y), b = F(x + d / 2, y + (d / 2) * a), c = F(x + d / 2, y + (d / 2) * b), e = F(x + d, y + d * c); return [x + d, y + (d / 6) * (a + 2 * b + 2 * c + e)]; };
function readNum(s) { try { const v = calc(String(s).trim().replace(/^.*=/, '').replace(/,/g, '.').replace(/−/g, '-')); return Number.isFinite(v) ? v : null; } catch { return null; } }
/** a closing question: { q, opts: [{ s, hint? }] } – the one without a hint is right */
function askWhy(box, th, ctx, why) {
  const bs = th.opts.map((o) => h('button', { class: 'option', onclick: (e) => { if (o.hint) { e.currentTarget.classList.add('wrong'); e.currentTarget.disabled = true; return ctx.slip(o.hint); } end(); } }, said(o.s)));
  const show = btn('Show me', () => { ctx.slip(); end(); }, 'ghost');
  function end() { bs.forEach((b, i) => { b.disabled = true; if (!th.opts[i].hint) b.classList.add('right'); }); show.remove(); ctx.done(true, why); }
  box.replaceChildren(h('div', { class: 'ex-do' }, said(th.q)), h('div', { class: 'options' }, bs), show);
  if (box.isConnected) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* ================ tasks ================ */
const FN = { up: 'f', low: 'f′', sl: "f'(x)", v: 'x', xn: 'x', F: 'f' }, FF = { up: 'f', low: 'F', sl: 'F(x)', v: 'x', xn: 'x', F: 'F' };
const SV = { up: 's in m', low: 'v in m/s', sl: 'v', v: 't', xn: 't in s', F: 's', d: 'v', phys: true }, VA = { up: 'v in m/s', low: 'a in m/s²', sl: 'a', v: 't', xn: 't in s', F: 'v', d: 'a', phys: true }, QI = { up: 'Q in C', low: 'I in A', sl: 'I', v: 't', xn: 't in s', F: 'Q', d: 'I', phys: true };
const back = (n, F) => ({ ...n, up: n.low, low: n.up, sl: n.F, F: F || n.F });
const reach = (D, step = 1) => Math.max(2, Math.ceil(Math.max(...D.filter((v) => v != null).map(Math.abs)) / step + 1) * step);
const READ = 'Wie steil ist $f$ an jeder Stelle? Stelle die Steigung ein: Unten entsteht $f\'$.';
/** time starts at 0, but the dot there needs a little room to the left */
const room = (t) => (t.x[0] === 0 ? { ...t, from: 0, x: [-0.05 * t.x[1], t.x[1]] } : t);
const slopeT = (o) => room({ m: 'slope', n: FN, step: 0.5, x: [o.xs[0] - 0.6, o.xs.at(-1) + 0.7], r: reach(o.D), ...o });
const buildT = (o) => { const s = o.step || 0.5, lo = Math.min(...o.V), hi = Math.max(...o.V), pad = Math.max(s, Math.ceil((hi - lo) * 0.25)); return room({ m: 'build', n: FF, fix: 0, step: s, x: [o.xs[0] - 0.4, o.xs.at(-1) + 0.6], r: [Math.floor(lo) - pad, Math.ceil(hi) + pad], ...o }); };
const fits = (vals, max, step = 0.5) => vals.every((v) => Math.abs(v) <= max && near(v / step, Math.round(v / step)));

/* ---- slopes of functions ---- */
const parabola = () => { const u = R.int(-1, 2), a = R.pick([-1, -0.5, 0.5, 1]), c = shift([a, 0, R.int(-2, 2)], u), xs = seq(u - R.int(1, 3), 5); return slopeT({ goal: `${READ} $f(x) = ${T(P(...c))}$`, f: P(...c), d: P(...dC(c)), xs, D: xs.map((x) => at(dC(c), x)), why: `Eine Parabel hat als Ableitung eine Gerade: $f'(x) = ${T(P(...dC(c)))}$. Beim Scheitel ist die Steigung null.` }); };
const cubic = () => {
  const r = R.int(-2, 1), s = R.int(Math.max(r + 1, 0), 3), a = R.pick([-1, -0.5, 0.5, 1]), d = [a, -a * (r + s), a * r * s], xs = seq(-2 + (r + s > 1 ? 1 : 0), 5), D = xs.map((x) => at(d, x)), c = iC(d, R.int(-1, 1));
  if (!fits(D, 5)) return cubic();
  return slopeT({ goal: `${READ} $f(x) = ${T(P(...c))}$`, f: P(...c), d: P(...d), xs, D, why: `Die fünf Punkte liegen auf der Parabel $f'(x) = ${T(P(...d))}$. Wo $f$ waagrecht ist, hat $f'$ eine Nullstelle.` });
};
const quartic = () => { const a = R.pick([-1, -0.5, 0.5, 1]), k = R.pick([1, 4]), d = [a, 0, -a * k, 0], xs = seq(-2, 5), D = xs.map((x) => at(d, x)), c = iC(d, R.int(-2, 2)); return slopeT({ goal: `${READ} $f(x) = ${T(P(...c))}$`, f: P(...c), d: P(...d), xs, D, x: [-2.4, 2.5], why: `Jeder Summand wird einzeln abgeleitet: $f'(x) = ${T(P(...d))}$. Die Konstante verschwindet, sie verschiebt $f$ nur.` }); };
const trigF = (A, fn, w, C = 0) => `${A === 1 ? '' : A === -1 ? '-' : `${A}*`}${fn}(${w === 1 ? '' : w}x)${plus(C)}`;
const trigQ = (ws) => () => {
  const w = R.pick(ws), A = R.pick(w === 1 ? [-3, -2, -1, 1, 2, 3] : [-2, -1, 1, 2]), sin = R.pick([true, false]), C = R.int(-1, 1), q = PI / 2 / w, xs = seq(0, 5, q), B = sin ? A * w : -A * w, d = trigF(B, sin ? 'cos' : 'sin', w), f = trigF(A, sin ? 'sin' : 'cos', w, C);
  return slopeT({ goal: `${READ} $f(x) = ${T(f)}$`, f, d, pi: q, xs, x: [-0.4 * q, 4.5 * q], step: 1, D: xs.map((_, i) => (sin ? [1, 0, -1, 0, 1] : [0, 1, 0, -1, 0])[i] * B + 0), why: `Aus ${sin ? 'dem Sinus wird der Kosinus' : 'dem Kosinus wird der negative Sinus'}${w > 1 ? `, mal die innere Ableitung ${w}` : ''}: $f'(x) = ${T(d)}$.` });
};
const trig = trigQ([1]), chain = trigQ([2, 3]);
const expS = () => { const s = R.pick([1, -1]), A = R.pick([1, -1]), C = R.int(-2, 2), xs = s > 0 ? [-2, -1, 0, 1] : [-1, 0, 1, 2], e = s > 0 ? 'e^x' : 'e^(-x)', f = `${A < 0 ? '-' : ''}${e}${plus(C)}`, d = `${A * s < 0 ? '-' : ''}${e}`; return slopeT({ goal: `Stelle an jeder Stelle die Steigung von $f(x) = ${T(f)}$ ein, auf eine Zehntelstelle genau.`, f, d, xs, x: [xs[0] - 0.4, xs[3] + 0.3], step: 0.1, tol: 0.1501, D: xs.map((x) => +(A * s * Math.exp(s * x)).toFixed(4)), r: 4, why: `Die e-Funktion ist ihre eigene Ableitung${s < 0 ? ', beim Exponenten $-x$ kommt die innere Ableitung $-1$ dazu' : ''}: $f'(x) = ${T(d)}$. Die Konstante ändert keine Steigung.` }); };
const lnS = () => { const a = R.pick([1, 2, -1, -2]), C = R.int(-2, 2), k = a === 1 ? '' : a === -1 ? '-' : `${a}*`, xs = [0.5, 1, 2, 4], f = `${k}ln(x)${plus(C)}`; return slopeT({ goal: `${READ} $f(x) = ${T(f)}$`, f, d: `${a}/x`, xs, x: [0.12, 4.6], step: 0.25, D: xs.map((x) => a / x), r: 5, why: `$(\\ln x)' = \\frac{1}{x}$: Nahe bei null ist die Kurve steil, weit rechts wird sie immer flacher. Hier: $f'(x) = ${T(`${a}/x`)}$.` }); };
const KNICK = 'Stelle an jeder Stelle die Steigung ein. Gibt es dort keine Ableitung, dann sag es.';
const absT = () => { const u = R.int(-2, 2), a = R.pick([-2, -1, -0.5, 0.5, 1, 2]), v = R.int(-2, 2), xs = seq(u - R.int(1, 3), 5); return slopeT({ goal: `${KNICK} $f(x) = ${a === 1 ? '' : a === -1 ? '-' : num(a).replace(',', '{,}').replace('−', '-')}|x${plus(-u)}|${plus(v)}$`, f: [[xs[0] - 1, u, P(-a, a * u + v)], [u, xs[4] + 1, P(a, v - a * u)]], d: [[xs[0] - 1, u, P(-a)], [u, xs[4] + 1, P(a)]], xs, D: xs.map((x) => (x === u ? null : x < u ? -a : a)), none: true, why: `Bei $x = ${u}$ hat der Graph einen Knick: von links Steigung $${num(-a).replace(',', '{,}').replace('−', '-')}$, von rechts $${num(a).replace(',', '{,}').replace('−', '-')}$. $f$ ist dort stetig, aber nicht ableitbar.` }); };
const absParabola = () => {
  const k = R.pick([1, 2]), a = R.pick([-1, -0.5, 0.5, 1]) * (k === 1 ? 1 : 1), v = R.int(-1, 1), xs = seq(-2, 5), i = P(-a, 0, a * k * k + v), o = P(a, 0, v - a * k * k), D = xs.map((x) => (Math.abs(x) === k ? null : (Math.abs(x) < k ? -2 : 2) * a * x + 0));
  return slopeT({ goal: `${KNICK} $f(x) = ${a === 1 ? '' : a === -1 ? '-' : num(a).replace(',', '{,}').replace('−', '-')}|x^2-${k * k}|${plus(v)}$`, f: [[-3, -k, o], [-k, k, i], [k, 3, o]], d: [[-3, -k, P(2 * a, 0)], [-k, k, P(-2 * a, 0)], [k, 3, P(2 * a, 0)]], xs, D, r: reach([...D, 2 * a * k]), none: true, x: [-2.7, 2.8], why: `Der Betrag klappt ein Stück der Parabel um. Bei $x = -${k}$ und $x = ${k}$ entsteht ein Knick, dort gibt es keine Ableitung.` });
};
const straight = () => { // one of the joints may be no corner at all
  const m = [R.int(-3, 3)]; while (m.length < 3) m.push(R.int(-3, 3)); if (new Set(m).size < 2) return straight();
  const y = [R.int(-3, 3)]; m.forEach((k) => y.push(y.at(-1) + 2 * k)); if (Math.max(...y) - Math.min(...y) > 9 || Math.max(...y.map(Math.abs)) > 7) return straight();
  const pts = y.map((v, i) => [-3 + 2 * i, v]);
  return slopeT({ goal: KNICK, f: lines(pts), d: m.map((k, i) => [-3 + 2 * i, -1 + 2 * i, P(k)]), xs: seq(-2, 5), x: [-3, 3.3], D: [m[0], m[0] === m[1] ? m[0] : null, m[1], m[1] === m[2] ? m[1] : null, m[2]], none: true, why: 'Auf einer Geraden ist die Steigung überall gleich, also ist $f\'$ dort waagrecht. Bei jedem Knick macht $f\'$ einen Sprung und ist nicht definiert.' });
};

/* ---- slopes in physics ---- */
const walk = () => {
  const m = [R.int(-3, 3), R.int(-3, 3), R.int(-3, 3)]; if (new Set(m).size < 3) return walk();
  const y = [R.int(0, 8)]; m.forEach((k) => y.push(y.at(-1) + 2 * k)); if (Math.min(...y) < 0) return walk();
  return slopeT({ n: SV, goal: 'Jemand geht auf einer geraden Strasse. Lies aus dem $s$-$t$-Diagramm die Geschwindigkeit in der Mitte jeder Phase ab.', f: lines(y.map((v, i) => [2 * i, v])), d: m.map((k, i) => [2 * i, 2 * i + 2, P(k)]), xs: [1, 3, 5], x: [0, 6.6], D: m, why: 'Die Steigung im $s$-$t$-Diagramm ist die Geschwindigkeit. Fällt die Gerade, geht die Person zurück, und $v$ ist negativ.' });
};
const accelS = () => { const a = R.pick([-2, -1, 1, 2]), v0 = R.int(-4, 6), c = [a / 2, v0, R.int(0, 4)], xs = seq(0, 5), D = xs.map((x) => at(dC(c), x)); if (Math.max(...D.map(Math.abs)) > 8 || xs.some((x) => at(c, x) < 0)) return accelS(); return slopeT({ n: SV, goal: `Für einen Wagen gilt $s(t) = ${T(P(...c), 't')}$ (in Metern und Sekunden). Stelle zu jeder Zeit seine Geschwindigkeit ein.`, f: P(...c), d: P(...dC(c)), xs, x: [0, 4.6], step: 1, D, why: `$v$ ist die Ableitung von $s$: $v(t) = ${T(P(...dC(c)), 't')}$. Eine Parabel im $s$-$t$-Diagramm gibt eine Gerade im $v$-$t$-Diagramm, ihre Steigung ist $a = ${a}\\,\\mathrm{m/s^2}$.` }); };
const ball = () => { const v0 = R.pick([10, 20, 30, 40]), T1 = v0 / 10, xs = seq(0, 5, T1 / 2); return slopeT({ n: SV, goal: `Ein Ball fliegt senkrecht nach oben und wieder herunter: $s(t) = ${v0}t - 5t^2$ (mit $g \\approx 10\\,\\mathrm{m/s^2}$). Wie gross ist $v$ zu jeder Zeit?`, f: [[0, 2 * T1, P(-5, v0, 0)]], d: [[0, 2 * T1, P(-10, v0)]], xs, x: [0, 2.15 * T1], gx: T1 > 2 ? 1 : 0.5, step: 5, r: v0 + 10, D: xs.map((x) => v0 - 10 * x), why: 'Ganz oben ist $v = 0$, danach ist $v$ negativ. Die Geschwindigkeit nimmt jede Sekunde um $10\\,\\mathrm{m/s}$ ab, auch im höchsten Punkt ist die Beschleunigung nicht null.' }); };
const drive = () => {
  const m = [R.int(1, 3), R.int(-1, 1), R.int(-3, -1)], y = [R.int(0, 3)]; if (R.pick([0, 1])) m.reverse(); m.forEach((k) => y.push(y.at(-1) + 2 * k)); if (Math.min(...y) < -2 || new Set(m).size < 3) return drive();
  return slopeT({ n: VA, goal: 'Das $v$-$t$-Diagramm eines Zugs. Stelle in der Mitte jeder Phase die Beschleunigung ein.', f: lines(y.map((v, i) => [2 * i, v])), d: m.map((k, i) => [2 * i, 2 * i + 2, P(k)]), xs: [1, 3, 5], x: [0, 6.6], D: m, why: 'Die Steigung im $v$-$t$-Diagramm ist die Beschleunigung: $a = \\frac{\\Delta v}{\\Delta t}$. Eine waagrechte Linie heisst $a = 0$, nicht Stillstand.' });
};
const vCurve = () => { const a = R.pick([-1, -0.5, 0.5, 1]), u = R.int(1, 3), c = shift([a, 0, a > 0 ? R.int(1, 3) : R.int(5, 9)], u), xs = seq(0, 5); if (at(c, 0) < 0 || at(c, 4.6) < 0) return vCurve(); return slopeT({ n: VA, goal: `Ein Velo fährt mit $v(t) = ${T(P(...c), 't')}$. Stelle zu jeder Zeit die momentane Beschleunigung ein.`, f: P(...c), d: P(...dC(c)), xs, x: [0, 4.6], D: xs.map((x) => at(dC(c), x)), why: `Die Beschleunigung ist die Ableitung von $v$: $a(t) = ${T(P(...dC(c)), 't')}$. Bei $t = ${u}\\,\\mathrm{s}$ ist $a = 0$, obwohl das Velo fährt.` }); };
const osc = (toA) => () => {
  const w = R.pick([1, 2]), A = R.pick([1, 2, 3]), sin = R.pick([true, false]), q = PI / 2 / w, xs = seq(0, 5, q), V = A * w * (sin ? 1 : -1);
  const s = trigF(A, sin ? 'sin' : 'cos', w), v = trigF(V, sin ? 'cos' : 'sin', w), AA = -V * w * (sin ? 1 : -1), a = trigF(AA, sin ? 'sin' : 'cos', w), pat = (c) => (c ? [1, 0, -1, 0, 1] : [0, 1, 0, -1, 0]);
  return toA
    ? slopeT({ n: VA, goal: `Eine Feder schwingt mit $v(t) = ${T(v, 't')}$. Stelle zu jeder Zeit die Beschleunigung ein.`, f: v, d: a, pi: q, xs, x: [-0.3 * q, 4.7 * q], step: 1, D: pat(!sin).map((k) => k * AA + 0), why: `Die Beschleunigung ist die Ableitung von $v$: $a(t) = ${T(a, 't')}$. In der Ruhelage ist das Tempo am grössten und $a = 0$.` })
    : slopeT({ n: { ...SV, up: 'x in m', F: 'x' }, goal: `Ein Körper an einer Feder schwingt: $x(t) = ${T(s, 't')}$. Stelle zu jeder Zeit die Geschwindigkeit ein.`, f: s, d: v, pi: q, xs, x: [-0.3 * q, 4.7 * q], step: 1, D: pat(sin).map((k) => k * V + 0), why: `$v(t) = \\dot x(t) = ${T(v, 't')}$. Am Umkehrpunkt ist $v = 0$, beim Durchgang durch die Ruhelage ist das Tempo am grössten.` });
};
const oscV = osc(false), oscA = osc(true);
const charge = () => { const m = [R.int(-1, 4), R.int(-1, 4), R.int(-1, 4)]; if (new Set(m).size < 3) return charge(); const y = [R.int(0, 2)]; m.forEach((k) => y.push(y.at(-1) + 2 * k)); if (Math.min(...y) < 0) return charge(); return slopeT({ n: QI, goal: 'Oben siehst du, wie sich die Ladung $Q$ auf einer Kugel ändert. Wie gross ist die Stromstärke in jeder Phase?', f: lines(y.map((v, i) => [2 * i, v])), d: m.map((k, i) => [2 * i, 2 * i + 2, P(k)]), xs: [1, 3, 5], x: [0, 6.6], D: m, why: 'Stromstärke ist Ladung pro Zeit: $I = \\frac{\\Delta Q}{\\Delta t}$, also die Steigung von $Q$. Bleibt $Q$ gleich, fliesst kein Strom.' }); };

/* ---- backwards: areas become heights ---- */
const stairs = (o) => () => { // constant pieces, width w each
  const w = o.w || 1, k = o.k || 4, m = Array.from({ length: k }, () => R.int(o.lo ?? -3, o.hi ?? 3)); if (m.some((v, i) => i && v === m[i - 1])) return stairs(o)();
  const V = [o.zero ? 0 : R.int(-2, 2)]; m.forEach((v) => V.push(V.at(-1) + w * v)); if (Math.max(...V.map(Math.abs)) > (o.max || 7) || (o.pos && Math.min(...V) < 0)) return stairs(o)();
  const xs = seq(0, k + 1, w); return buildT({ n: o.n || FF, goal: o.goal(V[0]), f: m.map((v, i) => [w * i, w * i + w, P(v)]), F: lines(V.map((y, i) => [xs[i], y])), xs, V, x: [0, xs.at(-1) * 1.1], step: 1, why: o.why });
};
const stepF = stairs({ goal: (v) => `Oben steht $f$. Baue eine Stammfunktion $F$ mit $F(0) = ${v}$. Die Fläche unter $f$ ist die Änderung von $F$.`, why: 'Wo $f$ konstant ist, steigt oder fällt $F$ gleichmässig. $F\' = f$: Die Höhe von $f$ ist die Steigung von $F$.' });
const vToS = stairs({ n: back(SV), w: 2, k: 3, zero: true, max: 12, lo: -3, hi: 4, goal: () => 'Das $v$-$t$-Diagramm eines Wagens. Er startet bei $s = 0$. Wo ist er am Ende jeder Phase?', why: 'Die Fläche unter dem $v$-$t$-Graphen ist die Änderung des Orts: $\\Delta s = v \\cdot \\Delta t$. Unter der Zeitachse fährt er zurück.' });
const aToV = stairs({ n: back(VA), w: 2, k: 3, zero: true, max: 10, goal: () => 'Das $a$-$t$-Diagramm eines Wagens. Er startet aus der Ruhe, $v(0) = 0$. Stelle seine Geschwindigkeit am Ende jeder Phase ein.', why: 'Die Fläche unter dem $a$-$t$-Graphen ist die Änderung der Geschwindigkeit: $\\Delta v = a \\cdot \\Delta t$. Ist $a = 0$, bleibt $v$ gleich.' });
const iToQ = stairs({ n: back(QI), w: 2, k: 3, zero: true, pos: true, lo: -1, hi: 4, max: 14, goal: () => 'Ein Strom lädt eine Kugel auf, am Anfang ist $Q = 0$. Wie gross ist die Ladung am Ende jeder Phase?', why: 'Bei konstantem Strom gilt $\\Delta Q = I \\cdot \\Delta t$. Das ist die Fläche unter dem $I$-$t$-Graphen.' });
const zigzag = (o) => () => { // straight pieces: triangles and trapezoids
  const w = o.w || 1, k = o.k || 4, g = Array.from({ length: k + 1 }, () => R.int(o.lo ?? -3, o.hi ?? 3)); if (o.rest) g[0] = 0; if (g.every((v, i) => !i || v === g[i - 1]) || g.filter((v) => !v).length > 2) return zigzag(o)();
  const V = [o.zero ? 0 : R.int(-2, 2)]; g.slice(1).forEach((v, i) => V.push(V.at(-1) + ((v + g[i]) / 2) * w)); if (Math.max(...V.map(Math.abs)) > (o.max || 7) || new Set(V).size < 3) return zigzag(o)();
  const xs = seq(0, k + 1, w), F = xs.slice(1).map((x, i) => { const m = (g[i + 1] - g[i]) / w, a = xs[i]; return [a, x, P(m / 2, g[i] - m * a, V[i] - g[i] * a + (m * a * a) / 2)]; });
  return buildT({ n: o.n || FF, goal: o.goal(V[0]), f: lines(g.map((y, i) => [xs[i], y])), F, xs, V, x: [0, xs.at(-1) * 1.1], why: o.why });
};
const zigF = zigzag({ goal: (v) => `Zähle die Flächen unter $f$ und baue daraus $F$ mit $F(0) = ${v}$. Flächen unter der $x$-Achse zählen negativ.`, why: 'Es gilt $F(b) - F(a) = \\int_a^b f(x)\\,\\mathrm{d}x$. Wo $f$ über der Achse liegt, steigt $F$, wo $f$ die Achse schneidet, hat $F$ einen Extrempunkt.' });
const vToS2 = zigzag({ n: back(SV), w: 2, k: 3, zero: true, rest: true, lo: -1, hi: 5, max: 24, goal: () => 'Ein Velo startet aus der Ruhe bei $s = 0$. Bestimme aus dem $v$-$t$-Diagramm seinen Ort nach jeder Phase.', why: 'Die Fläche unter dem $v$-$t$-Graphen ist der Weg. Bei einer schrägen Geraden ist es ein Dreieck oder ein Trapez: mittlere Geschwindigkeit mal Zeit.' });
const work = () => { const D = R.pick([1, 2, 3, 4]), xs = seq(0, 5); return buildT({ n: { up: 'F in N', low: 'W in J', sl: 'W', v: 's', xn: 's in m', F: 'W' }, goal: `Du dehnst eine Feder mit $D = ${D}\\,\\mathrm{N/m}$. Oben steht die Kraft über der Dehnung $s$. Wie viel Arbeit $W$ steckt nach jedem Meter in der Feder?`, f: P(D, 0), F: P(D / 2, 0, 0), xs, x: [0, 4.6], r: [0, 9 * D], V: xs.map((x) => (D / 2) * x * x), why: `Die Fläche unter dem Kraft-Weg-Graphen ist die Arbeit, hier ein Dreieck: $W = \\frac{1}{2} D s^2$. Doppelte Dehnung braucht vierfache Arbeit.` }); };
const linF = () => { const a = R.pick([-2, -1, 1, 2]), b = R.int(-3, 3), k = R.int(-2, 0), C = R.int(-2, 2), c = [a, b], F = iC(c, C), xs = seq(k, 5), V = xs.map((x) => at(F, x)); if (Math.max(...V.map(Math.abs)) > 12) return linF(); return buildT({ goal: `Gesucht ist die Stammfunktion von $f(x) = ${T(P(...c))}$ mit $F(0) = ${C}$. Stelle ihre Werte ein.`, formula: true, f: P(...c), F: P(...F), xs, V, fix: -k, why: `$F(x) = ${T(P(...iC(c)))} + C$, und $F(0) = ${C}$ legt $C = ${C}$ fest: $F(x) = ${T(P(...F))}$.` }); };
const quadF = () => { const a = R.pick([-3, 3, 1.5, -1.5]), b = R.pick([-6, -4.5, -3, 0, 3]), C = R.int(-2, 2), c = [a, 0, b], F = iC(c, C), xs = seq(-2, 5), V = xs.map((x) => at(F, x)); if (!fits(V, 10) || (b === 0 && Math.abs(a) > 2)) return quadF(); return buildT({ goal: `Bilde die Stammfunktion von $f(x) = ${T(P(...c))}$ mit $F(0) = ${C}$ und stelle ihre Werte ein.`, formula: true, f: P(...c), F: P(...F), xs, V, fix: 2, why: `Exponent plus 1, dann durch den neuen Exponenten teilen: $F(x) = ${T(P(...F))}$. Ableiten ist die Probe.` }); };
const trigB = (ws) => () => { const w = R.pick(ws), A = R.pick([1, 2, -1, -2]), cos = R.pick([true, false]), C = R.int(-2, 2), q = PI / 2 / w, xs = seq(0, 5, q), f = trigF(A * w, cos ? 'cos' : 'sin', w), F0 = cos ? A : -A, K = cos ? C : C - F0, V = (cos ? [0, 1, 0, -1, 0] : [1, 0, -1, 0, 1]).map((v) => v * F0 + K); return buildT({ goal: `Bilde die Stammfunktion von $f(x) = ${T(f)}$ mit $F(0) = ${C}$ und stelle ihre Werte ein.`, formula: true, f, F: trigF(F0, cos ? 'sin' : 'cos', w, K), pi: q, xs, V, x: [-0.3 * q, 4.6 * q], step: 1, why: `$F(x) = ${T(trigF(F0, cos ? 'sin' : 'cos', w, K))}$. ${w > 1 ? `Bei $${w}x$ teilst du durch die innere Ableitung ${w}.` : cos ? 'Die Ableitung von $\\sin x$ ist $\\cos x$.' : 'Achte auf das Vorzeichen: Die Ableitung von $\\cos x$ ist $-\\sin x$.'}` }); };
const trigF1 = trigB([1]), trigF2 = trigB([2, 3]);
const integral = () => { const a = R.pick([1, 2, -1, -2]), u = R.int(1, 3), c = [a, -a * u], xs = seq(0, 5), F = iC(c, 0), V = xs.map((x) => at(F, x)); return buildT({ n: { ...FF, low: 'I', sl: 'I(b)', F: 'I', v: 'b' }, goal: `Berechne $I(b) = \\int_0^b (${T(P(...c))})\\,\\mathrm{d}x$ für $b = 1, 2, 3, 4$ und stelle die Werte ein.`, formula: true, f: P(...c), F: P(...F), xs, V, why: `Hauptsatz: $I(b) = F(b) - F(0)$ mit $F(x) = ${T(P(...F))}$. Flächen unter der $x$-Achse zählen negativ, darum ${a > 0 ? 'fällt' : 'steigt'} $I$ zuerst.` }); };
const fallV = () => { const a = R.pick([10, 5, 2, 4]), v0 = R.pick([0, 0, a]), c = [a, v0], F = iC(c, 0), xs = seq(0, 5), V = xs.map((x) => at(F, x)); return buildT({ n: back(SV), goal: `Ein Körper bewegt sich mit $v(t) = ${T(P(...c), 't')}$ und startet bei $s = 0$. Stelle den Weg nach jeder Sekunde ein.`, formula: true, f: P(...c), F: P(...F), xs, x: [0, 4.6], V, step: a === 5 ? 2.5 : a === 10 ? 5 : 1, r: [0, Math.ceil(Math.max(...V) * 1.15 / 5) * 5], why: `Weg = Fläche unter $v$: $s(t) = ${T(P(...F), 't')}$. ${v0 ? 'Rechteck aus der Anfangsgeschwindigkeit plus Dreieck aus der Beschleunigung.' : 'Aus der Ruhe: doppelte Zeit, vierfacher Weg.'}` }); };

/* ---- which graph, and why ---- */
const H1 = { neg: 'This one is negative where the upper graph rises. Compare the signs.', again: 'Its zeros do not sit where the upper graph is flat. Follow the dashed lines down.', off: 'It has the right shape but in the wrong place: at the dashed lines it should be zero.' };
const W1 = (up, low, extra) => ({ q: `Warum passt dieser Graph zu $${low}$?`, opts: R.shuffle([{ s: `Wo $${up}$ waagrecht ist, ist $${low}$ null. Wo $${up}$ steigt, ist $${low}$ positiv.` }, { s: `Wo $${up}$ null ist, ist auch $${low}$ null.`, hint: 'Zeros of the upper graph say nothing about its slope. It can be steep there.' }, { s: extra || `Wo $${up}$ am höchsten liegt, ist auch $${low}$ am grössten.`, hint: 'At a high point the slope is zero, not large.' }]) });
const whichT = (o) => ({ m: 'which', n: FN, ...o, opts: R.shuffle(o.opts) });
const cubD = () => { const u = R.int(-1, 1), k = R.pick([1, 1.5, 2]), s = R.pick([1, -1]), d = shift([s, 0, -s * k * k], u); return { u, k, d, c: iC(d, 0) }; };
const whichD = () => { const { u, k, d, c } = cubD(), f = [...c.slice(0, 3), -at(c, u) + R.pick([-1, 0, 1])]; return whichT({ goal: 'Welcher Graph zeigt $f\'$, die Ableitung von $f$?', f: P(...f), x: [u - 3, u + 3], marks: [u - k, u + k], opts: [{ e: P(...d) }, { e: neg(P(...d)), hint: H1.neg }, { e: P(...dC(d)), hint: H1.again }], then: W1('f', "f'"), why: '$f\'$ gibt an jeder Stelle die Steigung von $f$ an. Extrempunkte von $f$ werden zu Nullstellen von $f\'$.' }); };
const whichP = () => { const u = R.pick([-2, -1, 1, 2]), a = R.pick([1, -1]), c = shift([a, 0, R.int(-2, 2)], u); return whichT({ goal: 'Welcher Graph zeigt $f\'$, die Ableitung von $f$?', f: P(...c), x: [-4, 4], marks: [u], opts: [{ e: P(2 * a, -2 * a * u) }, { e: P(-2 * a, 2 * a * u), hint: H1.neg }, { e: P(2 * a, 2 * a * u), hint: H1.off }], then: W1('f', "f'"), why: 'Die Ableitung einer Parabel ist eine Gerade. Sie schneidet die $x$-Achse genau unter dem Scheitel.' }); };
const whichTrig = () => { const s = R.pick([1, -1]), sin = R.pick([true, false]), f = trigF(s, sin ? 'sin' : 'cos', 1), d = trigF(sin ? s : -s, sin ? 'cos' : 'sin', 1); return whichT({ goal: `$f(x) = ${T(f)}$. Welcher Graph zeigt $f'$?`, f, x: [-0.3, 6.6], pi: PI / 2, marks: sin ? [PI / 2, (3 * PI) / 2] : [PI], opts: [{ e: d }, { e: neg(d), hint: H1.neg }, { e: neg(f), hint: H1.again }], then: W1('f', "f'"), why: `$f'(x) = ${T(d)}$. Beim Ableiten rückt die Welle um eine Viertelperiode nach links.` }); };
const whichDD = () => { const { u, k, d, c } = cubD(), f = [...c.slice(0, 3), -at(c, u)], s = d[0]; return whichT({ goal: 'Welcher Graph zeigt $f\'\'$, die zweite Ableitung von $f$?', f: P(...f), x: [u - 3, u + 3], marks: [u], opts: [{ e: P(...dC(d)) }, { e: neg(P(...dC(d))), hint: 'Check the bend: a curve like a bowl (bent to the left) has a positive second derivative.' }, { e: P(...d), hint: 'That is the first derivative: it is zero where f is flat. The second one is about the bend.' }],
  then: { q: 'Warum passt dieser Graph zu $f\'\'$?', opts: R.shuffle([{ s: `Links von $x = ${u}$ ist $f$ ${s > 0 ? 'rechtsgekrümmt' : 'linksgekrümmt'}, dort ist $f'' ${s > 0 ? '<' : '>'} 0$. Beim Wendepunkt ist $f'' = 0$.` }, { s: 'Wo $f$ waagrecht ist, ist $f\'\' = 0$.', hint: 'That is true for the first derivative. The second one is zero where the bend changes.' }, { s: `Links von $x = ${u}$ ist $f$ ${s > 0 ? 'linksgekrümmt' : 'rechtsgekrümmt'}, dort ist $f'' ${s > 0 ? '>' : '<'} 0$.`, hint: 'Look at the bend again: like a hill means bent to the right, like a bowl means bent to the left.' }]) }, why: '$f\'\' > 0$ heisst linksgekrümmt, $f\'\' < 0$ rechtsgekrümmt. Beim Wendepunkt wechselt das Vorzeichen.' }); };
const whichF = () => { const { u, k, d, c } = cubD(), F = P(...c.slice(0, 3), -at(c, u)); return whichT({ goal: 'Welcher Graph zeigt eine Stammfunktion $F$ von $f$?', f: P(...d), x: [u - 3, u + 3], marks: [u - k, u + k], opts: [{ e: F }, { e: neg(F), hint: 'Where f is positive, F must rise. This one falls there.' }, { e: P(...dC(d)), hint: 'That is the derivative of f. You need the other direction: F′ = f.' }],
  then: { q: 'Warum passt dieser Graph zu $F$?', opts: R.shuffle([{ s: 'Wo $f$ über der Achse liegt, steigt $F$. Bei den Nullstellen von $f$ hat $F$ Extrempunkte.' }, { s: 'Wo $f$ steigt, steigt auch $F$.', hint: 'What counts is the sign of f, not whether f rises.' }, { s: '$F$ und $f$ haben die gleichen Nullstellen.', hint: 'F can be moved up or down, so its zeros are not fixed at all.' }]) }, why: 'Stammfunktion heisst $F\' = f$: $f$ ist die Steigung von $F$. Verschiebst du $F$ nach oben oder unten, bleibt es eine Stammfunktion.' }); };
const motion = () => {
  const kind = R.pick(['anfahren', 'bremsen', 'umkehren', 'rück']), a = { anfahren: [0.5, 0, 0], bremsen: [-0.5, 4, 0], umkehren: [-1, 4, 1], 'rück': [0.5, -4, 9] }[kind].map((v, i) => (i === 2 ? v + R.int(0, 1) : v)), d = dC(a), f = P(...a), M = Math.max(Math.abs(d[1]), Math.abs(4 * d[0] + d[1]));
  return whichT({ n: SV, goal: 'Welches $v$-$t$-Diagramm gehört zu diesem $s$-$t$-Diagramm?', f, x: [0, 4.4], marks: kind === 'umkehren' ? [2] : [], opts: [{ e: P(...d) }, { e: neg(P(...d)), hint: 'Look at the sign: v is positive where s rises and negative where s falls.' }, { e: P(M), hint: 'A constant v would make s a straight line. Here s is curved.' }],
    then: { q: 'Warum?', opts: R.shuffle([{ s: 'Die Steigung im $s$-$t$-Diagramm ist die Geschwindigkeit, und sie ändert sich gleichmässig.' }, { s: 'Die Höhe im $s$-$t$-Diagramm ist die Geschwindigkeit.', hint: 'The height tells you where the body is, not how fast it moves.' }, { s: 'Die Fläche unter dem $s$-$t$-Graphen ist die Geschwindigkeit.', hint: 'Area works the other way: the area under v gives the distance.' }]) }, why: `$s$-$t$-Graph eine Parabel, $v$-$t$-Graph eine Gerade, $a$ konstant: ${{ anfahren: 'Der Körper wird schneller.', bremsen: 'Der Körper bremst bis zum Stillstand.', umkehren: 'Bei $t = 2\\,\\mathrm{s}$ kehrt er um, dort ist $v = 0$.', 'rück': 'Er fährt rückwärts und wird dabei langsamer.' }[kind]}` });
};
const whichA = () => {
  const m = R.pick([[2, 0, -2], [1, 0, 2], [-1, 0, 2], [2, 0, 1], [3, 0, -1], [-2, 0, 1]]), y = [m[0] < 0 ? 5 : R.int(0, 2)]; m.forEach((k) => y.push(y.at(-1) + 2 * k)); const st = (ms) => ms.map((k, i) => [2 * i, 2 * i + 2, P(k)]);
  return whichT({ n: VA, goal: 'Welches $a$-$t$-Diagramm gehört zu diesem $v$-$t$-Diagramm?', f: lines(y.map((v, i) => [2 * i, v])), x: [0, 6.4], marks: [2, 4], opts: [{ e: st(m) }, { e: st(m.map((v) => -v)), hint: 'Check the sign: where v grows, a is positive.' }, { e: st([m[0], (Math.abs(m[0]) + Math.abs(m[2])) / 2, m[2]]), hint: 'In the middle v stays the same. How big is the acceleration then?' }],
    then: { q: 'Warum ist im mittleren Teil $a = 0$?', opts: R.shuffle([{ s: 'Die Geschwindigkeit ändert sich dort nicht.' }, { s: 'Der Körper steht dort still.', hint: 'Read the v-axis: the velocity is not zero there, it only stays the same.' }, { s: 'Es wirkt dort keine Reibung.', hint: 'The diagram says nothing about friction. Think of what a means: change of v per time.' }]) }, why: '$a = \\frac{\\Delta v}{\\Delta t}$ ist die Steigung im $v$-$t$-Diagramm. Konstante Geschwindigkeit heisst $a = 0$.' });
};
const whichOsc = () => {
  const s = R.pick([1, -1]), sin = R.pick([true, false]), toA = R.pick([true, false]), x = trigF(s, sin ? 'sin' : 'cos', 1), v = trigF(sin ? s : -s, sin ? 'cos' : 'sin', 1), a = trigF(-s, sin ? 'sin' : 'cos', 1);
  return whichT({ n: { ...SV, up: 'x' }, goal: `Ein Federpendel schwingt, oben siehst du die Auslenkung $x(t)$. Welcher Graph zeigt ${toA ? 'die Beschleunigung $a(t)$' : 'die Geschwindigkeit $v(t)$'}?`, f: x, x: [0, 6.8], pi: PI / 2, marks: sin ? [PI / 2, (3 * PI) / 2] : [PI, 2 * PI], opts: toA ? [{ e: a }, { e: x, hint: 'The spring pulls back to the middle: when x is positive, a is negative.' }, { e: v, hint: 'That is the velocity: it is zero at the turning points. The acceleration is largest there.' }] : [{ e: v }, { e: neg(v), hint: 'Check the sign: where x grows, v is positive.' }, { e: a, hint: 'That is the acceleration: it is largest at the turning points. The velocity is zero there.' }],
    then: toA ? { q: 'Warum?', opts: R.shuffle([{ s: 'Die Rückstellkraft zeigt immer zur Ruhelage, also gilt $a = -\\omega^2 x$.' }, { s: 'Beim Umkehrpunkt steht der Körper still, also ist dort $a = 0$.', hint: 'It stands still only for a moment. The spring is stretched most there, so a is largest.' }, { s: 'In der Ruhelage ist der Körper am schnellsten, also ist $a$ dort am grössten.', hint: 'Fast does not mean accelerated. In the middle the spring force is zero.' }]) } : { q: 'Warum?', opts: R.shuffle([{ s: 'Bei den Umkehrpunkten ist $v = 0$, in der Ruhelage ist das Tempo am grössten.' }, { s: 'Bei den Umkehrpunkten ist $v$ am grössten.', hint: 'At the turning point the body stands still for a moment: the curve is flat.' }, { s: 'In der Ruhelage ist $x = 0$, also ist auch $v = 0$.', hint: 'x = 0 is the place. Look at the slope there: the curve is steepest.' }]) }, why: '$v$ ist die Ableitung von $x$, $a$ die Ableitung von $v$. Bei jeder Ableitung rückt die Welle um eine Viertelperiode nach links.' });
};

/* ---- secant, limit, tangent ---- */
const secT = (n, goal, why, pos) => () => {
  const cub = !pos && R.pick([0, 0, 1]), x0 = pos ? R.int(1, 3) : R.int(-2, 2), c = cub ? [R.pick([-1, 1]), 0, R.int(-2, 2), R.int(-1, 1)] : [R.pick(pos ? [1, 2, 0.5] : [-2, -1, -0.5, 0.5, 1, 2]), R.int(pos ? 0 : -3, 3), pos ? R.int(0, 3) : R.int(-2, 2)], a = at(dC(c), x0);
  if (near(a, 0) || Math.abs(a) > 9 || (cub && Math.abs(x0) > 1) || near(a, at(c, x0))) return secT(n, goal, why, pos)();
  const v = n.phys ? 't' : 'x', f = T(P(...c), v); return { m: 'secant', n, pos, f: P(...c), x0, a, goal: goal(f, x0), why: why(num(a).replace(',', '{,}').replace('−', '-'), T(P(...dC(c)), v), x0) };
};
const secF = secT({ ...FN }, (f, x) => `$f(x) = ${f}$. Schiebe den blauen Punkt mit $h$ zum gelben bei $x = ${x}$. Welcher Zahl nähert sich die Steigung der Sekante?`, (a, d, x) => `Aus der Sekante wird die Tangente, ihre Steigung ist $f'(${x}) = ${a}$. Probe mit den Regeln: $f'(x) = ${d}$. Man setzt nie $h = 0$ ein, man schaut, wohin es strebt.`);
const secS = secT(SV, (f, x) => `Für einen Wagen gilt $s(t) = ${f}$. Verkleinere $\\Delta t$: Wie gross ist die momentane Geschwindigkeit bei $t = ${x}\\,\\mathrm{s}$ (in m/s)?`, (a, d) => `Die Sekante zeigt die mittlere, die Tangente die momentane Geschwindigkeit: $v = ${a}\\,\\mathrm{m/s}$, denn $v(t) = \\dot s(t) = ${d}$.`, true);
const secV = secT(VA, (f, x) => `Es gilt $v(t) = ${f}$. Verkleinere $\\Delta t$: Wie gross ist die momentane Beschleunigung bei $t = ${x}\\,\\mathrm{s}$ (in $\\mathrm{m/s^2}$)?`, (a, d) => `Aus $\\bar a = \\frac{\\Delta v}{\\Delta t}$ wird für $\\Delta t \\to 0$ der Momentanwert $a = ${a}\\,\\mathrm{m/s^2}$. Allgemein: $a(t) = ${d}$.`, true);
const hole = () => { const x0 = R.int(-3, 3, 0), b = R.int(-4, 4, -x0, -2 * x0, 0), y = x0 + b, e = P(1, b); if (y === x0) return hole(); return { m: 'limit', x0, a: y, f: [[x0 - 4, x0, e], [x0, x0 + 4, e]], goal: `$f(x) = \\frac{${T(P(1, b - x0, -b * x0))}}{x${plus(-x0)}}$ ist bei $x = ${x0}$ nicht definiert. Wohin strebt $f(x)$, wenn $x$ gegen $${x0}$ geht?`, why: `Kürzen hilft: $f(x) = ${T(e)}$ für $x \\neq ${x0}$. Der Grenzwert existiert, obwohl der Graph dort ein Loch hat.` }; };
const jump = () => { const x0 = R.int(-2, 2), l = R.int(-3, 3), r = l + R.pick([-3, -2, 2, 3]), m = R.pick([-1, -0.5, 0.5, 1]), k = R.pick([-1, -0.5, 0.5, 1]); return { m: 'limit', jump: true, x0, a: null, sides: [l, r], f: [[x0 - 4, x0, P(m, l - m * x0)], [x0, x0 + 4, P(k, r - k * x0)]], goal: `Schiebe $x$ von beiden Seiten gegen $${x0}$. Hat $f$ dort einen Grenzwert?`, why: `Von links strebt $f(x)$ gegen $${l}$, von rechts gegen $${r}$. Verschiedene Seiten, also kein Grenzwert: $f$ ist bei $x = ${x0}$ nicht stetig.` }; };
const smoothT = () => {
  const kinds = R.pick([['glatt', 'knick', 'sprung'], ['knick', 'glatt', 'sprung'], ['sprung', 'glatt', 'knick'], ['sprung', 'knick', 'glatt'], ['knick', 'sprung', 'glatt'], ['glatt', 'sprung', 'knick']]), X = [-2, 0, 2], f = []; let y = R.int(-2, 2), m = R.pick([-1, -0.5, 0.5, 1]);
  f.push([-4, -2, P(m, y + 2 * m)]);
  X.forEach((x, i) => { if (kinds[i] === 'sprung') y += R.pick([-3, -2, 2, 3]); if (kinds[i] === 'knick') m += R.pick([-2, 2]); const a = kinds[i] === 'glatt' ? R.pick([-0.5, 0.5]) : 0; f.push([x, x + 2, P(...shift([a, m, y], x))]); y += 4 * a + 2 * m; m += 4 * a; });
  const v = f.flatMap(([a, b, e]) => [fnOf(e)(a), fnOf(e)(b)]); if (Math.max(...v) > 5 || Math.min(...v) < -5 || Math.max(...v) - Math.min(...v) > 8) return smoothT();
  return { m: 'smooth', goal: 'Der Graph besteht aus vier Stücken. Entscheide an jeder Nahtstelle.', f, x: [-3.8, 3.8], at: X.map((x, i) => ({ x, kind: kinds[i] })), why: 'Stetig heisst: ohne Absetzen zeichnen. Differenzierbar heisst: zusätzlich ohne Knick. Wer differenzierbar ist, ist immer auch stetig, umgekehrt nicht.' };
};
const tangentT = () => { const a = R.pick([-1, -0.5, 0.5, 1]), u = R.int(-2, 2), x0 = u + R.pick([-2, -1, 1, 2]), c = shift([a, 0, R.int(-3, 3)], u), m = at(dC(c), x0), y = at(c, x0), q = y - m * x0; if (!q || Math.abs(q) > 9 || Math.abs(y) > 6) return tangentT(); const g = (v) => num(v).replace(',', '{,}').replace('−', '-'); return { m: 'tangent', goal: `$f(x) = ${T(P(...c))}$. Stelle $m$ und $q$ so ein, dass die Gerade den Graphen in $P(${g(x0)} \\mid ${g(y)})$ berührt.`, f: P(...c), x: [Math.min(u, x0) - 2.6, Math.max(u, x0) + 2.6], x0, a: [m, q, a], why: `Tangente in vier Schritten: $f(${x0}) = ${g(y)}$, $f'(x) = ${T(P(...dC(c)))}$, $m = f'(${x0}) = ${g(m)}$, einsetzen: $y = ${T(P(m, q))}$.` }; };

/* ---- points on the curve ---- */
const tapCubic = () => {
  const u = R.int(-2, 2), wide = R.pick([true, false]), s = R.pick([-1, 1]), v = R.int(-2, 2), c = shift(wide ? [s / 4, 0, -3 * s, v] : [s, 0, -3 * s, v], u), k = wide ? 2 : 1, E = [u - k, u + k].map((x, i) => ({ x, y: at(c, x), kind: (i === 0) === (s > 0) ? 'HP' : 'TP' }));
  const iv = [`]-\\infty;\\,${u}[`, `]${u};\\,+\\infty[`], pos = s > 0 ? 1 : 0;
  return { m: 'tap', n: FN, goal: `$f(x) = ${T(P(...c))}$. Finde die Extrempunkte und den Wendepunkt.`, f: P(...c), x: [u - 2 * k - 0.15, u + 2 * k + 0.15], start: u - 2 * k + 0.5, pts: [...E, { x: u, y: v, kind: 'WP' }],
    then: { q: 'Wo ist $f$ linksgekrümmt, also $f\'\'(x) > 0$?', opts: R.shuffle([{ s: `$${iv[pos]}$` }, { s: `$${iv[1 - pos]}$`, hint: 'There the curve looks like a hill, so it bends to the right and f″ is negative.' }, { s: `$]${u - k};\\,${u + k}[$`, hint: 'Between the extreme points the bend changes once, at the inflection point.' }]) }, why: `Extrempunkte: $f'(x) = 0$. Wendepunkt: $f''(x) = 0$ bei $x = ${u}$, dort wechselt die Krümmung.` };
};
const tapQuartic = () => { const s = R.pick([-1, 1]), v = R.int(-2, 3), e = R.pick([true, false]), c = e ? [s / 4, 0, -2 * s, 0, v] : [s / 4, 0, -1.5 * s, 0, v], pts = e ? [[-2, s > 0 ? 'TP' : 'HP'], [2, s > 0 ? 'TP' : 'HP'], [0, s > 0 ? 'HP' : 'TP']] : [[-1, 'WP'], [1, 'WP']]; return { m: 'tap', n: FN, goal: `$f(x) = ${T(P(...c))}$. ${e ? 'Finde alle Extrempunkte.' : 'Finde beide Wendepunkte: Wo wechselt die Krümmung?'}`, f: P(...c), x: [-3.1, 3.1], step: 0.5, start: -3, pts: pts.map(([x, kind]) => ({ x, y: at(c, x), kind })), why: e ? `$f'(x) = ${T(P(...dC(c)))} = 0$ hat die Lösungen $-2$, $0$ und $2$. Das Vorzeichen von $f''$ sagt, ob Hoch- oder Tiefpunkt.` : `$f''(x) = ${T(P(...dC(dC(c))))} = 0$ gibt $x = -1$ und $x = 1$. $f$ ist gerade, darum liegen die Punkte symmetrisch.` }; };
const tapZero = (o) => () => { const t = o(); return { m: 'tap', step: 0.5, start: t.x[0] < 0 ? 0 : 0.5, ...t }; };
const pickN = (right, wrong) => R.shuffle([{ s: right }, ...wrong.map(([s, hint]) => ({ s, hint }))]);
const fence = tapZero(() => { const n = R.pick([6, 8, 10, 12, 14, 16]), k = n / 2; return { n: { up: 'A in m²', xn: 'x in m' }, goal: `Ein Rechteck hat den Umfang $${2 * n}\\,\\mathrm{m}$ und die Seite $x$. Seine Fläche ist $A(x) = x(${n} - x)$. Bei welchem $x$ ist sie am grössten?`, f: P(-1, n, 0), x: [0, n * 1.07], on: [0, n], gx: n > 10 ? 2 : 1, pts: [{ x: k, y: k * k, kind: 'HP' }], then: { q: 'Wie lang ist dann die andere Seite?', opts: pickN(`$${k}\\,\\mathrm{m}$`, [[`$${n}\\,\\mathrm{m}$`, `Both sides together make half the perimeter, ${n} m. One of them is x.`], [`$${2 * k + 2}\\,\\mathrm{m}$`, `The other side is ${n} − x.`]]) }, why: `$A'(x) = ${n} - 2x = 0$ gibt $x = ${k}$. Unter allen Rechtecken mit gleichem Umfang hat das Quadrat die grösste Fläche, hier $${k * k}\\,\\mathrm{m^2}$.` }; });
const wall = tapZero(() => { const b = R.pick([8, 12, 16, 20, 24]), x = b / 4; return { n: { up: 'A in m²', xn: 'x in m' }, goal: `Ein Gehege steht an einer Mauer, für die anderen drei Seiten hast du $${b}\\,\\mathrm{m}$ Zaun. Mit der Breite $x$ gilt $A(x) = x(${b} - 2x)$. Wo ist die Fläche am grössten?`, f: P(-2, b, 0), x: [0, b * 0.54], on: [0, b / 2], gx: b > 12 ? 2 : 1, pts: [{ x, y: 2 * x * x, kind: 'HP' }], then: { q: 'Wie lang ist dann die Seite entlang der Mauer?', opts: pickN(`$${2 * x}\\,\\mathrm{m}$`, [[`$${x}\\,\\mathrm{m}$`, 'That is x, the side away from the wall. You need it twice.'], [`$${b - x}\\,\\mathrm{m}$`, `The width x is used twice: ${b} − 2x.`]]) }, why: `$A'(x) = ${b} - 4x = 0$ gibt $x = ${x}$. An den Rändern $x = 0$ und $x = ${b / 2}$ ist die Fläche null, also ist es das Maximum.` }; });
const box = tapZero(() => { const k = R.pick([1, 1.5, 2, 2.5, 3]), a = 6 * k; return { n: { up: 'V in cm³', xn: 'x in cm' }, goal: `Aus einem quadratischen Karton (${a} cm) schneidest du an den Ecken Quadrate mit Seite $x$ weg und faltest eine Schachtel: $V(x) = x(${a} - 2x)^2$. Wo ist das Volumen am grössten?`, f: P(4, -4 * a, a * a, 0), x: [0, a * 0.54], on: [0, a / 2], gx: k > 2 ? 2 : 1, step: 0.5, pts: [{ x: k, y: 16 * k ** 3, kind: 'HP' }], then: { q: 'Welche Gleichung liefert diese Stelle?', opts: pickN('$V\'(x) = 0$', [['$V(x) = 0$', 'That gives the edges of the domain: there the box has no volume.'], ['$V\'\'(x) = 0$', 'The second derivative only tells you whether it is a maximum or a minimum.']]) }, why: `$V'(x) = 0$ hat die Lösungen $x = ${num(k).replace(',', '{,}')}$ und $x = ${num(3 * k).replace(',', '{,}')}$. Bei $x = ${num(3 * k).replace(',', '{,}')}$ ist vom Karton nichts mehr übrig, also ist $x = ${num(k).replace(',', '{,}')}$ cm das Maximum.` }; });
const range = () => { const s = R.pick([-1, 1]), u = R.int(-2, 2), v = R.int(-4, 4), c = shift([s, 0, v], u), I = (a, b) => `$${a}$`; return { m: 'tap', n: FN, goal: `$f(x) = ${T(P(...c))}$. Finde zuerst den Extrempunkt, dann den Wertebereich.`, f: P(...c), x: [u - 2.6, u + 2.6], start: Math.ceil((u - 2.6) * 2) / 2, step: 0.5, pts: [{ x: u, y: v, kind: s > 0 ? 'TP' : 'HP' }], then: { q: 'Welchen Wertebereich hat $f$?', opts: pickN(I(s > 0 ? `[${v};\\,+\\infty[` : `]-\\infty;\\,${v}]`), [[I(s > 0 ? `]-\\infty;\\,${v}]` : `[${v};\\,+\\infty[`), `The parabola opens ${s > 0 ? 'upwards' : 'downwards'}. On which side of the extreme point are the values?`], [I(s > 0 ? `]${v};\\,+\\infty[` : `]-\\infty;\\,${v}[`), 'The value at the extreme point is reached, so it belongs to the range.'], ['$\\mathbb{R}$', 'All x are allowed, but not every y is reached.']]) }, why: `Der Extrempunkt liefert die Grenze ${num(v)}, von dort läuft die Parabel nach ${s > 0 ? 'oben gegen $+\\infty$' : 'unten gegen $-\\infty$'}.` }; };
const rangeI = () => { const s = R.pick([-1, 1]), u = R.int(-1, 2), v = R.int(-3, 3), l = R.int(1, 2), r = l === 1 ? R.int(2, 3) : R.pick([1, 3]), a = u - l, b = u + r, c = shift([s, 0, v], u), far = v + s * Math.max(l, r) ** 2, nah = v + s * Math.min(l, r) ** 2, S = (p, q) => `$[${Math.min(p, q)};\\,${Math.max(p, q)}]$`; if (new Set([S(v, far), S(nah, far), S(a, b)]).size < 3) return rangeI(); return { m: 'tap', n: FN, goal: `$f(x) = ${T(P(...c))}$ nur auf dem Intervall $[${a};\\,${b}]$. Finde den Extrempunkt mit waagrechter Tangente, dann den Wertebereich.`, f: P(...c), x: [a - 0.4, b + 0.5], on: [a, b], start: a, step: 0.5, pts: [{ x: u, y: v, kind: s > 0 ? 'TP' : 'HP' }], then: { q: 'Welchen Wertebereich hat $f$ auf diesem Intervall?', opts: pickN(S(v, far), [[S(nah, far), 'You only used the two ends. The extreme point in between goes further.'], [S(a, b), 'Those are the x-values, the domain. The range is about heights.']]) }, why: `Vergleiche den Extrempunkt mit den Rändern: $f(${u}) = ${v}$, $f(${a}) = ${at(c, a)}$, $f(${b}) = ${at(c, b)}$. Der kleinste und der grösste Wert begrenzen $W$.` }; };

/* ---- differential equations ---- */
const FIELDS = [['x', -2], ['-x', -2], ['x/2', -2], ['y/2', -2], ['-y', -2], ['x+y', -2], ['y-x', -2], ['x-y', -2], ['x*y/2', -2], ['-x*y/2', -2], ['1-y', -1], ['(2-y)/2', 0]];
const DGL = (e) => `y' = ${exprTex(e).replace(/ ?\\cdot ?/g, ' ').replace(/\\frac\{-/g, '-\\frac{')}`;
const WHY_F = { x: 'Die Steigung hängt nur von $x$ ab: In jeder Spalte sind alle Strichlein parallel.', y: 'Die Steigung hängt nur von $y$ ab: In jeder Zeile sind alle Strichlein parallel.', b: 'Jeder Punkt bekommt durch Einsetzen seine Steigung. Eine Lösung berührt überall die Strichlein.' };
const fieldG = (list) => () => {
  const [e, y0] = R.pick(list), F = rhs(e), all = []; for (let x = -2; x <= 2; x++) for (let y = y0; y <= y0 + 4; y++) if (Math.abs(F(x, y)) <= 4 && near(F(x, y) * 2, Math.round(F(x, y) * 2))) all.push([x, y]);
  const pts = []; for (const q of R.shuffle(all)) if (pts.length < 5 && pts.every((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) > 1.5)) pts.push(q);
  const D = pts.map((q) => F(...q) + 0); if (pts.length < 5 || new Set(D).size < 3 || D.filter((v) => !v).length > 2) return fieldG(list)();
  const start = R.pick(pts.filter((_, i) => D[i])); pts.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  return { m: 'field', e, y0, pts, D: pts.map((q) => F(...q) + 0), start, goal: `Zeichne das Richtungsfeld von $${DGL(e)}$. Drehe jedes Strichlein in die richtige Steigung.`, why: `${WHY_F[!/y/.test(e) ? 'x' : !/x/.test(e) ? 'y' : 'b']} Die grüne Kurve ist die Lösung durch $(${start[0]} \\mid ${start[1]})$.` };
};
const field = fieldG(FIELDS), fieldGrow = fieldG([['y/2', -2], ['-y/2', -2], ['(2-y)/2', 0], ['(1-y)', -1], ['(3-y)/2', 0], ['y', -2], ['-y', -2]]);
const EULER = [['x', 1], ['-x', 1], ['y', 1], ['y/2', 1], ['-y', 0.5], ['-y/2', 1], ['x+y', 1], ['x-y', 1], ['y-x', 1], ['x-y', 0.5], ['2*x', 0.5], ['4-y', 0.5], ['x+1', 0.5]];
const euler = () => {
  const [e, H] = R.pick(EULER), F = rhs(e), start = [R.int(0, 1), R.pick([1, 2, 3, 4, -1])], n = 3, pts = [start], S = [];
  for (let k = 0; k < n; k++) { const [x, y] = pts[k], s = F(x, y); S.push(s); pts.push([x + H, y + H * s]); }
  if (!fits(S, 6) || S.filter((s) => !s).length > 1 || new Set(S).size < 2) return euler();
  const ys = pts.map((q) => q[1]), lo = Math.min(0, ...ys) - 1.5, hi = Math.max(0, ...ys) + 1.5; if (hi - lo > 14) return euler();
  return { m: 'euler', e, h: H, n, start, S, r: [lo, hi], goal: `$${DGL(e)}$ mit $y(${start[0]}) = ${start[1]}$. Gehe drei Euler-Schritte mit $h = ${num(H).replace(',', '{,}')}$.`, why: '$y_{k+1} = y_k + h \\cdot f(x_k, y_k)$: Die Steigung wird immer am linken Rand genommen. Die grüne Kurve ist die genaue Lösung, mit kleinerem $h$ kommst du ihr näher.' };
};

export default exercise({
  id: 'slope', name: 'Draw the derivative', icon: 'pen', blurb: 'Set the slope at each point and watch f′ appear',
  bank: {
    'mathematik-16-2': [absT], 'mathematik-17-1': [trig, whichTrig], 'mathematik-26-1': [hole, jump, secF], 'mathematik-26-2': [smoothT, jump, straight], 'mathematik-29-1': [hole, jump],
    'mathematik-32-1': [absT, absParabola, straight, smoothT], 'mathematik-32-2': [secF, parabola, secS], 'mathematik-34-1': [parabola, quartic, cubic], 'mathematik-34-3': [trig, expS, lnS, whichTrig, whichDD], 'mathematik-36-1': [secF, parabola], 'mathematik-36-2': [chain, cubic, quartic],
    'mathematik-40-1': [fence, wall, box], 'mathematik-41-2': [tapCubic, tapQuartic, whichD, whichDD, cubic], 'mathematik-42-1': [range, rangeI], 'mathematik-44-1': [tangentT],
    'mathematik-45-1': [stepF, whichF, zigF], 'mathematik-45-2': [linF, quadF], 'mathematik-46-1': [trigF1, quadF, whichF], 'mathematik-46-2': [trigF2], 'mathematik-49-1': [stepF, zigF], 'mathematik-49-2': [zigF, integral], 'mathematik-51-1': [linF, quadF, trigF1], 'mathematik-51-2': [integral, zigF],
    'physik-05-1': [walk, secS], 'physik-05-2': [drive, vCurve, secV], 'physik-05-4': [secS, secV, accelS], 'physik-06-1': [motion, whichA, walk], 'physik-06-2': [walk, drive, vToS, vToS2, aToV], 'physik-07-1': [walk, vToS], 'physik-07-2': [accelS, ball, fallV, motion, aToV],
    'physik-15-1': [work], 'physik-16-1': [work], 'physik-37-1': [charge, iToQ], 'physik-37-2': [charge], 'physik-50-1': [parabola],
    'sf-physik-am-01-1': [oscV, oscA, whichOsc], 'sf-physik-am-08-4': [accelS, ball, vToS, vToS2, whichA], 'sf-physik-am-09-1': [work], 'sf-physik-am-10-3': [zigF, integral, work],
    'sf-physik-am-28-1': [fieldGrow, linF], 'sf-physik-am-28-2': [secF, oscV, expS, chain, accelS], 'sf-physik-am-31-1': [euler], 'sf-physik-am-32-1': [fieldGrow], 'sf-physik-am-33-1': [field, euler], 'sf-physik-am-40-3': [expS], 'sf-physik-am-45-2': [tangentT],
  },
  play(stage, t, ctx) { // hints appear under the buttons: bring them into view
    const see = () => stage.nextElementSibling?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    MODES[t.m](stage, t, { say: (ok, s) => { ctx.say(ok, s && tidy(s)); if (s) see(); }, slip: (s) => { ctx.slip(s && tidy(s)); if (s) see(); }, done: (ok, s) => ctx.done(ok, s && tidy(s)) });
  },

  /* everything is recomputed from the graph itself: difference quotients, Simpson areas, scans for extreme points */
  verify(t) {
    const bad = [], no = (s) => bad.push(s), str = JSON.stringify(t); if (/NaN|undefined|--|\+-|\+\+/.test(str)) no(`odd text ${str.slice(0, 300)}`);
    for (const m of str.matchAll(/\$([^$]*)\$/g)) if ((m[1].match(/{/g) || []).length !== (m[1].match(/}/g) || []).length) no(`braces ${m[1]}`);
    const e = 1e-5, f = t.f && fnOf(t.f), L = (g, x) => (g(x) - g(x - e)) / e, Rr = (g, x) => (g(x + e) - g(x)) / e, d1 = (g, x) => (g(x + e) - g(x - e)) / (2 * e), d2 = (g, x, k = 1e-3) => (g(x + k) - 2 * g(x) + g(x - k)) / (k * k);
    const area = (a, b) => { let s = 0; const N = 2000, w = (b - a) / N; for (let i = 0; i < N; i++) s += f(a + (i + 0.5) * w) * w; return s; };
    if (t.then && t.then.opts.filter((o) => !o.hint).length !== 1) no('closing question needs one right answer');
    if (t.then && new Set(t.then.opts.map((o) => o.s)).size !== t.then.opts.length) no('same answer twice');
    if (t.m === 'slope') {
      const inner = (x) => x > (t.from ?? t.x[0]) + e; const d = fnOf(t.d);
      t.xs.forEach((x, i) => { const l = inner(x) ? L(f, x) : Rr(f, x), r1 = Rr(f, x), r = Number.isFinite(r1) ? r1 : l, D = t.D[i], tol = t.step === 0.1 ? 0.01 : 2e-3 * (1 + Math.abs(r)); if (D === null ? Math.abs(l - r) < 0.3 : Math.abs(l - D) > tol || Math.abs(r - D) > tol) no(`slope at ${x}: ${l} ${r} but ${D}`); if (D !== null && Math.abs(d(x) - D) > 0.01) no(`curve d(${x})`); if (D !== null && (Math.abs(D) > t.r || (!t.tol && !near(D / t.step, Math.round(D / t.step))))) no(`slider cannot reach ${D}`); if (t.tol && D != null && Math.abs(snap(D, t.step) - D) > t.tol) no('tolerance'); });
      if (t.D.every((v) => v !== null && near(v, 0, t.tol || 1e-6))) no('solved at the start');
      if (!t.none && t.D.includes(null)) no('corner without a button');
    } else if (t.m === 'build') {
      const F = fnOf(t.F); t.xs.forEach((x, i) => { const w = t.V[t.fix] + area(t.xs[t.fix], x); if (Math.abs(w - t.V[i]) > 0.02) no(`height at ${x}: ${w} but ${t.V[i]}`); if (Math.abs(F(x) - t.V[i]) > 0.01) no(`F(${x})`); if (t.V[i] < t.r[0] || t.V[i] > t.r[1] || !near((t.V[i] - t.r[0]) / t.step, Math.round((t.V[i] - t.r[0]) / t.step))) no(`slider cannot reach ${t.V[i]}`); });
      if (t.V.every((v) => near(v, t.V[t.fix]))) no('solved at the start');
    } else if (t.m === 'which') {
      const P1 = seq(0, 41).map((i) => t.x[0] + 0.05 + ((t.x[1] - t.x[0] - 0.5) * i) / 40), samp = (g) => { const v = P1.map(g), M = Math.max(...v.map(Math.abs)); return v.map((q) => q / M); }, S = t.opts.map((o) => samp(fnOf(o.e))), diff = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
      if (t.opts.filter((o) => !o.hint).length !== 1) no('one graph must be right');
      for (let i = 0; i < 3; i++) for (let j = 0; j < i; j++) if (diff(S[i], S[j]) < 0.4) no('two graphs look alike');
      const g = fnOf(t.opts.find((o) => !o.hint).e), order = /zweite|Beschleunigung \$a/.test(t.goal) ? 2 : /Stammfunktion/.test(t.goal) ? -1 : 1;
      for (const x of P1) { if (order === 1 && Math.abs(L(f, x) - Rr(f, x)) > 0.1) continue; const w = order === 2 ? d2(f, x) - g(x) : order === 1 ? d1(f, x) - g(x) : d1(g, x) - f(x); if (Math.abs(w) > 0.02) { no(`wrong graph at ${x}`); break; } }
    } else if (t.m === 'secant') { if (Math.abs(d1(f, t.x0) - t.a) > 1e-3) no('limit'); }
    else if (t.m === 'limit') { const l = f(t.x0 - 1e-7), r = f(t.x0 + 1e-7); if (t.a === null ? Math.abs(l - r) < 1 || !near(l, t.sides[0], 1e-4) || !near(r, t.sides[1], 1e-4) : !near(l, t.a, 1e-4) || !near(r, t.a, 1e-4)) no('limit'); const q = t.goal.match(/^\$f\(x\) = \\frac/); if (!t.jump && !q) no('no formula'); }
    else if (t.m === 'tap') {
      const [a, b] = t.on || t.x, st = t.step || 0.5; for (const q of t.pts) { if (!near(f(q.x), q.y, 1e-6)) no(`y of ${q.x}`); if (!near(q.x / st, Math.round(q.x / st))) no('point off the slider'); if (q.kind === 'WP' ? d2(f, q.x - 0.1) * d2(f, q.x + 0.1) >= 0 : Math.abs(d1(f, q.x)) > 1e-3 || d2(f, q.x) * (q.kind === 'HP' ? 1 : -1) >= 0) no(`not a ${q.kind}: ${q.x}`); if (near(q.x, t.start)) no('starts on the point'); }
      const zeros = (g) => { let n = 0; for (let x = a + 0.0137; x < b - 0.06; x += 0.05) if (g(x) * g(x + 0.05) < 0) n++; return n; }, E = t.pts.filter((q) => q.kind !== 'WP').length, W = t.pts.length - E; if (E && zeros((x) => d1(f, x)) !== E) no('extreme point missing'); if (W && zeros((x) => d2(f, x)) !== W) no('inflection point missing');
    } else if (t.m === 'smooth') { for (const q of t.at) { const i = t.f.findIndex((s) => s[0] === q.x), l = fnOf(t.f[i - 1][2]), r = fnOf(t.f[i][2]), k = Math.abs(l(q.x) - r(q.x)) > 1 ? 'sprung' : near(l(q.x), r(q.x)) && Math.abs(d1(l, q.x) - d1(r, q.x)) > 1 ? 'knick' : near(l(q.x), r(q.x)) && Math.abs(d1(l, q.x) - d1(r, q.x)) < 1e-4 ? 'glatt' : '?'; if (k !== q.kind) no(`${q.x} is ${k}, not ${q.kind}`); } }
    else if (t.m === 'tangent') { const [m, q] = t.a; if (Math.abs(d1(f, t.x0) - m) > 1e-3 || !near(m * t.x0 + q, f(t.x0))) no('tangent'); if (!near(m * 2, Math.round(m * 2)) || !near(q * 2, Math.round(q * 2)) || Math.abs(m) > 6 || Math.abs(q) > 12) no('off the sliders'); }
    else if (t.m === 'field') { const F = rhs(t.e); t.pts.forEach((q, i) => { if (!near(F(...q), t.D[i]) || Math.abs(t.D[i]) > 4 || !near(t.D[i] * 2, Math.round(t.D[i] * 2))) no('field'); }); if (t.D.every((v) => !v)) no('solved at the start'); }
    else if (t.m === 'euler') { const F = rhs(t.e); let [x, y] = t.start; for (const s of t.S) { if (!near(F(x, y), s)) no('Euler'); x += t.h; y += t.h * s; if (y < t.r[0] || y > t.r[1]) no('leaves the plane'); } }
    else no(`unknown kind ${t.m}`);
    return bad;
  },
});
