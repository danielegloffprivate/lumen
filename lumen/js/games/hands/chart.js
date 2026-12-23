// Read the chart: climate chart (temperature line, rain columns, 10 °C = 20 mm), population pyramid, bars or line.
// Tapping reads the values; a question is answered by marking months, bars … or by picking a sentence.
import { exercise, h, rich, feedback, vibrate, options, markOption, C } from './kit.js';
import { calm } from '../../core/motion.js';

const WORDS = {
  de: { temp: 'Temperatur', rain: 'Niederschlag', m: 'Männer', f: 'Frauen', months: 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember' },
  en: { temp: 'Temperature', rain: 'Rainfall', m: 'Men', f: 'Women', months: 'January February March April May June July August September October November December' },
  fr: { temp: 'Température', rain: 'Précipitations', m: 'Hommes', f: 'Femmes', months: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre' },
};
const NOUN = { climate: ['month', 'months'], pyramid: ['age group', 'age groups'], bars: ['bar', 'bars'], line: ['point', 'points'] };
const lang = (o) => ({ englisch: 'en', franzoesisch: 'fr' })[o] || 'de';
const names = (t, L) => (t.kind === 'climate' ? WORDS[L].months.split(' ') : t.kind === 'pyramid' ? t.ages : t.x).map(String);
/** 1234.5 → "1234,5", 1250000 → "1 250 000" */
function fmt(v, L) {
  const [a, b] = String(+(+v).toFixed(4)).split('.');
  return (a.replace('-', '').length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, '\u202f') : a).replace('-', '−') + (b ? (L === 'en' ? '.' : ',') + b : '');
}
const withUnit = (v, u, L) => fmt(v, L) + (u ? `\u00a0${u}` : '');
const stepFor = (span, n) => { const x = span / n, p = 10 ** Math.floor(Math.log10(x)); return [1, 2, 2.5, 5, 10].find((k) => k * p >= x * (1 - 1e-9)) * p; };

/* ---------------- drawing: every draw…() gets the real width in px and returns { H, zones: [[x, y, w, h], …] } ---------------- */
const NS = 'http://www.w3.org/2000/svg', FONT = 11.5, wide = (s, size = FONT) => String(s).length * size * 0.57;
const pen = (svg) => ({
  add(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) { if (/var\(/.test(v)) e.style.setProperty(k, v); else e.setAttribute(k, typeof v === 'number' ? +v.toFixed(2) : v); }
    if (text != null) e.textContent = text;
    svg.append(e); return e;
  },
  text(x, y, s, { c = 'var(--muted)', a = 'middle', size = FONT, bold } = {}) { return this.add('text', { x, y, fill: c, 'text-anchor': a, 'font-size': size, 'font-weight': bold ? 700 : null, stroke: 'none' }, s); },
  rule(d, c = 'var(--line)', w = 1, dash) { return this.add('path', { d, stroke: c, 'stroke-width': w, fill: 'none', 'stroke-dasharray': dash }); },
  bar(x, y, w, ht, c, dir = 'Y', o = 1) { const e = this.add('rect', { x, y, width: Math.max(0, w), height: Math.max(0, ht), fill: c, 'fill-opacity': o }); e.dataset.grow = dir; return e; },
  curve(pts) {
    const d = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}`;
    this.add('path', { d, stroke: 'var(--card)', 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round' });
    this.add('path', { d, stroke: C.c, 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    pts.forEach(([x, y]) => this.add('circle', { cx: x, cy: y, r: 4, fill: C.c, stroke: 'var(--card)', 'stroke-width': 1.5 }));
  },
  /** the mark of a chosen / right / wrong month or bar: a shape of its own, not only a colour */
  sign(x, y, k, no) {
    if (k === 'ok' && no) this.text(x, y + 5, no, { c: C.g, size: 13, bold: true });
    else if (k === 'pick') this.add('path', { d: `M${x} ${y - 5}l5.500 9h-11z`, fill: C.a });
    else if (k) this.add('path', { d: k === 'ok' ? `M${x - 5} ${y}l3.500 4l6.500 -8` : `M${x - 4} ${y - 4}l8 8m0 -8l-8 8`, stroke: k === 'ok' ? C.g : 'var(--bad)', 'stroke-width': 2.6, fill: 'none', 'stroke-linecap': 'round' });
  },
  zone([x, y, w, ht], k, cur) { if (k || cur) this.add('rect', { x, y, width: w, height: ht, fill: k === 'pick' ? C.a : k === 'ok' ? C.g : k === 'no' ? 'var(--bad)' : C.t, 'fill-opacity': k ? 0.17 : 0.09 }); },
});

function climate(p, t, W, L, s) {
  const packed = Math.max(...t.rain) > 160, U = (mm) => (packed && mm > 100 ? 50 + (mm - 100) / 20 : mm / 2); // mm → °C scale; above 100 mm ten times tighter
  const round = packed ? 5 : 10, top = Math.max(20, Math.ceil(Math.max(...t.temp, ...t.rain.map(U)) / round) * round), low = Math.min(0, Math.floor(Math.min(...t.temp) / 10) * 10);
  const l = 28, r = 30, y0 = 30, P = 236, w = (W - l - r) / 12, Y = (v) => y0 + ((top - v) * P) / (top - low), H = y0 + P + 38, mid = (i) => l + w * (i + 0.5);
  const zones = t.temp.map((_, i) => [l + w * i, y0, w, P + 38]);
  zones.forEach((z, i) => p.zone(z, s.marks.get(i), s.cur === i));
  const px = (v) => (v * P) / (top - low), st = [10, 20, 50].find((k) => px(k) >= 15) || 50;
  for (let v = Math.ceil(low / st) * st; v <= Math.min(top, packed ? 50 : top); v += st) {
    p.rule(`M${l} ${Y(v)}H${W - r}`, v ? 'var(--line)' : 'var(--faint)', v ? 1 : 1.5);
    if (v <= 50) p.text(l - 5, Y(v) + 4, fmt(v, L), { a: 'end' });
    if (v >= 0) p.text(W - r + 5, Y(v) + 4, fmt(v * 2, L), { a: 'start' });
  }
  if (packed) {
    const k = [100, 200, 500, 1000].find((x) => px(x / 20) >= 15) || 2000;
    p.rule(`M${l} ${Y(50)}H${W - r}`, 'var(--muted)', 1.5, '4 4'); if (50 % st) p.text(W - r + 5, Y(50) + 4, '100', { a: 'start' });
    for (let mm = 100 + k; U(mm) <= top; mm += k) { p.rule(`M${l} ${Y(U(mm))}H${W - r}`); p.text(W - r + 5, Y(U(mm)) + 4, fmt(mm, L), { a: 'start' }); }
  }
  p.text(0, 12, `°C ${WORDS[L].temp}`, { a: 'start', c: 'var(--text)' }); p.rule(`M0 19H26`, C.c, 3);
  p.text(W, 12, `${WORDS[L].rain} mm`, { a: 'end', c: 'var(--text)' }); p.add('rect', { x: W - 26, y: 16, width: 26, height: 6, fill: C.b });
  t.rain.forEach((mm, i) => { const y = Y(U(mm)); p.bar(l + w * i + w * 0.16, y, w * 0.68, Y(0) - y, C.b); });
  p.curve(t.temp.map((v, i) => [mid(i), Y(v)]));
  [...'JFMAMJJASOND'].forEach((c, i) => { const k = s.marks.get(i); p.text(mid(i), y0 + P + 17, c, { c: k || s.cur === i ? 'var(--text)' : undefined, bold: !!k, size: 13 }); p.sign(mid(i), y0 + P + 28, k, s.no?.get(i)); });
  return { H, zones, note: packed ? 'Above the dashed line (100 mm) the rain scale is squeezed: each step stands for ten times as much.' : '' };
}

function pyramid(p, t, W, L, s) {
  const n = t.ages.length, rowH = n <= 9 ? 44 : Math.max(24, Math.floor(420 / n)), max = Math.max(...t.m, ...t.f), st = stepFor(max, 2), top = Math.ceil(max / st - 1e-9) * st;
  const mw = Math.max(...t.ages.map((a) => wide(a, 12))) + 12, sg = 16, B = (W - mw - sg * 2) / 2, xl = sg + B, xr = xl + mw, y0 = 26, H = y0 + rowH * n + 22, k = (B - 2) / top;
  const up = parseFloat(t.ages[0]) <= parseFloat(t.ages[n - 1]) || Number.isNaN(parseFloat(t.ages[0])), row = (i) => y0 + rowH * (up ? n - 1 - i : i); // the youngest at the bottom
  const zones = t.ages.map((_, i) => [0, row(i), W, rowH]);
  zones.forEach((z, i) => p.zone(z, s.marks.get(i), s.cur === i));
  for (let v = 0; v <= top + 1e-9; v += st) for (const d of [-1, 1]) {
    const x = d < 0 ? xl - v * k : xr + v * k;
    p.rule(`M${x} ${y0}V${H - 20}`, v ? 'var(--line)' : 'var(--faint)'); p.text(x, H - 6, v || d > 0 || mw > 34 ? fmt(v, L) : '');
  }
  p.add('rect', { x: sg, y: 5, width: 10, height: 10, fill: C.b }); p.text(sg + 15, 14, WORDS[L].m, { a: 'start', c: 'var(--text)', size: 13 });
  p.add('rect', { x: W - sg - 10, y: 5, width: 10, height: 10, fill: C.c }); p.text(W - sg - 15, 14, WORDS[L].f, { a: 'end', c: 'var(--text)', size: 13 });
  const g = Math.max(1.5, rowH * 0.09);
  t.ages.forEach((a, i) => {
    const y = row(i), m = s.marks.get(i);
    p.bar(xl - t.m[i] * k, y + g, t.m[i] * k, rowH - 2 * g, C.b, 'L'); p.bar(xr, y + g, t.f[i] * k, rowH - 2 * g, C.c, 'X');
    p.text((xl + xr) / 2, y + rowH / 2 + 4, a, { c: 'var(--text)', size: 12, bold: !!m }); p.sign(W - 9, y + rowH / 2, m, s.no?.get(i));
  });
  return { H, zones, note: t.unit ? `Scale in ${t.unit}` : '' };
}

/** nice axis for values: [low, high, step] */
function axis(y, zero) {
  let lo = Math.min(...y), hi = Math.max(...y);
  if (zero || lo < 0 || lo === hi || lo < hi * 0.5) lo = Math.min(0, lo);
  hi = Math.max(hi, lo < 0 || zero ? 0 : hi); if (hi === lo) hi = lo + 1;
  const st = stepFor(hi - lo, 4); return [Math.floor(lo / st + 1e-9) * st, Math.ceil(hi / st - 1e-9) * st, st];
}

function rows(p, t, W, L, s) { // long names: bars lie down, the name above each
  const [lo, hi, st] = axis(t.y, true), sg = 18, val = s.over ? Math.max(...t.y.map((v) => wide(fmt(v, L), 12))) + 8 : 6, x0 = lo < 0 ? 8 : 2, k = (W - x0 - sg - Math.max(val, 14)) / (hi - lo), X = (v) => x0 + (v - lo) * k, rowH = 48, H = rowH * t.x.length + 22;
  const zones = t.x.map((_, i) => [0, rowH * i, W, rowH]);
  zones.forEach((z, i) => p.zone(z, s.marks.get(i), s.cur === i));
  const sk = Math.ceil((Math.max(wide(fmt(hi, L)), wide(fmt(lo + st, L))) + 8) / (st * k));
  for (let j = 0, v = lo; v <= hi + st * 1e-6; v = lo + ++j * st) { p.rule(`M${X(v)} 0V${H - 20}`, Math.abs(v) < st * 1e-6 ? 'var(--faint)' : 'var(--line)', Math.abs(v) < st * 1e-6 ? 1.5 : 1); if (j % sk === 0) p.text(X(v), H - 6, fmt(v, L), { a: X(v) < 12 ? 'start' : 'middle' }); }
  t.x.forEach((name, i) => {
    const y = rowH * i, a = X(Math.min(0, t.y[i])), b = X(Math.max(0, t.y[i])), m = s.marks.get(i), room = Math.floor((W - 24) / (13 * 0.55)), nm = String(name);
    p.text(4, y + 17, nm.length > room ? `${nm.slice(0, room - 1)}…` : nm, { a: 'start', c: 'var(--text)', size: 13, bold: !!m }).setAttribute('style', `fill: var(--text); ${m ? '' : 'stroke: var(--card); stroke-width: 4px; paint-order: stroke'}`);
    p.bar(a, y + 23, Math.max(b - a, 1), 17, C.b, t.y[i] < 0 ? 'L' : 'X'); if (s.over) p.text(b + 5, y + 36, fmt(t.y[i], L), { a: 'start', c: 'var(--text)', size: 12 });
    p.sign(W - 9, y + 31, m, s.no?.get(i));
  });
  return { H, zones, note: t.unit ? `Scale in ${t.unit}` : '' };
}

function columns(p, t, W, L, s) { // upright bars, or a line
  const line = t.kind === 'line', n = t.x.length, [lo, hi, st] = axis(t.y, !line), ticks = []; for (let j = 0, v = lo; v <= hi + st * 1e-6; v = lo + ++j * st) ticks.push(+v.toPrecision(10));
  const l = Math.max(...ticks.map((v) => wide(fmt(v, L)))) + 8, r = 6, y0 = t.unit ? 28 : 14, P = 226, H = y0 + P + 38, Y = (v) => y0 + ((hi - v) * P) / (hi - lo), w = (W - l - r) / n;
  const nums = t.x.map((x) => (/^\s*-?\d+(\.\d+)?\s*$/.test(x) ? +x : NaN)), real = line && n > 1 && nums.every((v, i) => Number.isFinite(v) && (!i || v > nums[i - 1])); // years keep their true distance
  const in0 = l + 14, in1 = W - r - 14, mid = t.x.map((_, i) => (real ? in0 + ((nums[i] - nums[0]) * (in1 - in0)) / (nums[n - 1] - nums[0]) : l + w * (i + 0.5)));
  const zones = mid.map((x, i) => { const a = i ? (mid[i - 1] + x) / 2 : l, b = i < n - 1 ? (x + mid[i + 1]) / 2 : W - r; return [a, y0, b - a, P + 38]; });
  zones.forEach((z, i) => p.zone(z, s.marks.get(i), s.cur === i));
  if (t.unit) p.text(0, 12, t.unit, { a: 'start', c: 'var(--text)' });
  ticks.forEach((v) => { p.rule(`M${l} ${Y(v)}H${W - r}`, v ? 'var(--line)' : 'var(--faint)', v ? 1 : 1.5); p.text(l - 6, Y(v) + 4, fmt(v, L), { a: 'end' }); });
  if (line) p.curve(t.y.map((v, i) => [mid[i], Y(v)]));
  else t.y.forEach((v, i) => { const b = Math.min(w * 0.7, 46), a = Y(Math.max(0, v)); p.bar(mid[i] - b / 2, a, b, Y(Math.min(0, v)) - a, C.b, v < 0 ? 'D' : 'Y'); if (s.over && wide(fmt(v, L)) < w) p.text(mid[i], v < 0 ? Y(v) + 13 : a - 5, fmt(v, L), { c: 'var(--text)' }); });
  // names under the axis: marked ones first, then first and last, then what still fits
  const taken = [], order = [...t.x.keys()].sort((a, b) => rank(a) - rank(b) || a - b);
  function rank(i) { return s.marks.has(i) || s.cur === i ? 0 : i === 0 || i === n - 1 ? 1 : 2; }
  for (const i of order) {
    const half = wide(t.x[i], 12) / 2, x = Math.min(W - half, Math.max(half, mid[i])), k = s.marks.get(i);
    if (!taken.some(([a, b]) => x - half < b + 5 && x + half > a - 5)) { taken.push([x - half, x + half]); p.text(x, y0 + P + 17, t.x[i], { size: 12, c: k || s.cur === i ? 'var(--text)' : undefined, bold: !!k }); }
    p.sign(mid[i], y0 + P + 28, k, s.no?.get(i));
  }
  return { H, zones, note: line && lo > 0 ? `The axis starts at ${withUnit(lo, t.unit, L)}, not at 0.` : '' };
}
const lying = (t, W) => t.kind === 'bars' && Math.max(...t.x.map((x) => wide(x, 12))) > (W - 40) / t.x.length - 3;

/** The chart with its tap areas and the line where values are read. onTap(index). set({ marks, cur, over, step }) redraws.
 *  step: arrows beside the values walk to the neighbour, where months or bars are too narrow to hit safely. */
function chartEl(t, L, onTap) {
  const list = names(t, L), svg = document.createElementNS(NS, 'svg'), note = h('div', { class: 'small muted', style: { marginTop: '.4rem' } });
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', t.title); Object.assign(svg.style, { display: 'block', width: '100%' });
  const values = (i) => (t.kind === 'climate' ? [[C.c, withUnit(t.temp[i], '°C', L)], [C.b, withUnit(t.rain[i], 'mm', L)]] : t.kind === 'pyramid' ? [[C.b, `${WORDS[L].m} ${withUnit(t.m[i], t.unit, L)}`], [C.c, `${WORDS[L].f} ${withUnit(t.f[i], t.unit, L)}`]] : [[t.kind === 'line' ? C.c : C.b, withUnit(t.y[i], t.unit, L)]]);
  const taps = list.map((name, i) => h('button', { type: 'button', 'data-i': i, 'aria-label': `${name}: ${values(i).map((v) => v[1]).join(', ')}`, style: { position: 'absolute', padding: 0, border: 0, background: 'none', boxShadow: 'none', cursor: 'pointer', touchAction: 'manipulation' }, onclick: () => { vibrate(8); onTap(i); } }));
  const box = h('div', { style: { position: 'relative' } }, svg, taps), read = h('div', { style: { minHeight: '3.2rem', display: 'grid', flex: 1, minWidth: 0, placeItems: 'center', textAlign: 'center', margin: '.2rem 0 .5rem', lineHeight: 1.35 }, 'aria-live': 'polite' });
  const arrow = (d, label, sign) => h('button', { class: 'btn ghost', 'aria-label': label, style: { width: '44px', minHeight: '44px', padding: 0, flex: 'none', fontSize: '1.3rem' }, onclick: () => onTap(s.cur < 0 ? (d * dir > 0 ? 0 : list.length - 1) : (s.cur + d * dir + list.length) % list.length) }, sign);
  const back = arrow(-1, 'previous one', '‹'), on = arrow(1, 'next one', '›');
  const el = h('div', { class: 'card', style: { padding: '.8rem .7rem' } }, h('b', { style: { display: 'block', textAlign: 'center', hyphens: 'auto', textWrap: 'balance', marginBottom: '.4rem' } }, rich(t.title)), h('div', { class: 'row', style: { gap: '.3rem' } }, back, read, on), box, note);
  let s = { marks: new Map(), cur: -1, over: false, step: false }, width = 0, dir = 1;
  const valueEl = (i) => h('div', null, h('div', { class: 'small' }, list[i]), h('div', { class: 'row num', style: { justifyContent: 'center', flexWrap: 'wrap', gap: '0 .9rem', fontWeight: 700, fontSize: t.kind === 'pyramid' ? '.9rem' : null } }, values(i).map(([c, v]) => h('span', null, h('i', { style: { display: 'inline-block', width: '10px', height: '10px', background: c, marginRight: '.4rem' } }), v))));
  /** keeps room for the longest values, so that the chart never jumps away under the finger */
  const reserve = () => { read.style.minHeight = 0; read.style.minHeight = `${Math.max(44, ...list.map((_, i) => { read.replaceChildren(valueEl(i)); return read.offsetHeight; }))}px`; };
  function draw(first) {
    const w0 = width; width = box.clientWidth || 300; svg.replaceChildren();
    const f = t.kind === 'climate' ? climate : t.kind === 'pyramid' ? pyramid : lying(t, width) ? rows : columns, r = f(pen(svg), t, width, L, s);
    svg.setAttribute('viewBox', `0 0 ${width} ${r.H}`); svg.style.height = `${r.H}px`; note.textContent = r.note || ''; note.hidden = !r.note;
    taps.forEach((b, i) => { const [x, y, w, ht] = r.zones[i]; Object.assign(b.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${ht}px`, cursor: s.over ? 'default' : 'pointer' }); b.setAttribute('aria-pressed', String(s.marks.has(i))); b.disabled = s.over; });
    const small = r.zones.some((z) => (z[2] === width ? z[3] : z[2]) < 32), walk = small ? (s.step && !s.over ? 'visible' : 'hidden') : null;
    dir = t.kind === 'pyramid' && r.zones[0][1] > r.zones[1]?.[1] ? -1 : 1; // the arrow › always goes on downwards or to the right
    for (const b of [back, on]) { b.style.display = small && !s.over ? '' : 'none'; b.style.visibility = walk; }
    if (!s.over && w0 !== width) reserve();
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    read.replaceChildren(s.over && t.kind === 'climate' ? h('div', null, h('div', { class: 'small muted' }, 'Whole year'), h('b', { class: 'num' }, `Ø ${withUnit(+(sum(t.temp) / 12).toFixed(1), '°C', L)}, ${withUnit(sum(t.rain), 'mm', L)}`))
      : s.over ? '' : s.cur < 0 ? h('div', { class: 'small muted' }, `Tap ${t.kind === 'pyramid' ? 'an' : 'a'} ${NOUN[t.kind][0]} to read ${t.kind === 'climate' || t.kind === 'pyramid' ? 'its values' : 'its value'}.`)
        : valueEl(s.cur));
    read.style.display = s.over && t.kind !== 'climate' ? 'none' : 'grid';
    if (first && !calm()) svg.querySelectorAll('[data-grow]').forEach((b) => { const d = b.dataset.grow, y = d === 'Y' || d === 'D'; Object.assign(b.style, { transformBox: 'fill-box', transformOrigin: { Y: 'bottom', D: 'top', L: 'right', X: 'left' }[d] }); b.animate([{ transform: `scale${y ? 'Y' : 'X'}(0)` }, { transform: 'none' }], { duration: 250, easing: 'ease-out' }); });
  }
  const watch = new ResizeObserver(() => { if (box.clientWidth && Math.abs(box.clientWidth - width) > 1) draw(); }); watch.observe(box);
  return { el, list, start: () => draw(true), set(x) { s = { ...s, ...x }; draw(); } };
}

export default exercise({
  id: 'chart', name: 'Read the chart', icon: 'knowledge', blurb: 'Read values by tapping and find the answer in the diagram',

  play(stage, t, ctx) {
    const L = lang(ctx.option), [one, many] = NOUN[t.kind], top = h('div'), below = h('div', { class: 'stack' });
    let k = 0, picked = new Set(), cur = -1, open = true, missed = new Set();
    const chart = chartEl(t, L, (i) => {
      const a = t.asks[k]; cur = i;
      if (open && a.tap) { ctx.say(); missed.delete(i); if (a.tap.length === 1) { picked = new Set([i]); missed.clear(); } else if (!picked.delete(i)) picked.add(i); }
      show();
    });
    const show = (extra) => chart.set({ cur, step: !(open && t.asks[k].tap?.length > 1), marks: new Map([...[...missed].map((i) => [i, 'no']), ...[...picked].map((i) => [i, open ? 'pick' : 'ok'])]), ...extra });
    const answer = (a) => (a.tap ? [...a.tap].sort((x, y) => x - y).map((i) => chart.list[i]).join(', ') : a.o[0]);

    function ask() {
      const a = t.asks[k]; picked = new Set(); missed = new Set(); cur = -1; open = true;
      top.replaceChildren(h('div', { class: 'ex-do' }, h('div', { class: 'small muted' }, `Question ${k + 1} of ${t.asks.length}`), rich(a.q), a.tap ? h('div', { class: 'small', style: { marginTop: '.2rem' } }, h('b', null, `Mark ${a.tap.length > 1 ? `${a.tap.length} ${many}` : `one ${one}`} in the chart.`)) : null));
      const way = h('button', { class: 'btn ghost', onclick: () => { ctx.slip(); solved(); } }, 'Show me');
      if (a.tap) return below.replaceChildren(h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', onclick: check }, 'Check'), way));
      const list = options(a.o, 0, (ok, i, b) => { markOption(list, b, ok); if (ok) return solved(); ctx.slip(`Not this one. Compare the ${many} again: a tap shows the exact values.`); });
      way.classList.add('block'); below.replaceChildren(list, way);
    }
    function check() {
      const a = t.asks[k], n = a.tap.length;
      if (picked.size !== n) return ctx.say(null, picked.size ? `Mark exactly ${n} ${many}. You have ${picked.size}.` : `Tap ${n > 1 ? `${n} ${many}` : `the ${one}`} in the chart first.`);
      const right = [...picked].filter((i) => a.tap.includes(i));
      if (right.length === n) return solved();
      missed = new Set([...picked].filter((i) => !a.tap.includes(i))); picked = new Set(right); show();
      ctx.slip(n > 1 ? `${right.length ? `${right.length} of ${n} ${right.length > 1 ? 'are' : 'is'} right and stay${right.length > 1 ? '' : 's'} marked.` : 'None of these yet.'} Read the values once more and mark the rest.` : `Not ${chart.list[[...missed][0]]}. Tap other ${many} and compare the values.`);
    }
    function solved() {
      const a = t.asks[k]; open = false; missed = new Set(); if (a.tap) picked = new Set(a.tap);
      ctx.say(); vibrate(12);
      if (k === t.asks.length - 1) return end();
      show();
      const next = h('button', { class: 'btn primary block', onclick: () => { k++; ask(); show(); top.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' }); } }, 'Next question');
      below.replaceChildren(...[a.tap ? null : h('button', { class: 'option right', disabled: true }, rich(a.o[0])), feedback(true, '', a.why), next].filter(Boolean));
      next.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    }
    function end() {
      const no = new Map(), several = t.asks.filter((a) => a.tap).length > 1; // two marked questions: the chart shows which mark belongs to which
      if (several) t.asks.forEach((a, i) => a.tap?.forEach((x) => no.set(x, no.has(x) ? `${no.get(x)}+${i + 1}` : `${i + 1}`)));
      picked = new Set(t.asks.flatMap((a) => a.tap || [])); cur = -1; show({ over: true, no }); top.remove();
      below.replaceChildren(h('div', { class: 'card' }, h('div', { class: 'small muted' }, 'What the chart told you'), t.asks.map((a, i) => h('div', { style: { marginTop: '.7rem', lineHeight: 1.45 } }, h('div', { class: 'small muted' }, several ? `${i + 1}. ` : '', rich(a.q)), h('b', null, rich(answer(a))), h('div', { class: 'small' }, rich(a.why))))));
      ctx.done(true, t.end);
    }
    stage.append(top, chart.el, below); ask(); show(); chart.start();
  },

  verify(t) {
    const bad = [], say = (s) => bad.push(s), n = t.kind && NOUN[t.kind] ? names(t, 'de').length : 0, full = (a) => Array.isArray(a) && a.length === n && a.every(Number.isFinite);
    if (/undefined|NaN|\[object|ß/.test(JSON.stringify(t))) say('odd text');
    if (!n) return [...bad, `unknown kind ${t.kind} or no names`];
    if (!t.title || !t.end) say('no title or end');
    if (t.kind === 'climate') { if (!full(t.temp) || !full(t.rain)) say('needs 12 values'); else { if (t.rain.some((v) => v < 0)) say('negative rain'); if (t.temp.some((v) => v < -60 || v > 50)) say('impossible temperature'); } } else if (t.kind === 'pyramid') { if (!full(t.m) || !full(t.f) || [...t.m, ...t.f].some((v) => v < 0)) say('pyramid values'); } else if (!full(t.y)) say('values do not match the names');
    if (new Set(names(t, 'de')).size !== n) say('the same name twice');
    if (!t.asks?.length) say('no questions');
    (t.asks || []).forEach((a, i) => {
      if (!a.q || !a.why) say(`question ${i + 1}: text`);
      if (a.tap ? !a.tap.length || new Set(a.tap).size !== a.tap.length || a.tap.length >= n || a.tap.some((x) => !Number.isInteger(x) || x < 0 || x >= n) : !(a.o?.length > 1) || new Set(a.o).size !== a.o.length) say(`question ${i + 1}: answers`);
    });
    return bad;
  },
});
