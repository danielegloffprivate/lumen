// The tasks of "area" (js/games/maths/area.js): generators per block, each call makes a task with fresh numbers.
import { R, plus, poly, frac, gcd, num, exprTex } from '../../../games/maths/kit.js';
import { readExpr, evaluate } from '../../../math/expr.js';

/* Three kinds of tasks, all { goal, end, final? }:
   grid   cols/rows: edges as typed text; cells[row][col]; askC/askR: edges you write; cells are 'ask' (default), 'given' or 'live' (row · column, shown as you type)
          free: 'product' = any edges whose product is `expr`; 'factor' = take out the largest common factor
   prob   the unit square: cols [{ head, w, cells: [{ cap, share, v, given? }] }]
   graph  areas in a diagram: pieces [{ n, say, poly: corners, v }] and lines (corner points) or curves (coefficients)
   final  { do, label, ans, unit?, round? }: the last question, once every field is right */
export const n6 = (v) => +(+v).toFixed(6);
export const T = (v) => num(v).replace(',', '{,}').replace('−', '-');
const U = (v, u) => `$${T(v)}\\,\\mathrm{${u}}$`;

/* ---------------- multiply brackets ---------------- */
const mulT = (cols, rows, expr, end, extra = {}) => ({
  kind: 'grid',
  goal: 'Multipliziere aus. Jedes Feld ist Zeile mal Spalte.',
  expr,
  cols,
  rows,
  cells: rows.map((r) => cols.map((c) => mono(r, c))),
  final: { do: 'Zähle alle Felder zusammen', label: '', ans: expand(cols, rows) },
  end,
  ...extra,
});
const brackets = () => {
  const a = R.pick([1, 1, 2, 3]),
    b = R.int(-7, 7, 0),
    c = R.int(-7, 7, 0),
    m = b + a * c;
  if (!m) return brackets();
  return mulT(
    [poly([a, 0]), String(b)],
    ['x', String(c)],
    `(x${plus(c)})(${poly([a, b])})`,
    `Zwei Felder enthalten $x$. Zusammen geben sie $${poly([m, 0])}$.`,
  );
};
const binom = () => {
  const a = R.int(1, 4),
    b = R.int(1, 6) * R.pick([1, -1]),
    g = [poly([a, 0]), String(b)];
  if (gcd(a, b) > 1) return binom();
  return mulT(
    g,
    g,
    `(${poly([a, b])})^2`,
    `Die beiden gleichen Felder sind der Mittelterm $2ab$: $${exprTex(poly([2 * a * b, 0]))}$. Ohne sie stimmt das Quadrat nicht.`,
  );
};
const binomXY = () => {
  const a = R.int(2, 5),
    b = R.int(2, 5, a) * R.pick([1, -1]),
    Y = `${b}y`;
  if (gcd(a, b) > 1) return binomXY();
  return {
    ...mulT([`${a}x`, Y], [`${a}x`, Y], `(${a}x${plus(b)}y)^2`, `Das gemischte Feld kommt zweimal vor. Das ist der Mittelterm $2ab$.`),
    cells: [
      [`${a * a}x^2`, `${a * b}xy`],
      [`${a * b}xy`, `${b * b}y^2`],
    ],
    final: { do: 'Zähle alle Felder zusammen', label: '', ans: `${a * a}x^2${plus(2 * a * b)}xy+${b * b}y^2` },
  };
};
const third = () => {
  const a = R.int(1, 5),
    b = R.int(2, 9);
  if (gcd(a, b) > 1) return third();
  return mulT(
    [poly([a, 0]), String(-b)],
    [poly([a, 0]), String(b)],
    `(${poly([a, b])})(${poly([a, -b])})`,
    'Die beiden mittleren Felder heben sich auf. Darum hat die 3. binomische Formel nur zwei Glieder.',
  );
};
const threeByTwo = () => {
  const a = R.int(1, 2),
    b = R.int(-5, 5, 0),
    c = R.int(-6, 6, 0),
    d = R.int(-4, 4, 0);
  return mulT(
    [poly([a, 0, 0]), poly([b, 0]), String(c)],
    ['x', String(d)],
    `(x${plus(d)})(${poly([a, b, c])})`,
    'Sechs Felder: Jedes Glied der einen Klammer trifft jedes Glied der anderen.',
  );
};
const hSquare = () => {
  const x = R.int(2, 9),
    s = R.pick([1, -1]),
    n = x * s;
  return {
    ...mulT([String(n), 'h'], [String(n), 'h'], `(${n}+h)^2`, `Für $h \\to 0$ bleibt $f'(${n}) = ${2 * n}$ übrig.`),
    goal: `Leite $f(x) = x^2$ an der Stelle $x_0 = ${n}$ mit der h-Methode ab. Zuerst brauchst du $f(${n}+h)$.`,
    cells: [
      [String(n * n), `${n}h`],
      [`${n}h`, 'h^2'],
    ],
    final: {
      do: `Setze die Felder ein, kürze und lass $h$ noch stehen`,
      label: `\\frac{(${n}+h)^2 - ${n * n}}{h} =`,
      ans: `${2 * n}+h`,
      quot: n * n,
    },
  };
};
const hCube = () => {
  const n = R.int(1, 5);
  return {
    ...mulT(
      [String(n * n), `${2 * n}h`, 'h^2'],
      [String(n), 'h'],
      `(${n}+h)(${n * n}+${2 * n}h+h^2)`,
      `Zieh $${n ** 3}$ ab, teile durch $h$ und lass $h \\to 0$ gehen: $f'(${n}) = ${3 * n * n}$ für $f(x) = x^3$.`,
    ),
    goal: `Für die Ableitung von $x^3$ bei $x_0 = ${n}$ brauchst du $(${n}+h)^3$. $(${n}+h)^2$ ist schon ausgerechnet und steht oben.`,
    cells: [
      [String(n ** 3), `${2 * n * n}h`, `${n}h^2`.replace(/^1h/, 'h')],
      [`${n * n}h`.replace(/^1h/, 'h'), `${2 * n}h^2`, 'h^3'],
    ],
    final: { do: 'Zähle alle Felder zusammen', label: '', ans: `${n ** 3}+${3 * n * n}h+${3 * n}h^2+h^3` },
  };
};
const dot = () => {
  const a = R.int(2, 5),
    b = R.int(2, 5),
    s = R.int(-a * b + 1, a * b - 1, 0),
    k = R.int(1, 3),
    l = R.int(-3, 3, 0),
    m = R.int(1, 3),
    n = R.int(-3, 3, 0);
  const v = (c, w, first) => `${c < 0 ? '-' : first ? '' : '+'}${Math.abs(c) === 1 ? '' : Math.abs(c)}\\vec ${w}`,
    cells = [
      [k * m * a * a, l * m * s],
      [k * n * s, l * n * b * b],
    ];
  return {
    kind: 'grid',
    goal: `Gegeben: $|\\vec a| = ${a}$, $|\\vec b| = ${b}$ und $\\vec a \\cdot \\vec b = ${s}$. Schreibe in jedes Feld die Zahl, die das Skalarprodukt ergibt.`,
    show: `(${v(m, 'a', 1)}${v(n, 'b')}) \\cdot (${v(k, 'a', 1)}${v(l, 'b')})`,
    cols: [String(k), String(l)],
    rows: [String(m), String(n)],
    texC: [v(k, 'a', 1), v(l, 'b', 1)],
    texR: [v(m, 'a', 1), v(n, 'b', 1)],
    data: [a, b, s],
    cells: cells.map((r) => r.map(String)),
    final: { do: 'Zähle die vier Felder zusammen', label: '', ans: String(cells.flat().reduce((p, q) => p + q)) },
    end: 'Skalarprodukte multiplizierst du aus wie Klammern. Dabei ist $\\vec a \\cdot \\vec a = |\\vec a|^2$.',
  };
};
const interest = () => {
  const K = R.pick([1000, 2000, 3000, 5000, 8000]),
    p = R.int(2, 6),
    q = p / 100,
    z = K * q;
  return {
    kind: 'grid',
    goal: `${K} Franken liegen zwei Jahre zu ${p} % Zins. Oben stehen das Kapital und der Zins vom ersten Jahr. Was wird im zweiten Jahr daraus?`,
    cols: [String(K), String(z)],
    rows: ['1', String(q)],
    money: true,
    cells: [
      [String(K), String(z)],
      [String(z), String(n6(z * q))],
    ],
    final: {
      do: 'Zähle alle Felder zusammen: So viel ist es nach zwei Jahren',
      label: 'K_2 =',
      unit: 'Fr.',
      ans: String(n6(K + 2 * z + z * q)),
    },
    end: `Das kleine Feld unten rechts ist der Zins auf dem Zins: ${num(z * q)} Fr. Darum heisst es Zinseszins.`,
  };
};

/* ---------------- backwards: find the edges ---------------- */
const backT = (cols, rows, target, o) => ({
  kind: 'grid',
  goal: 'Rückwärts: Welche Kanten passen zu dieser Fläche? Die Felder füllen sich, während du schreibst.',
  expr: target,
  cols,
  rows,
  cells: rows.map((r) => cols.map((c) => mono(r, c))),
  modes: rows.map(() => cols.map(() => 'live')),
  askC: [0, 1],
  askR: [0, 1],
  free: 'product',
  ...o,
});
const vieta = () => {
  const a = R.int(-8, 8, 0),
    b = R.int(-8, 8, 0, a, -a);
  return backT(['x', String(a)], ['x', String(b)], poly([1, a + b, a * b]), {
    end: `Die zwei Zahlen haben die Summe ${num(a + b)} und das Produkt ${num(a * b)}. Die Nullstellen sind $x = ${-a}$ und $x = ${-b}$.`,
  });
};
const vietaA = () => {
  const m = R.int(2, 4),
    a = R.int(-6, 6, 0),
    b = R.int(-5, 5, 0),
    s = a + m * b;
  if (gcd(m, a) > 1 || !s) return vietaA();
  return backT([poly([m, 0]), String(a)], ['x', String(b)], poly([m, s, a * b]), {
    end: `Unten rechts muss ${num(a * b)} stehen, und die beiden $x$-Felder müssen zusammen $${poly([s, 0])}$ geben.`,
  });
};
const squareBack = () => {
  const a = R.int(1, 5),
    b = R.int(1, 7) * R.pick([1, -1]);
  if (gcd(a, b) > 1) return squareBack();
  const g = [poly([a, 0]), String(b)];
  return backT(g, g, poly([a * a, 2 * a * b, b * b]), {
    askC: [1, 1],
    askR: [1, 1],
    end: `Oben und links steht dasselbe, also ist es ein Quadrat: $(${poly([a, b])})^2$.`,
  });
};
const diffBack = () => {
  const a = R.int(1, 5),
    b = R.int(2, 9);
  if (gcd(a, b) > 1) return diffBack();
  return backT([poly([a, 0]), String(b)], [poly([a, 0]), String(-b)], poly([a * a, 0, -b * b]), {
    askC: [1, 1],
    askR: [1, 1],
    end: 'Die mittleren Felder müssen sich aufheben. Darum haben die beiden Zahlen verschiedene Vorzeichen.',
  });
};
const factorOut = () => {
  const g = R.int(2, 7),
    k = R.int(1, 2),
    three = R.pick([0, 1]),
    a = R.int(1, 5),
    b = R.int(-7, 7, 0),
    c = R.int(-7, 7, 0);
  if (gcd(gcd(a, b), three ? c : 0) > 1) return factorOut();
  const cols = three ? [poly([a, 0, 0]), poly([b, 0]), String(c)] : [poly([a, 0]), String(b)],
    row = poly([g, ...Array(k).fill(0)]);
  return {
    kind: 'grid',
    goal: 'Klammere so viel wie möglich aus. Links kommt der gemeinsame Faktor hin, oben der Rest der Felder.',
    expr: poly([...(three ? [a, b, c] : [a, b]).map((v) => v * g), ...Array(k).fill(0)]),
    cols,
    rows: [row],
    cells: [cols.map((c2) => mono(row, c2))],
    modes: [cols.map(() => 'given')],
    askC: cols.map(() => 1),
    askR: [1],
    free: 'factor',
    end: `${g} ist der grösste gemeinsame Teiler der Zahlen, und $${poly([1, ...Array(k).fill(0)])}$ steckt in jedem Glied.`,
  };
};
const division = () => {
  const r = R.int(-4, 4, 0),
    b = R.int(-5, 5, 0),
    c = R.int(-6, 6, 0);
  return backT(['x^2', poly([b, 0]), String(c)], ['x', String(-r)], poly([1, b - r, c - r * b, -r * c]), {
    askC: [1, 1, 1],
    askR: [0, 0],
    goal: `$x = ${r}$ ist eine Nullstelle, also ist das Polynom durch $(x${plus(-r)})$ teilbar. Finde den anderen Faktor: Schreibe oben Glied für Glied hin.`,
    end: 'Polynomdivision als Fläche: Von links nach rechts legt jedes Feld fest, was im nächsten noch fehlt.',
  });
};
const complete = () => {
  const p = R.int(-7, 7, 0),
    r = R.int(1, 8),
    d = r * r - p * p;
  if (!d) return complete();
  return {
    kind: 'grid',
    goal: `Löse $${exprTex(poly([1, 2 * p, -d]))} = 0$ mit quadratischer Ergänzung. Verteile $${poly([2 * p, 0])}$ auf zwei gleiche Felder. Welche Ecke fehlt dem Quadrat?`,
    show: `${exprTex(poly([1, 2 * p, 0]))} = ${d}`,
    ...sq(p),
    final: { do: `Zähle die Ecke auf beiden Seiten dazu. Was steht dann rechts?`, label: `(x${plus(p)})^2 =`, ans: String(r * r) },
    data: [1, 2 * p, -d],
    end: `Jetzt ziehst du die Wurzel: $x = ${-p} \\pm ${r}$, also $x = ${r - p}$ oder $x = ${-r - p}$.`,
  };
};
const sq = (p) => ({
  cols: ['x', String(p)],
  rows: ['x', String(p)],
  cells: [
    ['x^2', poly([p, 0])],
    [poly([p, 0]), String(p * p)],
  ],
  modes: [
    ['given', 'live'],
    ['live', 'ask'],
  ],
  askC: [0, 1],
  askR: [0, 1],
  square: poly([2 * p, 0]),
});
const circle = () => {
  const p = R.int(-6, 6, 0),
    q = R.int(-5, 5, 0),
    r = R.int(2, 8),
    c = p * p + q * q - r * r,
    Q = `y^2${plus(2 * q)}y`;
  if (!c) return circle();
  return {
    kind: 'grid',
    goal: `Wo liegt der Mittelpunkt, wie gross ist der Radius? Ergänze zuerst den $x$-Teil $${poly([1, 2 * p, 0])}$ zu einem Quadrat.`,
    show: `${exprTex(`x^2+${Q}${plus(2 * p)}x${plus(c)}`)} = 0`,
    ...sq(p),
    final: {
      do: `Ergänze $${exprTex(Q)}$ gleich im Kopf und bring alle Zahlen nach rechts. Wie gross ist $r^2$?`,
      label: 'r^2 =',
      ans: String(r * r),
    },
    data: [1, 2 * p, c, 2 * q],
    end: `$(x${plus(p)})^2 + (y${plus(q)})^2 = ${r * r}$: Mittelpunkt $M(${-p}|${-q})$, Radius $r = ${r}$. Achte auf die umgekehrten Vorzeichen.`,
  };
};

/* ---------------- probabilities as areas of the unit square ---------------- */
const P = (s) => `P(${s})`,
  bar = (s) => `\\bar ${s}`;
const STORY = [
  [
    'R',
    'B',
    (p, q, r) => `Mit Wahrscheinlichkeit ${p} regnet es ($R$). Bei Regen nimmst du mit ${q} den Bus ($B$), sonst nur mit ${r}.`,
    [0.2, 0.3, 0.4, 0.6],
    [0.7, 0.8, 0.9],
    [0.1, 0.2, 0.3],
  ],
  [
    'M',
    'D',
    (p, q, r) =>
      `Maschine $M$ stellt den Anteil ${p} aller Schrauben her, eine alte Maschine den Rest. Defekt ($D$) ist bei $M$ der Anteil ${q}, bei der alten ${r}.`,
    [0.6, 0.7, 0.8],
    [0.02, 0.04, 0.05],
    [0.1, 0.15, 0.2],
  ],
  [
    'T',
    'S',
    (p, q, r) =>
      `Vor einem Spiel trainiert das Team mit Wahrscheinlichkeit ${p} ($T$). Dann siegt es ($S$) mit ${q}, ohne Training mit ${r}.`,
    [0.5, 0.6, 0.7, 0.8],
    [0.6, 0.7, 0.8],
    [0.2, 0.3, 0.4],
  ],
  [
    'K',
    'T',
    (p, q, r) =>
      `Krank ($K$) ist der Anteil ${p} einer Gruppe. Der Test ($T$: positiv) schlägt bei Kranken mit ${q} an, bei Gesunden fälschlich mit ${r}.`,
    [0.05, 0.1, 0.2],
    [0.8, 0.9, 0.95],
    [0.05, 0.1, 0.2],
  ],
  [
    'V',
    'G',
    (p, q, r) => `Du lernst mit Wahrscheinlichkeit ${p} für den Test vor ($V$). Dann gelingt er ($G$) mit ${q}, sonst mit ${r}.`,
    [0.4, 0.5, 0.6, 0.7],
    [0.8, 0.9],
    [0.3, 0.4, 0.5],
  ],
];
const twoStage = (ask) => () => {
  const [B, A, text, ps, qs, rs] = R.pick(STORY),
    p = R.pick(ps),
    q = R.pick(qs),
    r = R.pick(rs),
    v = [p * q, p * (1 - q), (1 - p) * r, (1 - p) * (1 - r)].map(n6),
    tot = n6(v[0] + v[2]);
  const col = (b, w, s, x, y) => ({
    head: `${P(b)} = ${T(n6(w))}`,
    w,
    cells: [
      { cap: `P_{${b}}(${A}) = ${T(s)}`, share: s, v: x },
      { cap: `P_{${b}}(${bar(A)}) = ${T(n6(1 - s))}`, share: n6(1 - s), v: y },
    ],
  });
  return {
    kind: 'prob',
    data: [p, q, r],
    ask,
    goal: `${text(num(p), num(q), num(r))} Das ganze Quadrat hat die Fläche 1. Wie gross ist jedes Feld?`,
    cols: [col(B, p, q, v[0], v[1]), col(bar(B), 1 - p, r, v[2], v[3])],
    final:
      ask === 'total'
        ? { do: `Wie gross ist $${P(A)}$ insgesamt?`, label: `${P(A)} =`, ans: String(tot) }
        : {
            do: `$${A}$ ist eingetreten. Wie wahrscheinlich ist dann $${B}$? Als Bruch oder auf zwei Stellen gerundet`,
            label: `P_{${A}}(${B}) =`,
            ans: `${v[0]}/${tot}`,
            round: true,
          },
    end:
      ask === 'total'
        ? `Totale Wahrscheinlichkeit: Du zählst die beiden Felder mit $${A}$ zusammen, $${T(v[0])} + ${T(v[2])} = ${T(tot)}$.`
        : `Das neue Ganze sind nur noch die Felder mit $${A}$: $\\frac{${T(v[0])}}{${T(v[0])} + ${T(v[2])}} \\approx ${T(+(v[0] / tot).toFixed(3))}$.`,
  };
};
const total = twoStage('total'),
  inverse = twoStage('cond');
const urn = () => {
  const r = R.int(2, 6),
    b = R.int(2, 6),
    n = r + b,
    mix = R.pick([true, false]),
    f = (x, y) => `\\frac{${x}}{${y}}`,
    v = [r * (r - 1), r * b, b * r, b * (b - 1)],
    N = n * (n - 1);
  const col = (name, k, a, c, x, y) => ({
    head: `\\text{1. ${name}: }${f(k, n)}`,
    w: k / n,
    cells: [
      { cap: `\\text{2. rot: }${f(a, n - 1)}`, share: a / (n - 1), v: x / N, src: `${x}/${N}` },
      { cap: `\\text{2. blau: }${f(c, n - 1)}`, share: c / (n - 1), v: y / N, src: `${y}/${N}` },
    ],
  });
  return {
    kind: 'prob',
    round: true,
    data: [r, b, mix],
    goal: `In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Du ziehst zwei ohne Zurücklegen. Wie wahrscheinlich ist jedes Feld? Brüche sind hier am einfachsten.`,
    cols: [col('rot', r, r - 1, b, v[0], v[1]), col('blau', b, r, b - 1, v[2], v[3])],
    final: {
      do: mix ? 'Wie wahrscheinlich sind zwei verschiedene Farben?' : 'Wie wahrscheinlich sind zwei gleiche Farben?',
      label: 'P =',
      ans: mix ? `${v[1] + v[2]}/${N}` : `${v[0] + v[3]}/${N}`,
      round: true,
    },
    end: 'Entlang eines Pfades multiplizierst du, das ist ein Feld. Verschiedene Pfade zählst du zusammen.',
  };
};
const PAIRS = [
  ['A', 'B', 'Die Ereignisse $A$ und $B$'],
  ['L', 'M', 'Der Lift läuft ($L$) und die Mensa ist offen ($M$). Diese Ereignisse'],
  ['Z', 'S', 'Der Zug ist pünktlich ($Z$) und die Sonne scheint ($S$). Diese Ereignisse'],
  ['X', 'Y', 'Die Ereignisse $X$ und $Y$'],
];
const indep = () => {
  const [A, B, who] = R.pick(PAIRS),
    p = R.int(1, 9, 5) / 10,
    q = R.int(1, 9, 5) / 10,
    v = [
      [p * q, (1 - p) * q],
      [p * (1 - q), (1 - p) * (1 - q)],
    ].map((r) => r.map(n6)),
    or = R.pick([true, false]);
  return {
    kind: 'grid',
    num: true,
    goal: `${who} sind unabhängig, $${P(A)} = ${T(p)}$ und $${P(B)} = ${T(q)}$. Ergänze die Kanten und alle Felder.`,
    cols: [String(p), String(n6(1 - p))],
    rows: [String(q), String(n6(1 - q))],
    capC: [A, bar(A)],
    capR: [B, bar(B)],
    askC: [0, 1],
    askR: [0, 1],
    cells: v.map((r) => r.map(String)),
    data: [p, q, or],
    final: {
      do: or ? `Wie wahrscheinlich ist $${A}$ oder $${B}$ (oder beide)?` : `Wie wahrscheinlich ist genau eines von $${A}$ und $${B}$?`,
      label: or ? `${P(`${A} \\cup ${B}`)} =` : 'P =',
      ans: String(n6(or ? 1 - v[1][1] : v[0][1] + v[1][0])),
    },
    end: or
      ? 'Drei Felder gehören dazu. Schneller geht es über das vierte: $1$ minus das Feld, in dem keines eintritt.'
      : 'Nur die zwei Felder zählen, in denen das eine eintritt und das andere nicht.',
  };
};
const union = () => {
  const [A, B] = R.pick(PAIRS),
    v = [R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(1, 7)].map((x) => x * 5);
  v[3] = 100 - v[0] - v[1] - v[2];
  if (v[3] < 5 || v[3] > 50) return union();
  const [ab, a, b, o] = v.map((x) => x / 100),
    pa = n6(ab + a),
    pb = n6(ab + b);
  return {
    kind: 'prob',
    data: [pa, pb, ab],
    goal: `Bekannt sind $${P(A)} = ${T(pa)}$, $${P(B)} = ${T(pb)}$ und $${P(`${A} \\cap ${B}`)} = ${T(ab)}$. Das ganze Quadrat hat die Fläche 1. Fülle die drei leeren Felder.`,
    cols: [
      {
        head: `${P(A)} = ${T(pa)}`,
        w: pa,
        cells: [
          { cap: `${A} \\cap ${B}`, share: ab / pa, v: ab, given: true },
          { cap: `${A} \\cap ${bar(B)}`, share: a / pa, v: a },
        ],
      },
      {
        head: `${P(bar(A))}`,
        w: 1 - pa,
        cells: [
          { cap: `${bar(A)} \\cap ${B}`, share: b / (1 - pa), v: b },
          { cap: `${bar(A)} \\cap ${bar(B)}`, share: o / (1 - pa), v: o },
        ],
      },
    ],
    final: { do: `Wie gross ist $${P(`${A} \\cup ${B}`)}$?`, label: `${P(`${A} \\cup ${B}`)} =`, ans: String(n6(ab + a + b)) },
    end: `$${T(pa)} + ${T(pb)}$ zählt das Feld $${A} \\cap ${B}$ doppelt. Darum ziehst du es einmal ab.`,
  };
};
const TABLES = [
  ['S', 'B', 'Von 100 Lernenden', 'treiben # Sport', 'haben # ein Velo'],
  ['K', 'D', 'Von 100 Gästen', 'trinken # Kaffee', 'essen # Dessert'],
  ['F', 'H', 'Von 100 Familien', 'haben # ein Auto', 'haben # einen Hund'],
  ['G', 'L', 'Von 100 Personen', 'tragen # eine Brille', 'schreiben # mit links'],
];
const table = () => {
  const [A, B, who, a, b] = R.pick(TABLES),
    n = R.int(3, 7, 5) * 10,
    x = R.int(1, n / 5 - 1) * 5,
    y = R.int(1, (100 - n) / 5 - 1) * 5,
    first = R.pick([true, false]);
  const cell = (cap, v, w, given) => ({ cap, v, share: v / w, given });
  return {
    kind: 'prob',
    count: true,
    data: [n, x, y, first],
    goal: `${who} ${a.replace('#', n)} ($${A}$). Von diesen ${n} ${b.replace('#', x)} ($${B}$), von den übrigen ${100 - n} sind es ${y}. Wie viele gehören in die leeren Felder?`,
    cols: [
      { head: `${A}\\text{: }${n}`, w: n / 100, cells: [cell(`${A} \\cap ${B}`, x, n, true), cell(`${A} \\cap ${bar(B)}`, n - x, n)] },
      {
        head: `${bar(A)}\\text{: }${100 - n}`,
        w: 1 - n / 100,
        cells: [cell(`${bar(A)} \\cap ${B}`, y, 100 - n, true), cell(`${bar(A)} \\cap ${bar(B)}`, 100 - n - y, 100 - n)],
      },
    ],
    final: {
      do: `Wie gross ist $${first ? `P_{${A}}(${B})` : `P_{${B}}(${A})`}$? Als Bruch oder auf zwei Stellen gerundet`,
      label: `${first ? `P_{${A}}(${B})` : `P_{${B}}(${A})`} =`,
      ans: first ? `${x}/${n}` : `${x}/${x + y}`,
      round: true,
    },
    end: first
      ? `Die Bedingung $${A}$ ist das neue Ganze: ${x} von ${n}.`
      : `Die Bedingung $${B}$ ist das neue Ganze: ${x} von ${x} + ${y}.`,
  };
};

/* ---------------- areas in a diagram ---------------- */
const rect = (n, a, b, y, low = 0) => ({
  n,
  say: 'Rechteck',
  poly: [
    [a, low],
    [b, low],
    [b, y],
    [a, y],
  ],
  v: n6((b - a) * (y - low)),
});
const tri = (n, p, q, r) => ({
  n,
  say: 'Dreieck',
  poly: [p, q, r],
  v: n6(Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2),
});
const minus = (p) => ({ ...p, v: -p.v, neg: true });
const G = (goal, axes, pieces, fin, end, o = {}) => ({
  kind: 'graph',
  goal,
  axes,
  pieces,
  final: { w: pieces.map(() => 1), ...fin },
  end,
  ...o,
});
const trip = () => {
  const v = R.int(2, 6) * 2,
    a = R.int(1, 4),
    b = a + R.int(2, 5),
    c = b + R.int(1, 4),
    s = v * (a / 2 + b - a + (c - b) / 2);
  return G(
    'Ein Velo beschleunigt, fährt gleichmässig und bremst bis zum Stillstand. Wie weit kommt es in jedem Abschnitt?',
    { x: c, y: v, gy: 2, xn: 't in s', yn: 'v in m/s', u: 'm' },
    [tri('A', [0, 0], [a, 0], [a, v]), rect('B', a, b, v), tri('C', [b, 0], [c, 0], [b, v])],
    { do: 'Wie lang ist der ganze Weg?', label: 's =', unit: 'm', ans: String(n6(s)) },
    'Die Fläche unter dem $v$-$t$-Graphen ist der Weg, auch wenn sich das Tempo ändert.',
    {
      lines: [
        [
          [0, 0],
          [a, v],
          [b, v],
          [c, 0],
        ],
      ],
    },
  );
};
const v0at = () => {
  const v0 = R.int(1, 4) * 2,
    a = R.int(1, 3),
    t = R.int(1, 3) * 2,
    v = v0 + a * t;
  return G(
    `Ein Auto fährt mit ${U(v0, 'm/s')} und beschleunigt dann ${t} Sekunden lang gleichmässig mit ${U(a, 'm/s^2')}. Welchen Weg zeigt jedes Feld?`,
    { x: t, y: v, gy: 2, xn: 't in s', yn: 'v in m/s', u: 'm' },
    [rect('A', 0, t, v0), tri('B', [0, v0], [t, v0], [t, v])],
    { do: 'Wie weit fährt das Auto in dieser Zeit?', label: 's =', unit: 'm', ans: String(n6(v0 * t + (a * t * t) / 2)) },
    'Das Rechteck ist $v_0 \\cdot t$, das Dreieck ist $\\frac{1}{2} a t^2$. Zusammen ist das die Formel für den Weg.',
    {
      lines: [
        [
          [0, v0],
          [t, v],
        ],
      ],
    },
  );
};
const steps = (goal, end, o) => () => {
  const g = o.gy,
    y1 = R.int(1, 6) * g,
    y2 = R.int(1, 6, y1 / g) * g,
    a = R.int(1, 4),
    b = a + R.int(2, 5, a),
    A = y1 * a + y2 * (b - a),
    mean = o.mean && A % b === 0 && a !== b - a;
  return G(
    goal,
    { x: b, y: Math.max(y1, y2), gy: g, xn: o.xn, yn: o.yn, u: o.u },
    [rect('A', 0, a, y1), rect('B', a, b, y2)],
    mean
      ? {
          do: 'Wie gross ist die mittlere Geschwindigkeit über die ganze Zeit?',
          label: '\\bar v =',
          unit: 'm/s',
          ans: String(A / b),
          w: [1 / b, 1 / b],
        }
      : { do: o.q, label: `${o.s} =`, unit: o.u, ans: String(A) },
    mean ? `Ganzer Weg durch ganze Zeit: $\\frac{${A}}{${b}} = ${A / b}$. Der Mittelwert der beiden Tempi wäre hier falsch.` : end,
    {
      lines: [
        [
          [0, y1],
          [a, y1],
        ],
        [
          [a, y2],
          [b, y2],
        ],
      ],
    },
  );
};
const walk = steps(
  'Jemand geht zuerst mit einem Tempo, dann mit einem anderen. Welcher Weg steckt in jedem Rechteck?',
  'Bei konstantem Tempo ist der Weg $s = v \\cdot t$, also ein Rechteck im $v$-$t$-Diagramm.',
  { gy: 1, xn: 't in s', yn: 'v in m/s', u: 'm', q: 'Wie lang ist der ganze Weg?', s: 's', mean: true },
);
const push = steps(
  'Du schiebst eine Kiste. Ab der gestrichelten Stelle ist der Boden anders und die Kraft ändert sich. Welche Arbeit steckt in jedem Rechteck?',
  'Bei konstanter Kraft ist die Arbeit $W = F \\cdot s$, also ein Rechteck im $F$-$s$-Diagramm.',
  { gy: 20, xn: 's in m', yn: 'F in N', u: 'J', q: 'Wie gross ist die ganze Arbeit?', s: 'W' },
);
const powerT = steps(
  'Ein Motor läuft mit zwei verschiedenen Leistungen. Welche Energie wird in jedem Abschnitt umgewandelt?',
  'Leistung mal Zeit ist Energie: $W = P \\cdot t$. Im $P\\text{-}t$-Diagramm ist das die Fläche.',
  { gy: 100, xn: 't in s', yn: 'P in W', u: 'J', q: 'Wie viel Energie ist es insgesamt?', s: 'W' },
);
const back = () => {
  const v = R.int(1, 5),
    w = R.int(1, 5),
    a = R.int(2, 5),
    b = a + R.int(2, 5);
  if (v * a === w * (b - a)) return back();
  const s = v * a - w * (b - a);
  return G(
    'Ein Roboter fährt vorwärts und dann rückwärts. Gib den Weg in jedem Feld mit Vorzeichen an.',
    { x: b, y: v, low: -w, xn: 't in s', yn: 'v in m/s', u: 'm' },
    [rect('A', 0, a, v), minus(rect('B', a, b, 0, -w))],
    { do: 'Wie weit ist er am Ende vom Start entfernt? Vorwärts zählt positiv', label: '\\Delta s =', unit: 'm', ans: String(s) },
    `Flächen unter der Achse zählen negativ. Gefahren ist er trotzdem $${v * a} + ${w * (b - a)} = ${v * a + w * (b - a)}\\,\\mathrm{m}$.`,
    {
      lines: [
        [
          [0, v],
          [a, v],
        ],
        [
          [a, -w],
          [b, -w],
        ],
      ],
    },
  );
};
const kick = () => {
  const F = R.int(2, 6) * 10,
    a = R.int(1, 3),
    b = a + R.int(1, 3),
    p = (F * b) / 2,
    m = R.pick([2, 4, 5, 10].filter((k) => p % k === 0).concat(1));
  if (m === 1 || (F * a) % 2) return kick();
  return G(
    `Eine Kraft auf einen ruhenden Wagen mit ${U(m, 'kg')} steigt an und nimmt wieder ab. Welche Impulsänderung steckt in jedem Dreieck?`,
    { x: b, y: F, gy: 10, xn: 't in s', yn: 'F in N', u: 'N·s' },
    [tri('A', [0, 0], [a, 0], [a, F]), tri('B', [a, 0], [b, 0], [a, F])],
    {
      do: `Der ganze Impuls ist die Summe. Wie schnell ist der Wagen am Ende?`,
      label: 'v =',
      unit: 'm/s',
      ans: String(n6(p / m)),
      w: [1 / m, 1 / m],
    },
    `Die Fläche im $F$-$t$-Diagramm ist $\\Delta p = ${T(p)}\\,\\mathrm{N\\,s}$. Geteilt durch die Masse gibt das die Geschwindigkeit.`,
    {
      lines: [
        [
          [0, 0],
          [a, F],
          [b, 0],
        ],
      ],
    },
  );
};
const charge = () => {
  const I = R.int(1, 5) * 2,
    a = R.int(2, 5),
    b = a + R.int(1, 4);
  return G(
    'Ein Strom fliesst zuerst konstant und nimmt dann gleichmässig auf null ab. Welche Ladung steckt in jedem Feld?',
    { x: b, y: I, gy: 2, xn: 't in s', yn: 'I in A', u: 'C' },
    [rect('A', 0, a, I), tri('B', [a, 0], [b, 0], [a, I])],
    { do: 'Welche Ladung fliesst insgesamt?', label: 'Q =', unit: 'C', ans: String(I * a + (I * (b - a)) / 2) },
    'Strom mal Zeit ist Ladung: $1\\,\\mathrm{A \\cdot s} = 1\\,\\mathrm{C}$. Darum ist die Fläche unter dem $I$-$t$-Graphen die Ladung.',
    {
      lines: [
        [
          [0, I],
          [a, I],
          [b, 0],
        ],
      ],
    },
  );
};
const springT = () => {
  const D = R.pick([100, 200, 300, 400, 500]),
    i = R.int(1, 3),
    j = i + R.int(1, 3),
    a = i / 10,
    b = j / 10,
    F = (s) => n6(D * s);
  return G(
    `Eine Feder mit $D = ${D}\\,\\mathrm{N/m}$ ist schon ${U(a, 'm')} gedehnt (Feld A). Du dehnst sie weiter bis ${U(b, 'm')} (Felder B und C). Welche Arbeit steckt in jedem Feld?`,
    { x: b, y: F(b), gx: 0.1, gy: D / 10, xn: 's in m', yn: 'F in N', u: 'J' },
    [tri('A', [0, 0], [a, 0], [a, F(a)]), rect('B', a, b, F(a)), tri('C', [a, F(a)], [b, F(a)], [b, F(b)])],
    {
      do: `Welche Arbeit brauchst du für das Weiterdehnen von ${U(a, 'm')} auf ${U(b, 'm')}?`,
      label: 'W =',
      unit: 'J',
      ans: String(n6((D * (b * b - a * a)) / 2)),
      w: [0, 1, 1],
    },
    `Kontrolle: $\\frac{1}{2} D s_2^2 - \\frac{1}{2} D s_1^2 = ${T(n6((D * b * b) / 2))} - ${T(n6((D * a * a) / 2))}$. Die Kraft wächst, darum kostet jeder weitere Zentimeter mehr.`,
    {
      lines: [
        [
          [0, 0],
          [b, F(b)],
        ],
      ],
    },
  );
};
const pvWork = () => {
  const p = R.int(3, 6) * 100,
    q = R.int(1, p / 100 - 1) * 100,
    a = R.int(1, 2),
    b = a + R.int(1, 3),
    c = b + R.int(1, 3);
  return G(
    'Ein Gas dehnt sich zuerst bei konstantem Druck aus, danach sinkt der Druck gleichmässig. Welche Arbeit steckt in jedem Feld? Praktisch: $1\\,\\mathrm{kPa} \\cdot 1\\,\\mathrm{L} = 1\\,\\mathrm{J}$.',
    { x: c, y: p, gy: 100, xn: 'V in L', yn: 'p in kPa', u: 'J' },
    [rect('A', a, b, p), rect('B', b, c, q), tri('C', [b, q], [c, q], [b, p])],
    { do: 'Wie viel Arbeit verrichtet das Gas insgesamt?', label: 'W =', unit: 'J', ans: String(p * (b - a) + ((p + q) / 2) * (c - b)) },
    'Die Volumenarbeit ist die Fläche unter der Kurve im $p$-$V$-Diagramm, auch wenn der Druck nicht konstant ist.',
    {
      lines: [
        [
          [a, p],
          [b, p],
          [c, q],
        ],
      ],
    },
  );
};
const pvCycle = () => {
  const q = R.int(1, 2) * 100,
    p = q + R.int(1, 4) * 100,
    a = R.int(1, 2),
    b = a + R.int(1, 4),
    W = (p - q) * (b - a),
    eta = R.pick([10, 20, 25, 40]),
    Q = (W * 100) / eta;
  return G(
    `Kreisprozess: Das Gas dehnt sich bei ${U(p, 'kPa')} aus und gibt A und B als Arbeit ab. Beim Zusammendrücken bei ${U(q, 'kPa')} bekommt es B zurück. Wie gross sind die Felder? $1\\,\\mathrm{kPa} \\cdot 1\\,\\mathrm{L} = 1\\,\\mathrm{J}$.`,
    { x: b, y: p, gy: 100, xn: 'V in L', yn: 'p in kPa', u: 'J' },
    [rect('A', a, b, p, q), rect('B', a, b, q)],
    {
      do: `Pro Umlauf nimmt das Gas ${U(Q, 'J')} Wärme auf. Wie gross ist der Wirkungsgrad in Prozent?`,
      label: '\\eta =',
      unit: '%',
      ans: String(eta),
      w: [100 / Q, 0],
    },
    `Nutzarbeit ist nur, was die Linie einschliesst: $\\eta = \\frac{${W}}{${Q}} = ${T(eta / 100)}$. Feld B geht wieder ins Gas zurück.`,
    {
      lines: [
        [
          [a, q],
          [a, p],
          [b, p],
          [b, q],
          [a, q],
        ],
      ],
    },
  );
};
const riemann = () => {
  const up = R.pick([true, false]),
    n = R.int(3, 4),
    w = R.pick([1, 0.5]),
    kind = R.int(0, 2),
    a = kind === 2 ? 0 : R.int(0, 1),
    c = R.int(1, 3),
    k = kind === 0 ? [1, 0, c] : kind === 1 ? [2, c] : [-1, 0, 17],
    f = (x) => evaluate(readExpr(poly(k)), { x }),
    b = a + n * w;
  const xs = Array.from({ length: n }, (_, i) => a + i * w),
    high = up !== (kind === 2); // which edge of the strip sets the height
  const ps = xs.map((x, i) => rect('ABCD'[i], x, x + w, f(high ? x + w : x))),
    m = Math.max(f(a), f(b));
  return G(
    `$f(x) = ${exprTex(poly(k))}$ von ${a} bis ${num(b)}, ${n} Streifen mit der Breite ${num(w)}. Bestimme die Rechtecke der ${up ? 'Obersumme' : 'Untersumme'}. Die Höhen rechnest du mit $f(x)$ aus.`,
    { x: b, y: m, gx: w, gy: m > 12 ? 4 : 2, xn: 'x', yn: 'y', u: '' },
    ps,
    {
      do: `Wie gross ist die ${up ? 'Obersumme' : 'Untersumme'}?`,
      label: `${up ? 'O' : 'U'}_${n} =`,
      ans: String(n6(ps.reduce((s, p) => s + p.v, 0))),
    },
    `Das Integral ist etwas ${up ? 'kleiner' : 'grösser'}. Mit schmaleren Streifen kommst du ihm immer näher.`,
    { curves: [k], sum: [up, n, a, b] },
  );
};
const signed = () => {
  const m = R.pick([1, 2, -1, -2]),
    z = R.int(-1, 3),
    a = z - R.int(1, 4),
    b = z + R.int(1, 4),
    q = -m * z,
    L = ((b - z) * (b - z) * m) / 2,
    K = (-(z - a) * (z - a) * m) / 2;
  if (z - a === b - z) return signed();
  const T1 = tri('A', [a, 0], [z, 0], [a, m * (a - z)]),
    T2 = tri('B', [z, 0], [b, 0], [b, m * (b - z)]);
  return G(
    `Bestimme $\\int_{${a}}^{${b}} (${poly([m, q])})\\,dx$ ohne Stammfunktion. Gib jedes Dreieck mit Vorzeichen an.`,
    { x: b, x0: Math.min(a, 0), y: Math.max(m * (a - z), m * (b - z)), low: Math.min(m * (a - z), m * (b - z)), xn: 'x', yn: 'y', u: '' },
    m > 0 ? [minus(T1), T2] : [T1, minus(T2)],
    { do: 'Wie gross ist das Integral?', label: '\\int =', ans: String(n6(L + K)) },
    'Das Integral ist die orientierte Fläche: Unter der $x$-Achse zählt sie negativ. Mit $F(b) - F(a)$ kommt dasselbe heraus.',
    { curves: [[m, q]], from: a, to: b },
  );
};
const trapez = () => {
  const m = R.int(1, 3),
    q = R.int(1, 4),
    a = R.int(0, 2),
    b = a + R.int(2, 4),
    lo = m * a + q,
    hi = m * b + q;
  return G(
    `Bestimme $\\int_{${a}}^{${b}} (${poly([m, q])})\\,dx$ als Fläche: unten ein Rechteck, darüber ein Dreieck.`,
    { x: b, y: hi, gy: hi > 10 ? 2 : 1, xn: 'x', yn: 'y', u: '' },
    [rect('A', a, b, lo), tri('B', [a, lo], [b, lo], [b, hi])],
    { do: 'Wie gross ist das Integral?', label: '\\int =', ans: String(n6(((lo + hi) / 2) * (b - a))) },
    `Mit dem Hauptsatz: $F(x) = ${m === 2 ? '' : m === 1 ? '\\frac{1}{2}' : '\\frac{3}{2}'}x^2 + ${q === 1 ? '' : q}x$ und $F(${b}) - F(${a})$ geben dasselbe.`,
    { curves: [[m, q]] },
  );
};
const between = () => {
  const s = R.int(1, 4),
    a = s - R.int(1, s),
    b = s + R.int(1, 4),
    m = R.pick([1, 2]),
    n = R.pick([0, -1]),
    y = R.int(3, 6),
    f = (x) => m * (x - s) + y,
    g = (x) => n * (x - s) + y,
    all = [f(a), f(b), g(a), g(b)];
  if (Math.min(...all) < 0 || s - a === b - s) return between();
  const F = [m, y - m * s],
    H = [n, y - n * s],
    p = [tri('A', [s, y], [a, f(a)], [a, g(a)]), tri('B', [s, y], [b, f(b)], [b, g(b)])];
  return G(
    `Wie gross ist die Fläche zwischen $f(x) = ${poly(F)}$ und $g(x) = ${poly(H)}$ von $x = ${a}$ bis $x = ${b}$? Bestimme zuerst die beiden Dreiecke.`,
    { x: b, y: Math.max(...all), gy: Math.max(...all) > 10 ? 2 : 1, xn: 'x', yn: 'y', u: '' },
    p,
    { do: 'Wie gross ist die ganze Fläche?', label: 'A =', ans: String(n6(p[0].v + p[1].v)) },
    `Bei $x = ${s}$ schneiden sich die Graphen, dort musst du aufteilen. Ein einziges Integral über $f - g$ gäbe nur $${T(Math.abs(p[1].v - p[0].v))}$.`,
    { curves: [F, H], names: ['f', 'g'] },
  );
};
const HIST = [
  ['Alter von Badegästen', 'Jahre', 'Personen', 10],
  ['Wartezeit am Schalter', 'Minuten', 'Personen', 2],
  ['Gewicht von Paketen', 'kg', 'Pakete', 2],
  ['Schulweg', 'Minuten', 'Lernende', 5],
];
const histo = () => {
  const [what, u, who, k] = R.pick(HIST),
    w = R.shuffle([1, 2, R.int(1, 3)]),
    e = [0, w[0], w[0] + w[1], w[0] + w[1] + w[2]].map((x) => x * k),
    hs = R.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3);
  if (w[0] === w[1] && w[1] === w[2]) return histo();
  const ps = hs.map((y, i) => rect('ABC'[i], e[i], e[i + 1], y)),
    N = ps.reduce((s, p) => s + p.v, 0),
    i = R.int(0, 2),
    share = ps[i].v / N,
    ask = Math.abs(share * 100 - Math.round(share * 100)) < 1e-9;
  return G(
    `Histogramm: ${what} in ${u === 'kg' ? 'kg' : { Jahre: 'Jahren', Minuten: 'Minuten' }[u]}. Die Höhe ist die Häufigkeitsdichte. Wie viele ${who} sind in jeder Klasse?`,
    { x: e[3], y: Math.max(...hs), gx: k, xn: u, yn: 'Dichte', u: '' },
    ps,
    ask
      ? {
          do: `Welcher Anteil aller ${who} gehört zur Klasse ${ps[i].n}? In Prozent`,
          label: `f_${ps[i].n} =`,
          unit: '%',
          ans: String(Math.round(share * 100)),
          share: i,
        }
      : { do: `Wie viele ${who} sind es insgesamt?`, label: 'N =', ans: String(N) },
    'Die Anzahl ist die Fläche, also Höhe mal Breite. Ein hohes, schmales Rechteck kann weniger zählen als ein flaches, breites.',
    { bars: true },
  );
};

/* ---------------- reading fields ---------------- */
/** Single term → [coefficient, power of x], or null */
export function term(src, v = 'x') {
  try {
    const t = readExpr(src),
      f = (x) => evaluate(t, { [v]: x }),
      c = f(1),
      k = c ? Math.round(Math.log2(f(2) / c)) : 0;
    return Number.isFinite(c) && [2, 3, -1.5].every((x) => Math.abs(f(x) - c * x ** k) < 1e-6 * Math.max(1, Math.abs(f(x))))
      ? [c, k]
      : null;
  } catch {
    return null;
  }
}
const coef = (c) => {
  const d = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 100].find((q) => Math.abs(c * q - Math.round(c * q)) < 1e-9);
  return d ? [Math.round(c * d), d] : [n6(c), 1];
};
/** [coefficient, power] as typed text; fractions keep their bracket */
export const write = ([c, k]) => {
  const [n, d] = coef(c);
  return d === 1
    ? poly([n, ...Array(k).fill(0)])
    : k
      ? `${n < 0 ? '-' : ''}(${frac(Math.abs(n), d)})${poly([1, ...Array(k).fill(0)])}`
      : frac(n, d);
};
function mono(r, c) {
  const a = term(r),
    b = term(c);
  return a && b ? write([a[0] * b[0], a[1] + b[1]]) : '';
}
export function expand(cols, rows) {
  const s = {};
  for (const r of rows)
    for (const c of cols) {
      const a = term(r),
        b = term(c);
      if (!a || !b) return null;
      const k = a[1] + b[1];
      if (k < 0) return null;
      s[k] = (s[k] || 0) + a[0] * b[0];
    }
  return (
    Object.keys(s)
      .sort((a, b) => b - a)
      .filter((k) => Math.abs(s[k]) > 1e-9)
      .map((k) => write([s[k], +k]))
      .reduce((t, x) => t + (t && x[0] !== '-' ? '+' : '') + x, '') || '0'
  );
}

const sums = [brackets, binom, binomXY, third],
  area = [riemann, trapez, signed];

/** block id (without "rm-") → its generators */
export const bank = {
  'mathematik-02-1': [complete],
  'mathematik-02-2': [complete, vieta],
  'mathematik-04-1': [factorOut, squareBack, diffBack, ...sums],
  'mathematik-04-2': [vieta, vietaA, squareBack, diffBack],
  'mathematik-06-1': [division, threeByTwo, vieta],
  'mathematik-36-1': [hSquare, hCube],
  'mathematik-49-1': area,
  'mathematik-49-2': [riemann],
  'mathematik-51-2': [trapez, signed],
  'mathematik-53-1': [between],
  'mathematik-67-3': [dot],
  'mathematik-69-1': [dot],
  'mathematik-76-1': [circle],
  'mathematik-97-2': [histo],
  'mathematik-102-1': [union],
  'mathematik-102-2': [indep],
  'mathematik-104-1': [table, inverse, union],
  'mathematik-104-2': [total, inverse],
  'mathematik-106-1': [urn, total],
  'physik-06-2': [trip, v0at, back, walk],
  'physik-07-1': [walk, back],
  'physik-07-2': [v0at, trip],
  'physik-14-1': [kick],
  'physik-15-1': [push, springT],
  'physik-16-1': [springT],
  'physik-18-1': [powerT],
  'physik-28-3': [pvWork, pvCycle],
  'physik-37-1': [charge],
  'sf-physik-am-08-4': [trip, v0at, back, walk],
  'sf-physik-am-09-1': [springT, push],
  'sf-physik-am-10-3': [...area, springT, trip],
  'sf-physik-am-14-1': [pvWork],
  'sf-physik-am-36-1': [histo],
  'sf-physik-am-40-1': [interest],
  'sf-physik-am-44-1': [division, threeByTwo],
};
