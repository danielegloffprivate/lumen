// Vector route: walk to the goal with the given vectors, call the coefficients first and watch, or tap the point / arrow on the grid.
import { exercise, h, rich, tex, R, num, plane, gcd } from './kit.js';
import { readExpr, evaluate } from '../../math/expr.js';

/* Tasks (plain JSON), all with goal, known: [LaTeX], d: raw data for verify, type, end, ask?: { q, f: [{ l, v, tol? }], hint }
   walk     { start, target, vecs: [{ n, v, c }], box, eq: 'lc'|'line'|'pt', k: one shortest answer, reach, no?: button, plane?: { n, c }, line?: [p, u] }
   predict  the same, but the coefficients (par) are typed first
   tap      { box, from, arrow, ok, sol, near?: [{ p, say }], draw, after?, num?, unit? }                                            */

/* ---------------- vectors ---------------- */
const add = (a, b) => a.map((x, i) => x + b[i]), sub = (a, b) => a.map((x, i) => x - b[i]), mul = (k, a) => a.map((x) => k * x || 0);
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), cross = (a, b) => a[0] * b[1] - a[1] * b[0], len = (a) => Math.hypot(...a);
const eq = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9), zero = (a) => a.every((x) => !x);
const comb = (s, vecs, k) => vecs.reduce((p, v, i) => add(p, mul(k[i], v.v)), s);
const T = (v) => num(v, 2).replace(',', '{,}').replace('−', '-'); // number in LaTeX
const V = (v) => `\\begin{pmatrix}${v.map(T).join('\\\\')}\\end{pmatrix}`, P = (n, p) => `{${n}(${p.map((x) => `{${T(x)}}`).join('\\,|\\,')})}`;
const D = (n, v) => `\\vec ${n}=${V(v)}`, G = (n, p, u, k) => `${n}:\\ \\vec x=${V(p)}+${k}${V(u)}`;
const flat = (p) => (p.length === 3 ? [p[1] - p[0], p[2] - p[0]] : p); // x1 runs diagonally through the corners of the squares
/** a box around the points; room to the left and right when it would get too tall */
function fit(pts, pad = 1) {
  const q = pts.map(flat), b = [0, 1].map((i) => [Math.floor(Math.min(...q.map((p) => p[i]))) - pad, Math.ceil(Math.max(...q.map((p) => p[i]))) + pad]);
  const w = () => b[0][1] - b[0][0], hi = () => b[1][1] - b[1][0];
  for (let i = 0; w() < Math.max(9, hi()); i++) b[0][i % 2] += i % 2 ? 1 : -1;
  for (let i = 1; hi() < 6; i++) b[1][i % 2] += i % 2 ? 1 : -1;
  return b;
}
const big = (b, w = 13) => b[0][1] - b[0][0] > w;
const inBox = (b, p) => flat(p).every((x, i) => x >= b[i][0] && x <= b[i][1]);
/** the part of the line p + t·u inside the box */
function seg(b, p, u) {
  let t0 = -1e9, t1 = 1e9;
  u.forEach((x, i) => { if (x) { const q = [(b[i][0] - p[i]) / x, (b[i][1] - p[i]) / x].sort((m, n) => m - n); t0 = Math.max(t0, q[0]); t1 = Math.min(t1, q[1]); } });
  return [add(p, mul(t0, u)), add(p, mul(t1, u))];
}
const retry = (f) => (...a) => { for (let i = 0; i < 5000; i++) { const t = f(...a); if (t) return t; } throw new Error('no task found'); };
const named = (name, f) => Object.defineProperty(retry(f), 'name', { value: name });
const vec = (m = 3) => { let v; do v = [R.int(-m, m), R.int(-m, m)]; while (Math.abs(v[0]) + Math.abs(v[1]) < 2); return v; };
const pt = (m = 4) => [R.int(-m, m), R.int(-m, m)];
const sgn = () => R.pick([-1, 1]);
const askLen = (v, l, unit = '', scale = 1, q = 'Wie gross ist der Betrag?') => ({ q: `${q} Eine Wurzel oder zwei Nachkommastellen genügen.`, f: [{ l, v: len(v) * scale, u: unit, tol: 0.012 }], hint: `Pythagoras: Wurzel aus der Summe der Quadrate${scale === 1 ? '' : ', und jedes Kästchen zählt ' + num(scale) + (unit ? ' ' + unit : '')}.` });
const xy = (q, v, hint, n = ['x', 'y', 'z']) => ({ q, f: v.map((x, i) => ({ l: n[i], v: x })), hint });

/* ---------------- walking ---------------- */
const AB = (a, b) => [{ n: 'a', v: a, c: 'a' }, { n: 'b', v: b, c: 'b' }];
const lcData = (half) => {
  const a = vec(), b = vec(), k = half ? [R.int(-5, 5, 0) / 2, R.int(-5, 5, 0) / 2] : [R.int(-3, 3, 0), R.int(-3, 3, 0)];
  const z = add(mul(k[0], a), mul(k[1], b)), n = Math.abs(k[0]) + Math.abs(k[1]);
  if (!cross(a, b) || n < (half ? 1.5 : 3) || n > 5 || zero(z) || z.some((x) => x % 1) || (half && k.every((x) => x % 1 === 0)) || [a, b].some((v) => eq(v, z) || eq(mul(-1, v), z))) return null;
  const box = fit([[0, 0], z, mul(k[0], a), mul(k[1], b), a, b]);
  return big(box) ? null : { a, b, k, z, box };
};
const lc = (type, words) => named(type, () => {
  const x = lcData(); if (!x) return null;
  const { a, b, k, z, box } = x, [n1, n2, nz] = words.n, vecs = [{ n: n1, v: a, c: 'a' }, { n: n2, v: b, c: 'b' }];
  return { kind: 'walk', type: 'lc', goal: words.goal, known: [D(nz, z)], d: { a, b, z }, start: [0, 0], target: z, vecs, box, eq: 'lc', k, reach: true, ask: words.ask(k, nz, z), end: words.end(k, n1, n2, nz) };
});
const lcWalk = lc('lcWalk', { n: ['a', 'b', 'z'], goal: 'Erreiche das Ziel $\\vec z$ nur mit Schritten $\\vec a$ und $\\vec b$, vorwärts oder rückwärts.',
  ask: (k, z) => ({ q: `Jetzt zurück: Es gilt $-\\vec ${z} = r\\cdot\\vec a + s\\cdot\\vec b$. Wie gross sind $r$ und $s$?`, f: [{ l: 'r', v: -k[0] }, { l: 's', v: -k[1] }], hint: 'Der Gegenvektor braucht dieselben Schritte in die Gegenrichtung.' }),
  end: (k) => `$\\vec z = ${row(k[0], k[1], ['\\vec a', '\\vec b'])}$ ist eine Linearkombination. Die Reihenfolge der Schritte ist egal.` });
const lcDouble = lc('lcDouble', { n: ['a', 'b', 'z'], goal: 'Erreiche das Ziel $\\vec z$ nur mit Schritten $\\vec a$ und $\\vec b$, vorwärts oder rückwärts.',
  ask: (k) => ({ q: 'Wie gross sind $r$ und $s$ für den doppelt so langen Pfeil: $2\\vec z = r\\cdot\\vec a + s\\cdot\\vec b$?', f: [{ l: 'r', v: 2 * k[0] }, { l: 's', v: 2 * k[1] }], hint: 'Doppelter Weg: Jede Zahl von Schritten verdoppelt sich.' }),
  end: () => 'Wer einen Vektor mit einer Zahl multipliziert, multipliziert auch beide Linearfaktoren mit ihr.' });
const basis = lc('basis', { n: ['b_1', 'b_2', 'v'], goal: 'Die Basis besteht aus $\\vec b_1$ und $\\vec b_2$. Laufe damit bis zur Spitze von $\\vec v$.',
  ask: (k) => ({ q: 'Wie heissen die Koordinaten von $\\vec v$ bezüglich der Basis $(\\vec b_1, \\vec b_2)$?', f: [{ l: 'x', v: k[0] }, { l: 'y', v: k[1] }], hint: 'Die Koordinaten sind die Vorfaktoren der Basisvektoren, nicht die Spaltenzahlen von $\\vec v$.' }),
  end: () => 'Die Koordinaten bezüglich einer Basis sind genau die Vorfaktoren. Es gibt nur ein solches Paar.' });
const guess = (type, half, w) => named(type, () => {
  const x = lcData(half); if (!x) return null;
  const { a, b, k, z, box } = x, vecs = [{ n: w.n[0], v: a, c: 'a' }, { n: w.n[1], v: b, c: 'b' }];
  return { kind: 'predict', type: 'lc', goal: w.goal(a, b, z), known: w.known ? w.known(a, b, z) : [D(w.n[0], a), D(w.n[1], b), D(w.n[2], z)], d: { a, b, z }, start: [0, 0], target: z, vecs, box, eq: 'lc', k, reach: true, par: w.par || ['r', 's'], hint: `Zeile für Zeile: $${row(a[0], b[0], w.par)} = ${T(z[0])}$ und $${row(a[1], b[1], w.par)} = ${T(z[1])}$.`, end: w.end };
});
const row = (p, q, [r, s] = ['r', 's']) => { const one = (n, l) => (Math.abs(n) === 1 ? '' : Math.abs(n)) + l; return !p ? (q < 0 ? '-' : '') + one(q, s) : (p < 0 ? '-' : '') + one(p, r) + (q ? (q < 0 ? ' - ' : ' + ') + one(q, s) : ''); };
const lcGuess = guess('lcGuess', false, { n: ['a', 'b', 'z'], goal: () => 'Bestimme zuerst $r$ und $s$ mit $\\vec z = r\\cdot\\vec a + s\\cdot\\vec b$. Dann laufen die Pfeile los.', end: 'Aus einer Vektorgleichung werden zwei Gleichungen: eine für jede Zeile.' });
const basisGuess = guess('basisGuess', true, { n: ['b_1', 'b_2', 'v'], par: ['x', 'y'], goal: () => 'Welche Koordinaten $x$ und $y$ hat $\\vec v$ bezüglich der Basis $(\\vec b_1, \\vec b_2)$? Sage sie voraus. Auch halbe Zahlen sind möglich.', end: 'Setze $\\vec v = x\\cdot\\vec b_1 + y\\cdot\\vec b_2$ an und löse das Gleichungssystem. Koordinaten müssen nicht ganz sein.' });
const lgs = guess('lgs', false, { n: ['a', 'b', 'z'], par: ['x', 'y'], goal: () => 'Löse das Gleichungssystem. Die Pfeile gehören zu den Spalten: $x$ gelbe und $y$ blaue Schritte müssen ins Ziel führen.', known: (a, b, z) => [`\\begin{aligned}${row(a[0], b[0], ['x', 'y'])}&=${z[0]}\\\\${row(a[1], b[1], ['x', 'y'])}&=${z[1]}\\end{aligned}`], end: 'Ein Gleichungssystem mit zwei Unbekannten ist eine Vektorgleichung: Die Lösung sagt, wie oft du jeden Spaltenpfeil brauchst.' });

const collinear = named('collinear', () => {
  const a = R.pick([[2, 1], [1, 2], [-1, 2], [1, -2], [2, -1], [-2, 1], [3, 1], [1, 3], [1, 1], [1, -1]]), f = R.pick([-3, -2, 2, 3]), b = mul(f, a), reach = R.int(1, 5) < 3;
  const m = R.int(-5, 5, 0), off = reach ? [0, 0] : R.pick([[0, 1], [0, -1], [1, 0], [-1, 0]]), z = add(mul(m, a), off);
  let k = null; for (let s = -3; s <= 3; s++) { const r = m - f * s; if (!k || Math.abs(r) + Math.abs(s) < Math.abs(k[0]) + Math.abs(k[1])) k = [r, s]; }
  if (reach && Math.abs(k[0]) + Math.abs(k[1]) < 2) return null;
  if (!reach && m === 1 - 2 * (m < 0)) return null;
  const box = fit([[0, 0], z, a, b, mul(k[0], a), mul(-1, a)]); if (big(box)) return null;
  return { kind: 'walk', type: 'collinear', goal: 'Führt ein Weg aus $\\vec a$ und $\\vec b$ zum Ziel $\\vec z$? Laufe hin oder entscheide, dass es nicht geht.', known: [D('z', z)], d: { a, b, z }, start: [0, 0], target: z, vecs: AB(a, b), box, eq: 'lc', k, reach, no: 'Not reachable',
    noHint: 'Doch, es geht. $\\vec z$ ist ein Vielfaches von $\\vec a$: Vergleiche beide Zeilen.',
    ask: { q: '$\\vec a$ und $\\vec b$ sind kollinear. Für welche Zahl $k$ gilt $\\vec b = k\\cdot\\vec a$?', f: [{ l: 'k', v: f }], hint: 'Teile eine Komponente von $\\vec b$ durch die gleiche Komponente von $\\vec a$. Achte auf das Vorzeichen.' },
    end: reach ? 'Mit kollinearen Vektoren erreichst du nur Punkte auf einer Geraden. Dieses Ziel liegt darauf.' : 'Kollineare Vektoren führen nur auf einer Geraden hin und her. $\\vec z$ liegt daneben, also gibt es keine Linearkombination.' };
});

/* lines and planes */
const AX = [[3, 0, 0], [0, 3, 0], [0, 0, 3], [0, 0, 0]], legs3 = (q) => [[q[0], 0, 0], [q[0], q[1], 0]]; // the axes and the dashed way to a point
const lineTask = (dim, mode, half) => {
  const m = dim === 3 ? 2 : 3, p = Array.from({ length: dim }, () => R.int(-3, 3)), u = Array.from({ length: dim }, () => R.int(-m, m));
  if (u.filter(Boolean).length < 2 || u.reduce((g, x) => gcd(g, x), 0) !== 1 || len(flat(u)) < 1.3) return null;
  const reach = mode === 'predict' || R.int(0, 1) === 1, l = half ? R.pick([-3, -1, 1, 3, 5]) / 2 : R.int(-3, 4, 0, 1, -1);
  const v = half ? mul(2, u) : u, off = Array(dim).fill(0); if (!reach) off[R.int(0, dim - 1)] = sgn();
  const q = add(add(p, mul(l, v)), off), end = add(p, mul(l, v));
  if (zero(p) || eq(p, q)) return null;
  const box = fit([p, q, end, add(p, v), sub(p, v), ...(dim === 3 ? [...AX, ...legs3(q)] : [])]);
  return big(box, 14) ? null : { p, u: v, l, q, box, reach };
};
const linePoint = (dim, word) => named(`linePoint${dim}${word ? 'cross' : ''}`, () => {
  const x = lineTask(dim, 'walk'); if (!x) return null;
  const { p, u, l, q, box, reach } = x, j = u.findIndex(Boolean);
  return { kind: 'walk', type: 'line', goal: `Liegt der Punkt $${P('P', q)}$ auf der Geraden $g\\text{?}$ Starte beim Stützpunkt und laufe in Schritten von $\\vec u$, oder entscheide, dass er nicht darauf liegt.`, known: [G('g', p, u, '\\lambda')], d: { p, u, q }, names: ['A', 'P'],
    start: p, target: q, vecs: [{ n: 'u', v: u, c: 'a' }], box, eq: 'line', k: [l], reach, no: 'Not on the line', noHint: 'Doch, er liegt darauf. In jeder Zeile ergibt sich dasselbe $\\lambda$.',
    ask: reach ? { q: `Geh vom Stützpunkt aus ebenso weit in die andere Richtung. Wie heisst der Punkt mit $\\lambda = ${-l}$?`, f: sub(p, mul(l, u)).map((v, i) => ({ l: `x_${i + 1}`, v })), hint: `Rechne in jeder Zeile: Stützpunkt ${l > 0 ? 'minus' : 'plus'} ${Math.abs(l)}-mal Richtungsvektor.` }
      : { q: `Rechne nach: Welches $\\lambda$ verlangt die ${['erste', 'zweite', 'dritte'][j]} Zeile, $${T(p[j])} ${u[j] < 0 ? '-' : '+'} ${Math.abs(u[j]) === 1 ? '' : Math.abs(u[j])}\\lambda = ${q[j]}$?`, f: [{ l: '\\lambda', v: (q[j] - p[j]) / u[j], tol: 0.012 }], hint: 'Bringe die Zahl auf die andere Seite und teile durch die Komponente des Richtungsvektors. Brüche sind erlaubt.' },
    end: reach ? `Punktprobe bestanden: $\\lambda = ${l}$ passt in jeder Zeile.` : 'Punktprobe nicht bestanden: Die Zeilen verlangen verschiedene $\\lambda$. Also liegt $P$ nicht auf $g$.' };
});
const lineGuess = (dim) => named(`lineGuess${dim}`, () => {
  const x = lineTask(dim, 'predict', dim === 2 && R.int(0, 2) === 0); if (!x) return null;
  const { p, u, l, q, box } = x;
  return { kind: 'predict', type: 'line', goal: `Der Punkt $${P('P', q)}$ liegt auf $g$. Sage voraus, welches $\\lambda$ dorthin führt.`, known: [G('g', p, u, '\\lambda')], d: { p, u, q }, names: ['A', 'P'], start: p, target: q, vecs: [{ n: 'u', v: u, c: 'a' }], box, eq: 'line', k: [l], reach: true, par: ['\\lambda'],
    hint: 'Zähle vom Stützpunkt aus: Differenz zu $P$ geteilt durch die Komponente von $\\vec u$.', end: `$\\lambda = ${T(l)}$ heisst: ${T(Math.abs(l)).replace('{,}', ',')}-mal der Richtungsvektor, ${l < 0 ? 'rückwärts' : 'vorwärts'} ab dem Stützpunkt.` };
});
const moveWhen = named('moveWhen', () => {
  const p = pt(4), v = vec(), t = R.int(2, 4), q = add(p, mul(t, v)), box = fit([p, q, [0, 0], add(p, v)]); if (big(box) || zero(p)) return null;
  return { kind: 'predict', type: 'line', goal: `Ein Boot startet bei $${P('A', p)}$ und fährt mit konstanter Geschwindigkeit $\\vec v$ (in m/s, Orte in m). Nach wie vielen Sekunden ist es bei $${P('P', q)}\\text{?}$`, known: [`\\vec v=${V(v)}`], d: { p, u: v, q }, names: ['A', 'P'], start: p, target: q, vecs: [{ n: 'v', v, c: 'a' }], box, eq: 'line', k: [t], reach: true, par: ['t'],
    hint: 'Der Ort ändert sich pro Sekunde um $\\vec v$. Teile den Unterschied der Orte durch die Komponente von $\\vec v$.', end: '$\\vec r(t) = \\vec r_0 + t\\cdot\\vec v$: Jede Sekunde kommt ein Geschwindigkeitspfeil dazu.' };
});
const cross2 = named('cross2', () => {
  const p = pt(3), u = vec(), l = R.int(-3, 3, 0), reach = R.int(0, 2) > 0, s = add(p, mul(l, u)), t = R.int(-2, 2, 0);
  const v = reach ? vec() : mul(R.pick([-2, -1, 2]), u.map((x) => x / gcd(u[0], u[1]))), q = reach ? sub(s, mul(t, v)) : add(p, R.pick([[0, 2], [0, -2], [2, 0], [-2, 0], [1, 1], [1, -1]]));
  if (gcd(u[0], u[1]) !== 1 || !!cross(u, v) !== reach || (!reach && !cross(sub(q, p), u)) || (reach && !cross(sub(q, p), v)) || Math.max(...q.map(Math.abs)) > 6 || zero(v)) return null;
  const box = fit([p, s, q, add(p, u), sub(p, u)]); if (big(box)) return null;
  return { kind: 'walk', type: 'cross', goal: 'Starte beim Stützpunkt von $g$ und laufe zum Schnittpunkt mit der gestrichelten Geraden $h$. Oder gibt es keinen?', known: [G('g', p, u, 's'), G('h', q, v, 't')], d: { p, u, q, v }, names: ['A', 'S'], start: p, target: reach ? s : p, vecs: [{ n: 'u', v: u, c: 'a' }], line: [q, v], hide: true, box, eq: 'line', k: [l], reach, no: 'No common point', noHint: 'Doch. Die Richtungsvektoren sind nicht kollinear, also schneiden sich die Geraden.',
    ask: reach ? { q: `Der Schnittpunkt ist $${P('S', s)}$. Welches $t$ gehört auf $h$ dazu?`, f: [{ l: 't', v: t }], hint: `Setze eine Zeile von $h$ gleich, zum Beispiel $${v[0] ? `${T(q[0])} ${v[0] < 0 ? '-' : '+'} ${Math.abs(v[0]) === 1 ? '' : Math.abs(v[0])}t = ${s[0]}` : `${T(q[1])} ${v[1] < 0 ? '-' : '+'} ${Math.abs(v[1]) === 1 ? '' : Math.abs(v[1])}t = ${s[1]}`}$.` } : null,
    end: reach ? 'Nicht kollineare Richtungen in der Ebene: genau ein Schnittpunkt. Er hat auf jeder Geraden einen eigenen Parameterwert.' : 'Die Richtungsvektoren sind kollinear und der Stützpunkt von $g$ liegt nicht auf $h$: Die Geraden sind parallel.' };
});
const axis3 = named('axis3', () => {
  const from = R.int(0, 1) ? [0, 0, 0] : [R.int(0, 2), R.int(-1, 2), R.int(0, 1)], k = [R.int(-2, 3, 0), R.int(-3, 3, 0), R.int(-2, 4, 0)], q = add(from, k), o = zero(from);
  if (!o && zero(q)) return null;
  const c = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], box = fit([from, q, add(from, [k[0], 0, 0]), add(from, [k[0], k[1], 0]), add(from, [0, k[1], 0]), add(from, [0, 0, k[2]]), add(from, [0, k[1], k[2]]), add(from, [k[0], 0, k[2]]), ...AX]); if (big(box, 14)) return null;
  return { kind: 'walk', type: 'space', goal: o ? `Laufe vom Ursprung zum Punkt $${P('P', q)}\\text{.}$ Jeder Schritt ist eine Einheit entlang einer Achse.` : `Der Pfeil startet bei $${P('A', from)}$. Laufe ihn in Einzelschritten ab und finde sein Ende $B$.`, known: o ? [] : [`\\overrightarrow{AB}=${V(k)}`], d: { a: from, k }, names: o ? ['O', 'P'] : ['A', 'B'], hide: !o, start: from, target: q, vecs: c.map((v, i) => ({ n: `x_${i + 1}`, v, c: 'abc'[i] })), box, eq: 'pt', k, reach: true,
    ask: xy(`Welche Koordinaten hat der Punkt auf der $x_1x_2$-Ebene senkrecht ${q[2] < 0 ? 'über' : q[2] ? 'unter' : 'bei'} $${o ? 'P' : 'B'}$?`, [q[0], q[1], 0], 'Auf dem Boden ist $x_3 = 0$. Die anderen beiden Koordinaten bleiben.', ['x_1', 'x_2', 'x_3']), end: 'Erst entlang $x_1$, dann $x_2$, dann $x_3$: Ein Punkt im Raum ist ein Weg aus drei Teilen.' };
});
const planeData = (reach) => {
  const p = [0, 0, 0].map(() => R.int(-2, 3)), u = [0, 0, 0].map(() => R.int(-2, 2)), v = [0, 0, 0].map(() => R.int(-2, 2)), k = [R.int(-2, 3, 0), R.int(-2, 3, 0)];
  if ([u, v].some((w) => w.filter(Boolean).length < 2 || len(flat(w)) < 1.3) || Math.abs(cross(flat(u), flat(v))) < 2 || Math.abs(k[0]) + Math.abs(k[1]) < 3) return null;
  const n = cr3(u, v), off = reach ? [0, 0, 0] : R.shuffle([[1, 0, 0], [0, 1, 0], [0, 0, 1]]).find((e) => dot(n, e)); if (!off) return null;
  const e = add(p, add(mul(k[0], u), mul(k[1], v))), q = add(e, off), box = fit([p, q, e, add(p, mul(k[0], u)), add(p, mul(k[1], v)), add(p, u), add(p, v), ...AX, ...legs3(q)]);
  return big(box, 14) || eq(p, q) || zero(p) ? null : { p, u, v, k, q, box };
};
const cr3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const E3 = (p, u, v) => `E:\\ \\vec x=${V(p)}+s${V(u)}+t${V(v)}`;
const planeWalk = named('planeWalk', () => {
  const reach = R.int(0, 2) > 0, x = planeData(reach); if (!x) return null;
  const { p, u, v, k, q, box } = x;
  return { kind: 'walk', type: 'plane', goal: `Liegt $${P('P', q)}$ in der Ebene $E\\text{?}$ Laufe mit $\\vec u$ und $\\vec v$ hin oder entscheide, dass er nicht in $E$ liegt. Achte auf alle drei Koordinaten.`, known: [E3(p, u, v)], d: { p, u, v, q }, names: ['A', 'P'], start: p, target: q, vecs: [{ n: 'u', v: u, c: 'a' }, { n: 'v', v, c: 'b' }], box, eq: 'line', k, reach, no: 'Not in the plane', noHint: 'Doch, er liegt in $E$. Bestimme $s$ und $t$ aus zwei Zeilen und prüfe mit der dritten.',
    ask: reach ? { q: 'Welches Parameterpaar gehört zum Stützpunkt $A$ selbst?', f: [{ l: 's', v: 0 }, { l: 't', v: 0 }], hint: 'Du bist dort, ohne einen Schritt zu machen.' } : null,
    end: reach ? `$P$ gehört zum Paar $s = ${k[0]}$, $t = ${k[1]}$. Jeder Punkt der Ebene hat genau ein solches Paar.` : 'Drei Gleichungen, zwei Unbekannte: Hier widerspricht sich eine Zeile. Also liegt $P$ nicht in $E$.' };
});
const planeGuess = named('planeGuess', () => {
  const x = planeData(true); if (!x) return null;
  const { p, u, v, k, q, box } = x;
  return { kind: 'predict', type: 'plane', goal: `$${P('P', q)}$ liegt in der Ebene $E$. Sage $s$ und $t$ voraus, dann laufen die Pfeile.`, known: [E3(p, u, v)], d: { p, u, v, q }, names: ['A', 'P'], start: p, target: q, vecs: [{ n: 'u', v: u, c: 'a' }, { n: 'v', v, c: 'b' }], box, eq: 'line', k, reach: true, par: ['s', 't'],
    hint: `Zwei Zeilen genügen: ${[[0, 1], [0, 2], [1, 2]].find(([i, j]) => u[i] * v[j] - u[j] * v[i]).map((i) => `$${row(u[i], v[i], ['s', 't'])} = ${q[i] - p[i]}$`).join(' und ')}. Prüfe mit der dritten.`, end: 'Zwei unabhängige Zeilen liefern $s$ und $t$, die dritte ist die Probe.' };
});
const planeTex = (n, c) => { const s = n.map((x, i) => (x ? `${x < 0 ? '-' : '+'}${Math.abs(x) === 1 ? '' : Math.abs(x)}x_${i + 1}` : '')).join('').replace(/^\+/, ''); return `${s}=${c}`; };
const pierceTask = (type, trace) => named(type, () => {
  const x = lineTask(3, 'predict'); if (!x) return null;
  const { p, u, l, q } = x, j = R.int(0, 2), n = trace ? [0, 1, 2].map((i) => +(i === j)) : [0, 0, 0].map(() => R.int(-2, 2)), reach = !!dot(n, u), c = trace ? 0 : dot(n, q) + (reach ? 0 : sgn() * R.int(1, 3));
  if (n.filter(Boolean).length < (trace ? 1 : 2) || dot(n, p) === c || (reach && dot(n, q) !== c) || (!reach && R.int(0, 9) > 5)) return null;
  const box = fit([p, q, add(p, u), sub(p, u), ...AX]); if (big(box, 14)) return null;
  const name = ['S_{23}', 'S_{13}', 'S_{12}'][j], pl = ['x_2x_3', 'x_1x_3', 'x_1x_2'][j];
  return { kind: 'walk', type: 'pierce', goal: trace ? `Laufe auf $g$ bis zum Spurpunkt $${name}$: Dort trifft $g$ die $${pl}$-Ebene. Oder gibt es ihn nicht?` : 'Laufe auf $g$, bis du die Ebene $E$ triffst. Unten siehst du laufend, was die Gleichung von $E$ ergibt. Oder treffen sie sich nie?', known: [G('g', p, u, 't'), `${trace ? '' : 'E:\\ '}${planeTex(n, c)}`], d: { p, u, n, c }, names: ['A', 'S'], hide: true, plane: { n, c }, start: p, target: reach ? q : p, vecs: [{ n: 'u', v: u, c: 'a' }], box, eq: 'line', k: [l], reach, no: 'No common point', noHint: 'Doch. Jeder Schritt ändert den Wert, also triffst du die Ebene.',
    ask: reach ? xy('Schreibe den gemeinsamen Punkt auf.', q, 'Lies die letzte Spalte ab: Dort stehst du.', ['x_1', 'x_2', 'x_3']) : null,
    end: reach ? `Einsetzen in die Ebene liefert eine Gleichung für $t$. Lösung: $t = ${l}$.` : 'Ein Schritt mit $\\vec u$ ändert den Wert nicht. $g$ läuft parallel zur Ebene und trifft sie nie.' };
});
const trace3 = pierceTask('trace3', true), pierce3 = pierceTask('pierce3', false);

/* ---------------- tapping ---------------- */
const tap = (o) => ({ kind: 'tap', known: [], draw: [], arrow: false, ...o, near: (o.near || []).filter((x) => !eq(x.p, o.sol)) });
const root = (n) => (Math.sqrt(n) % 1 ? `\\sqrt{${n}}` : Math.sqrt(n));
const O = [0, 0], far = (pts, m = 1.9) => pts.every((p, i) => pts.every((q, j) => j <= i || len(sub(p, q)) >= m));
const spread = (l) => l.every((a, i) => l.every((b, j) => j <= i || cross(a, b) || dot(a, b) < 0)); // no two arrows on top of each other
const sum2 = (type, w) => named(type, () => {
  const a = vec(4), b = vec(4), s = add(a, b); if (!cross(a, b) || zero(s) || !far([a, b, s, O]) || (w.nice && (len(s) % 1 || !s[0] || !s[1]))) return null;
  const box = fit([O, a, b, s]); if (big(box)) return null; const [m, n] = w.n, extra = w.extra ? w.extra(s) : {};
  return tap({ type: 'sum', goal: w.goal, unit: w.unit, known: w.known ? [D(m, a), D(n, b)] : [], d: { a, b }, box, from: O, arrow: true, draw: [['arrow', O, a, m, 'b'], ['arrow', O, b, n, 'c'], ['dot', O, '']], after: [['line', a, s, 'c', true], ['line', b, s, 'b', true]], ok: { p: s }, sol: s,
    near: [{ p: sub(a, b), say: 'Das ist die Differenz. Hier wird addiert.' }, { p: sub(b, a), say: 'Das ist die Differenz. Hier wird addiert.' }], hint: 'Setze den Fuss des einen Pfeils an die Spitze des anderen.', ask: w.ask(s), end: w.end, ...extra });
});
const sumTap = sum2('sumTap', { n: ['a', 'b'], known: true, goal: 'Tappe auf die Spitze von $\\vec a + \\vec b$. Der Pfeil beginnt beim Punkt.', ask: (s) => askLen(s, '|\\vec a+\\vec b|'), end: 'Pfeil an Pfeil hängen oder komponentenweise addieren: Beides führt zum selben Punkt. Beträge addierst du nicht.' });
const vSum = sum2('vSum', { n: ['v_1', 'v_2'], known: true, goal: 'Ein Boot fährt mit $\\vec v_1$ durchs Wasser, die Strömung trägt es mit $\\vec v_2$ (in m/s). Tappe die Spitze der Gesamtgeschwindigkeit.', ask: (s) => askLen(s, 'v', 'm/s', 1, 'Wie schnell ist das Boot über Grund?'), end: 'Geschwindigkeiten addieren sich als Vektoren: erst die Komponenten, dann der Betrag.' });
const resultant = sum2('resultant', { n: ['F_1', 'F_2'], unit: '1 Kästchen = 10 N', goal: 'Zwei Kräfte ziehen am selben Punkt. Tappe die Spitze der Resultierenden.', nice: true, ask: (s) => askLen(s, 'F', 'N', 10, 'Wie gross ist die Resultierende?'), end: 'Die Resultierende ist die Diagonale im Kräfteparallelogramm.' });
const newton = sum2('newton', { n: ['F_1', 'F_2'], unit: '1 Kästchen = 1 N', goal: 'Zwei Kräfte wirken auf einen Körper mit $m = 2\\,\\mathrm{kg}$. Tappe die Spitze der resultierenden Kraft.', nice: true, ask: (s) => ({ q: 'Welche Beschleunigung bewirkt sie?', f: [{ l: 'a', v: len(s) / 2, u: 'm/s²' }], hint: 'Betrag der Resultierenden mit Pythagoras, dann $a = F/m$.' }), end: 'In $\\vec F = m\\cdot\\vec a$ steht die Summe aller Kräfte. Die Beschleunigung zeigt in ihre Richtung.' });
const fieldSum = sum2('fieldSum', { n: ['E_1', 'E_2'], unit: '1 Kästchen = 1000 N/C', goal: 'Zwei Ladungen erzeugen am selben Punkt die Felder $\\vec E_1$ und $\\vec E_2$. Tappe die Spitze des Gesamtfeldes.', nice: true, ask: (s) => ({ q: 'Wie stark ist das Gesamtfeld?', f: [{ l: 'E', v: len(s) * 1000, u: 'N/C', tol: 0.01 }], hint: 'Pythagoras mit den Kästchen, dann mal 1000.' }), end: 'Superposition: Felder mehrerer Ladungen addierst du als Vektoren.' });
const coulomb = sum2('coulomb', { n: ['F_1', 'F_2'], unit: '1 Kästchen = 1 mN', goal: 'Zwei Ladungen üben auf eine dritte die Kräfte $\\vec F_1$ und $\\vec F_2$ aus. Tappe die Spitze der Gesamtkraft.', nice: true, ask: (s) => ({ q: 'Wie gross ist die Gesamtkraft?', f: [{ l: 'F', v: len(s), u: 'mN', tol: 0.01 }], hint: 'Pythagoras mit den Kästchen.' }), end: 'Jede Ladung wirkt für sich. Die Kräfte addierst du als Vektoren, nicht als Beträge.' });
const diffTap = named('diffTap', () => {
  const a = vec(4), b = vec(4), s = sub(a, b); if (!cross(a, b) || !far([a, b, s, O])) return null;
  const box = fit([O, a, b, s]); if (big(box)) return null;
  return tap({ type: 'diff', goal: 'Tappe auf die Spitze von $\\vec a - \\vec b$. Der Pfeil beginnt beim Punkt.', known: [D('a', a), D('b', b)], d: { a, b }, box, from: O, arrow: true, draw: [['arrow', O, a, 'a', 'b'], ['arrow', O, b, 'b', 'c'], ['dot', O, '']], after: [['arrow', b, a, '', 'g']], ok: { p: s }, sol: s, near: [{ p: sub(b, a), say: 'Das ist $\\vec b - \\vec a$, die Gegenrichtung.' }, { p: add(a, b), say: 'Das ist die Summe. Bei der Differenz gehst du $\\vec b$ rückwärts.' }], hint: 'Addiere den Gegenvektor: $\\vec a + (-\\vec b)$.', end: '$\\vec a - \\vec b = \\vec a + (-\\vec b)$. Derselbe Pfeil führt von der Spitze von $\\vec b$ zur Spitze von $\\vec a$.' });
});
const scaleTap = named('scaleTap', () => {
  const k = R.pick([-2, -1, 2, 3, -0.5, 0.5, 1.5, -1.5]), a = k % 1 ? mul(2, [R.int(-2, 2), R.int(-2, 2)]) : vec(), s = mul(k, a); if (!a[0] || !a[1]) return null;
  const box = fit([O, a, s, mul(-1, a)]); if (big(box)) return null;
  return tap({ type: 'scale', goal: `Tappe auf die Spitze von $${k === -1 ? '-' : `${T(k)}\\cdot`}\\vec a$. Der Pfeil beginnt beim Punkt.`, known: [D('a', a)], d: { a, k }, box, from: O, arrow: true, draw: [['arrow', O, a, 'a', 'b'], ['dot', O, '']], ok: { p: s }, sol: s, near: [{ p: mul(-k, a), say: 'Länge richtig, Richtung verkehrt. Schau auf das Vorzeichen.' }], hint: 'Multipliziere jede Komponente mit der Zahl vor dem Vektor.',
    ask: { q: `$\\vec a$ und $\\vec c = ${V(mul(2 * k + 1, a))}$ sind kollinear. Für welches $k$ gilt $\\vec c = k\\cdot\\vec a$?`, f: [{ l: 'k', v: 2 * k + 1 }], hint: 'Teile gleiche Zeilen durcheinander.' }, end: 'Eine Zahl vor dem Vektor ändert die Länge, ein Minus dreht die Richtung um.' });
}, 0);
const pts2 = (n, m = 4) => { const l = Array.from({ length: n }, () => pt(m)); return far(l, 2) ? l : null; };
const mark = (p, n) => ['dot', p, n];
const connVec = named('connVec', () => {
  const l = pts2(2); if (!l) return null; const [A, B] = l, s = sub(B, A); if (zero(A) || zero(B) || eq(s, B) || !s[0] || !s[1] || !far([O, s])) return null;
  const box = fit([A, B, s, O]); if (big(box, 12)) return null;
  return tap({ type: 'conn', num: true, goal: `Zeichne den Vektor $\\overrightarrow{AB}$ so, dass er im Ursprung beginnt. Tappe auf seine Spitze.`, known: [P('A', A), P('B', B)], d: { A, B }, box, from: O, arrow: true, draw: [mark(A, 'A'), mark(B, 'B')], after: [['arrow', A, B, '', 'b']], ok: { p: s }, sol: s, near: [{ p: sub(A, B), say: 'Das ist $\\overrightarrow{BA}$. Es heisst Spitze minus Fuss.' }, { p: B, say: 'Das ist der Ortsvektor von $B$. Der Weg von $A$ nach $B$ hat andere Komponenten.' }], hint: 'Spitze minus Fuss: $B - A$, Zeile für Zeile.',
    ask: askLen(s, '|\\overrightarrow{AB}|', '', 1, 'Wie weit ist $A$ von $B$ entfernt?'), end: '$\\overrightarrow{AB} = B - A$. Der Pfeil darf überall beginnen, die Komponenten bleiben gleich.' });
});
const pointFrom = named('pointFrom', () => {
  const back = R.int(0, 1), l = pts2(2); if (!l) return null; const [A, B] = l, v = sub(B, A), s = back ? A : B, g = back ? B : A; if (!v[0] || !v[1]) return null;
  const box = fit([A, B, O]); if (big(box, 12)) return null;
  return tap({ type: 'from', num: true, goal: `Tappe auf den Punkt $${back ? 'A' : 'B'}$.`, known: [P(back ? 'B' : 'A', g), `\\overrightarrow{AB}=${V(v)}`], d: { g, v, back }, box, from: g, draw: [mark(g, back ? 'B' : 'A')], after: [['arrow', A, B, '', 'b']], ok: { p: s }, sol: s, near: [{ p: back ? add(B, v) : sub(A, v), say: 'Falsche Richtung: Der Pfeil geht von $A$ nach $B$.' }, { p: v, say: 'Du hast die Komponenten ab dem Ursprung abgetragen.' }], hint: back ? 'Von $B$ aus gehst du den Pfeil rückwärts.' : 'Starte bei $A$ und geh den Pfeil entlang.',
    end: back ? '$A = B - \\overrightarrow{AB}$: Wer das Ende kennt, geht rückwärts zum Anfang.' : '$\\overrightarrow{OB} = \\overrightarrow{OA} + \\overrightarrow{AB}$: erst zum Punkt $A$, dann den Pfeil entlang.' });
});
const fourth = named('fourth', () => {
  const l = pts2(3); if (!l) return null; const [A, B, C] = l, s = sub(add(A, C), B); if (Math.abs(cross(sub(B, A), sub(C, A))) < 4) return null;
  const box = fit([A, B, C, s]); if (big(box, 12)) return null;
  return tap({ type: 'fourth', num: true, goal: '$ABCD$ soll ein Parallelogramm werden, die Ecken der Reihe nach. Tappe auf $D$.', known: [P('A', A), P('B', B), P('C', C)], d: { A, B, C }, box, from: A, draw: [['line', A, B, 't'], ['line', B, C, 't'], mark(A, 'A'), mark(B, 'B'), mark(C, 'C')], after: [['line', C, s, 'a', true], ['line', s, A, 'a', true]], ok: { p: s }, sol: s, near: [{ p: sub(add(A, B), C), say: 'Das gibt ein anderes Parallelogramm. Die Reihenfolge ist $A, B, C, D$, also liegt $D$ gegenüber von $B$.' }, { p: sub(add(B, C), A), say: 'Das gibt ein anderes Parallelogramm. Die Reihenfolge ist $A, B, C, D$, also liegt $D$ gegenüber von $B$.' }], hint: 'Trage den Vektor $\\overrightarrow{BC}$ bei $A$ ab.',
    end: 'Im Parallelogramm gilt $\\overrightarrow{AD} = \\overrightarrow{BC}$. Derselbe Pfeil, anderer Startpunkt.' });
});
const midpoint = named('midpoint', () => {
  const l = pts2(3, 5); if (!l) return null; const [A, B, C] = l, s = mul(0.5, add(A, B)), m = mul(0.5, add(A, C)); if (s.some((x) => x % 1) || !m.some((x) => x % 1) || !far([A, B], 4)) return null;
  const box = fit([A, B, C, O]); if (big(box, 12)) return null;
  return tap({ type: 'mid', num: true, goal: 'Tappe auf den Mittelpunkt $M$ der Strecke $AB$.', known: [P('A', A), P('B', B)], d: { A, B, C }, box, from: O, draw: [['line', A, B, 't'], mark(A, 'A'), mark(B, 'B')], ok: { p: s }, sol: s, near: [{ p: mul(0.5, sub(B, A)), say: 'Das ist die Hälfte von $\\overrightarrow{AB}$. Für den Mittelpunkt addierst du die Ortsvektoren.' }], hint: 'Mittelwert der $x$-Werte, Mittelwert der $y$-Werte.', ask: xy(`Welchen Mittelpunkt haben $A$ und $${P('C', C)}$? Er liegt nicht auf einem Gitterpunkt.`, m, 'Addiere die Koordinaten und halbiere.'), end: '$\\vec m = \\frac{1}{2}(\\vec a + \\vec b)$: Der Mittelpunkt ist der Durchschnitt der Koordinaten.' });
});
const mirror = named('mirror', () => {
  const l = pts2(2); if (!l) return null; const [A, M] = l, s = sub(mul(2, M), A), box = fit([A, M, s, O]); if (big(box, 12)) return null;
  return tap({ type: 'mirror', num: true, goal: '$M$ ist der Mittelpunkt der Strecke $AB$. Tappe auf $B$.', known: [P('A', A), P('M', M)], d: { A, M }, box, from: A, draw: [['line', A, M, 't'], mark(A, 'A'), mark(M, 'M')], after: [['line', M, s, 'a', true]], ok: { p: s }, sol: s, near: [{ p: mul(0.5, add(A, M)), say: 'Das ist die Mitte zwischen $A$ und $M$. Gesucht ist das andere Ende.' }], hint: 'Geh von $M$ aus noch einmal denselben Weg wie von $A$ nach $M$.', end: '$\\vec b = 2\\vec m - \\vec a$, denn $\\overrightarrow{MB} = \\overrightarrow{AM}$.' });
});
const centroid = named('centroid', () => {
  const l = pts2(3, 5); if (!l) return null; const [A, B, C] = l, t = add(add(A, B), C), s = mul(1 / 3, t), n = 3 * R.int(2, 8); if (t.some((x) => x % 3) || Math.abs(cross(sub(B, A), sub(C, A))) < 12) return null;
  const box = fit([A, B, C]); if (big(box, 12)) return null;
  return tap({ type: 'centroid', num: true, goal: 'Tappe auf den Schwerpunkt $S$ des Dreiecks.', known: [P('A', A), P('B', B), P('C', C)], d: { A, B, C, n }, box, from: A, draw: [['line', A, B, 't'], ['line', B, C, 't'], ['line', C, A, 't'], mark(A, 'A'), mark(B, 'B'), mark(C, 'C')], after: [['line', A, mul(0.5, add(B, C)), 'a', true], ['line', B, mul(0.5, add(A, C)), 'a', true], ['line', C, mul(0.5, add(A, B)), 'a', true]], ok: { p: s }, sol: s, hint: 'Durchschnitt aller drei Ecken: Addiere die Koordinaten und teile durch 3.', ask: { q: `In einem anderen Dreieck ist die Seitenhalbierende von der Ecke $A$ aus ${n} lang. Wie weit ist $S$ von $A$ entfernt?`, f: [{ l: '|AS|', v: 2 * n / 3 }], hint: '$S$ teilt sie im Verhältnis $2:1$. Das längere Stück liegt bei der Ecke.' }, end: '$\\vec s = \\frac{1}{3}(\\vec a + \\vec b + \\vec c)$. Der Schwerpunkt teilt jede Seitenhalbierende im Verhältnis $2:1$.' });
});
const massCentre = named('massCentre', () => {
  const n = R.int(2, 3), r = pts2(n), m = Array.from({ length: n }, () => R.int(1, 4)); if (!r || m.every((x) => x === m[0])) return null;
  const M = m.reduce((a, b) => a + b), s = mul(1 / M, r.reduce((a, p, i) => add(a, mul(m[i], p)), O)); if (s.some((x) => Math.abs(x - Math.round(x)) > 1e-9) || r.some((p) => eq(p, s)) || (n === 3 && !cross(sub(r[1], r[0]), sub(r[2], r[0])))) return null;
  const S = s.map(Math.round), box = fit([...r, O]); if (big(box, 12)) return null;
  return tap({ type: 'mass', num: true, goal: 'Die Punktmassen sind starr und masselos verbunden. Tappe auf den gemeinsamen Schwerpunkt.', known: r.map((p, i) => `m_${i + 1}=${m[i]}\\,\\mathrm{kg}\\text{ bei }${P('', p)}`), d: { r, m }, box, from: O, draw: [...r.map((p, i) => ['line', p, r[(i + 1) % n], 't']), ...r.map((p, i) => ['dot', p, `m_${i + 1}`])], ok: { p: S }, sol: S, near: [{ p: mul(1 / n, r.reduce(add)), say: 'Das wäre der Schwerpunkt bei gleichen Massen. Gewichte jeden Ort mit seiner Masse.' }], hint: 'Mal Masse, addieren, durch die Gesamtmasse teilen. Für jede Koordinate einzeln.', end: '$\\vec r_S = \\frac{\\sum m_i\\vec r_i}{\\sum m_i}$: Der Schwerpunkt liegt näher bei der grossen Masse.' });
});

/* perpendicular, lengths, scalar product */
const prim = () => { const v = vec(); return gcd(...v) === 1 ? v : prim(); };
const perp = (type, w) => named(type, () => {
  const a = prim(), s = w.len ? [-a[1], a[0]] : mul(sgn(), [-a[1], a[0]]), k = R.int(2, 4); if (!a[0] || !a[1]) return null;
  return tap({ type: 'perp', num: true, goal: w.goal, known: [D(w.n, a)], d: { a, len: w.len }, box: [[-6, 6], [-5, 5]], from: O, arrow: true, draw: [['arrow', O, a, w.n, 'b']], ok: { perp: a, ...(w.len && { len2: dot(a, a) }) }, sol: s, ask: w.len ? askLen(a, `|\\vec ${w.n}|`, '', 1, 'Für eine Orthonormalbasis teilst du beide Vektoren durch ihre Länge. Wie gross ist sie?') : { q: `Auch $\\vec c = \\begin{pmatrix}${k * a[1]}\\\\y\\end{pmatrix}$ soll senkrecht auf $\\vec ${w.n}$ stehen. Wie gross ist $y$?`, f: [{ l: 'y', v: -k * a[0] }], hint: `$${k * a[1]}\\cdot ${a[0] < 0 ? `(${a[0]})` : a[0]} + y\\cdot ${a[1] < 0 ? `(${a[1]})` : a[1]} = 0$` }, end: w.end });
});
const perpTap = perp('perpTap', { n: 'a', goal: 'Tappe die Spitze eines Pfeils, der senkrecht auf $\\vec a$ steht. Er beginnt im Ursprung, die Länge ist egal.', end: 'Komponenten tauschen und ein Vorzeichen drehen: Dann ist das Skalarprodukt null und der Winkel ein rechter.' });
const onb = perp('onb', { n: 'b_1', len: true, goal: 'Ergänze $\\vec b_1$ zu einer Orthogonalbasis mit gleich langen Vektoren: Tappe die Spitze von $\\vec b_2$. Er beginnt im Ursprung.', end: 'Senkrecht und gleich lang. Durch die Länge geteilt wird daraus eine Orthonormalbasis.' });
const normalTap = named('normalTap', () => {
  const l = pts2(2, 3); if (!l) return null; const [A, B] = l, u = sub(B, A), g = gcd(...u), n = [u[1] / g, -u[0] / g]; if (!u[0] || !u[1]) return null;
  const box = fit([A, B, O, add(A, n), sub(A, n)]); if (big(box, 12)) return null;
  return tap({ type: 'normal', num: true, goal: 'Die Gerade geht durch $A$ und $B$. Tappe die Spitze eines Normalenvektors, der bei $A$ beginnt.', known: [P('A', A), P('B', B)], d: { A, B, n }, box, from: A, arrow: true, draw: [['line', ...seg(box, A, u), 't'], mark(A, 'A'), mark(B, 'B')], ok: { perp: u }, sol: add(A, n), ask: { q: `Mit $\\vec n = ${V(n)}$ heisst die Koordinatenform $${row(n[0], n[1], ['x', 'y'])} = c$. Wie gross ist $c$?`, f: [{ l: 'c', v: dot(n, A) }], hint: 'Setze die Koordinaten von $A$ für $x$ und $y$ ein.' }, end: 'Aus dem Richtungsvektor $(u_1; u_2)$ wird der Normalenvektor $(u_2; -u_1)$. Seine Komponenten stehen in der Koordinatenform vor $x$ und $y$.' });
});
const coordDir = named('coordDir', () => {
  const n = prim(), c = R.int(-9, 9), dir = R.int(0, 1), s = dir ? [n[1], -n[0]] : n; if (!n[0] || !n[1]) return null;
  return tap({ type: dir ? 'coordDir' : 'coordNormal', num: true, goal: `Tappe die Spitze eines ${dir ? 'Richtungsvektors' : 'Normalenvektors'} dieser Geraden. Er beginnt im Ursprung, die Länge ist egal.`, known: [`${row(n[0], n[1], ['x', 'y'])}=${c}`], d: { n, c }, box: [[-6, 6], [-5, 5]], from: O, arrow: true, ok: dir ? { perp: n } : { par: n }, sol: s, hint: dir ? 'Lies zuerst den Normalenvektor vor $x$ und $y$ ab und dreh ihn um 90°.' : 'Die Zahlen vor $x$ und $y$ sind die Komponenten.',
    ask: { q: 'Wie gross ist die Steigung $m$ der Geraden?', f: [{ l: 'm', v: -n[0] / n[1], tol: 0.012 }], hint: 'Löse nach $y$ auf oder rechne $u_2 / u_1$ mit dem Richtungsvektor. Ein Bruch ist erlaubt.' }, end: 'Vor $x$ und $y$ steht der Normalenvektor $(a; b)$. Der Richtungsvektor ist $(b; -a)$, die Steigung $-\\frac{a}{b}$.' });
});
const slopeDir = named('slopeDir', () => {
  const u = prim(), q = R.int(-3, 3); if (!u[0] || !u[1] || Math.abs(u[0]) === 1) return null; const v = u[0] < 0 ? mul(-1, u) : u;
  return tap({ type: 'slopeDir', num: true, goal: 'Tappe die Spitze eines Richtungsvektors dieser Geraden. Er beginnt im Ursprung.', known: [`y=${v[1] < 0 ? '-' : ''}\\frac{${Math.abs(v[1])}}{${v[0]}}x${q ? (q < 0 ? '-' : '+') + Math.abs(q) : ''}`], d: { m: [v[1], v[0]], q }, box: [[-6, 6], [-5, 5]], from: O, arrow: true, ok: { par: v }, sol: v, hint: 'Nenner der Steigung nach rechts, Zähler nach oben oder unten.',
    ask: { q: 'Ein Stützvektor: Welcher Punkt der Geraden liegt auf der $y$-Achse?', f: [{ l: 'x', v: 0 }, { l: 'y', v: q }], hint: 'Setze $x = 0$ ein.' }, end: 'Die Steigung ist $m = \\frac{u_y}{u_x}$. Umgekehrt liest du aus ihr den Richtungsvektor ab.' });
});
const paramTap = named('paramTap', () => {
  const p = pt(3), u = vec(), l = R.pick([-2, -1, 2, 3]), s = add(p, mul(l, u)), box = fit([p, s, O, add(p, u)]); if (big(box, 12) || zero(p) || eq(p, u)) return null;
  return tap({ type: 'param', num: true, goal: `Tappe auf den Punkt der Geraden mit $\\lambda = ${l}$.`, known: [G('g', p, u, '\\lambda')], d: { p, u, l }, box, from: O, after: [['line', ...seg(box, p, u), 't'], ['dot', p, 'A']], ok: { p: s }, sol: s, near: [{ p: add(u, mul(l, p)), say: 'Stützvektor und Richtungsvektor sind vertauscht. $\\lambda$ gehört zum Richtungsvektor.' }, { p: sub(p, mul(l, u)), say: 'Falsche Richtung. Achte auf das Vorzeichen von $\\lambda$.' }, { p: mul(l, u), say: 'Du bist im Ursprung gestartet. Beginne beim Stützpunkt.' }], hint: 'Zuerst zum Stützpunkt, dann $\\lambda$-mal den Richtungsvektor.', end: 'Stützvektor bringt dich auf die Gerade, $\\lambda\\cdot\\vec u$ schiebt dich darauf weiter.' });
});
const foot = named('foot', () => {
  const p = pt(3), u = prim(), n = [-u[1], u[0]], k = R.pick([-2, -1, 1, 2]), F = add(p, mul(R.int(-2, 2), u)), Q = add(F, mul(k, n)); if (!u[0] || !u[1]) return null;
  const box = fit([p, F, Q, O]); if (big(box, 12) || len(sub(Q, F)) < 2) return null;
  return tap({ type: 'foot', num: true, goal: `Tappe auf den Lotfusspunkt $F$ von $P$ auf der Geraden: Dort ist der Abstand am kleinsten.`, known: [P('P', Q)], d: { p, u, Q }, box, from: O, draw: [['line', ...seg(box, p, u), 't'], mark(Q, 'P')], after: [['line', Q, F, 'a', true]], ok: { p: F }, sol: F, hint: 'Die Strecke $PF$ muss senkrecht auf der Geraden stehen. Vergleiche mit deren Steigung auf dem Gitter.', ask: askLen(sub(Q, F), 'd', '', 1, 'Wie gross ist der Abstand von $P$ zur Geraden?'), end: 'Der Abstand ist die Länge des Lots. $\\overrightarrow{FP}$ ist ein Normalenvektor der Geraden.' });
});
const lenTap = named('lenTap', () => {
  const v = vec(5), n = dot(v, v); if (!v[0] || !v[1] || n > 41) return null;
  return tap({ type: 'len', num: true, goal: `Tappe die Spitze eines Pfeils mit dem Betrag $${root(n)}$. Er beginnt im Ursprung und liegt nicht auf einer Achse.`, d: { n }, box: [[-7, 7], [-6, 6]], from: O, arrow: true, ok: { len2: n }, sol: v, hint: 'Suche zwei Zahlen, deren Quadrate zusammen den quadrierten Betrag ergeben.',
    ask: { q: `Und im Raum: Welchen Betrag hat $${V([1, 2, 2].map((x) => x * Math.abs(v[0])))}$?`, f: [{ l: '|\\vec v|', v: 3 * Math.abs(v[0]) }], hint: 'Wurzel aus der Summe der drei Quadrate.' }, end: '$|\\vec v| = \\sqrt{v_1^2 + v_2^2}$. Es gibt mehrere Pfeile mit derselben Länge.' });
});
const dotTap = named('dotTap', () => {
  const a = vec(), v = R.int(0, 1), c = R.int(-4, 4, 0), y = R.int(-4, 4, 0), b = v ? [c, y] : [y, c], k = dot(a, b), box = [[-6, 6], [-5, 5]]; if (!a[v] || !a[1 - v] || !far([a, b])) return null;
  return tap({ type: 'dot', num: true, goal: `$\\vec b$ beginnt im Ursprung und endet auf der gestrichelten Linie. Tappe seine Spitze so, dass $\\vec a\\cdot\\vec b = ${k}$.`, known: [D('a', a)], d: { a, k, v, c }, box, from: O, arrow: true, draw: [['line', v ? [c, -5] : [-6, c], v ? [c, 5] : [6, c], 'm', true], ['arrow', O, a, 'a', 'b']], ok: { p: b }, sol: b, times: a, hint: `Auf der Linie ist $${v ? 'x' : 'y'} = ${c}$ fest. Löse $${v ? `${a[0]}\\cdot ${c < 0 ? `(${c})` : c} ${a[1] < 0 ? '-' : '+'} ${Math.abs(a[1])}y` : `${a[0]}x ${a[1] < 0 ? '-' : '+'} ${Math.abs(a[1])}\\cdot ${c < 0 ? `(${c})` : c}`} = ${k}$.`,
    ask: { q: 'Was für ein Winkel liegt zwischen $\\vec a$ und $\\vec b\\text{?}$', pick: ['spitz', 'rechter Winkel', 'stumpf'], v: k > 0 ? 0 : k ? 2 : 1, hint: 'Das Vorzeichen des Skalarprodukts verrät es.' }, end: 'Skalarprodukt positiv: spitzer Winkel. Null: rechter Winkel. Negativ: stumpfer Winkel.' });
});
const rightAngle = named('rightAngle', () => {
  const l = pts2(2); if (!l) return null; const [A, B] = l, u = sub(A, B), n = [-u[1], u[0]], g = gcd(...n), C = add(B, mul(sgn() * R.int(1, 3), n.map((x) => x / g))); if (!u[0] || !u[1] || !far([A, B, C])) return null;
  const box = fit([A, B, C, O]); if (big(box, 12)) return null;
  return tap({ type: 'right', num: true, goal: 'Das Dreieck soll bei $B$ einen rechten Winkel haben. $C$ liegt auf der gestrichelten Linie. Tappe auf $C$.', known: [P('A', A), P('B', B)], d: { A, B, y: C[1] }, box, from: O, draw: [['line', [box[0][0], C[1]], [box[0][1], C[1]], 'm', true], ['line', A, B, 't'], mark(A, 'A'), mark(B, 'B')], after: [['line', B, C, 'a'], ['line', C, A, 't']], ok: { p: C }, sol: C, hint: 'Es muss $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$ gelten. Rechne beide Vektoren ab $B$.', end: 'Der rechte Winkel sitzt bei $B$, also müssen beide Vektoren dort beginnen: $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$.' });
});
const sq = (v, m) => (m ? `(${v}${m < 0 ? '+' : '-'}${Math.abs(m)})^2` : `${v}^2`);
const circle = named('circle', () => {
  const m = pt(4), r = R.int(2, 5); if (!m[0] || !m[1]) return null; const box = fit([O, add(m, [r, r]), sub(m, [r, r])], 1); if (big(box, 13)) return null;
  return tap({ type: 'circle', num: true, goal: 'Tappe auf den Mittelpunkt des Kreises.', known: [`${sq('x', m[0])}+${sq('y', m[1])}=${r * r}`], d: { m, r }, box, from: O, after: [['circle', m, r]], ok: { p: m }, sol: m, near: [{ p: mul(-1, m), say: 'Beide Vorzeichen sind verkehrt. In der Klammer steht $x$ minus Mittelpunkt.' }], hint: 'Frage dich: Für welches $x$ wird die Klammer null?', ask: { q: 'Wie gross ist der Radius?', f: [{ l: 'r', v: r }], hint: 'Rechts steht $r^2$.' }, end: '$(x - m_1)^2 + (y - m_2)^2 = r^2$: Die Vorzeichen in den Klammern drehst du um, rechts ziehst du die Wurzel.' });
});
const tangentDir = named('tangentDir', () => {
  const m = pt(2), r = vec(4), B = add(m, r), n = Math.hypot(...r); if (!r[0] || !r[1] || n < 2.5) return null; const s = add(B, [-r[1] / gcd(...r), r[0] / gcd(...r)]);
  const box = fit([sub(m, [n, n]), add(m, [n, n]), s], 1); if (big(box, 14)) return null;
  return tap({ type: 'tangent', num: true, goal: 'Tappe die Spitze eines Richtungsvektors der Tangente. Er beginnt im Berührpunkt $B$.', known: [P('M', m), P('B', B)], d: { m, B }, box, from: B, arrow: true, draw: [['circle', m, n], ['line', m, B, 'm', true], mark(m, 'M'), mark(B, 'B')], ok: { perp: r }, sol: s, ask: { q: `Die Tangente hat die Gleichung $${row(r[0], r[1], ['x', 'y'])} = c$. Wie gross ist $c$?`, f: [{ l: 'c', v: dot(r, B) }], hint: 'Setze den Berührpunkt ein.' }, end: 'Die Tangente steht senkrecht auf dem Radius $\\overrightarrow{MB}$. Dieser ist ihr Normalenvektor.' });
});

/* physics */
const balance = (n, w = {}) => named(`balance${n}${w.id || ''}`, () => {
  const F = Array.from({ length: n }, () => vec(4)), s = mul(-1, F.reduce(add)); if (len(s) < 2 || !far([...F, s, O]) || !spread([...F, s])) return null;
  const box = fit([O, ...F, s, mul(-1, s)]), last = `F_${n + 1}`; if (big(box)) return null; let q = O; const chain = F.map((f, i) => { const a = q; q = add(q, f); return i ? ['line', a, q, 'm', true] : null; }).filter(Boolean);
  return tap({ type: 'balance', goal: `${n === 2 ? 'Zwei' : 'Drei'} Kräfte ziehen an einem Ring. Er soll in Ruhe bleiben. Tappe die Spitze der fehlenden Kraft $\\vec F_${n + 1}$.`, unit: '1 Kästchen = 10 N', d: { F }, box, from: O, arrow: true, draw: [...F.map((f, i) => ['arrow', O, f, `F_${i + 1}`, 'bcg'[i]]), ['dot', O, '']], after: n === 2 ? chain : [], ok: { p: s }, sol: s, near: [{ p: mul(-1, s), say: 'Das ist die Resultierende der gegebenen Kräfte. Du brauchst die Gegenkraft dazu.' }], hint: 'Zähle die Kästchen: Alle Kräfte zusammen müssen nach rechts und nach oben null ergeben.',
    ask: askLen(s, last, 'N', 10, `Wie gross ist $\\vec F_${n + 1}$?`), end: 'Kräftegleichgewicht: $\\sum\\vec F_i = \\vec 0$. Hängst du alle Pfeile aneinander, landest du wieder am Anfang.' });
});
const freeBody = named('freeBody', () => {
  const px = R.int(2, 5), py = R.int(1, 3), W = R.int(py + 2, 6), d = sgn(), s = [0, W - py], pull = [d * px, py], box = fit([[0, -W], pull, s, [-d * px, 0], [0, W]]);
  return tap({ type: 'free', goal: 'Eine Kiste wird mit $\\vec F$ schräg nach oben gezogen und gleitet mit konstanter Geschwindigkeit über den waagrechten Boden. Tappe die Spitze der Normalkraft.', unit: '1 Kästchen = 10 N', d: { pull, W }, box, from: O, arrow: true, draw: [['line', [box[0][0], 0], [box[0][1], 0], 'm'], ['arrow', O, pull, 'F', 'b'], ['arrow', O, [0, -W], 'F_G', 'c'], ['dot', O, '']], after: [['arrow', O, [-d * px, 0], 'F_R', 'g']], ok: { p: s }, sol: s, near: [{ p: [0, W], say: 'So gross wäre sie ohne Zug. Die Zugkraft hebt die Kiste ein Stück mit an.' }], hint: 'Die Normalkraft steht senkrecht auf dem Boden. Nach oben und unten muss die Summe null sein.',
    ask: { q: 'Wie gross ist die Reibungskraft?', f: [{ l: 'F_R', v: px * 10, u: 'N' }], hint: 'Konstante Geschwindigkeit: Auch waagrecht heben sich die Kräfte auf.' }, end: 'Die Normalkraft ist nicht immer gleich der Gewichtskraft. Zieht jemand nach oben, wird sie kleiner.' });
});
const SLOPES = [[2, 1, 5], [1, 2, 5], [1, 1, 4], [1, 1, 6], [3, 1, 10], [2, 1, 10], [1, 2, 10]];
const incline = named('incline', () => {
  const [a, b, W] = R.pick(SLOPES), d = sgn(), dn = [d * a, -b], H = mul(W * b / (a * a + b * b), dn), N = sub([0, -W], H), press = R.int(0, 2) === 0, s = press ? N : H;
  const box = fit([O, [0, -W], H, N, mul(-0.6, dn)]);
  return tap({ type: 'incline', goal: press ? 'Zerlege die Gewichtskraft auf der Rampe. Tappe die Spitze der Komponente **senkrecht** zur Rampe.' : 'Zerlege die Gewichtskraft auf der Rampe. Tappe die Spitze der Hangabtriebskraft $\\vec F_H$.', unit: '1 Kästchen = 10 N', d: { dn, W, press }, box, from: O, arrow: true, draw: [['line', ...seg(box, O, dn), 't'], ['arrow', O, [0, -W], 'F_G', 'b'], ['dot', O, '']], after: [['line', s, [0, -W], 'a', true]], ok: { p: s }, sol: s, near: [{ p: press ? H : N, say: press ? 'Das ist die Hangabtriebskraft, also die Komponente entlang der Rampe.' : 'Das ist die Komponente senkrecht zur Rampe.' }, { p: mul(-1, s), say: 'Richtung verkehrt. Beide Komponenten zusammen müssen $\\vec F_G$ ergeben.' }], hint: press ? 'Der Pfeil steht senkrecht zur Rampe. Das Reststück bis zur Spitze von $\\vec F_G$ läuft entlang der Rampe.' : 'Der Pfeil liegt auf der Rampe. Von seiner Spitze zur Spitze von $\\vec F_G$ geht es senkrecht zur Rampe weiter.',
    ask: askLen(s, press ? 'F_\\perp' : 'F_H', 'N', 10, 'Wie gross ist diese Komponente?'), end: press ? 'Die Komponente senkrecht zur Rampe ist so gross wie die Normalkraft: $F_G\\cos\\alpha$.' : 'Hangabtriebskraft und senkrechte Komponente ergeben zusammen $\\vec F_G$. $F_H = F_G\\sin\\alpha$.' });
});
const tipFromLength = named('tipFromLength', () => {
  const [x, y, r] = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), sx = sgn(), sy = sgn(), s = [sx * x, sy * y], box = fit([O, [x * sx, r * sy]]);
  return tap({ type: 'tip', goal: `Ein Ball fliegt mit $v = ${r}\\,\\mathrm{m/s}$ schräg nach ${sy > 0 ? 'oben' : 'unten'}. Seine waagrechte Komponente ist $v_x = ${sx * x}\\,\\mathrm{m/s}$. Tappe die Spitze von $\\vec v$.`, unit: '1 Kästchen = 1 m/s', d: { x: sx * x, r, up: sy }, box, from: O, arrow: true, draw: [['arrow', O, [sx * x, 0], 'v_x', 'b'], ['dot', O, '']], after: [['arrow', O, [0, s[1]], 'v_y', 'c'], ['line', [s[0], 0], s, 'c', true], ['line', [0, s[1]], s, 'b', true]], ok: { p: s }, sol: s, near: [{ p: [s[0], sy * (r - x)], say: 'Beträge darfst du nicht subtrahieren. Rechne mit den Quadraten.' }, { p: [s[0], sy * r], say: 'Das wäre $v_y$ so gross wie $v$. Der ganze Pfeil muss so lang sein.' }], hint: '$v^2 = v_x^2 + v_y^2$ liefert $v_y$.',
    ask: { q: 'Welchen Winkel bildet $\\vec v$ mit der Waagrechten? Auf ganze Grad genügt es.', f: [{ l: '\\beta', v: Math.atan2(y, x) * 180 / Math.PI, u: '°', abs: 0.6 }], hint: '$\\tan\\beta = \\frac{|v_y|}{|v_x|}$. Rechner auf Grad stellen.' }, end: 'Die Komponenten sind die Katheten, der Betrag ist die Hypotenuse.' });
});
const dvTap = named('dvTap', () => {
  const v = vec(4), w = vec(4), s = sub(w, v), t = 2; if (!cross(v, w) || !far([v, w, s, O])) return null; const box = fit([O, v, w, s]); if (big(box)) return null;
  return tap({ type: 'dv', goal: 'Ein Wagen fährt zuerst mit $\\vec v_1$, 2 Sekunden später mit $\\vec v_2$. Tappe die Spitze der Geschwindigkeitsänderung $\\Delta\\vec v$, vom Punkt aus gezeichnet.', unit: '1 Kästchen = 1 m/s', d: { v, w, t }, box, from: O, arrow: true, draw: [['arrow', O, v, 'v_1', 'b'], ['arrow', O, w, 'v_2', 'c'], ['dot', O, '']], after: [['arrow', v, w, '', 'g']], ok: { p: s }, sol: s, near: [{ p: sub(v, w), say: 'Das ist $\\vec v_1 - \\vec v_2$. Änderung heisst nachher minus vorher.' }, { p: add(v, w), say: 'Das ist die Summe. Gesucht ist, was zu $\\vec v_1$ dazukommt.' }], hint: '$\\Delta\\vec v$ führt von der Spitze von $\\vec v_1$ zur Spitze von $\\vec v_2$.',
    ask: xy('Welche Komponenten hat die mittlere Beschleunigung (in m/s²)?', mul(1 / t, s), 'Teile $\\Delta\\vec v$ durch die 2 Sekunden.', ['a_x', 'a_y']), end: '$\\vec a = \\frac{\\Delta\\vec v}{\\Delta t}$ zeigt in Richtung der Änderung, nicht in Fahrtrichtung.' });
});
const moveTap = named('moveTap', () => {
  const p = pt(4), v = vec(), t = R.int(2, 4), s = add(p, mul(t, v)), box = fit([p, s, O]); if (big(box, 12) || zero(p)) return null;
  return tap({ type: 'param', num: true, goal: `Ein Körper ist bei $t = 0$ im Punkt $A$ und bewegt sich mit konstanter Geschwindigkeit $\\vec v$ (in m/s, Orte in m). Tappe, wo er nach ${t} Sekunden ist.`, known: [P('A', p), D('v', v)], d: { p, u: v, l: t }, box, from: p, draw: [mark(p, 'A')], after: [['arrow', p, s, '', 'b']], ok: { p: s }, sol: s, near: [{ p: mul(t, v), say: 'Du bist im Ursprung gestartet. Der Körper startet bei $A$.' }, { p: add(p, v), say: 'Das ist der Ort nach einer Sekunde.' }], hint: 'Pro Sekunde kommt einmal $\\vec v$ dazu.', ask: askLen(v, 'v', 'm/s', 1, 'Wie gross ist das Tempo?'), end: 'Die Geschwindigkeit ist ein Vektor, das Tempo ist sein Betrag.' });
});
const momentum = named('momentum', () => {
  const a = vec(5), b = R.int(0, 2) ? vec(3) : [0, 0], c = vec(4), s = sub(add(a, b), c), m = R.pick([1, 2]), z = zero(b); if (zero(s) || !cross(c, s) || !far([a, c, s, O, ...(z ? [] : [b])], 1.5) || !spread([a, c, s, ...(z ? [] : [b])])) return null;
  const box = fit([O, a, b, c, s, add(a, b)]); if (big(box, 12)) return null;
  return tap({ type: 'momentum', goal: `Schiefer Stoss: ${z ? 'Kugel 1 trifft mit $\\vec p_1$ auf die ruhende Kugel 2.' : 'Vorher haben die Kugeln die Impulse $\\vec p_1$ und $\\vec p_2$.'} Nachher hat Kugel 1 den Impuls $\\vec p_1^{\\,\\prime}$. Tappe die Spitze des Impulses $\\vec p_2^{\\,\\prime}$ von Kugel 2.`, unit: '1 Kästchen = 1 kg·m/s', d: { a, b, c, m }, box, from: O, arrow: true, draw: [['arrow', O, a, 'p_1', 'b'], ...(z ? [] : [['arrow', O, b, 'p_2', 'b']]), ['arrow', O, c, 'p′_1', 'c'], ['dot', O, '']], after: [...(z ? [] : [['line', O, add(a, b), 't', true]]), ['line', c, add(a, b), 'a', true]], ok: { p: s }, sol: s, near: [{ p: mul(-1, s), say: 'Richtung verkehrt. Vorher und nachher muss die Summe gleich sein.' }, { p: add(a, b), say: 'Das ist der Gesamtimpuls. Davon hat Kugel 1 schon einen Teil.' }], hint: 'Gesamtimpuls vorher minus $\\vec p_1^{\\,\\prime}$, für jede Komponente einzeln.',
    ask: xy(`Kugel 2 hat die Masse $m_2 = ${m}\\,\\mathrm{kg}$. Welche Geschwindigkeit hat sie danach (in m/s)?`, mul(1 / m, s), 'Teile jede Komponente des Impulses durch die Masse.', ['v_x', 'v_y']), end: 'Der Impuls bleibt in jeder Komponente erhalten: einmal für $x$, einmal für $y$.' });
});
const stick = named('stick', () => {
  const m = [R.int(1, 3), R.int(1, 3)], v = [vec(), vec()], s = add(mul(m[0], v[0]), mul(m[1], v[1])), M = m[0] + m[1]; if (!cross(...v) || zero(s) || s.some((x) => (x * 2) % M) || eq(s, add(...v))) return null;
  const box = fit([O, s, mul(m[0], v[0]), mul(m[1], v[1])]); if (big(box)) return null;
  return tap({ type: 'stick', goal: `Zwei Wagen stossen schräg zusammen und bleiben aneinander hängen. $m_1 = ${m[0]}\\,\\mathrm{kg}$, $m_2 = ${m[1]}\\,\\mathrm{kg}$, Geschwindigkeiten in m/s. Tappe die Spitze des Gesamtimpulses.`, known: [D('v_1', v[0]), D('v_2', v[1])], unit: '1 Kästchen = 1 kg·m/s', d: { m, v }, box, from: O, arrow: true, draw: [['dot', O, '']], after: [['arrow', O, mul(m[0], v[0]), 'p_1', 'b'], ['arrow', mul(m[0], v[0]), s, '', 'c']], ok: { p: s }, sol: s, near: [{ p: add(...v), say: 'Du hast die Geschwindigkeiten addiert. Nimm jede zuerst mal ihre Masse.' }], hint: '$\\vec p = m_1\\vec v_1 + m_2\\vec v_2$, Komponente für Komponente.', ask: xy('Mit welcher Geschwindigkeit fahren beide gemeinsam weiter (in m/s)?', mul(1 / M, s), `Teile den Gesamtimpuls durch die Gesamtmasse ${M} kg.`, ['v_x', 'v_y']), end: 'Der Gesamtimpuls bleibt, geteilt durch die ganze Masse ergibt er die gemeinsame Geschwindigkeit.' });
});
const throwV = named('throwV', () => {
  const v = [sgn() * R.int(1, 5), R.int(2, 6)], t = R.pick([0.5, 1, 1.5, 2, 2.5, 3]), s = [v[0], v[1] - 2 * t], box = fit([O, v, s]); if (!s[1] || len(sub(v, s)) > 8) return null;
  return tap({ type: 'throwV', goal: `Schiefer Wurf mit der Startgeschwindigkeit $\\vec v_0$. Tappe die Spitze der Geschwindigkeit nach $t = ${T(t)}\\,\\mathrm{s}$. Rechne mit $\\text{}{g = 10\\,\\mathrm{m/s^2}}$.`, unit: '1 Kästchen = 5 m/s', d: { v, t }, box, from: O, arrow: true, draw: [['arrow', O, v, 'v_0', 'b'], ['dot', O, '']], after: [['line', v, s, 'c', true]], ok: { p: s }, sol: s, near: [{ p: [0, s[1]], say: 'Die waagrechte Komponente verschwindet nicht. Nur die senkrechte ändert sich.' }, { p: [v[0], v[1] + 2 * t], say: 'Die Schwerkraft zieht nach unten, nicht nach oben.' }], hint: `Nach unten kommen $g\\cdot t = ${T(10 * t)}\\,\\mathrm{m/s}$ dazu. Wie viele Kästchen sind das?`,
    ask: { q: 'Nach welcher Zeit ab dem Abwurf ist der Körper am höchsten Punkt?', f: [{ l: 't', v: v[1] / 2, u: 's' }], hint: 'Dort ist $v_y = 0$: Teile die senkrechte Startgeschwindigkeit durch $g$.' }, end: '$v_x$ bleibt gleich, $v_y$ nimmt jede Sekunde um 10 m/s ab.' });
});
const throwPos = named('throwPos', () => {
  const t = R.int(1, 3), v = [R.int(1, 3), R.int(2, 6)], s = [v[0] * t, v[1] * t - t * t], up = [v[0] * t, v[1] * t]; if (s[1] < 1 || up[1] > 12 || t === v[1] / 2) return null; const box = fit([O, up, s]); if (big(box, 14)) return null;
  return tap({ type: 'throwPos', goal: `Schiefer Wurf aus dem Punkt $O$. Tappe, wo der Körper nach $t = ${t}\\,\\mathrm{s}$ ist. Rechne mit $\\text{}{g = 10\\,\\mathrm{m/s^2}}$.`, known: [`\\vec v_0=${V(mul(5, v))}\\,\\mathrm{m/s}`], unit: '1 Kästchen = 5 m', d: { v: mul(5, v), t }, box, from: O, draw: [['line', [box[0][0], 0], [box[0][1], 0], 'm'], ['dot', O, 'O']], after: [['line', O, up, 'b', true], ['line', up, s, 'c', true]], ok: { p: s }, sol: s, near: [{ p: up, say: 'Dort wäre er ohne Schwerkraft. Zieh noch das Fallstück ab.' }], hint: `Waagrecht $v_{0x}\\cdot t$. Senkrecht $v_{0y}\\cdot t$ minus $\\frac{g}{2}t^2 = ${5 * t * t}\\,\\mathrm{m}$.`,
    ask: xy('Welche Geschwindigkeit hat er in diesem Moment (in m/s)?', [5 * v[0], 5 * v[1] - 10 * t], '$v_x$ bleibt, $v_y = v_{0y} - g\\cdot t$.', ['v_x', 'v_y']), end: 'Ein Wurf ist gleichförmige Bewegung plus freier Fall: beide Teile einfach addieren.' });
});
const circV = named('circV', () => {
  const r = vec(4), side = sgn(), n = len(r), g = gcd(...r), acc = R.int(0, 2) === 0, u = acc ? mul(-1 / g, r) : mul(side / g, [-r[1], r[0]]), s = add(r, u); if (n < 2.8 || !r[0] || !r[1]) return null;
  const box = fit([[-n, -n], [n, n], s, sub(r, u)]); if (big(box, 14)) return null;
  return tap({ type: acc ? 'circA' : 'circV', goal: `Ein Körper $K$ kreist gleichförmig ${side > 0 ? 'im Gegenuhrzeigersinn' : 'im Uhrzeigersinn'} um $M$. Tappe die Spitze eines Pfeils in Richtung ${acc ? 'der Beschleunigung' : 'der Geschwindigkeit'}. Er beginnt bei $K$, die Länge ist egal.`, d: { r, side }, box, from: r, arrow: true, draw: [['circle', O, n], ['line', O, r, 'm', true], ['dot', O, 'M'], ['dot', r, 'K']], ok: acc ? { par: r, side: -1 } : { perp: r, side }, sol: s, hint: acc ? 'Das Tempo bleibt gleich, nur die Richtung ändert sich. Die Beschleunigung zeigt zur Kreismitte.' : 'Die Geschwindigkeit ist tangential, also senkrecht zum Radius, und zeigt im Drehsinn nach vorn.',
    ask: { q: 'Welchen Winkel bilden Geschwindigkeit und Beschleunigung?', pick: ['0°', '45°', '90°'], v: 2, hint: 'Die eine ist tangential, die andere zeigt zur Mitte.' }, end: 'Geschwindigkeit tangential, Beschleunigung zur Mitte. Sie stehen senkrecht aufeinander, darum bleibt das Tempo gleich.' });
});
const lorentz = (wire) => named(wire ? 'lorentzWire' : 'lorentz', () => {
  const v = prim(), out = sgn(), q = wire ? 1 : sgn(), s = mul(out * q, [v[1], -v[0]]);
  return tap({ type: 'lorentz', goal: `Das Magnetfeld zeigt ${out > 0 ? 'aus der Zeichenebene **heraus** zu dir (Kreis mit Punkt)' : 'in die Zeichenebene **hinein** (Kreis mit Kreuz)'}. ${wire ? 'Im Leiter fliesst der Strom in Richtung $\\vec I$.' : `Ein ${q > 0 ? 'positiv' : 'negativ'} geladenes Teilchen fliegt mit $\\vec v$.`} Tappe die Spitze eines Pfeils in Richtung der Kraft. Die Länge ist egal.`, d: { v, out, q }, box: [[-5, 5], [-4, 4]], from: O, arrow: true, draw: [['field', [-4, 3], out], ...(wire ? [['line', ...seg([[-5, 5], [-4, 4]], O, v), 'm']] : []), ['arrow', O, v, wire ? 'I' : 'v', 'b'], ['dot', O, '']], ok: { perp: v, side: -out * q }, sol: s, hint: `Rechte Hand: Daumen in ${wire ? 'Stromrichtung' : 'Flugrichtung'}, Zeigefinger in Feldrichtung, der Mittelfinger zeigt die Kraft.${q < 0 ? ' Bei negativer Ladung drehst du sie um.' : ''}`,
    ask: { q: `Jetzt zeigt das Feld genau in Richtung von $\\vec ${wire ? 'I' : 'v'}$. Wie gross ist die Kraft?`, pick: ['maximal', 'halb so gross', 'null'], v: 2, hint: 'Nur der Anteil des Feldes senkrecht zur Bewegung wirkt.' }, end: `Die Kraft steht immer senkrecht auf ${wire ? 'dem Leiter' : 'der Geschwindigkeit'} und auf dem Feld.` });
});
const reflect = named('reflect', () => {
  const a = R.int(1, 5), b = R.int(1, 5), d = sgn(), g = gcd(a, b); if (a === b) return null;
  return tap({ type: 'reflect', goal: 'Der Strahl trifft auf den waagrechten Spiegel. Tappe die Spitze des reflektierten Strahls. Die Länge ist egal.', d: { i: [d * a, -b] }, box: [[-6, 6], [-1, 6]], from: O, arrow: true, draw: [['line', [-6, 0], [6, 0], 't'], ['line', O, [0, 6], 'm', true], ['arrow', [-d * a, b], O, '', 'b'], ['dot', O, '']], ok: { par: [d * a, b], side: 1 }, sol: [d * a / g, b / g], hint: 'Entlang des Spiegels bleibt die Komponente gleich, senkrecht dazu dreht sie das Vorzeichen um.',
    ask: { q: 'Wie gross ist der Reflexionswinkel? Er wird zum Lot gemessen, auf ganze Grad.', f: [{ l: '\\alpha', v: Math.atan2(a, b) * 180 / Math.PI, u: '°', abs: 0.6 }], hint: `Zum Lot gemessen: $\\tan\\alpha = \\frac{${a}}{${b}}$.` }, end: 'Einfallswinkel gleich Reflexionswinkel, beide zum Lot gemessen.' });
});
const b2 = balance(2), b3 = balance(3), l2 = linePoint(2), l3 = linePoint(3), g2 = lineGuess(2), g3 = lineGuess(3), lor = lorentz(false), wire = lorentz(true);

/* ---------------- checks shared by the game and the checker ---------------- */
const accepts = (t, q) => {
  const o = t.ok, w = sub(q, t.from);
  if (o.p) return eq(q, o.p);
  if (zero(w)) return false;
  if (o.perp) return dot(o.perp, w) === 0 && (!o.side || Math.sign(cross(o.perp, w)) === o.side) && (!o.len2 || dot(w, w) === o.len2);
  if (o.par) return cross(o.par, w) === 0 && (!o.side || Math.sign(dot(o.par, w)) === o.side);
  return dot(w, w) === o.len2 && !!w[0] && !!w[1];
};
const pr = (a, b) => `${a.map((x, i) => `${i ? (x < 0 ? '-' : '+') : x < 0 ? '-' : ''}${Math.abs(x)}\\cdot ${b[i] < 0 ? `(${b[i]})` : b[i]}`).join(' ')}`;
/** what exactly is wrong with a tapped point */
function tell(t, q) {
  const o = t.ok, w = sub(q, t.from), n = t.near?.find((x) => eq(x.p, q)); if (n) return n.say;
  if (o.p) { if (t.times && w[t.d.v ? 0 : 1] === t.d.c) return `$\\vec a\\cdot\\vec b = ${pr(t.times, w)} = ${dot(t.times, w)}$. ${t.hint}`; return `${q[0] === o.p[0] ? 'Waagrecht stimmt es, senkrecht noch nicht.' : q[1] === o.p[1] ? 'Senkrecht stimmt es, waagrecht noch nicht.' : 'Das ist noch nicht die Stelle.'} ${t.hint}`; }
  if (o.perp) { const s = dot(o.perp, w); if (s) return `Nicht senkrecht: $${pr(o.perp, w)} = ${s}$, das müsste 0 sein. ${t.hint || 'Tausche die Komponenten und drehe ein Vorzeichen um.'}`; return o.side ? `Senkrecht stimmt, aber es ist die Gegenrichtung. ${t.hint}` : 'Senkrecht stimmt, aber die Länge ist verschieden.'; }
  if (o.par) return cross(o.par, w) ? `Die Richtung passt noch nicht. ${t.hint}` : `Es ist die Gegenrichtung. ${t.hint}`;
  return dot(w, w) === o.len2 ? 'Der Betrag stimmt, aber der Pfeil liegt auf einer Achse.' : `Dein Pfeil hat den Betrag $${root(dot(w, w))}$. ${t.hint}`;
}
const steps = (t) => t.vecs.flatMap((v, i) => [[i, 1], [i, -1]]);
/** the shortest way to the goal inside the grid: [[vector, ±1], …] or null */
function shortest(t) {
  let front = [[t.start, []]]; const seen = new Set([String(t.start)]);
  for (let n = 0; n < 14 && front.length; n++) {
    const next = [];
    for (const [p, way] of front) for (const [i, s] of steps(t)) { const q = add(p, mul(s, t.vecs[i].v)), key = String(q); if (seen.has(key) || !inBox(t.box, q)) continue; if (eq(q, t.target)) return [...way, [i, s]]; seen.add(key); next.push([q, [...way, [i, s]]]); }
    front = next;
  }
  return null;
}
const plain = (n) => n.replace(/_(\d)/g, (_, d) => '₀₁₂₃₄'[d]);

/* ---------------- drawing ---------------- */
function label(p, at, s, { dx = 0, dy = 0, c = 't' } = {}) {
  const x = Math.min(Math.max(p.X(at[0]) + dx, 12), p.W - 14) - p.X(at[0]), y = Math.min(Math.max(p.Y(at[1]) + dy, 12), p.H - 4) - p.Y(at[1]);
  p.text(at[0], at[1], s.split('_')[0], { dx: x, dy: y, c });
  const low = s.split('_')[1]; if (!low) return;
  const e = p.svg.lastChild, t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); t.setAttribute('dy', 4); t.setAttribute('font-size', 10); t.textContent = low; e.append(t);
}
/** the label of a point goes where the fewest lines, arrows and numbers are; block: [[from, to], …] in plane coordinates */
function place(p, at, s, block, { r = 17, dir = 45, c } = {}) {
  const X = p.X(at[0]), Y = p.Y(at[1]), px = block.map(([a, b]) => [p.X(a[0]), p.Y(a[1]) + (a[2] || 0), p.X(b[0]), p.Y(b[1]) + (b[2] || 0)]), wide = s.length > 3 ? 8 : 0;
  const gap = (x, y) => Math.min(40, ...px.map(([a, b, c, d]) => { const n = (c - a) ** 2 + (d - b) ** 2, k = n ? Math.min(1, Math.max(0, ((x - a) * (c - a) + (y - b) * (d - b)) / n)) : 0; return Math.hypot(x - a - k * (c - a), y - b - k * (d - b)); }));
  let best = null;
  for (const [i, a] of [0, 45, -45, 90, -90, 135, -135, 180].map((x) => x + dir).entries()) {
    const dx = Math.cos((a * Math.PI) / 180) * (r + wide), dy = -Math.sin((a * Math.PI) / 180) * r, x = X + dx, y = Y + dy; if (x < 10 + wide || x > p.W - 10 - wide || y < 10 || y > p.H - 8) continue;
    const g = Math.min(gap(x, y), wide ? Math.min(gap(x - 12, y), gap(x + 12, y)) : 99) - i * 0.4; if (!best || g > best.g) best = { g, dx, dy };
  }
  label(p, at, s, { dx: best.dx, dy: best.dy + 4, c });
}
/** axis numbers count as obstacles, too */
const numbers = (b) => { const l = [], ox = Math.min(Math.max(0, b[0][0]), b[0][1]), oy = Math.min(Math.max(0, b[1][0]), b[1][1]); for (let v = b[0][0]; v <= b[0][1]; v++) if (v) l.push([[v, oy, 10], [v, oy, 10]]); for (let v = b[1][0]; v <= b[1][1]; v++) if (v) l.push([[ox - 0.4, v], [ox - 0.4, v]]); return [...l, [[ox, b[1][0]], [ox, b[1][1]]], [[b[0][0], oy], [b[0][1], oy]]]; };
function paint(p, list, block = []) {
  block = [...block, ...list.filter((x) => x[0] === 'line' || x[0] === 'arrow').map((x) => [x[1], x[2]]), ...list.filter((x) => x[0] === 'dot').map((x) => [x[1], x[1]])];
  const names = [];
  for (const [kind, a, b, c, d] of list) {
    if (kind === 'line') p.line(a, b, { c, dash: !!d, w: c === 'm' ? 2 : 2.5 });
    if (kind === 'arrow') { p.arrow(a, b, { c: d }); if (c) names.push([b, c, { r: 15, dir: (ang(sub(b, a)) * 180) / Math.PI, c: d }]); }
    if (kind === 'dot') { p.dot(a[0], a[1], { c: 't' }); if (b) names.push([a, b]); }
    if (kind === 'circle') { const n = 90; for (let i = 0; i < n; i++) { const q = (j) => [a[0] + b * Math.cos((j / n) * 2 * Math.PI), a[1] + b * Math.sin((j / n) * 2 * Math.PI)]; p.line(q(i), q(i + 1), { c: 'm', w: 2 }); } }
    if (kind === 'field') { p.dot(a[0], a[1], { c: 't', r: 9, ring: true }); p.svg.lastChild.removeAttribute('stroke-dasharray'); const k = 0.25; if (b > 0) p.dot(a[0], a[1], { c: 't', r: 3 }); else p.line(add(a, [-k, -k]), add(a, [k, k])).line(add(a, [-k, k]), add(a, [k, -k])); p.text(a[0], a[1], 'B', { size: 16, dx: 20, dy: 6 }); }
  }
  names.forEach(([a, b, o]) => place(p, a, b, block.filter(([m, n]) => !(eq(m, a) && eq(n, a))), o));
}
const btn = (text, onclick, cls = 'btn') => h('button', { class: cls, type: 'button', onclick }, text);
const cols = (list) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '.5rem 1.2rem', alignItems: 'center' } }, list.map((s) => tex(s)));
const readNum = (s) => { const v = evaluate(readExpr(String(s).replace(/°|N$|m$/g, ''))); if (!Number.isFinite(v)) throw new Error('no number'); return v; };
const near = (v, f) => Math.abs(v - f.v) <= (f.abs ?? (f.tol ? f.tol * Math.abs(f.v) : 1e-6));
/** a row of number fields; read() gives the numbers or null */
function fields(list, onEnter) {
  const ins = list.map((f) => h('input', { class: 'input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': f.l, onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter(); } } }));
  return { ins, el: h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '.7rem 1rem' } }, list.map((f, i) => h('label', { style: { display: 'flex', alignItems: 'center', gap: '.5rem', flex: `1 1 ${list.length > 2 ? 78 : 110}px`, minWidth: 0 } }, tex(`${f.l}=`), h('span', { style: { flex: '1 1 0', minWidth: 0 } }, ins[i]), f.u ? h('span', { class: 'small muted' }, f.u) : null))),
    read() { try { return ins.map((i) => readNum(i.value)); } catch { return null; } }, set(v) { ins.forEach((i, k) => { i.value = v[k]; }); } };
}

/* ---------------- playing ---------------- */
/** the short question after the goal, then the end */
function finish(t, ctx, ctl, right = true) {
  const a = t.ask, end = () => { ctl.replaceChildren(); ctx.done(right, t.end); };
  if (!a) return end();
  const show = (text) => { ctx.slip(); ctl.replaceChildren(h('div', { class: 'ex-do' }, rich(a.q), h('div', null, h('b', null, rich(text))))); ctx.done(right, t.end); };
  const card = h('div', { class: 'ex-do' }, rich(a.q));
  if (a.pick) {
    const opts = a.pick.map((x, i) => h('button', { class: 'option', type: 'button', onclick: () => { if (i === a.v) { ctx.say(); end(); } else { opts[i].disabled = true; opts[i].classList.add('wrong'); ctx.slip(a.hint); } } }, x));
    ctl.replaceChildren(card, h('div', { class: 'options' }, opts), btn('Show me', () => show(a.pick[a.v]), 'btn ghost block'));
  } else {
    const check = () => { const v = f.read(); if (!v) return ctx.say(null, a.f.length > 1 ? 'Fill in every field with a number.' : 'Write a number first.'); const bad = v.map((x, i) => !near(x, a.f[i])); if (bad.every((x) => !x)) { ctx.say(); return end(); } ctx.slip(`${bad.length > 1 && bad.some((x) => !x) ? `$${a.f[bad.indexOf(false)].l}$ stimmt schon. ` : ''}${a.hint}`); };
    const f = fields(a.f, check);
    ctl.replaceChildren(card, f.el, h('div', { class: 'btn-row' }, btn('Check', check, 'btn primary'), btn('Show me', () => show(a.f.map((x) => `$${x.l} ${Math.abs(x.v * 100 - Math.round(x.v * 100)) > 1e-6 ? '\\approx' : '='} ${T(x.v)}$${x.u ? ` ${x.u}` : ''}`).join(', ')), 'btn ghost')));
  }
  card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function playWalk(stage, t, ctx) {
  const three = t.start.length === 3, guess = t.kind === 'predict', best = t.reach && !guess ? shortest(t).length : 0;
  const p = plane({ x: t.box[0], y: t.box[1], equal: true, axes: false, label: 'Grid with the start, the goal and your route' });
  const eqn = h('div', { style: { textAlign: 'center', margin: '.8rem 0 .2rem' } }), note = h('div', { class: 'small muted', style: { textAlign: 'center' } }), ctl = h('div', { class: 'stack' });
  let way = [], open = true, timer = 0; // way: [[vector, factor], …]
  const at = () => way.reduce((q, [i, s]) => add(q, mul(s, t.vecs[i].v)), t.start);
  const draw = (hot) => {
    p.clear();
    if (three) [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { const [f0, f1] = seg(t.box, O, flat(e)); p.line(f0, f1, { c: 'm', w: 1 }); const end = sub(f1, mul(0.35, flat(e))); p.arrow(O, end, { c: 'm', w: 1.5 }); label(p, end, `x_${i + 1}`, [{ dx: 16, dy: 4 }, { dx: -4, dy: -9 }, { dx: 14, dy: 6 }][i]); });
    else if (t.eq === 'line') { p.line([0, t.box[1][0]], [0, t.box[1][1]], { c: 'm', w: +inBox(t.box, [0, t.box[1][0]]) }); p.line([t.box[0][0], 0], [t.box[0][1], 0], { c: 'm', w: +inBox(t.box, [t.box[0][0], 0]) }); }
    if (t.line) { const s = seg(t.box, ...t.line); p.line(...s, { c: 't', dash: true }); label(p, s[1], 'h', { dx: -12, dy: -8 }); }
    const s = flat(t.start), z = flat(t.target), names = t.names || ['Start', 'Ziel'];
    const legs = []; if (three && !t.hide) { let q = [0, 0, 0]; t.target.forEach((x, i) => { const n = [...q]; n[i] = x; p.line(flat(q), flat(n), { c: 'm', w: 1.5, dash: true }); legs.push([flat(q), flat(n)]); q = n; }); }
    const block = t.line ? [seg(t.box, ...t.line)] : []; if (three) [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e) => block.push(seg(t.box, O, flat(e))));
    if (!way.length && t.eq !== 'pt') [...t.vecs].sort((a, b) => len(b.v) - len(a.v)).forEach((v) => { const u = flat(v.v), e = add(s, u); p.arrow(s, e, { c: v.c, w: 1.5 }); block.push([s, e]); });
    let q = t.start; way.forEach(([i, f]) => { const n = add(q, mul(f, t.vecs[i].v)); p.arrow(flat(q), flat(n), { c: t.vecs[i].c, w: 4 }); block.push([flat(q), flat(n)]); q = n; });
    const shown = !t.hide || (t.reach && eq(q, t.target) && way.length);
    p.dot(...s, { c: 't' }); block.push(...legs); place(p, s, names[0], block);
    if (shown) { p.dot(...z, { c: hot ? 'g' : 't', r: 10, ring: true }); place(p, z, names[1], block, { r: 22, dir: 90 }); }
    if (three && !(shown && eq(q, t.target))) p.dot(...flat(q), { c: 'a', r: 4 });
    const k = t.vecs.map((_, i) => way.reduce((n, [j, f]) => n + (j === i ? f : 0), 0));
    const terms = t.vecs.map((v, i) => `${k[i] < 0 ? '-' : i || t.eq === 'line' ? '+' : ''}${T(Math.abs(k[i]))}\\cdot${V(v.v)}`).join('');
    eqn.replaceChildren(tex(t.eq === 'pt' ? P('', q) : `${t.eq === 'line' ? V(t.start) : ''}${terms}=${V(q)}`));
    if (t.plane) eqn.append(h('div', { style: { marginTop: '.5rem' } }, tex(`${planeTex(t.plane.n, '').slice(0, -1)}=${dot(t.plane.n, q)}`), h('span', { class: 'small muted' }, `  goal: ${num(t.plane.c)}`)));
  };
  const reached = () => { open = false; draw(true); };
  stage.replaceChildren(h('p', { class: 'ex-goal' }, rich(t.goal)), t.known.length ? cols(t.known) : '', h('div', { class: 'card' }, p.el, guess ? note : [eqn, note]), ctl);

  if (guess) {
    const run = (k, then) => { // every arrow appears one after the other
      clearInterval(timer); open = false; way = []; const plan = k.flatMap((x, i) => { const n = Math.trunc(x), rest = x - n; return Math.abs(x) > 12 ? [[i, x]] : [...Array(Math.abs(n)).fill([i, Math.sign(n)]), ...(Math.abs(rest) > 1e-9 ? [[i, rest]] : [])]; });
      p.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      let n = 0; draw(); timer = setInterval(() => { if (n < plan.length) { way.push(plan[n++]); draw(); } else { clearInterval(timer); then(); } }, 220);
    };
    const lock = (v) => [...ctl.querySelectorAll('button, input')].forEach((e) => { e.disabled = v; });
    const go = () => {
      if (go.busy) return; const k = f.read(); if (!k) return ctx.say(null, t.par.length > 1 ? 'Write a number in both fields.' : 'Write a number first.');
      ctx.say(); go.busy = true; lock(true);
      run(k, () => {
        go.busy = false; const q = at();
        if (eq(q, t.target)) { reached(); note.replaceChildren('Your numbers lead exactly to the goal.'); return finish(t, ctx, ctl); }
        lock(false); if (three) note.replaceChildren(rich(`You are at $${P('', q)}$.`));
        ctx.slip(`Damit landest du bei $${P('', q)}$, gesucht ist $${P('', t.target)}$. ${t.hint}`);
      });
    };
    const f = fields(t.par.map((l) => ({ l })), go);
    ctl.append(h('div', { class: 'ex-do' }, 'Predict first, then the arrows walk.'), f.el, h('div', { class: 'btn-row' }, btn('Walk it', go, 'btn primary'), btn('Show me', () => { if (go.busy) return; go.busy = true; ctx.slip(); ctx.say(); lock(true); f.set(t.k.map((x) => num(x))); run(t.k, () => { reached(); finish(t, ctx, ctl, true); }); }, 'btn ghost')));
    return draw();
  }

  const move = (i, s) => {
    if (!open) return; const q = add(at(), mul(s, t.vecs[i].v));
    if (!inBox(t.box, q)) return ctx.say(null, 'That step leaves the grid. Try another one or undo.');
    if (way.length >= 20) return ctx.say(null, 'That is a long way already. Undo a few steps or start again.');
    ctx.say(); way.push([i, s]); draw(); count();
    if (t.reach && eq(q, t.target)) { reached(); note.replaceChildren(way.length === best ? `Goal reached in ${way.length} ${way.length === 1 ? 'step' : 'steps'}. Shorter is not possible.` : `Goal reached in ${way.length} steps. It works in ${best}.`); return finish(t, ctx, ctl); }
    if (three && !t.hide && eq(flat(q), flat(t.target))) ctx.say(null, 'In the picture you are there, but the coordinates are different. Compare all three.');
  };
  const count = () => { note.textContent = way.length ? `${way.length} ${way.length === 1 ? 'step' : 'steps'}` : ''; undo.disabled = again.disabled = !way.length; };
  const undo = btn('Undo', () => { way.pop(); ctx.say(); draw(); count(); }), again = btn('Start again', () => { way = []; ctx.say(); draw(); count(); });
  const show = () => {
    ctx.slip(); ctx.say(); open = false; ctl.replaceChildren();
    if (!t.reach) return ctx.done(false, t.end);
    way = []; const plan = shortest(t); draw(); timer = setInterval(() => { if (plan.length) { way.push(plan.shift()); draw(!plan.length); } else { clearInterval(timer); note.textContent = `This way takes ${best} ${best === 1 ? 'step' : 'steps'}.`; finish(t, ctx, ctl); } }, 260);
  };
  const no = () => { if (t.reach) return ctx.slip(t.noHint); open = false; note.textContent = 'Right, there is no way.'; finish(t, ctx, ctl); };
  const b = (i, s) => btn(`${s > 0 ? '+' : '−'}${plain(t.vecs[i].n)}`, () => move(i, s));
  ctl.append(...(t.vecs.length > 2 ? [1, -1].map((s) => h('div', { class: 'pick-row' }, t.vecs.map((_, i) => b(i, s)))) : [h('div', { class: 'pick-row' }, t.vecs.flatMap((_, i) => [b(i, 1), b(i, -1)]))]),
    h('div', { class: 'btn-row' }, undo, again), h('div', { class: 'btn-row' }, t.no ? btn(t.no, no, 'btn primary') : null, btn('Show me', show, 'btn ghost')));
  draw(); count();
}

function playTap(stage, t, ctx) {
  const p = plane({ x: t.box[0], y: t.box[1], equal: true, axes: !!t.num, label: 'Grid: tap a point' });
  const note = h('div', { class: 'small muted', style: { textAlign: 'center', marginTop: '.5rem' } }), ctl = h('div', { class: 'stack' });
  let q = null, open = true;
  const draw = (good) => {
    p.clear(); const names = t.num ? numbers(t.box) : [];
    if (q && t.arrow) names.push([t.from, q]); else if (q) names.push([q, q]);
    paint(p, [...(good && t.after ? t.after : []), ...t.draw], names);
    if (q) { if (t.arrow) p.arrow(t.from, q, { c: good ? 'g' : 'a', w: 4 }); p.dot(q[0], q[1], { c: good ? 'g' : 'a', r: 5 }).dot(q[0], q[1], { c: good ? 'g' : 'a', r: 11, ring: true }); }
    const w = q && sub(q, t.from);
    note.replaceChildren(t.unit ? h('div', null, t.unit) : '', h('div', { style: { minHeight: '1.5em' } }, !q ? 'Tap the grid.' : t.arrow || !t.num ? `Your ${t.arrow ? 'arrow' : 'point'}: ${num(w[0])} across, ${num(w[1])} up` : rich(`Your point: $${P('', q)}$`)));
  };
  const put = (x, y) => { if (!open) return; q = [Math.min(Math.max(Math.round(x), t.box[0][0]), t.box[0][1]) || 0, Math.min(Math.max(Math.round(y), t.box[1][0]), t.box[1][1]) || 0]; ctx.say(); draw(); };
  const done = () => { open = false; draw(true); finish(t, ctx, ctl); };
  const nudge = (s, name, dx, dy) => h('button', { class: 'btn', type: 'button', 'aria-label': name, onclick: () => { const b = q || t.from; put(b[0] + dx, b[1] + dy); } }, s);
  p.onTap(put);
  stage.replaceChildren(h('p', { class: 'ex-goal' }, rich(t.goal)), t.known.length ? cols(t.known) : '', h('div', { class: 'card' }, p.el, note), ctl);
  ctl.append(h('div', { class: 'pick-row' }, nudge('←', 'left', -1, 0), nudge('→', 'right', 1, 0), nudge('↑', 'up', 0, 1), nudge('↓', 'down', 0, -1)),
    h('div', { class: 'btn-row' }, btn('Check', () => { if (!q) return ctx.say(null, 'Tap a point on the grid first.'); if (t.arrow && eq(q, t.from)) return ctx.say(null, 'Your arrow has no length yet. Tap another point.'); if (accepts(t, q)) { ctx.say(); return done(); } ctx.slip(tell(t, q)); }, 'btn primary'), btn('Show me', () => { ctx.slip(); ctx.say(); q = t.sol; done(); }, 'btn ghost')));
  draw();
}

/* ---------------- the truth, worked out a second way ---------------- */
const dist = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])), close = (a, b) => Math.abs(a - b) < 1e-9, ang = (a) => Math.atan2(a[1], a[0]);
const at90 = (a, w) => close(len(a) ** 2 + len(w) ** 2, dist(a, w) ** 2), turn = (a, w) => { const x = ang(w) - ang(a); return Math.atan2(Math.sin(x), Math.cos(x)); };
// type: (d, tapped point q, arrow w) → is it right?    ASK: the values the follow-up question must have
const TRUE = {
  sum: (d, q) => eq(sub(q, d.a), d.b), diff: (d, q) => eq(add(q, d.b), d.a), scale: (d, q) => close(q[0], d.k * d.a[0]) && close(q[1], d.k * d.a[1]),
  conn: (d, q) => eq(add(d.A, q), d.B), from: (d, q) => eq(d.back ? add(q, d.v) : sub(q, d.v), d.g), fourth: (d, q) => eq(sub(d.B, d.A), sub(d.C, q)) && eq(sub(d.C, d.B), sub(q, d.A)),
  mid: (d, q) => close(dist(q, d.A), dist(q, d.B)) && close(dist(q, d.A) * 2, dist(d.A, d.B)), mirror: (d, q) => close(dist(q, d.M), dist(d.A, d.M)) && close(dist(d.A, q), 2 * dist(d.A, d.M)),
  centroid: (d, q) => { const ar = (x, y, z) => cross(sub(y, x), sub(z, x)), f = ar(d.A, d.B, d.C) / 3; return close(ar(q, d.A, d.B), f) && close(ar(q, d.B, d.C), f); },
  mass: (d, q) => zero(d.r.reduce((s, r, i) => add(s, mul(d.m[i], sub(r, q))), O)),
  perp: (d, q, w) => at90(d.a, w) && (!d.len || close(len(w), len(d.a))), normal: (d, q, w) => at90(sub(d.B, d.A), w), coordNormal: (d, q, w) => at90([d.n[1], -d.n[0]], w), coordDir: (d, q, w) => close(d.n[0] * w[0] + d.n[1] * w[1], 0),
  slopeDir: (d, q, w) => !!w[0] && close(w[1] / w[0], d.m[0] / d.m[1]), param: (d, q) => [0, 1].every((i) => (d.u[i] ? close((q[i] - d.p[i]) / d.u[i], d.l) : q[i] === d.p[i])),
  foot: (d, q) => close(cross(sub(q, d.p), d.u), 0) && dist(q, d.Q) < Math.min(dist(add(q, mul(0.01, d.u)), d.Q), dist(sub(q, mul(0.01, d.u)), d.Q)), len: (d, q, w) => close(len(w) ** 2, d.n) && !!w[0] && !!w[1],
  dot: (d, q, w) => w[d.v ? 0 : 1] === d.c && close(len(d.a) * len(w) * Math.cos(turn(d.a, w)), d.k), right: (d, q) => q[1] === d.y && at90(sub(d.A, d.B), sub(q, d.B)) && !eq(q, d.B),
  circle: (d, q) => eq(q, d.m), tangent: (d, q, w) => at90(sub(d.m, d.B), w), balance: (d, q) => zero(d.F.reduce(add, q)), free: (d, q) => q[0] === 0 && q[1] + d.pull[1] === d.W,
  incline: (d, q) => { const r = sub([0, -d.W], q), [al, ac] = d.press ? [r, q] : [q, r]; return close(cross(al, d.dn), 0) && at90(d.dn, ac); },
  tip: (d, q) => q[0] === d.x && close(len(q), d.r) && Math.sign(q[1]) === d.up, dv: (d, q) => eq(add(d.v, q), d.w), momentum: (d, q) => eq(add(q, d.c), add(d.a, d.b)), stick: (d, q) => [0, 1].every((i) => q[i] === d.m[0] * d.v[0][i] + d.m[1] * d.v[1][i]),
  throwV: (d, q) => close(q[0] * 5, d.v[0] * 5) && close(q[1] * 5, d.v[1] * 5 - 10 * d.t), throwPos: (d, q) => close(q[0] * 5, d.v[0] * d.t) && close(q[1] * 5, d.v[1] * d.t - 5 * d.t ** 2),
  circV: (d, q, w) => close(turn(d.r, w), (d.side * Math.PI) / 2), circA: (d, q, w) => close(turn(mul(-1, d.r), w), 0), lorentz: (d, q, w) => { const f = mul(d.q, cr3([...d.v, 0], [0, 0, d.out])); return close(turn(f, w), 0); }, reflect: (d, q, w) => w[1] > 0 && close(Math.abs(turn(w, [0, 1])), Math.abs(turn(mul(-1, d.i), [0, 1]))) && Math.sign(w[0]) === Math.sign(d.i[0]),
};
const ASK = {
  conn: (d) => [dist(d.A, d.B)], mid: (d) => [(d.A[0] + d.C[0]) / 2, (d.A[1] + d.C[1]) / 2], centroid: (d) => [d.n - d.n / 3], normal: (d) => [d.n[0] * d.B[0] + d.n[1] * d.B[1]], foot: (d) => [Math.abs(cross(sub(d.Q, d.p), d.u)) / len(d.u)],
  coordNormal: (d) => [(d.c - d.n[0]) / d.n[1] - d.c / d.n[1]], coordDir: (d) => [(d.c - d.n[0]) / d.n[1] - d.c / d.n[1]], slopeDir: (d) => [0, d.q], circle: (d) => [d.r], tangent: (d) => [d.B[0] * (d.B[0] - d.m[0]) + d.B[1] * (d.B[1] - d.m[1])],
  free: (d) => [Math.abs(d.pull[0]) * 10], tip: (d) => [Math.acos(Math.abs(d.x) / d.r) * 180 / Math.PI], dv: (d) => [(d.w[0] - d.v[0]) / d.t, (d.w[1] - d.v[1]) / d.t], momentum: (d) => [0, 1].map((i) => (d.a[i] + d.b[i] - d.c[i]) / d.m), stick: (d) => [0, 1].map((i) => (d.m[0] * d.v[0][i] + d.m[1] * d.v[1][i]) / (d.m[0] + d.m[1])),
  throwV: (d) => [(d.v[1] * 5) / 10], throwPos: (d) => [d.v[0], d.v[1] - 10 * d.t], reflect: (d) => [90 - Math.atan(Math.abs(d.i[1] / d.i[0])) * 180 / Math.PI], balance: (d) => [10 * Math.sqrt(d.F.reduce((s, f) => s + f[0], 0) ** 2 + d.F.reduce((s, f) => s + f[1], 0) ** 2)],
  incline: (d) => { const a = Math.atan(Math.abs(d.dn[1] / d.dn[0])); return [10 * d.W * (d.press ? Math.cos(a) : Math.sin(a))]; }, dot: (d) => [d.k > 0 ? 0 : d.k === 0 ? 1 : 2],
};

export default exercise({
  id: 'route', name: 'Vector route', icon: 'next', blurb: 'Reach the goal using only the given vectors',
  bank: {
    'mathematik-01-2': [lgs],
    'mathematik-65-1': [sumTap, diffTap, scaleTap, lcWalk], 'mathematik-65-2': [lcWalk, lcDouble, lcGuess, collinear, scaleTap], 'mathematik-65-3': [connVec, pointFrom, fourth, sumTap],
    'mathematik-67-1': [basis, basisGuess, collinear, lcGuess], 'mathematik-67-2': [onb, perpTap, basisGuess], 'mathematik-67-3': [perpTap, dotTap, rightAngle],
    'mathematik-68-1': [midpoint, mirror, centroid], 'mathematik-68-2': [lenTap, connVec, sumTap], 'mathematik-69-1': [perpTap, dotTap, rightAngle],
    'mathematik-73-1': [l2, g2, paramTap, slopeDir], 'mathematik-73-2': [normalTap, coordDir], 'mathematik-74-2': [cross2, l2, collinear], 'mathematik-75-2': [foot],
    'mathematik-76-1': [circle], 'mathematik-76-2': [tangentDir], 'mathematik-82-1': [l3, g3, l2, paramTap], 'mathematik-82-2': [planeWalk, planeGuess], 'mathematik-83-1': [axis3], 'mathematik-83-2': [trace3], 'mathematik-84-1': [l3, g3, cross2], 'mathematik-84-2': [pierce3, planeWalk],
    'physik-05-1': [moveTap, moveWhen, vSum], 'physik-05-2': [dvTap], 'physik-05-3': [vSum, tipFromLength, diffTap, connVec], 'physik-08-1': [circV], 'physik-10-1': [resultant, b2, b3], 'physik-10-2': [b2, newton], 'physik-10-3': [incline, tipFromLength],
    'physik-11-2': [freeBody, incline], 'physik-12-1': [b2, b3, freeBody], 'physik-12-2': [incline], 'physik-13-1': [newton], 'physik-13-2': [circV], 'physik-33-1': [coulomb], 'physik-34-1': [fieldSum], 'physik-42-1': [wire], 'physik-45-1': [reflect],
    'sf-physik-am-06-1': [reflect], 'sf-physik-am-07-3': [momentum, stick], 'sf-physik-am-08-1': [throwV, throwPos, tipFromLength], 'sf-physik-am-08-2': [circV], 'sf-physik-am-08-3': [vSum, tipFromLength, incline, resultant, dvTap], 'sf-physik-am-10-2': [massCentre], 'sf-physik-am-10-4': [dotTap, perpTap],
    'sf-physik-am-16-1': [fieldSum], 'sf-physik-am-19-2': [lor], 'sf-physik-am-19-3': [wire], 'sf-physik-am-48-1': [lgs],
  },

  play(stage, t, ctx) { (t.kind === 'tap' ? playTap : playWalk)(stage, t, ctx); },

  verify(t) {
    const bad = [], d = t.d, say = (x) => bad.push(`${t.type}: ${x} ${JSON.stringify(d)}`), text = JSON.stringify(t);
    if (/NaN|undefined|Infinity|--|\+-|ß/.test(text.replace(/"hint":null/, ''))) say('odd text');
    if (t.ask?.f?.some((f) => !Number.isFinite(f.v)) || big(t.box, 14)) say('bad number or box');
    if (t.kind === 'tap') {
      let n = 0;
      for (let x = t.box[0][0]; x <= t.box[0][1]; x++) for (let y = t.box[1][0]; y <= t.box[1][1]; y++) { const q = [x, y], w = sub(q, t.from), yes = (t.ok.p || !zero(w)) && TRUE[t.type](d, q, w); if (yes) n++; if (yes !== accepts(t, q)) { say(`${q} judged wrongly`); break; } }
      if (!n || (t.ok.p && n !== 1) || !accepts(t, t.sol) || !inBox(t.box, t.sol)) say(`${n} solutions`);
      if (t.near?.some((x) => eq(x.p, t.sol))) say('hint for a mistake sits on the solution');
      const want = ASK[t.type]?.(d), got = t.ask?.pick ? [t.ask.v] : t.ask?.f.map((f) => f.v); if (want && got && !eq(want, got)) say(`question ${got} should be ${want}`);
      return bad;
    }
    if (!inBox(t.box, t.start) || !inBox(t.box, t.target)) say('outside the grid');
    // where do the steps lead? Solve again with Cramer or by trying every whole combination
    const from = d.p || d.a?.length === t.start.length && t.type === 'space' && d.a || t.start.map(() => 0), dirs = t.vecs.map((v) => v.v), goal = t.type === 'space' ? add(d.a, d.k) : d.z || d.q;
    if (!eq(from, t.start)) say('wrong start');
    const hit = (q) => (t.type === 'cross' ? close(cross(sub(q, d.q), d.v), 0) : t.type === 'pierce' ? dot(d.n, q) === d.c : eq(q, goal));
    const m = t.kind === 'predict' ? 0.5 : 1, r = dirs.length > 2 ? 4 : 8, ways = [], rec = (i, k, q) => { if (i === dirs.length) { if (hit(q)) ways.push(k); return; } for (let x = -r; x <= r; x += m) rec(i + 1, [...k, x], add(q, mul(x, dirs[i]))); }; rec(0, [], from);
    if (!!ways.length !== t.reach) say(`reach ${t.reach} but ${ways.length} ways`);
    if (!t.reach) { // not even with fractions
      if (t.type === 'pierce' ? dot(d.n, d.u) : t.type === 'cross' ? cross(d.u, d.v) : t.type === 'plane' ? !dot(cr3(d.u, d.v), sub(d.q, d.p)) : t.type === 'line' ? !cr(sub(d.q, d.p), d.u) : cross(d.a, d.b) || !cross(d.z, d.a)) say('reachable after all');
      if (t.ask?.f?.[0].l === '\\lambda') { const j = d.u.findIndex(Boolean); if (!close(d.p[j] + t.ask.f[0].v * d.u[j], d.q[j])) say('question'); }
    } else {
      if (t.type !== 'collinear' && ways.length !== 1) say('several answers'); if (!ways.some((k) => eq(k, t.k))) say(`k ${t.k}`); if (!eq(comb(t.start, t.vecs, t.k), t.target)) say('k misses the target');
      if (t.kind === 'walk') { const s = shortest(t), low = Math.min(...ways.map((k) => k.reduce((a, x) => a + Math.abs(x), 0))); if (s?.length !== low || low < 1) say(`shortest ${s?.length} instead of ${low}`); }
      if (t.type === 'cross' && !eq(add(d.q, mul(t.ask.f[0].v, d.v)), t.target)) say('question');
      if (t.type === 'pierce' && !eq(t.ask.f.map((f) => f.v), t.target)) say('question');
      if (t.type === 'line' && t.ask && !eq(mul(0.5, add(t.ask.f.map((f) => f.v), d.q)), d.p)) say('question');
    }
    if (t.type === 'collinear' && !eq(mul(t.ask.f[0].v, d.a), d.b)) say('question');
    return bad;
  },
});
/** not collinear? (2 or 3 components) */
function cr(a, b) { return a.length === 3 ? !zero(cr3(a, b)) : cross(a, b) !== 0; }
