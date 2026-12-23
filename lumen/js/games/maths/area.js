// Area fields: multiply, factorise, split probabilities and add up areas by filling in rectangles, field by field.
import { exercise, h, rich, tex, R, C, plus, poly, frac, gcd, num, exprTex, same, plane } from './kit.js';
import { readExpr, evaluate, numbersMatch } from '../../math/expr.js';

/* Three kinds of tasks, all { goal, end, final? }:
   grid   cols/rows: edges as typed text; cells[row][col]; askC/askR: edges you write; cells are 'ask' (default), 'given' or 'live' (row · column, shown as you type)
          free: 'product' = any edges whose product is `expr`; 'factor' = take out the largest common factor
   prob   the unit square: cols [{ head, w, cells: [{ cap, share, v, given? }] }]
   graph  areas in a diagram: pieces [{ n, say, poly: corners, v }] and lines (corner points) or curves (coefficients)
   final  { do, label, ans, unit?, round? }: the last question, once every field is right */
const n6 = (v) => +(+v).toFixed(6);
/** Keeps «?» and «v-t-» in one piece with their formula at the end of a line */
const say = (s) => rich(s.split('$').map((x, i, all) => (i % 2 ? x + (/^[?.,:](\s|$)/.test(all[i + 1] || '') ? `\\text{${all[i + 1][0]}}` : '') : i ? x.replace(/^[?.,:](?=\s|$)/, '') : x)).join('$'));
const T = (v) => num(v).replace(',', '{,}').replace('−', '-');
const U = (v, u) => `$${T(v)}\\,\\mathrm{${u}}$`;
const br = (s) => (/^\(.*\)$/.test(s) ? s : `(${s})`);

/* ---------------- multiply brackets ---------------- */
const mulT = (cols, rows, expr, end, extra = {}) => ({
  kind: 'grid', goal: 'Multipliziere aus. Jedes Feld ist Zeile mal Spalte.', expr, cols, rows,
  cells: rows.map((r) => cols.map((c) => mono(r, c))), final: { do: 'Zähle alle Felder zusammen', label: '', ans: expand(cols, rows) }, end, ...extra,
});
const brackets = () => {
  const a = R.pick([1, 1, 2, 3]), b = R.int(-7, 7, 0), c = R.int(-7, 7, 0), m = b + a * c;
  if (!m) return brackets();
  return mulT([poly([a, 0]), String(b)], ['x', String(c)], `(x${plus(c)})(${poly([a, b])})`, `Zwei Felder enthalten $x$. Zusammen geben sie $${poly([m, 0])}$.`);
};
const binom = () => {
  const a = R.int(1, 4), b = R.int(1, 6) * R.pick([1, -1]), g = [poly([a, 0]), String(b)];
  if (gcd(a, b) > 1) return binom();
  return mulT(g, g, `(${poly([a, b])})^2`, `Die beiden gleichen Felder sind der Mittelterm $2ab$: $${exprTex(poly([2 * a * b, 0]))}$. Ohne sie stimmt das Quadrat nicht.`);
};
const binomXY = () => {
  const a = R.int(2, 5), b = R.int(2, 5, a) * R.pick([1, -1]), Y = `${b}y`;
  if (gcd(a, b) > 1) return binomXY();
  return { ...mulT([`${a}x`, Y], [`${a}x`, Y], `(${a}x${plus(b)}y)^2`, `Das gemischte Feld kommt zweimal vor. Das ist der Mittelterm $2ab$.`),
    cells: [[`${a * a}x^2`, `${a * b}xy`], [`${a * b}xy`, `${b * b}y^2`]], final: { do: 'Zähle alle Felder zusammen', label: '', ans: `${a * a}x^2${plus(2 * a * b)}xy+${b * b}y^2` } };
};
const third = () => {
  const a = R.int(1, 5), b = R.int(2, 9);
  if (gcd(a, b) > 1) return third();
  return mulT([poly([a, 0]), String(-b)], [poly([a, 0]), String(b)], `(${poly([a, b])})(${poly([a, -b])})`, 'Die beiden mittleren Felder heben sich auf. Darum hat die 3. binomische Formel nur zwei Glieder.');
};
const threeByTwo = () => {
  const a = R.int(1, 2), b = R.int(-5, 5, 0), c = R.int(-6, 6, 0), d = R.int(-4, 4, 0);
  return mulT([poly([a, 0, 0]), poly([b, 0]), String(c)], ['x', String(d)], `(x${plus(d)})(${poly([a, b, c])})`, 'Sechs Felder: Jedes Glied der einen Klammer trifft jedes Glied der anderen.');
};
const hSquare = () => {
  const x = R.int(2, 9), s = R.pick([1, -1]), n = x * s;
  return { ...mulT([String(n), 'h'], [String(n), 'h'], `(${n}+h)^2`, `Für $h \\to 0$ bleibt $f'(${n}) = ${2 * n}$ übrig.`), goal: `Leite $f(x) = x^2$ an der Stelle $x_0 = ${n}$ mit der h-Methode ab. Zuerst brauchst du $f(${n}+h)$.`,
    cells: [[String(n * n), `${n}h`], [`${n}h`, 'h^2']], final: { do: `Setze die Felder ein, kürze und lass $h$ noch stehen`, label: `\\frac{(${n}+h)^2 - ${n * n}}{h} =`, ans: `${2 * n}+h`, quot: n * n } };
};
const hCube = () => {
  const n = R.int(1, 5);
  return { ...mulT([String(n * n), `${2 * n}h`, 'h^2'], [String(n), 'h'], `(${n}+h)(${n * n}+${2 * n}h+h^2)`, `Zieh $${n ** 3}$ ab, teile durch $h$ und lass $h \\to 0$ gehen: $f'(${n}) = ${3 * n * n}$ für $f(x) = x^3$.`), goal: `Für die Ableitung von $x^3$ bei $x_0 = ${n}$ brauchst du $(${n}+h)^3$. $(${n}+h)^2$ ist schon ausgerechnet und steht oben.`,
    cells: [[String(n ** 3), `${2 * n * n}h`, `${n}h^2`.replace(/^1h/, 'h')], [`${n * n}h`.replace(/^1h/, 'h'), `${2 * n}h^2`, 'h^3']], final: { do: 'Zähle alle Felder zusammen', label: '', ans: `${n ** 3}+${3 * n * n}h+${3 * n}h^2+h^3` } };
};
const dot = () => {
  const a = R.int(2, 5), b = R.int(2, 5), s = R.int(-a * b + 1, a * b - 1, 0), k = R.int(1, 3), l = R.int(-3, 3, 0), m = R.int(1, 3), n = R.int(-3, 3, 0);
  const v = (c, w, first) => `${c < 0 ? '-' : first ? '' : '+'}${Math.abs(c) === 1 ? '' : Math.abs(c)}\\vec ${w}`, cells = [[k * m * a * a, l * m * s], [k * n * s, l * n * b * b]];
  return { kind: 'grid', goal: `Gegeben: $|\\vec a| = ${a}$, $|\\vec b| = ${b}$ und $\\vec a \\cdot \\vec b = ${s}$. Schreibe in jedes Feld die Zahl, die das Skalarprodukt ergibt.`, show: `(${v(m, 'a', 1)}${v(n, 'b')}) \\cdot (${v(k, 'a', 1)}${v(l, 'b')})`,
    cols: [String(k), String(l)], rows: [String(m), String(n)], texC: [v(k, 'a', 1), v(l, 'b', 1)], texR: [v(m, 'a', 1), v(n, 'b', 1)], data: [a, b, s], cells: cells.map((r) => r.map(String)),
    final: { do: 'Zähle die vier Felder zusammen', label: '', ans: String(cells.flat().reduce((p, q) => p + q)) }, end: 'Skalarprodukte multiplizierst du aus wie Klammern. Dabei ist $\\vec a \\cdot \\vec a = |\\vec a|^2$.' };
};
const interest = () => {
  const K = R.pick([1000, 2000, 3000, 5000, 8000]), p = R.int(2, 6), q = p / 100, z = K * q;
  return { kind: 'grid', goal: `${K} Franken liegen zwei Jahre zu ${p} % Zins. Oben stehen das Kapital und der Zins vom ersten Jahr. Was wird im zweiten Jahr daraus?`, cols: [String(K), String(z)], rows: ['1', String(q)], money: true,
    cells: [[String(K), String(z)], [String(z), String(n6(z * q))]], final: { do: 'Zähle alle Felder zusammen: So viel ist es nach zwei Jahren', label: 'K_2 =', unit: 'Fr.', ans: String(n6(K + 2 * z + z * q)) }, end: `Das kleine Feld unten rechts ist der Zins auf dem Zins: ${num(z * q)} Fr. Darum heisst es Zinseszins.` };
};

/* ---------------- backwards: find the edges ---------------- */
const backT = (cols, rows, target, o) => ({ kind: 'grid', goal: 'Rückwärts: Welche Kanten passen zu dieser Fläche? Die Felder füllen sich, während du schreibst.', expr: target, cols, rows, cells: rows.map((r) => cols.map((c) => mono(r, c))), modes: rows.map(() => cols.map(() => 'live')), askC: [0, 1], askR: [0, 1], free: 'product', ...o });
const vieta = () => {
  const a = R.int(-8, 8, 0), b = R.int(-8, 8, 0, a, -a);
  return backT(['x', String(a)], ['x', String(b)], poly([1, a + b, a * b]), { end: `Die zwei Zahlen haben die Summe ${num(a + b)} und das Produkt ${num(a * b)}. Die Nullstellen sind $x = ${-a}$ und $x = ${-b}$.` });
};
const vietaA = () => {
  const m = R.int(2, 4), a = R.int(-6, 6, 0), b = R.int(-5, 5, 0), s = a + m * b;
  if (gcd(m, a) > 1 || !s) return vietaA();
  return backT([poly([m, 0]), String(a)], ['x', String(b)], poly([m, s, a * b]), { end: `Unten rechts muss ${num(a * b)} stehen, und die beiden $x$-Felder müssen zusammen $${poly([s, 0])}$ geben.` });
};
const squareBack = () => {
  const a = R.int(1, 5), b = R.int(1, 7) * R.pick([1, -1]);
  if (gcd(a, b) > 1) return squareBack();
  const g = [poly([a, 0]), String(b)];
  return backT(g, g, poly([a * a, 2 * a * b, b * b]), { askC: [1, 1], askR: [1, 1], end: `Oben und links steht dasselbe, also ist es ein Quadrat: $(${poly([a, b])})^2$.` });
};
const diffBack = () => {
  const a = R.int(1, 5), b = R.int(2, 9);
  if (gcd(a, b) > 1) return diffBack();
  return backT([poly([a, 0]), String(b)], [poly([a, 0]), String(-b)], poly([a * a, 0, -b * b]), { askC: [1, 1], askR: [1, 1], end: 'Die mittleren Felder müssen sich aufheben. Darum haben die beiden Zahlen verschiedene Vorzeichen.' });
};
const factorOut = () => {
  const g = R.int(2, 7), k = R.int(1, 2), three = R.pick([0, 1]), a = R.int(1, 5), b = R.int(-7, 7, 0), c = R.int(-7, 7, 0);
  if (gcd(gcd(a, b), three ? c : 0) > 1) return factorOut();
  const cols = three ? [poly([a, 0, 0]), poly([b, 0]), String(c)] : [poly([a, 0]), String(b)], row = poly([g, ...Array(k).fill(0)]);
  return { kind: 'grid', goal: 'Klammere so viel wie möglich aus. Links kommt der gemeinsame Faktor hin, oben der Rest der Felder.', expr: poly([...(three ? [a, b, c] : [a, b]).map((v) => v * g), ...Array(k).fill(0)]), cols, rows: [row], cells: [cols.map((c2) => mono(row, c2))], modes: [cols.map(() => 'given')],
    askC: cols.map(() => 1), askR: [1], free: 'factor', end: `${g} ist der grösste gemeinsame Teiler der Zahlen, und $${poly([1, ...Array(k).fill(0)])}$ steckt in jedem Glied.` };
};
const division = () => {
  const r = R.int(-4, 4, 0), b = R.int(-5, 5, 0), c = R.int(-6, 6, 0);
  return backT(['x^2', poly([b, 0]), String(c)], ['x', String(-r)], poly([1, b - r, c - r * b, -r * c]), { askC: [1, 1, 1], askR: [0, 0], goal: `$x = ${r}$ ist eine Nullstelle, also ist das Polynom durch $(x${plus(-r)})$ teilbar. Finde den anderen Faktor: Schreibe oben Glied für Glied hin.`, end: 'Polynomdivision als Fläche: Von links nach rechts legt jedes Feld fest, was im nächsten noch fehlt.' });
};
const complete = () => {
  const p = R.int(-7, 7, 0), r = R.int(1, 8), d = r * r - p * p;
  if (!d) return complete();
  return { kind: 'grid', goal: `Löse $${exprTex(poly([1, 2 * p, -d]))} = 0$ mit quadratischer Ergänzung. Verteile $${poly([2 * p, 0])}$ auf zwei gleiche Felder. Welche Ecke fehlt dem Quadrat?`, show: `${exprTex(poly([1, 2 * p, 0]))} = ${d}`,
    ...sq(p), final: { do: `Zähle die Ecke auf beiden Seiten dazu. Was steht dann rechts?`, label: `(x${plus(p)})^2 =`, ans: String(r * r) }, data: [1, 2 * p, -d], end: `Jetzt ziehst du die Wurzel: $x = ${-p} \\pm ${r}$, also $x = ${r - p}$ oder $x = ${-r - p}$.` };
};
const sq = (p) => ({ cols: ['x', String(p)], rows: ['x', String(p)], cells: [['x^2', poly([p, 0])], [poly([p, 0]), String(p * p)]], modes: [['given', 'live'], ['live', 'ask']], askC: [0, 1], askR: [0, 1], square: poly([2 * p, 0]) });
const circle = () => {
  const p = R.int(-6, 6, 0), q = R.int(-5, 5, 0), r = R.int(2, 8), c = p * p + q * q - r * r, Q = `y^2${plus(2 * q)}y`;
  if (!c) return circle();
  return { kind: 'grid', goal: `Wo liegt der Mittelpunkt, wie gross ist der Radius? Ergänze zuerst den $x$-Teil $${poly([1, 2 * p, 0])}$ zu einem Quadrat.`, show: `${exprTex(`x^2+${Q}${plus(2 * p)}x${plus(c)}`)} = 0`,
    ...sq(p), final: { do: `Ergänze $${exprTex(Q)}$ gleich im Kopf und bring alle Zahlen nach rechts. Wie gross ist $r^2$?`, label: 'r^2 =', ans: String(r * r) }, data: [1, 2 * p, c, 2 * q], end: `$(x${plus(p)})^2 + (y${plus(q)})^2 = ${r * r}$: Mittelpunkt $M(${-p}|${-q})$, Radius $r = ${r}$. Achte auf die umgekehrten Vorzeichen.` };
};

/* ---------------- probabilities as areas of the unit square ---------------- */
const P = (s) => `P(${s})`, bar = (s) => `\\bar ${s}`;
const STORY = [
  ['R', 'B', (p, q, r) => `Mit Wahrscheinlichkeit ${p} regnet es ($R$). Bei Regen nimmst du mit ${q} den Bus ($B$), sonst nur mit ${r}.`, [0.2, 0.3, 0.4, 0.6], [0.7, 0.8, 0.9], [0.1, 0.2, 0.3]],
  ['M', 'D', (p, q, r) => `Maschine $M$ stellt den Anteil ${p} aller Schrauben her, eine alte Maschine den Rest. Defekt ($D$) ist bei $M$ der Anteil ${q}, bei der alten ${r}.`, [0.6, 0.7, 0.8], [0.02, 0.04, 0.05], [0.1, 0.15, 0.2]],
  ['T', 'S', (p, q, r) => `Vor einem Spiel trainiert das Team mit Wahrscheinlichkeit ${p} ($T$). Dann siegt es ($S$) mit ${q}, ohne Training mit ${r}.`, [0.5, 0.6, 0.7, 0.8], [0.6, 0.7, 0.8], [0.2, 0.3, 0.4]],
  ['K', 'T', (p, q, r) => `Krank ($K$) ist der Anteil ${p} einer Gruppe. Der Test ($T$: positiv) schlägt bei Kranken mit ${q} an, bei Gesunden fälschlich mit ${r}.`, [0.05, 0.1, 0.2], [0.8, 0.9, 0.95], [0.05, 0.1, 0.2]],
  ['V', 'G', (p, q, r) => `Du lernst mit Wahrscheinlichkeit ${p} für den Test vor ($V$). Dann gelingt er ($G$) mit ${q}, sonst mit ${r}.`, [0.4, 0.5, 0.6, 0.7], [0.8, 0.9], [0.3, 0.4, 0.5]],
];
const twoStage = (ask) => () => {
  const [B, A, text, ps, qs, rs] = R.pick(STORY), p = R.pick(ps), q = R.pick(qs), r = R.pick(rs), v = [p * q, p * (1 - q), (1 - p) * r, (1 - p) * (1 - r)].map(n6), tot = n6(v[0] + v[2]);
  const col = (b, w, s, x, y) => ({ head: `${P(b)} = ${T(n6(w))}`, w, cells: [{ cap: `P_{${b}}(${A}) = ${T(s)}`, share: s, v: x }, { cap: `P_{${b}}(${bar(A)}) = ${T(n6(1 - s))}`, share: n6(1 - s), v: y }] });
  return { kind: 'prob', data: [p, q, r], ask, goal: `${text(num(p), num(q), num(r))} Das ganze Quadrat hat die Fläche 1. Wie gross ist jedes Feld?`, cols: [col(B, p, q, v[0], v[1]), col(bar(B), 1 - p, r, v[2], v[3])],
    final: ask === 'total' ? { do: `Wie gross ist $${P(A)}$ insgesamt?`, label: `${P(A)} =`, ans: String(tot) }
      : { do: `$${A}$ ist eingetreten. Wie wahrscheinlich ist dann $${B}$? Als Bruch oder auf zwei Stellen gerundet`, label: `P_{${A}}(${B}) =`, ans: `${v[0]}/${tot}`, round: true },
    end: ask === 'total' ? `Totale Wahrscheinlichkeit: Du zählst die beiden Felder mit $${A}$ zusammen, $${T(v[0])} + ${T(v[2])} = ${T(tot)}$.` : `Das neue Ganze sind nur noch die Felder mit $${A}$: $\\frac{${T(v[0])}}{${T(v[0])} + ${T(v[2])}} \\approx ${T(+(v[0] / tot).toFixed(3))}$.` };
};
const total = twoStage('total'), inverse = twoStage('cond');
const urn = () => {
  const r = R.int(2, 6), b = R.int(2, 6), n = r + b, mix = R.pick([true, false]), f = (x, y) => `\\frac{${x}}{${y}}`, v = [r * (r - 1), r * b, b * r, b * (b - 1)], N = n * (n - 1);
  const col = (name, k, a, c, x, y) => ({ head: `\\text{1. ${name}: }${f(k, n)}`, w: k / n, cells: [{ cap: `\\text{2. rot: }${f(a, n - 1)}`, share: a / (n - 1), v: x / N, src: `${x}/${N}` }, { cap: `\\text{2. blau: }${f(c, n - 1)}`, share: c / (n - 1), v: y / N, src: `${y}/${N}` }] });
  return { kind: 'prob', round: true, data: [r, b, mix], goal: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Du ziehst zwei ohne Zurücklegen. Wie wahrscheinlich ist jedes Feld? Brüche sind hier am einfachsten.`, cols: [col('rot', r, r - 1, b, v[0], v[1]), col('blau', b, r, b - 1, v[2], v[3])],
    final: { do: mix ? 'Wie wahrscheinlich sind zwei verschiedene Farben?' : 'Wie wahrscheinlich sind zwei gleiche Farben?', label: 'P =', ans: mix ? `${v[1] + v[2]}/${N}` : `${v[0] + v[3]}/${N}`, round: true }, end: 'Entlang eines Pfades multiplizierst du, das ist ein Feld. Verschiedene Pfade zählst du zusammen.' };
};
const PAIRS = [['A', 'B', 'Die Ereignisse $A$ und $B$'], ['L', 'M', 'Der Lift läuft ($L$) und die Mensa ist offen ($M$). Diese Ereignisse'], ['Z', 'S', 'Der Zug ist pünktlich ($Z$) und die Sonne scheint ($S$). Diese Ereignisse'], ['X', 'Y', 'Die Ereignisse $X$ und $Y$']];
const indep = () => {
  const [A, B, who] = R.pick(PAIRS), p = R.int(1, 9, 5) / 10, q = R.int(1, 9, 5) / 10, v = [[p * q, (1 - p) * q], [p * (1 - q), (1 - p) * (1 - q)]].map((r) => r.map(n6)), or = R.pick([true, false]);
  return { kind: 'grid', num: true, goal: `${who} sind unabhängig, $${P(A)} = ${T(p)}$ und $${P(B)} = ${T(q)}$. Ergänze die Kanten und alle Felder.`, cols: [String(p), String(n6(1 - p))], rows: [String(q), String(n6(1 - q))], capC: [A, bar(A)], capR: [B, bar(B)], askC: [0, 1], askR: [0, 1], cells: v.map((r) => r.map(String)), data: [p, q, or],
    final: { do: or ? `Wie wahrscheinlich ist $${A}$ oder $${B}$ (oder beide)?` : `Wie wahrscheinlich ist genau eines von $${A}$ und $${B}$?`, label: or ? `${P(`${A} \\cup ${B}`)} =` : 'P =', ans: String(n6(or ? 1 - v[1][1] : v[0][1] + v[1][0])) }, end: or ? 'Drei Felder gehören dazu. Schneller geht es über das vierte: $1$ minus das Feld, in dem keines eintritt.' : 'Nur die zwei Felder zählen, in denen das eine eintritt und das andere nicht.' };
};
const union = () => {
  const [A, B] = R.pick(PAIRS), v = [R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(1, 7)].map((x) => x * 5); v[3] = 100 - v[0] - v[1] - v[2];
  if (v[3] < 5 || v[3] > 50) return union();
  const [ab, a, b, o] = v.map((x) => x / 100), pa = n6(ab + a), pb = n6(ab + b);
  return { kind: 'prob', data: [pa, pb, ab], goal: `Bekannt sind $${P(A)} = ${T(pa)}$, $${P(B)} = ${T(pb)}$ und $${P(`${A} \\cap ${B}`)} = ${T(ab)}$. Das ganze Quadrat hat die Fläche 1. Fülle die drei leeren Felder.`,
    cols: [{ head: `${P(A)} = ${T(pa)}`, w: pa, cells: [{ cap: `${A} \\cap ${B}`, share: ab / pa, v: ab, given: true }, { cap: `${A} \\cap ${bar(B)}`, share: a / pa, v: a }] }, { head: `${P(bar(A))}`, w: 1 - pa, cells: [{ cap: `${bar(A)} \\cap ${B}`, share: b / (1 - pa), v: b }, { cap: `${bar(A)} \\cap ${bar(B)}`, share: o / (1 - pa), v: o }] }],
    final: { do: `Wie gross ist $${P(`${A} \\cup ${B}`)}$?`, label: `${P(`${A} \\cup ${B}`)} =`, ans: String(n6(ab + a + b)) }, end: `$${T(pa)} + ${T(pb)}$ zählt das Feld $${A} \\cap ${B}$ doppelt. Darum ziehst du es einmal ab.` };
};
const TABLES = [['S', 'B', 'Von 100 Lernenden', 'treiben # Sport', 'haben # ein Velo'], ['K', 'D', 'Von 100 Gästen', 'trinken # Kaffee', 'essen # Dessert'], ['F', 'H', 'Von 100 Familien', 'haben # ein Auto', 'haben # einen Hund'], ['G', 'L', 'Von 100 Personen', 'tragen # eine Brille', 'schreiben # mit links']];
const table = () => {
  const [A, B, who, a, b] = R.pick(TABLES), n = R.int(3, 7, 5) * 10, x = R.int(1, n / 5 - 1) * 5, y = R.int(1, (100 - n) / 5 - 1) * 5, first = R.pick([true, false]);
  const cell = (cap, v, w, given) => ({ cap, v, share: v / w, given });
  return { kind: 'prob', count: true, data: [n, x, y, first], goal: `${who} ${a.replace('#', n)} ($${A}$). Von diesen ${n} ${b.replace('#', x)} ($${B}$), von den übrigen ${100 - n} sind es ${y}. Wie viele gehören in die leeren Felder?`,
    cols: [{ head: `${A}\\text{: }${n}`, w: n / 100, cells: [cell(`${A} \\cap ${B}`, x, n, true), cell(`${A} \\cap ${bar(B)}`, n - x, n)] }, { head: `${bar(A)}\\text{: }${100 - n}`, w: 1 - n / 100, cells: [cell(`${bar(A)} \\cap ${B}`, y, 100 - n, true), cell(`${bar(A)} \\cap ${bar(B)}`, 100 - n - y, 100 - n)] }],
    final: { do: `Wie gross ist $${first ? `P_{${A}}(${B})` : `P_{${B}}(${A})`}$? Als Bruch oder auf zwei Stellen gerundet`, label: `${first ? `P_{${A}}(${B})` : `P_{${B}}(${A})`} =`, ans: first ? `${x}/${n}` : `${x}/${x + y}`, round: true },
    end: first ? `Die Bedingung $${A}$ ist das neue Ganze: ${x} von ${n}.` : `Die Bedingung $${B}$ ist das neue Ganze: ${x} von ${x} + ${y}.` };
};

/* ---------------- areas in a diagram ---------------- */
const rect = (n, a, b, y, low = 0) => ({ n, say: 'Rechteck', poly: [[a, low], [b, low], [b, y], [a, y]], v: n6((b - a) * (y - low)) });
const tri = (n, p, q, r) => ({ n, say: 'Dreieck', poly: [p, q, r], v: n6(Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2) });
const minus = (p) => ({ ...p, v: -p.v, neg: true });
const G = (goal, axes, pieces, fin, end, o = {}) => ({ kind: 'graph', goal, axes, pieces, final: { w: pieces.map(() => 1), ...fin }, end, ...o });
const trip = () => {
  const v = R.int(2, 6) * 2, a = R.int(1, 4), b = a + R.int(2, 5), c = b + R.int(1, 4), s = v * (a / 2 + b - a + (c - b) / 2);
  return G('Ein Velo beschleunigt, fährt gleichmässig und bremst bis zum Stillstand. Wie weit kommt es in jedem Abschnitt?', { x: c, y: v, gy: 2, xn: 't in s', yn: 'v in m/s', u: 'm' }, [tri('A', [0, 0], [a, 0], [a, v]), rect('B', a, b, v), tri('C', [b, 0], [c, 0], [b, v])], { do: 'Wie lang ist der ganze Weg?', label: 's =', unit: 'm', ans: String(n6(s)) }, 'Die Fläche unter dem $v$-$t$-Graphen ist der Weg, auch wenn sich das Tempo ändert.', { lines: [[[0, 0], [a, v], [b, v], [c, 0]]] });
};
const v0at = () => {
  const v0 = R.int(1, 4) * 2, a = R.int(1, 3), t = R.int(1, 3) * 2, v = v0 + a * t;
  return G(`Ein Auto fährt mit ${U(v0, 'm/s')} und beschleunigt dann ${t} Sekunden lang gleichmässig mit ${U(a, 'm/s^2')}. Welchen Weg zeigt jedes Feld?`, { x: t, y: v, gy: 2, xn: 't in s', yn: 'v in m/s', u: 'm' }, [rect('A', 0, t, v0), tri('B', [0, v0], [t, v0], [t, v])], { do: 'Wie weit fährt das Auto in dieser Zeit?', label: 's =', unit: 'm', ans: String(n6(v0 * t + a * t * t / 2)) }, 'Das Rechteck ist $v_0 \\cdot t$, das Dreieck ist $\\frac{1}{2} a t^2$. Zusammen ist das die Formel für den Weg.', { lines: [[[0, v0], [t, v]]] });
};
const steps = (goal, end, o) => () => {
  const g = o.gy, y1 = R.int(1, 6) * g, y2 = R.int(1, 6, y1 / g) * g, a = R.int(1, 4), b = a + R.int(2, 5, a), A = y1 * a + y2 * (b - a), mean = o.mean && A % b === 0 && a !== b - a;
  return G(goal, { x: b, y: Math.max(y1, y2), gy: g, xn: o.xn, yn: o.yn, u: o.u }, [rect('A', 0, a, y1), rect('B', a, b, y2)], mean ? { do: 'Wie gross ist die mittlere Geschwindigkeit über die ganze Zeit?', label: '\\bar v =', unit: 'm/s', ans: String(A / b), w: [1 / b, 1 / b] } : { do: o.q, label: `${o.s} =`, unit: o.u, ans: String(A) }, mean ? `Ganzer Weg durch ganze Zeit: $\\frac{${A}}{${b}} = ${A / b}$. Der Mittelwert der beiden Tempi wäre hier falsch.` : end, { lines: [[[0, y1], [a, y1]], [[a, y2], [b, y2]]] });
};
const walk = steps('Jemand geht zuerst mit einem Tempo, dann mit einem anderen. Welcher Weg steckt in jedem Rechteck?', 'Bei konstantem Tempo ist der Weg $s = v \\cdot t$, also ein Rechteck im $v$-$t$-Diagramm.', { gy: 1, xn: 't in s', yn: 'v in m/s', u: 'm', q: 'Wie lang ist der ganze Weg?', s: 's', mean: true });
const push = steps('Du schiebst eine Kiste. Ab der gestrichelten Stelle ist der Boden anders und die Kraft ändert sich. Welche Arbeit steckt in jedem Rechteck?', 'Bei konstanter Kraft ist die Arbeit $W = F \\cdot s$, also ein Rechteck im $F$-$s$-Diagramm.', { gy: 20, xn: 's in m', yn: 'F in N', u: 'J', q: 'Wie gross ist die ganze Arbeit?', s: 'W' });
const powerT = steps('Ein Motor läuft mit zwei verschiedenen Leistungen. Welche Energie wird in jedem Abschnitt umgewandelt?', 'Leistung mal Zeit ist Energie: $W = P \\cdot t$. Im $P\\text{-}t$-Diagramm ist das die Fläche.', { gy: 100, xn: 't in s', yn: 'P in W', u: 'J', q: 'Wie viel Energie ist es insgesamt?', s: 'W' });
const back = () => {
  const v = R.int(1, 5), w = R.int(1, 5), a = R.int(2, 5), b = a + R.int(2, 5);
  if (v * a === w * (b - a)) return back();
  const s = v * a - w * (b - a);
  return G('Ein Roboter fährt vorwärts und dann rückwärts. Gib den Weg in jedem Feld mit Vorzeichen an.', { x: b, y: v, low: -w, xn: 't in s', yn: 'v in m/s', u: 'm' }, [rect('A', 0, a, v), minus(rect('B', a, b, 0, -w))], { do: 'Wie weit ist er am Ende vom Start entfernt? Vorwärts zählt positiv', label: '\\Delta s =', unit: 'm', ans: String(s) }, `Flächen unter der Achse zählen negativ. Gefahren ist er trotzdem $${v * a} + ${w * (b - a)} = ${v * a + w * (b - a)}\\,\\mathrm{m}$.`, { lines: [[[0, v], [a, v]], [[a, -w], [b, -w]]] });
};
const kick = () => {
  const F = R.int(2, 6) * 10, a = R.int(1, 3), b = a + R.int(1, 3), p = F * b / 2, m = R.pick([2, 4, 5, 10].filter((k) => p % k === 0).concat(1));
  if (m === 1 || F * a % 2) return kick();
  return G(`Eine Kraft auf einen ruhenden Wagen mit ${U(m, 'kg')} steigt an und nimmt wieder ab. Welche Impulsänderung steckt in jedem Dreieck?`, { x: b, y: F, gy: 10, xn: 't in s', yn: 'F in N', u: 'N·s' }, [tri('A', [0, 0], [a, 0], [a, F]), tri('B', [a, 0], [b, 0], [a, F])], { do: `Der ganze Impuls ist die Summe. Wie schnell ist der Wagen am Ende?`, label: 'v =', unit: 'm/s', ans: String(n6(p / m)), w: [1 / m, 1 / m] }, `Die Fläche im $F$-$t$-Diagramm ist $\\Delta p = ${T(p)}\\,\\mathrm{N\\,s}$. Geteilt durch die Masse gibt das die Geschwindigkeit.`, { lines: [[[0, 0], [a, F], [b, 0]]] });
};
const charge = () => {
  const I = R.int(1, 5) * 2, a = R.int(2, 5), b = a + R.int(1, 4);
  return G('Ein Strom fliesst zuerst konstant und nimmt dann gleichmässig auf null ab. Welche Ladung steckt in jedem Feld?', { x: b, y: I, gy: 2, xn: 't in s', yn: 'I in A', u: 'C' }, [rect('A', 0, a, I), tri('B', [a, 0], [b, 0], [a, I])], { do: 'Welche Ladung fliesst insgesamt?', label: 'Q =', unit: 'C', ans: String(I * a + I * (b - a) / 2) }, 'Strom mal Zeit ist Ladung: $1\\,\\mathrm{A \\cdot s} = 1\\,\\mathrm{C}$. Darum ist die Fläche unter dem $I$-$t$-Graphen die Ladung.', { lines: [[[0, I], [a, I], [b, 0]]] });
};
const springT = () => {
  const D = R.pick([100, 200, 300, 400, 500]), i = R.int(1, 3), j = i + R.int(1, 3), a = i / 10, b = j / 10, F = (s) => n6(D * s);
  return G(`Eine Feder mit $D = ${D}\\,\\mathrm{N/m}$ ist schon ${U(a, 'm')} gedehnt (Feld A). Du dehnst sie weiter bis ${U(b, 'm')} (Felder B und C). Welche Arbeit steckt in jedem Feld?`, { x: b, y: F(b), gx: 0.1, gy: D / 10, xn: 's in m', yn: 'F in N', u: 'J' }, [tri('A', [0, 0], [a, 0], [a, F(a)]), rect('B', a, b, F(a)), tri('C', [a, F(a)], [b, F(a)], [b, F(b)])], { do: `Welche Arbeit brauchst du für das Weiterdehnen von ${U(a, 'm')} auf ${U(b, 'm')}?`, label: 'W =', unit: 'J', ans: String(n6(D * (b * b - a * a) / 2)), w: [0, 1, 1] }, `Kontrolle: $\\frac{1}{2} D s_2^2 - \\frac{1}{2} D s_1^2 = ${T(n6(D * b * b / 2))} - ${T(n6(D * a * a / 2))}$. Die Kraft wächst, darum kostet jeder weitere Zentimeter mehr.`, { lines: [[[0, 0], [b, F(b)]]] });
};
const pvWork = () => {
  const p = R.int(3, 6) * 100, q = R.int(1, p / 100 - 1) * 100, a = R.int(1, 2), b = a + R.int(1, 3), c = b + R.int(1, 3);
  return G('Ein Gas dehnt sich zuerst bei konstantem Druck aus, danach sinkt der Druck gleichmässig. Welche Arbeit steckt in jedem Feld? Praktisch: $1\\,\\mathrm{kPa} \\cdot 1\\,\\mathrm{L} = 1\\,\\mathrm{J}$.', { x: c, y: p, gy: 100, xn: 'V in L', yn: 'p in kPa', u: 'J' }, [rect('A', a, b, p), rect('B', b, c, q), tri('C', [b, q], [c, q], [b, p])], { do: 'Wie viel Arbeit verrichtet das Gas insgesamt?', label: 'W =', unit: 'J', ans: String(p * (b - a) + (p + q) / 2 * (c - b)) }, 'Die Volumenarbeit ist die Fläche unter der Kurve im $p$-$V$-Diagramm, auch wenn der Druck nicht konstant ist.', { lines: [[[a, p], [b, p], [c, q]]] });
};
const pvCycle = () => {
  const q = R.int(1, 2) * 100, p = q + R.int(1, 4) * 100, a = R.int(1, 2), b = a + R.int(1, 4), W = (p - q) * (b - a), eta = R.pick([10, 20, 25, 40]), Q = W * 100 / eta;
  return G(`Kreisprozess: Das Gas dehnt sich bei ${U(p, 'kPa')} aus und gibt A und B als Arbeit ab. Beim Zusammendrücken bei ${U(q, 'kPa')} bekommt es B zurück. Wie gross sind die Felder? $1\\,\\mathrm{kPa} \\cdot 1\\,\\mathrm{L} = 1\\,\\mathrm{J}$.`, { x: b, y: p, gy: 100, xn: 'V in L', yn: 'p in kPa', u: 'J' }, [rect('A', a, b, p, q), rect('B', a, b, q)], { do: `Pro Umlauf nimmt das Gas ${U(Q, 'J')} Wärme auf. Wie gross ist der Wirkungsgrad in Prozent?`, label: '\\eta =', unit: '%', ans: String(eta), w: [100 / Q, 0] }, `Nutzarbeit ist nur, was die Linie einschliesst: $\\eta = \\frac{${W}}{${Q}} = ${T(eta / 100)}$. Feld B geht wieder ins Gas zurück.`, { lines: [[[a, q], [a, p], [b, p], [b, q], [a, q]]] });
};
const riemann = () => {
  const up = R.pick([true, false]), n = R.int(3, 4), w = R.pick([1, 0.5]), kind = R.int(0, 2), a = kind === 2 ? 0 : R.int(0, 1), c = R.int(1, 3), k = kind === 0 ? [1, 0, c] : kind === 1 ? [2, c] : [-1, 0, 17], f = (x) => evaluate(readExpr(poly(k)), { x }), b = a + n * w;
  const xs = Array.from({ length: n }, (_, i) => a + i * w), high = up !== (kind === 2); // which edge of the strip sets the height
  const ps = xs.map((x, i) => rect('ABCD'[i], x, x + w, f(high ? x + w : x))), m = Math.max(f(a), f(b));
  return G(`$f(x) = ${exprTex(poly(k))}$ von ${a} bis ${num(b)}, ${n} Streifen mit der Breite ${num(w)}. Bestimme die Rechtecke der ${up ? 'Obersumme' : 'Untersumme'}. Die Höhen rechnest du mit $f(x)$ aus.`, { x: b, y: m, gx: w, gy: m > 12 ? 4 : 2, xn: 'x', yn: 'y', u: '' }, ps, { do: `Wie gross ist die ${up ? 'Obersumme' : 'Untersumme'}?`, label: `${up ? 'O' : 'U'}_${n} =`, ans: String(n6(ps.reduce((s, p) => s + p.v, 0))) }, `Das Integral ist etwas ${up ? 'kleiner' : 'grösser'}. Mit schmaleren Streifen kommst du ihm immer näher.`, { curves: [k], sum: [up, n, a, b] });
};
const signed = () => {
  const m = R.pick([1, 2, -1, -2]), z = R.int(-1, 3), a = z - R.int(1, 4), b = z + R.int(1, 4), q = -m * z, L = (b - z) * (b - z) * m / 2, K = -(z - a) * (z - a) * m / 2;
  if (z - a === b - z) return signed();
  const T1 = tri('A', [a, 0], [z, 0], [a, m * (a - z)]), T2 = tri('B', [z, 0], [b, 0], [b, m * (b - z)]);
  return G(`Bestimme $\\int_{${a}}^{${b}} (${poly([m, q])})\\,dx$ ohne Stammfunktion. Gib jedes Dreieck mit Vorzeichen an.`, { x: b, x0: Math.min(a, 0), y: Math.max(m * (a - z), m * (b - z)), low: Math.min(m * (a - z), m * (b - z)), xn: 'x', yn: 'y', u: '' }, m > 0 ? [minus(T1), T2] : [T1, minus(T2)], { do: 'Wie gross ist das Integral?', label: '\\int =', ans: String(n6(L + K)) }, 'Das Integral ist die orientierte Fläche: Unter der $x$-Achse zählt sie negativ. Mit $F(b) - F(a)$ kommt dasselbe heraus.', { curves: [[m, q]], from: a, to: b });
};
const trapez = () => {
  const m = R.int(1, 3), q = R.int(1, 4), a = R.int(0, 2), b = a + R.int(2, 4), lo = m * a + q, hi = m * b + q;
  return G(`Bestimme $\\int_{${a}}^{${b}} (${poly([m, q])})\\,dx$ als Fläche: unten ein Rechteck, darüber ein Dreieck.`, { x: b, y: hi, gy: hi > 10 ? 2 : 1, xn: 'x', yn: 'y', u: '' }, [rect('A', a, b, lo), tri('B', [a, lo], [b, lo], [b, hi])], { do: 'Wie gross ist das Integral?', label: '\\int =', ans: String(n6((lo + hi) / 2 * (b - a))) }, `Mit dem Hauptsatz: $F(x) = ${m === 2 ? '' : m === 1 ? '\\frac{1}{2}' : '\\frac{3}{2}'}x^2 + ${q === 1 ? '' : q}x$ und $F(${b}) - F(${a})$ geben dasselbe.`, { curves: [[m, q]] });
};
const between = () => {
  const s = R.int(1, 4), a = s - R.int(1, s), b = s + R.int(1, 4), m = R.pick([1, 2]), n = R.pick([0, -1]), y = R.int(3, 6), f = (x) => m * (x - s) + y, g = (x) => n * (x - s) + y, all = [f(a), f(b), g(a), g(b)];
  if (Math.min(...all) < 0 || s - a === b - s) return between();
  const F = [m, y - m * s], H = [n, y - n * s], p = [tri('A', [s, y], [a, f(a)], [a, g(a)]), tri('B', [s, y], [b, f(b)], [b, g(b)])];
  return G(`Wie gross ist die Fläche zwischen $f(x) = ${poly(F)}$ und $g(x) = ${poly(H)}$ von $x = ${a}$ bis $x = ${b}$? Bestimme zuerst die beiden Dreiecke.`, { x: b, y: Math.max(...all), gy: Math.max(...all) > 10 ? 2 : 1, xn: 'x', yn: 'y', u: '' }, p, { do: 'Wie gross ist die ganze Fläche?', label: 'A =', ans: String(n6(p[0].v + p[1].v)) }, `Bei $x = ${s}$ schneiden sich die Graphen, dort musst du aufteilen. Ein einziges Integral über $f - g$ gäbe nur $${T(Math.abs(p[1].v - p[0].v))}$.`, { curves: [F, H], names: ['f', 'g'] });
};
const HIST = [['Alter von Badegästen', 'Jahre', 'Personen', 10], ['Wartezeit am Schalter', 'Minuten', 'Personen', 2], ['Gewicht von Paketen', 'kg', 'Pakete', 2], ['Schulweg', 'Minuten', 'Lernende', 5]];
const histo = () => {
  const [what, u, who, k] = R.pick(HIST), w = R.shuffle([1, 2, R.int(1, 3)]), e = [0, w[0], w[0] + w[1], w[0] + w[1] + w[2]].map((x) => x * k), hs = R.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3);
  if (w[0] === w[1] && w[1] === w[2]) return histo();
  const ps = hs.map((y, i) => rect('ABC'[i], e[i], e[i + 1], y)), N = ps.reduce((s, p) => s + p.v, 0), i = R.int(0, 2), share = ps[i].v / N, ask = Math.abs(share * 100 - Math.round(share * 100)) < 1e-9;
  return G(`Histogramm: ${what} in ${u === 'kg' ? 'kg' : { Jahre: 'Jahren', Minuten: 'Minuten' }[u]}. Die Höhe ist die Häufigkeitsdichte. Wie viele ${who} sind in jeder Klasse?`, { x: e[3], y: Math.max(...hs), gx: k, xn: u, yn: 'Dichte', u: '' }, ps, ask ? { do: `Welcher Anteil aller ${who} gehört zur Klasse ${ps[i].n}? In Prozent`, label: `f_${ps[i].n} =`, unit: '%', ans: String(Math.round(share * 100)), share: i } : { do: `Wie viele ${who} sind es insgesamt?`, label: 'N =', ans: String(N) }, 'Die Anzahl ist die Fläche, also Höhe mal Breite. Ein hohes, schmales Rechteck kann weniger zählen als ein flaches, breites.', { bars: true });
};

/* ---------------- reading fields ---------------- */
/** Single term → [coefficient, power of x], or null */
function term(src, v = 'x') {
  try {
    const t = readExpr(src), f = (x) => evaluate(t, { [v]: x }), c = f(1), k = c ? Math.round(Math.log2(f(2) / c)) : 0;
    return Number.isFinite(c) && [2, 3, -1.5].every((x) => Math.abs(f(x) - c * x ** k) < 1e-6 * Math.max(1, Math.abs(f(x)))) ? [c, k] : null;
  } catch { return null; }
}
const coef = (c) => { const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 100].find((q) => Math.abs(c * q - Math.round(c * q)) < 1e-9); return d ? [Math.round(c * d), d] : [n6(c), 1]; };
/** [coefficient, power] as typed text; fractions keep their bracket */
const write = ([c, k]) => { const [n, d] = coef(c); return d === 1 ? poly([n, ...Array(k).fill(0)]) : k ? `${n < 0 ? '-' : ''}(${frac(Math.abs(n), d)})${poly([1, ...Array(k).fill(0)])}` : frac(n, d); };
function mono(r, c) { const a = term(r), b = term(c); return a && b ? write([a[0] * b[0], a[1] + b[1]]) : ''; }
function expand(cols, rows) {
  const s = {}; for (const r of rows) for (const c of cols) { const a = term(r), b = term(c); if (!a || !b) return null; const k = a[1] + b[1]; if (k < 0) return null; s[k] = (s[k] || 0) + a[0] * b[0]; }
  return Object.keys(s).sort((a, b) => b - a).filter((k) => Math.abs(s[k]) > 1e-9).map((k) => write([s[k], +k])).reduce((t, x) => t + (t && x[0] !== '-' ? '+' : '') + x, '') || '0';
}
/** The terms of a sum as { 'x²-part': coefficient }, or null when it isn't tidy yet (brackets, 2x·x, like terms not joined) */
function tidy(ast) {
  const out = {}; let ok = true;
  const walk = (n, s) => {
    if (n.t === 'bin' && (n.op === '+' || n.op === '-')) { walk(n.a, s); walk(n.b, n.op === '-' ? -s : s); return; }
    if (n.t === 'neg') return walk(n.a, -s);
    const vars = {}; let nums = 0, div = false;
    const leaf = (m) => {
      if (m.t === 'num') nums++;
      else if (m.t === 'var') { if (vars[m.n]) ok = false; vars[m.n] ||= 1; }
      else if (m.t === 'neg') leaf(m.a);
      else if (m.t === 'bin' && m.op === '^' && m.a.t === 'var' && m.b.t === 'num') { if (vars[m.a.n]) ok = false; vars[m.a.n] = m.b.v; }
      else if (m.t === 'bin' && (m.op === '*' || m.op === '/')) { div ||= m.op === '/'; leaf(m.a); leaf(m.b); } else ok = false;
    };
    leaf(n);
    const key = Object.keys(vars).sort().map((v) => v + (vars[v] === 1 ? '' : `^${vars[v]}`)).join('');
    if (nums > (div ? 2 : 1) || key in out) ok = false;
    out[key] = s * evaluate(n, Object.fromEntries(Object.keys(vars).map((v) => [v, 1])));
  };
  walk(ast, 1);
  return ok ? out : null;
}
const clean = (s) => String(s).trim().replace(/(\d)\s*%/g, '$1/100').replace(/['’](?=\d{3})/g, '').replace(/^\s*[a-zA-Z]\s*=\s*/, '');
/** What was typed: 'empty', 'unread', 'right', 'long' (right, not simplified) or 'wrong' */
function judge(src, want, { alg, round }) {
  if (!src.trim()) return 'empty';
  try {
    const t = readExpr(clean(src));
    if (same(t, want)) return alg && !tidy(t) ? 'long' : 'right';
    if (!alg && !Number.isFinite(evaluate(t))) return 'unread';
    return round && numbersMatch(clean(src), evaluate(t), evaluate(readExpr(want))) ? 'right' : 'wrong';
  } catch { return 'unread'; }
}
const flipped = (src, want) => { try { return same(`-(${clean(src)})`, want) && !same(want, '0'); } catch { return false; } };

/* ---------------- drawing ---------------- */
const TINT = 'color-mix(in oklab, var(--good) 34%, var(--card))';
const tile = { background: 'var(--card)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '.3rem', padding: '.45rem .3rem', minWidth: 0, transition: 'background .2s' };
const small = (t) => h('div', { style: { fontSize: '.8rem', color: 'var(--muted)', whiteSpace: 'nowrap' } }, tex(t));

const sums = [brackets, binom, binomXY, third], area = [riemann, trapez, signed];
export default exercise({
  id: 'area', name: 'Area fields', icon: 'gap', blurb: 'Multiply by filling in rectangles',
  bank: {
    'mathematik-02-1': [complete], 'mathematik-02-2': [complete, vieta], 'mathematik-04-1': [factorOut, squareBack, diffBack, ...sums], 'mathematik-04-2': [vieta, vietaA, squareBack, diffBack], 'mathematik-06-1': [division, threeByTwo, vieta],
    'mathematik-36-1': [hSquare, hCube], 'mathematik-49-1': area, 'mathematik-49-2': [riemann], 'mathematik-51-2': [trapez, signed], 'mathematik-53-1': [between], 'mathematik-67-3': [dot], 'mathematik-69-1': [dot], 'mathematik-76-1': [circle], 'mathematik-97-2': [histo],
    'mathematik-102-1': [union], 'mathematik-102-2': [indep], 'mathematik-104-1': [table, inverse, union], 'mathematik-104-2': [total, inverse], 'mathematik-106-1': [urn, total],
    'physik-06-2': [trip, v0at, back, walk], 'physik-07-1': [walk, back], 'physik-07-2': [v0at, trip], 'physik-14-1': [kick], 'physik-15-1': [push, springT], 'physik-16-1': [springT], 'physik-18-1': [powerT], 'physik-28-3': [pvWork, pvCycle], 'physik-37-1': [charge],
    'sf-physik-am-08-4': [trip, v0at, back, walk], 'sf-physik-am-09-1': [springT, push], 'sf-physik-am-10-3': [...area, springT, trip], 'sf-physik-am-14-1': [pvWork], 'sf-physik-am-36-1': [histo], 'sf-physik-am-40-1': [interest], 'sf-physik-am-44-1': [division, threeByTwo],
  },

  play(stage, t, ctx) {
    const letters = [...new Set((`${t.expr || ''}${t.kind === 'grid' && t.square ? 'x' : ''}`).match(/[a-z]/g) || [])].sort((a, b) => 'xyh'.indexOf(a) - 'xyh'.indexOf(b)), alg = letters.length > 0;
    const fields = []; // { want, el, box, hint, edge?, val }
    let last = null, over = false, redraw = () => {};
    const make = (want, label, hint, o = {}) => {
      const f = { want: String(want), hint, val: '', ...o };
      f.el = h('input', { class: 'input math-field', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: false, inputmode: alg ? 'text' : 'decimal', enterkeyhint: 'next', placeholder: '?', 'aria-label': label,
        style: { textAlign: 'center', padding: '.3rem .15rem', minHeight: '44px', width: '100%', maxWidth: o.wide ? 'none' : '8rem' } });
      f.el.addEventListener('focus', () => { last = f.el; });
      f.el.addEventListener('input', () => { f.el.style.borderColor = ''; f.val = f.el.value; update(); });
      f.el.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const n = !o.final && fields.find((x) => !x.el.value.trim()); if (n) n.el.focus(); else check(); });
      return f;
    };
    const field = (...a) => { const f = make(...a); fields.push(f); return f; };
    const state = (f) => judge(f.val, f.want, { alg, round: t.round });
    const fixed = (f) => f.box.replaceChildren(...[...f.box.childNodes].map((n) => (n === f.el ? h('div', { style: { minHeight: '44px', display: 'grid', placeItems: 'center', fontSize: '1.1rem', maxWidth: '100%', overflowX: 'auto' } }, tex(show(f.val))) : n)));
    const show = (s) => exprTex(clean(s));
    const paint = (box, good) => { box.style.background = good ? TINT : ''; if (!good && box.dataset.tile) box.style.background = 'var(--card)'; };

    /* the board */
    const board = h('div'), live = h('p', { class: 'small muted', style: { margin: '.6rem 0 0', minHeight: '1.6em' } });
    const E = { cols: [], rows: [] }; // the edge fields (or their fixed text)
    if (t.kind === 'grid') {
      const nc = t.cols.length, wide = t.askR?.some(Boolean), numeric = t.num, left = wide ? (numeric ? 78 : 66) : 40 + (t.money || t.texR ? 14 : 0);
      const w = (s) => { if (numeric) return Math.min(0.62, Math.max(0.38, +s)) * 10; const [c, k] = term(s) || [1, 1]; return t.money ? (Math.abs(c) > 500 ? 3 : 2) : k ? 3 : 2 + Math.min(1, Math.abs(c) / 9); };
      const edge = (side, s, i, ask, name) => {
        const box = h('div', { style: { ...tile, background: '', padding: ask ? '.15rem' : 0, gap: '.1rem', fontSize: '1.1rem' } }), cap = (side === 'cols' ? t.capC : t.capR)?.[i], tx = (side === 'cols' ? t.texC : t.texR)?.[i];
        if (cap) box.append(small(`P(${cap})`));
        if (ask) { const f = field(s, `${name} ${i + 1}`, 'edge', { edge: side, i }); f.box = box; box.append(f.el); E[side].push(f); } else { box.append(tex(tx || exprTex(s))); E[side].push({ val: s, want: s, box }); }
        return box;
      };
      const heads = t.cols.map((s, i) => edge('cols', s, i, t.askC?.[i], 'top edge')), out = [h('span'), ...heads];
      t.rows.forEach((r, j) => {
        out.push(edge('rows', r, j, t.askR?.[j], 'left edge'));
        t.cols.forEach((c, i) => {
          const box = h('div', { 'data-tile': 1, style: tile }), mode = t.modes?.[j]?.[i] || 'ask', H = numeric ? w(r) * 19 : 84 + (w(r) - 2) * 20;
          box.style.minHeight = `${Math.round(Math.max(74, H))}px`;
          if (mode === 'ask') { const lab = (s, x) => (x ? x : exprTex(s)); const f = field(t.cells[j][i], `field row ${j + 1}, column ${i + 1}`, t.square ? 'The corner is its top edge times its left edge. A square of a number is never negative.' : `Look at row $${lab(r, t.texR?.[j])}$ times column $${lab(c, t.texC?.[i])}$.`, { cell: [j, i] }); f.box = box; box.append(f.el); (E.asked ||= []).push(f); }
          else { const v = h('div', { style: { fontSize: '1.15rem' } }, mode === 'given' ? tex(exprTex(t.cells[j][i])) : ''); box.append(v); (E.live ||= []).push({ box, v, i, j, mode }); }
          out.push(box);
        });
      });
      board.append(h('div', { style: { display: 'grid', gridTemplateColumns: `${left}px ${t.cols.map((c) => `minmax(${nc > 2 ? 60 : 90}px, ${w(c).toFixed(2)}fr)`).join(' ')}`, gap: '4px', maxWidth: '460px', margin: '0 auto' } }, out));
      if (t.free === 'product') board.append(live);
    } else if (t.kind === 'prob') {
      const cl = (x) => Math.min(0.62, Math.max(0.38, x));
      board.append(h('div', { style: { display: 'grid', gridTemplateColumns: t.cols.map((c) => `minmax(0, ${cl(c.w).toFixed(3)}fr)`).join(' '), gap: '4px', maxWidth: '460px', margin: '0 auto' } }, t.cols.map((c, i) => h('div', { style: { minWidth: 0 } },
        h('div', { style: { textAlign: 'center', minHeight: '2.4rem', display: 'grid', placeItems: 'center' } }, tex(c.head)),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } }, c.cells.map((k, j) => {
          const box = h('div', { 'data-tile': 1, style: { ...tile, height: `${Math.round(Math.min(0.68, Math.max(0.32, k.share)) * 270)}px` } }, small(k.cap));
          if (k.given) box.append(h('div', { style: { fontSize: '1.15rem', minHeight: '44px', display: 'grid', placeItems: 'center' } }, tex(T(k.v))));
          else { const f = field(k.src || k.v, `field column ${i + 1}, row ${j + 1}`, t.count || t.cols[0].cells[0].given ? `Look at the field $${k.cap}$: ${t.count ? 'both fields of a column add up to its number at the top' : 'subtract the known field from the whole'}.` : `The field with $${k.cap}$ is its width times its height.`); f.box = box; box.append(f.el); }
          return box;
        }))))));
    } else {
      const A = t.axes, gx = A.gx || 1, gy = A.gy || 1, x0 = A.x0 || 0;
      const p = plane({ x: [x0 < 0 ? x0 - gx / 2 : 0, A.x + (A.x - x0) * (A.xn.length > 6 ? 0.24 : A.xn.length > 1 ? 0.17 : 0.09)], y: [A.low ? A.low - gy * 0.6 : 0, A.y + gy * 0.9], height: 260, grid: gx, gridY: gy, xName: A.xn, yName: A.yn, label: `diagram with ${t.pieces.length} areas` });
      const from = Math.min(...t.pieces.flatMap((q) => q.poly.map((a) => a[0])));
      const f = (k) => (x) => k.reduce((s, c) => s * x + c, 0);
      redraw = () => {
        p.clear();
        t.pieces.forEach((q, i) => {
          const ok = state(fields[i]) === 'right', c = ok ? 'g' : 'ab'[i % 2];
          p.area(q.poly, { c, o: ok ? 0.42 : 0.24 });
          q.poly.forEach((a, k) => p.line(a, q.poly[(k + 1) % q.poly.length], { c, w: 1.2 }));
        });
        (t.lines || []).forEach((l, i) => { l.slice(1).forEach((b, k) => p.line(l[k], b, { c: 't', w: 3 })); if (i) { const e = t.lines[i - 1].at(-1); p.line(e, l[0], { c: 'm', w: 1.5, dash: true }); } });
        (t.curves || []).forEach((k, i) => { p.fn(f(k), { c: i ? 'c' : 't', w: 3, from: Math.max(from - gx / 2, x0 < 0 ? x0 - gx / 2 : 0), to: A.x + gx / 2 }); });
        if (t.names) t.names.forEach((n, i) => { const k = t.curves[i], y = f(k)(A.x + gx * 0.4); p.text(A.x + gx * 0.4, y, n, { dy: -8, c: i ? 'c' : 't', size: 15 }); });
        t.pieces.forEach((q) => { const m = [0, 1].map((k) => q.poly.reduce((s, a) => s + a[k], 0) / q.poly.length); p.text(m[0], m[1], q.n, { dy: 5, size: 15 }); });
      };
      board.append(h('div', { class: 'card', style: { padding: '.6rem .3rem' } }, p.el), h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${t.pieces.length === 4 ? 2 : t.pieces.length}, minmax(0, 1fr))`, gap: '4px', marginTop: '4px' } }, t.pieces.map((q) => {
        const area = q.say === 'Dreieck' ? 'A triangle is half of width times height' : 'A rectangle is width times height', box = h('div', { 'data-tile': 1, style: tile }, h('div', { style: { fontSize: '.85rem', color: 'var(--muted)' } }, h('b', { style: { color: 'var(--text)' } }, q.n), ` ${q.say}`));
        const f2 = field(q.v, `area ${q.n}`, `Look at field ${q.n} again. ${area}: read both from the diagram${t.curves && t.sum ? ' and $f(x)$' : ''}.`, { neg: q.neg }); f2.box = box; box.append(f2.el, A.u ? h('div', { style: { fontSize: '.8rem', color: 'var(--muted)' } }, A.u) : '');
        return box;
      })));
    }

    /* lights: a field turns green as soon as it is right */
    const vals = (side) => E[side].map((f) => (f.val === f.want ? f.want : clean(f.val)));
    const edgesRead = () => ['cols', 'rows'].every((s) => vals(s).every((v) => term(v)));
    function update() {
      if (over) return;
      if (t.free === 'factor') {
        const [r] = vals('rows'), g = t.rows[0], ok = (a, b) => { try { return same(a, b); } catch { return false; } };
        paint(E.rows[0].box, ok(r, g) || ok(`-(${r})`, g));
        t.cols.forEach((_, i) => { const good = ok(`(${r})*(${vals('cols')[i]})`, t.cells[0][i]); paint(E.cols[i].box, good); paint(E.live[i].box, good); });
      } else if (!t.free) for (const f of fields) paint(f.box, state(f) === 'right');
      if (E.live && t.free !== 'factor') {
        const got = {}, want = t.expr ? tidy(readExpr(t.expr)) : null, C2 = vals('cols'), R2 = vals('rows'), key = (k) => (k ? (k > 1 ? `x^${k}` : 'x') : '');
        const now = E.live.map((l) => { const a = term(C2[l.i]), b = term(R2[l.j]); return a && b ? [a[0] * b[0], a[1] + b[1]] : null; });
        E.live.forEach((l, n) => { const k = term(t.cells[l.j][l.i])[1]; (got[k] ||= []).push(now[n]); });
        E.live.forEach((l, n) => {
          const k = term(t.cells[l.j][l.i])[1], all = got[k];
          if (l.mode === 'live') l.v.replaceChildren(now[n] ? tex(exprTex(write([n6(now[n][0]), Math.max(0, now[n][1])]))) : h('span', { class: 'faint' }, '·'));
          paint(l.box, l.mode === 'given' || (want ? all.every((m) => m && m[1] === k) && Math.abs(all.reduce((s, m) => s + m[0], 0) - (want[key(k)] || 0)) < 1e-7 : now[n] && same(write(now[n]), t.cells[l.j][l.i])));
        });
        if (t.free === 'product') { const e = edgesRead() && expand(C2, R2); live.replaceChildren(rich(e ? `Zusammen: $${exprTex(e)}$` : 'Die Felder erscheinen, sobald beide Kanten dastehen.')); }
      }
      redraw();
    }

    /* the small key row writes into the field that has the focus */
    const press = (k) => {
      const el = last?.isConnected ? last : (fin ? fin.el : fields.find((f) => !f.val.trim()) || fields[0]).el || fin.el, a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
      el.value = el.value.slice(0, a) + k + el.value.slice(b); el.focus({ preventScroll: true }); el.setSelectionRange(a + k.length, a + k.length); el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const cubic = /\^3|\(x.*x\^2|h\^2\)/.test(`${t.expr || ''}`);
    const pad = h('div', { class: 'math-keys', style: { flexWrap: 'nowrap', gap: '4px' } }, (alg ? [...letters, '²', ...(cubic ? ['³'] : []), '+', '−', '/'] : ['+', '−', '·', '/', '(', ')']).map((k) => h('button', { type: 'button', class: 'math-key', style: { flex: '1 1 0', minWidth: 0, height: '44px' }, onpointerdown: (e) => e.preventDefault(), onclick: () => press(k) }, k)));
    const extra = h('div', { class: 'stack' }), go = h('button', { class: 'btn primary', onclick: () => check() }, 'Check'), help = h('button', { class: 'btn ghost', onclick: () => reveal() }, t.free ? 'Show me' : 'Show me one field'), row = h('div', { class: 'btn-row' }, go, help);
    const head = t.show || (t.expr && (t.free ? exprTex(t.expr) : exprTex(t.expr.replace(/^\((.*)\)\^2$/, '($1)^2'))));
    let fin = null;
    stage.replaceChildren(h('p', { class: 'ex-goal' }, say(t.goal)), head ? h('div', { style: { fontSize: '1.2rem', overflowX: 'auto', padding: '.1rem 0' } }, tex(`${head}${t.free || t.square ? '' : ' = \\;?'}`)) : '', board, extra, pad, row);
    update();

    const finish = (right, text) => { over = true; pad.remove(); row.remove(); fields.forEach((f) => f.el?.isConnected && fixed(f)); ctx.done(right, text); };
    const product = () => { const side = (s) => { const v = vals(s).map((x) => { const [c, k] = term(x); return write([c, k]); }); return v.reduce((a, b) => a + (a && b[0] !== '-' ? '+' : '') + b, ''); }; return `${br(side('rows'))}${br(side('cols'))}`; };
    const equation = () => extra.replaceChildren(h('div', { class: 'card', style: { overflowX: 'auto' } }, tex(`${exprTex(t.expr)} = ${t.free === 'factor' ? `${exprTex(vals('rows')[0])} \\,(${exprTex(product().slice(br(write(term(vals('rows')[0]))).length))})` : product().split(/(?<=\))(?=\()/).map((s) => `(${exprTex(s)})`).join('\\,')}`)));
    const solved = () => { equation(); finish(true, t.end); };
    const last2 = () => {
      const F = t.final;
      fields.forEach(fixed);
      fin = make(F.ans, 'last answer', '', { final: true, wide: true });
      fin.el.style.minHeight = '48px'; if (!alg) fin.el.style.maxWidth = '11rem';
      fin.box = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '.6rem', alignItems: 'center' } }, F.label ? h('span', { style: { fontSize: '1.1rem' } }, tex(F.label)) : '', h('div', { style: { flex: alg ? '1 1 8rem' : '0 1 11rem', minWidth: 0 } }, fin.el), F.unit ? h('span', null, F.unit) : '');
      extra.replaceChildren(h('div', { class: 'ex-do' }, h('b', null, say(/[?]$/.test(F.do) ? F.do : `${F.do}.`))), fin.box);
      last = fin.el; help.textContent = 'Show me'; fin.el.enterKeyHint = 'done'; ctx.say();
      setTimeout(() => { fin.el.focus({ preventScroll: true }); extra.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 50);
    };
    const bad = (f) => { f.el.style.borderColor = 'var(--bad)'; };

    function check() {
      if (over) return;
      if (fin) return checkFinal();
      const st = fields.map(state), un = st.indexOf('unread');
      if (un >= 0) { bad(fields[un]); return ctx.say(null, 'I can’t read one field yet. Look at the marked one.'); }
      if (t.free) return st.includes('empty') ? ctx.say(null, 'Fill in every edge first.') : checkFree();
      const wrong = fields.filter((_, i) => st[i] === 'wrong'), right = st.filter((s) => s === 'right').length;
      if (wrong.length) {
        wrong.forEach(bad); const f = wrong[0], sign = flipped(f.val, f.want);
        return ctx.slip(`${right} of ${fields.length} fields are right. ${sign ? (f.neg ? 'The size is right, but this area lies below the axis.' : 'In the marked field only the sign is off.') : f.hint === 'edge' ? (t.square ? `Both edges are equal, and the two fields together make $${t.square}$.` : 'Both edges of one side add up to 1.') : f.hint}`);
      }
      if (st.includes('long')) { bad(fields[st.indexOf('long')]); return ctx.say(null, 'Right so far. Write the marked field as one short term.'); }
      if (st.includes('empty')) return ctx.say(null, right ? `${right} of ${fields.length} fields are right. Fill in the rest.` : 'Fill in the fields first.');
      last2();
    }
    function checkFree() {
      const cv = vals('cols'), rv = vals('rows');
      if (!edgesRead()) { fields.filter((f) => !term(clean(f.val))).forEach(bad); return ctx.say(null, 'Each edge is a single term that isn’t 0.'); }
      if (t.free === 'factor') {
        const off = t.cols.findIndex((_, i) => !same(`(${rv[0]})*(${cv[i]})`, t.cells[0][i]));
        if (off >= 0) { bad(E.cols[off]); return ctx.slip(`Left edge times top edge must give the field: it doesn’t for $${exprTex(t.cells[0][off])}$ yet.`); }
        if (!same(rv[0], t.rows[0]) && !same(`-(${rv[0]})`, t.rows[0])) return ctx.say(null, 'Every field fits. Now take out the largest factor that leaves whole numbers and no fraction.');
        return solved();
      }
      const e = expand(cv, rv);
      if (e && same(e, t.expr)) {
        if (['cols', 'rows'].some((s) => vals(s).some((v, i) => term(v)[1] !== term(E[s][i].want)[1]))) return ctx.say(null, 'The product is right. Put the part with $x$ first and the number second.');
        return solved();
      }
      const a = e ? tidy(readExpr(e)) : null, w = tidy(readExpr(t.expr)), k = a && Object.keys({ ...w, ...a }).find((x) => Math.abs((a[x] || 0) - (w[x] || 0)) > 1e-7);
      fields.forEach(bad);
      return ctx.slip(a ? `The ${k ? `$${exprTex(k)}$` : 'number'} part is off: your fields give ${num(a[k] || 0)}${k ? ` times $${exprTex(k)}$` : ''}, you need ${num(w[k] || 0)}.` : 'The fields don’t add up to the polynomial above yet.');
    }
    function checkFinal() {
      const F = t.final, s = judge(F.unit === '%' ? fin.val.replace('%', '') : fin.val, F.ans, { alg: alg && /[a-z]/.test(F.ans), round: F.round });
      if (s === 'empty') return ctx.say(null, 'Write your answer first.');
      if (s === 'unread') return ctx.say(null, 'I can’t read that yet.');
      if (s === 'long') return ctx.say(null, 'Right so far. Now join the like terms and leave no brackets.');
      if (s === 'right') return finishFinal(true, t.end);
      bad(fin);
      let why = '';
      if (flipped(fin.val, F.ans)) why = 'The size is right, the sign is off.';
      else if (/[a-z]/.test(F.ans)) {
        const a = tidy(readExpr(clean(fin.val))), w = tidy(readExpr(F.ans)), k = a && Object.keys({ ...w, ...a }).find((x) => Math.abs((a[x] || 0) - (w[x] || 0)) > 1e-7);
        why = a ? `The ${k ? `$${exprTex(k)}$` : 'number'} part is off. ${F.quot ? 'Subtract first, then divide every field by $h$.' : `Which fields ${k ? `contain $${exprTex(k)}$` : 'are plain numbers'}?`}` : 'Add up all the fields and join the like terms.';
      } else if (F.unit === '%' && same(`100*(${clean(fin.val)})`, F.ans)) return ctx.say(null, 'Right as a decimal. Write it in percent.');
      else why = F.hint || (F.round ? 'Divide by the new whole: only the fields that match the condition count.' : t.square ? `The corner is $${T(+t.cells[1][1])}$. Add it on both sides${t.data.length > 3 ? ', and the one for $y$ too' : ''}.` : t.kind === 'graph' ? (F.w.some((x) => x !== 1) || F.share != null ? 'The fields are right. Read the question again: which of them count, and what do you divide by?' : 'Add up the fields with their signs.') : 'Add up the fields that belong to the question.');
      if (t.round && F.round) why = 'Which fields belong to the question? Add those up.';
      ctx.slip(why);
    }
    const finishFinal = (right, text) => { const ok = fin.val; fin.el.replaceWith(h('div', { style: { background: right ? TINT : 'var(--card)', padding: '.6rem .8rem', overflowX: 'auto' } }, tex(show(ok)))); finish(right, text); };
    function reveal() {
      if (over) return;
      ctx.slip(); ctx.say();
      if (fin) { fin.val = t.final.ans; return finishFinal(false, `This is the answer. ${t.end}`); }
      const put = (f) => { f.val = f.want; f.el.value = f.want.replace(/\./g, ',').replace(/\^2/g, '²').replace(/\^3/g, '³'); f.el.style.borderColor = ''; };
      if (t.free) { fields.forEach(put); update(); equation(); return finish(false, `These edges fit. ${t.end}`); }
      const f = fields.find((x) => state(x) !== 'right');
      if (f) put(f);
      update();
      if (!fields.some((x) => state(x) !== 'right')) last2();
    }
  },

  verify(t) {
    const bad = [], near = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)), val = (s, sc) => evaluate(readExpr(String(s)), sc), F = t.final, fin = F && !/[a-z]/.test(F.ans) ? val(F.ans) : null;
    if (/NaN|undefined|--|\+-|\+\+|Infinity/.test(JSON.stringify(t))) bad.push(`odd text ${JSON.stringify(t).match(/.{0,40}(NaN|undefined|--|\+-|\+\+|Infinity).{0,20}/)[0]}`);
    const need = (ok, text) => { if (!ok) bad.push(text); };
    if (t.kind === 'grid') {
      for (const sc of [{ x: 1.7, y: 0.6, h: -2.3 }, { x: -0.9, y: 3.1, h: 0.45 }]) {
        const sum = (l) => l.reduce((s, v) => s + val(v, sc), 0);
        if (t.texC) { // plane vectors with the given lengths and dot product
          const [a, b, s] = t.data, va = [a, 0], vb = [s / a, Math.sqrt(b * b - (s / a) ** 2)], mix = ([k, l]) => [0, 1].map((i) => k * va[i] + l * vb[i]), p = mix(t.cols.map(Number)), q = mix(t.rows.map(Number));
          need(near(p[0] * q[0] + p[1] * q[1], fin), 'dot product'); need(near(sum(t.cells.flat()), fin), 'dot fields');
        } else {
          t.rows.forEach((r, j) => t.cols.forEach((c, i) => need(near(val(r, sc) * val(c, sc), val(t.cells[j][i], sc)), `field ${j},${i}`)));
          if (t.expr) need(near(sum(t.cols) * sum(t.rows), val(t.expr, sc)), `edges do not give ${t.expr}`);
          if (t.expr && F) need(near(F.quot != null ? val(F.ans, sc) * sc.h + F.quot : val(F.ans, sc), val(t.expr, sc)), `final ${F.ans}`);
          if (t.money) need(near(+t.cols[0] * (1 + +t.rows[1]) ** 2, fin), 'interest');
        }
      }
      if (t.square) { // points on the parabola / circle must fulfil the finished form
        const [, b, c, q = 0] = t.data, k = +t.cols[1], y0 = -q / 2, disc = b * b - 4 * (c + y0 * y0 + q * y0), x = (-b + Math.sqrt(disc)) / 2;
        need(near((x + k) ** 2, fin), 'completed square');
      }
      if (t.num) { const [p, q, or] = t.data; need(near(or ? p + q - p * q : p + q - 2 * p * q, fin), 'probability'); need(near(+t.cols[0] + +t.cols[1], 1) && near(+t.rows[0] + +t.rows[1], 1), 'edges are not 1'); }
      if (t.free === 'factor') need(t.cells[0].map((s) => Math.abs(term(s)[0])).reduce(gcd) === Math.abs(term(t.rows[0])[0]) && term(t.cells[0].at(-1))[1] === term(t.rows[0])[1], 'not the largest factor');
    } else if (t.kind === 'prob') {
      const c = t.cols.map((k) => k.cells.map((x) => x.v)), all = c.flat(), whole = t.count ? 100 : 1, d = t.data;
      need(near(all.reduce((a, b) => a + b), whole), 'fields do not add up'); need(all.every((x) => x > 0), 'empty field'); t.cols.forEach((k, i) => need(near(c[i][0] + c[i][1], k.w * whole), `column ${i}`));
      t.cols.forEach((k, i) => k.cells.forEach((x, j) => need(near(x.share * (c[i][0] + c[i][1]), x.v), `share ${i},${j}`)));
      let want;
      if (t.round) { const balls = [...Array(d[0]).fill(1), ...Array(d[1]).fill(0)]; let hit = 0, n = 0; balls.forEach((a, i) => balls.forEach((b, j) => { if (i !== j) { n++; if ((a !== b) === d[2]) hit++; } })); want = hit / n; }
      else if (t.count) want = d[3] ? d[1] / d[0] : d[1] / (d[1] + d[2]);
      else if (t.ask) { const tot = d[2] + d[0] * (d[1] - d[2]); want = t.ask === 'total' ? tot : (d[0] * d[1]) / tot; } else want = d[0] + d[1] - d[2];
      need(near(want, fin), `final ${F.ans} is not ${want}`);
    } else {
      const area = t.pieces.map((p) => (p.neg ? -1 : 1) * Math.abs(p.poly.reduce((s, a, i) => { const b = p.poly[(i + 1) % p.poly.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2);
      area.forEach((a, i) => { need(near(a, t.pieces[i].v), `area ${t.pieces[i].n}`); need(Math.abs(a) > 1e-9, 'empty area'); need(!t.pieces[i].neg || t.pieces[i].poly.every((q) => q[1] <= 1e-9), 'sign'); });
      need(near(F.share != null ? (100 * area[F.share]) / area.reduce((a, b) => a + b) : area.reduce((s, a, i) => s + a * F.w[i], 0), fin), 'final');
      const fn = (k) => (x) => k.reduce((s, c) => s * x + c, 0), xs = t.pieces.flatMap((p) => p.poly.map((q) => q[0])), a = Math.min(...xs), b = Math.max(...xs), N = 6000;
      if (t.curves) {
        const [f, g] = t.curves.map(fn); let s = 0; for (let i = 0; i < N; i++) { const x = a + ((i + 0.5) * (b - a)) / N; s += (g ? Math.abs(f(x) - g(x)) : f(x)) * (b - a) / N; }
        if (t.sum) { need(t.sum[0] ? s < fin : s > fin, 'lower/upper sum on the wrong side'); t.pieces.forEach((p) => { const x = p.poly[0][0], y = p.poly[1][0], top = p.poly[2][1], v = [f(x), f((x + y) / 2), f(y)]; need(near(t.sum[0] ? Math.max(...v) : Math.min(...v), top), 'strip height'); }); } else need(Math.abs(s - fin) < 1e-4, `integral ${s} is not ${fin}`);
      }
    }
    return bad;
  },
});
