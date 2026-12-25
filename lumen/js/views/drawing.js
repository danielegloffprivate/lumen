// Illustrations for the ready-made blocks: small figure descriptions (js/data/figures/*.json)
// drawn as line art in the app's own colours. The format is described in tools/figures/FORMAT.md.
import { h, rich, plain } from '../core/ui.js';
import { parse, evaluate } from '../math/expr.js';
import { GLYPHS } from './music-glyphs.js';

const NS = 'http://www.w3.org/2000/svg';
const W = 340;                       // every drawing is 340 units wide; its height follows from what it shows
const OPTIONS = ['mathematik', 'physik', 'sf-physik-am', 'biologie', 'chemie', 'deutsch', 'ef-pp', 'englisch', 'franzoesisch', 'geographie', 'geschichte', 'musik'];
const COLORS = { a: 'var(--draw-a)', b: 'var(--draw-b)', c: 'var(--draw-c)', t: 'var(--text)', m: 'var(--faint)' };
const RAD = Math.PI / 180;

// Each subject's file holds one block per line ("rm-…": […],). Only the line a story needs is read and kept;
// the browser's own cache holds the file for the next story.
const blocks = new Map();
async function load(option, blockId) {
  const r = await fetch(`js/data/figures/${option}.json`);
  if (!r.ok) return [];
  const text = await r.text(), key = `"${blockId}":`;
  const line = text.split('\n').find((l) => l.trimStart().startsWith(key));
  try { return JSON.parse(line.trim().slice(key.length).replace(/,$/, '')); } catch { return JSON.parse(text)[blockId] || []; }
}
/** The illustrations of a ready-made block: [{ scene, cap, alt, … }]. Empty for every other block. */
export function drawingsFor(blockId) {
  const option = OPTIONS.find((o) => String(blockId).startsWith(`rm-${o}-`));
  if (!option) return Promise.resolve([]);
  if (!blocks.has(blockId)) blocks.set(blockId, load(option, blockId).catch(() => { blocks.delete(blockId); return []; }));
  return blocks.get(blockId);
}

/** Shows what build(figs) makes of a block's drawings. Text never waits for them: until they arrive, a quiet space is kept free. */
export function drawingSlot(blockId, build) {
  const slot = h('div', { class: 'drawing-slot' });
  const wait = setTimeout(() => slot.append(h('div', { class: 'skeleton drawing-wait' })), 120);
  drawingsFor(blockId).then((figs) => {
    clearTimeout(wait);
    const els = [build(figs)].flat(Infinity).filter(Boolean);
    if (els.length) slot.replaceChildren(...els); else slot.remove();
  });
  return slot;
}

const fnOf = (src, names) => {
  const ast = parse(String(src), { decimalComma: false });
  return (...v) => { const r = evaluate(ast, Object.fromEntries(names.map((n, i) => [n, v[i]]))); return Number.isFinite(r) ? r : NaN; };
};
const col = (c, d = 't') => COLORS[c] || COLORS[d];
// Depth in 3D drawings: x comes towards you (down left), y goes right, z goes up.
const flat = (p) => (p.length > 2 ? [p[1] - 0.5 * p[0], p[2] - 0.38 * p[0]] : p);

/** Draws one figure. Throws on a broken description (the checker relies on it). */
export function draw(fig) {
  const svg = document.createElementNS(NS, 'svg');
  const labels = [];
  const [x0, x1, y0, y1] = fig.view.map(Number);
  if (!(x1 > x0 && y1 > y0)) throw new Error('view must be [xmin, xmax, ymin, ymax]');
  const ax = fig.axes || null;
  const pad = ax ? { l: 30, r: 22, t: 22, b: 24 } : { l: 10, r: 10, t: 10, b: 10 };
  const free = ax && !ax.equal;      // graphs may stretch their axes, scenes never do
  const sx = (W - pad.l - pad.r) / (x1 - x0);
  const sy = free ? (fig.h || 190) / (y1 - y0) : sx;
  const H = Math.round((y1 - y0) * sy + pad.t + pad.b);
  if (H > 420) throw new Error(`too tall (${H}); make the view wider`);
  const X = (x) => pad.l + (x - x0) * sx;
  const Y = (y) => H - pad.b - (y - y0) * sy;
  const P = (p) => { const q = flat(p); if (!q.slice(0, 2).every(Number.isFinite)) throw new Error(`bad point ${JSON.stringify(p)}`); return [X(q[0]), Y(q[1])]; };

  const el = (tag, attrs, into = svg) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) { if (/var\(/.test(v)) e.style.setProperty(k, v); else e.setAttribute(k, typeof v === 'number' ? +v.toFixed(2) : v); }
    into.append(e); return e;
  };
  const stroke = (it, w = 2, d = 't') => ({ stroke: col(it.c, d), 'stroke-width': it.w || w, 'stroke-dasharray': it.dash ? '5 5' : null, fill: 'none' });
  const path = (pts, attrs, close) => el('path', { d: `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}${close ? 'Z' : ''}`, 'stroke-linejoin': 'miter', ...attrs });
  // A label in drawing units. pos: where it sits seen from the point (n, ne, e, …, c = centred on it).
  const label = (x, y, s, { pos = 'c', c, size = 13, gap = 7 } = {}) => {
    if (s == null || s === '') return;
    if (pos !== 'c' && !/^[ns]?[ew]?$/.test(pos)) throw new Error(`unknown pos "${pos}"`);
    const dx = /e/.test(pos) ? 1 : /w/.test(pos) ? -1 : 0, dy = /n/.test(pos) ? -1 : /s/.test(pos) ? 1 : 0;
    const g = dx && dy ? gap * 0.72 : gap;
    labels.push({ x: x + dx * g, y: y + dy * g, dx, dy, s: Array.isArray(s) ? s : String(s), c, size });
  };
  const head = (x, y, a, color, size = 8) => el('path', { d: `M${x} ${y}L${x - size * Math.cos(a - 0.42)} ${y - size * Math.sin(a - 0.42)}L${x - size * Math.cos(a + 0.42)} ${y - size * Math.sin(a + 0.42)}Z`, fill: color });
  const arrow = (p, q, it, w = 2.4) => {
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]), len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const s = Math.min(9, Math.max(5, len * 0.4));
    el('line', { x1: p[0], y1: p[1], x2: q[0] - Math.cos(a) * s * 0.8, y2: q[1] - Math.sin(a) * s * 0.8, ...stroke(it, w) });
    head(q[0], q[1], a, col(it.c), s);
    if (it.both) head(p[0], p[1], a + Math.PI, col(it.c), s);
  };
  // Label beside a line: on its left side by default (seen along its direction), `side: -1` for the other.
  const beside = (p, q, it, at = 0.5) => {
    if (it.label == null) return;
    const mx = p[0] + (q[0] - p[0]) * (it.at ?? at), my = p[1] + (q[1] - p[1]) * (it.at ?? at);
    if (it.pos) return label(mx, my, it.label, { ...it, c: null });
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, side = it.side || 1;
    const nx = ((q[1] - p[1]) / len) * side, ny = (-(q[0] - p[0]) / len) * side;
    label(mx, my, it.label, { pos: `${ny < -0.38 ? 'n' : ny > 0.38 ? 's' : ''}${nx > 0.38 ? 'e' : nx < -0.38 ? 'w' : ''}`, size: it.size });
  };
  const clipId = `c${Math.random().toString(36).slice(2)}`;
  const clip = `url(#${clipId})`;
  const cp = el('clipPath', { id: clipId }, el('defs', {}));
  el('rect', { x: X(x0), y: Y(y1), width: (x1 - x0) * sx, height: (y1 - y0) * sy }, cp);
  const curve = (at, from, to, n = 240) => { // splits where a function jumps or has no value
    const runs = [[]];
    for (let i = 0; i <= n; i++) {
      const [x, y] = at(from + ((to - from) * i) / n);
      const last = runs.at(-1).at(-1);
      const py = Y(y);
      if (!Number.isFinite(x) || !Number.isFinite(y) || (last && Math.abs(py - last[1]) > 4 * H)) { if (runs.at(-1).length) runs.push([]); if (!Number.isFinite(y)) continue; }
      runs.at(-1).push([X(x), Math.max(-4 * H, Math.min(5 * H, py))]);
    }
    return runs.filter((r) => r.length > 1);
  };

  /* ---- axes ---- */
  if (ax) {
    const xa = Y(Math.min(y1, Math.max(y0, 0))), ya = X(Math.min(x1, Math.max(x0, 0)));
    const g = { stroke: COLORS.m, 'stroke-width': 1.3 };
    const ticks = (list, step, lo, hi) => {
      if (list) return list.map((t) => (Array.isArray(t) ? t : [t, null]));
      if (!step) return [];
      const out = [];
      for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) out.push([+v.toFixed(8), null]);
      return out;
    };
    const num = (v) => String(+v.toFixed(6)).replace('.', ',').replace('-', '−');
    const inside = (v, lo, hi) => { if (v < lo - 1e-9 || v > hi + 1e-9) throw new Error(`tick ${v} outside the view`); };
    for (const [v, s] of ticks(ax.xt, ax.xs, x0, x1)) {
      inside(v, x0, x1);
      if (ax.grid) el('line', { x1: X(v), x2: X(v), y1: Y(y0), y2: Y(y1), stroke: 'var(--line)', 'stroke-width': 1 });
      if (v === 0 && y0 < 0 && s == null) continue;
      el('line', { x1: X(v), x2: X(v), y1: xa - 3, y2: xa + 3, ...g });
      label(X(v), xa, s ?? num(v), { pos: 's', size: 11, gap: 5, c: 'm' });
    }
    for (const [v, s] of ticks(ax.yt, ax.ys, y0, y1)) {
      inside(v, y0, y1);
      if (ax.grid) el('line', { y1: Y(v), y2: Y(v), x1: X(x0), x2: X(x1), stroke: 'var(--line)', 'stroke-width': 1 });
      if (v === 0 && s == null) continue;
      el('line', { y1: Y(v), y2: Y(v), x1: ya - 3, x2: ya + 3, ...g });
      label(ya, Y(v), s ?? num(v), { pos: 'w', size: 11, gap: 6, c: 'm' });
    }
    el('line', { x1: X(x0), y1: xa, x2: W - 9, y2: xa, ...g }); head(W - 4, xa, 0, COLORS.m, 7);
    el('line', { x1: ya, y1: Y(y0), x2: ya, y2: 9, ...g }); head(ya, 4, -Math.PI / 2, COLORS.m, 7);
    label(W - 4, xa, ax.x ?? '$x$', { pos: 'nw', size: 12, gap: 6 });
    label(ya, 10, ax.y ?? '$y$', { pos: 'e', size: 12, gap: 9 });
  }

  /* ---- parts of a circuit, drawn along +x around 0, `half` = half their length ---- */
  const PARTS = {
    resistor: [15, (g, a) => el('rect', { x: -15, y: -6, width: 30, height: 12, ...a }, g)],
    lamp: [11, (g, a) => { el('circle', { cx: 0, cy: 0, r: 11, ...a }, g); el('path', { d: 'M-7.800-7.800L7.800 7.800M7.800-7.800L-7.800 7.800', ...a }, g); }],
    battery: [4, (g, a) => { el('path', { d: 'M-4-13V13', ...a }, g); el('path', { d: 'M4-7V7', ...a, 'stroke-width': 4.5 }, g); }], // long line = plus, on the "from" side
    capacitor: [4, (g, a) => el('path', { d: 'M-4-12V12M4-12V12', ...a }, g)],
    switch: [13, (g, a) => { el('path', { d: 'M-13 0L10-11', ...a }, g); el('circle', { cx: -13, cy: 0, r: 2, ...a }, g); el('circle', { cx: 13, cy: 0, r: 2, ...a }, g); }],
    closed: [13, (g, a) => { el('path', { d: 'M-13 0H13', ...a }, g); el('circle', { cx: -13, cy: 0, r: 2, ...a }, g); el('circle', { cx: 13, cy: 0, r: 2, ...a }, g); }],
    coil: [20, (g, a) => el('path', { d: 'M-20 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0', ...a }, g)],
    meter: [12, (g, a) => el('circle', { cx: 0, cy: 0, r: 12, ...a }, g)],
    source: [12, (g, a) => { el('circle', { cx: 0, cy: 0, r: 12, ...a }, g); el('path', { d: 'M-7 0q3.500-8 7 0t7 0', ...a }, g); }],
  };

  const KINDS = {
    line(it) { const pts = it.pts.map(P); path(pts, stroke(it)); beside(pts[0], pts.at(-1), it); },
    poly(it) { path(it.pts.map(P), { ...stroke(it), fill: it.fill === false ? 'none' : col(it.c), 'fill-opacity': it.fill === false ? null : it.solid ? 0.85 : 0.18 }, true); if (it.label) { const q = it.pts.map(P); label(q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length, it.label, { size: it.size }); } },
    arrow(it) { const p = P(it.from), q = P(it.to); arrow(p, q, it); beside(p, q, it); },
    fn(it) {
      const f = fnOf(it.f, ['x']);
      const runs = curve((x) => [x, f(x)], it.from ?? x0, it.to ?? x1);
      if (!runs.length) throw new Error(`nothing to draw for ${it.f}`);
      runs.forEach((r) => path(r, { ...stroke(it, 2.4, 'a'), 'clip-path': clip }));
      if (it.label != null) { const x = it.lx ?? (it.from ?? x0) + 0.8 * ((it.to ?? x1) - (it.from ?? x0)); const y = f(x); if (!(y >= y0 && y <= y1)) throw new Error(`label of ${it.f} is outside the view, set lx`); label(X(x), Y(y), it.label, { pos: it.pos || 'nw' }); }
    },
    param(it) { const f = fnOf(it.x, ['t']), g = fnOf(it.y, ['t']); curve((t) => [f(t), g(t)], it.from, it.to).forEach((r) => path(r, { ...stroke(it, 2.4, 'a'), 'clip-path': clip })); },
    area(it) {
      const f = fnOf(it.f, ['x']), g = fnOf(it.g ?? '0', ['x']), n = 120, top = [], low = [];
      for (let i = 0; i <= n; i++) { const x = it.from + ((it.to - it.from) * i) / n; const a = f(x), b = g(x); if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('area has a gap'); top.push([X(x), Y(a)]); low.unshift([X(x), Y(b)]); }
      path([...top, ...low], { fill: col(it.c, 'a'), 'fill-opacity': 0.24, 'clip-path': clip }, true);
      if (it.label) { const x = it.lx ?? (it.from + it.to) / 2; label(X(x), Y((f(x) + g(x)) / 2), it.label); }
    },
    dot(it) { const [x, y] = P(it.at); el('circle', { cx: x, cy: y, r: it.r || 4, fill: it.open ? 'var(--card)' : col(it.c, 'a'), stroke: col(it.c, 'a'), 'stroke-width': 2 }); label(x, y, it.label, { pos: it.pos || 'ne', size: it.size, gap: 8 }); },
    dots(it) { it.pts.map(P).forEach(([x, y]) => el('circle', { cx: x, cy: y, r: it.r || 3, fill: col(it.c, 'a') })); },
    circle(it) { const [x, y] = P(it.at); el('ellipse', { cx: x, cy: y, rx: (it.rx ?? it.r) * sx, ry: (it.ry ?? it.r) * sy, ...stroke(it), fill: it.fill ? col(it.c) : 'none', 'fill-opacity': it.fill ? (it.solid ? 0.85 : 0.18) : null, transform: it.rot ? `rotate(${-it.rot} ${x} ${y})` : null }); label(x, y, it.label, { pos: it.pos || 'c', size: it.size }); },
    rect(it) {
      const [x, y] = P(it.at), [w, hh] = it.wh; // at = lower left corner; rot turns around it
      const r = -(it.rot || 0) * RAD, c = Math.cos(r), s = Math.sin(r);
      const pts = [[0, 0], [w * sx, 0], [w * sx, -hh * sy], [0, -hh * sy]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]);
      path(pts, { ...stroke({ ...it, w: it.lw }), fill: it.fill === false ? 'none' : col(it.c), 'fill-opacity': it.fill === false ? null : it.solid ? 0.85 : 0.18 }, true);
      label((pts[0][0] + pts[2][0]) / 2, (pts[0][1] + pts[2][1]) / 2, it.label, { size: it.size, pos: it.pos || 'c' });
    },
    angle(it) { // from, to in degrees, counter-clockwise; r in drawing units (pixels)
      const [x, y] = P(it.at), r = it.r || 24, a = it.from * RAD, b = it.to * RAD, u = (t, k = r) => [x + k * Math.cos(t), y - k * Math.sin(t)];
      if (it.right) { const s = 10; path([u(a, s), [x + s * (Math.cos(a) + Math.cos(b)), y - s * (Math.sin(a) + Math.sin(b))], u(b, s)], stroke(it, 1.6)); } else {
        const pts = Array.from({ length: 33 }, (_, i) => u(a + ((b - a) * i) / 32)); path(pts, stroke(it, 1.6));
        if (it.arrow) { const e = pts.at(-1), d = pts.at(-3); head(e[0], e[1], Math.atan2(e[1] - d[1], e[0] - d[0]), col(it.c), 8); }
      }
      if (it.label) { const m = (a + b) / 2, q = u(m, r + (it.right ? 0 : 11)); label(q[0], q[1], it.label, { size: it.size }); }
    },
    text(it) { const [x, y] = P(it.at); label(x, y, it.s, { pos: it.pos || 'c', size: it.size, c: it.c, gap: 4 }); },
    dim(it) { // a measured length
      const p = P(it.from), q = P(it.to), a = Math.atan2(q[1] - p[1], q[0] - p[0]), n = [Math.sin(a) * 5, -Math.cos(a) * 5];
      el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], ...stroke({ ...it, c: it.c || 'm' }, 1.4) });
      for (const e of [p, q]) el('line', { x1: e[0] - n[0], y1: e[1] - n[1], x2: e[0] + n[0], y2: e[1] + n[1], ...stroke({ c: it.c || 'm' }, 1.4) });
      beside(p, q, it);
    },
    spring(it) {
      const p = P(it.from), q = P(it.to), n = it.n || 8, len = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / len, uy = (q[1] - p[1]) / len, lead = Math.min(8, len * 0.12);
      const at = (d, o) => [p[0] + ux * d - uy * o, p[1] + uy * d + ux * o];
      path([p, at(lead, 0), ...Array.from({ length: n * 2 }, (_, i) => at(lead + ((len - 2 * lead) * (i + 0.5)) / (n * 2), i % 2 ? 7 : -7)), at(len - lead, 0), q], stroke(it, 1.8)); beside(p, q, it);
    },
    ground(it) { // a fixed surface; the hatching is on the right-hand side seen from "from" to "to"
      const p = P(it.from), q = P(it.to), len = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / len, uy = (q[1] - p[1]) / len;
      el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], ...stroke({ ...it, c: it.c || 'm' }, 2) });
      let d = ''; for (let k = 6; k < len; k += 9) { const x = p[0] + ux * k, y = p[1] + uy * k; d += `M${x.toFixed(1)} ${y.toFixed(1)}l${(-ux * 5 - uy * 6).toFixed(1)} ${(-uy * 5 + ux * 6).toFixed(1)}`; }
      el('path', { d, ...stroke({ c: it.c || 'm' }, 1.1) });
    },
    into(it) { const [x, y] = P(it.at); el('circle', { cx: x, cy: y, r: 6, ...stroke(it, 1.6, 'b') }); el('path', { d: `M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, ...stroke(it, 1.6, 'b') }); label(x, y, it.label, { pos: it.pos || 'e', gap: 10 }); },
    outof(it) { const [x, y] = P(it.at); el('circle', { cx: x, cy: y, r: 6, ...stroke(it, 1.6, 'b') }); el('circle', { cx: x, cy: y, r: 2, fill: col(it.c, 'b') }); label(x, y, it.label, { pos: it.pos || 'e', gap: 10 }); },
    bars(it) { // [[x, height, name?, value?], …]; needs axes
      const w = it.bw ?? 0.7;
      it.data.forEach(([x, v, name, val]) => { path([[X(x - w / 2), Y(0)], [X(x - w / 2), Y(v)], [X(x + w / 2), Y(v)], [X(x + w / 2), Y(0)]], { fill: col(it.c, 'a'), 'fill-opacity': 0.8, stroke: 'var(--card)', 'stroke-width': 1 }, true); label(X(x), Y(0), name, { pos: 's', size: 11, gap: 5 }); label(X(x), Y(v), val, { pos: v < 0 ? 's' : 'n', size: 11, gap: 5 }); });
    },
    part(it) {
      const p = P(it.from), q = P(it.to), spec = PARTS[it.p]; if (!spec) throw new Error(`unknown part ${it.p}`);
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]), a = Math.atan2(q[1] - p[1], q[0] - p[0]), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
      if (len < spec[0] * 2) throw new Error(`part ${it.p} needs more room`);
      const s = stroke(it), cut = spec[0];
      el('path', { d: `M${p[0]} ${p[1]}L${mx - Math.cos(a) * cut} ${my - Math.sin(a) * cut}M${mx + Math.cos(a) * cut} ${my + Math.sin(a) * cut}L${q[0]} ${q[1]}`, ...stroke({ c: it.wire || 't' }, 1.8) });
      spec[1](el('g', { transform: `translate(${mx.toFixed(2)} ${my.toFixed(2)}) rotate(${(a / RAD).toFixed(2)})` }), s);
      if (it.p === 'meter') label(mx, my, it.s || 'A', { size: 12 });
      if (it.label != null) { const side = it.side || 1, nx = Math.sin(a) * side, ny = -Math.cos(a) * side; label(mx + nx * 11, my + ny * 11, it.label, { pos: `${ny < -0.38 ? 'n' : ny > 0.38 ? 's' : ''}${nx > 0.38 ? 'e' : nx < -0.38 ? 'w' : ''}`, gap: 5, size: it.size }); }
    },
    curve(it) { // a smooth line through points; closed = a rounded, tinted shape (fill: false = outline)
      const q = it.pts.map(P), n = q.length, cl = !!it.closed, k = (it.tension ?? 1) / 6, g = (i) => (cl ? q[(i + n) % n] : q[Math.max(0, Math.min(n - 1, i))]);
      if (n < 3) throw new Error('curve needs at least 3 points');
      let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
      for (let i = 0; i < (cl ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${[b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (e[0] - b[0]) * k, c[1] - (e[1] - b[1]) * k, c[0], c[1]].map((v) => v.toFixed(1)).join(' ')}`; }
      const s = stroke(it); let end = null;
      if (it.arrow) { const a = q[n - 2], b = q[n - 1], c = g(n - 3); end = Math.atan2(b[1] - (a[1] + (b[1] - c[1]) * k), b[0] - (a[0] + (b[0] - c[0]) * k)); }
      el('path', { d: d + (cl ? 'Z' : ''), ...s, 'stroke-linejoin': 'round', fill: cl && it.fill !== false ? col(it.c) : 'none', 'fill-opacity': cl && it.fill !== false ? (it.solid ? 0.85 : 0.18) : null });
      if (end != null) head(q[n - 1][0] + 3 * Math.cos(end), q[n - 1][1] + 3 * Math.sin(end), end, col(it.c), 9);
      if (it.label != null) { if (cl) label(q.reduce((u, v) => u + v[0], 0) / n, q.reduce((u, v) => u + v[1], 0) / n, it.label, { size: it.size, pos: it.pos || 'c' }); else { const m = q[Math.floor((n - 1) * (it.at ?? 0.5))]; label(m[0], m[1], it.label, { pos: it.pos || 'n', size: it.size }); } }
    },
    person(it) { // at = between the feet, h = height in units; arms: "up", "out" or down
      const [x, y] = P(it.at), u = (it.h || 1.6) * sy, s = { ...stroke(it, 2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a = { up: [-0.02, 0.8], out: [0.62, 0.62] }[it.arms] || [0.4, 0.4];
      el('circle', { cx: x, cy: y - u * 0.87, r: u * 0.13, ...stroke(it, 2), fill: col(it.c), 'fill-opacity': 0.25 });
      const arm = (d) => `M${x} ${y - u * 0.66}L${x + d * u * 0.21} ${y - u * (it.arms === 'up' ? 0.84 : it.arms === 'out' ? 0.66 : 0.4)}`;
      if (a) el('path', { d: `M${x} ${y - u * 0.74}V${y - u * 0.36}M${x - u * 0.16} ${y}L${x} ${y - u * 0.36}L${x + u * 0.16} ${y}${arm(-1)}${arm(1)}`, ...s });
      label(x, y, it.label, { pos: it.pos || 's', size: it.size, gap: 5 });
    },
    bubble(it) { // speech bubble: at lower left corner, wh, tail = where the voice comes from, label = text (a list = several lines)
      const [x, y] = P(it.at), w = it.wh[0] * sx, hh = it.wh[1] * sy, s = { ...stroke(it, 1.8), fill: 'var(--card)', 'stroke-linejoin': 'round' };
      let d = `M${x} ${y - hh}H${x + w}V${y}H${x}Z`;
      if (it.tail) {
        const [u, v] = P(it.tail), up = v < y - hh, m = Math.max(x + 12, Math.min(x + w - 12, u)), side = v >= y - hh && v <= y;
        d = side ? (u < x ? `M${x} ${y - hh}H${x + w}V${y}H${x}V${v + 5}L${u} ${v}L${x} ${v - 5}Z` : `M${x} ${y - hh}H${x + w}V${v - 5}L${u} ${v}L${x + w} ${v + 5}V${y}H${x}Z`)
          : up ? `M${x} ${y - hh}H${m - 6}L${u} ${v}L${m + 6} ${y - hh}H${x + w}V${y}H${x}Z` : `M${x} ${y - hh}H${x + w}V${y}H${m + 6}L${u} ${v}L${m - 6} ${y}H${x}Z`;
      }
      el('path', { d, ...s }); label(x + w / 2, y - hh / 2, it.label, { size: it.size });
    },
    bond(it) { // chemical bond: n = 1, 2 or 3 lines, n = "wedge" or "dash"; gap = room in px for the atom letters at both ends
      const p = P(it.from), q = P(it.to), len = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / len, uy = (q[1] - p[1]) / len, [g1, g2] = Array.isArray(it.gap) ? it.gap : [it.gap ?? 0, it.gap ?? 0];
      if (len <= g1 + g2 + 4) throw new Error('bond is too short for its gap');
      const at = (d, o) => [p[0] + ux * d - uy * o, p[1] + uy * d + ux * o], a = g1, b = len - g2, n = it.n || 1;
      if (n === 'wedge') path([at(a, 0), at(b, 4.5), at(b, -4.5)], { fill: col(it.c) }, true);
      else if (n === 'dash') { for (let i = 0; i <= 6; i++) { const t = a + ((b - a) * i) / 6, o = 0.6 + (4 * i) / 6; path([at(t, -o), at(t, o)], stroke({ c: it.c }, 1.6)); } }
      else (n === 1 ? [0] : n === 2 ? (it.inner ? [0, 5 * it.inner] : [-2.6, 2.6]) : [-4.4, 0, 4.4]).forEach((o) => { const cut = it.inner && o ? 5 : 0; path([at(a + cut, o), at(b - cut, o)], stroke(it, 2)); });
    },
    keys(it) { // piano keys: from = first white key (c … b), n = how many white keys; marks: [["c", "label"], "e", "f#2"] (2 = next octave)
      const [x, y] = P(it.at), w = (it.wh[0] * sx) / it.n, hh = it.wh[1] * sy, L = 'cdefgab', f = L.indexOf(it.from || 'c');
      const names = Array.from({ length: it.n }, (_, i) => [L[(f + i) % 7], 1 + Math.floor((f + i) / 7)]);
      const marks = (it.marks || []).map((m) => (Array.isArray(m) ? m : [m, null])).map(([k, s]) => { const m = String(k).match(/^([a-g])([#b]?)([1-4]?)$/); if (!m) throw new Error(`unknown key "${k}"`); let i = L.indexOf(m[1]) + 7 * ((+m[3] || 1) - 1) - f; const black = !!m[2]; if (m[2] === 'b') i--; if (i < 0 || i >= it.n) throw new Error(`key "${k}" is not on the keyboard`); if (black && 'eb'.includes(names[i][0])) throw new Error(`"${k}" is a white key, name it as one`); return { i, black, s }; });
      const on = (i, black) => marks.some((m) => m.i === i && m.black === black);
      names.forEach((_, i) => el('rect', { x: x + i * w, y: y - hh, width: w, height: hh, stroke: 'var(--faint)', 'stroke-width': 1.2, fill: on(i, false) ? 'var(--draw-a)' : 'var(--text)', 'fill-opacity': on(i, false) ? 0.95 : 0.85 }));
      names.forEach(([k], i) => { if (!'eb'.includes(k) && i < it.n - 1) el('rect', { x: x + (i + 1) * w - w * 0.3, y: y - hh, width: w * 0.6, height: hh * 0.6, stroke: 'var(--card)', 'stroke-width': 1, fill: on(i, true) ? 'var(--draw-a)' : 'var(--card)' }); });
      marks.forEach((m) => label(x + (m.i + (m.black ? 1 : 0.5)) * w, m.black ? y - hh : y, m.s, { pos: m.black ? 'n' : 's', size: it.size || 12, gap: 4 }));
    },
    staff(it) { // a line of music, see tools/figures/FORMAT.md
      const [x, yb] = P(it.at), w = it.w * sx, sp = it.sp || 8, z = sp / 10, C = col(it.c, 't'), LET = 'cdefgab';
      const glyph = (g, gx, gy, c = C) => { if (!GLYPHS[g]) throw new Error(`no music sign "${g}"`); el('path', { d: GLYPHS[g][0], fill: c, transform: `translate(${gx.toFixed(1)} ${gy.toFixed(1)}) scale(${z})` }); return GLYPHS[g][1] * z; };
      for (let i = 0; i < 5; i++) el('line', { x1: x, x2: x + w, y1: yb - i * sp, y2: yb - i * sp, stroke: 'var(--faint)', 'stroke-width': 1.1 });
      const clef = it.clef ?? 'g', base = { g: 30, f: 18, c: 24, tenor: 22 }[clef || 'g'];
      if (base == null) throw new Error(`unknown clef "${clef}"`);
      const yOf = (step) => yb - ((step - base) * sp) / 2;
      const read = (n) => { const m = String(n).match(/^([a-g])(##|bb|#|b|n)?([0-8])$/); if (!m) throw new Error(`unknown note "${n}" (write c4, f#4, bb3)`); return { step: +m[3] * 7 + LET.indexOf(m[1]), acc: m[2] }; };
      let cx = x + 5;
      if (clef) cx += (clef === 'g' ? glyph('g', cx, yb - sp) : clef === 'f' ? glyph('f', cx, yb - 3 * sp) : glyph('c', cx, yb - (clef === 'c' ? 2 : 3) * sp)) + 5;
      if (it.key) {
        const m = String(it.key).match(/^([1-7])([#b])$/); if (!m) throw new Error('key must be like "2#" or "3b"');
        const off = { g: 0, f: -2, c: -1, tenor: 1 }[clef || 'g'];
        (m[2] === '#' ? [8, 5, 9, 6, 3, 7, 4] : [4, 7, 3, 6, 2, 5, 1]).slice(0, +m[1]).forEach((s) => { cx += glyph(m[2] === '#' ? 'sharp' : 'flat', cx, yOf(base + s + off)) + 1; }); cx += 5;
      }
      if (it.time) { const [a, b] = String(it.time).split('/'); const wide = (s) => [...s].reduce((q, d) => q + GLYPHS[`t${d}`][1] * z, 0), m = Math.max(wide(a), wide(b)); [[a, 3], [b, 1]].forEach(([s, l]) => { let q = cx + (m - wide(s)) / 2; [...s].forEach((d) => { q += glyph(`t${d}`, q, yb - l * sp); }); }); cx += m + 7; }
      const notes = it.notes || [], left = cx + 8, room = x + w - 8 - left, slots = notes.map((n) => (typeof n === 'string' ? 0.7 : n.w || 1)), total = slots.reduce((a, b) => a + b, 0) || 1;
      let acc = 0; const beams = {};
      notes.forEach((n, i) => {
        const nx = left + (room * (acc + slots[i] / 2)) / total; acc += slots[i];
        if (typeof n === 'string') { if (!/^(\||\|\||\|\]|)$/.test(n)) throw new Error(`unknown sign "${n}"`); if (n) { el('line', { x1: nx, x2: nx, y1: yb, y2: yb - 4 * sp, stroke: C, 'stroke-width': 1.3 }); if (n.length > 1) el('line', { x1: nx + 4, x2: nx + 4, y1: yb, y2: yb - 4 * sp, stroke: C, 'stroke-width': n === '||' ? 1.3 : 3.2 }); } return; }
        const c = n.c ? col(n.c) : C;
        if (n.r) { const gw = GLYPHS[`r${n.r}`]?.[1] * z; glyph(`r${n.r}`, nx - gw / 2, yb - (n.r === 1 ? 3 : 2) * sp, c); if (n.dot) el('circle', { cx: nx + gw / 2 + 4, cy: yb - 2.5 * sp, r: sp * 0.2, fill: c }); if (n.s) label(nx, yb + (n.sy || 0), n.s, { pos: 's', size: it.size || 12, gap: 8 }); return; }
        const d = n.d || 4, ps = (Array.isArray(n.p) ? n.p : [n.p]).map(read).sort((a, b) => a.step - b.step), hg = d === 1 ? 'n1' : d === 2 ? 'n2' : 'n4', hw = GLYPHS[hg][1] * z;
        const mid = base + 4, up = n.up ?? it.up ?? ps[0].step + ps.at(-1).step < 2 * mid;
        let flip = false;
        ps.forEach((q, j) => {
          const y = yOf(q.step); flip = j > 0 && q.step - ps[j - 1].step === 1 ? !flip : false;
          for (let s = base - 2; s >= q.step; s -= 2) el('line', { x1: nx - hw * 0.8, x2: nx + hw * 0.8, y1: yOf(s), y2: yOf(s), stroke: 'var(--faint)', 'stroke-width': 1.1 });
          for (let s = base + 10; s <= q.step; s += 2) el('line', { x1: nx - hw * 0.8, x2: nx + hw * 0.8, y1: yOf(s), y2: yOf(s), stroke: 'var(--faint)', 'stroke-width': 1.1 });
          glyph(hg, nx - hw / 2 + (flip ? hw * 0.92 : 0), y, c);
          if (q.acc) { let q2 = nx - hw / 2 - 2; (q.acc === 'n' ? ['nat'] : [...q.acc].map((k) => (k === '#' ? 'sharp' : 'flat'))).forEach((g) => { q2 -= GLYPHS[g][1] * z; glyph(g, q2, y, c); }); }
          if (n.dot) el('circle', { cx: nx + hw / 2 + 4 + (flip ? hw : 0), cy: y - (q.step % 2 === base % 2 ? sp / 2 : 0), r: sp * 0.2, fill: c });
        });
        if (d >= 2) {
          const px = nx + (up ? hw / 2 - 0.6 : -hw / 2 + 0.6), y1 = yOf(up ? ps[0].step : ps.at(-1).step), tip = yOf(up ? ps.at(-1).step : ps[0].step) + (up ? -1 : 1) * 3.5 * sp;
          if (n.beam != null) (beams[n.beam] ||= []).push({ px, y1, tip, up, d, c });
          else { el('line', { x1: px, x2: px, y1, y2: tip, stroke: c, 'stroke-width': 1.3 }); if (d >= 8) glyph(`${up ? 'u' : 'd'}${d}`, px - 0.6, tip, c); }
        }
        const low = Math.max(yb, yOf(ps[0].step) + sp / 2, d >= 2 && !up ? yOf(ps[0].step) + 3.5 * sp : 0);
        if (n.s != null) label(nx, it.sy != null ? yb + it.sy : low, n.s, { pos: 's', size: it.size || 12, gap: 6 });
      });
      Object.values(beams).forEach((g) => {
        const up = g[0].up; if (g.some((n) => n.up !== up)) throw new Error('notes under one beam need the same stem direction, set up: true or false');
        const y = up ? Math.min(...g.map((n) => n.tip)) : Math.max(...g.map((n) => n.tip)), th = sp * 0.5, dir = up ? 1 : -1;
        g.forEach((n) => el('line', { x1: n.px, x2: n.px, y1: n.y1, y2: y, stroke: n.c, 'stroke-width': 1.3 }));
        const bar = (a, b, k) => path([[a, y + dir * k * sp * 0.75], [b, y + dir * k * sp * 0.75], [b, y + dir * (k * sp * 0.75 + th)], [a, y + dir * (k * sp * 0.75 + th)]], { fill: C }, true);
        bar(g[0].px, g.at(-1).px, 0);
        g.forEach((n, i) => { if (n.d >= 16) { const nb = g[i + 1]?.d >= 16 ? g[i + 1].px : g[i - 1]?.d >= 16 ? null : n.px + (i ? -1 : 1) * sp; if (nb != null) bar(n.px, nb, 1); } });
      });
    },
    field(it) { // direction field of y' = f(x, y)
      const f = fnOf(it.f, ['x', 'y']), nx = it.nx || 12, ny = it.ny || 9; let d = '';
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = x0 + ((i + 0.5) * (x1 - x0)) / nx, y = y0 + ((j + 0.5) * (y1 - y0)) / ny, m = f(x, y); if (!Number.isFinite(m)) continue; const a = Math.atan2(-m * sy, sx); d += `M${(X(x) - 6 * Math.cos(a)).toFixed(1)} ${(Y(y) - 6 * Math.sin(a)).toFixed(1)}L${(X(x) + 6 * Math.cos(a)).toFixed(1)} ${(Y(y) + 6 * Math.sin(a)).toFixed(1)}`; }
      el('path', { d, ...stroke({ c: it.c || 'm' }, 1.3) });
    },
  };
  (fig.items || []).forEach((it, i) => {
    if (!KINDS[it.k]) throw new Error(`item ${i}: unknown kind "${it.k}"`);
    if (it.c && !COLORS[it.c]) throw new Error(`item ${i}: unknown colour "${it.c}"`);
    try { KINDS[it.k](it); } catch (e) { throw new Error(`item ${i} (${it.k}): ${e.message}`); }
  });

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('aria-hidden', 'true');
  return h('div', { class: 'drawing', role: 'img', 'aria-label': plain(fig.alt || fig.cap || 'Illustration').replace(/\$/g, ''), style: { aspectRatio: `${W} / ${H}` } }, svg,
    labels.map((l) => h('span', { class: `dl ${l.c === 'm' ? 'dim' : ''}`, 'aria-hidden': 'true', style: { left: `${(l.x / W) * 100}%`, top: `${(l.y / H) * 100}%`, fontSize: `calc(var(--u) * ${l.size || 13})`, transform: `translate(${l.dx > 0 ? 0 : l.dx < 0 ? -100 : -50}%, ${l.dy > 0 ? 0 : l.dy < 0 ? -100 : -50}%)` } }, Array.isArray(l.s) ? l.s.flatMap((s, i) => [i ? h('br') : null, rich(s)]) : rich(l.s))));
}

/** The drawings that explain formula number k of a block (shown right under that formula). */
export const formulaDrawings = (figs, k) => (figs || []).filter((d) => d.scene === 'formula' && d.formula === k).map(drawingEl);

/** The figure with its caption, or nothing if it can't be drawn. */
export function drawingEl(fig) {
  try {
    return h('figure', { class: 'figure drawn' }, draw(fig), fig.cap ? h('figcaption', null, rich(fig.cap)) : null);
  } catch (e) { console.warn('Illustration:', e.message); return null; }
}
