// The tasks of "slope" (js/games/maths/slope.js): generators per block, each call makes a task with fresh numbers.
import { R, plus, exprTex, num } from '../../../games/maths/kit.js';
import { readExpr, evaluate } from '../../../math/expr.js';

/* A graph is an expression in x ('x^2/2-1') or a list of pieces [[from, to, 'expression'], …].
   Tasks: { m: 'slope' | 'build' | 'which' | 'secant' | 'limit' | 'tap' | 'smooth' | 'tangent' | 'field' | 'euler', goal, …, why } */

/* ---------------- polynomials as text ---------------- */
export const part = (c) => {
  for (const d of [1, 2, 3, 4, 6, 8, 12]) if (Math.abs(c * d - Math.round(c * d)) < 1e-9) return [Math.round(c * d), d];
  return [c, 1];
};
/** P(1/3, 0, -1) = 'x^3/3-x' */
export const P = (...cs) =>
  cs.reduce((s, c, i) => {
    if (Math.abs(c) < 1e-9) return s;
    const [n, d] = part(c),
      p = cs.length - 1 - i,
      x = p > 1 ? `x^${p}` : p ? 'x' : '',
      a = Math.abs(n);
    return `${s}${n < 0 ? '-' : s ? '+' : ''}${a === 1 && x ? '' : a}${x}${d > 1 ? `/${d}` : ''}`;
  }, '') || '0';
const dC = (cs) => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
const iC = (cs, C = 0) => [...cs.map((c, i) => c / (cs.length - i)), C];
const at = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
/** coefficients of p(x − u) for p up to degree 4 */
const shift = (cs, u) =>
  cs.reduce((acc, c) => {
    const r = [...acc, 0];
    acc.forEach((a, i) => {
      r[i + 1] -= u * a;
    });
    r[r.length - 1] += c;
    return r;
  }, []);
const neg = (e) => (Array.isArray(e) ? e.map(([a, b, x]) => [a, b, `-(${x})`]) : `-(${e})`);
/** straight pieces through points */
const lines = (pts) =>
  pts.slice(1).map(([x, y], i) => {
    const [p, q] = pts[i],
      m = (y - q) / (x - p);
    return [p, x, P(m, q - m * p)];
  });
export const seq = (a, n, d = 1) => Array.from({ length: n }, (_, i) => a + i * d);

/* ---------------- graphs ---------------- */
const cache = new Map();
export const fnOf = (e) => {
  if (Array.isArray(e)) {
    const ps = e.map(([a, b, x]) => [a, b, fnOf(x)]);
    return (x) => {
      const p = ps.find((q, i) => x >= q[0] && (x < q[1] || (i === ps.length - 1 && x <= q[1])));
      return p ? p[2](x) : NaN;
    };
  }
  if (!cache.has(e)) {
    if (cache.size > 300) cache.clear();
    cache.set(e, readExpr(e));
  }
  const ast = cache.get(e);
  return (x) => {
    try {
      return evaluate(ast, { x });
    } catch {
      return NaN;
    }
  };
};
export const T = (e, v = 'x') =>
  exprTex(e)
    .replace(/(?<![a-z\\])x(?![a-z])/g, v)
    .replace(/\\frac\{-/g, '-\\frac{')
    .replace(/(\d) ?\\cdot ?(?=\\(sin|cos|ln))/g, '$1');
export const PI = Math.PI;
export const near = (a, b, tol = 1e-6) => a != null && b != null && Math.abs(a - b) <= tol;
export const rhs = (e) => {
  const ast = readExpr(e);
  return (x, y) => evaluate(ast, { x, y });
};

/* ================ tasks ================ */
const FN = { up: 'f', low: 'f′', sl: "f'(x)", v: 'x', xn: 'x', F: 'f' },
  FF = { up: 'f', low: 'F', sl: 'F(x)', v: 'x', xn: 'x', F: 'F' };
const SV = { up: 's in m', low: 'v in m/s', sl: 'v', v: 't', xn: 't in s', F: 's', d: 'v', phys: true },
  VA = { up: 'v in m/s', low: 'a in m/s²', sl: 'a', v: 't', xn: 't in s', F: 'v', d: 'a', phys: true },
  QI = { up: 'Q in C', low: 'I in A', sl: 'I', v: 't', xn: 't in s', F: 'Q', d: 'I', phys: true };
const back = (n, F) => ({ ...n, up: n.low, low: n.up, sl: n.F, F: F || n.F });
const reach = (D, step = 1) => Math.max(2, Math.ceil(Math.max(...D.filter((v) => v != null).map(Math.abs)) / step + 1) * step);
const READ = "Wie steil ist $f$ an jeder Stelle? Stelle die Steigung ein: Unten entsteht $f'$.";
/** time starts at 0, but the dot there needs a little room to the left */
const room = (t) => (t.x[0] === 0 ? { ...t, from: 0, x: [-0.05 * t.x[1], t.x[1]] } : t);
const slopeT = (o) => room({ m: 'slope', n: FN, step: 0.5, x: [o.xs[0] - 0.6, o.xs.at(-1) + 0.7], r: reach(o.D), ...o });
const buildT = (o) => {
  const s = o.step || 0.5,
    lo = Math.min(...o.V),
    hi = Math.max(...o.V),
    pad = Math.max(s, Math.ceil((hi - lo) * 0.25));
  return room({
    m: 'build',
    n: FF,
    fix: 0,
    step: s,
    x: [o.xs[0] - 0.4, o.xs.at(-1) + 0.6],
    r: [Math.floor(lo) - pad, Math.ceil(hi) + pad],
    ...o,
  });
};
const fits = (vals, max, step = 0.5) => vals.every((v) => Math.abs(v) <= max && near(v / step, Math.round(v / step)));

/* ---- slopes of functions ---- */
const parabola = () => {
  const u = R.int(-1, 2),
    a = R.pick([-1, -0.5, 0.5, 1]),
    c = shift([a, 0, R.int(-2, 2)], u),
    xs = seq(u - R.int(1, 3), 5);
  return slopeT({
    goal: `${READ} $f(x) = ${T(P(...c))}$`,
    f: P(...c),
    d: P(...dC(c)),
    xs,
    D: xs.map((x) => at(dC(c), x)),
    why: `Eine Parabel hat als Ableitung eine Gerade: $f'(x) = ${T(P(...dC(c)))}$. Beim Scheitel ist die Steigung null.`,
  });
};
const cubic = () => {
  const r = R.int(-2, 1),
    s = R.int(Math.max(r + 1, 0), 3),
    a = R.pick([-1, -0.5, 0.5, 1]),
    d = [a, -a * (r + s), a * r * s],
    xs = seq(-2 + (r + s > 1 ? 1 : 0), 5),
    D = xs.map((x) => at(d, x)),
    c = iC(d, R.int(-1, 1));
  if (!fits(D, 5)) return cubic();
  return slopeT({
    goal: `${READ} $f(x) = ${T(P(...c))}$`,
    f: P(...c),
    d: P(...d),
    xs,
    D,
    why: `Die fünf Punkte liegen auf der Parabel $f'(x) = ${T(P(...d))}$. Wo $f$ waagrecht ist, hat $f'$ eine Nullstelle.`,
  });
};
const quartic = () => {
  const a = R.pick([-1, -0.5, 0.5, 1]),
    k = R.pick([1, 4]),
    d = [a, 0, -a * k, 0],
    xs = seq(-2, 5),
    D = xs.map((x) => at(d, x)),
    c = iC(d, R.int(-2, 2));
  return slopeT({
    goal: `${READ} $f(x) = ${T(P(...c))}$`,
    f: P(...c),
    d: P(...d),
    xs,
    D,
    x: [-2.4, 2.5],
    why: `Jeder Summand wird einzeln abgeleitet: $f'(x) = ${T(P(...d))}$. Die Konstante verschwindet, sie verschiebt $f$ nur.`,
  });
};
const trigF = (A, fn, w, C = 0) => `${A === 1 ? '' : A === -1 ? '-' : `${A}*`}${fn}(${w === 1 ? '' : w}x)${plus(C)}`;
const trigQ = (ws) => () => {
  const w = R.pick(ws),
    A = R.pick(w === 1 ? [-3, -2, -1, 1, 2, 3] : [-2, -1, 1, 2]),
    sin = R.pick([true, false]),
    C = R.int(-1, 1),
    q = PI / 2 / w,
    xs = seq(0, 5, q),
    B = sin ? A * w : -A * w,
    d = trigF(B, sin ? 'cos' : 'sin', w),
    f = trigF(A, sin ? 'sin' : 'cos', w, C);
  return slopeT({
    goal: `${READ} $f(x) = ${T(f)}$`,
    f,
    d,
    pi: q,
    xs,
    x: [-0.4 * q, 4.5 * q],
    step: 1,
    D: xs.map((_, i) => (sin ? [1, 0, -1, 0, 1] : [0, 1, 0, -1, 0])[i] * B + 0),
    why: `Aus ${sin ? 'dem Sinus wird der Kosinus' : 'dem Kosinus wird der negative Sinus'}${w > 1 ? `, mal die innere Ableitung ${w}` : ''}: $f'(x) = ${T(d)}$.`,
  });
};
const trig = trigQ([1]),
  chain = trigQ([2, 3]);
const expS = () => {
  const s = R.pick([1, -1]),
    A = R.pick([1, -1]),
    C = R.int(-2, 2),
    xs = s > 0 ? [-2, -1, 0, 1] : [-1, 0, 1, 2],
    e = s > 0 ? 'e^x' : 'e^(-x)',
    f = `${A < 0 ? '-' : ''}${e}${plus(C)}`,
    d = `${A * s < 0 ? '-' : ''}${e}`;
  return slopeT({
    goal: `Stelle an jeder Stelle die Steigung von $f(x) = ${T(f)}$ ein, auf eine Zehntelstelle genau.`,
    f,
    d,
    xs,
    x: [xs[0] - 0.4, xs[3] + 0.3],
    step: 0.1,
    tol: 0.1501,
    D: xs.map((x) => +(A * s * Math.exp(s * x)).toFixed(4)),
    r: 4,
    why: `Die e-Funktion ist ihre eigene Ableitung${s < 0 ? ', beim Exponenten $-x$ kommt die innere Ableitung $-1$ dazu' : ''}: $f'(x) = ${T(d)}$. Die Konstante ändert keine Steigung.`,
  });
};
const lnS = () => {
  const a = R.pick([1, 2, -1, -2]),
    C = R.int(-2, 2),
    k = a === 1 ? '' : a === -1 ? '-' : `${a}*`,
    xs = [0.5, 1, 2, 4],
    f = `${k}ln(x)${plus(C)}`;
  return slopeT({
    goal: `${READ} $f(x) = ${T(f)}$`,
    f,
    d: `${a}/x`,
    xs,
    x: [0.12, 4.6],
    step: 0.25,
    D: xs.map((x) => a / x),
    r: 5,
    why: `$(\\ln x)' = \\frac{1}{x}$: Nahe bei null ist die Kurve steil, weit rechts wird sie immer flacher. Hier: $f'(x) = ${T(`${a}/x`)}$.`,
  });
};
const KNICK = 'Stelle an jeder Stelle die Steigung ein. Gibt es dort keine Ableitung, dann sag es.';
const absT = () => {
  const u = R.int(-2, 2),
    a = R.pick([-2, -1, -0.5, 0.5, 1, 2]),
    v = R.int(-2, 2),
    xs = seq(u - R.int(1, 3), 5);
  return slopeT({
    goal: `${KNICK} $f(x) = ${a === 1 ? '' : a === -1 ? '-' : num(a).replace(',', '{,}').replace('−', '-')}|x${plus(-u)}|${plus(v)}$`,
    f: [
      [xs[0] - 1, u, P(-a, a * u + v)],
      [u, xs[4] + 1, P(a, v - a * u)],
    ],
    d: [
      [xs[0] - 1, u, P(-a)],
      [u, xs[4] + 1, P(a)],
    ],
    xs,
    D: xs.map((x) => (x === u ? null : x < u ? -a : a)),
    none: true,
    why: `Bei $x = ${u}$ hat der Graph einen Knick: von links Steigung $${num(-a).replace(',', '{,}').replace('−', '-')}$, von rechts $${num(a).replace(',', '{,}').replace('−', '-')}$. $f$ ist dort stetig, aber nicht ableitbar.`,
  });
};
const absParabola = () => {
  const k = R.pick([1, 2]),
    a = R.pick([-1, -0.5, 0.5, 1]) * (k === 1 ? 1 : 1),
    v = R.int(-1, 1),
    xs = seq(-2, 5),
    i = P(-a, 0, a * k * k + v),
    o = P(a, 0, v - a * k * k),
    D = xs.map((x) => (Math.abs(x) === k ? null : (Math.abs(x) < k ? -2 : 2) * a * x + 0));
  return slopeT({
    goal: `${KNICK} $f(x) = ${a === 1 ? '' : a === -1 ? '-' : num(a).replace(',', '{,}').replace('−', '-')}|x^2-${k * k}|${plus(v)}$`,
    f: [
      [-3, -k, o],
      [-k, k, i],
      [k, 3, o],
    ],
    d: [
      [-3, -k, P(2 * a, 0)],
      [-k, k, P(-2 * a, 0)],
      [k, 3, P(2 * a, 0)],
    ],
    xs,
    D,
    r: reach([...D, 2 * a * k]),
    none: true,
    x: [-2.7, 2.8],
    why: `Der Betrag klappt ein Stück der Parabel um. Bei $x = -${k}$ und $x = ${k}$ entsteht ein Knick, dort gibt es keine Ableitung.`,
  });
};
const straight = () => {
  // one of the joints may be no corner at all
  const m = [R.int(-3, 3)];
  while (m.length < 3) m.push(R.int(-3, 3));
  if (new Set(m).size < 2) return straight();
  const y = [R.int(-3, 3)];
  m.forEach((k) => y.push(y.at(-1) + 2 * k));
  if (Math.max(...y) - Math.min(...y) > 9 || Math.max(...y.map(Math.abs)) > 7) return straight();
  const pts = y.map((v, i) => [-3 + 2 * i, v]);
  return slopeT({
    goal: KNICK,
    f: lines(pts),
    d: m.map((k, i) => [-3 + 2 * i, -1 + 2 * i, P(k)]),
    xs: seq(-2, 5),
    x: [-3, 3.3],
    D: [m[0], m[0] === m[1] ? m[0] : null, m[1], m[1] === m[2] ? m[1] : null, m[2]],
    none: true,
    why: "Auf einer Geraden ist die Steigung überall gleich, also ist $f'$ dort waagrecht. Bei jedem Knick macht $f'$ einen Sprung und ist nicht definiert.",
  });
};

/* ---- slopes in physics ---- */
const walk = () => {
  const m = [R.int(-3, 3), R.int(-3, 3), R.int(-3, 3)];
  if (new Set(m).size < 3) return walk();
  const y = [R.int(0, 8)];
  m.forEach((k) => y.push(y.at(-1) + 2 * k));
  if (Math.min(...y) < 0) return walk();
  return slopeT({
    n: SV,
    goal: 'Jemand geht auf einer geraden Strasse. Lies aus dem $s$-$t$-Diagramm die Geschwindigkeit in der Mitte jeder Phase ab.',
    f: lines(y.map((v, i) => [2 * i, v])),
    d: m.map((k, i) => [2 * i, 2 * i + 2, P(k)]),
    xs: [1, 3, 5],
    x: [0, 6.6],
    D: m,
    why: 'Die Steigung im $s$-$t$-Diagramm ist die Geschwindigkeit. Fällt die Gerade, geht die Person zurück, und $v$ ist negativ.',
  });
};
const accelS = () => {
  const a = R.pick([-2, -1, 1, 2]),
    v0 = R.int(-4, 6),
    c = [a / 2, v0, R.int(0, 4)],
    xs = seq(0, 5),
    D = xs.map((x) => at(dC(c), x));
  if (Math.max(...D.map(Math.abs)) > 8 || xs.some((x) => at(c, x) < 0)) return accelS();
  return slopeT({
    n: SV,
    goal: `Für einen Wagen gilt $s(t) = ${T(P(...c), 't')}$ (in Metern und Sekunden). Stelle zu jeder Zeit seine Geschwindigkeit ein.`,
    f: P(...c),
    d: P(...dC(c)),
    xs,
    x: [0, 4.6],
    step: 1,
    D,
    why: `$v$ ist die Ableitung von $s$: $v(t) = ${T(P(...dC(c)), 't')}$. Eine Parabel im $s$-$t$-Diagramm gibt eine Gerade im $v$-$t$-Diagramm, ihre Steigung ist $a = ${a}\\,\\mathrm{m/s^2}$.`,
  });
};
const ball = () => {
  const v0 = R.pick([10, 20, 30, 40]),
    T1 = v0 / 10,
    xs = seq(0, 5, T1 / 2);
  return slopeT({
    n: SV,
    goal: `Ein Ball fliegt senkrecht nach oben und wieder herunter: $s(t) = ${v0}t - 5t^2$ (mit $g \\approx 10\\,\\mathrm{m/s^2}$). Wie gross ist $v$ zu jeder Zeit?`,
    f: [[0, 2 * T1, P(-5, v0, 0)]],
    d: [[0, 2 * T1, P(-10, v0)]],
    xs,
    x: [0, 2.15 * T1],
    gx: T1 > 2 ? 1 : 0.5,
    step: 5,
    r: v0 + 10,
    D: xs.map((x) => v0 - 10 * x),
    why: 'Ganz oben ist $v = 0$, danach ist $v$ negativ. Die Geschwindigkeit nimmt jede Sekunde um $10\\,\\mathrm{m/s}$ ab, auch im höchsten Punkt ist die Beschleunigung nicht null.',
  });
};
const drive = () => {
  const m = [R.int(1, 3), R.int(-1, 1), R.int(-3, -1)],
    y = [R.int(0, 3)];
  if (R.pick([0, 1])) m.reverse();
  m.forEach((k) => y.push(y.at(-1) + 2 * k));
  if (Math.min(...y) < -2 || new Set(m).size < 3) return drive();
  return slopeT({
    n: VA,
    goal: 'Das $v$-$t$-Diagramm eines Zugs. Stelle in der Mitte jeder Phase die Beschleunigung ein.',
    f: lines(y.map((v, i) => [2 * i, v])),
    d: m.map((k, i) => [2 * i, 2 * i + 2, P(k)]),
    xs: [1, 3, 5],
    x: [0, 6.6],
    D: m,
    why: 'Die Steigung im $v$-$t$-Diagramm ist die Beschleunigung: $a = \\frac{\\Delta v}{\\Delta t}$. Eine waagrechte Linie heisst $a = 0$, nicht Stillstand.',
  });
};
const vCurve = () => {
  const a = R.pick([-1, -0.5, 0.5, 1]),
    u = R.int(1, 3),
    c = shift([a, 0, a > 0 ? R.int(1, 3) : R.int(5, 9)], u),
    xs = seq(0, 5);
  if (at(c, 0) < 0 || at(c, 4.6) < 0) return vCurve();
  return slopeT({
    n: VA,
    goal: `Ein Velo fährt mit $v(t) = ${T(P(...c), 't')}$. Stelle zu jeder Zeit die momentane Beschleunigung ein.`,
    f: P(...c),
    d: P(...dC(c)),
    xs,
    x: [0, 4.6],
    D: xs.map((x) => at(dC(c), x)),
    why: `Die Beschleunigung ist die Ableitung von $v$: $a(t) = ${T(P(...dC(c)), 't')}$. Bei $t = ${u}\\,\\mathrm{s}$ ist $a = 0$, obwohl das Velo fährt.`,
  });
};
const osc = (toA) => () => {
  const w = R.pick([1, 2]),
    A = R.pick([1, 2, 3]),
    sin = R.pick([true, false]),
    q = PI / 2 / w,
    xs = seq(0, 5, q),
    V = A * w * (sin ? 1 : -1);
  const s = trigF(A, sin ? 'sin' : 'cos', w),
    v = trigF(V, sin ? 'cos' : 'sin', w),
    AA = -V * w * (sin ? 1 : -1),
    a = trigF(AA, sin ? 'sin' : 'cos', w),
    pat = (c) => (c ? [1, 0, -1, 0, 1] : [0, 1, 0, -1, 0]);
  return toA
    ? slopeT({
        n: VA,
        goal: `Eine Feder schwingt mit $v(t) = ${T(v, 't')}$. Stelle zu jeder Zeit die Beschleunigung ein.`,
        f: v,
        d: a,
        pi: q,
        xs,
        x: [-0.3 * q, 4.7 * q],
        step: 1,
        D: pat(!sin).map((k) => k * AA + 0),
        why: `Die Beschleunigung ist die Ableitung von $v$: $a(t) = ${T(a, 't')}$. In der Ruhelage ist das Tempo am grössten und $a = 0$.`,
      })
    : slopeT({
        n: { ...SV, up: 'x in m', F: 'x' },
        goal: `Ein Körper an einer Feder schwingt: $x(t) = ${T(s, 't')}$. Stelle zu jeder Zeit die Geschwindigkeit ein.`,
        f: s,
        d: v,
        pi: q,
        xs,
        x: [-0.3 * q, 4.7 * q],
        step: 1,
        D: pat(sin).map((k) => k * V + 0),
        why: `$v(t) = \\dot x(t) = ${T(v, 't')}$. Am Umkehrpunkt ist $v = 0$, beim Durchgang durch die Ruhelage ist das Tempo am grössten.`,
      });
};
const oscV = osc(false),
  oscA = osc(true);
const charge = () => {
  const m = [R.int(-1, 4), R.int(-1, 4), R.int(-1, 4)];
  if (new Set(m).size < 3) return charge();
  const y = [R.int(0, 2)];
  m.forEach((k) => y.push(y.at(-1) + 2 * k));
  if (Math.min(...y) < 0) return charge();
  return slopeT({
    n: QI,
    goal: 'Oben siehst du, wie sich die Ladung $Q$ auf einer Kugel ändert. Wie gross ist die Stromstärke in jeder Phase?',
    f: lines(y.map((v, i) => [2 * i, v])),
    d: m.map((k, i) => [2 * i, 2 * i + 2, P(k)]),
    xs: [1, 3, 5],
    x: [0, 6.6],
    D: m,
    why: 'Stromstärke ist Ladung pro Zeit: $I = \\frac{\\Delta Q}{\\Delta t}$, also die Steigung von $Q$. Bleibt $Q$ gleich, fliesst kein Strom.',
  });
};

/* ---- backwards: areas become heights ---- */
const stairs = (o) => () => {
  // constant pieces, width w each
  const w = o.w || 1,
    k = o.k || 4,
    m = Array.from({ length: k }, () => R.int(o.lo ?? -3, o.hi ?? 3));
  if (m.some((v, i) => i && v === m[i - 1])) return stairs(o)();
  const V = [o.zero ? 0 : R.int(-2, 2)];
  m.forEach((v) => V.push(V.at(-1) + w * v));
  if (Math.max(...V.map(Math.abs)) > (o.max || 7) || (o.pos && Math.min(...V) < 0)) return stairs(o)();
  const xs = seq(0, k + 1, w);
  return buildT({
    n: o.n || FF,
    goal: o.goal(V[0]),
    f: m.map((v, i) => [w * i, w * i + w, P(v)]),
    F: lines(V.map((y, i) => [xs[i], y])),
    xs,
    V,
    x: [0, xs.at(-1) * 1.1],
    step: 1,
    why: o.why,
  });
};
const stepF = stairs({
  goal: (v) => `Oben steht $f$. Baue eine Stammfunktion $F$ mit $F(0) = ${v}$. Die Fläche unter $f$ ist die Änderung von $F$.`,
  why: "Wo $f$ konstant ist, steigt oder fällt $F$ gleichmässig. $F' = f$: Die Höhe von $f$ ist die Steigung von $F$.",
});
const vToS = stairs({
  n: back(SV),
  w: 2,
  k: 3,
  zero: true,
  max: 12,
  lo: -3,
  hi: 4,
  goal: () => 'Das $v$-$t$-Diagramm eines Wagens. Er startet bei $s = 0$. Wo ist er am Ende jeder Phase?',
  why: 'Die Fläche unter dem $v$-$t$-Graphen ist die Änderung des Orts: $\\Delta s = v \\cdot \\Delta t$. Unter der Zeitachse fährt er zurück.',
});
const aToV = stairs({
  n: back(VA),
  w: 2,
  k: 3,
  zero: true,
  max: 10,
  goal: () =>
    'Das $a$-$t$-Diagramm eines Wagens. Er startet aus der Ruhe, $v(0) = 0$. Stelle seine Geschwindigkeit am Ende jeder Phase ein.',
  why: 'Die Fläche unter dem $a$-$t$-Graphen ist die Änderung der Geschwindigkeit: $\\Delta v = a \\cdot \\Delta t$. Ist $a = 0$, bleibt $v$ gleich.',
});
const iToQ = stairs({
  n: back(QI),
  w: 2,
  k: 3,
  zero: true,
  pos: true,
  lo: -1,
  hi: 4,
  max: 14,
  goal: () => 'Ein Strom lädt eine Kugel auf, am Anfang ist $Q = 0$. Wie gross ist die Ladung am Ende jeder Phase?',
  why: 'Bei konstantem Strom gilt $\\Delta Q = I \\cdot \\Delta t$. Das ist die Fläche unter dem $I$-$t$-Graphen.',
});
const zigzag = (o) => () => {
  // straight pieces: triangles and trapezoids
  const w = o.w || 1,
    k = o.k || 4,
    g = Array.from({ length: k + 1 }, () => R.int(o.lo ?? -3, o.hi ?? 3));
  if (o.rest) g[0] = 0;
  if (g.every((v, i) => !i || v === g[i - 1]) || g.filter((v) => !v).length > 2) return zigzag(o)();
  const V = [o.zero ? 0 : R.int(-2, 2)];
  g.slice(1).forEach((v, i) => V.push(V.at(-1) + ((v + g[i]) / 2) * w));
  if (Math.max(...V.map(Math.abs)) > (o.max || 7) || new Set(V).size < 3) return zigzag(o)();
  const xs = seq(0, k + 1, w),
    F = xs.slice(1).map((x, i) => {
      const m = (g[i + 1] - g[i]) / w,
        a = xs[i];
      return [a, x, P(m / 2, g[i] - m * a, V[i] - g[i] * a + (m * a * a) / 2)];
    });
  return buildT({ n: o.n || FF, goal: o.goal(V[0]), f: lines(g.map((y, i) => [xs[i], y])), F, xs, V, x: [0, xs.at(-1) * 1.1], why: o.why });
};
const zigF = zigzag({
  goal: (v) => `Zähle die Flächen unter $f$ und baue daraus $F$ mit $F(0) = ${v}$. Flächen unter der $x$-Achse zählen negativ.`,
  why: 'Es gilt $F(b) - F(a) = \\int_a^b f(x)\\,\\mathrm{d}x$. Wo $f$ über der Achse liegt, steigt $F$, wo $f$ die Achse schneidet, hat $F$ einen Extrempunkt.',
});
const vToS2 = zigzag({
  n: back(SV),
  w: 2,
  k: 3,
  zero: true,
  rest: true,
  lo: -1,
  hi: 5,
  max: 24,
  goal: () => 'Ein Velo startet aus der Ruhe bei $s = 0$. Bestimme aus dem $v$-$t$-Diagramm seinen Ort nach jeder Phase.',
  why: 'Die Fläche unter dem $v$-$t$-Graphen ist der Weg. Bei einer schrägen Geraden ist es ein Dreieck oder ein Trapez: mittlere Geschwindigkeit mal Zeit.',
});
const work = () => {
  const D = R.pick([1, 2, 3, 4]),
    xs = seq(0, 5);
  return buildT({
    n: { up: 'F in N', low: 'W in J', sl: 'W', v: 's', xn: 's in m', F: 'W' },
    goal: `Du dehnst eine Feder mit $D = ${D}\\,\\mathrm{N/m}$. Oben steht die Kraft über der Dehnung $s$. Wie viel Arbeit $W$ steckt nach jedem Meter in der Feder?`,
    f: P(D, 0),
    F: P(D / 2, 0, 0),
    xs,
    x: [0, 4.6],
    r: [0, 9 * D],
    V: xs.map((x) => (D / 2) * x * x),
    why: `Die Fläche unter dem Kraft-Weg-Graphen ist die Arbeit, hier ein Dreieck: $W = \\frac{1}{2} D s^2$. Doppelte Dehnung braucht vierfache Arbeit.`,
  });
};
const linF = () => {
  const a = R.pick([-2, -1, 1, 2]),
    b = R.int(-3, 3),
    k = R.int(-2, 0),
    C = R.int(-2, 2),
    c = [a, b],
    F = iC(c, C),
    xs = seq(k, 5),
    V = xs.map((x) => at(F, x));
  if (Math.max(...V.map(Math.abs)) > 12) return linF();
  return buildT({
    goal: `Gesucht ist die Stammfunktion von $f(x) = ${T(P(...c))}$ mit $F(0) = ${C}$. Stelle ihre Werte ein.`,
    formula: true,
    f: P(...c),
    F: P(...F),
    xs,
    V,
    fix: -k,
    why: `$F(x) = ${T(P(...iC(c)))} + C$, und $F(0) = ${C}$ legt $C = ${C}$ fest: $F(x) = ${T(P(...F))}$.`,
  });
};
const quadF = () => {
  const a = R.pick([-3, 3, 1.5, -1.5]),
    b = R.pick([-6, -4.5, -3, 0, 3]),
    C = R.int(-2, 2),
    c = [a, 0, b],
    F = iC(c, C),
    xs = seq(-2, 5),
    V = xs.map((x) => at(F, x));
  if (!fits(V, 10) || (b === 0 && Math.abs(a) > 2)) return quadF();
  return buildT({
    goal: `Bilde die Stammfunktion von $f(x) = ${T(P(...c))}$ mit $F(0) = ${C}$ und stelle ihre Werte ein.`,
    formula: true,
    f: P(...c),
    F: P(...F),
    xs,
    V,
    fix: 2,
    why: `Exponent plus 1, dann durch den neuen Exponenten teilen: $F(x) = ${T(P(...F))}$. Ableiten ist die Probe.`,
  });
};
const trigB = (ws) => () => {
  const w = R.pick(ws),
    A = R.pick([1, 2, -1, -2]),
    cos = R.pick([true, false]),
    C = R.int(-2, 2),
    q = PI / 2 / w,
    xs = seq(0, 5, q),
    f = trigF(A * w, cos ? 'cos' : 'sin', w),
    F0 = cos ? A : -A,
    K = cos ? C : C - F0,
    V = (cos ? [0, 1, 0, -1, 0] : [1, 0, -1, 0, 1]).map((v) => v * F0 + K);
  return buildT({
    goal: `Bilde die Stammfunktion von $f(x) = ${T(f)}$ mit $F(0) = ${C}$ und stelle ihre Werte ein.`,
    formula: true,
    f,
    F: trigF(F0, cos ? 'sin' : 'cos', w, K),
    pi: q,
    xs,
    V,
    x: [-0.3 * q, 4.6 * q],
    step: 1,
    why: `$F(x) = ${T(trigF(F0, cos ? 'sin' : 'cos', w, K))}$. ${w > 1 ? `Bei $${w}x$ teilst du durch die innere Ableitung ${w}.` : cos ? 'Die Ableitung von $\\sin x$ ist $\\cos x$.' : 'Achte auf das Vorzeichen: Die Ableitung von $\\cos x$ ist $-\\sin x$.'}`,
  });
};
const trigF1 = trigB([1]),
  trigF2 = trigB([2, 3]);
const integral = () => {
  const a = R.pick([1, 2, -1, -2]),
    u = R.int(1, 3),
    c = [a, -a * u],
    xs = seq(0, 5),
    F = iC(c, 0),
    V = xs.map((x) => at(F, x));
  return buildT({
    n: { ...FF, low: 'I', sl: 'I(b)', F: 'I', v: 'b' },
    goal: `Berechne $I(b) = \\int_0^b (${T(P(...c))})\\,\\mathrm{d}x$ für $b = 1, 2, 3, 4$ und stelle die Werte ein.`,
    formula: true,
    f: P(...c),
    F: P(...F),
    xs,
    V,
    why: `Hauptsatz: $I(b) = F(b) - F(0)$ mit $F(x) = ${T(P(...F))}$. Flächen unter der $x$-Achse zählen negativ, darum ${a > 0 ? 'fällt' : 'steigt'} $I$ zuerst.`,
  });
};
const fallV = () => {
  const a = R.pick([10, 5, 2, 4]),
    v0 = R.pick([0, 0, a]),
    c = [a, v0],
    F = iC(c, 0),
    xs = seq(0, 5),
    V = xs.map((x) => at(F, x));
  return buildT({
    n: back(SV),
    goal: `Ein Körper bewegt sich mit $v(t) = ${T(P(...c), 't')}$ und startet bei $s = 0$. Stelle den Weg nach jeder Sekunde ein.`,
    formula: true,
    f: P(...c),
    F: P(...F),
    xs,
    x: [0, 4.6],
    V,
    step: a === 5 ? 2.5 : a === 10 ? 5 : 1,
    r: [0, Math.ceil((Math.max(...V) * 1.15) / 5) * 5],
    why: `Weg = Fläche unter $v$: $s(t) = ${T(P(...F), 't')}$. ${v0 ? 'Rechteck aus der Anfangsgeschwindigkeit plus Dreieck aus der Beschleunigung.' : 'Aus der Ruhe: doppelte Zeit, vierfacher Weg.'}`,
  });
};

/* ---- which graph, and why ---- */
const H1 = {
  neg: 'This one is negative where the upper graph rises. Compare the signs.',
  again: 'Its zeros do not sit where the upper graph is flat. Follow the dashed lines down.',
  off: 'It has the right shape but in the wrong place: at the dashed lines it should be zero.',
};
const W1 = (up, low, extra) => ({
  q: `Warum passt dieser Graph zu $${low}$?`,
  opts: R.shuffle([
    { s: `Wo $${up}$ waagrecht ist, ist $${low}$ null. Wo $${up}$ steigt, ist $${low}$ positiv.` },
    {
      s: `Wo $${up}$ null ist, ist auch $${low}$ null.`,
      hint: 'Zeros of the upper graph say nothing about its slope. It can be steep there.',
    },
    { s: extra || `Wo $${up}$ am höchsten liegt, ist auch $${low}$ am grössten.`, hint: 'At a high point the slope is zero, not large.' },
  ]),
});
const whichT = (o) => ({ m: 'which', n: FN, ...o, opts: R.shuffle(o.opts) });
const cubD = () => {
  const u = R.int(-1, 1),
    k = R.pick([1, 1.5, 2]),
    s = R.pick([1, -1]),
    d = shift([s, 0, -s * k * k], u);
  return { u, k, d, c: iC(d, 0) };
};
const whichD = () => {
  const { u, k, d, c } = cubD(),
    f = [...c.slice(0, 3), -at(c, u) + R.pick([-1, 0, 1])];
  return whichT({
    goal: "Welcher Graph zeigt $f'$, die Ableitung von $f$?",
    f: P(...f),
    x: [u - 3, u + 3],
    marks: [u - k, u + k],
    opts: [{ e: P(...d) }, { e: neg(P(...d)), hint: H1.neg }, { e: P(...dC(d)), hint: H1.again }],
    then: W1('f', "f'"),
    why: "$f'$ gibt an jeder Stelle die Steigung von $f$ an. Extrempunkte von $f$ werden zu Nullstellen von $f'$.",
  });
};
const whichTrig = () => {
  const s = R.pick([1, -1]),
    sin = R.pick([true, false]),
    f = trigF(s, sin ? 'sin' : 'cos', 1),
    d = trigF(sin ? s : -s, sin ? 'cos' : 'sin', 1);
  return whichT({
    goal: `$f(x) = ${T(f)}$. Welcher Graph zeigt $f'$?`,
    f,
    x: [-0.3, 6.6],
    pi: PI / 2,
    marks: sin ? [PI / 2, (3 * PI) / 2] : [PI],
    opts: [{ e: d }, { e: neg(d), hint: H1.neg }, { e: neg(f), hint: H1.again }],
    then: W1('f', "f'"),
    why: `$f'(x) = ${T(d)}$. Beim Ableiten rückt die Welle um eine Viertelperiode nach links.`,
  });
};
const whichDD = () => {
  const { u, d, c } = cubD(),
    f = [...c.slice(0, 3), -at(c, u)],
    s = d[0];
  return whichT({
    goal: "Welcher Graph zeigt $f''$, die zweite Ableitung von $f$?",
    f: P(...f),
    x: [u - 3, u + 3],
    marks: [u],
    opts: [
      { e: P(...dC(d)) },
      { e: neg(P(...dC(d))), hint: 'Check the bend: a curve like a bowl (bent to the left) has a positive second derivative.' },
      { e: P(...d), hint: 'That is the first derivative: it is zero where f is flat. The second one is about the bend.' },
    ],
    then: {
      q: "Warum passt dieser Graph zu $f''$?",
      opts: R.shuffle([
        {
          s: `Links von $x = ${u}$ ist $f$ ${s > 0 ? 'rechtsgekrümmt' : 'linksgekrümmt'}, dort ist $f'' ${s > 0 ? '<' : '>'} 0$. Beim Wendepunkt ist $f'' = 0$.`,
        },
        {
          s: "Wo $f$ waagrecht ist, ist $f'' = 0$.",
          hint: 'That is true for the first derivative. The second one is zero where the bend changes.',
        },
        {
          s: `Links von $x = ${u}$ ist $f$ ${s > 0 ? 'linksgekrümmt' : 'rechtsgekrümmt'}, dort ist $f'' ${s > 0 ? '>' : '<'} 0$.`,
          hint: 'Look at the bend again: like a hill means bent to the right, like a bowl means bent to the left.',
        },
      ]),
    },
    why: "$f'' > 0$ heisst linksgekrümmt, $f'' < 0$ rechtsgekrümmt. Beim Wendepunkt wechselt das Vorzeichen.",
  });
};
const whichF = () => {
  const { u, k, d, c } = cubD(),
    F = P(...c.slice(0, 3), -at(c, u));
  return whichT({
    goal: 'Welcher Graph zeigt eine Stammfunktion $F$ von $f$?',
    f: P(...d),
    x: [u - 3, u + 3],
    marks: [u - k, u + k],
    opts: [
      { e: F },
      { e: neg(F), hint: 'Where f is positive, F must rise. This one falls there.' },
      { e: P(...dC(d)), hint: 'That is the derivative of f. You need the other direction: F′ = f.' },
    ],
    then: {
      q: 'Warum passt dieser Graph zu $F$?',
      opts: R.shuffle([
        { s: 'Wo $f$ über der Achse liegt, steigt $F$. Bei den Nullstellen von $f$ hat $F$ Extrempunkte.' },
        { s: 'Wo $f$ steigt, steigt auch $F$.', hint: 'What counts is the sign of f, not whether f rises.' },
        { s: '$F$ und $f$ haben die gleichen Nullstellen.', hint: 'F can be moved up or down, so its zeros are not fixed at all.' },
      ]),
    },
    why: "Stammfunktion heisst $F' = f$: $f$ ist die Steigung von $F$. Verschiebst du $F$ nach oben oder unten, bleibt es eine Stammfunktion.",
  });
};
const motion = () => {
  const kind = R.pick(['anfahren', 'bremsen', 'umkehren', 'rück']),
    a = { anfahren: [0.5, 0, 0], bremsen: [-0.5, 4, 0], umkehren: [-1, 4, 1], rück: [0.5, -4, 9] }[kind].map((v, i) =>
      i === 2 ? v + R.int(0, 1) : v,
    ),
    d = dC(a),
    f = P(...a),
    M = Math.max(Math.abs(d[1]), Math.abs(4 * d[0] + d[1]));
  return whichT({
    n: SV,
    goal: 'Welches $v$-$t$-Diagramm gehört zu diesem $s$-$t$-Diagramm?',
    f,
    x: [0, 4.4],
    marks: kind === 'umkehren' ? [2] : [],
    opts: [
      { e: P(...d) },
      { e: neg(P(...d)), hint: 'Look at the sign: v is positive where s rises and negative where s falls.' },
      { e: P(M), hint: 'A constant v would make s a straight line. Here s is curved.' },
    ],
    then: {
      q: 'Warum?',
      opts: R.shuffle([
        { s: 'Die Steigung im $s$-$t$-Diagramm ist die Geschwindigkeit, und sie ändert sich gleichmässig.' },
        {
          s: 'Die Höhe im $s$-$t$-Diagramm ist die Geschwindigkeit.',
          hint: 'The height tells you where the body is, not how fast it moves.',
        },
        {
          s: 'Die Fläche unter dem $s$-$t$-Graphen ist die Geschwindigkeit.',
          hint: 'Area works the other way: the area under v gives the distance.',
        },
      ]),
    },
    why: `$s$-$t$-Graph eine Parabel, $v$-$t$-Graph eine Gerade, $a$ konstant: ${{ anfahren: 'Der Körper wird schneller.', bremsen: 'Der Körper bremst bis zum Stillstand.', umkehren: 'Bei $t = 2\\,\\mathrm{s}$ kehrt er um, dort ist $v = 0$.', rück: 'Er fährt rückwärts und wird dabei langsamer.' }[kind]}`,
  });
};
const whichA = () => {
  const m = R.pick([
      [2, 0, -2],
      [1, 0, 2],
      [-1, 0, 2],
      [2, 0, 1],
      [3, 0, -1],
      [-2, 0, 1],
    ]),
    y = [m[0] < 0 ? 5 : R.int(0, 2)];
  m.forEach((k) => y.push(y.at(-1) + 2 * k));
  const st = (ms) => ms.map((k, i) => [2 * i, 2 * i + 2, P(k)]);
  return whichT({
    n: VA,
    goal: 'Welches $a$-$t$-Diagramm gehört zu diesem $v$-$t$-Diagramm?',
    f: lines(y.map((v, i) => [2 * i, v])),
    x: [0, 6.4],
    marks: [2, 4],
    opts: [
      { e: st(m) },
      { e: st(m.map((v) => -v)), hint: 'Check the sign: where v grows, a is positive.' },
      {
        e: st([m[0], (Math.abs(m[0]) + Math.abs(m[2])) / 2, m[2]]),
        hint: 'In the middle v stays the same. How big is the acceleration then?',
      },
    ],
    then: {
      q: 'Warum ist im mittleren Teil $a = 0$?',
      opts: R.shuffle([
        { s: 'Die Geschwindigkeit ändert sich dort nicht.' },
        { s: 'Der Körper steht dort still.', hint: 'Read the v-axis: the velocity is not zero there, it only stays the same.' },
        {
          s: 'Es wirkt dort keine Reibung.',
          hint: 'The diagram says nothing about friction. Think of what a means: change of v per time.',
        },
      ]),
    },
    why: '$a = \\frac{\\Delta v}{\\Delta t}$ ist die Steigung im $v$-$t$-Diagramm. Konstante Geschwindigkeit heisst $a = 0$.',
  });
};
const whichOsc = () => {
  const s = R.pick([1, -1]),
    sin = R.pick([true, false]),
    toA = R.pick([true, false]),
    x = trigF(s, sin ? 'sin' : 'cos', 1),
    v = trigF(sin ? s : -s, sin ? 'cos' : 'sin', 1),
    a = trigF(-s, sin ? 'sin' : 'cos', 1);
  return whichT({
    n: { ...SV, up: 'x' },
    goal: `Ein Federpendel schwingt, oben siehst du die Auslenkung $x(t)$. Welcher Graph zeigt ${toA ? 'die Beschleunigung $a(t)$' : 'die Geschwindigkeit $v(t)$'}?`,
    f: x,
    x: [0, 6.8],
    pi: PI / 2,
    marks: sin ? [PI / 2, (3 * PI) / 2] : [PI, 2 * PI],
    opts: toA
      ? [
          { e: a },
          { e: x, hint: 'The spring pulls back to the middle: when x is positive, a is negative.' },
          { e: v, hint: 'That is the velocity: it is zero at the turning points. The acceleration is largest there.' },
        ]
      : [
          { e: v },
          { e: neg(v), hint: 'Check the sign: where x grows, v is positive.' },
          { e: a, hint: 'That is the acceleration: it is largest at the turning points. The velocity is zero there.' },
        ],
    then: toA
      ? {
          q: 'Warum?',
          opts: R.shuffle([
            { s: 'Die Rückstellkraft zeigt immer zur Ruhelage, also gilt $a = -\\omega^2 x$.' },
            {
              s: 'Beim Umkehrpunkt steht der Körper still, also ist dort $a = 0$.',
              hint: 'It stands still only for a moment. The spring is stretched most there, so a is largest.',
            },
            {
              s: 'In der Ruhelage ist der Körper am schnellsten, also ist $a$ dort am grössten.',
              hint: 'Fast does not mean accelerated. In the middle the spring force is zero.',
            },
          ]),
        }
      : {
          q: 'Warum?',
          opts: R.shuffle([
            { s: 'Bei den Umkehrpunkten ist $v = 0$, in der Ruhelage ist das Tempo am grössten.' },
            {
              s: 'Bei den Umkehrpunkten ist $v$ am grössten.',
              hint: 'At the turning point the body stands still for a moment: the curve is flat.',
            },
            {
              s: 'In der Ruhelage ist $x = 0$, also ist auch $v = 0$.',
              hint: 'x = 0 is the place. Look at the slope there: the curve is steepest.',
            },
          ]),
        },
    why: '$v$ ist die Ableitung von $x$, $a$ die Ableitung von $v$. Bei jeder Ableitung rückt die Welle um eine Viertelperiode nach links.',
  });
};

/* ---- secant, limit, tangent ---- */
const secT = (n, goal, why, pos) => () => {
  const cub = !pos && R.pick([0, 0, 1]),
    x0 = pos ? R.int(1, 3) : R.int(-2, 2),
    c = cub
      ? [R.pick([-1, 1]), 0, R.int(-2, 2), R.int(-1, 1)]
      : [R.pick(pos ? [1, 2, 0.5] : [-2, -1, -0.5, 0.5, 1, 2]), R.int(pos ? 0 : -3, 3), pos ? R.int(0, 3) : R.int(-2, 2)],
    a = at(dC(c), x0);
  if (near(a, 0) || Math.abs(a) > 9 || (cub && Math.abs(x0) > 1) || near(a, at(c, x0))) return secT(n, goal, why, pos)();
  const v = n.phys ? 't' : 'x',
    f = T(P(...c), v);
  return {
    m: 'secant',
    n,
    pos,
    f: P(...c),
    x0,
    a,
    goal: goal(f, x0),
    why: why(num(a).replace(',', '{,}').replace('−', '-'), T(P(...dC(c)), v), x0),
  };
};
const secF = secT(
  { ...FN },
  (f, x) => `$f(x) = ${f}$. Schiebe den blauen Punkt mit $h$ zum gelben bei $x = ${x}$. Welcher Zahl nähert sich die Steigung der Sekante?`,
  (a, d, x) =>
    `Aus der Sekante wird die Tangente, ihre Steigung ist $f'(${x}) = ${a}$. Probe mit den Regeln: $f'(x) = ${d}$. Man setzt nie $h = 0$ ein, man schaut, wohin es strebt.`,
);
const secS = secT(
  SV,
  (f, x) =>
    `Für einen Wagen gilt $s(t) = ${f}$. Verkleinere $\\Delta t$: Wie gross ist die momentane Geschwindigkeit bei $t = ${x}\\,\\mathrm{s}$ (in m/s)?`,
  (a, d) =>
    `Die Sekante zeigt die mittlere, die Tangente die momentane Geschwindigkeit: $v = ${a}\\,\\mathrm{m/s}$, denn $v(t) = \\dot s(t) = ${d}$.`,
  true,
);
const secV = secT(
  VA,
  (f, x) =>
    `Es gilt $v(t) = ${f}$. Verkleinere $\\Delta t$: Wie gross ist die momentane Beschleunigung bei $t = ${x}\\,\\mathrm{s}$ (in $\\mathrm{m/s^2}$)?`,
  (a, d) =>
    `Aus $\\bar a = \\frac{\\Delta v}{\\Delta t}$ wird für $\\Delta t \\to 0$ der Momentanwert $a = ${a}\\,\\mathrm{m/s^2}$. Allgemein: $a(t) = ${d}$.`,
  true,
);
const hole = () => {
  const x0 = R.int(-3, 3, 0),
    b = R.int(-4, 4, -x0, -2 * x0, 0),
    y = x0 + b,
    e = P(1, b);
  if (y === x0) return hole();
  return {
    m: 'limit',
    x0,
    a: y,
    f: [
      [x0 - 4, x0, e],
      [x0, x0 + 4, e],
    ],
    goal: `$f(x) = \\frac{${T(P(1, b - x0, -b * x0))}}{x${plus(-x0)}}$ ist bei $x = ${x0}$ nicht definiert. Wohin strebt $f(x)$, wenn $x$ gegen $${x0}$ geht?`,
    why: `Kürzen hilft: $f(x) = ${T(e)}$ für $x \\neq ${x0}$. Der Grenzwert existiert, obwohl der Graph dort ein Loch hat.`,
  };
};
const jump = () => {
  const x0 = R.int(-2, 2),
    l = R.int(-3, 3),
    r = l + R.pick([-3, -2, 2, 3]),
    m = R.pick([-1, -0.5, 0.5, 1]),
    k = R.pick([-1, -0.5, 0.5, 1]);
  return {
    m: 'limit',
    jump: true,
    x0,
    a: null,
    sides: [l, r],
    f: [
      [x0 - 4, x0, P(m, l - m * x0)],
      [x0, x0 + 4, P(k, r - k * x0)],
    ],
    goal: `Schiebe $x$ von beiden Seiten gegen $${x0}$. Hat $f$ dort einen Grenzwert?`,
    why: `Von links strebt $f(x)$ gegen $${l}$, von rechts gegen $${r}$. Verschiedene Seiten, also kein Grenzwert: $f$ ist bei $x = ${x0}$ nicht stetig.`,
  };
};
const smoothT = () => {
  const kinds = R.pick([
      ['glatt', 'knick', 'sprung'],
      ['knick', 'glatt', 'sprung'],
      ['sprung', 'glatt', 'knick'],
      ['sprung', 'knick', 'glatt'],
      ['knick', 'sprung', 'glatt'],
      ['glatt', 'sprung', 'knick'],
    ]),
    X = [-2, 0, 2],
    f = [];
  let y = R.int(-2, 2),
    m = R.pick([-1, -0.5, 0.5, 1]);
  f.push([-4, -2, P(m, y + 2 * m)]);
  X.forEach((x, i) => {
    if (kinds[i] === 'sprung') y += R.pick([-3, -2, 2, 3]);
    if (kinds[i] === 'knick') m += R.pick([-2, 2]);
    const a = kinds[i] === 'glatt' ? R.pick([-0.5, 0.5]) : 0;
    f.push([x, x + 2, P(...shift([a, m, y], x))]);
    y += 4 * a + 2 * m;
    m += 4 * a;
  });
  const v = f.flatMap(([a, b, e]) => [fnOf(e)(a), fnOf(e)(b)]);
  if (Math.max(...v) > 5 || Math.min(...v) < -5 || Math.max(...v) - Math.min(...v) > 8) return smoothT();
  return {
    m: 'smooth',
    goal: 'Der Graph besteht aus vier Stücken. Entscheide an jeder Nahtstelle.',
    f,
    x: [-3.8, 3.8],
    at: X.map((x, i) => ({ x, kind: kinds[i] })),
    why: 'Stetig heisst: ohne Absetzen zeichnen. Differenzierbar heisst: zusätzlich ohne Knick. Wer differenzierbar ist, ist immer auch stetig, umgekehrt nicht.',
  };
};
const tangentT = () => {
  const a = R.pick([-1, -0.5, 0.5, 1]),
    u = R.int(-2, 2),
    x0 = u + R.pick([-2, -1, 1, 2]),
    c = shift([a, 0, R.int(-3, 3)], u),
    m = at(dC(c), x0),
    y = at(c, x0),
    q = y - m * x0;
  if (!q || Math.abs(q) > 9 || Math.abs(y) > 6) return tangentT();
  const g = (v) => num(v).replace(',', '{,}').replace('−', '-');
  return {
    m: 'tangent',
    goal: `$f(x) = ${T(P(...c))}$. Stelle $m$ und $q$ so ein, dass die Gerade den Graphen in $P(${g(x0)} \\mid ${g(y)})$ berührt.`,
    f: P(...c),
    x: [Math.min(u, x0) - 2.6, Math.max(u, x0) + 2.6],
    x0,
    a: [m, q, a],
    why: `Tangente in vier Schritten: $f(${x0}) = ${g(y)}$, $f'(x) = ${T(P(...dC(c)))}$, $m = f'(${x0}) = ${g(m)}$, einsetzen: $y = ${T(P(m, q))}$.`,
  };
};

/* ---- points on the curve ---- */
const tapCubic = () => {
  const u = R.int(-2, 2),
    wide = R.pick([true, false]),
    s = R.pick([-1, 1]),
    v = R.int(-2, 2),
    c = shift(wide ? [s / 4, 0, -3 * s, v] : [s, 0, -3 * s, v], u),
    k = wide ? 2 : 1,
    E = [u - k, u + k].map((x, i) => ({ x, y: at(c, x), kind: (i === 0) === s > 0 ? 'HP' : 'TP' }));
  const iv = [`]-\\infty;\\,${u}[`, `]${u};\\,+\\infty[`],
    pos = s > 0 ? 1 : 0;
  return {
    m: 'tap',
    n: FN,
    goal: `$f(x) = ${T(P(...c))}$. Finde die Extrempunkte und den Wendepunkt.`,
    f: P(...c),
    x: [u - 2 * k - 0.15, u + 2 * k + 0.15],
    start: u - 2 * k + 0.5,
    pts: [...E, { x: u, y: v, kind: 'WP' }],
    then: {
      q: "Wo ist $f$ linksgekrümmt, also $f''(x) > 0$?",
      opts: R.shuffle([
        { s: `$${iv[pos]}$` },
        { s: `$${iv[1 - pos]}$`, hint: 'There the curve looks like a hill, so it bends to the right and f″ is negative.' },
        { s: `$]${u - k};\\,${u + k}[$`, hint: 'Between the extreme points the bend changes once, at the inflection point.' },
      ]),
    },
    why: `Extrempunkte: $f'(x) = 0$. Wendepunkt: $f''(x) = 0$ bei $x = ${u}$, dort wechselt die Krümmung.`,
  };
};
const tapQuartic = () => {
  const s = R.pick([-1, 1]),
    v = R.int(-2, 3),
    e = R.pick([true, false]),
    c = e ? [s / 4, 0, -2 * s, 0, v] : [s / 4, 0, -1.5 * s, 0, v],
    pts = e
      ? [
          [-2, s > 0 ? 'TP' : 'HP'],
          [2, s > 0 ? 'TP' : 'HP'],
          [0, s > 0 ? 'HP' : 'TP'],
        ]
      : [
          [-1, 'WP'],
          [1, 'WP'],
        ];
  return {
    m: 'tap',
    n: FN,
    goal: `$f(x) = ${T(P(...c))}$. ${e ? 'Finde alle Extrempunkte.' : 'Finde beide Wendepunkte: Wo wechselt die Krümmung?'}`,
    f: P(...c),
    x: [-3.1, 3.1],
    step: 0.5,
    start: -3,
    pts: pts.map(([x, kind]) => ({ x, y: at(c, x), kind })),
    why: e
      ? `$f'(x) = ${T(P(...dC(c)))} = 0$ hat die Lösungen $-2$, $0$ und $2$. Das Vorzeichen von $f''$ sagt, ob Hoch- oder Tiefpunkt.`
      : `$f''(x) = ${T(P(...dC(dC(c))))} = 0$ gibt $x = -1$ und $x = 1$. $f$ ist gerade, darum liegen die Punkte symmetrisch.`,
  };
};
const tapZero = (o) => () => {
  const t = o();
  return { m: 'tap', step: 0.5, start: t.x[0] < 0 ? 0 : 0.5, ...t };
};
const pickN = (right, wrong) => R.shuffle([{ s: right }, ...wrong.map(([s, hint]) => ({ s, hint }))]);
const fence = tapZero(() => {
  const n = R.pick([6, 8, 10, 12, 14, 16]),
    k = n / 2;
  return {
    n: { up: 'A in m²', xn: 'x in m' },
    goal: `Ein Rechteck hat den Umfang $${2 * n}\\,\\mathrm{m}$ und die Seite $x$. Seine Fläche ist $A(x) = x(${n} - x)$. Bei welchem $x$ ist sie am grössten?`,
    f: P(-1, n, 0),
    x: [0, n * 1.07],
    on: [0, n],
    gx: n > 10 ? 2 : 1,
    pts: [{ x: k, y: k * k, kind: 'HP' }],
    then: {
      q: 'Wie lang ist dann die andere Seite?',
      opts: pickN(`$${k}\\,\\mathrm{m}$`, [
        [`$${n}\\,\\mathrm{m}$`, `Both sides together make half the perimeter, ${n} m. One of them is x.`],
        [`$${2 * k + 2}\\,\\mathrm{m}$`, `The other side is ${n} − x.`],
      ]),
    },
    why: `$A'(x) = ${n} - 2x = 0$ gibt $x = ${k}$. Unter allen Rechtecken mit gleichem Umfang hat das Quadrat die grösste Fläche, hier $${k * k}\\,\\mathrm{m^2}$.`,
  };
});
const wall = tapZero(() => {
  const b = R.pick([8, 12, 16, 20, 24]),
    x = b / 4;
  return {
    n: { up: 'A in m²', xn: 'x in m' },
    goal: `Ein Gehege steht an einer Mauer, für die anderen drei Seiten hast du $${b}\\,\\mathrm{m}$ Zaun. Mit der Breite $x$ gilt $A(x) = x(${b} - 2x)$. Wo ist die Fläche am grössten?`,
    f: P(-2, b, 0),
    x: [0, b * 0.54],
    on: [0, b / 2],
    gx: b > 12 ? 2 : 1,
    pts: [{ x, y: 2 * x * x, kind: 'HP' }],
    then: {
      q: 'Wie lang ist dann die Seite entlang der Mauer?',
      opts: pickN(`$${2 * x}\\,\\mathrm{m}$`, [
        [`$${x}\\,\\mathrm{m}$`, 'That is x, the side away from the wall. You need it twice.'],
        [`$${b - x}\\,\\mathrm{m}$`, `The width x is used twice: ${b} − 2x.`],
      ]),
    },
    why: `$A'(x) = ${b} - 4x = 0$ gibt $x = ${x}$. An den Rändern $x = 0$ und $x = ${b / 2}$ ist die Fläche null, also ist es das Maximum.`,
  };
});
const box = tapZero(() => {
  const k = R.pick([1, 1.5, 2, 2.5, 3]),
    a = 6 * k;
  return {
    n: { up: 'V in cm³', xn: 'x in cm' },
    goal: `Aus einem quadratischen Karton (${a} cm) schneidest du an den Ecken Quadrate mit Seite $x$ weg und faltest eine Schachtel: $V(x) = x(${a} - 2x)^2$. Wo ist das Volumen am grössten?`,
    f: P(4, -4 * a, a * a, 0),
    x: [0, a * 0.54],
    on: [0, a / 2],
    gx: k > 2 ? 2 : 1,
    step: 0.5,
    pts: [{ x: k, y: 16 * k ** 3, kind: 'HP' }],
    then: {
      q: 'Welche Gleichung liefert diese Stelle?',
      opts: pickN("$V'(x) = 0$", [
        ['$V(x) = 0$', 'That gives the edges of the domain: there the box has no volume.'],
        ["$V''(x) = 0$", 'The second derivative only tells you whether it is a maximum or a minimum.'],
      ]),
    },
    why: `$V'(x) = 0$ hat die Lösungen $x = ${num(k).replace(',', '{,}')}$ und $x = ${num(3 * k).replace(',', '{,}')}$. Bei $x = ${num(3 * k).replace(',', '{,}')}$ ist vom Karton nichts mehr übrig, also ist $x = ${num(k).replace(',', '{,}')}$ cm das Maximum.`,
  };
});
const range = () => {
  const s = R.pick([-1, 1]),
    u = R.int(-2, 2),
    v = R.int(-4, 4),
    c = shift([s, 0, v], u),
    I = (a) => `$${a}$`;
  return {
    m: 'tap',
    n: FN,
    goal: `$f(x) = ${T(P(...c))}$. Finde zuerst den Extrempunkt, dann den Wertebereich.`,
    f: P(...c),
    x: [u - 2.6, u + 2.6],
    start: Math.ceil((u - 2.6) * 2) / 2,
    step: 0.5,
    pts: [{ x: u, y: v, kind: s > 0 ? 'TP' : 'HP' }],
    then: {
      q: 'Welchen Wertebereich hat $f$?',
      opts: pickN(I(s > 0 ? `[${v};\\,+\\infty[` : `]-\\infty;\\,${v}]`), [
        [
          I(s > 0 ? `]-\\infty;\\,${v}]` : `[${v};\\,+\\infty[`),
          `The parabola opens ${s > 0 ? 'upwards' : 'downwards'}. On which side of the extreme point are the values?`,
        ],
        [I(s > 0 ? `]${v};\\,+\\infty[` : `]-\\infty;\\,${v}[`), 'The value at the extreme point is reached, so it belongs to the range.'],
        ['$\\mathbb{R}$', 'All x are allowed, but not every y is reached.'],
      ]),
    },
    why: `Der Extrempunkt liefert die Grenze ${num(v)}, von dort läuft die Parabel nach ${s > 0 ? 'oben gegen $+\\infty$' : 'unten gegen $-\\infty$'}.`,
  };
};
const rangeI = () => {
  const s = R.pick([-1, 1]),
    u = R.int(-1, 2),
    v = R.int(-3, 3),
    l = R.int(1, 2),
    r = l === 1 ? R.int(2, 3) : R.pick([1, 3]),
    a = u - l,
    b = u + r,
    c = shift([s, 0, v], u),
    far = v + s * Math.max(l, r) ** 2,
    nah = v + s * Math.min(l, r) ** 2,
    S = (p, q) => `$[${Math.min(p, q)};\\,${Math.max(p, q)}]$`;
  if (new Set([S(v, far), S(nah, far), S(a, b)]).size < 3) return rangeI();
  return {
    m: 'tap',
    n: FN,
    goal: `$f(x) = ${T(P(...c))}$ nur auf dem Intervall $[${a};\\,${b}]$. Finde den Extrempunkt mit waagrechter Tangente, dann den Wertebereich.`,
    f: P(...c),
    x: [a - 0.4, b + 0.5],
    on: [a, b],
    start: a,
    step: 0.5,
    pts: [{ x: u, y: v, kind: s > 0 ? 'TP' : 'HP' }],
    then: {
      q: 'Welchen Wertebereich hat $f$ auf diesem Intervall?',
      opts: pickN(S(v, far), [
        [S(nah, far), 'You only used the two ends. The extreme point in between goes further.'],
        [S(a, b), 'Those are the x-values, the domain. The range is about heights.'],
      ]),
    },
    why: `Vergleiche den Extrempunkt mit den Rändern: $f(${u}) = ${v}$, $f(${a}) = ${at(c, a)}$, $f(${b}) = ${at(c, b)}$. Der kleinste und der grösste Wert begrenzen $W$.`,
  };
};

/* ---- differential equations ---- */
const FIELDS = [
  ['x', -2],
  ['-x', -2],
  ['x/2', -2],
  ['y/2', -2],
  ['-y', -2],
  ['x+y', -2],
  ['y-x', -2],
  ['x-y', -2],
  ['x*y/2', -2],
  ['-x*y/2', -2],
  ['1-y', -1],
  ['(2-y)/2', 0],
];
const DGL = (e) =>
  `y' = ${exprTex(e)
    .replace(/ ?\\cdot ?/g, ' ')
    .replace(/\\frac\{-/g, '-\\frac{')}`;
const WHY_F = {
  x: 'Die Steigung hängt nur von $x$ ab: In jeder Spalte sind alle Strichlein parallel.',
  y: 'Die Steigung hängt nur von $y$ ab: In jeder Zeile sind alle Strichlein parallel.',
  b: 'Jeder Punkt bekommt durch Einsetzen seine Steigung. Eine Lösung berührt überall die Strichlein.',
};
const fieldG = (list) => () => {
  const [e, y0] = R.pick(list),
    F = rhs(e),
    all = [];
  for (let x = -2; x <= 2; x++)
    for (let y = y0; y <= y0 + 4; y++) if (Math.abs(F(x, y)) <= 4 && near(F(x, y) * 2, Math.round(F(x, y) * 2))) all.push([x, y]);
  const pts = [];
  for (const q of R.shuffle(all)) if (pts.length < 5 && pts.every((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) > 1.5)) pts.push(q);
  const D = pts.map((q) => F(...q) + 0);
  if (pts.length < 5 || new Set(D).size < 3 || D.filter((v) => !v).length > 2) return fieldG(list)();
  const start = R.pick(pts.filter((_, i) => D[i]));
  pts.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  return {
    m: 'field',
    e,
    y0,
    pts,
    D: pts.map((q) => F(...q) + 0),
    start,
    goal: `Zeichne das Richtungsfeld von $${DGL(e)}$. Drehe jedes Strichlein in die richtige Steigung.`,
    why: `${WHY_F[!/y/.test(e) ? 'x' : !/x/.test(e) ? 'y' : 'b']} Die grüne Kurve ist die Lösung durch $(${start[0]} \\mid ${start[1]})$.`,
  };
};
const field = fieldG(FIELDS),
  fieldGrow = fieldG([
    ['y/2', -2],
    ['-y/2', -2],
    ['(2-y)/2', 0],
    ['(1-y)', -1],
    ['(3-y)/2', 0],
    ['y', -2],
    ['-y', -2],
  ]);
const EULER = [
  ['x', 1],
  ['-x', 1],
  ['y', 1],
  ['y/2', 1],
  ['-y', 0.5],
  ['-y/2', 1],
  ['x+y', 1],
  ['x-y', 1],
  ['y-x', 1],
  ['x-y', 0.5],
  ['2*x', 0.5],
  ['4-y', 0.5],
  ['x+1', 0.5],
];
const euler = () => {
  const [e, H] = R.pick(EULER),
    F = rhs(e),
    start = [R.int(0, 1), R.pick([1, 2, 3, 4, -1])],
    n = 3,
    pts = [start],
    S = [];
  for (let k = 0; k < n; k++) {
    const [x, y] = pts[k],
      s = F(x, y);
    S.push(s);
    pts.push([x + H, y + H * s]);
  }
  if (!fits(S, 6) || S.filter((s) => !s).length > 1 || new Set(S).size < 2) return euler();
  const ys = pts.map((q) => q[1]),
    lo = Math.min(0, ...ys) - 1.5,
    hi = Math.max(0, ...ys) + 1.5;
  if (hi - lo > 14) return euler();
  return {
    m: 'euler',
    e,
    h: H,
    n,
    start,
    S,
    r: [lo, hi],
    goal: `$${DGL(e)}$ mit $y(${start[0]}) = ${start[1]}$. Gehe drei Euler-Schritte mit $h = ${num(H).replace(',', '{,}')}$.`,
    why: '$y_{k+1} = y_k + h \\cdot f(x_k, y_k)$: Die Steigung wird immer am linken Rand genommen. Die grüne Kurve ist die genaue Lösung, mit kleinerem $h$ kommst du ihr näher.',
  };
};

/** block id (without "rm-") → its generators */
export const bank = {
  'mathematik-16-2': [absT],
  'mathematik-17-1': [trig, whichTrig],
  'mathematik-26-1': [hole, jump, secF],
  'mathematik-26-2': [smoothT, jump, straight],
  'mathematik-29-1': [hole, jump],
  'mathematik-32-1': [absT, absParabola, straight, smoothT],
  'mathematik-32-2': [secF, parabola, secS],
  'mathematik-34-1': [parabola, quartic, cubic],
  'mathematik-34-3': [trig, expS, lnS, whichTrig, whichDD],
  'mathematik-36-1': [secF, parabola],
  'mathematik-36-2': [chain, cubic, quartic],
  'mathematik-40-1': [fence, wall, box],
  'mathematik-41-2': [tapCubic, tapQuartic, whichD, whichDD, cubic],
  'mathematik-42-1': [range, rangeI],
  'mathematik-44-1': [tangentT],
  'mathematik-45-1': [stepF, whichF, zigF],
  'mathematik-45-2': [linF, quadF],
  'mathematik-46-1': [trigF1, quadF, whichF],
  'mathematik-46-2': [trigF2],
  'mathematik-49-1': [stepF, zigF],
  'mathematik-49-2': [zigF, integral],
  'mathematik-51-1': [linF, quadF, trigF1],
  'mathematik-51-2': [integral, zigF],
  'physik-05-1': [walk, secS],
  'physik-05-2': [drive, vCurve, secV],
  'physik-05-4': [secS, secV, accelS],
  'physik-06-1': [motion, whichA, walk],
  'physik-06-2': [walk, drive, vToS, vToS2, aToV],
  'physik-07-1': [walk, vToS],
  'physik-07-2': [accelS, ball, fallV, motion, aToV],
  'physik-15-1': [work],
  'physik-16-1': [work],
  'physik-37-1': [charge, iToQ],
  'physik-37-2': [charge],
  'physik-50-1': [parabola],
  'sf-physik-am-01-1': [oscV, oscA, whichOsc],
  'sf-physik-am-08-4': [accelS, ball, vToS, vToS2, whichA],
  'sf-physik-am-09-1': [work],
  'sf-physik-am-10-3': [zigF, integral, work],
  'sf-physik-am-28-1': [fieldGrow, linF],
  'sf-physik-am-28-2': [secF, oscV, expS, chain, accelS],
  'sf-physik-am-31-1': [euler],
  'sf-physik-am-32-1': [fieldGrow],
  'sf-physik-am-33-1': [field, euler],
  'sf-physik-am-40-3': [expS],
  'sf-physik-am-45-2': [tangentT],
};
