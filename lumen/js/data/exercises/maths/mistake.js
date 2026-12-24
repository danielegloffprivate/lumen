// The tasks of "mistake" (js/games/maths/mistake.js): generators per block, each call makes a task with fresh numbers.
import { R, plus, poly, frac, num, readLine, gcd } from '../../../games/maths/kit.js';
import { readExpr, evaluate, freeVars } from '../../../math/expr.js';

/* A task: { mode, goal, lines: [{ s, l?, pre?, by?, ref?, sup? }], bad, fix, rule, end? }
   eq    equations in x. A line follows when it has the same solutions as the line above (ref: as that line; sup: at least those).
         "x=3;x=-3" = two solutions. by: [[line, factor], …] = the sum of those equations, by: 'equation' = the same equation; both up to a factor.
   ineq  inequalities in x: true for the same numbers as the line above.
   calc  "name = expression" (l = name, s = expression). A name that was there before keeps its value; a new one follows its law:
         'formula' | { D: f } derivative | { A: f } antiderivative | { at: f, x } value (or limit) | { zero: f } root. g = given values. */

/* ---------------- reading and checking lines ---------------- */
const rel = (p, q, tol) => Math.abs(p - q) <= Math.max(1e-12, tol * Math.abs(q));
const XS = [0.37, 0.83, 1.37, 2.2, 3.1, -0.41, -0.77, -1.6, -2.3];
const deriv =
  (f) =>
  (x, e = 2e-4) =>
    (8 * (f(x + e) - f(x - e)) - f(x + 2 * e) + f(x - 2 * e)) / (12 * e);
export const namesOf = (t) =>
  t.mode === 'calc'
    ? [...new Set([...Object.keys(t.g), ...Object.keys(t.law), ...t.lines.map((l) => l.l)])].filter((n) => n.length > 1)
    : null;
/** the expression as a function of the running variable; earlier names are looked up in env */
export const fnOf = (t, src, env) => {
  const a = typeof src === 'string' ? readExpr(src, namesOf(t)) : src,
    vars = [...freeVars(a)],
    v = t.v || 'x';
  return (x) => evaluate(a, Object.fromEntries(vars.map((n) => [n, n === v ? x : env[n] ? env[n](x) : NaN])));
};
const givenEnv = (t) => {
  const env = {};
  for (const [k, v] of Object.entries(t.g)) env[k] = typeof v === 'string' ? fnOf(t, v, env) : () => v;
  return env;
};
export const equalFn = (f, g, tol = 1e-7, loose = false) => {
  // loose: only where g is defined
  let n = 0;
  for (const x of XS) {
    const p = f(x),
      q = g(x);
    if (!Number.isFinite(q) && (loose || !Number.isFinite(p))) continue;
    if (!Number.isFinite(p) || !Number.isFinite(q) || !(rel(p, q, tol) || (g(0.37) !== g(1.37) && Math.abs(p - q) < tol))) return false;
    n++;
  }
  return n >= 2;
};
export const lawFn = (t, law, env) => {
  if (typeof law === 'string') return fnOf(t, law, env);
  if (law.D) return deriv(env[law.D]);
  if (law.at)
    return () => {
      const f = env[law.at],
        x = typeof law.x === 'string' ? env[law.x](0) : law.x,
        y = f(x);
      return Number.isFinite(y) ? y : (f(x + 1e-4) + f(x - 1e-4)) / 2;
    };
  if (law.zero) return () => roots(env[law.zero])[0];
};
/** Is f a right next value for the name l? */
export const fitsCalc = (t, l, f, env) => {
  if (env[l]) return equalFn(f, env[l]);
  const law = t.law[l];
  if (law.A) return equalFn(deriv(f), env[law.A], 1e-5, true);
  if (law.zero) return Math.abs(env[law.zero](f(0))) < 1e-7;
  return equalFn(f, lawFn(t, law, env), law.D ? 1e-5 : law.at ? 1e-6 : 1e-7, !!law.D);
};
export const envUpTo = (t, k) => {
  const env = givenEnv(t);
  for (const l of t.lines.slice(0, k)) {
    const own = { ...env };
    env[l.l] = fnOf(t, l.s, own);
  }
  return env;
};

export const parts = (s) =>
  String(s)
    .split(';')
    .map((p) => p.trim())
    .filter(Boolean);
const eqFns = (s) =>
  parts(s).map((p) => {
    const [a, b] = readLine(p),
      f = (e) => (x, y) => evaluate(e, { x, y, u: x });
    return { L: f(a), R: f(b) };
  });
const zeroAt = (e, x) => {
  const p = e.L(x),
    q = e.R(x);
  return Number.isFinite(p) && Number.isFinite(q) && Math.abs(p - q) < 1e-6 * (1 + Math.abs(p) + Math.abs(q));
};
function roots(f, [lo, hi] = [-60, 60]) {
  const out = [],
    st = (hi - lo) / 2400;
  let a = lo - st * 0.37,
    fa = f(a);
  for (let i = 0; i <= 2401; i++) {
    const b = a + st,
      fb = f(b);
    if (fa * fb < 0) {
      let p = a,
        q = b,
        fp = fa;
      for (let k = 0; k < 60; k++) {
        const m = (p + q) / 2,
          fm = f(m);
        if (fp * fm <= 0) q = m;
        else {
          p = m;
          fp = fm;
        }
      }
      if (Math.abs(f(p)) < 1) out.push((p + q) / 2);
    }
    a = b;
    fa = fb;
  }
  return out;
}
export const solve = (t, s) => {
  const es = eqFns(s);
  return { es, all: es.some((e) => XS.every((x) => zeroAt(e, x))), xs: es.flatMap((e) => roots((x) => e.L(x) - e.R(x), t.dom)) };
};
export const holds = (S, x) => S.es.some((e) => zeroAt(e, x));
export const target = (t, by) => {
  // the equation a "by" line has to be, as left − right
  if (typeof by === 'string') {
    const [e] = eqFns(by);
    return (x, y) => e.L(x, y) - e.R(x, y);
  }
  const es = by.map(([k, f]) => [eqFns(t.lines[k].s)[0], f]);
  return (x, y) => es.reduce((n, [e, f]) => n + f * (e.L(x, y) - e.R(x, y)), 0);
};
const PAIRS = [
  [0.3717, 1.9133],
  [1.3771, -0.8319],
  [-2.2193, 0.6177],
  [3.1379, 2.3411],
  [-0.9107, -1.7239],
];
const fitsEq = (t, i, s) => {
  const l = t.lines[i];
  if (l.by) {
    const [e, more] = eqFns(s),
      g = target(t, l.by);
    if (more) return false;
    const q = PAIRS.map(([x, y]) => (e.L(x, y) - e.R(x, y)) / g(x, y));
    return Math.abs(q[0]) > 1e-9 && q.every((v) => Math.abs(v - q[0]) < 1e-7 * Math.abs(q[0]));
  }
  const A = solve(t, t.lines[l.ref ?? i - 1].s),
    B = solve(t, s);
  return !B.all && A.xs.length > 0 && A.xs.every((x) => holds(B, x)) && (l.sup || (B.xs.length > 0 && B.xs.every((x) => holds(A, x))));
};
const OPS = /(<=|>=|<|>)/;
export const ineqFn = (s) => {
  const all = parts(s).map((p) => {
    const q = p.split(OPS);
    if (q.length < 3) throw new Error('needs < or >');
    return q.map((x, i) => (i % 2 ? x : readExpr(x)));
  });
  return (x) =>
    all.some((q) => {
      const v = q.map((e, i) => (i % 2 ? e : evaluate(e, { x })));
      for (let i = 1; i < v.length; i += 2) {
        const a = v[i - 1],
          b = v[i + 1],
          o = v[i];
        if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
        const e = Math.abs(a - b) < 1e-9;
        if (!(o === '<' ? a < b && !e : o === '>' ? a > b && !e : o === '<=' ? a < b || e : a > b || e)) return false;
      }
      return true;
    });
};
export const GRID = Array.from({ length: 241 }, (_, i) => i / 2 - 60).concat(Array.from({ length: 900 }, (_, i) => i * 0.1337 - 60.05));
const fitsIneq = (t, i, s) => {
  const f = ineqFn(t.lines[i - 1].s),
    g = ineqFn(s);
  return GRID.every((x) => f(x) === g(x));
};
/** Does s follow correctly at place i? */
export const fits = (t, i, s, env) =>
  t.mode === 'eq'
    ? fitsEq(t, i, s)
    : t.mode === 'ineq'
      ? fitsIneq(t, i, s)
      : fitsCalc(t, t.lines[i].l, fnOf(t, s, env || envUpTo(t, i)), env || envUpTo(t, i));

/* ---------------- building tasks ---------------- */
const line = (x) => (typeof x === 'string' ? { s: x } : x);
const E = (goal, lines, bad, fix, rule, end, o = {}) => ({ mode: 'eq', goal, lines: lines.map(line), bad, fix, rule, end, ...o });
const Q = (...a) => ({ ...E(...a), mode: 'ineq' });
const C = (goal, o, lines, bad, fix, rule, end) => ({
  mode: 'calc',
  goal,
  law: {},
  g: {},
  ...o,
  lines: lines.map((x) => {
    const i = x.indexOf(' = ');
    return { l: x.slice(0, i), s: x.slice(i + 3) };
  }),
  bad,
  fix,
  rule,
  end,
});
/** Draws again until the numbers are nice (a generator returns null) and the wrong line really is wrong. */
const again = (o) =>
  Object.fromEntries(
    Object.entries(o).map(([name, f]) => [
      name,
      {
        [name]() {
          for (let k = 0; k < 5000; k++) {
            const t = f();
            if (t && !fits(t, t.bad, t.lines[t.bad].s)) return t;
          }
          throw new Error('no nice numbers');
        },
      }[name],
    ]),
  );

const co = (k, x) => (Math.abs(k) === 1 ? (k < 0 ? '-' : '') + x : `${d(k)}${x}`),
  pc = (k, x) => (k > 0 ? '+' : '') + co(k, x); // 1x → x
const n = num,
  d = (v) => String(+(+v).toFixed(8)),
  b = (v) => (v < 0 ? `(${d(v)})` : d(v)); // b: brackets around negative numbers
const whole = (...v) => v.every((x) => Math.abs(x - Math.round(x)) < 1e-9 && Math.abs(x) <= 40);
const dec = (k, ...v) => v.every((x) => Math.abs(x * 10 ** k - Math.round(x * 10 ** k)) < 1e-7);
const sg = () => R.pick([1, -1]);
const LOES = 'Hier löst jemand nach $x$ auf.';
const vec = (...v) => `\\begin{pmatrix}${v.join('\\\\')}\\end{pmatrix}`;

const M = again({
  /* ---------- equations ---------- */
  bracketHalf() {
    const a = R.int(2, 6),
      k = R.int(-7, 7, 0),
      c = R.int(-4, 7, 0, a),
      x = R.int(-9, 9),
      e = a * (x + k) - c * x,
      w = (e - k) / (a - c);
    return whole(w) && Math.abs(a - c) > 1 && e
      ? E(
          LOES,
          [`${a}(x${plus(k)})=${poly([c, e])}`, `${poly([a, k])}=${poly([c, e])}`, `${poly([a - c, 0])}=${e - k}`, `x=${w}`],
          1,
          `${poly([a, a * k])}=${poly([c, e])}`,
          'Der Faktor vor der Klammer multipliziert jeden Summanden in der Klammer.',
          `x=${x}`,
        )
      : null;
  },
  moveSign() {
    const a = R.int(2, 8),
      c = R.int(-6, 8, 0, a),
      k = R.int(-12, 12, 0),
      x = R.int(-9, 9),
      e = (a - c) * x + k,
      first = R.pick([true, false]),
      A = first ? a + c : a - c,
      B = first ? e - k : e + k;
    return e && Math.abs(A) > 1 && Math.abs(a - c) > 1 && whole(B / A)
      ? E(
          LOES,
          [`${poly([a, k])}=${poly([c, e])}`, `${A}x=${B}`, `x=${B / A}`],
          1,
          `${a - c}x=${e - k}`,
          'Was du auf einer Seite abziehst, ziehst du auch auf der anderen ab: Beim Hinüberbringen wechselt das Vorzeichen.',
          `x=${x}`,
        )
      : null;
  },
  minusBracket() {
    const k = R.int(2, 15),
      m = R.int(2, 6),
      q = R.int(-9, 9, 0),
      x = R.int(-7, 7),
      c = k - (m * x + q),
      w = (c - k - q) / -m;
    return whole(w)
      ? E(
          LOES,
          [`${k}-(${poly([m, q])})=${c}`, `${k}-${m}x${plus(q)}=${c}`, `-${m}x=${c - k - q}`, `x=${w}`],
          1,
          `${k}-${m}x${plus(-q)}=${c}`,
          'Ein Minus vor der Klammer dreht jedes Vorzeichen in der Klammer um.',
          `x=${x}`,
        )
      : null;
  },
  fractionTerm() {
    const m = R.int(2, 6),
      k = R.int(-6, 6, 0),
      y = R.int(-5, 6),
      c = y + k;
    return c
      ? E(
          LOES,
          [`x/${m}${plus(k)}=${c}`, `x${plus(k)}=${m * c}`, `x=${m * c - k}`],
          1,
          `x${plus(m * k)}=${m * c}`,
          'Multiplizierst du eine Gleichung mit einer Zahl, musst du jeden Summanden multiplizieren.',
          `x=${m * y}`,
          { dom: [-200, 200] },
        )
      : null;
  },
  systemRight() {
    const x = R.int(-5, 6),
      y = R.int(-5, 6, 0),
      k = R.int(2, 4),
      a = R.int(1, 3),
      p = R.int(1, 4),
      e = R.int(2, 7),
      c = a * x + p * y,
      f = e * x - k * p * y,
      A = k * a + e;
    return c && whole((c + f) / A)
      ? E(
          'Additionsverfahren: $y$ soll wegfallen.',
          [
            { s: `${poly([a, 0])}+${poly([p, 0], 'y')}=${c}`, pre: 'I:' },
            { s: `${e}x-${k * p}y=${f}`, pre: 'II:' },
            { s: `${k * a}x+${k * p}y=${c}`, pre: `I·${k}:`, by: [[0, k]] },
            {
              s: `${A}x=${c + f}`,
              pre: 'Summe:',
              by: [
                [2, 1],
                [1, 1],
              ],
            },
            { s: `x=${(c + f) / A}`, by: [[3, 1]] },
          ],
          2,
          `${k * a}x+${k * p}y=${k * c}`,
          'Multiplizierst du eine Gleichung, gehört auch die rechte Seite dazu.',
          `x=${x}`,
          { given: 2 },
        )
      : null;
  },
  systemMinus() {
    const x = R.int(-6, 6),
      y = R.int(-5, 6, 0),
      a = R.int(2, 6),
      p = R.int(2, 5),
      q = R.int(1, 4),
      c = a * x + p * y,
      f = a * x - q * y,
      B = p - q;
    return Math.abs(B) > 1 && whole((c - f) / B)
      ? E(
          'Additionsverfahren: Hier wird II von I abgezogen.',
          [
            { s: `${a}x+${p}y=${c}`, pre: 'I:' },
            { s: `${a}x-${poly([q, 0], 'y')}=${f}`, pre: 'II:' },
            {
              s: `${B}y=${c - f}`,
              pre: 'I − II:',
              by: [
                [0, 1],
                [1, -1],
              ],
            },
            { s: `y=${(c - f) / B}`, by: [[2, 1]] },
          ],
          2,
          `${p + q}y=${c - f}`,
          'Ziehst du eine Gleichung ab, dreht sich das Vorzeichen von jedem ihrer Glieder.',
          `y=${y}`,
          { given: 2 },
        )
      : null;
  },
  discriminant() {
    const a = R.int(1, 4),
      k = -R.int(1, 7),
      c = -R.int(1, 6),
      p = 4 * a * -c;
    return C(
      `Wie gross ist die Diskriminante von $${poly([a, k, c])} = 0$?`,
      { g: { a, b: k, c }, law: { D: 'b^2-4*a*c' } },
      ['D = b^2-4*a*c', `D = ${b(k)}^2-4*${a}*${b(c)}`, `D = ${k * k}-${p}`, `D = ${k * k - p}`],
      2,
      `${k * k}+${p}`,
      'Ist $c$ negativ, wird aus $-4ac$ ein Plus.',
      d(k * k + p),
    );
  },
  completeSquare() {
    const [p, s, r] = R.pick([
        [3, 4, 5],
        [4, 3, 5],
        [6, 8, 10],
        [8, 6, 10],
        [5, 12, 13],
      ]),
      q = p * sg();
    return E(
      'Quadratische Ergänzung:',
      [`${poly([1, 2 * q, -s * s])}=0`, `${poly([1, 2 * q, 0])}=${s * s}`, `(x${plus(q)})^2=${s * s}`, `x=${s - q};x=${-s - q}`],
      2,
      `(x${plus(q)})^2=${s * s + p * p}`,
      `Was du links zum Quadrat ergänzt, musst du auch rechts addieren.`,
      `x=${r - q};x=${-r - q}`,
    );
  },
  formulaSign() {
    const a = R.int(1, 3),
      x1 = R.int(-6, 6),
      x2 = R.int(-6, 6),
      k = -a * (x1 + x2),
      c = a * x1 * x2,
      r = Math.abs(a * (x1 - x2));
    return k && c && r
      ? E(
          'Lösungsformel mit bereits berechneter Wurzel:',
          [`${poly([a, k, c])}=0`, `x=(${k}+${r})/${2 * a};x=(${k}-${r})/${2 * a}`, `x=${frac(k + r, 2 * a)};x=${frac(k - r, 2 * a)}`],
          1,
          `x=(${-k}+${r})/${2 * a};x=(${-k}-${r})/${2 * a}`,
          'In der Lösungsformel steht $-b$: Das Vorzeichen von $b$ dreht sich.',
          `x=${x1};x=${x2}`,
        )
      : null;
  },
  secondRoot() {
    const r = R.int(2, 9),
      a = R.int(2, 5),
      k = R.int(-20, 20, 0);
    return E(
      'Gesucht sind alle Lösungen.',
      [`${poly([a, 0, k])}=${a * r * r + k}`, `${a}x^2=${a * r * r}`, `x^2=${r * r}`, `x=${r}`],
      3,
      `x=${r};x=-${r}`,
      'Auch die negative Zahl ergibt im Quadrat das Gleiche, also gibt es zwei Lösungen.',
    );
  },
  divideByX() {
    const r = R.int(-8, 8, 0),
      a = R.int(2, 6);
    return E(
      'Gesucht sind alle Lösungen.',
      [`${a}x^2=${a * r}x`, `${a}x=${a * r}`, `x=${r}`],
      1,
      `${poly([a, -a * r, 0])}=0`,
      'Teilst du durch $x$, verlierst du die Lösung $x=0$: Bring alles auf eine Seite und klammere aus.',
      `x=0;x=${r}`,
    );
  },
  factorSigns() {
    const p = R.int(-7, 7, 0),
      q = R.int(-7, 7, 0, p, -p);
    return E(
      'Gesucht sind die Nullstellen.',
      [`${poly([1, -p - q, p * q])}=0`, `(x${plus(-p)})(x${plus(-q)})=0`, `x=${-p};x=${-q}`],
      2,
      `x=${p};x=${q}`,
      'Ein Faktor $(x-a)$ wird für $x=a$ null, das Vorzeichen in der Klammer dreht sich also.',
    );
  },
  binomSquare() {
    const a = R.int(2, 9),
      s = sg() * a,
      c = R.int(-9, 9, 0);
    return C(
      'Hier wird ein Term vereinfacht.',
      {},
      [`T = (x${plus(s)})^2${plus(c)}`, `T = x^2+${a * a}${plus(c)}`, `T = ${poly([1, 0, a * a + c])}`],
      1,
      `x^2${plus(2 * s)}x+${a * a}${plus(c)}`,
      'Zum Quadrat einer Summe gehört immer das doppelte Produkt: $(a+b)^2 = a^2+2ab+b^2$.',
      poly([1, 2 * s, a * a + c]),
    );
  },
  binomMinus() {
    const a = R.int(1, 6),
      e = R.int(1, 6);
    return C(
      'Hier wird ein Term vereinfacht.',
      {},
      [
        `T = (x+${a})^2-(x-${e})^2`,
        `T = ${poly([1, 2 * a, a * a])}-(${poly([1, -2 * e, e * e])})`,
        `T = ${poly([1, 2 * a, a * a])}-x^2-${2 * e}x+${e * e}`,
        `T = ${poly([2 * a - 2 * e, a * a + e * e])}`,
      ],
      2,
      `${poly([1, 2 * a, a * a])}-x^2+${2 * e}x-${e * e}`,
      'Ein Minus vor der Klammer dreht jedes Vorzeichen in der Klammer um.',
      poly([2 * a + 2 * e, a * a - e * e]),
    );
  },
  factorDiff() {
    const k = R.int(2, 6),
      a = R.int(2, 9);
    return C(
      'Der Term soll in Faktoren zerlegt werden.',
      {},
      [`T = ${k}x^2-${k * a * a}`, `T = ${k}(x^2-${a * a})`, `T = ${k}(x-${a})^2`],
      2,
      `${k}(x+${a})(x-${a})`,
      'Eine Differenz von Quadraten wird zu Summe mal Differenz: $a^2-b^2=(a+b)(a-b)$.',
    );
  },
  biquadRoots() {
    const a = R.int(1, 5),
      e = R.int(a + 1, 7),
      A = a * a,
      B = e * e;
    return E(
      'Gesucht sind alle Lösungen.',
      [`${poly([1, 0, -A - B, 0, A * B])}=0`, `(x^2-${A})(x^2-${B})=0`, `x^2=${A};x^2=${B}`, `x=${a};x=${e}`],
      3,
      `x=${a};x=-${a};x=${e};x=-${e}`,
      'Beim Rückgängigmachen der Substitution gibt jedes positive $u=x^2$ zwei Lösungen.',
    );
  },
  rootTerms() {
    const a = R.int(1, 5),
      r = R.int(2, 8),
      q = R.int(1, 6),
      c = r + q,
      x = R.int(-8, 12),
      k = r * r - a * x,
      w = (c * c - q * q - k) / a;
    return k && whole(w)
      ? E(
          'Hier wird eine Wurzelgleichung gelöst.',
          [
            `sqrt(${poly([a, k])})+${q}=${c}`,
            `${poly([a, k])}+${q * q}=${c * c}`,
            `${poly([a, 0])}=${c * c - q * q - k}`,
            ...(a > 1 ? [`x=${w}`] : []),
          ],
          1,
          `sqrt(${poly([a, k])})=${r}`,
          'Isoliere zuerst die Wurzel, denn eine Summe darfst du nicht gliedweise quadrieren.',
          `x=${x}`,
          { dom: [-60, 200] },
        )
      : null;
  },
  falseSolution() {
    const r = R.int(2, 6),
      e = R.int(-3, 6),
      a = r * r - r - e,
      x1 = e + r,
      x2 = e + 1 - r;
    return e && a
      ? E(
          'Wurzelgleichung: Welche Zahlen lösen sie wirklich?',
          [
            `sqrt(x${plus(a)})=x${plus(-e)}`,
            { s: `x${plus(a)}=(x${plus(-e)})^2`, sup: true },
            `${poly([1, -2 * e - 1, e * e - a])}=0`,
            `(${poly([1, -x1])})(${poly([1, -x2])})=0`,
            { s: `x=${x1};x=${x2}`, ref: 0, pre: 'Lösung:' },
          ],
          4,
          `x=${x1}`,
          'Quadrieren kann Scheinlösungen erzeugen, darum gehört am Schluss die Probe in der ersten Gleichung dazu.',
        )
      : null;
  },
  denominator() {
    const c = R.int(2, 6),
      k = R.int(-7, 7, 0),
      x = R.int(-8, 9),
      a = c * (x + k),
      w = (a - k) / c;
    return a && whole(w)
      ? E(
          'Hier wird eine Bruchgleichung gelöst.',
          [`${a}/(x${plus(k)})=${c}`, `${a}=${c}x${plus(k)}`, `${a - k}=${c}x`, `x=${w}`],
          1,
          `${a}=${c}(x${plus(k)})`,
          'Beim Multiplizieren mit dem Nenner bleibt er als Ganzes in einer Klammer.',
          `x=${x}`,
        )
      : null;
  },
  denominatorTerm() {
    const x = R.int(-8, 8, 0),
      p = R.int(-6, 6, 0),
      q = R.int(2, 8, p),
      a = (q - p) * x,
      w = (a + p) / q;
    return whole(w) && w
      ? E(
          'Hier wird eine Bruchgleichung gelöst.',
          [`${a}/x${plus(p)}=${q}`, `${a}${plus(p)}=${q}x`, `${a + p}=${q}x`, `x=${w}`],
          1,
          `${a}${pc(p, 'x')}=${q}x`,
          'Multiplizierst du mit $x$, bekommt jeder Summand das $x$, auch die blosse Zahl.',
          `x=${x}`,
        )
      : null;
  },
  cubicLost() {
    const r = R.int(-3, 3, 0),
      p = R.int(-5, 5, 0, r),
      q = R.int(-5, 5, 0, r, p);
    return E(
      `Die Lösung $x=${r}$ wurde durch Probieren gefunden. Gesucht sind alle Lösungen.`,
      [
        `${poly([1, -r - p - q, r * p + r * q + p * q, -r * p * q])}=0`,
        `(x${plus(-r)})(${poly([1, -p - q, p * q])})=0`,
        `(x${plus(-r)})(x${plus(-p)})(x${plus(-q)})=0`,
        `x=${p};x=${q}`,
      ],
      3,
      `x=${r};x=${p};x=${q}`,
      'Auch die geratene Nullstelle gehört zur Lösungsmenge, denn jeder Linearfaktor liefert eine Lösung.',
    );
  },

  /* ---------- inequalities ---------- */
  inequalityFlip() {
    const a = R.int(2, 7),
      x = R.int(-8, 8),
      k = R.int(-12, 12, 0),
      c = -a * x + k,
      o = R.pick(['<', '>', '<=', '>=']),
      T = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[o];
    return Q(
      'Hier wird eine Ungleichung gelöst.',
      [`${poly([-a, k])}${o}${c}`, `-${a}x${o}${c - k}`, `x${o}${x}`],
      2,
      `x${T}${x}`,
      'Teilst du durch eine negative Zahl, dreht sich das Ungleichheitszeichen.',
    );
  },
  inequalityBoth() {
    const a = R.int(1, 4),
      c = a + R.int(2, 5),
      x = R.int(-7, 7),
      k = R.int(-9, 9, 0),
      e = (a - c) * x + k,
      o = R.pick(['<', '>']);
    return e
      ? Q(
          'Hier wird eine Ungleichung gelöst.',
          [`${poly([a, k])}${o}${poly([c, e])}`, `${a - c}x${plus(k)}${o}${e}`, `${a - c}x${o}${e - k}`, `x${o}${x}`],
          3,
          `x${o === '<' ? '>' : '<'}${x}`,
          'Teilst du durch eine negative Zahl, dreht sich das Ungleichheitszeichen.',
        )
      : null;
  },
  inequalitySquare() {
    const r = R.int(2, 9),
      k = R.int(-12, 12, 0),
      o = R.pick(['<', '>', '<=', '>=']),
      less = o[0] === '<',
      eq = o.slice(1);
    return Q(
      'Hier wird eine quadratische Ungleichung gelöst.',
      [`${poly([1, 0, k])}${o}${r * r + k}`, `x^2${o}${r * r}`, `x${o}${r}`],
      2,
      less ? `-${r}${o}x${o}${r}` : `x<${eq}-${r};x${o}${r}`,
      less
        ? 'Bei $x^2$ kleiner als $r^2$ liegt $x$ zwischen $-r$ und $r$.'
        : 'Bei $x^2$ grösser als $r^2$ liegt $x$ rechts von $r$ oder links von $-r$.',
    );
  },
  inequalityFraction() {
    const q = R.int(2, 6),
      x = R.int(1, 8),
      a = q * x;
    return Q(
      'Hier wird eine Bruchungleichung gelöst.',
      [`${a}/x>${q}`, `${a}>${q}x`, `${x}>x`],
      1,
      `0<x<${x}`,
      'Multiplizierst du mit $x$, brauchst du zwei Fälle, denn für negatives $x$ dreht sich das Zeichen: Hier löst kein negatives $x$ die Ungleichung.',
    );
  },
  inequalityAbs() {
    const a = R.int(-6, 6, 0),
      r = R.int(2, 8),
      o = R.pick(['<', '<=']);
    return Q(
      'Hier wird eine Betragsungleichung gelöst.',
      [`abs(x${plus(-a)})${o}${r}`, `x${plus(-a)}${o}${r}`, `x${o}${a + r}`],
      1,
      `-${r}${o}x${plus(-a)}${o}${r}`,
      'Ein Betrag kleiner als $r$ heisst: Der Inhalt liegt zwischen $-r$ und $r$.',
      `${a - r}${o}x${o}${a + r}`,
    );
  },

  /* ---------- exponentials and logarithms ---------- */
  logSum() {
    const a = R.int(2, 9),
      c = R.int(2, 9),
      minus = R.pick([true, false]),
      e = minus ? a * c : a;
    return C(
      'Hier wird zu einem einzigen Logarithmus zusammengefasst.',
      {},
      minus
        ? [`T = ln(${e})-ln(${c})`, `T = ln(${e}-${c})`, `T = ln(${e - c})`]
        : [`T = ln(${e})+ln(${c})`, `T = ln(${e}+${c})`, `T = ln(${e + c})`],
      1,
      minus ? `ln(${e}/${c})` : `ln(${e}*${c})`,
      minus
        ? 'Die Differenz zweier Logarithmen ist der Logarithmus des Quotienten.'
        : 'Die Summe zweier Logarithmen ist der Logarithmus des Produkts.',
      minus ? `ln(${a})` : `ln(${a * c})`,
    );
  },
  logEquation() {
    const a = R.int(2, 6),
      x = R.int(2, 9);
    return a * x - a > 0
      ? E(
          LOES,
          [`ln(x)+ln(${a})=ln(${a * x})`, `x+${a}=${a * x}`, `x=${a * x - a}`],
          1,
          `${a}x=${a * x}`,
          'Die Summe zweier Logarithmen ist der Logarithmus des Produkts, nicht der Summe.',
          `x=${x}`,
        )
      : null;
  },
  expBase() {
    const q = R.pick([2, 3, 5]),
      a = R.int(2, 6),
      x = R.int(2, 4),
      c = a * q ** x;
    return E(
      LOES,
      [`${a}*${q}^x=${c}`, `${a * q}^x=${c}`, `x=ln(${c})/ln(${a * q})`],
      1,
      `${q}^x=${q ** x}`,
      'Der Exponent gehört nur zur Basis, darum teilst du zuerst durch den Faktor davor.',
      `x=${x}`,
    );
  },
  expLn() {
    const k = R.int(2, 6),
      c = R.int(2, 15, k),
      a = R.int(2, 5);
    return E(
      LOES,
      [`${a}*e^(${k}x)=${a * c}`, `e^(${k}x)=${c}`, `${k}x=ln(${c})`, `x=ln(${c}/${k})`],
      3,
      `x=ln(${c})/${k}`,
      'Du teilst den ganzen Logarithmus durch den Faktor, nicht die Zahl darin.',
    );
  },
  powerTen() {
    const p = R.int(2, 7),
      q = -R.int(2, 6),
      a = R.int(2, 4),
      c = R.int(2, 4);
    return p + q
      ? C(
          'Hier wird mit Zehnerpotenzen gerechnet.',
          {},
          [`T = ${a}*10^${p}*${c}*10^(${q})`, `T = ${a * c}*10^${p}*10^(${q})`, `T = ${a * c}*10^(${p * q})`],
          2,
          `${a * c}*10^(${p + q})`,
          'Beim Multiplizieren von Potenzen mit gleicher Basis addierst du die Hochzahlen.',
        )
      : null;
  },

  /* ---------- limits ---------- */
  limitFactor() {
    const a = R.int(2, 9);
    return C(
      `Hier wird ein Grenzwert für $x \\to ${a}$ berechnet.`,
      { law: { L: { at: 'f', x: a } }, tl: { L: '\\text{Grenzwert}' }, wrap: { f: [`\\lim_{x \\to ${a}} `, ''] } },
      [`f = (x^2-${a * a})/(x-${a})`, `f = (x-${a})^2/(x-${a})`, `f = x-${a}`, 'L = 0'],
      1,
      `(x+${a})(x-${a})/(x-${a})`,
      'Eine Differenz von Quadraten wird zu Summe mal Differenz: $a^2-b^2=(a+b)(a-b)$.',
      d(2 * a),
    );
  },
  limitInfinity() {
    const a = R.int(1, 9),
      c = R.int(2, 6),
      k = R.int(1, 9),
      e = R.int(1, 9),
      first = R.pick([true, false]);
    const o = { law: { L: { at: 'f', x: 1e8 } }, tl: { L: '\\text{Grenzwert}' }, wrap: { f: ['\\lim_{x \\to \\infty} ', ''] } },
      start = `f = (${poly([a, k, 0])})/(${poly([c, 0, e])})`,
      mid = `(${a}+${k}/x)/(${c}+${e}/x^2)`,
      goal = 'Hier wird ein Grenzwert für $x \\to \\infty$ berechnet.';
    return first
      ? C(
          goal,
          o,
          [start, `f = (${a}+${k})/(${c}+${e}/x^2)`, `L = ${frac(a + k, c)}`],
          1,
          mid,
          'Du teilst jeden Summanden durch die höchste Potenz: Aus $bx$ wird $b/x$, nicht $b$.',
          frac(a, c),
        )
      : C(
          goal,
          o,
          [start, `f = ${mid}`, `L = (${a}+${k})/(${c}+${e})`, `L = ${frac(a + k, c + e)}`],
          2,
          `${a}/${c}`,
          'Brüche mit $x$ im Nenner streben für $x \\to \\infty$ gegen null.',
          frac(a, c),
        );
  },
  hMethod() {
    const k = R.int(1, 4),
      a = R.int(2, 6),
      K = k > 1 ? k : '';
    return C(
      `Ableitung von $f(x)=${K}x^2$ an der Stelle $${a}$ mit der $h$-Methode:`,
      { v: 'h', law: { m: { at: 'q', x: 0 } }, tl: { q: '\\frac{\\Delta f}{h}', m: `f'(${a})` } },
      [`q = (${K}(${a}+h)^2-${k * a * a})/h`, `q = (${k * a * a}+${K}h^2-${k * a * a})/h`, `q = ${K}h`, 'm = 0'],
      1,
      `(${k * a * a}+${2 * a * k}h+${K}h^2-${k * a * a})/h`,
      'Zum Quadrat einer Summe gehört immer das doppelte Produkt: $(a+h)^2=a^2+2ah+h^2$.',
      d(2 * a * k),
    );
  },

  /* ---------- derivatives ---------- */
  constantKept() {
    const a = R.int(1, 4),
      k = R.int(-6, 6, 0),
      c = R.int(2, 9) * sg(),
      x = R.int(1, 3);
    return C(
      `Gesucht ist die Steigung bei $x=${x}$.`,
      { law: { df: { D: 'f' }, m: { at: 'df', x } }, tl: { m: `f'(${x})` } },
      [`f = ${poly([a, 0, k, c])}`, `df = ${3 * a}x^2${plus(k)}${plus(c)}`, `m = ${3 * a * x * x + k + c}`],
      1,
      poly([3 * a, 0, k]),
      'Eine Zahl ohne $x$ fällt beim Ableiten weg, denn sie ändert sich nicht.',
      d(3 * a * x * x + k),
    );
  },
  negativePower() {
    const a = R.int(2, 7),
      p = R.int(2, 4),
      w = 1 - p;
    return C(
      'Hier wird abgeleitet.',
      { law: { df: { D: 'f' } } },
      [`f = ${a}/x^${p}`, `f = ${a}x^(-${p})`, `df = -${a * p}x^(${w})`, `df = -${a * p}/x${p > 2 ? `^${p - 1}` : ''}`],
      2,
      `-${a * p}x^(-${p + 1})`,
      'Die Hochzahl wird um 1 kleiner, bei negativen Hochzahlen also weiter weg von null.',
      `-${a * p}/x^${p + 1}`,
    );
  },
  rootPower() {
    const a = R.int(1, 6) * 2;
    return C(
      'Hier wird abgeleitet.',
      { law: { df: { D: 'f' } } },
      [`f = ${a}sqrt(x)`, `f = ${a}x^(1/2)`, `df = ${co(a / 2, 'x')}^(1/2)`, `df = ${co(a / 2, 'sqrt(x)')}`],
      2,
      `${co(a / 2, 'x')}^(-1/2)`,
      'Die Hochzahl wird um 1 kleiner: $\\frac{1}{2}-1=-\\frac{1}{2}$.',
      `${a / 2}/sqrt(x)`,
    );
  },
  cosDerivative() {
    const a = R.int(2, 7),
      k = R.int(-6, 6, 0);
    return C(
      'Gesucht ist die Steigung bei $x=\\frac{\\pi}{2}$.',
      { law: { df: { D: 'f' }, m: { at: 'df', x: Math.PI / 2 } }, tl: { m: "f'(\\tfrac{\\pi}{2})" } },
      [`f = ${a}cos(x)${pc(k, 'x')}`, `df = ${a}sin(x)${plus(k)}`, `m = ${a + k}`],
      1,
      `-${a}sin(x)${plus(k)}`,
      'Die Ableitung von $\\cos x$ ist $-\\sin x$, mit Minus.',
      d(k - a),
    );
  },
  productRule() {
    const p = R.int(2, 4),
      dp = `${p}x${p > 2 ? `^${p - 1}` : ''}`,
      [v, dv, tv] = R.pick([
        ['e^x', 'e^x', 'e^x'],
        ['sin(x)', 'cos(x)', '\\sin x'],
        ['ln(x)', '1/x', '\\ln x'],
      ]);
    return C(
      `Hier wird das Produkt von $u(x)=x^${p}$ und $v(x)=${tv}$ abgeleitet.`,
      { g: { u: `x^${p}`, v }, law: { du: { D: 'u' }, dv: { D: 'v' }, df: { D: 'f' } }, given: 1 },
      [`f = x^${p}*${v}`, `du = ${dp}`, `dv = ${dv}`, `df = ${dp}*(${dv})`],
      3,
      `${dp}*${v}+x^${p}*(${dv})`,
      "Produkte leitest du mit der Produktregel ab: $(uv)'=u'v+uv'$.",
    );
  },
  quotientOrder() {
    const a = R.int(1, 5),
      k = R.int(-6, 6, 0),
      c = R.int(1, 4),
      e = R.int(-6, 6, 0),
      D = a * e - k * c,
      V = poly([c, e]);
    return D && Math.abs(D) < 40 && gcd(a, k) === 1 && gcd(c, e) === 1
      ? C(
          'Hier wird mit der Quotientenregel abgeleitet.',
          { law: { df: { D: 'f' } } },
          [`f = (${poly([a, k])})/(${V})`, `df = ((${poly([a, k])})*${c}-${a}(${V}))/(${V})^2`, `df = ${-D}/(${V})^2`],
          1,
          `(${a}(${V})-(${poly([a, k])})*${c})/(${V})^2`,
          "In der Quotientenregel steht zuerst $u'v$ und dann minus $uv'$, die Reihenfolge zählt wegen des Minus.",
          `${D}/(${V})^2`,
        )
      : null;
  },
  quotientSquare() {
    const a = R.int(2, 9),
      k = R.int(1, 8);
    return C(
      'Hier wird mit der Quotientenregel abgeleitet.',
      { law: { df: { D: 'f' } } },
      [`f = ${a}x/(x+${k})`, `df = (${a}(x+${k})-${a}x*1)/(x+${k})`, `df = ${a * k}/(x+${k})`],
      1,
      `(${a}(x+${k})-${a}x*1)/(x+${k})^2`,
      'In der Quotientenregel steht der Nenner im Quadrat.',
      `${a * k}/(x+${k})^2`,
    );
  },
  chainPower() {
    const a = R.int(2, 5),
      k = R.int(-5, 5, 0),
      p = R.int(2, 4),
      x = R.int(-2, 2),
      y = a * x + k;
    return y && Math.abs(y) < 5
      ? C(
          `Gesucht ist die Steigung bei $x=${x}$.`,
          { law: { df: { D: 'f' }, m: { at: 'df', x } }, tl: { m: `f'(${x})` } },
          [`f = (${poly([a, k])})^${p}`, `df = ${p}(${poly([a, k])})${p > 2 ? `^${p - 1}` : ''}`, `m = ${p * y ** (p - 1)}`],
          1,
          `${p * a}(${poly([a, k])})${p > 2 ? `^${p - 1}` : ''}`,
          'Bei der Kettenregel multiplizierst du noch mit der inneren Ableitung.',
          d(p * a * y ** (p - 1)),
        )
      : null;
  },
  chainExp() {
    const a = R.int(2, 6),
      k = R.int(-5, 5, 0, 1, -1),
      [F, G] = R.pick([
        [(s) => `e^(${s})`, (s) => `e^(${s})`],
        [(s) => `sin(${s})`, (s) => `cos(${s})`],
      ]);
    return C(
      'Gesucht ist die Steigung bei $x=0$.',
      { law: { df: { D: 'f' }, m: { at: 'df', x: 0 } }, tl: { m: "f'(0)" } },
      [`f = ${a}${F(`${k}x`)}`, `df = ${a}${G(`${k}x`)}`, `m = ${a}`],
      1,
      `${a * k}${G(`${k}x`)}`,
      'Bei der Kettenregel multiplizierst du noch mit der inneren Ableitung.',
      d(a * k),
    );
  },
  fence() {
    const L = R.int(3, 12) * 8;
    return C(
      `Ein Rechteck an einer Mauer wird mit $${L}$ m Zaun auf drei Seiten eingezäunt. Für welche Breite $x$ ist die Fläche am grössten?`,
      { law: { dA: { D: 'A' }, xm: { zero: 'dA' } }, tl: { A: 'A(x)', dA: "A'(x)", xm: 'x_{\\max}' }, u: { xm: 'm' } },
      [`A = x(${L}-2x)`, `A = ${L}x-2x^2`, `dA = ${L}-2x`, `xm = ${L / 2}`],
      2,
      `${L}-4x`,
      "Beim Ableiten kommt die Hochzahl als Faktor nach vorn: $(2x^2)'=4x$.",
      d(L / 4),
    );
  },
  inflection() {
    const a = R.int(-4, 4, 0),
      c = R.int(1, 5) * 6 * sg(),
      w = -(6 * a + c) / 6;
    return C(
      'Gesucht ist die Wendestelle.',
      { law: { df: { D: 'f' }, ddf: { D: 'df' }, xw: { zero: 'ddf' } } },
      [`f = ${poly([1, 3 * a, c, 0])}`, `df = ${poly([3, 6 * a, c])}`, `ddf = 6x${plus(6 * a)}${plus(c)}`, `xw = ${w}`],
      2,
      poly([6, 6 * a]),
      'Eine Zahl ohne $x$ fällt beim Ableiten weg, denn sie ändert sich nicht.',
      d(-a),
    );
  },
  vertexValue() {
    const x = -R.int(1, 6),
      q = R.int(-9, 9, 0),
      p = -2 * x;
    return C(
      'Gesucht ist der kleinste Funktionswert.',
      { law: { df: { D: 'f' }, xm: { zero: 'df' }, y: { at: 'f', x: 'xm' } }, tl: { y: 'f(x_m)' } },
      [
        `f = ${poly([1, p, q])}`,
        `df = 2x+${p}`,
        `xm = ${x}`,
        `y = (${x})^2+${p}*(${x})${plus(q)}`,
        `y = -${x * x}-${p * -x}${plus(q)}`,
        `y = ${-x * x + p * x + q}`,
      ],
      4,
      `${x * x}-${p * -x}${plus(q)}`,
      'Das Quadrat einer negativen Zahl ist positiv, wenn sie in Klammern steht.',
      d(x * x + p * x + q),
    );
  },
  tangentPoint() {
    const a = R.int(1, 3),
      k = R.int(-6, 6, 0),
      x = R.int(-3, 3, 0),
      y = a * x * x + k,
      m = 2 * a * x;
    return y
      ? C(
          `Gesucht ist die Tangente bei $x_0=${x}$.`,
          { law: { df: { D: 'f' }, m: { at: 'df', x }, y0: { at: 'f', x }, t: `m*(x-(${x}))+y0` }, tl: { t: 't(x)' } },
          [
            `f = ${poly([a, 0, k])}`,
            `df = ${2 * a}x`,
            `m = ${m}`,
            `y0 = ${y}`,
            `t = ${m}(x${plus(x)})${plus(y)}`,
            `t = ${poly([m, m * x + y])}`,
          ],
          4,
          `${m}(x${plus(-x)})${plus(y)}`,
          'In der Punkt-Steigungs-Form steht $x-x_0$: Das Vorzeichen der Stelle dreht sich.',
          poly([m, y - m * x]),
        )
      : null;
  },

  /* ---------- integrals ---------- */
  powerDivide() {
    const p = R.int(2, 4),
      a = R.int(2, 9, p + 1),
      k = R.int(-6, 6, 0);
    return C(
      'Gesucht ist eine Stammfunktion.',
      { law: { F: { A: 'f' } } },
      [`f = ${a}x^${p}${plus(k)}`, `F = ${a}x^${p + 1}${pc(k, 'x')}`],
      1,
      `${frac(a, p + 1)}*x^${p + 1}${pc(k, 'x')}`,
      'Beim Integrieren einer Potenz teilst du durch die neue Hochzahl.',
    );
  },
  negativeIntegral() {
    const a = R.int(2, 9),
      p = R.int(2, 3);
    return C(
      'Gesucht ist eine Stammfunktion.',
      { law: { F: { A: 'f' } } },
      [
        `f = ${a * (p - 1)}/x^${p}`,
        `f = ${a * (p - 1)}x^(-${p})`,
        `F = ${a * (p - 1)}x^(-${p + 1})/(-${p + 1})`,
        `F = -${frac(a * (p - 1), p + 1)}*x^(-${p + 1})`,
      ],
      2,
      `${a * (p - 1)}x^(-${p - 1})/(-${p - 1})`,
      `Beim Integrieren wird die Hochzahl um 1 grösser, aus $-${p}$ wird also $-${p - 1}$.`,
      `-${a}/x${p > 2 ? '^2' : ''}`,
    );
  },
  sinIntegral() {
    const a = R.int(2, 9),
      k = R.int(1, 4) * 2;
    return C(
      'Gesucht ist eine Stammfunktion.',
      { law: { F: { A: 'f' } } },
      [`f = ${a}sin(x)+${k}x`, `F = ${a}cos(x)+${co(k / 2, 'x^2')}`],
      1,
      `-${a}cos(x)+${co(k / 2, 'x^2')}`,
      'Leite zur Probe ab: $\\cos x$ gibt $-\\sin x$, die Stammfunktion von $\\sin x$ braucht also ein Minus.',
    );
  },
  constantC() {
    const a = R.int(1, 4),
      k = R.int(1, 5),
      x = R.int(1, 3),
      y = R.int(-6, 9, 0),
      v = a * x * x + k * x;
    return C(
      `Gesucht ist die Stammfunktion mit $F(${x})=${y}$.`,
      { g: { y1: y }, law: { G: { A: 'f' }, w: { at: 'G', x }, C: 'y1-w', F: 'G+C' }, tl: { G: 'F_0(x)', w: `F_0(${x})` } },
      [`f = ${poly([2 * a, k])}`, `G = ${poly([a, k, 0])}`, `w = ${v}`, `C = ${y}+${v}`, `F = ${poly([a, k, y + v])}`],
      3,
      `${y}-${v}`,
      'Aus $F_0(x)+C=y$ folgt $C=y-F_0(x)$, beim Hinüberbringen wechselt das Vorzeichen.',
      poly([a, k, y - v]),
    );
  },
  innerFactor() {
    const k = R.int(2, 6),
      a = R.int(2, 9, k),
      [F, G, s] = R.pick([
        ['e^', 'e^', ''],
        ['cos', 'sin', ''],
        ['sin', 'cos', '-'],
      ]),
      w = R.pick([`${s}${a * k}`, `${s}${a}`]);
    return C(
      'Gesucht ist eine Stammfunktion.',
      { law: { F: { A: 'f' } } },
      [`f = ${a}${F}(${k}x)`, `F = ${w}${G}(${k}x)`],
      1,
      `${s}${frac(a, k)}*${G}(${k}x)`,
      'Bei einer linearen inneren Funktion teilst du durch die innere Ableitung.',
    );
  },
  innerPower() {
    const a = R.int(2, 5),
      k = R.int(-7, 7, 0),
      p = R.int(2, 4);
    return C(
      'Gesucht ist eine Stammfunktion.',
      { law: { F: { A: 'f' } } },
      [`f = (${poly([a, k])})^${p}`, `F = (${poly([a, k])})^${p + 1}/${p + 1}`],
      1,
      `(${poly([a, k])})^${p + 1}/${a * (p + 1)}`,
      'Bei einer linearen inneren Funktion teilst du zusätzlich durch die innere Ableitung.',
    );
  },
  boundsMinus() {
    const u = R.int(1, 2),
      o = u + R.int(2, 4),
      k = R.int(2, 5) * 2,
      F = (x) => x * x - k * x,
      A = F(u),
      B = F(o);
    return A < 0 && B
      ? C(
          'Hier wird ein bestimmtes Integral berechnet.',
          {
            law: { F: { A: 'f' }, I: `(${o}^2-${k}*${o})-(${u}^2-${k}*${u})` },
            wrap: { f: [`\\int_{${u}}^{${o}} \\left(`, '\\right) dx'], F: ['\\left[', `\\right]_{${u}}^{${o}}`] },
          },
          [`f = 2x-${k}`, `F = x^2-${k}x`, `I = ${B}-(${A})`, `I = ${B}${A}`, `I = ${B + A}`],
          3,
          `${B}+${-A}`,
          'Ziehst du einen negativen Wert ab, wird aus zwei Minus ein Plus.',
          d(B - A),
        )
      : null;
  },
  boundsSwap() {
    const u = R.int(0, 2),
      o = u + R.int(1, 3),
      a = R.int(1, 3),
      k = R.int(1, 6),
      F = (x) => a * x ** 3 + k * x;
    return C(
      'Hier wird ein bestimmtes Integral berechnet.',
      {
        law: { F: { A: 'f' }, I: `(${a}*${o}^3+${k}*${o})-(${a}*${u}^3+${k}*${u})` },
        wrap: { f: [`\\int_{${u}}^{${o}} \\left(`, '\\right) dx'], F: ['\\left[', `\\right]_{${u}}^{${o}}`] },
      },
      [`f = ${3 * a}x^2+${k}`, `F = ${poly([a, 0, k, 0])}`, `I = ${F(u)}-${F(o)}`, `I = ${F(u) - F(o)}`],
      2,
      `${F(o)}-${F(u)}`,
      'Es gilt obere Grenze minus untere Grenze: $F(b)-F(a)$.',
      d(F(o) - F(u)),
    );
  },
  areaBetween() {
    const k = R.int(1, 5),
      e = R.int(1, 6, k);
    return C(
      `Gesucht ist die Differenz $f(x)-g(x)$ für die Fläche zwischen $f(x)=${k > 1 ? k : ''}x$ und $g(x)=x^2-${e > 1 ? e : ''}x$.`,
      { law: { D: `${k}x-(x^2-${e}x)`, F: { A: 'D' } }, tl: { D: 'f(x)-g(x)', F: 'F(x)' }, given: 0 },
      [
        `D = ${poly([k, 0])}-(${poly([1, -e, 0])})`,
        `D = ${poly([k, 0])}-x^2-${poly([e, 0])}`,
        `D = ${poly([-1, k - e, 0])}`,
        `F = -x^3/3${plus(k - e).replace(/\d+/, '')}${frac(Math.abs(k - e), 2)}*x^2`,
      ],
      1,
      `${poly([k, 0])}-x^2+${poly([e, 0])}`,
      'Setze die abgezogene Funktion in Klammern: Das Minus dreht jedes ihrer Vorzeichen um.',
      `-x^3/3+${frac(k + e, 2)}*x^2`,
    );
  },

  /* ---------- geometry ---------- */
  cathetus() {
    const [a, k, c] = R.pick([
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [8, 15, 17],
        [6, 8, 10],
        [12, 5, 13],
        [9, 12, 15],
        [7, 24, 25],
      ]),
      w = c * c + a * a;
    return C(
      `Rechtwinkliges Dreieck mit Hypotenuse $c=${c}$ und Kathete $a=${a}$. Gesucht ist $b$.`,
      { g: { a, c }, law: { q: 'c^2-a^2', b: 'sqrt(q)' }, tl: { q: 'b^2' } },
      ['q = c^2+a^2', `q = ${c * c}+${a * a}`, `q = ${w}`, `b = sqrt(${w})`],
      0,
      'c^2-a^2',
      'Nur die Hypotenuse ist die Summe der Quadrate, für eine Kathete ziehst du ab.',
      d(k),
    );
  },
  rootSum() {
    const [a, k, c] = R.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [6, 8, 10],
      [9, 12, 15],
      [7, 24, 25],
    ]);
    return C(
      `Rechtwinkliges Dreieck mit den Katheten $a=${a}$ und $b=${k}$. Gesucht ist die Hypotenuse.`,
      { g: { a, b: k }, law: { c: 'sqrt(a^2+b^2)' } },
      ['c = sqrt(a^2+b^2)', `c = sqrt(${a * a}+${k * k})`, `c = ${a}+${k}`, `c = ${a + k}`],
      2,
      `sqrt(${c * c})`,
      'Die Wurzel aus einer Summe ist nicht die Summe der Wurzeln: Rechne zuerst die Summe aus.',
      d(c),
    );
  },
  sineSide() {
    const [w, s] = R.pick([
        [30, 0.5],
        [37, 0.6],
        [53, 0.8],
      ]),
      H = R.int(2, 9) * 10;
    return dec(2, H / s)
      ? C(
          `Rechtwinkliges Dreieck: Hypotenuse $H=${H}$, $\\sin\\alpha=${s}$ ($\\alpha \\approx ${w}^\\circ$). Gesucht ist die Gegenkathete $G$.`,
          { g: { H, sa: s }, law: { G: 'H*sa' } },
          ['G = H/sa', `G = ${H}/${s}`, `G = ${d(H / s)}`],
          0,
          'H*sa',
          'Aus $\\sin\\alpha=\\frac{G}{H}$ folgt $G=H\\cdot\\sin\\alpha$, und eine Kathete ist nie länger als die Hypotenuse.',
          d(H * s),
        )
      : null;
  },
  trigPythagoras() {
    const [a, k, c] = R.pick([
      [3, 4, 5],
      [4, 3, 5],
      [5, 12, 13],
      [12, 5, 13],
      [8, 15, 17],
      [15, 8, 17],
    ]);
    return C(
      `Bekannt: $\\sin\\alpha=\\frac{${a}}{${c}}$, $\\alpha$ spitz. Gesucht ist $\\cos\\alpha$.`,
      { g: { sa: a / c }, law: { q: '1-sa^2', ca: 'sqrt(q)' }, tl: { q: '\\cos^2\\alpha' } },
      ['q = 1-sa^2', `q = 1-${a * a}/${c * c}`, `ca = 1-${a}/${c}`, `ca = ${frac(c - a, c)}`],
      2,
      `sqrt(${k * k}/${c * c})`,
      'Du darfst die Wurzel nicht aus jedem Glied einzeln ziehen: Fasse zuerst zu einem Bruch zusammen.',
      `${k}/${c}`,
    );
  },
  quadrantSign() {
    const [a, k, c] = R.pick([
      [3, 4, 5],
      [4, 3, 5],
      [5, 12, 13],
      [12, 5, 13],
      [8, 15, 17],
      [15, 8, 17],
    ]);
    return C(
      `Bekannt: $\\sin\\alpha=\\frac{${a}}{${c}}$ und $90^\\circ<\\alpha<180^\\circ$. Gesucht ist $\\cos\\alpha$.`,
      { g: { sa: a / c }, law: { q: '1-sa^2', ca: '-sqrt(q)' }, tl: { q: '\\cos^2\\alpha' } },
      ['q = 1-sa^2', `q = 1-${a * a}/${c * c}`, `q = ${k * k}/${c * c}`, `ca = ${k}/${c}`],
      3,
      `-${k}/${c}`,
      'Im zweiten Quadranten ist der Kosinus negativ, darum gilt die negative Wurzel.',
    );
  },
  cosAddition() {
    const [a, k] = R.pick([
        [3, 4],
        [4, 3],
      ]),
      [p, q] = R.pick([
        [5, 12],
        [12, 5],
      ]),
      cos = R.pick([true, false]),
      g = { sa: a / 5, ca: k / 5, sb: p / 13, cb: q / 13 },
      given = `$\\sin\\alpha=\\frac{${a}}{5}$, $\\cos\\alpha=\\frac{${k}}{5}$, $\\sin\\beta=\\frac{${p}}{13}$, $\\cos\\beta=\\frac{${q}}{13}$.`;
    return cos
      ? C(
          `Bekannt: ${given} Gesucht ist $\\cos(\\alpha+\\beta)$.`,
          { g, law: { T: 'ca*cb-sa*sb' }, tl: { T: '\\cos(\\alpha+\\beta)' } },
          ['T = ca*cb+sa*sb', `T = ${k * q}/65+${a * p}/65`, `T = ${frac(k * q + a * p, 65)}`],
          0,
          'ca*cb-sa*sb',
          'Beim Kosinus einer Summe kehrt sich das Zeichen um: Es steht ein Minus.',
          frac(k * q - a * p, 65),
        )
      : C(
          `Bekannt: ${given} Gesucht ist $\\sin(\\alpha+\\beta)$.`,
          { g, law: { T: 'sa*cb+ca*sb' }, tl: { T: '\\sin(\\alpha+\\beta)' } },
          ['T = sa+sb', `T = ${a * 13}/65+${p * 5}/65`, `T = ${frac(a * 13 + p * 5, 65)}`],
          0,
          'sa*cb+ca*sb',
          'Den Sinus einer Summe darfst du nicht aufteilen, es gilt $\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta$.',
          frac(a * q + k * p, 65),
        );
  },
  trigSecond() {
    const [f, c, x1, x2] = R.pick([
        ['sin', '1/2', 'pi/6', '5pi/6'],
        ['sin', 'sqrt(3)/2', 'pi/3', '2pi/3'],
        ['cos', '1/2', 'pi/3', '5pi/3'],
        ['cos', 'sqrt(2)/2', 'pi/4', '7pi/4'],
        ['tan', '1', 'pi/4', '5pi/4'],
      ]),
      a = R.int(2, 6);
    return E(
      'Gesucht sind alle Lösungen mit $0 \\le x < 2\\pi$.',
      [`${a}${f}(x)=${c === '1' ? a : `${a}*(${c})`}`, `${f}(x)=${c}`, `x=${x1}`],
      2,
      `x=${x1};x=${x2}`,
      `Im Intervall von $0$ bis $2\\pi$ hat diese Gleichung zwei Lösungen: ${{ sin: 'Beim Sinus ist die zweite $\\pi-x_1$', cos: 'Beim Kosinus ist die zweite $2\\pi-x_1$', tan: 'Beim Tangens ist die zweite $x_1+\\pi$' }[f]}.`,
      undefined,
      { dom: [0, 2 * Math.PI] },
    );
  },
  trigInner() {
    const k = R.int(2, 3),
      [f, c, p, q, D] = R.pick([
        ['sin', '1/2', 1, 5, 6],
        ['sin', 'sqrt(3)/2', 1, 2, 3],
        ['cos', '1/2', 1, 5, 3],
        ['cos', 'sqrt(2)/2', 1, 7, 4],
      ]),
      P = (a, e) => {
        const g = gcd(a, e);
        return `${a / g > 1 ? a / g : ''}pi${e / g > 1 ? `/${e / g}` : ''}`;
      };
    return E(
      `Gesucht sind alle Lösungen mit $0 \\le x < ${k === 2 ? '\\pi' : '\\frac{2\\pi}{3}'}$.`,
      [`${f}(${k}x)=${c}`, `${k}x=${P(p, D)};${k}x=${P(q, D)}`, `x=${P(p * k, D)};x=${P(q * k, D)}`],
      2,
      `x=${P(p, D * k)};x=${P(q, D * k)}`,
      `Aus $${k}x$ wird $x$, wenn du durch ${k} teilst, nicht wenn du multiplizierst.`,
      undefined,
      { dom: [0, (2 * Math.PI) / k] },
    );
  },
  sineRule() {
    const a = R.int(3, 12),
      sa = R.pick([0.4, 0.5, 0.8]),
      sb = R.pick([0.2, 0.4, 0.5, 0.8]);
    return sa !== sb && dec(2, (a * sa) / sb, (a * sb) / sa)
      ? C(
          `Sinussatz im Dreieck: $a=${a}$, $\\sin\\alpha=${sa}$, $\\sin\\beta=${sb}$. Gesucht ist $b$.`,
          { g: { a, sa, sb }, law: { b: 'a*sb/sa' } },
          ['b = a*sa/sb', `b = ${a}*${sa}/${sb}`, `b = ${d((a * sa) / sb)}`],
          0,
          'a*sb/sa',
          'Aus $\\frac{a}{\\sin\\alpha}=\\frac{b}{\\sin\\beta}$ folgt: Der Sinus des gesuchten Gegenwinkels steht im Zähler.',
          d((a * sb) / sa),
        )
      : null;
  },
  cosineRule() {
    const [a0, k0, c0, w] = R.pick([
        [3, 5, 7, 120],
        [7, 8, 13, 120],
        [5, 16, 19, 120],
        [3, 8, 7, 60],
        [5, 8, 7, 60],
        [7, 15, 13, 60],
      ]),
      s = R.int(1, 2),
      a = a0 * s,
      k = k0 * s,
      c = c0 * s,
      cg = w === 60 ? 0.5 : -0.5,
      S = a * a + k * k,
      P = 2 * a * k,
      bad = w === 60 ? `${d(S - P)}*0.5` : `${S}-${P / 2}`,
      wv = w === 60 ? (S - P) / 2 : S - P / 2;
    return wv > 0
      ? C(
          `Dreieck mit $a=${a}$, $b=${k}$, $\\gamma=${w}^\\circ$, $\\cos\\gamma=${cg}$. Gesucht ist $c$.`,
          { g: { a, b: k, cg }, law: { q: 'a^2+b^2-2*a*b*cg', c: 'sqrt(q)' }, tl: { q: 'c^2' } },
          ['q = a^2+b^2-2*a*b*cg', `q = ${S}-${P}*${b(cg)}`, `q = ${bad}`, `q = ${d(wv)}`, `c = sqrt(${d(wv)})`],
          2,
          `${S}${w === 60 ? '-' : '+'}${P / 2}`,
          w === 60
            ? 'Punkt vor Strich: Der Kosinus gehört nur zum Produkt $2ab$.'
            : 'Bei einem stumpfen Winkel ist der Kosinus negativ, aus Minus mal Minus wird Plus.',
          d(c),
        )
      : null;
  },
  sideBetween() {
    const A = [R.int(1, 6), -R.int(1, 6)],
      B = [R.int(-6, 7, 0, A[0]), R.int(1, 7)];
    return C(
      `Gesucht ist $\\overrightarrow{AB}$ mit $A(${A.join('|')})$ und $B(${B.join('|')})$.`,
      { g: { xA: A[0], yA: A[1], xB: B[0], yB: B[1] }, law: { x: 'xB-xA', y: 'yB-yA' }, v: 'none', tl: { x: 'x', y: 'y' } },
      [`x = ${B[0]}-${A[0]}`, `x = ${B[0] - A[0]}`, `y = ${B[1]}-${-A[1]}`, `y = ${B[1] + A[1]}`],
      2,
      `${B[1]}-(${A[1]})`,
      'Rechne Endpunkt minus Anfangspunkt und setze negative Koordinaten in Klammern.',
      d(B[1] - A[1]),
    );
  },
  combination() {
    const r = R.int(2, 5),
      s = R.int(2, 5),
      a = [R.int(-5, 6, 0), R.int(1, 6)],
      c = [R.int(1, 6), -R.int(1, 5)];
    return C(
      `Gesucht ist $\\vec v=${r}\\vec a-${s}\\vec b$ mit $\\vec a=${vec(...a)}$ und $\\vec b=${vec(...c)}$.`,
      { law: { x: `${r}*${b(a[0])}-${s}*${c[0]}`, y: `${r}*${a[1]}-${s}*(${c[1]})` }, v: 'none', tl: { x: 'v_1', y: 'v_2' } },
      [`x = ${r * a[0]}-${s * c[0]}`, `x = ${r * a[0] - s * c[0]}`, `y = ${r * a[1]}-${-s * c[1]}`, `y = ${r * a[1] + s * c[1]}`],
      2,
      `${r * a[1]}+${-s * c[1]}`,
      'Minus mal Minus gibt Plus, auch wenn du eine negative Komponente abziehst.',
      d(r * a[1] - s * c[1]),
    );
  },
  midpoint() {
    const A = [R.int(-6, 6, 0), R.int(1, 7)],
      B = [A[0] + 2 * R.int(1, 5), A[1] + 2 * R.int(1, 5)];
    return C(
      `Gesucht ist die Mitte der Strecke von $A(${A.join('|')})$ nach $B(${B.join('|')})$.`,
      { law: { x: `(${A[0]}+${b(B[0])})/2`, y: `(${A[1]}+${B[1]})/2` }, v: 'none', tl: { x: 'x_M', y: 'y_M' } },
      [`x = (${A[0]}+${b(B[0])})/2`, `x = ${(A[0] + B[0]) / 2}`, `y = (${B[1]}-${A[1]})/2`, `y = ${(B[1] - A[1]) / 2}`],
      2,
      `(${A[1]}+${B[1]})/2`,
      'Die Mitte ist der Mittelwert der Koordinaten: addieren und halbieren, nicht abziehen.',
      d((A[1] + B[1]) / 2),
    );
  },
  normSign() {
    const v = R.shuffle(
        R.pick([
          [1, 2, 2],
          [2, 3, 6],
          [1, 4, 8],
          [2, 6, 9],
          [4, 4, 7],
          [2, 4, 4],
        ]),
      ),
      t = [v[0], -v[1], v[2]],
      S = v.reduce((s, x) => s + x * x, 0),
      w = S - 2 * v[1] ** 2;
    return w > 0
      ? C(
          `Wie lang ist $\\vec v=${vec(...t)}$?`,
          { g: { a: t[0], b: t[1], c: t[2] }, law: { L: 'sqrt(a^2+b^2+c^2)' }, tl: { L: '|\\vec v|' } },
          [`L = sqrt(${t[0]}^2+(${t[1]})^2+${t[2]}^2)`, `L = sqrt(${v[0] ** 2}-${v[1] ** 2}+${v[2] ** 2})`, `L = sqrt(${w})`],
          1,
          `sqrt(${v[0] ** 2}+${v[1] ** 2}+${v[2] ** 2})`,
          'Das Quadrat einer negativen Komponente ist positiv.',
          d(Math.sqrt(S)),
        )
      : null;
  },
  normNoSquares() {
    const [a, k, c] = R.pick([
      [3, 4, 5],
      [5, 12, 13],
      [6, 8, 10],
      [8, 15, 17],
      [9, 12, 15],
      [12, 5, 13],
    ]);
    return C(
      `Wie lang ist $\\vec v=${vec(a, k)}$?`,
      { g: { x: a, y: k }, v: 'none', law: { L: 'sqrt(x^2+y^2)' }, tl: { L: '|\\vec v|' } },
      ['L = sqrt(x^2+y^2)', `L = sqrt(${a}+${k})`, `L = sqrt(${a + k})`],
      1,
      `sqrt(${a * a}+${k * k})`,
      'Unter der Wurzel stehen die Quadrate der Komponenten, wie beim Satz des Pythagoras.',
      d(c),
    );
  },
  scalarSign() {
    const a = [R.int(2, 6), -R.int(1, 5), R.int(1, 5)],
      c = [R.int(1, 5), R.int(2, 5), R.int(1, 6)],
      p = a.map((x, i) => x * c[i]);
    return C(
      `Gesucht ist $\\vec a \\cdot \\vec b$ mit $\\vec a=${vec(...a)}$ und $\\vec b=${vec(...c)}$.`,
      { law: { s: a.map((x, i) => `${b(x)}*${c[i]}`).join('+') }, tl: { s: '\\vec a \\cdot \\vec b' } },
      [`s = ${a.map((x, i) => `${b(x)}*${c[i]}`).join('+')}`, `s = ${p[0]}+${-p[1]}+${p[2]}`, `s = ${p[0] - p[1] + p[2]}`],
      1,
      `${p[0]}${p[1]}+${p[2]}`,
      'Multipliziere jede Komponente mit ihrem Vorzeichen: Minus mal Plus gibt Minus.',
      d(p[0] + p[1] + p[2]),
    );
  },
  angleNorms() {
    const [p, q] = R.pick([
        [
          [3, 4],
          [5, 12],
        ],
        [
          [4, 3],
          [12, 5],
        ],
        [
          [3, 4],
          [4, 3],
        ],
        [
          [6, 8],
          [3, 4],
        ],
        [
          [5, 12],
          [3, 4],
        ],
        [
          [8, 6],
          [5, 12],
        ],
      ]),
      s = p[0] * q[0] + p[1] * q[1],
      A = Math.hypot(...p),
      B = Math.hypot(...q);
    return C(
      `Gesucht ist $\\cos\\varphi$ für $\\vec a=${vec(...p)}$ und $\\vec b=${vec(...q)}$.`,
      { g: { A, B }, law: { s: `${p[0]}*${q[0]}+${p[1]}*${q[1]}`, k: 's/(A*B)' }, tl: { s: '\\vec a \\cdot \\vec b', k: '\\cos\\varphi' } },
      [`s = ${p[0] * q[0]}+${p[1] * q[1]}`, `s = ${s}`, `k = ${s}/(${A}+${B})`, `k = ${frac(s, A + B)}`],
      2,
      `${s}/(${A}*${B})`,
      'Im Nenner steht das Produkt der beiden Beträge, nicht ihre Summe.',
      frac(s, A * B),
    );
  },
  crossSecond() {
    const a = [R.int(1, 5), R.int(1, 5), R.int(1, 5)],
      c = [R.int(1, 5), R.int(1, 5), R.int(1, 5)],
      F = (i, j) => `${a[i]}*${c[j]}-${a[j]}*${c[i]}`,
      z = a[0] * c[2] - a[2] * c[0];
    return z
      ? C(
          `Kreuzprodukt $\\vec v=\\vec a\\times\\vec b$ mit $\\vec a=${vec(...a)}$ und $\\vec b=${vec(...c)}$:`,
          {
            g: { a1: a[0], a2: a[1], a3: a[2], b1: c[0], b2: c[1], b3: c[2] },
            v: 'none',
            law: { x: 'a2*b3-a3*b2', y: 'a3*b1-a1*b3', z: 'a1*b2-a2*b1' },
            tl: { x: 'v_1', y: 'v_2', z: 'v_3' },
          },
          [`x = ${F(1, 2)}`, `y = ${F(0, 2)}`, `z = ${F(0, 1)}`],
          1,
          F(2, 0),
          'Bei der zweiten Komponente läuft es umgekehrt: $a_3b_1-a_1b_3$.',
        )
      : null;
  },
  crossPlus() {
    const a = [R.int(1, 5), R.int(1, 5), R.int(1, 5)],
      c = [R.int(1, 5), R.int(1, 5), R.int(1, 5)],
      k = R.int(0, 2),
      n0 = 'xyz'[k],
      P = [
        [1, 2],
        [2, 0],
        [0, 1],
      ],
      F = ([i, j], o) => `${a[i]}*${c[j]}${o}${a[j]}*${c[i]}`;
    return C(
      `Kreuzprodukt $\\vec v=\\vec a\\times\\vec b$ mit $\\vec a=${vec(...a)}$ und $\\vec b=${vec(...c)}$:`,
      {
        g: { a1: a[0], a2: a[1], a3: a[2], b1: c[0], b2: c[1], b3: c[2] },
        v: 'none',
        law: { x: 'a2*b3-a3*b2', y: 'a3*b1-a1*b3', z: 'a1*b2-a2*b1' },
        tl: { x: 'v_1', y: 'v_2', z: 'v_3' },
      },
      ['x', 'y', 'z'].map((m, i) => `${m} = ${F(P[i], m === n0 ? '+' : '-')}`),
      k,
      F(P[k], '-'),
      'Jede Komponente ist eine Differenz: über Kreuz multiplizieren und abziehen.',
    );
  },
  triangleHalf() {
    const u = [R.int(2, 7), R.int(1, 5)],
      v = [-R.int(1, 5), R.int(2, 7)],
      D = u[0] * v[1] - u[1] * v[0],
      first = R.pick([true, false]),
      W = u[0] * v[1] + u[1] * v[0],
      goal = `Gesucht ist die Fläche des Dreiecks, das $\\vec u=${vec(...u)}$ und $\\vec v=${vec(...v)}$ aufspannen.`,
      o = { law: { D: `${u[0]}*${v[1]}-${u[1]}*(${v[0]})`, A: 'abs(D)/2' }, tl: { D: '\\det' } };
    return first
      ? C(
          goal,
          o,
          [`D = ${u[0]}*${v[1]}-${u[1]}*(${v[0]})`, `D = ${D}`, `A = ${D}`],
          2,
          `${D}/2`,
          'Die Determinante gibt das Parallelogramm, das Dreieck ist die Hälfte davon.',
        )
      : W > 0
        ? C(
            goal,
            o,
            [`D = ${u[0]}*${v[1]}-${u[1]}*(${v[0]})`, `D = ${u[0] * v[1]}-${-u[1] * v[0]}`, `D = ${W}`, `A = ${W}/2`],
            1,
            `${u[0] * v[1]}+${-u[1] * v[0]}`,
            'Minus mal Minus gibt Plus: Setze negative Komponenten in Klammern.',
            `${D}/2`,
          )
        : null;
  },
  slopeFlip() {
    const x1 = R.int(-5, 4),
      y1 = R.int(-5, 5),
      D = R.int(2, 5),
      H = R.int(1, 9, D);
    return C(
      `Gesucht ist die Steigung der Geraden durch $P(${x1}|${y1})$ und $Q(${x1 + D}|${y1 + H})$.`,
      { law: { m: `(${y1 + H}-${b(y1)})/(${x1 + D}-${b(x1)})` } },
      [`m = (${x1 + D}-${b(x1)})/(${y1 + H}-${b(y1)})`, `m = ${D}/${H}`],
      0,
      `(${y1 + H}-${b(y1)})/(${x1 + D}-${b(x1)})`,
      'Steigung ist Höhenunterschied durch waagrechten Unterschied: $y$ steht im Zähler.',
      frac(H, D),
    );
  },
  lineForm() {
    const m = R.int(-4, 4, 0, 1, -1),
      q = R.int(-6, 6, 0),
      k = R.int(2, 5),
      a = -m * k,
      by = (i) => [[i, 1]];
    return E(
      'Die Koordinatenform soll zu $y=mx+q$ werden.',
      [`${a}x+${k}y=${k * q}`, { s: `${k}y=${poly([a, k * q])}`, by: by(0) }, { s: `y=${poly([-m, q])}`, by: by(1) }],
      1,
      `${k}y=${poly([-a, k * q])}`,
      'Ziehst du den $x$-Term auf beiden Seiten ab, steht er rechts mit umgekehrtem Vorzeichen.',
      `y=${poly([m, q])}`,
    );
  },
  distanceRoot() {
    const [a, k, r] = R.pick([
        [3, 4, 5],
        [4, 3, 5],
        [6, 8, 10],
        [5, 12, 13],
      ]),
      x = R.int(1, 6),
      y = R.int(1, 6),
      c = R.int(-9, 9, 0),
      Z = a * x + k * y + c;
    return Z > 0
      ? C(
          `Abstand des Punktes $P(${x}|${y})$ von der Geraden $${a}x+${k}y${plus(c)}=0$:`,
          { law: { D: `abs(${a}*${x}+${k}*${y}+${b(c)})/sqrt(${a}^2+${k}^2)` }, tl: { D: 'd' } },
          [`D = abs(${a}*${x}+${k}*${y}${plus(c)})/sqrt(${a}^2+${k}^2)`, `D = ${Z}/sqrt(${a * a + k * k})`, `D = ${Z}/${a + k}`],
          2,
          `${Z}/${r}`,
          'Die Wurzel aus $a^2+b^2$ ist nicht $a+b$: Addiere zuerst die Quadrate.',
        )
      : null;
  },
  circleSign() {
    const x = -R.int(1, 7),
      y = R.int(1, 7),
      r = R.int(2, 9),
      q = `(x+${-x})^2+(y-${y})^2=${r * r}`,
      first = R.pick([true, false]),
      by = [[0, 1]];
    return first
      ? E(
          `Gesucht ist die Gleichung des Kreises mit $M(${x}|${y})$ und $r=${r}$.`,
          [
            { s: `(x${x})^2+(y-${y})^2=${r}^2`, by: q },
            { s: `(x${x})^2+(y-${y})^2=${r * r}`, by },
          ],
          0,
          `(x+${-x})^2+(y-${y})^2=${r}^2`,
          'In der Kreisgleichung steht $x-x_M$: Bei negativem $x_M$ wird daraus ein Plus.',
          q,
          { given: 0 },
        )
      : E(
          `Gesucht ist die Gleichung des Kreises mit $M(${x}|${y})$ und $r=${r}$.`,
          [
            { s: `(x-(${x}))^2+(y-${y})^2=${r}^2`, by: q },
            { s: `(x+${-x})^2+(y-${y})^2=${r}`, by },
          ],
          1,
          q,
          'Rechts in der Kreisgleichung steht $r^2$, nicht $r$.',
          undefined,
          { given: 0 },
        );
  },
  lineCircle() {
    const [p, q, r] = R.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [9, 12, 15],
      ]),
      a = q - p,
      W = r * r - a * a;
    return E(
      `Die Gerade $y=x+${a}$ schneidet den Kreis $x^2+y^2=${r * r}$. Gesucht sind die $x$-Werte.`,
      [`x^2+(x+${a})^2=${r * r}`, `x^2+x^2+${a * a}=${r * r}`, `2x^2=${W}`, `x=sqrt(${W / 2});x=-sqrt(${W / 2})`],
      1,
      `x^2+x^2+${2 * a}x+${a * a}=${r * r}`,
      'Zum Quadrat einer Summe gehört immer das doppelte Produkt: $(a+b)^2=a^2+2ab+b^2$.',
      `x=${p};x=${-q}`,
    );
  },

  /* ---------- statistics, probability, money ---------- */
  variance() {
    const D = [R.int(-6, 6), R.int(-6, 6), R.int(-6, 6)];
    D.push(-D[0] - D[1] - D[2]);
    const S = D.reduce((s, x) => s + x * x, 0),
      s = Math.sqrt(S / 4),
      m = R.int(10, 20),
      first = R.pick([true, false]),
      xs = D.map((x) => x + m);
    if (!S || !whole(s) || s < 2 || D.some((x) => !x)) return null;
    const goal = `Daten: ${xs.join('; ')}. Gesucht ist die Standardabweichung (Division durch $n$).`,
      sum = D.map((x) => x * x).join('+'),
      o = {
        law: { m: `(${xs.join('+')})/4`, V: `((${D[0]})^2+(${D[1]})^2+(${D[2]})^2+(${D[3]})^2)/4`, s: 'sqrt(V)' },
        tl: { m: '\\bar x', V: '\\tilde s^2', s: '\\tilde s' },
      };
    return first
      ? C(
          goal,
          o,
          [`m = ${m}`, `V = (${sum})/4`, `V = ${S / 4}`, `s = ${S / 4}`],
          3,
          `sqrt(${S / 4})`,
          'Die Standardabweichung ist die Wurzel aus der Varianz.',
        )
      : C(
          goal,
          o,
          [`m = ${m}`, `V = ${sum}`, `V = ${S}`, `s = sqrt(${S})`],
          1,
          `(${sum})/4`,
          'Die Varianz ist der Mittelwert der quadrierten Abweichungen: Teile durch die Anzahl.',
          d(s),
        );
  },
  atLeastOne() {
    const k = R.int(2, 3),
      N = R.pick([4, 5, 6, 10]);
    return C(
      `Ein Feld trifft man mit Wahrscheinlichkeit $\\frac{1}{${N}}$. Wie gross ist $P$ für mindestens einen Treffer in ${k} Versuchen?`,
      { law: { P: `1-(1-1/${N})^${k}` } },
      [`P = 1-(1/${N})^${k}`, `P = 1-1/${N ** k}`, `P = ${N ** k - 1}/${N ** k}`],
      0,
      `1-(${N - 1}/${N})^${k}`,
      'Das Gegenteil von «mindestens ein Treffer» ist «jedes Mal daneben».',
      frac(N ** k - (N - 1) ** k, N ** k),
    );
  },
  orOverlap() {
    const p = R.int(3, 6) / 10,
      q = R.int(2, 6) / 10,
      u = R.int(1, 2) / 10;
    return p + q <= 1 && u < q && u < p
      ? C(
          `$P(A)=${p}$, $P(B)=${q}$, $P(A\\cap B)=${u}$. Gesucht ist $P(A\\cup B)$.`,
          { law: { P: `${p}+${q}-${u}` }, tl: { P: 'P(A\\cup B)' } },
          [`P = ${p}+${q}`, `P = ${d(p + q)}`],
          0,
          `${p}+${q}-${u}`,
          'Die Schnittmenge wird sonst doppelt gezählt, ziehe sie einmal ab.',
          d(p + q - u),
        )
      : null;
  },
  conditional() {
    const N = 100,
      B = R.pick([20, 25, 40, 50]),
      A = R.pick([30, 40, 50, 60].filter((x) => x !== B)),
      S = R.int(1, 4) * 5;
    return S < B
      ? C(
          `Von ${N} Personen sind ${A} in Gruppe $A$, ${B} in Gruppe $B$ und ${S} in beiden. Gesucht ist $P(A|B)$.`,
          { g: { S: S / N, A: A / N, B: B / N }, law: { P: 'S/B' }, tl: { P: 'P(A|B)', S: 'P(A\\cap B)' } },
          [`P = ${S / N}/${A / N}`, `P = ${frac(S, A)}`],
          0,
          `${S / N}/${B / N}`,
          'Nach dem Strich steht die Bedingung, und durch deren Wahrscheinlichkeit wird geteilt.',
          frac(S, B),
        )
      : null;
  },
  noReplacement() {
    const r = R.int(3, 7),
      N = r + R.int(2, 6);
    return C(
      `In einer Urne liegen ${N} Kugeln, ${r} davon rot. Zwei werden ohne Zurücklegen gezogen. Wie gross ist $P$ für zweimal Rot?`,
      { law: { P: `${r}/${N}*${r - 1}/${N - 1}` } },
      [`P = ${r}/${N}*(${r}/${N})`, `P = ${frac(r * r, N * N)}`],
      0,
      `${r}/${N}*(${r - 1}/${N - 1})`,
      'Ohne Zurücklegen fehlt beim zweiten Zug eine Kugel, oben und unten.',
      frac(r * (r - 1), N * (N - 1)),
    );
  },
  pieAngle() {
    const k = R.int(3, 24),
      N = R.pick([20, 30, 40, 50, 60]);
    return k < N && dec(1, (k / N) * 360, (k / N) * 100)
      ? C(
          `${k} von ${N} Personen kommen mit dem Velo. Wie gross ist der Winkel im Kreisdiagramm?`,
          { law: { r: `${k}/${N}`, w: 'r*360' }, tl: { r: 'h', w: '\\alpha' }, u: { w: '°' } },
          [`r = ${k}/${N}`, `r = ${d(k / N)}`, `w = ${d(k / N)}*100`, `w = ${d((k / N) * 100)}`],
          2,
          `${d(k / N)}*360`,
          'Der ganze Kreis hat 360 Grad, darum multiplizierst du den Anteil mit 360.',
          d((k / N) * 360),
        )
      : null;
  },
  compound() {
    const K = R.int(1, 9) * 1000,
      p = R.pick([2, 3, 4, 5, 10]),
      first = R.pick([true, false]),
      q = 1 + p / 100,
      o = { law: { q: `1+${p}/100`, K: `${K}*q^2` }, u: { K: 'Fr.' }, tl: { K: 'K_2' } },
      goal = `${n(K)} Fr. zu ${p} % Zins mit Zinseszins. Wie viel ist es nach 2 Jahren?`;
    return first
      ? C(
          goal,
          o,
          [`q = 1+${p / 100}`, `q = ${q}`, `K = ${K}*${q}*2`, `K = ${d(K * q * 2)}`],
          2,
          `${K}*${q}^2`,
          'Beim Zinseszins wird jedes Jahr mit dem Zinsfaktor multipliziert, die Jahre stehen also im Exponenten.',
          d(K * q * q),
        )
      : p < 10
        ? C(
            goal,
            o,
            [`q = 1+${p / 10}`, `q = ${1 + p / 10}`, `K = ${K}*${1 + p / 10}^2`, `K = ${d(K * (1 + p / 10) ** 2)}`],
            0,
            `1+${p / 100}`,
            `Prozent heisst Hundertstel: ${p} % sind ${n(p / 100)}.`,
            d(K * q * q),
          )
        : null;
  },
  monthlyRate() {
    const p = R.pick([3, 6, 12, 9]),
      y = R.int(2, 5),
      i = p / 100;
    return C(
      `Jahreszins ${p} %, Zinsen jeden Monat, Laufzeit ${y} Jahre. Mit welchem Faktor wächst das Kapital?`,
      { law: { i: `${i}/12`, k: `12*${y}`, F: '(1+i)^k' }, tl: { i: 'i_{rel}', k: 'n', F: '\\text{Faktor}' } },
      [`i = ${i}/12`, `i = ${d(i / 12)}`, `k = ${y}`, `F = ${d(1 + i / 12)}^${y}`],
      2,
      `12*${y}`,
      'Rechnest du mit dem Monatszins, zählst du die Laufzeit auch in Monaten.',
      `${d(1 + i / 12)}^${12 * y}`,
    );
  },
  returnBase() {
    const K = R.pick([40, 50, 80, 100, 200]),
      D = R.int(1, 5) * (K / 10) * sg(),
      N = K + D;
    return dec(3, D / N)
      ? C(
          `Ein Kurs geht von ${K} auf ${N}. Gesucht ist die Rendite.`,
          { g: { K0: K, K1: N }, law: { r: '(K1-K0)/K0' } },
          ['r = (K1-K0)/K1', `r = ${D}/${N}`, `r = ${d(D / N)}`],
          0,
          '(K1-K0)/K0',
          'Die Änderung wird immer mit dem alten Wert verglichen: Teile durch $K_0$.',
          d(D / K),
        )
      : null;
  },

  /* ---------- numerics ---------- */
  euler() {
    const y = R.int(1, 5),
      a = R.int(2, 4),
      h0 = R.pick([0.1, 0.2, 0.5]),
      y1 = y + a * y;
    return C(
      `Euler-Verfahren für $y'=${a}y$ mit $y_0=${y}$ und $h=${h0}$:`,
      { g: { h: h0, y0: y }, law: { s: `${a}*y0`, y1: 'y0+h*s', s1: `${a}*y1` }, tl: { s: "y'_0", s1: "y'_1" } },
      [`s = ${a * y}`, `y1 = ${y}+${a * y}`, `y1 = ${y1}`, `s1 = ${a * y1}`],
      1,
      `${y}+${h0}*${a * y}`,
      'Ein Euler-Schritt ist Steigung mal Schrittweite, das $h$ darf nicht fehlen.',
      d(a * (y + h0 * a * y)),
    );
  },
  newton() {
    const x = R.int(2, 5),
      a = R.int(2, 20),
      f = x * x - a,
      D = 2 * x;
    return f && dec(4, f / D)
      ? C(
          `Ein Newton-Schritt für $f(x)=x^2-${a}$ ab $x_0=${x}$:`,
          { law: { f0: `${x}^2-${a}`, f1: `2*${x}`, x1: `${x}-f0/f1` }, tl: { f0: 'f(x_0)', f1: "f'(x_0)" } },
          [`f0 = ${f}`, `f1 = ${D}`, `x1 = ${x}+${b(f)}/${D}`, `x1 = ${d(x + f / D)}`],
          2,
          `${x}-${b(f)}/${D}`,
          "Beim Newton-Verfahren ziehst du den Quotienten ab: $x_1=x_0-\\frac{f(x_0)}{f'(x_0)}$.",
          d(x - f / D),
        )
      : null;
  },
  horner() {
    const x = -R.int(2, 3),
      a = R.int(1, 3),
      k = R.int(-4, 5, 0),
      c = R.int(-6, 6, 0),
      p2 = a * x + k,
      w2 = p2 * -x + c;
    return p2
      ? C(
          `Horner-Schema: $p(x)=${poly([a, k, c])}$ an der Stelle $x_0=${x}$:`,
          { law: { b2: String(a), b1: `${k}+(${x})*b2`, b0: `${c}+(${x})*b1` }, tl: { b0: `p(${x})` } },
          [`b2 = ${a}`, `b1 = ${k}+${a}*(${x})`, `b1 = ${p2}`, `b0 = ${c}+${b(p2)}*${-x}`, `b0 = ${w2}`],
          3,
          `${c}+${b(p2)}*(${x})`,
          'Im Horner-Schema multiplizierst du jedes Mal mit $x_0$ samt Vorzeichen.',
          d(p2 * x + c),
        )
      : null;
  },
  euclid() {
    const g = R.int(3, 14),
      q3 = R.int(2, 5),
      q2 = R.int(1, 4),
      q1 = R.int(1, 3),
      r2 = g,
      r1 = g * q3,
      B = q2 * r1 + r2,
      A = q1 * B + r1;
    return q3 !== g
      ? C(
          `Euklidischer Algorithmus: Gesucht ist der ggT von ${A} und ${B}.`,
          {
            g: { a: A, b: B },
            law: { r1: 'a-floor(a/b)*b', r2: 'b-floor(b/r1)*r1', r3: 'r1-floor(r1/r2)*r2', T: 'r2' },
            tl: { T: '\\text{ggT}' },
          },
          [`r1 = ${A}-${q1}*${B}`, `r1 = ${r1}`, `r2 = ${B}-${q2}*${r1}`, `r2 = ${r2}`, `r3 = ${r1}-${q3}*${r2}`, 'r3 = 0', `T = ${q3}`],
          6,
          d(r2),
          'Der ggT ist der letzte Rest, der nicht null ist, nicht der letzte Quotient.',
        )
      : null;
  },

  /* ---------- physics: motion and forces ---------- */
  kmhToMs() {
    const v = R.int(3, 8) * 18,
      t = R.int(1, 6) * 10;
    return C(
      `Ein Zug fährt ${v} km/h. Wie weit kommt er in ${t} s?`,
      { law: { v: `${v}/3.6`, s: `v*${t}` }, u: { v: 'm/s', s: 'm' } },
      [`v = ${v}*3.6`, `v = ${d(v * 3.6)}`, `s = ${d(v * 3.6)}*${t}`, `s = ${d(v * 3.6 * t)}`],
      0,
      `${v}/3.6`,
      'Von km/h nach m/s teilst du durch 3,6, die Zahl wird also kleiner.',
      d((v / 3.6) * t),
    );
  },
  braking() {
    const v0 = R.int(4, 9) * 4,
      t = R.pick([2, 4]),
      v1 = R.int(1, 3) * 4;
    return v1 < v0
      ? C(
          `Ein Auto bremst in ${t} s von ${v0} m/s auf ${v1} m/s. Gesucht ist die Beschleunigung.`,
          { g: { v0, v1, t }, law: { a: '(v1-v0)/t' }, u: { a: 'm/s^2' } },
          ['a = (v0-v1)/t', `a = (${v0}-${v1})/${t}`, `a = ${(v0 - v1) / t}`],
          0,
          '(v1-v0)/t',
          'Eine Änderung ist immer nachher minus vorher, beim Bremsen ist die Beschleunigung darum negativ.',
          d((v1 - v0) / t),
        )
      : null;
  },
  halfAtSquare() {
    const a = R.int(1, 5) * 2,
      t = R.int(3, 9),
      first = R.pick([true, false]),
      goal = `Ein Wagen beschleunigt aus dem Stand mit $a=${a}$ m/s² während $t=${t}$ s. Wie weit kommt er?`,
      o = { g: { a, t }, law: { s: '1/2*a*t^2' }, u: { s: 'm' } };
    return first
      ? C(
          goal,
          o,
          ['s = a*t^2', `s = ${a}*${t}^2`, `s = ${a * t * t}`],
          0,
          '1/2*a*t^2',
          'Aus dem Stand gilt $s=\\frac{1}{2}at^2$, weil das Tempo im Mittel nur halb so gross ist wie am Ende.',
          d((a * t * t) / 2),
        )
      : C(
          goal,
          o,
          ['s = 1/2*a*t^2', `s = 1/2*${a}*${t}`, `s = ${(a * t) / 2}`],
          1,
          `1/2*${a}*${t}^2`,
          'Die Zeit geht im Quadrat ein: doppelte Zeit, vierfacher Weg.',
          d((a * t * t) / 2),
        );
  },
  startSpeed() {
    const v0 = R.int(2, 9),
      a = R.int(1, 4),
      t = R.int(2, 6) * 2;
    return C(
      `Ein Velo fährt schon mit $v_0=${v0}$ m/s und beschleunigt dann mit $a=${a}$ m/s² während $t=${t}$ s. Wie weit kommt es dabei?`,
      { g: { v0, a, t }, law: { s: 'v0*t+1/2*a*t^2' }, u: { s: 'm' } },
      ['s = v0*t+1/2*a*t^2', `s = ${v0}*${t}+1/2*${a}*${t}^2`, `s = ${v0 * t}+${(a * t) ** 2 / 2}`, `s = ${v0 * t + (a * t) ** 2 / 2}`],
      2,
      `${v0 * t}+${(a * t * t) / 2}`,
      'Das Quadrat gehört nur zur Zeit $t$, nicht zur Beschleunigung.',
      d(v0 * t + (a * t * t) / 2),
    );
  },
  circleAccel() {
    const v = R.int(3, 12),
      r = R.pick([2, 4, 5, 10]);
    return C(
      `Ein Körper fährt mit $v=${v}$ m/s auf einem Kreis mit Radius $r=${r}$ m. Gesucht ist die Radialbeschleunigung.`,
      { g: { v, r }, law: { a: 'v^2/r' }, u: { a: 'm/s^2' }, tl: { a: 'a_r' } },
      ['a = v^2/r', `a = ${v}/${r}`, `a = ${d(v / r)}`],
      1,
      `${v}^2/${r}`,
      'Die Geschwindigkeit geht im Quadrat ein: doppeltes Tempo, vierfache Radialbeschleunigung.',
      d((v * v) / r),
    );
  },
  orbitPeriod() {
    const r = R.int(1, 6) * 10,
      T = R.pick([2, 4, 5, 10]);
    return dec(2, (2 * r) / T)
      ? C(
          `Ein Punkt läuft auf einem Kreis mit $r=${r}$ m in $T=${T}$ s einmal herum. Wie schnell ist er?`,
          { g: { r, T }, law: { v: '2pi*r/T' } },
          ['v = 2pi*r*T', `v = 2pi*${r}*${T}`, `v = ${2 * r * T}pi`],
          0,
          '2pi*r/T',
          'Geschwindigkeit ist Weg durch Zeit: Eine Runde ist $2\\pi r$, geteilt durch die Umlaufzeit.',
          `${co((2 * r) / T, 'pi')}`,
        )
      : null;
  },
  density() {
    const rho = R.pick([800, 2500, 8000, 2000, 500]),
      V = R.int(2, 8) / 10,
      m = rho * V;
    return dec(3, rho / m)
      ? C(
          `Ein Körper hat die Masse $m=${m}$ kg und die Dichte $\\rho=${rho}$ kg/m³. Gesucht ist sein Volumen.`,
          { g: { m, rho }, law: { V: 'm/rho' }, u: { V: 'm^3' } },
          ['V = rho/m', `V = ${rho}/${m}`, `V = ${d(rho / m)}`],
          0,
          'm/rho',
          'Aus $\\rho=\\frac{m}{V}$ folgt $V=\\frac{m}{\\rho}$: Mehr Masse braucht mehr Platz.',
          d(V),
        )
      : null;
  },
  densityUnit() {
    const r = R.pick([0.8, 2.7, 7.9, 8.9, 1.2, 2.5]),
      V = R.int(2, 9) / 10;
    return C(
      `Material mit der Dichte ${n(r)} g/cm³, Volumen $V=${V}$ m³. Gesucht ist die Masse in kg.`,
      { law: { rho: `${r}*1000`, m: `rho*${V}` }, u: { rho: 'kg/m^3', m: 'kg' } },
      [`rho = ${r}/1000`, `rho = ${d(r / 1000)}`, `m = ${d(r / 1000)}*${V}`, `m = ${d((r / 1000) * V)}`],
      0,
      `${r}*1000`,
      'Ein Gramm pro Kubikzentimeter ist gleich 1000 Kilogramm pro Kubikmeter.',
      d(r * 1000 * V),
    );
  },
  slopeForce() {
    const G = R.int(2, 12) * 10,
      [, s, c] = R.pick([
        [37, 0.6, 0.8],
        [53, 0.8, 0.6],
      ]),
      m = R.pick([0.2, 0.5, 0.4]);
    return C(
      `Kiste auf schiefer Ebene: $F_G=${G}$ N, $\\sin\\alpha=${s}$, $\\cos\\alpha=${c}$, Reibungszahl $\\mu=${m}$. Gesucht ist die Reibungskraft.`,
      { g: { G, sa: s, ca: c }, law: { N: 'G*ca', F: `${m}*N` }, tl: { N: 'F_N', G: 'F_G', F: 'F_R' }, u: { N: 'N', F: 'N' } },
      [`N = ${G}*sa`, `N = ${d(G * s)}`, `F = ${m}*${d(G * s)}`, `F = ${d(m * G * s)}`],
      0,
      `${G}*ca`,
      'Senkrecht zur Ebene wirkt der Anteil mit dem Kosinus, der Sinus gehört zur Hangabtriebskraft.',
      d(m * G * c),
    );
  },
  springUnit() {
    const D = R.int(2, 9) * 50,
      x = R.pick([2, 4, 5, 8, 10, 20]);
    return C(
      `Eine Feder mit $D=${D}$ N/m wird um ${x} cm gedehnt. Gesucht ist die Kraft.`,
      { law: { x: `${x}/100`, F: `${D}*x` }, v: 'none', tl: { x: '\\Delta x', F: 'F' }, u: { x: 'm', F: 'N' } },
      [`x = ${x}/10`, `x = ${x / 10}`, `F = ${D}*${x / 10}`, `F = ${d((D * x) / 10)}`],
      0,
      `${x}/100`,
      'Ein Zentimeter ist ein Hundertstel Meter.',
      d((D * x) / 100),
    );
  },
  netForce() {
    const m = R.pick([2, 4, 5, 10]),
      F = R.int(5, 12) * 10,
      r = R.int(1, 4) * 10;
    return C(
      `Eine Kiste mit $m=${m}$ kg wird mit $F=${F}$ N gezogen, die Reibung ist $F_R=${r}$ N. Gesucht ist die Beschleunigung.`,
      { g: { F, Fr: r, m }, law: { K: 'F-Fr', a: 'K/m' }, tl: { K: 'F_{res}', Fr: 'F_R' }, u: { K: 'N', a: 'm/s^2' } },
      [`K = ${F}+${r}`, `K = ${F + r}`, `a = ${F + r}/${m}`, `a = ${(F + r) / m}`],
      0,
      `${F}-${r}`,
      'Die Reibung zeigt gegen die Bewegung, darum ziehst du sie ab.',
      d((F - r) / m),
    );
  },
  collision() {
    const m1 = R.int(1, 5),
      m2 = R.int(1, 5),
      v1 = R.int(2, 9),
      v2 = R.int(1, 7),
      A = m1 * v1,
      B = m2 * v2,
      S = m1 + m2;
    return dec(2, (A - B) / S, (A + B) / S) && A !== B
      ? C(
          `Zwei Wagen fahren aufeinander zu und bleiben verkoppelt: ${m1} kg mit ${v1} m/s nach rechts, ${m2} kg mit ${v2} m/s nach links. Wie schnell sind sie danach?`,
          { law: { p: `${m1}*${v1}+${m2}*(-${v2})`, v: `p/(${m1}+${m2})` }, u: { v: 'm/s' } },
          [`p = ${m1}*${v1}+${m2}*${v2}`, `p = ${A + B}`, `v = ${A + B}/${S}`, `v = ${d((A + B) / S)}`],
          0,
          `${m1}*${v1}-${m2}*${v2}`,
          'Der Impuls hat eine Richtung: Wer nach links fährt, zählt negativ.',
          d((A - B) / S),
        )
      : null;
  },
  kineticSquare() {
    const m = R.int(1, 10) * 2,
      v = R.int(3, 12);
    return C(
      `Wie gross ist die Bewegungsenergie bei $m=${m}$ kg und $v=${v}$ m/s?`,
      { g: { m, v }, law: { E: '1/2*m*v^2' }, u: { E: 'J' }, tl: { E: 'E_{kin}' } },
      ['E = 1/2*m*v^2', `E = 1/2*${m}*${v}`, `E = ${(m * v) / 2}`],
      1,
      `1/2*${m}*${v}^2`,
      'Die Geschwindigkeit geht im Quadrat ein: doppeltes Tempo, vierfache Energie.',
      d((m * v * v) / 2),
    );
  },
  dropHalf() {
    const h0 = R.pick([5, 20, 45, 80, 1.25, 3.2]),
      v = Math.sqrt(20 * h0);
    return C(
      `Ein Stein fällt aus $h=${h0}$ m ohne Luftwiderstand ($g=10$ m/s²). Wie schnell ist er unten? Es gilt $mgh=\\frac{1}{2}mv^2$.`,
      { g: { g: 10, h: h0 }, law: { q: '2*g*h', v: 'sqrt(q)' }, tl: { q: 'v^2' }, u: { v: 'm/s' } },
      ['q = 1/2*g*h', `q = 1/2*10*${h0}`, `q = ${5 * h0}`, `v = sqrt(${5 * h0})`],
      0,
      '2*g*h',
      'Um $\\frac{1}{2}$ wegzubringen, multiplizierst du mit 2, statt zu halbieren.',
      d(v),
    );
  },
  springEnergy() {
    const D = R.int(1, 8) * 100,
      x = R.pick([0.1, 0.2, 0.3, 0.4]);
    return C(
      `Eine Feder mit $D=${D}$ N/m wird um $x=${x}$ m gespannt. Gesucht ist die Spannarbeit.`,
      { g: { D, x }, v: 'none', law: { W: '1/2*D*x^2' }, u: { W: 'J' } },
      ['W = D*x^2', `W = ${D}*${x}^2`, `W = ${d(D * x * x)}`],
      0,
      '1/2*D*x^2',
      'Die Kraft wächst beim Spannen erst an, die Arbeit ist die Dreiecksfläche und darum die Hälfte.',
      d((D * x * x) / 2),
    );
  },
  powerMinutes() {
    const t = R.pick([2, 5, 10, 20]),
      P = R.int(1, 12) * 25,
      W = P * t * 60,
      el = R.pick([true, false]);
    return el
      ? C(
          `In ${t} Minuten fliesst eine Ladung von ${P * t * 6} C. Gesucht ist die Stromstärke.`,
          { g: { Q: P * t * 6 }, law: { t: `${t}*60`, I: 'Q/t' }, u: { t: 's', I: 'A' } },
          [`t = ${t}/60`, `I = ${P * t * 6}/(${t}/60)`, `I = ${d(P * 360)}`],
          0,
          `${t}*60`,
          'Eine Minute hat 60 Sekunden, die Zahl wird beim Umrechnen also grösser.',
          d(P / 10),
        )
      : C(
          `Ein Motor verrichtet in ${t} Minuten die Arbeit ${W} J. Gesucht ist die Leistung.`,
          { g: { W }, law: { t: `${t}*60`, P: 'W/t' }, u: { t: 's', P: 'W' } },
          [`t = ${t}`, `P = ${W}/${t}`, `P = ${W / t}`],
          0,
          `${t}*60`,
          'Ein Watt ist ein Joule pro Sekunde: Setze die Zeit in Sekunden ein.',
          d(P),
        );
  },
  chainEfficiency() {
    const a = R.pick([0.8, 0.5, 0.9, 0.6]),
      c = R.pick([0.4, 0.5, 0.3, 0.7]);
    return a !== c
      ? C(
          `Ein Motor ($\\eta_1=${a}$) treibt eine Pumpe ($\\eta_2=${c}$) an. Gesucht ist der Wirkungsgrad der ganzen Anlage.`,
          { law: { eta: `${a}*${c}` } },
          [`eta = (${a}+${c})/2`, `eta = ${d((a + c) / 2)}`],
          0,
          `${a}*${c}`,
          'Hintereinander multiplizieren sich die Wirkungsgrade, weil der zweite nur noch den Rest bekommt.',
          d(a * c),
        )
      : null;
  },
  areaUnit() {
    const A = R.pick([20, 25, 40, 50, 80, 100]),
      F = R.int(1, 9) * 20;
    return C(
      `Eine Kraft von ${F} N drückt auf ${A} cm². Gesucht ist der Druck in Pascal.`,
      { law: { A: `${A}/10000`, p: `${F}/A` }, u: { A: 'm^2', p: 'Pa' } },
      [`A = ${A}/100`, `A = ${A / 100}`, `p = ${F}/${A / 100}`, `p = ${d((F / A) * 100)}`],
      0,
      `${A}/10000`,
      'Bei Flächen quadriert sich der Umrechnungsfaktor: 1 m² sind 100 · 100 = 10 000 cm².',
      d((F / A) * 10000),
    );
  },
  depthUnit() {
    const x = R.pick([20, 40, 50, 80, 120, 150]),
      rho = R.pick([1000, 800, 1200]);
    return C(
      `Wie gross ist der Schweredruck in ${x} cm Tiefe bei $\\rho=${rho}$ kg/m³ und $g=10$ m/s²?`,
      { g: { rho, g: 10, h: x / 100 }, law: { p: 'rho*g*h' }, u: { p: 'Pa' } },
      ['p = rho*g*h', `p = ${rho}*10*${x}`, `p = ${rho * 10 * x}`],
      1,
      `${rho}*10*${x / 100}`,
      'Mit kg/m³ und m/s² gehört die Tiefe in Metern in die Formel.',
      d(rho * 0.1 * x),
    );
  },
  press() {
    const A1 = R.pick([2, 4, 5]),
      k = R.pick([4, 5, 10, 20]),
      F = R.int(2, 9) * 20;
    return dec(2, F / k)
      ? C(
          `Hydraulische Presse: $F_1=${F}$ N auf $A_1=${A1}$ cm². Wie gross ist $F_2$ bei $A_2=${A1 * k}$ cm²?`,
          { g: { F1: F, A1, A2: A1 * k }, law: { F2: 'F1*A2/A1' }, u: { F2: 'N' } },
          ['F2 = F1*A1/A2', `F2 = ${F}*${A1}/${A1 * k}`, `F2 = ${d(F / k)}`],
          0,
          'F1*A2/A1',
          'Der Druck ist überall gleich, darum gehört zur grösseren Fläche die grössere Kraft.',
          d(F * k),
        )
      : null;
  },
  buoyancy() {
    const V = R.int(1, 9) / 100,
      r = R.pick([2700, 7800, 600, 2000]);
    return C(
      `Ein Körper ($\\rho_K=${r}$ kg/m³, $V=${V}$ m³) ist ganz in Wasser ($\\rho_W=1000$ kg/m³) getaucht, $g=10$ m/s². Gesucht ist der Auftrieb.`,
      { g: { rK: r, rW: 1000, V, g: 10 }, law: { F: 'rW*V*g' }, tl: { F: 'F_A' }, u: { F: 'N' } },
      [`F = ${r}*${V}*10`, `F = ${d(r * V * 10)}`],
      0,
      `1000*${V}*10`,
      'Der Auftrieb ist das Gewicht der verdrängten Flüssigkeit, also zählt deren Dichte.',
      d(10000 * V),
    );
  },
  orbitRadius() {
    const h0 = R.int(2, 19) * 100;
    return C(
      `Ein Satellit fliegt ${h0} km über dem Boden, der Erdradius ist 6400 km. Wie lang ist seine Kreisbahn in km?`,
      { g: { R: 6400, h: h0 }, law: { r: 'R+h', u: '2pi*r' } },
      ['r = h', `r = ${h0}`, `u = 2pi*${h0}`],
      0,
      'R+h',
      'Der Bahnradius zählt ab dem Erdmittelpunkt, also Erdradius plus Höhe.',
      `2pi*${6400 + h0}`,
    );
  },
  kepler() {
    const k = R.pick([4, 9, 16]),
      T = R.int(1, 9),
      first = R.pick([true, false]);
    return first
      ? C(
          `Ein Planet ist ${k}-mal so weit von der Sonne weg wie ein anderer mit $T_1=${T}$ Jahren. Gesucht ist $T_2$.`,
          {
            g: { T1: T },
            law: { q: `${k}^3`, f: 'sqrt(q)', T2: 'T1*f' },
            tl: { q: '\\left(\\tfrac{T_2}{T_1}\\right)^2', f: '\\tfrac{T_2}{T_1}' },
            v: 'none',
          },
          [`q = ${k}^2`, `q = ${k * k}`, `f = ${k}`, `T2 = ${T * k}`],
          0,
          `${k}^3`,
          'Im dritten Gesetz stehen die Zeiten im Quadrat und die Radien hoch drei.',
          d(T * k ** 1.5),
        )
      : C(
          `Ein Planet ist ${k}-mal so weit von der Sonne weg wie ein anderer mit $T_1=${T}$ Jahren. Gesucht ist $T_2$.`,
          {
            g: { T1: T },
            law: { q: `${k}^3`, f: 'sqrt(q)', T2: 'T1*f' },
            tl: { q: '\\left(\\tfrac{T_2}{T_1}\\right)^2', f: '\\tfrac{T_2}{T_1}' },
            v: 'none',
          },
          [`q = ${k}^3`, `q = ${k ** 3}`, `f = ${k ** 3 / 2}`, `T2 = ${d((T * k ** 3) / 2)}`],
          2,
          `sqrt(${k ** 3})`,
          'Ein Quadrat machst du mit der Wurzel rückgängig, nicht mit Halbieren.',
          d(T * k ** 1.5),
        );
  },

  /* ---------- physics: heat ---------- */
  gasKelvin() {
    const [t1, t2] = R.pick([
        [27, 127],
        [27, 87],
        [27, 177],
        [47, 127],
        [7, 147],
        [-23, 27],
        [-73, 127],
      ]),
      V = R.int(2, 9),
      T1 = t1 + 273,
      T2 = t2 + 273,
      v = (V * T2) / T1;
    return dec(2, v)
      ? C(
          `${V} Liter Gas werden bei gleichem Druck von ${n(t1)} °C auf ${t2} °C erwärmt (rechne mit 273). Gesucht ist das neue Volumen in Litern.`,
          { g: { V1: V, T1, T2 }, law: { V2: 'V1*T2/T1' }, u: { V2: 'L' } },
          ['V2 = V1*T2/T1', `V2 = ${V}*${t2}/${b(t1)}`, `V2 = ${frac(V * t2, t1)}`],
          1,
          `${V}*${T2}/${T1}`,
          'In Gasgesetzen steht die absolute Temperatur: Rechne zuerst in Kelvin um.',
          d(v),
        )
      : null;
  },
  carnot() {
    const [k, w] = R.pick([
        [27, 327],
        [27, 127],
        [27, 227],
        [7, 427],
        [27, 477],
        [-23, 227],
        [47, 367],
      ]),
      K = k + 273,
      H = w + 273;
    return k > 0
      ? C(
          `Wärmekraftmaschine zwischen ${w} °C und ${k} °C (rechne mit 273). Gesucht ist der grösstmögliche Wirkungsgrad.`,
          { g: { Tk: K, Th: H }, law: { eta: '1-Tk/Th' } },
          ['eta = 1-Tk/Th', `eta = 1-${k}/${w}`, `eta = ${frac(w - k, w)}`],
          1,
          `1-${K}/${H}`,
          'Verhältnisse von Temperaturen darfst du nur in Kelvin bilden.',
          frac(H - K, H),
        )
      : null;
  },
  deltaT() {
    const t1 = -R.int(1, 4) * 5,
      t2 = R.int(3, 8) * 5,
      [name, c] = R.pick([
        ['Aluminium', 0.9],
        ['Eisen', 0.45],
        ['Kupfer', 0.4],
      ]),
      m = R.int(1, 5) * 2;
    return C(
      `${m} kg ${name} ($c=${c}$ kJ/(kg·K)) werden von ${n(t1)} °C auf ${t2} °C erwärmt. Gesucht ist die Wärme.`,
      { law: { DT: `${t2}-(${t1})`, Q: `${c}*${m}*DT` }, u: { DT: 'K', Q: 'kJ' } },
      [`DT = ${t2}-${-t1}`, `DT = ${t2 + t1}`, `Q = ${c}*${m}*${t2 + t1}`, `Q = ${d(c * m * (t2 + t1))}`],
      0,
      `${t2}-(${t1})`,
      'Ziehst du eine negative Temperatur ab, wird die Differenz grösser.',
      d(c * m * (t2 - t1)),
    );
  },
  expansion() {
    const l = R.int(2, 9) * 10,
      t1 = -R.int(1, 4) * 5,
      t2 = R.int(4, 8) * 5;
    return C(
      `Eine ${l} m lange Stahlschiene ($\\alpha=0.012$ mm/(m·K)) erwärmt sich von ${n(t1)} °C auf ${t2} °C. Um wie viele mm wird sie länger?`,
      { law: { DT: `${t2}-(${t1})`, D: `0.012*${l}*DT` }, tl: { D: '\\Delta l' }, u: { DT: 'K', D: 'mm' } },
      [`DT = ${t2}-${-t1}`, `DT = ${t2 + t1}`, `D = 0.012*${l}*${t2 + t1}`, `D = ${d(0.012 * l * (t2 + t1))}`],
      0,
      `${t2}-(${t1})`,
      'Ziehst du eine negative Temperatur ab, wird die Differenz grösser.',
      d(0.012 * l * (t2 - t1)),
    );
  },
  meltFirst() {
    const m = R.int(1, 6),
      t = R.int(1, 5) * 10;
    return C(
      `${m} kg Eis von 0 °C werden zu Wasser von ${t} °C. ($L_s=334$ kJ/kg, $c=4.2$ kJ/(kg·K)). Gesucht ist die ganze Wärme.`,
      {
        law: { Q1: `334*${m}`, Q2: `4.2*${m}*${t}`, Q: 'Q1+Q2' },
        u: { Q1: 'kJ', Q2: 'kJ', Q: 'kJ' },
        tl: { Q1: 'Q_{\\text{Schmelzen}}', Q2: 'Q_{\\text{Erwärmen}}' },
      },
      [`Q1 = ${334 * m}`, `Q2 = ${d(4.2 * m * t)}`, `Q = ${334 * m}-${d(4.2 * m * t)}`, `Q = ${d(334 * m - 4.2 * m * t)}`],
      2,
      `${334 * m}+${d(4.2 * m * t)}`,
      'Schmelzen und Erwärmen brauchen beide Wärme, darum addierst du sie.',
      d(334 * m + 4.2 * m * t),
    );
  },
  mixing() {
    const m1 = R.int(1, 5),
      m2 = R.int(1, 5, m1),
      t1 = R.int(5, 9) * 10,
      t2 = R.int(1, 4) * 5,
      v = (m1 * t1 + m2 * t2) / (m1 + m2);
    return dec(1, v)
      ? C(
          `${m1} kg Wasser von ${t1} °C und ${m2} kg Wasser von ${t2} °C werden gemischt. Gesucht ist die Mischtemperatur.`,
          { law: { T: `(${m1}*${t1}+${m2}*${t2})/(${m1}+${m2})` }, tl: { T: '\\vartheta_M' }, u: { T: '°C' } },
          [`T = (${t1}+${t2})/2`, `T = ${(t1 + t2) / 2}`],
          0,
          `(${m1}*${t1}+${m2}*${t2})/(${m1}+${m2})`,
          'Die grössere Menge zählt mehr: Gewichte jede Temperatur mit ihrer Masse.',
          d(v),
        )
      : null;
  },
  firstLaw() {
    const q = R.int(5, 12) * 10,
      w = R.int(1, 4) * 10;
    return C(
      `Ein Gas nimmt ${q} J Wärme auf und verrichtet dabei ${w} J Arbeit. Gesucht ist die Änderung der inneren Energie.`,
      { law: { U: `${q}-${w}` }, tl: { U: '\\Delta U' }, u: { U: 'J' } },
      [`U = ${q}+${w}`, `U = ${q + w}`],
      0,
      `${q}-${w}`,
      'Arbeit, die das Gas abgibt, zählt negativ, denn diese Energie verlässt das Gas.',
      d(q - w),
    );
  },

  /* ---------- physics: electricity ---------- */
  coulomb() {
    const a = R.int(1, 6),
      c = R.int(1, 6),
      r = R.pick([0.1, 0.2, 0.3]),
      k = +(0.009 * a * c).toFixed(6);
    return dec(4, k / r, k / r / r)
      ? C(
          `Zwei Ladungen von ${a} µC und ${c} µC sind ${n(r)} m voneinander entfernt. Es gilt $k \\cdot q_1 \\cdot q_2=${k}$ N·m². Gesucht ist die Kraft.`,
          { g: { r }, law: { F: `9*10^9*${a}*10^(-6)*${c}*10^(-6)/r^2` }, u: { F: 'N' } },
          [`F = ${d(k)}/${r}`, `F = ${d(k / r)}`],
          0,
          `${d(k)}/${r}^2`,
          'Im Coulomb-Gesetz steht der Abstand im Quadrat: halber Abstand, vierfache Kraft.',
          d(k / r / r),
        )
      : null;
  },
  fieldUnit() {
    const x = R.pick([2, 4, 5, 8]),
      U = R.int(1, 9) * 100;
    return C(
      `Zwischen zwei Platten im Abstand ${x} mm liegt die Spannung ${U} V. Gesucht ist die Feldstärke in V/m.`,
      { law: { d: `${x}/1000`, E: `${U}/d` }, u: { d: 'm', E: 'V/m' } },
      [`d = ${x}/100`, `d = ${x / 100}`, `E = ${U}/${x / 100}`, `E = ${d((U / x) * 100)}`],
      0,
      `${x}/1000`,
      'Ein Millimeter ist ein Tausendstel Meter.',
      d((U / x) * 1000),
    );
  },
  milliAmp() {
    const I = R.pick([20, 40, 50, 80]),
      U = R.int(1, 12) * 2;
    return dec(2, U / (I / 1000), U / (I / 100))
      ? C(
          `Durch einen Widerstand fliessen ${I} mA bei ${U} V. Gesucht ist der Widerstand.`,
          { law: { I: `${I}/1000`, R: `${U}/I` }, u: { I: 'A', R: 'Ω' } },
          [`I = ${I}/100`, `I = ${I / 100}`, `R = ${U}/${I / 100}`, `R = ${d(U / (I / 100))}`],
          0,
          `${I}/1000`,
          'Milli heisst Tausendstel: Teile durch 1000.',
          d(U / (I / 1000)),
        )
      : null;
  },
  parallelFlip() {
    const [a, k, r] = R.pick([
      [6, 3, 2],
      [12, 6, 4],
      [20, 30, 12],
      [15, 10, 6],
      [12, 4, 3],
      [10, 40, 8],
      [30, 60, 20],
    ]);
    return C(
      `$R_1=${a}\\,\\Omega$ und $R_2=${k}\\,\\Omega$ sind parallel geschaltet. Gesucht ist der Ersatzwiderstand.`,
      { law: { q: `1/${a}+1/${k}`, R: '1/q' }, tl: { q: '\\frac{1}{R}' }, u: { R: 'Ω' } },
      [`q = 1/${a}+1/${k}`, `q = 1/${r}`, `R = 1/${r}`],
      2,
      d(r),
      'Am Schluss drehst du den Bruch um, denn berechnet hast du erst $\\frac{1}{R}$.',
    );
  },
  parallelAdd() {
    const [a, k, r] = R.pick([
      [6, 3, 2],
      [12, 6, 4],
      [20, 30, 12],
      [15, 10, 6],
      [12, 4, 3],
      [10, 40, 8],
      [30, 60, 20],
    ]);
    return C(
      `$R_1=${a}\\,\\Omega$ und $R_2=${k}\\,\\Omega$ sind parallel geschaltet. Gesucht ist der Ersatzwiderstand.`,
      { law: { q: `1/${a}+1/${k}`, R: '1/q' }, tl: { q: '\\frac{1}{R}' }, u: { R: 'Ω' } },
      [`q = 1/${a}+1/${k}`, `q = 1/${a + k}`, `R = ${a + k}`],
      1,
      `1/${r}`,
      'Brüche addierst du mit einem gemeinsamen Nenner, und parallel ist der Ersatzwiderstand immer kleiner als jeder einzelne.',
      d(r),
    );
  },
  wireDiameter() {
    const x = R.int(1, 6) * 2,
      l = R.int(2, 9) * 10;
    return C(
      `Ein ${l} m langer Draht hat den Durchmesser ${x / 10} mm. Gesucht ist seine Querschnittsfläche in mm².`,
      { g: { d: x / 10 }, law: { A: 'pi*(d/2)^2' } },
      [`A = pi*${x / 10}^2`, `A = ${co((x * x) / 100, 'pi')}`],
      0,
      `pi*${x / 20}^2`,
      'In $A=\\pi r^2$ steht der Radius, also der halbe Durchmesser.',
      `${co((x * x) / 400, 'pi')}`,
    );
  },
  powerSquare() {
    const I = R.int(2, 8),
      r = R.int(3, 15, 2);
    return C(
      `Durch $R=${r}\\,\\Omega$ fliesst der Strom $I=${I}$ A. Gesucht ist die Leistung.`,
      { g: { R: r, I }, law: { P: 'R*I^2' }, u: { P: 'W' } },
      ['P = R*I^2', `P = ${r}*${2 * I}`, `P = ${r * 2 * I}`],
      1,
      `${r}*${I}^2`,
      `Hoch zwei heisst mit sich selbst multiplizieren, nicht verdoppeln: $${I}^2=${I * I}$.`,
      d(r * I * I),
    );
  },
  wireForce() {
    const B = R.int(1, 8) / 10,
      I = R.int(2, 9),
      x = R.pick([5, 10, 20, 40]);
    return C(
      `Ein ${x} cm langes Leiterstück liegt senkrecht zu einem Feld mit $B=${B}$ T und führt $I=${I}$ A. Gesucht ist die Kraft.`,
      { law: { l: `${x}/100`, F: `${B}*${I}*l` }, u: { l: 'm', F: 'N' } },
      [`l = ${x}/100`, `F = ${B}*${I}*${x}`, `F = ${d(B * I * x)}`],
      1,
      `${B}*${I}*${x / 100}`,
      'In $F=BIl$ gehört die Länge in Metern.',
      d((B * I * x) / 100),
    );
  },
  flux() {
    const A = R.pick([20, 40, 50, 80]),
      B = R.int(1, 9) / 10;
    return C(
      `Eine Schleife mit der Fläche ${A} cm² liegt senkrecht in einem Feld mit $B=${B}$ T. Gesucht ist der magnetische Fluss.`,
      { law: { A: `${A}/10000`, P: `${B}*A` }, tl: { P: '\\Phi' }, u: { A: 'm^2', P: 'Wb' } },
      [`A = ${A}/100`, `A = ${A / 100}`, `P = ${B}*${A / 100}`, `P = ${d((B * A) / 100)}`],
      0,
      `${A}/10000`,
      'Bei Flächen quadriert sich der Umrechnungsfaktor: 1 m² sind 10 000 cm².',
      d((B * A) / 10000),
    );
  },

  /* ---------- physics: waves, atoms, relativity ---------- */
  waveLength() {
    const f = R.pick([2, 4, 5, 8, 10, 20]),
      c = R.pick([20, 40, 80, 100, 340]);
    return C(
      `Eine Welle läuft mit $c=${c}$ m/s und hat die Frequenz $f=${f}$ Hz. Gesucht ist die Wellenlänge.`,
      { g: { c, f }, v: 'none', law: { lam: 'c/f' }, u: { lam: 'm' }, tl: { f: 'f' } },
      ['lam = c*f', `lam = ${c}*${f}`, `lam = ${c * f}`],
      0,
      'c/f',
      'Aus $c=\\lambda f$ folgt $\\lambda=\\frac{c}{f}$: Hohe Frequenz bedeutet kurze Welle.',
      d(c / f),
    );
  },
  snell() {
    const s = R.pick([0.3, 0.6, 0.45, 0.75]),
      nn = 1.5;
    return C(
      `Licht geht von Luft ($n_1=1$) in Glas ($n_2=${nn}$), $\\sin\\alpha=${s}$. Gesucht ist $\\sin\\beta$.`,
      { g: { n1: 1, n2: nn, sa: s }, law: { sb: 'n1*sa/n2' } },
      ['sb = n2*sa/n1', `sb = ${nn}*${s}/1`, `sb = ${d(nn * s)}`],
      0,
      'n1*sa/n2',
      'Aus $n_1\\sin\\alpha=n_2\\sin\\beta$ folgt: Im dichteren Medium wird der Winkel kleiner.',
      d(s / nn),
    );
  },
  halfLife() {
    const T = R.pick([3, 5, 8, 10]),
      k = R.int(3, 5),
      N = R.int(1, 5) * 480;
    return C(
      `Von ${N} Kernen zerfällt jeweils in ${T} Tagen die Hälfte. Wie viele sind nach ${T * k} Tagen übrig?`,
      { law: { n: `${T * k}/${T}`, N: `${N}*(1/2)^n` } },
      [`n = ${T * k}/${T}`, `n = ${k}`, `N = ${N}/(2*${k})`, `N = ${d(N / 2 / k)}`],
      2,
      `${N}/2^${k}`,
      'Nach jeder Halbwertszeit wird neu halbiert, also teilst du durch $2^n$ und nicht durch $2n$.',
      d(N / 2 ** k),
    );
  },
  alphaDecay() {
    const [s, A, Z] = R.pick([
      ['Uran-238', 238, 92],
      ['Radium-226', 226, 88],
      ['Polonium-210', 210, 84],
      ['Thorium-232', 232, 90],
      ['Radon-222', 222, 86],
    ]);
    return C(
      `${s} ($A=${A}$, $Z=${Z}$) sendet ein Alphateilchen aus. Welcher Kern bleibt übrig?`,
      { law: { A: `${A}-4`, Z: `${Z}-2`, N: 'A-Z' } },
      [`A = ${A}-4`, `Z = ${Z}-4`, `Z = ${Z - 4}`, `N = ${A - 4}-${Z - 4}`, `N = ${A - Z}`],
      1,
      `${Z}-2`,
      'Ein Alphateilchen hat 4 Nukleonen, davon sind aber nur 2 Protonen.',
      d(A - Z - 2),
    );
  },
  neutrons() {
    const [s, A, Z] = R.pick([
      ['Kohlenstoff-14', 14, 6],
      ['Eisen-56', 56, 26],
      ['Natrium-23', 23, 11],
      ['Gold-197', 197, 79],
      ['Uran-235', 235, 92],
    ]);
    return C(
      `Wie viele Neutronen hat ${s} mit $A=${A}$ und $Z=${Z}$?`,
      { g: { A, Z }, law: { N: 'A-Z' } },
      ['N = A+Z', `N = ${A}+${Z}`, `N = ${A + Z}`],
      0,
      'A-Z',
      'Die Massenzahl $A$ zählt Protonen und Neutronen zusammen, darum ziehst du die Protonen ab.',
      d(A - Z),
    );
  },
  springPeriod() {
    const k = R.pick([2, 3, 4, 5]),
      D = R.pick([10, 20, 40, 50, 80]),
      m = D / (k * k);
    return dec(3, m)
      ? C(
          `Eine Masse von ${m * 1000} g hängt an einer Feder mit $D=${D}$ N/m. Gesucht ist die Periodendauer.`,
          { law: { m: `${m * 1000}/1000`, q: `m/${D}`, T: '2pi*sqrt(q)' }, tl: { q: '\\tfrac{m}{D}' }, u: { m: 'kg' } },
          [`m = ${d(m)}`, `q = ${d(m)}/${D}`, `q = 1/${k * k}`, `T = 2pi/${k * k}`],
          3,
          `2pi*sqrt(1/${k * k})`,
          'In $T=2\\pi\\sqrt{m/D}$ steht der Bruch unter der Wurzel.',
          `2pi/${k}`,
        )
      : null;
  },
  pendulum() {
    const l = R.pick([0.1, 0.4, 1.6, 2.5]);
    return C(
      `Ein Fadenpendel ist $l=${l}$ m lang, $g=10$ m/s². Gesucht ist die Periodendauer.`,
      { g: { l, g: 10 }, law: { T: '2pi*sqrt(l/g)' } },
      ['T = 2pi*sqrt(g/l)', `T = 2pi*sqrt(10/${l})`, `T = ${co(2 * Math.sqrt(10 / l), 'pi')}`],
      0,
      '2pi*sqrt(l/g)',
      'Ein längeres Pendel schwingt langsamer, darum steht $l$ im Zähler.',
      `${co(2 * Math.sqrt(l / 10), 'pi')}`,
    );
  },
  doppler() {
    const v = R.pick([20, 40, 60, 140]),
      f = R.int(2, 9) * 100,
      c = 340;
    return dec(2, (f * c) / (c - v))
      ? C(
          `Eine Sirene ($f_0=${f}$ Hz) kommt mit ${v} m/s auf dich zu, der Schall hat $c=${c}$ m/s. Welche Frequenz hörst du?`,
          { g: { f0: f, c, v }, law: { f: 'f0*c/(c-v)' }, tl: { f: 'f' }, u: { f: 'Hz' } },
          ['f = f0*c/(c+v)', `f = ${f}*${c}/${c + v}`],
          0,
          'f0*c/(c-v)',
          'Kommt die Quelle näher, werden die Wellen gestaucht und der Ton höher, der Nenner muss also kleiner werden.',
          d((f * c) / (c - v)),
        )
      : null;
  },
  standingWave() {
    const L = R.int(2, 12) / 4,
      k = R.int(2, 5),
      c = R.pick([60, 120, 240]);
    return dec(2, (2 * L) / k, L / k)
      ? C(
          `Eine beidseitig eingespannte Saite ($L=${L}$ m) schwingt mit ${k} Bäuchen. Gesucht ist die Wellenlänge.`,
          { g: { L, n: k }, law: { lam: '2*L/n' }, u: { lam: 'm' } },
          ['lam = L/n', `lam = ${L}/${k}`, `lam = ${d(L / k)}`],
          0,
          '2*L/n',
          'Ein Bauch ist nur eine halbe Wellenlänge lang, darum steht im Zähler $2L$.',
          d((2 * L) / k),
        )
      : null;
  },
  projectile() {
    const v = R.int(1, 5) * 10,
      [, s, c] = R.pick([
        [37, 0.6, 0.8],
        [53, 0.8, 0.6],
      ]),
      u = v * c,
      y = v * s;
    return C(
      `Schiefer Wurf mit $v_0=${v}$ m/s, $\\sin\\alpha=${s}$, $\\cos\\alpha=${c}$, $g=10$ m/s². Gesucht ist die Wurfhöhe.`,
      { g: { v0: v, sa: s, ca: c }, law: { vy: 'v0*sa', h: 'vy^2/(2*10)' }, u: { vy: 'm/s', h: 'm' } },
      ['vy = v0*ca', `vy = ${d(u)}`, `h = ${d(u)}^2/(2*10)`, `h = ${d((u * u) / 20)}`],
      0,
      'v0*sa',
      'Nach oben zeigt die Gegenkathete zum Abwurfwinkel, also der Sinus-Anteil.',
      d((y * y) / 20),
    );
  },
  lever() {
    const F = R.int(2, 9) * 10,
      r1 = R.int(2, 9) / 10,
      r2 = R.int(2, 9) / 10;
    return dec(2, (F * r1) / r2, (F * r2) / r1)
      ? C(
          `Hebel im Gleichgewicht: $F_1=${F}$ N bei $r_1=${r1}$ m. Wie gross ist $F_2$ bei $r_2=${r2}$ m?`,
          { g: { F1: F, r1, r2 }, law: { F2: 'F1*r1/r2' }, u: { F2: 'N' } },
          ['F2 = F1*r2/r1', `F2 = ${F}*${r2}/${r1}`, `F2 = ${d((F * r2) / r1)}`],
          0,
          'F1*r1/r2',
          'Aus $F_1r_1=F_2r_2$ folgt: Ein längerer Arm braucht weniger Kraft.',
          d((F * r1) / r2),
        )
      : null;
  },
  steiner() {
    const J = R.int(1, 9),
      m = R.int(2, 9),
      x = R.int(2, 6);
    return C(
      `Ein Körper ($J_S=${J}$ kg·m², $m=${m}$ kg) dreht sich um eine Achse im Abstand $d=${x}$ m vom Schwerpunkt. Gesucht ist $J$.`,
      { g: { Js: J, m, d: x }, law: { J: 'Js+m*d^2' }, tl: { Js: 'J_S' }, u: { J: 'kg·m^2' } },
      ['J = Js+m*d^2', `J = ${J}+${m}*${x}`, `J = ${J + m * x}`],
      1,
      `${J}+${m}*${x}^2`,
      'Im Satz von Steiner steht der Abstand im Quadrat.',
      d(J + m * x * x),
    );
  },
  rotationEnergy() {
    const J = R.int(1, 9) * 2,
      w = R.int(3, 12);
    return C(
      `Ein Rad mit $J=${J}$ kg·m² dreht sich mit $\\omega=${w}$ 1/s. Gesucht ist die Rotationsenergie.`,
      { g: { J, wg: w }, law: { E: '1/2*J*wg^2' }, u: { E: 'J' }, tl: { E: 'E_{rot}' } },
      ['E = 1/2*J*wg^2', `E = 1/2*${J}*${w}`, `E = ${(J * w) / 2}`],
      1,
      `1/2*${J}*${w}^2`,
      'Die Winkelgeschwindigkeit geht im Quadrat ein, genau wie $v$ in $\\frac{1}{2}mv^2$.',
      d((J * w * w) / 2),
    );
  },
  lorentz() {
    const [v, g] = R.pick([
        [0.6, 0.8],
        [0.8, 0.6],
        [0.28, 0.96],
        [0.96, 0.28],
      ]),
      w = 1 - v;
    return C(
      `Ein Raumschiff fliegt mit $v=${v}c$. Gesucht ist der Lorentzfaktor $\\gamma$.`,
      { law: { q: `1-${v}^2`, gam: '1/sqrt(q)' }, tl: { q: '1-\\tfrac{v^2}{c^2}' } },
      [`q = 1-${v}`, `q = ${d(w)}`, `gam = 1/sqrt(${d(w)})`],
      0,
      `1-${v}^2`,
      'Unter der Wurzel steht das Quadrat von $v/c$.',
      `1/${g}`,
    );
  },
  kineticRel() {
    const g = R.pick([1.25, 1.5, 2, 3, 4]),
      [name, E0] = R.pick([
        ['Proton', 938],
        ['Elektron', 0.511],
        ['Myon', 106],
      ]);
    return C(
      `Ein ${name} (Ruheenergie ${n(E0)} MeV) hat $\\gamma=${g}$. Gesucht ist die kinetische Energie.`,
      { g: { E0, gam: g }, law: { K: '(gam-1)*E0' }, tl: { K: 'E_{kin}' }, u: { K: 'MeV' } },
      ['K = gam*E0', `K = ${g}*${E0}`, `K = ${d(g * E0)}`],
      0,
      '(gam-1)*E0',
      'Die Gesamtenergie $\\gamma E_0$ enthält die Ruheenergie, für die kinetische Energie ziehst du sie ab.',
      d((g - 1) * E0),
    );
  },
  radiation() {
    const k = R.pick([2, 3, 5]),
      P = R.int(1, 9) * 10;
    return C(
      `Ein schwarzer Körper strahlt ${P} W ab. Seine absolute Temperatur steigt auf das ${k}-Fache. Wie viel strahlt er dann ab?`,
      { law: { f: `${k}^4`, P: `${P}*f` }, tl: { f: '\\tfrac{P_2}{P_1}', P: 'P_2' }, u: { P: 'W' } },
      [`f = ${k}*4`, `f = ${k * 4}`, `P = ${P}*${k * 4}`, `P = ${P * k * 4}`],
      0,
      `${k}^4`,
      'Nach Stefan-Boltzmann wächst die Leistung mit $T^4$, also vierte Potenz statt mal vier.',
      d(P * k ** 4),
    );
  },
  photon() {
    const l = R.pick([400, 620, 310, 248, 500, 200]);
    return C(
      `Licht mit $\\lambda=${l}$ nm, $hc=1240$ eV·nm. Gesucht ist die Photonenenergie.`,
      { g: { lam: l }, law: { E: '1240/lam' }, u: { E: 'eV' } },
      ['E = lam/1240', `E = ${l}/1240`],
      0,
      '1240/lam',
      'Aus $E=\\frac{hc}{\\lambda}$ folgt: Kurze Wellenlänge bedeutet hohe Energie.',
      d(1240 / l),
    );
  },
  bohr() {
    const k = R.pick([2, 4, 5]);
    return C(
      `Energie des Wasserstoffatoms auf der Bahn $n=${k}$ und die Energie, um es von dort zu ionisieren:`,
      { g: { n: k }, law: { E: '-13.6/n^2', I: '-E' }, tl: { E: 'E_n', I: 'E_{ion}' }, u: { E: 'eV', I: 'eV' } },
      ['E = -13.6/n^2', `E = -13.6/${k}`, `E = ${d(-13.6 / k)}`, `I = ${d(13.6 / k)}`],
      1,
      `-13.6/${k}^2`,
      'Die Bahnnummer steht im Quadrat im Nenner.',
      d(13.6 / k / k),
    );
  },
  secondSolutionSpeed() {
    const m = R.int(1, 6),
      v = R.int(2, 9);
    return C(
      `Ein Körper mit $m=${m}$ kg hat die Bewegungsenergie $E=${(m * v * v) / 2}$ J. Wie schnell ist er?`,
      { g: { m, E: (m * v * v) / 2 }, law: { q: '2*E/m', v: 'sqrt(q)' }, tl: { q: 'v^2' }, u: { v: 'm/s' } },
      ['q = 2*E/m', `q = ${v * v}`, `v = ${(v * v) / 2}`],
      2,
      `sqrt(${v * v})`,
      'Ein Quadrat machst du mit der Wurzel rückgängig, nicht mit Halbieren.',
      d(v),
    );
  },
});

/* ---------------- which mistake fits which block ---------------- */
const BLOCKS = {
  'mathematik-01-1': 'bracketHalf moveSign minusBracket fractionTerm',
  'mathematik-01-2': 'systemRight systemMinus',
  'mathematik-02-1': 'discriminant completeSquare',
  'mathematik-02-2': 'formulaSign secondRoot divideByX',
  'mathematik-04-1': 'binomSquare binomMinus factorDiff divideByX',
  'mathematik-04-2': 'factorSigns factorDiff',
  'mathematik-05-1': 'biquadRoots',
  'mathematik-05-2': 'rootTerms falseSolution',
  'mathematik-05-3': 'denominator denominatorTerm',
  'mathematik-06-1': 'cubicLost',
  'mathematik-07-1': 'inequalityFlip inequalityBoth',
  'mathematik-07-2': 'inequalitySquare',
  'mathematik-07-3': 'inequalityFraction inequalityAbs',
  'mathematik-102-1': 'orOverlap',
  'mathematik-102-2': 'atLeastOne',
  'mathematik-104-1': 'conditional',
  'mathematik-104-2': 'noReplacement',
  'mathematik-106-1': 'noReplacement atLeastOne',
  'mathematik-17-2': 'logSum logEquation expBase expLn',
  'mathematik-26-1': 'limitFactor',
  'mathematik-29-1': 'limitFactor',
  'mathematik-29-2': 'limitInfinity',
  'mathematik-30-1': 'limitInfinity',
  'mathematik-30-2': 'limitInfinity limitFactor',
  'mathematik-32-2': 'hMethod',
  'mathematik-34-1': 'constantKept',
  'mathematik-34-2': 'productRule quotientOrder quotientSquare',
  'mathematik-34-3': 'negativePower rootPower cosDerivative constantKept',
  'mathematik-36-1': 'hMethod',
  'mathematik-36-2': 'chainPower chainExp productRule quotientOrder',
  'mathematik-40-1': 'fence',
  'mathematik-41-2': 'inflection vertexValue',
  'mathematik-42-1': 'vertexValue',
  'mathematik-44-1': 'tangentPoint',
  'mathematik-45-1': 'powerDivide sinIntegral',
  'mathematik-45-2': 'constantC powerDivide',
  'mathematik-46-1': 'powerDivide negativeIntegral sinIntegral',
  'mathematik-46-2': 'innerFactor innerPower',
  'mathematik-49-2': 'boundsSwap',
  'mathematik-51-1': 'powerDivide negativeIntegral innerFactor',
  'mathematik-51-2': 'boundsMinus boundsSwap',
  'mathematik-53-1': 'areaBetween boundsMinus',
  'mathematik-55-1': 'cathetus rootSum',
  'mathematik-55-2': 'sineSide',
  'mathematik-56-1': 'quadrantSign trigPythagoras',
  'mathematik-57-1': 'trigPythagoras quadrantSign',
  'mathematik-59-1': 'cosAddition',
  'mathematik-61-1': 'trigSecond',
  'mathematik-61-2': 'trigInner trigSecond',
  'mathematik-63-1': 'sineRule',
  'mathematik-63-2': 'cosineRule',
  'mathematik-65-1': 'combination',
  'mathematik-65-2': 'combination',
  'mathematik-65-3': 'sideBetween combination',
  'mathematik-67-1': 'combination',
  'mathematik-67-3': 'scalarSign',
  'mathematik-68-1': 'midpoint',
  'mathematik-68-2': 'normSign normNoSquares',
  'mathematik-69-1': 'scalarSign',
  'mathematik-70-1': 'angleNorms scalarSign',
  'mathematik-71-1': 'crossSecond crossPlus',
  'mathematik-71-2': 'triangleHalf',
  'mathematik-71-3': 'crossSecond crossPlus',
  'mathematik-73-1': 'slopeFlip sideBetween',
  'mathematik-73-2': 'lineForm',
  'mathematik-74-1': 'lineForm moveSign',
  'mathematik-75-1': 'angleNorms',
  'mathematik-75-2': 'distanceRoot',
  'mathematik-76-1': 'circleSign',
  'mathematik-77-1': 'lineCircle',
  'mathematik-82-1': 'sideBetween',
  'mathematik-82-2': 'sideBetween',
  'mathematik-97-1': 'pieAngle',
  'mathematik-98-2': 'variance',
  'physik-01-2': 'kmhToMs areaUnit densityUnit',
  'physik-04-1': 'milliAmp fieldUnit',
  'physik-04-2': 'powerTen',
  'physik-04-3': 'logSum expLn',
  'physik-05-2': 'braking',
  'physik-05-3': 'normNoSquares normSign sideBetween',
  'physik-05-4': 'hMethod',
  'physik-06-2': 'braking halfAtSquare',
  'physik-07-1': 'kmhToMs',
  'physik-07-2': 'halfAtSquare startSpeed braking',
  'physik-08-1': 'orbitPeriod circleAccel',
  'physik-09-2': 'density densityUnit',
  'physik-10-1': 'normNoSquares',
  'physik-10-2': 'netForce',
  'physik-10-3': 'sineSide',
  'physik-11-1': 'springUnit',
  'physik-11-2': 'slopeForce',
  'physik-12-2': 'slopeForce',
  'physik-13-1': 'netForce',
  'physik-13-2': 'circleAccel orbitPeriod',
  'physik-14-1': 'collision',
  'physik-15-1': 'springEnergy kineticSquare',
  'physik-16-1': 'kineticSquare springEnergy secondSolutionSpeed',
  'physik-17-1': 'dropHalf secondSolutionSpeed',
  'physik-18-1': 'powerMinutes',
  'physik-18-2': 'chainEfficiency',
  'physik-19-1': 'areaUnit',
  'physik-19-2': 'depthUnit',
  'physik-20-1': 'press',
  'physik-21-1': 'buoyancy',
  'physik-22-1': 'orbitRadius',
  'physik-23-1': 'kepler',
  'physik-23-2': 'kepler orbitRadius',
  'physik-24-1': 'gasKelvin deltaT',
  'physik-26-1': 'expansion',
  'physik-26-2': 'gasKelvin',
  'physik-27-1': 'deltaT firstLaw',
  'physik-27-2': 'meltFirst',
  'physik-28-1': 'firstLaw',
  'physik-28-3': 'carnot',
  'physik-31-1': 'deltaT',
  'physik-31-2': 'meltFirst',
  'physik-32-1': 'mixing',
  'physik-32-2': 'meltFirst',
  'physik-33-1': 'coulomb',
  'physik-35-1': 'fieldUnit',
  'physik-37-1': 'powerMinutes',
  'physik-38-1': 'milliAmp',
  'physik-38-2': 'parallelFlip parallelAdd',
  'physik-39-1': 'wireDiameter',
  'physik-40-1': 'powerSquare',
  'physik-40-2': 'parallelFlip powerSquare',
  'physik-42-1': 'wireForce',
  'physik-43-1': 'waveLength',
  'physik-45-2': 'snell',
  'physik-47-1': 'neutrons',
  'physik-48-1': 'alphaDecay',
  'physik-49-1': 'halfLife',
  'physik-50-2': 'halfLife',
  'sf-physik-am-01-1': 'springPeriod',
  'sf-physik-am-01-2': 'pendulum',
  'sf-physik-am-03-1': 'doppler',
  'sf-physik-am-04-1': 'waveLength',
  'sf-physik-am-04-2': 'waveLength',
  'sf-physik-am-05-2': 'standingWave',
  'sf-physik-am-06-1': 'snell',
  'sf-physik-am-07-2': 'collision',
  'sf-physik-am-08-1': 'projectile',
  'sf-physik-am-08-2': 'circleAccel orbitPeriod',
  'sf-physik-am-08-3': 'normNoSquares sideBetween',
  'sf-physik-am-08-4': 'startSpeed halfAtSquare braking',
  'sf-physik-am-09-1': 'springEnergy',
  'sf-physik-am-10-1': 'lever',
  'sf-physik-am-10-3': 'boundsMinus boundsSwap',
  'sf-physik-am-10-4': 'crossSecond crossPlus scalarSign',
  'sf-physik-am-11-1': 'steiner',
  'sf-physik-am-11-2': 'rotationEnergy kepler',
  'sf-physik-am-12-1': 'crossSecond crossPlus',
  'sf-physik-am-14-1': 'firstLaw',
  'sf-physik-am-15-1': 'carnot',
  'sf-physik-am-16-1': 'coulomb',
  'sf-physik-am-19-1': 'fieldUnit',
  'sf-physik-am-19-3': 'wireForce',
  'sf-physik-am-20-1': 'flux',
  'sf-physik-am-21-1': 'lorentz',
  'sf-physik-am-21-2': 'lorentz',
  'sf-physik-am-22-1': 'kineticRel lorentz',
  'sf-physik-am-23-1': 'radiation',
  'sf-physik-am-24-1': 'photon',
  'sf-physik-am-26-1': 'bohr',
  'sf-physik-am-28-2': 'chainExp chainPower constantKept',
  'sf-physik-am-29-1': 'chainExp',
  'sf-physik-am-31-1': 'euler',
  'sf-physik-am-33-1': 'euler',
  'sf-physik-am-36-1': 'variance',
  'sf-physik-am-40-1': 'compound',
  'sf-physik-am-40-2': 'monthlyRate',
  'sf-physik-am-40-3': 'expBase expLn logSum',
  'sf-physik-am-43-1': 'returnBase',
  'sf-physik-am-43-2': 'variance',
  'sf-physik-am-44-1': 'horner',
  'sf-physik-am-45-2': 'newton',
  'sf-physik-am-46-1': 'euclid',
  'sf-physik-am-48-1': 'systemRight systemMinus',
};

/** block id (without "rm-") → its generators */
export const bank = Object.fromEntries(Object.entries(BLOCKS).map(([k, list]) => [k, list.split(' ').map((g) => M[g])]));
