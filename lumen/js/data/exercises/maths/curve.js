// The tasks of "curve" (js/games/maths/curve.js): generators per block, each call makes a task with fresh numbers.
import { num, R } from '../../../games/maths/kit.js';

/* ---------------- numbers in formulas ---------------- */
export const N = (v) => num(v).replace(',', '{,}').replace('−', '-');
const co = (a) => (a === 1 ? '' : a === -1 ? '-' : N(a)); // factor in front of x
const pm = (v) => (v > 0 ? `+${N(v)}` : v < 0 ? N(v) : '');
const br = (u, v = 'x') => (u ? `(${v}${pm(-u)})` : v);
const f0 = (a, body, v = 0) => (a ? co(a) + body + pm(v) : N(v));
const P = (x, y) => `(${N(x)}\\mid ${N(y)})`;
export const quarter = (v) => {
  const n = Math.round(Math.abs(v) * 4),
    g = n % 4 === 0 ? 4 : n % 2 === 0 ? 2 : 1;
  return [n / g, 4 / g];
};
export const piTex = (v) => {
  const [n, d] = quarter(v),
    z = `${n > 1 ? n : ''}\\pi`;
  return n ? (d > 1 ? `\\tfrac{${z}}{${d}}` : z) : '0';
};
const pmPi = (v) => (v ? `${v < 0 ? '-' : '+'}${piTex(v)}` : '');
export const near = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const half = (a, b, ...not) => {
  let v;
  do v = R.int(a * 2, b * 2) / 2;
  while (not.includes(v));
  return v;
};
export const { PI, sin, cos, exp, hypot } = Math;
const G = 9.81,
  RAD = PI / 180;

/* ---------------- the curve families ---------------- */
// s: sliders [name, min, max, step, start]   f: the function   tex: the formula   tip: what to look at   m: dots/asymptotes that move along
const S = (name, min, max, step, start, tip) => ({ name, min, max, step, start, tip });
const AT = 'Er streckt den Graphen in y-Richtung; ein Minus klappt ihn um.',
  UT = 'Er schiebt den Graphen nach links oder rechts.',
  VT = 'Er schiebt den Graphen nach oben oder unten.';
const shifted = { a: S('a', -2, 2, 0.5, 1, AT), u: S('u', -4, 4, 1, 0, UT), v: S('v', -4, 4, 1, 0, VT) };
const vertexOf = (p) => ({ dots: [[p.u, p.v]] });
export const FAM = {
  line: {
    s: {
      m: S('m', -3, 3, 0.5, 1, 'Geh 1 nach rechts: Um wie viel steigt oder fällt die Gerade?'),
      q: S('q', -4, 4, 1, 0, 'Schau, wo die Gerade die y-Achse schneidet.'),
    },
    f: (p) => (x) => p.m * x + p.q,
    tex: (p) => `y=${f0(p.m, 'x', p.q)}`,
    m: (p) => ({ dots: [[0, p.q]] }),
  },
  vertex: { s: shifted, f: (p) => (x) => p.a * (x - p.u) ** 2 + p.v, tex: (p) => `y=${f0(p.a, `${br(p.u)}^2`, p.v)}`, m: vertexOf },
  abs: { s: shifted, f: (p) => (x) => p.a * Math.abs(x - p.u) + p.v, tex: (p) => `y=${f0(p.a, `|x${pm(-p.u)}|`, p.v)}`, m: vertexOf },
  root: {
    s: { ...shifted, b: S('b', -1, 1, 2, 1, 'Er entscheidet, ob der Graph nach rechts oder nach links läuft.') },
    f: (p) => (x) => p.a * Math.sqrt(p.b * (x - p.u)) + p.v,
    tex: (p) => `y=${f0(p.a, `\\sqrt{${p.b < 0 ? (p.u ? `-(x${pm(-p.u)})` : '-x') : `x${pm(-p.u)}`}}`, p.v)}`,
    m: vertexOf,
  },
  hyper: {
    s: {
      a: S('a', -4, 4, 1, 1, 'Er sagt, wie weit die Äste von den Asymptoten weg sind und auf welcher Seite sie liegen.'),
      u: S('u', -3, 3, 1, 0, 'Schau, wo die senkrechte Asymptote steht.'),
      v: S('v', -3, 3, 1, 0, 'Schau, auf welcher Höhe die waagrechte Asymptote liegt.'),
    },
    f: (p) => (x) => (Math.abs(x - p.u) < 1e-9 ? NaN : p.a / (x - p.u) + p.v),
    tex: (p) => `y=${p.a ? `${p.a < 0 ? '-' : ''}\\dfrac{${Math.abs(p.a)}}{x${pm(-p.u)}}${pm(p.v)}` : N(p.v)}`,
    m: (p) => ({ va: p.u, ha: p.v }),
  },
  zeros: {
    s: {
      a: S('a', -2, 2, 0.5, 1, AT),
      x1: S('x_1', -4, 4, 1, -1, 'Schau, wo der Graph die x-Achse trifft.'),
      x2: S('x_2', -4, 4, 1, 1, 'Schau, wo der Graph die x-Achse trifft.'),
    },
    f: (p) => (x) => p.a * (x - p.x1) * (x - p.x2),
    tex: (p) =>
      `y=${
        p.a
          ? co(p.a) +
            (p.x1 === p.x2
              ? `${br(p.x1)}^2`
              : [p.x1, p.x2]
                  .sort((a, b) => Math.abs(a) - Math.abs(b))
                  .map((z) => br(z))
                  .join(''))
          : 0
      }`,
    m: (p) => ({
      dots: [
        [p.x1, 0],
        [p.x2, 0],
      ],
    }),
  },
  cubic: {
    s: {
      a: S('a', -1, 1, 0.5, 0.5, AT),
      x1: S('x_1', -3, 3, 1, -1, 'Schau, wo der Graph die x-Achse trifft.'),
      x2: S('x_2', -3, 3, 1, 0, 'Schau, wo der Graph die x-Achse trifft.'),
      x3: S('x_3', -3, 3, 1, 1, 'Schau, wo der Graph die x-Achse trifft.'),
    },
    f: (p) => (x) => p.a * (x - p.x1) * (x - p.x2) * (x - p.x3),
    tex: (p) => {
      const z = [p.x1, p.x2, p.x3].sort((a, b) => Math.abs(a) - Math.abs(b) || a - b),
        u = [...new Set(z)];
      return `y=${
        p.a
          ? co(p.a) +
            u
              .map((r) => {
                const n = z.filter((q) => q === r).length;
                return br(r) + (n > 1 ? `^${n}` : '');
              })
              .join('')
          : 0
      }`;
    },
    m: (p) => ({
      dots: [
        [p.x1, 0],
        [p.x2, 0],
        [p.x3, 0],
      ],
    }),
  },
  sine: {
    s: {
      a: S('a', -3, 3, 0.5, 1, 'Das ist die Amplitude: der Abstand von der Mittellinie bis zum höchsten Punkt.'),
      b: S('b', 0.5, 3, 0.5, 1, 'Miss die Periode. Sie ist $2\\pi$ geteilt durch $b$.'),
      c: S('c', -1, 1, 0.25, 0, 'Er schiebt die Welle waagrecht, um $-c/b$.'),
      d: S('d', -2, 2, 1, 0, 'Das ist die Höhe der Mittellinie zwischen dem höchsten und dem tiefsten Punkt.'),
    },
    pi: ['c'],
    f: (p) => (x) => p.a * sin(p.b * x + p.c * PI) + p.d,
    tex: (p) => `y=${f0(p.a, `\\sin(${co(p.b)}x${pmPi(p.c)})`, p.d)}`,
    m: (p) => ({ ha: p.d }),
  },
  cosine: { f: (p) => (x) => p.a * cos(p.b * x), tex: (p) => `${co(p.a)}\\cos(${co(p.b)}x)` },
  expo: {
    s: {
      a: S('a', -4, 4, 1, 1, 'Schau auf die y-Achse: Bei $x=0$ ist der Wert genau $a$.'),
      b: S('b', 0.5, 3, 0.5, 2, 'Geh 1 nach rechts: Mit welchem Faktor ändert sich der y-Wert?'),
    },
    f: (p) => (x) => p.a * p.b ** x,
    tex: (p) => `y=${p.a ? (p.a === 1 ? '' : p.a === -1 ? '-' : `${N(p.a)}\\cdot `) + `${N(p.b)}^{x}` : 0}`,
    m: (p) => ({ dots: [[0, p.a]] }),
  },
  log: {
    s: {
      b: S('b', 2, 5, 1, 2, 'Geh von der Asymptote aus $b$ nach rechts: Dort ist der Logarithmus genau 1.'),
      u: S('u', -3, 3, 1, 0, 'Schau, wo die senkrechte Asymptote steht.'),
      v: S('v', -3, 3, 1, 0, 'Geh von der Asymptote aus 1 nach rechts: Dort ist der Logarithmus 0, also liest du $v$ ab.'),
    },
    f: (p) => (x) => (x - p.u > 1e-9 ? Math.log(x - p.u) / Math.log(p.b) + p.v : NaN),
    tex: (p) => `y=\\log_{${p.b}}(x${pm(-p.u)})${pm(p.v)}`,
    m: (p) => ({ va: p.u, dots: [[p.u + 1, p.v]] }),
  },
  circle: {
    s: {
      u: S('x_M', -4, 4, 1, 0, 'Das ist die x-Koordinate des Mittelpunkts.'),
      v: S('y_M', -4, 4, 1, 0, 'Das ist die y-Koordinate des Mittelpunkts.'),
      r: S('r', 1, 6, 1, 2, 'Miss vom Mittelpunkt bis zum Rand.'),
    },
    tex: (p) => `${p.u ? `${br(p.u)}^2` : 'x^2'}+${p.v ? `${br(p.v, 'y')}^2` : 'y^2'}=${p.r ** 2}`,
    m: vertexOf,
  },
  poly: {
    s: {
      a: S('a', -2, 2, 0.5, 1, 'Leite $ax^2$ ab und vergleiche mit dem x-Teil.'),
      b: S('b', -4, 4, 1, 0, 'Leite $bx$ ab und vergleiche mit der Zahl ohne x.'),
      c: S('C', -4, 4, 1, 0, 'Setze den Punkt ein.'),
    },
    f: (p) => (x) => (p.k || 0) * x ** 3 + p.a * x * x + p.b * x + p.c,
    tex: (p) => {
      const s =
        [
          [p.k, 'x^3'],
          [p.a, 'x^2'],
          [p.b, 'x'],
        ]
          .filter(([c]) => c)
          .map(([c, x]) => (c > 0 ? '+' : '') + co(c) + x)
          .join('') + pm(p.c);
      return s.replace(/^\+/, '') || '0';
    },
  },
  power: {
    s: {
      a: S('a', 0.5, 6, 0.5, 1, 'Setze $x=1$ ein: Dort ist $x^r=1$, der Wert ist also genau $a$.'),
      r: S('r', -1, 3, 1, 1, 'Verdopple $x$: Mit $2^r$ ändert sich der y-Wert.'),
    },
    f: (p) => (x) => (x > 1e-9 ? p.a * x ** p.r : NaN),
    tex: (p) => `y=${p.r === 0 ? N(p.a) : p.r === -1 ? `\\dfrac{${N(p.a)}}{x}` : `${co(p.a)}x${p.r > 1 ? `^${p.r}` : ''}`}`,
  },
  growth: {
    s: {
      C: S('C', -4, 4, 1, 1, 'Setze $x=0$ ein: Der Wert ist genau $C$.'),
      k: S('k', -1.5, 1.5, 0.5, 0.5, "Vergleiche mit $y'=k\\cdot y$."),
    },
    f: (p) => (x) => p.C * exp(p.k * x),
    tex: (p) => `y=${p.C ? (p.k ? (p.C === 1 ? '' : p.C === -1 ? '-' : `${N(p.C)}\\cdot `) + `e^{${co(p.k)}x}` : N(p.C)) : 0}`,
    m: (p) => ({ dots: [[0, p.C]] }),
  },
  // physics: names, units and formula templates ({v} = number with unit) come with the task
  lin: { f: (p) => (t) => p.q + p.m * (p.per || 1) * t },
  accel: {
    s: {
      a: S('a', 0, 5, 1, 0, 'Die Krümmung verrät die Beschleunigung: Je grösser $a$, desto stärker biegt sich die Kurve.'),
      v0: S('v_0', 0, 8, 2, 0, 'Das ist die Steigung ganz am Anfang.'),
      s0: S('s_0', 0, 20, 5, 0, 'Schau, wo die Kurve bei $t=0$ beginnt.'),
    },
    f: (p) => (t) => 0.5 * p.a * t * t + p.v0 * t + p.s0,
  },
  square: { f: (p) => (x) => 0.5 * p.k * x * x },
  half: {
    s: {
      N: S('N_0', 10, 100, 10, 50, 'Lies den Wert bei $t=0$ ab.'),
      T: S('T', 1, 8, 1, 2, 'Such die Zeit, nach der noch genau die Hälfte da ist.'),
    },
    f: (p) => (t) => p.N * 0.5 ** (t / p.T),
  },
  double: {
    s: {
      N: S('N_0', 10, 100, 10, 50, 'Lies den Wert bei $t=0$ ab.'),
      T: S('T_2', 1, 8, 1, 3, 'Such die Zeit, nach der es doppelt so viele sind.'),
    },
    f: (p) => (t) => p.N * 2 ** (t / p.T),
  },
  charge: {
    s: {
      U: S('U_0', 2, 12, 1, 6, 'Auf diesen Wert läuft die Kurve am Ende zu.'),
      T: S('\\tau', 0.5, 4, 0.5, 1, 'Nach der Zeit $\\tau$ sind 63 % des Endwerts erreicht.'),
    },
    f: (p) => (t) => p.U * (1 - exp(-t / p.T)),
    m: (p) => ({ ha: p.U }),
  },
  discharge: {
    s: {
      U: S('U_0', 2, 12, 1, 6, 'Lies den Wert bei $t=0$ ab.'),
      T: S('\\tau', 0.5, 4, 0.5, 1, 'Nach der Zeit $\\tau$ sind noch 37 % des Anfangswerts übrig.'),
    },
    f: (p) => (t) => p.U * exp(-t / p.T),
  },
  osc: {
    s: {
      A: S('\\hat s', 1, 5, 1, 2, 'Lies die Amplitude ab: die grösste Auslenkung von der Nulllinie.'),
      T: S('T', 2, 8, 1, 8, 'Miss die Zeit von einem höchsten Punkt bis zum nächsten.'),
      h: S('\\varphi', -1, 1, 0.25, 0, 'Er verschiebt die Kurve nach rechts. Schau, wo sie bei $t=0$ beginnt.'),
    },
    pi: ['h'],
    f: (p) => (t) => p.A * sin((2 * PI * t) / p.T - p.h * PI),
  },
  damp: {
    s: {
      A: S('x_0', 1, 5, 1, 2, 'Lies den Wert bei $t=0$ ab.'),
      d: S('\\delta', 0, 1, 0.1, 0, 'Vergleiche zwei Maxima hintereinander: Je grösser $\\delta$, desto schneller schrumpfen sie.'),
      w: S('\\omega_d', 1, 6, 1, 1, 'Zähl die Schwingungen: Je grösser $\\omega_d$, desto dichter liegen sie.'),
    },
    f: (p) => (t) => p.A * exp(-p.d * t) * cos(p.w * t),
  },
  sum: {
    s: {
      A: S('A_2', 0, 4, 1, 1, 'Das ist die Amplitude der roten Welle. Vergleiche, wie hoch die Summe werden soll.'),
      d: S('\\Delta s', 0, 3.5, 0.5, 0, 'Dieser Gangunterschied schiebt die rote Welle nach rechts.'),
    },
    f: (p) => (x) => p.A1 * sin((2 * PI * x) / p.L) + p.A * sin((2 * PI * (x - p.d)) / p.L),
  },
  ohm: { s: { R: S('R', 5, 60, 5, 5, 'Rechne $R=\\dfrac{U}{I}$.') }, f: (p) => (x) => x / p.R },
  series: { s: { R2: S('R_2', 5, 60, 5, 5, 'Rechne zuerst den ganzen Widerstand.') }, f: (p) => (x) => x / (p.R1 + p.R2) },
  spring: {
    s: { D: S('D', 10, 150, 10, 30, 'Rechne $D=\\dfrac{F}{\\Delta x}$, mit der Dehnung in Meter.') },
    f: (p) => (x) => (p.D * x) / 100,
  },
  interest: {
    s: {
      q: S('K_0', 100, 600, 100, 100, 'Das ist das Kapital ganz am Anfang.'),
      m: S('p', 1, 10, 1, 2, 'Das sind die Prozente pro Jahr, immer vom Startkapital.'),
    },
    f: (p) => (n) => p.q * (1 + (p.m * n) / 100),
  },
  shot: {
    s: {
      w: S('\\beta', 15, 75, 5, 45, 'Der Winkel bestimmt, ob der Wurf flach oder hoch wird.'),
      v: S('v_0', 10, 25, 1, 12, 'Mehr Tempo heisst weiter und höher.'),
    },
    f: (p) => (x) => x * Math.tan(p.w * RAD) - (G * x * x) / (2 * (p.v * cos(p.w * RAD)) ** 2),
  },
  fall: {
    s: {
      v: S('v_0', 1, 12, 1, 5, 'Waagrecht bleibt das Tempo gleich: $x=v_0\\cdot t$.'),
      h: S('h', 5, 45, 5, 10, 'Senkrecht ist es ein freier Fall: $h=\\frac{1}{2}gt^2$.'),
    },
    f: (p) => (x) => p.h - (5 * x * x) / p.v ** 2,
  },
};
const DEF = { x: [-5, 5], y: [-5, 5] };
export const slidersOf = (t) =>
  Object.entries({ ...FAM[t.fam].s, ...t.own })
    .filter(([k]) => k in t.target)
    .map(([k, s]) => ({ k, ...s, name: t.names?.[k] || s.name, pi: FAM[t.fam].pi?.includes(k) }));
export const all = (t, p) => ({ ...t.fix, ...p });
export const fOf = (fam, p) => FAM[fam].f(p);

/* ---------------- same curve? ---------------- */
const samples = (t) => {
  const [a, b] = t.x;
  return Array.from({ length: 41 }, (_, i) => a + ((b - a) * (i + 0.37)) / 41);
};
export function sameCurve(t, p, q) {
  if (t.fam === 'circle') return p.u === q.u && p.v === q.v && p.r === q.r;
  const f = fOf(t.fam, all(t, p)),
    g = fOf(t.fam, all(t, q));
  return samples(t).every((x) => {
    const a = f(x),
      b = g(x);
    return Number.isFinite(a) !== Number.isFinite(b) ? false : !Number.isFinite(a) || near(a, b);
  });
}

/* ---------------- facts: what a described curve has to fulfil ---------------- */
// ok(f, p, fact, t) measures the curve itself; say(fact, t) is the German sentence, unless the fact brings its own.
const slopeAt = (f, x) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
const span = (f, a, b, n) => {
  let lo = Infinity,
    hi = -Infinity;
  for (let i = 0; i <= n; i++) {
    const y = f(a + ((b - a) * i) / n);
    if (y < lo) lo = y;
    if (y > hi) hi = y;
  }
  return [lo, hi];
};
const landing = (f) => {
  let a = 0.5,
    b = 80;
  if (f(a) < 0) return 0;
  while (b - a > 1e-6) {
    const m = (a + b) / 2;
    if (f(m) > 0) a = m;
    else b = m;
  }
  return a;
};
const near3 = (f, x, y) => near(f(x), y) && [0.01, -0.01].map((e) => f(x + e) - y);
const image = (k) => {
  const f = fOf(k.of, k.p);
  return (x) => k.by * f(k.s * (x - k.dx)) + k.dy;
};
const PTS = [-7.3, -5.1, -3.7, -2.2, -1.3, -0.4, 0.3, 1.6, 2.7, 3.3, 4.9, 7.7];
export const FACT = {
  pt: {
    ok: (f, p, k) => near(f(k.x), k.y),
    say: (k) => `Der Graph geht durch $${P(k.x, k.y)}$.`,
    got: (f, k, t) =>
      Number.isFinite(f(k.x))
        ? `Bei $${t.xs || 'x'}=${N(k.x)}$ hat deine Kurve den Wert $${N(+f(k.x).toFixed(2))}$, verlangt ist $${N(k.y)}$.`
        : `Bei $${t.xs || 'x'}=${N(k.x)}$ ist deine Funktion gar nicht definiert.`,
  },
  top: {
    ok: (f, p, k) => {
      const d = near3(f, k.x, k.y);
      return d && d.every((e) => k.up * e < 0);
    },
    say: (k) =>
      `Der ${k.word || 'Scheitel'} liegt bei $${P(k.x, k.y)}$${k.word ? '' : `, der Graph ist nach ${k.up > 0 ? 'unten' : 'oben'} geöffnet`}.`,
    got: (f, k, t, p) =>
      p.u !== k.x || p.v !== k.y
        ? `Dein Scheitel liegt bei $${P(p.u, p.v)}$, verlangt ist $${P(k.x, k.y)}$.`
        : 'Der Scheitel stimmt. Aber die Parabel geht auf die falsche Seite auf: Schau auf das Vorzeichen von $a$.',
  },
  end: {
    ok: (f, p, k) => {
      if (!near(f(k.x), k.y)) return false;
      const d = [1e-3, -1e-3].map((e) => f(k.x + e));
      return Number.isFinite(d[k.dir > 0 ? 0 : 1]) && !Number.isFinite(d[k.dir > 0 ? 1 : 0]);
    },
    say: (k) => `Der Graph beginnt im Punkt $${P(k.x, k.y)}$ und läuft nach ${k.dir > 0 ? 'rechts' : 'links'}.`,
    got: (f, k, t, p) =>
      p.u !== k.x || p.v !== k.y
        ? `Dein Graph beginnt bei $${P(p.u, p.v)}$, verlangt ist $${P(k.x, k.y)}$.`
        : 'Der Anfangspunkt stimmt, aber der Graph läuft auf die falsche Seite. Dafür ist $b$ da.',
  },
  touch: {
    ok: (f, p, k) => near(f(k.x), 0) && f(k.x + 0.01) * f(k.x - 0.01) > 0,
    say: (k) => `Bei $x=${N(k.x)}$ berührt der Graph die x-Achse, ohne sie zu schneiden.`,
    got: (f, k) => `Berühren heisst doppelte Nullstelle: Die Klammer mit $${N(k.x)}$ muss genau zweimal vorkommen.`,
  },
  cross: {
    ok: (f, p, k) => near(f(k.x), 0) && f(k.x + 0.01) * f(k.x - 0.01) < 0,
    say: (k) => `Bei $x=${N(k.x)}$ schneidet der Graph die x-Achse.`,
    got: (f, k) =>
      near(f(k.x), 0)
        ? `Bei $x=${N(k.x)}$ berührt dein Graph die x-Achse nur. Die Nullstelle darf nur einmal vorkommen.`
        : `Bei $x=${N(k.x)}$ fehlt noch eine Nullstelle: Dort muss eine Klammer null werden.`,
  },
  slope: {
    ok: (f, p, k) => near(slopeAt(f, k.x || 0), k.m, 1e-4),
    say: (k) => `Die Steigung ist $${N(k.m)}$.`,
    got: (f) =>
      `Die Steigung ist $\\dfrac{u_y}{u_x}$, also senkrechte durch waagrechte Komponente. Deine Gerade hat $${N(+slopeAt(f, 0).toFixed(2))}$.`,
  },
  par: {
    ok: (f, p, k) => near(slopeAt(f, 0.3), slopeAt(fOf(k.of, k.p), 0.3), 1e-4),
    say: () => 'Sie ist parallel zur blauen Geraden.',
    got: (f, k) => `Parallele Geraden haben die gleiche Steigung. Die blaue hat $${N(k.p.m)}$, deine $${N(+slopeAt(f, 0).toFixed(2))}$.`,
  },
  va: {
    ok: (f, p, k) => {
      const v = [1e-7, -1e-7].map((e) => Math.abs(f(k.x + e)));
      return v.some((y) => y > 8) && v.every((y) => !(y <= 8));
    },
    say: (k) => `Die senkrechte Asymptote ist $x=${N(k.x)}$.`,
    got: (f, k, t, p) =>
      p.a === 0
        ? 'Mit $a=0$ bleibt nur eine waagrechte Gerade, ganz ohne Asymptote.'
        : `Deine senkrechte Asymptote steht bei $x=${N(p.u)}$, verlangt ist $x=${N(k.x)}$. Dort ist $x-u$ genau null.`,
  },
  ha: {
    ok: (f, p, k) => Math.abs(f(1e8) - k.y) < 1e-4 && !near(f(1), f(2)),
    say: (k) => `Für $x\\to\\infty$ nähert sich der Graph der Geraden $y=${N(k.y)}$.`,
    got: (f, k) => `Für grosse $x$ verschwindet der Bruch, übrig bleibt $v$. Das muss $${N(k.y)}$ sein.`,
  },
  factor: {
    ok: (f, p, k) => near(f(k.x + k.dx), k.q * f(k.x)) && f(k.x) !== 0,
    say: (k) => `Gehst du $${N(k.dx)}$ nach rechts, wird der y-Wert mit $${N(k.q)}$ multipliziert.`,
  },
  period: {
    ok: (f, p, k) => PTS.every((x) => near(f(x), f(x + k.T))) && [2, 3, 4, 5].every((n) => PTS.some((x) => !near(f(x), f(x + k.T / n)))),
  },
  amp: {
    ok: (f, p, k) => {
      const [lo, hi] = span(f, 0, k.to, k.n);
      return near((hi - lo) / 2, k.A, 1e-3);
    },
    say: (k) => `Die Amplitude ist $${N(k.A)}$.`,
  },
  mid: {
    ok: (f, p, k) => {
      const [lo, hi] = span(f, 0, k.to, k.n);
      return near((hi + lo) / 2, k.y, 1e-3);
    },
    say: (k) => `Die Mittellinie liegt bei $y=${N(k.y)}$.`,
  },
  same: {
    ok: (f, p, k) => {
      const g = image(k);
      return PTS.every((x) => {
        const a = f(x),
          b = g(x);
        return Number.isFinite(a) === Number.isFinite(b) && (!Number.isFinite(a) || near(a, b));
      });
    },
    got: (f, k, t, p) => {
      const u = k.s * k.p.u + k.dx,
        v = k.by * k.p.v + k.dy,
        w = t.fam === 'root' ? 'Anfangspunkt' : 'Scheitel';
      return p.u === u && p.v === v
        ? `Der ${w} ist richtig. Jetzt stimmt nur noch ${t.fam === 'root' ? 'die Richtung oder ' : ''}die Streckung $a$ nicht.`
        : `Verfolge den ${w} $${P(k.p.u, k.p.v)}$ von $f$: Wohin wandert er? Deiner liegt bei $${P(p.u, p.v)}$.`;
    },
  },
  tangent: {
    ok: (f, p, k) => {
      const g = fOf(k.of, k.p);
      return near(f(k.x), g(k.x)) && near(slopeAt(f, k.x), slopeAt(g, k.x), 1e-4);
    },
    got: (f, k) => {
      const g = fOf(k.of, k.p),
        y = g(k.x);
      return near(f(k.x), y)
        ? `Die Gerade geht durch den Berührpunkt $${P(k.x, y)}$, aber ihre Steigung stimmt noch nicht. Rechne $f'(${N(k.x)})$ aus.`
        : near(slopeAt(f, k.x), slopeAt(g, k.x), 1e-4)
          ? `Die Steigung stimmt. Jetzt muss die Gerade noch durch $${P(k.x, y)}$ gehen.`
          : `Zuerst die Steigung: Rechne $f'(${N(k.x)})$ aus.`;
    },
  },
  derives: {
    ok: (f, p, k) => PTS.every((x) => near(slopeAt(f, x), k.m * x + k.q, 1e-4)),
    say: (k) => `$F'(x)=${f0(k.m, 'x', k.q)}$`,
    got: () => 'Leite deine Funktion im Kopf ab: Es muss genau die verlangte Funktion herauskommen.',
  },
  ode: {
    ok: (f, p, k) => PTS.every((x) => near(slopeAt(f, x / 4), k.rate * f(x / 4), 1e-4)),
    got: () => "Leite deine Funktion ab: $y'$ muss an jeder Stelle das verlangte Vielfache von $y$ sein.",
  },
  area: {
    ok: (f, p, k) => {
      let s = 0;
      for (let i = 0; i < 40; i++) s += (f((k.T * (i + 0.5)) / 40) * k.T) / 40;
      return near(s, k.S);
    },
    got: (f, k) => {
      let s = 0;
      for (let i = 0; i < 40; i++) s += (f((k.T * (i + 0.5)) / 40) * k.T) / 40;
      return `Unter deiner Geraden liegen bis $t=${N(k.T)}\\,\\mathrm{s}$ ${s < k.S ? 'erst' : 'schon'} $${N(+s.toFixed(1))}\\,\\mathrm{m}$, verlangt sind $${N(k.S)}\\,\\mathrm{m}$.`;
    },
  },
  rc: {
    ok: (f, p, k) => {
      const e = Math.max(f(0), f(1e4)),
        y = f((k.R * k.C) / 1000);
      return near(f(0) > 0 ? y / e : 1 - y / e, exp(-1));
    },
    say: (k) => `$R=${N(k.R)}\\,\\mathrm{k\\Omega}$ und $C=${N(k.C)}\\,\\mathrm{\\mu F}$`,
    got: () => 'Die Zeitkonstante stimmt noch nicht: $\\tau=R\\cdot C$. Rechne zuerst in $\\Omega$ und $\\mathrm{F}$ um.',
  },
  turns: {
    ok: (f, p, k) => {
      const g = (t) => (f(t) * exp((p.d || 0) * t)) / f(0);
      return [0.3, 1.1, 2.9].every((t) => near(g(t), cos(k.w * t), 1e-4));
    },
  },
  second: { ok: (f, p, k) => p.A === k.A, say: () => '' },
  damped: {
    ok: (f, p, k) => {
      const T = (2 * PI) / k.w;
      return near(f(1 + T) / f(1), exp((-k.d / (2 * k.m)) * T));
    },
    say: (k) => `$m=${N(k.m)}\\,\\mathrm{kg}$ und Dämpfungskonstante $d=${N(k.d)}\\,\\mathrm{kg/s}$`,
    got: () => 'Die Kurve klingt noch nicht richtig ab: $\\delta=\\dfrac{d}{2m}$.',
  },
  hit: {
    ok: (f, p, k) => Math.abs(landing(f) - k.x) <= k.tol,
    got: (f, k) => `Dein Wurf landet bei etwa $${N(+landing(f).toFixed(1))}\\,\\mathrm{m}$, das Ziel liegt bei $${N(k.x)}\\,\\mathrm{m}$.`,
  },
  over: { ok: (f, p, k) => f(k.x) > k.h + 0.05, got: () => 'Der Ball prallt gegen die Mauer. Wirf steiler.' },
  steep: {
    ok: (f, p, k) => (slopeAt(f, 0) - 1) * k.dir > 0.01,
    got: (f, k) =>
      k.dir > 0
        ? 'Der Ball kommt an, aber auf dem flachen Weg. Es gibt noch einen steileren.'
        : 'Der Ball kommt an, aber auf dem steilen Weg. Es gibt noch einen flacheren.',
  },
  least: {
    ok: (f, p, k) => {
      const s = squares(k.pts, f);
      return [
        [0.01, 0],
        [-0.01, 0],
        [0, 0.01],
        [0, -0.01],
      ].every(([a, b]) => squares(k.pts, (x) => f(x) + a + b * x) >= s);
    },
    got: (f, k) => {
      const [mx, my] = mean(k.pts);
      return near(f(mx), my)
        ? 'Die Gerade geht schon durch den Schwerpunkt der Punkte. Dreh sie noch etwas: Die Summe der Quadrate wird kleiner.'
        : `Die Summe der Quadrate geht noch kleiner. Die beste Gerade geht immer durch den Schwerpunkt $(\\bar x\\mid\\bar y)=${P(mx, my)}$.`;
    },
  },
  // circles read the numbers of p
  centre: {
    ok: (f, p, k) => p.u === k.x && p.v === k.y,
    say: (k) => `Mittelpunkt $M${P(k.x, k.y)}$`,
    got: (f, k, t, p) => `Dein Mittelpunkt liegt bei $${P(p.u, p.v)}$, das stimmt noch nicht ganz. Vergleiche beide Koordinaten.`,
  },
  on: {
    ok: (f, p, k) => near(hypot(k.x - p.u, k.y - p.v), p.r),
    say: (k) => `Der Kreis geht durch $${P(k.x, k.y)}$.`,
    got: (f, k, t, p) =>
      `Von deinem Mittelpunkt bis $${P(k.x, k.y)}$ sind es ${num(hypot(k.x - p.u, k.y - p.v), 2)}, dein Radius ist ${num(p.r)}.`,
  },
  level: {
    ok: (f, p, k) => Math.abs(k.y == null ? p.u - k.x : p.v - k.y) === p.r,
    say: (k) => `Die Gerade $${k.y == null ? `x=${N(k.x)}` : `y=${N(k.y)}`}$ (blau) ist eine Tangente.`,
  },
  outer: {
    ok: (f, p, k) => near(hypot(p.u - k.p.u, p.v - k.p.v), p.r + k.p.r),
    say: () => 'Er berührt den blauen Kreis von aussen.',
    got: (f, k, t, p) =>
      `Die Mittelpunkte sind ${num(hypot(p.u - k.p.u, p.v - k.p.v), 2)} auseinander. Bei einer Berührung von aussen ist dieser Abstand gleich $r_1+r_2=${p.r + k.p.r}$.`,
  },
  general: {
    ok: (f, p, k) =>
      [0.4, 1.7, 3.9].every((w) => {
        const x = p.u + p.r * cos(w),
          y = p.v + p.r * sin(w);
        return near(x * x + y * y + k.a * x + k.b * y + k.c, 0);
      }),
    say: (k) => `$x^2+y^2${k.a ? `${k.a > 0 ? '+' : ''}${co(k.a)}x` : ''}${k.b ? `${k.b > 0 ? '+' : ''}${co(k.b)}y` : ''}${pm(k.c)}=0$`,
    got: () => 'Ergänze quadratisch: Die halbe Zahl vor $x$ mit umgekehrtem Vorzeichen ist $x_M$, bei $y$ geht es gleich.',
  },
};
export const squares = (pts, f) => pts.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0);
const mean = (pts) => [0, 1].map((i) => pts.reduce((s, q) => s + q[i], 0) / pts.length);
export const factOk = (t, p, k) => FACT[k.k].ok(t.fam === 'circle' ? null : fOf(t.fam, all(t, p)), all(t, p), k, t);
export const right = (t, p) => (t.facts ? t.facts.every((k) => factOk(t, p, k)) : sameCurve(t, p, t.target));

/** All slider positions that are right. */
export function solutions(t) {
  const ss = slidersOf(t),
    out = [];
  const walk = (i, p) => {
    if (i === ss.length) {
      if (right(t, p)) out.push(p);
      return;
    }
    const { k, min, max, step } = ss[i],
      n = Math.round((max - min) / step);
    for (let j = 0; j <= n; j++) walk(i + 1, { ...p, [k]: +(min + j * step).toFixed(6) });
  };
  walk(0, {});
  return out;
}
export const startOf = (t) => Object.fromEntries(slidersOf(t).map((s) => [s.k, s.start]));
export const off = (p, q) => Object.keys(p).filter((k) => p[k] !== q[k]);
export const nearest = (sols, p) =>
  sols
    .map((q) => [off(p, q).length, Object.keys(p).reduce((s, k) => s + Math.abs(p[k] - q[k]), 0), q])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][2];

/** What the eye can't tell: a target that is hardly in the picture, or (dashed mode) a neighbouring value that looks the same (1.5 % of the height). */
export function unclear(t) {
  if (t.fam === 'circle') return [];
  const f = fOf(t.fam, all(t, t.target)),
    H = t.y[1] - t.y[0],
    xs = samples(t),
    inY = (y) => y >= t.y[0] && y <= t.y[1],
    bad = [];
  if (xs.filter((x) => inY(f(x))).length < 9) bad.push('the curve is hardly visible');
  if ((t.facts || []).some((k) => k.k === 'pt' && k.x <= t.x[1] && !(inY(k.y) && k.x >= t.x[0])))
    bad.push('a given point lies outside the picture');
  if (!t.facts)
    for (const s of slidersOf(t))
      for (const d of [s.step, -s.step]) {
        const v = +(t.target[s.k] + d).toFixed(6);
        if (v < s.min || v > s.max) continue;
        const q = { ...t.target, [s.k]: v },
          g = fOf(t.fam, all(t, q));
        if (!sameCurve(t, q, t.target) && !xs.some((x) => inY(f(x)) && !(Math.abs(f(x) - g(x)) < 0.015 * H)))
          bad.push(`${s.k}=${v} looks the same as ${t.target[s.k]}`);
      }
  return bad;
}

/* ---------------- building tasks ---------------- */
/** Turns a maker into a generator: throws away tasks that start solved, can be solved with one slider (if there are more), or are ambiguous. */
const gen = (name, make) =>
  ({
    [name]: () => {
      for (let i = 0; i < 300; i++) {
        const made = make();
        if (!made) continue;
        const t = { ...DEF, ...made };
        if (unclear(t).length) continue;
        const sols = solutions(t),
          start = startOf(t),
          n = Object.keys(start).length;
        if (!sols.length || off(start, nearest(sols, start)).length < Math.min(2, n)) continue;
        if (!t.many && !sols.every((p) => sameCurve(t, p, t.target))) continue;
        return t;
      }
      throw new Error('no usable task found');
    },
  })[name];
const DRAWN = 'Bring deine gelbe Kurve genau auf die gestrichelte.';
const ask = (q, good, bad, why) => {
  const opts = R.shuffle([good, ...bad]);
  return { q, opts, right: opts.indexOf(good), why };
};
const askSign = () =>
  ask(
    'Was macht ein Minus vor $a$ mit dem Graphen?',
    'Er wird an der x-Achse gespiegelt.',
    ['Er wird an der y-Achse gespiegelt.', 'Er rutscht nach unten.'],
    'Alle y-Werte wechseln das Vorzeichen. Also klappt der Graph an der x-Achse um.',
  );

/* ---------------- lines ---------------- */
const LW =
  'Die Steigung $m$ sagt, wie weit es pro Schritt nach rechts hinauf oder hinunter geht. Die Zahl ohne x zeigt den Schnittpunkt mit der y-Achse.';
const lineT = () => ({ m: half(-3, 3, 0, 1), q: R.int(-4, 4, 0) });
const lineCurve = (q) =>
  gen('lineCurve', () => ({
    fam: 'line',
    names: { q },
    goal: `${DRAWN} Lies zuerst Achsenabschnitt und Steigung ab.`,
    target: lineT(),
    why: LW,
  }));
const lineTwo = (q) =>
  gen('lineTwo', () => {
    const p = lineT(),
      xs = R.pick([
        [-2, 2],
        [-1, 3],
        [1, 3],
        [2, 4],
        [-4, -2],
      ]);
    return {
      fam: 'line',
      names: { q },
      goal: 'Welche Gerade geht durch diese zwei Punkte?',
      target: p,
      facts: xs.map((x) => ({ k: 'pt', x, y: p.m * x + p.q })),
      table: true,
      why: `Steigung: $m=\\dfrac{\\Delta y}{\\Delta x}=${N(p.m)}$. Danach einen Punkt einsetzen: $${q}=${N(p.q)}$.`,
    };
  });
const linePar = (q) =>
  gen('linePar', () => {
    const p = lineT(),
      x = R.int(-3, 3, 0),
      g = { m: p.m, q: R.int(-4, 4, p.q) };
    return {
      fam: 'line',
      names: { q },
      goal: `Gesucht ist eine Gerade. Blau siehst du $y=${f0(g.m, 'x', g.q)}$.`,
      target: p,
      extra: [{ fam: 'line', p: g }],
      facts: [
        { k: 'par', of: 'line', p: g },
        { k: 'pt', x, y: p.m * x + p.q, say: `Sie geht durch $${P(x, p.m * x + p.q)}$.` },
      ],
      why: `Parallel heisst gleiche Steigung, also $m=${N(p.m)}$. Der Punkt liefert dann $${q}=${N(p.q)}$.`,
    };
  });
const lineCut = (q) =>
  gen('lineCut', () => {
    const g = lineT(),
      p = lineT(),
      x = R.int(-3, 3, 0);
    if (g.m === p.m || g.m * x + g.q !== p.m * x + p.q) return null;
    return {
      fam: 'line',
      names: { q },
      goal: `Gesucht ist eine Gerade. Blau siehst du $y=${f0(g.m, 'x', g.q)}$.`,
      target: p,
      extra: [{ fam: 'line', p: g }],
      facts: [
        { k: 'pt', x: 0, y: p.q, say: `Sie schneidet die y-Achse bei $${N(p.q)}$.` },
        { k: 'pt', x, y: p.m * x + p.q, say: `Sie schneidet die blaue Gerade an der Stelle $x=${N(x)}$.` },
      ],
      why: `Der Schnittpunkt liegt auf beiden Geraden: $S${P(x, p.m * x + p.q)}$. Setzt du ihn in $y=mx${pm(p.q)}$ ein, folgt $m=${N(p.m)}$.`,
    };
  });
const lineVec = (q) =>
  gen('lineVec', () => {
    const ux = R.pick([1, 2, 2, -2, 4]),
      p = lineT(),
      x = R.int(-3, 3, 0),
      y = p.m * x + p.q,
      uy = p.m * ux;
    if (y % 1 || uy % 1 || Math.abs(y) > 9) return null;
    const g = `\\vec x=\\begin{pmatrix}${N(x)}\\\\${N(y)}\\end{pmatrix}+\\lambda\\begin{pmatrix}${N(ux)}\\\\${N(uy)}\\end{pmatrix}`;
    return {
      fam: 'line',
      names: { q },
      goal: 'Stell die Gerade aus der Parameterform ein.',
      target: p,
      facts: [
        { k: 'slope', m: uy / ux, say: `$${g}$` },
        { k: 'pt', x, y, say: 'Der Stützpunkt liegt auch auf deiner Geraden.' },
      ],
      why: `Steigung aus dem Richtungsvektor: $m=\\dfrac{u_y}{u_x}=${N(p.m)}$. Der Stützpunkt $${P(x, y)}$ liefert $${q}=${N(p.q)}$.`,
    };
  });
const vecPoints = [lineCurve('q'), lineVec('q'), lineTwo('q')];

/* ---------------- parabolas, |x|, √x ---------------- */
const VW = (p) =>
  `Der Scheitel ist $${P(p.u, p.v)}$. In der Klammer steht $x$ minus seine x-Koordinate, darum wechselt dort das Vorzeichen.`;
const shiftT = () => ({ a: half(-2, 2, 0, 1), u: R.int(-3, 3, 0), v: R.int(-3, 3, 0) });
const vertexCurve = gen('vertexCurve', () => {
  const p = shiftT();
  return {
    fam: 'vertex',
    goal: `${DRAWN} Lies zuerst den Scheitel ab.`,
    target: p,
    why: VW(p),
    ask: R.int(0, 1)
      ? askSign()
      : ask(
          'Wohin rutscht der Graph von $y=(x+3)^2$ gegenüber $y=x^2$?',
          '3 nach links',
          ['3 nach rechts', '3 nach oben'],
          'Bei $x=-3$ ist die Klammer null. Dort liegt der Scheitel, also links.',
        ),
  };
});
const vertexText = gen('vertexText', () => {
  const p = shiftT(),
    dx = R.pick([1, 2, -1, -2]),
    x = p.u + dx;
  return {
    fam: 'vertex',
    goal: 'Baue die Parabel nach dieser Beschreibung.',
    target: p,
    facts: [
      { k: 'top', x: p.u, y: p.v, up: -Math.sign(p.a) },
      { k: 'pt', x, y: p.a * dx * dx + p.v },
    ],
    why: `${VW(p)} Der Punkt liefert $a=${N(p.a)}$.`,
  };
});
const absCurve = gen('absCurve', () => {
  const p = shiftT();
  return {
    fam: 'abs',
    goal: `${DRAWN} Lies zuerst die Spitze ab.`,
    target: p,
    why: `Die Spitze liegt bei $${P(p.u, p.v)}$, und $a$ ist die Steigung des rechten Asts.`,
  };
});
const rootCurve = gen('rootCurve', () => {
  const p = shiftT();
  return {
    fam: 'root',
    goal: `${DRAWN} Lies zuerst den Anfangspunkt ab.`,
    target: p,
    fix: { b: 1 },
    x: [-4, 6],
    why: `Der Graph beginnt bei $${P(p.u, p.v)}$. Links davon wäre die Zahl unter der Wurzel negativ.`,
  };
});
const rootText = gen('rootText', () => {
  const p = { ...shiftT(), b: R.pick([1, -1]) },
    d = R.pick([1, 4]);
  return {
    fam: 'root',
    goal: 'Baue die Wurzelfunktion nach dieser Beschreibung.',
    target: p,
    facts: [
      { k: 'end', x: p.u, y: p.v, dir: p.b },
      { k: 'pt', x: p.u + p.b * d, y: p.a * Math.sqrt(d) + p.v },
    ],
    why: `Ein Minus unter der Wurzel spiegelt den Graphen waagrecht. ${p.b < 0 ? 'Hier läuft er nach links, also ist $b=-1$.' : 'Hier läuft er nach rechts, also ist $b=1$.'}`,
  };
});
const BASE = () => {
  const fam = R.pick(['vertex', 'abs']);
  return { fam, p: { a: R.pick([0.5, 1, 2]), u: R.int(-2, 2, 0), v: R.int(-2, 2, 0) } };
};
const moved = gen('moved', () => {
  const { fam, p } = BASE(),
    dx = R.int(-3, 3, 0),
    dy = R.int(-3, 3, 0),
    n = (v, a, b) => `${Math.abs(v)} nach ${v > 0 ? a : b}`;
  return {
    fam,
    goal: `Blau siehst du $f(x)=${FAM[fam].tex(p).slice(2)}$. Stell $g$ ein.`,
    extra: [{ fam, p }],
    target: { a: p.a, u: p.u + dx, v: p.v + dy },
    own: { a: { ...shifted.a, start: p.a === 1 ? 2 : 1 } },
    facts: [{ k: 'same', of: fam, p, by: 1, s: 1, dx, dy, say: `$g(x)=f(x${pm(-dx)})${pm(dy)}$` }],
    why: `Das ist $f$, um ${n(dx, 'rechts', 'links')} und ${n(dy, 'oben', 'unten')} verschoben. In der Klammer wirkt das Vorzeichen umgekehrt.`,
  };
});
const scaled = gen('scaled', () => {
  const { fam, p } = BASE(),
    k = R.pick([2, 0.5, -1, -2, -0.5]);
  return {
    fam,
    goal: `Blau siehst du $f(x)=${FAM[fam].tex(p).slice(2)}$. Stell $g$ ein.`,
    extra: [{ fam, p }],
    target: { a: p.a * k, u: p.u, v: p.v * k },
    facts: [{ k: 'same', of: fam, p, by: k, s: 1, dx: 0, dy: 0, say: `$g(x)=${co(k)}${Math.abs(k) === 1 ? '' : '\\cdot '}f(x)$` }],
    why: `Jeder y-Wert wird mit $${N(k)}$ multipliziert, auch der des Scheitels: aus $${N(p.v)}$ wird $${N(p.v * k)}$. Der x-Wert bleibt.`,
  };
});
const mirrored = gen('mirrored', () => {
  const fam = R.pick(['vertex', 'abs', 'root']),
    p = { a: R.pick([0.5, 1, 2]), u: R.int(-3, 3, 0), v: R.int(-3, 3, 0), ...(fam === 'root' ? { b: 1 } : {}) },
    [k, s, name, why] = R.pick([
      [-1, 1, '-f(x)', 'Minus vor $f$ spiegelt an der x-Achse: Alle y-Werte wechseln das Vorzeichen.'],
      [1, -1, 'f(-x)', 'Minus beim $x$ spiegelt an der y-Achse: Alle x-Werte wechseln das Vorzeichen.'],
      [-1, -1, '-f(-x)', 'Beide Minus zusammen spiegeln am Ursprung: x- und y-Werte wechseln das Vorzeichen.'],
    ]);
  return {
    fam,
    x: [-6, 6],
    goal: `Blau siehst du $f(x)=${FAM[fam].tex(p).slice(2)}$. Stell $g$ ein.`,
    extra: [{ fam, p }],
    target: { a: k * p.a, u: s * p.u, v: k * p.v, ...(fam === 'root' ? { b: s } : {}) },
    facts: [{ k: 'same', of: fam, p, by: k, s, dx: 0, dy: 0, say: `$g(x)=${name}$` }],
    why,
  };
});

/* ---------------- zeros ---------------- */
const ZW =
  'Ist eine Klammer null, ist das ganze Produkt null. Darum liest du die Nullstellen direkt aus den Klammern, mit umgekehrtem Vorzeichen.';
const Z6 = { x: [-5, 5], y: [-6, 6] };
const zerosCurve = gen('zerosCurve', () => {
  const p = { a: half(-2, 2, 0, 1), x1: R.int(-4, 1), x2: R.int(-1, 4) };
  return (
    Math.abs((p.a * (p.x1 - p.x2) ** 2) / 4) <= 6 &&
    p.x1 !== p.x2 && { fam: 'zeros', ...Z6, goal: `${DRAWN} Lies zuerst die Nullstellen ab.`, target: p, why: ZW, ask: askSign() }
  );
});
const zerosText = gen('zerosText', () => {
  const p = { a: half(-2, 2, 0), x1: R.int(-4, 3), x2: R.int(-3, 4) },
    x = p.x1 * p.x2 ? 0 : R.int(-2, 2, p.x1, p.x2);
  return (
    p.x1 < p.x2 && {
      fam: 'zeros',
      ...Z6,
      goal: 'Welche Parabel passt zu dieser Beschreibung?',
      target: p,
      facts: [
        { k: 'cross', x: p.x1 },
        { k: 'cross', x: p.x2 },
        { k: 'pt', x, y: p.a * (x - p.x1) * (x - p.x2) },
      ],
      why: `${ZW} Der letzte Punkt liefert $a=${N(p.a)}$.`,
    }
  );
});
const zerosTouch = gen('zerosTouch', () => {
  const p = { a: half(-2, 2, 0), x1: R.int(-3, 3, 0) },
    x = p.x1 + R.pick([1, -1, 2, -2]);
  p.x2 = p.x1;
  return {
    fam: 'zeros',
    ...Z6,
    goal: 'Die Diskriminante ist hier null. Welche Parabel ist es?',
    target: p,
    facts: [
      { k: 'touch', x: p.x1 },
      { k: 'pt', x, y: p.a * (x - p.x1) ** 2 },
    ],
    why: `Bei $D=0$ fallen beide Nullstellen zusammen: $x_1=x_2=${N(p.x1)}$. Die Parabel berührt die x-Achse nur.`,
  };
});
const CU = { x: [-4, 4], y: [-8, 8], gridY: 2 };
const cubicT = () => ({ a: R.pick([-1, -0.5, 0.5, 1]), x1: R.int(-3, 3), x2: R.int(-3, 3), x3: R.int(-3, 3) });
const cubicCurve = gen('cubicCurve', () => {
  const p = cubicT();
  return (
    p.x1 < p.x2 &&
    p.x2 < p.x3 &&
    Math.max(...span(fOf('cubic', p), p.x1, p.x3, 40).map(Math.abs)) < 8 && {
      fam: 'cubic',
      ...CU,
      goal: `${DRAWN} Lies zuerst die drei Nullstellen ab.`,
      target: p,
      why: ZW,
    }
  );
});
const cubicTouch = gen('cubicTouch', () => {
  const p = cubicT();
  p.x2 = p.x1;
  if (p.x3 === p.x1) return null;
  const x = R.int(-2, 2, p.x1, p.x3);
  return {
    fam: 'cubic',
    ...CU,
    goal: 'Welche Funktion 3. Grades passt zu dieser Beschreibung?',
    target: p,
    facts: [
      { k: 'touch', x: p.x1 },
      { k: 'cross', x: p.x3 },
      { k: 'pt', x, y: p.a * (x - p.x1) ** 2 * (x - p.x3) },
    ],
    why: `Wo der Graph die x-Achse nur berührt, ist die Nullstelle doppelt. Die Klammer mit $${N(p.x1)}$ kommt also zweimal vor.`,
  };
});
const cubicText = gen('cubicText', () => {
  const p = cubicT();
  if (!(p.x1 < p.x2 && p.x2 < p.x3)) return null;
  const x = R.int(-4, 4, p.x1, p.x2, p.x3);
  return {
    fam: 'cubic',
    ...CU,
    goal: 'Welche Funktion 3. Grades passt zu dieser Beschreibung?',
    target: p,
    facts: [...[p.x1, p.x2, p.x3].map((z) => ({ k: 'cross', x: z })), { k: 'pt', x, y: fOf('cubic', p)(x) }],
    why: `${ZW} Der letzte Punkt liefert $a=${N(p.a)}$.`,
  };
});

/* ---------------- waves ---------------- */
const PIX = { x: [-PI, 2 * PI], y: [-5, 5], piAxis: true },
  WAVE = { to: 4 * PI, n: 96 };
const SW = (p) => `Amplitude $|a|=${N(Math.abs(p.a))}$, Periode $\\dfrac{2\\pi}{b}$ mit $b=${N(p.b)}$, Mittellinie $y=${N(p.d || 0)}$.`;
const sineCurve = gen('sineCurve', () => {
  const p = { a: half(1, 3, 1), b: R.pick([0.5, 1.5, 2, 3]), d: R.int(-2, 2) };
  return { fam: 'sine', ...PIX, goal: `${DRAWN} Lies Amplitude, Periode und Mittellinie ab.`, target: p, fix: { c: 0 }, why: SW(p) };
});
const sineShift = gen('sineShift', () => {
  const p = { a: half(1, 3, 1), b: R.pick([1, 2]), c: R.pick([-0.75, -0.5, -0.25, 0.25, 0.5, 0.75]) };
  return {
    fam: 'sine',
    ...PIX,
    y: [-4, 4],
    goal: `${DRAWN} Hier ist die Welle auch verschoben.`,
    target: p,
    fix: { d: 0 },
    own: { b: { ...FAM.sine.s.b, start: p.b === 1 ? 2 : 1 } },
    why: `Die Welle ist um $-\\dfrac{c}{b}$ verschoben: Bei einem Plus in der Klammer wandert sie nach links.`,
  };
});
const sineText = gen('sineText', () => {
  const b = R.pick([0.5, 1, 1.5, 2]),
    p = { a: R.int(1, 3) * R.pick([1, -1]), b, d: R.int(-2, 2) },
    T = { 0.5: '4\\pi', 1: '2\\pi', 1.5: '\\tfrac{4\\pi}{3}', 2: '\\pi' }[b],
    A = Math.abs(p.a);
  return {
    fam: 'sine',
    ...PIX,
    goal: 'Baue die Welle nach dieser Beschreibung.',
    target: p,
    fix: { c: 0 },
    own: { b: { ...FAM.sine.s.b, start: b === 1 ? 2 : 1 } },
    facts: [
      {
        k: 'period',
        T: (2 * PI) / b,
        say: `Die Periode ist $${T}$.`,
        tip: `Die Periode ist $\\dfrac{2\\pi}{b}$. Welches $b$ macht daraus $${T}$?`,
      },
      { k: 'amp', A, ...WAVE, say: `Der höchste Wert ist $${N(p.d + A)}$, der tiefste $${N(p.d - A)}$.` },
      { k: 'mid', y: p.d, ...WAVE, say: 'Die Mittellinie liegt genau dazwischen.' },
      {
        k: 'pt',
        x: PI / 2 / b,
        y: p.d + p.a,
        say: `Nach einer Viertelperiode ist die Welle ganz ${p.a > 0 ? 'oben' : 'unten'}.`,
        tip: 'Schau, ob die Welle nach einer Viertelperiode oben oder unten ist. Das Vorzeichen von $a$ entscheidet das.',
      },
    ],
    why: SW(p),
  };
});
const cosAsSine = gen('cosAsSine', () => {
  const c = { a: R.pick([1, 2, 3]), b: R.pick([1, 2, 3]) };
  return {
    fam: 'sine',
    ...PIX,
    y: [-4, 4],
    goal: 'Schreib diese Kosinusfunktion als Sinus.',
    target: { a: c.a, b: c.b, c: 0.5 },
    fix: { d: 0 },
    own: { a: { ...FAM.sine.s.a, start: 1.5 }, b: { ...FAM.sine.s.b, start: c.b === 1 ? 2 : 1 } },
    facts: [
      {
        k: 'same',
        of: 'cosine',
        p: c,
        by: 1,
        s: 1,
        dx: 0,
        dy: 0,
        say: `$y=${FAM.cosine.tex(c)}$`,
        tip: 'Amplitude und $b$ sind gleich wie beim Kosinus. Danach schau auf $x=0$: Dort ist der Kosinus schon ganz oben, der Sinus erst eine Viertelperiode später.',
      },
    ],
    why: 'Der Kosinus ist ein Sinus, der um $\\tfrac{\\pi}{2}$ vorausläuft: $\\cos(x)=\\sin(x+\\tfrac{\\pi}{2})$.',
  };
});

/* ---------------- exponential, logarithm, hyperbola, powers ---------------- */
const EX = { x: [-4, 4], y: [-8, 8], gridY: 2 };
const expoT = () => ({ a: R.int(-4, 4, 0, 1), b: R.pick([0.5, 1.5, 2.5, 3]) });
const expoWhy = (p) =>
  `Bei $x=0$ steht der Anfangswert $a=${N(p.a)}$. Jeder Schritt nach rechts multipliziert mit $b=${N(p.b)}$${p.b < 1 ? ', das ist kleiner als 1, also schrumpft der Betrag' : ''}.`;
const expoCurve = gen('expoCurve', () => {
  const p = expoT();
  return {
    fam: 'expo',
    ...EX,
    goal: `${DRAWN} Lies den Wert bei $x=0$ und bei $x=1$ ab.`,
    target: p,
    why: expoWhy(p),
    ask: ask(
      'Was passiert für $0<b<1$ und $a>0$, wenn $x$ immer grösser wird?',
      'Der Graph nähert sich der x-Achse.',
      ['Der Graph schneidet die x-Achse.', 'Der Graph steigt immer steiler.'],
      'Immer wieder mal eine Zahl kleiner als 1: Der Wert wird beliebig klein, aber nie null.',
    ),
  };
});
const expoTable = gen('expoTable', () => {
  const p = expoT(),
    xs = R.pick([
      [1, 2],
      [-1, 1],
      [1, 3],
      [0, 2],
    ]);
  return (
    xs.every((x) => near((p.a * p.b ** x * 1000) % 1, 0)) && {
      fam: 'expo',
      ...EX,
      goal: 'Welche Exponentialfunktion passt zu diesen Werten?',
      target: p,
      facts: xs.map((x) => ({ k: 'pt', x, y: p.a * p.b ** x })),
      table: true,
      why: `Teile die beiden y-Werte durcheinander, so findest du den Faktor pro Schritt. ${expoWhy(p)}`,
    }
  );
});
const LG = { x: [-4, 8], y: [-5, 5] };
const logT = () => ({ b: R.int(3, 5), u: R.int(-3, 3), v: R.int(-3, 3) });
const logCurve = gen('logCurve', () => {
  const p = logT();
  p.b = R.pick([2, 3, 4]);
  return {
    fam: 'log',
    ...LG,
    goal: `${DRAWN} Such zuerst die senkrechte Asymptote.`,
    target: p,
    own: { b: { ...FAM.log.s.b, max: 4, start: p.b === 2 ? 3 : 2 } },
    why: `Der Logarithmus ist nur für positive Zahlen definiert, also erst ab $x=${N(p.u)}$. Eins weiter rechts ist der Logarithmus null, dort liest du $v=${N(p.v)}$ ab.`,
  };
});
const logText = gen('logText', () => {
  const p = logT();
  return {
    fam: 'log',
    ...LG,
    goal: 'Welche Logarithmusfunktion passt zu dieser Beschreibung?',
    target: p,
    facts: [
      { k: 'va', x: p.u },
      { k: 'pt', x: p.u + 1, y: p.v },
      { k: 'pt', x: p.u + p.b, y: p.v + 1 },
    ],
    why: `$\\log_b(1)=0$ und $\\log_b(b)=1$: Einen Schritt neben der Asymptote liest du $v$ ab, $${p.b}$ Schritte daneben ist der Wert um 1 grösser.`,
  };
});
const hyperT = () => ({ a: R.int(-4, 4, 0, 1), u: R.int(-3, 3, 0), v: R.int(-3, 3) });
const HW = (p) =>
  `Der Nenner wird bei $x=${N(p.u)}$ null: Dort steht die senkrechte Asymptote. Für grosse $x$ verschwindet der Bruch, übrig bleibt $y=${N(p.v)}$.`;
const hyperCurve = gen('hyperCurve', () => {
  const p = hyperT();
  return { fam: 'hyper', goal: `${DRAWN} Such zuerst die beiden Asymptoten.`, target: p, why: HW(p) };
});
const hyperText = gen('hyperText', () => {
  const p = hyperT(),
    x = p.u + R.pick([1, 2, -1, -2]);
  return {
    fam: 'hyper',
    goal: 'Welche Hyperbel passt zu dieser Beschreibung?',
    target: p,
    facts: [
      { k: 'va', x: p.u },
      { k: 'ha', y: p.v },
      { k: 'pt', x, y: p.a / (x - p.u) + p.v },
    ],
    why: HW(p),
  };
});
const hyperPole = gen('hyperPole', () => {
  const p = hyperT(),
    a = p.v,
    b = p.a - p.v * p.u;
  if (!p.v || !b) return null; // (v x + (a - v u)) / (x - u)
  return {
    fam: 'hyper',
    goal: `Stell $f(x)=\\dfrac{${f0(a, 'x', b)}}{x${pm(-p.u)}}$ als verschobene Hyperbel ein.`,
    target: p,
    facts: [
      { k: 'va', x: p.u, say: 'Die senkrechte Asymptote kommt aus dem Nenner.', tip: 'Für welches $x$ wird der Nenner null? Das ist $u$.' },
      {
        k: 'ha',
        y: p.v,
        say: 'Die waagrechte Asymptote kommt aus den Zahlen vor $x$.',
        tip: 'Für grosse $x$ zählen nur die Zahlen vor $x$ im Zähler und im Nenner. Ihr Quotient ist $v$.',
      },
      {
        k: 'pt',
        x: p.u === 1 ? 2 : 1,
        y: (a * (p.u === 1 ? 2 : 1) + b) / ((p.u === 1 ? 2 : 1) - p.u),
        say: `Der Wert $f(${p.u === 1 ? 2 : 1})$ stimmt.`,
      },
    ],
    why: `${HW(p)} Zusammengerechnet ergibt $${N(p.v)}\\cdot${br(p.u).startsWith('(') ? br(p.u) : '(x)'}${pm(p.a)}$ wieder den Zähler.`,
  };
});
const PW = {
  '-1': 'umgekehrt proportional: doppeltes $x$, halbes $y$',
  1: 'proportional: doppeltes $x$, doppeltes $y$',
  2: 'quadratisch: doppeltes $x$, vierfaches $y$',
  3: 'kubisch: doppeltes $x$, achtfaches $y$',
};
const powerTable = gen('powerTable', () => {
  const r = R.pick([-1, 2, 2, 3]),
    a = half(0.5, r > 0 ? 3 : 6, 1),
    xs = R.pick([
      [1, 2, 4],
      [2, 4, 6],
      [1, 2, 3],
    ]);
  return (
    xs.every((x) => near((a * x ** r * 100) % 1, 0)) && {
      fam: 'power',
      x: [0, 6],
      y: [0, 40],
      gridY: 5,
      goal: 'Welcher Zusammenhang steckt in dieser Messreihe?',
      target: { a, r },
      facts: xs.map((x) => ({ k: 'pt', x, y: a * x ** r })),
      table: true,
      why: `Die Reihe ist ${PW[r]}. Darum ist $r=${r}$.`,
    }
  );
});
const powerCurve = gen('powerCurve', () => {
  const r = R.pick([-1, 2, 3]),
    a = r < 0 ? half(3, 6) : r === 3 ? half(0.5, 2, 1) : half(0.5, 4, 1);
  return {
    fam: 'power',
    x: [0, 6],
    y: [0, 12],
    gridY: 2,
    goal: `${DRAWN} Prüfe, was beim Verdoppeln von $x$ passiert.`,
    target: { a, r },
    why: `Der Zusammenhang ist ${PW[r]}. Darum ist $r=${r}$, und bei $x=1$ liest du $a=${N(a)}$ ab.`,
  };
});

/* ---------------- circles ---------------- */
const CI = { x: [-7, 7], y: [-7, 7], equal: true };
const circleT = (r = R.int(1, 5)) => {
  const p = { u: R.int(-4, 4), v: R.int(-4, 4), r };
  return Math.max(Math.abs(p.u), Math.abs(p.v)) + r <= 7 ? p : circleT(r);
};
const CW = (p) => `In der Klammer steht immer Koordinate minus Mittelpunkt, rechts $r^2=${p.r ** 2}$.`;
const circleCurve = gen('circleCurve', () => {
  const p = circleT();
  return { fam: 'circle', ...CI, goal: 'Bring deinen gelben Kreis genau auf den gestrichelten.', target: p, why: CW(p) };
});
const circleGeneral = gen('circleGeneral', () => {
  const p = circleT();
  return (
    (p.u || p.v) &&
    p.u ** 2 + p.v ** 2 !== p.r ** 2 && {
      fam: 'circle',
      ...CI,
      goal: 'Stell den Kreis mit dieser Gleichung ein.',
      target: p,
      facts: [{ k: 'general', a: -2 * p.u, b: -2 * p.v, c: p.u ** 2 + p.v ** 2 - p.r ** 2 }],
      why: `Quadratisch ergänzt: $M${P(p.u, p.v)}$ und $r^2=x_M^2+y_M^2-c=${p.r ** 2}$, also $r=${p.r}$.`,
    }
  );
});
const circlePoint = gen('circlePoint', () => {
  const [dx, dy, r] = R.pick([
      [3, 4, 5],
      [4, 3, 5],
      [-3, 4, 5],
      [3, -4, 5],
      [-4, -3, 5],
      [3, 0, 3],
      [0, -4, 4],
    ]),
    p = circleT(r);
  return {
    fam: 'circle',
    ...CI,
    goal: 'Welcher Kreis ist es?',
    target: p,
    facts: [
      { k: 'centre', x: p.u, y: p.v },
      { k: 'on', x: p.u + dx, y: p.v + dy },
    ],
    why:
      dx && dy
        ? `Der Radius ist der Abstand vom Mittelpunkt zum Punkt: $r=\\sqrt{${dx * dx}+${dy * dy}}=${r}$.`
        : `Der Radius ist der Abstand vom Mittelpunkt zum Punkt: $r=${r}$.`,
  };
});
const circleDia = gen('circleDia', () => {
  const [dx, dy, r] = R.pick([
      [3, 4, 5],
      [4, 3, 5],
      [-3, 4, 5],
      [4, -3, 5],
      [3, 0, 3],
      [0, 4, 4],
      [2, 0, 2],
    ]),
    p = circleT(r),
    A = [p.u - dx, p.v - dy],
    B = [p.u + dx, p.v + dy];
  return {
    fam: 'circle',
    ...CI,
    goal: `Die Strecke von $A${P(...A)}$ nach $B${P(...B)}$ ist ein Durchmesser.`,
    target: p,
    facts: [
      {
        k: 'centre',
        x: p.u,
        y: p.v,
        say: 'Der Mittelpunkt ist die Mitte von $AB$.',
        tip: 'Der Mittelpunkt ist die Mitte von $A$ und $B$: Nimm je den Durchschnitt der x-Werte und der y-Werte.',
      },
      { k: 'on', x: A[0], y: A[1], say: 'Der Kreis geht durch $A$ und $B$.' },
    ],
    why: `Die Mitte von $AB$ ist $M${P(p.u, p.v)}$, und der Radius ist die halbe Strecke: $r=${r}$.`,
  };
});
const circleLine = gen('circleLine', () => {
  const p = circleT(),
    flat = R.int(0, 1),
    s = R.pick([1, -1]),
    at = (flat ? p.v : p.u) + s * p.r;
  return (
    Math.abs(at) < 7 && {
      fam: 'circle',
      ...CI,
      goal: 'Welcher Kreis ist es?',
      target: p,
      extra: [
        {
          seg: flat
            ? [
                [-7, at],
                [7, at],
              ]
            : [
                [at, -7],
                [at, 7],
              ],
        },
      ],
      facts: [{ k: 'centre', x: p.u, y: p.v }, flat ? { k: 'level', y: at } : { k: 'level', x: at }],
      why: `Eine Tangente hat vom Mittelpunkt genau den Abstand $r$. Hier ist $r=${p.r}$.`,
    }
  );
});
const circleTwo = gen('circleTwo', () => {
  const [dx, dy] = R.pick([
      [5, 0],
      [0, 5],
      [-5, 0],
      [0, -5],
      [3, 4],
      [4, 3],
      [-3, 4],
      [3, -4],
      [-4, -3],
      [-4, 3],
    ]),
    b = circleT(R.int(1, 4)),
    p = { u: b.u + dx, v: b.v + dy, r: 5 - b.r };
  return (
    Math.max(Math.abs(p.u), Math.abs(p.v)) <= 4 && {
      fam: 'circle',
      ...CI,
      goal: `Blau siehst du den Kreis mit $M_1${P(b.u, b.v)}$ und $r_1=${b.r}$. Stell den zweiten Kreis ein.`,
      target: p,
      extra: [{ circle: b }],
      facts: [
        { k: 'centre', x: p.u, y: p.v, say: `Sein Mittelpunkt ist $M_2${P(p.u, p.v)}$.` },
        { k: 'outer', p: b },
      ],
      why: `Berühren sich zwei Kreise von aussen, gilt $d=r_1+r_2$. Hier ist $d=5$, also $r_2=5-${b.r}=${p.r}$.`,
    }
  );
});

/* ---------------- tangents and antiderivatives ---------------- */
const TAN = { m: { ...FAM.line.s.m, min: -6, max: 6, step: 1, start: 0 }, q: { ...FAM.line.s.q, min: -8, max: 8, start: 0 } };
const inside = (m, q) => Math.abs(m) <= 6 && Math.abs(q) <= 8 && m % 1 === 0 && q % 1 === 0 && m && q;
const tangentTo = (name, mk) =>
  gen(name, () => {
    const g = mk(),
      x = R.int(-2, 3),
      f = fOf('poly', g),
      m = 3 * (g.k || 0) * x * x + 2 * g.a * x + g.b,
      y = f(x),
      q = y - m * x;
    return (
      inside(m, q) &&
      Math.abs(y) <= 6 && {
        fam: 'line',
        names: { q: 'b' },
        own: TAN,
        x: [-4, 5],
        y: [-7, 7],
        goal: `Blau siehst du $f(x)=${FAM.poly.tex(g)}$. Stell die Tangente an der Stelle $x_0=${N(x)}$ ein.`,
        target: { m, q },
        extra: [{ fam: 'poly', p: g }],
        facts: [{ k: 'tangent', of: 'poly', p: g, x, say: `Berührpunkt $P(${N(x)}\\mid f(${N(x)}))$, Steigung $f'(${N(x)})$` }],
        why: `$f'(${N(x)})=${N(m)}$ ist die Steigung, $${P(x, y)}$ der Berührpunkt. Daraus folgt $b=${N(y)}-${m < 0 ? `(${N(m)})` : N(m)}\\cdot${x < 0 ? `(${N(x)})` : N(x)}=${N(q)}$.`,
      }
    );
  });
const tangent2 = tangentTo('tangent2', () => ({ a: R.pick([1, -1, 0.5, -0.5]), b: R.int(-3, 3), c: R.int(-3, 3) }));
const tangent3 = tangentTo('tangent3', () => ({ k: R.pick([1, -1]), a: R.int(-1, 1), b: R.int(-3, 3), c: R.int(-3, 3) }));
const secant = gen('secant', () => {
  const g = { a: R.pick([1, -1, 0.5, -0.5]), b: R.int(-2, 2), c: R.int(-3, 3) },
    f = fOf('poly', g),
    x1 = R.int(-2, 1),
    x2 = x1 + R.int(2, 3),
    m = (f(x2) - f(x1)) / (x2 - x1),
    q = f(x1) - m * x1;
  return (
    inside(m, q) &&
    Math.abs(f(x1)) <= 6 &&
    Math.abs(f(x2)) <= 6 && {
      fam: 'line',
      names: { q: 'b' },
      own: TAN,
      x: [-4, 5],
      y: [-7, 7],
      goal: `Blau siehst du $f(x)=${FAM.poly.tex(g)}$. Stell die Sekante ein, die den Graphen an diesen zwei Stellen schneidet.`,
      target: { m, q },
      extra: [{ fam: 'poly', p: g }],
      facts: [x1, x2].map((x) => ({ k: 'pt', x, y: f(x), say: `Schnitt bei $x=${N(x)}$` })),
      why: `Die Steigung der Sekante ist die mittlere Änderungsrate: $\\dfrac{f(${N(x2)})-f(${N(x1)})}{${N(x2 - x1)}}=${N(m)}$.`,
    }
  );
});
const antiderivative = gen('antiderivative', () => {
  const p = { a: half(-2, 2, 0, 1), b: R.int(-4, 4, 0), c: R.int(-4, 4, 0) },
    x = R.pick([0, 1, -1, 2]),
    y = p.a * x * x + p.b * x + p.c;
  return (
    y % 1 === 0 &&
    Math.abs(y) < 7 && {
      fam: 'poly',
      y: [-7, 7],
      lhs: 'F(x)=',
      goal: `Gesucht ist die Stammfunktion $F$ von $f(x)=${f0(2 * p.a, 'x', p.b)}$, die durch den Punkt geht.`,
      target: p,
      facts: [
        { k: 'derives', m: 2 * p.a, q: p.b },
        { k: 'pt', x, y, say: `$F(${N(x)})=${N(y)}$` },
      ],
      why: `Alle Stammfunktionen haben die Form $${FAM.poly.tex({ ...p, c: 0 })}+C$. Erst der Punkt legt $C=${N(p.c)}$ fest.`,
    }
  );
});
const odeStart = gen('odeStart', () => {
  const p = { C: R.int(-4, 4, 0, 1), k: half(-1.5, 1.5, 0, 0.5) };
  return {
    fam: 'growth',
    x: [-3, 5],
    y: [-6, 6],
    goal: 'Welche Lösung der Differentialgleichung passt zur Anfangsbedingung?',
    target: p,
    facts: [
      { k: 'ode', rate: p.k, say: `$y'=${N(p.k)}\\cdot y$` },
      { k: 'pt', x: 0, y: p.C, say: `$y(0)=${N(p.C)}$` },
    ],
    why: `Die allgemeine Lösung ist $y=C\\cdot e^{${N(p.k)}x}$. Bei $x=0$ ist der e-Teil 1, darum ist $C=y(0)=${N(p.C)}$.`,
  };
});

/* ---------------- motion ---------------- */
const U = (u) => `\\,\\mathrm{${u}}`;
const ST = {
  x: [0, 10],
  y: [0, 40],
  gridY: 5,
  xs: 't',
  ax: ['t in s', 's in m'],
  units: { m: U('m/s'), q: U('m') },
  names: { m: 'v', q: 's_0' },
  tex: 's(t)={q}+{m}\\cdot t',
  own: {
    m: S('v', -4, 5, 0.5, 1, 'Das Tempo ist die Steigung: Wie viele Meter kommen pro Sekunde dazu?'),
    q: S('s_0', 0, 30, 5, 0, 'Schau, wo die Gerade bei $t=0$ beginnt.'),
  },
};
const motionT = () => {
  const m = half(-4, 5, 0, 1),
    q = R.int(0, 6) * 5,
    e = q + m * 10;
  return e >= 0 && e <= 45 ? { m, q } : motionT();
};
const VT2 = (p) =>
  `Bei $t=0$ liest du $s_0=${N(p.q)}\\,\\mathrm{m}$ ab. Die Steigung ist die Geschwindigkeit $v=${N(p.m)}\\,\\mathrm{m/s}$${p.m < 0 ? '; das Minus heisst: Bewegung zurück' : ''}.`;
const sTime = gen('sTime', () => {
  const p = motionT();
  return (
    p.q && {
      fam: 'lin',
      ...ST,
      goal: `${DRAWN} Lies Startort und Geschwindigkeit ab.`,
      target: p,
      why: VT2(p),
      ask: ask(
        'Woran erkennst du im $s$-$t$-Diagramm, dass sich jemand rückwärts bewegt?',
        'Die Gerade fällt.',
        ['Die Gerade liegt unter der Mitte.', 'Die Gerade ist waagrecht.'],
        'Fällt die Gerade, wird der Ort kleiner: Die Geschwindigkeit ist negativ.',
      ),
    }
  );
});
const sStory = gen('sStory', () => {
  const p = motionT(),
    [t1, t2] = R.pick([
      [2, 6],
      [2, 4],
      [4, 8],
      [4, 6],
    ]),
    who = R.pick(['Ein Velo fährt', 'Eine Läuferin läuft', 'Ein Boot fährt', 'Ein Roboter fährt']);
  return (
    p.q &&
    p.q + p.m * t2 > 0 && {
      fam: 'lin',
      ...ST,
      goal: `${who} mit konstantem Tempo. Welche Gerade gehört dazu?`,
      target: p,
      facts: [t1, t2].map((t) => ({
        k: 'pt',
        x: t,
        y: p.q + p.m * t,
        say: `Nach $${t}\\,\\mathrm{s}$ ist der Ort $${N(p.q + p.m * t)}\\,\\mathrm{m}$.`,
      })),
      why: `$v=\\dfrac{\\Delta s}{\\Delta t}=\\dfrac{${N(p.m * (t2 - t1))}\\,\\mathrm{m}}{${t2 - t1}\\,\\mathrm{s}}=${N(p.m)}\\,\\mathrm{m/s}$. Zurückgerechnet auf $t=0$ ergibt sich $s_0=${N(p.q)}\\,\\mathrm{m}$.`,
    }
  );
});
const VTD = {
  x: [0, 10],
  y: [0, 30],
  gridY: 5,
  xs: 't',
  ax: ['t in s', 'v in m/s'],
  units: { m: U('m/s^2'), q: U('m/s') },
  names: { m: 'a', q: 'v_0' },
  tex: 'v(t)={q}+{m}\\cdot t',
  own: {
    m: S('a', -5, 5, 0.5, 0, 'Die Steigung ist die Beschleunigung: Um wie viel ändert sich $v$ pro Sekunde?'),
    q: S('v_0', 0, 30, 5, 10, 'Schau, wie schnell es bei $t=0$ ist.'),
  },
};
const vTime = gen('vTime', () => {
  const p = { m: half(-3, 3, 0), q: R.int(0, 6) * 5 },
    e = p.q + 10 * p.m;
  return (
    e >= 0 &&
    e <= 30 && {
      fam: 'lin',
      ...VTD,
      goal: `${DRAWN} Lies Anfangsgeschwindigkeit und Beschleunigung ab.`,
      target: p,
      why: `Bei $t=0$ liest du $v_0=${N(p.q)}\\,\\mathrm{m/s}$ ab. Die Steigung im $v$-$t$-Diagramm ist die Beschleunigung $a=${N(p.m)}\\,\\mathrm{m/s^2}$.`,
    }
  );
});
const vBrake = gen('vBrake', () => {
  const q = R.pick([15, 20, 25, 30]),
    a = R.pick([2.5, 3, 4, 5]),
    T = q / a;
  return (
    T % 1 === 0 &&
    T <= 10 && {
      fam: 'lin',
      ...VTD,
      goal: 'Ein Auto bremst gleichmässig. Welche Gerade gehört dazu?',
      target: { m: -a, q },
      facts: [
        { k: 'pt', x: 0, y: q, say: `Am Anfang fährt es mit $${q}\\,\\mathrm{m/s}$.` },
        { k: 'pt', x: T, y: 0, say: `Nach $${T}\\,\\mathrm{s}$ steht es still.` },
      ],
      why: `$a=\\dfrac{\\Delta v}{\\Delta t}=\\dfrac{-${q}\\,\\mathrm{m/s}}{${T}\\,\\mathrm{s}}=${N(-a)}\\,\\mathrm{m/s^2}$. Beim Bremsen ist $a$ negativ.`,
    }
  );
});
const vArea = gen('vArea', () => {
  const p = { m: half(-3, 3, 0), q: R.int(1, 5) * 5 },
    T = R.pick([2, 4, 6]),
    v = p.q + p.m * T,
    W = ((p.q + v) / 2) * T;
  return (
    v >= 0 &&
    v <= 30 &&
    W % 1 === 0 && {
      fam: 'lin',
      ...VTD,
      goal: 'Ein Zug ändert sein Tempo gleichmässig. Welche Gerade gehört dazu?',
      target: p,
      facts: [
        { k: 'pt', x: 0, y: p.q, say: `Am Anfang fährt er mit $${p.q}\\,\\mathrm{m/s}$.` },
        { k: 'area', T, S: W, say: `In den ersten $${T}\\,\\mathrm{s}$ legt er $${N(W)}\\,\\mathrm{m}$ zurück.` },
      ],
      why: `Der Weg ist die Fläche unter der Geraden. Das mittlere Tempo ist $${N(W / T)}\\,\\mathrm{m/s}$, also ist er nach $${T}\\,\\mathrm{s}$ bei $${N(v)}\\,\\mathrm{m/s}$.`,
    }
  );
});
const AC = {
  fam: 'accel',
  x: [0, 6],
  y: [0, 60],
  gridY: 10,
  xs: 't',
  ax: ['t in s', 's in m'],
  units: { a: U('m/s^2'), v0: U('m/s'), s0: U('m') },
};
const accelCurve = gen('accelCurve', () => {
  const p = { a: R.int(1, 5), s0: R.int(0, 4) * 5 };
  return {
    ...AC,
    tex: 's(t)=\\tfrac12\\cdot{a}\\cdot t^2+{s0}',
    goal: `${DRAWN} Es geht aus der Ruhe los.`,
    target: p,
    fix: { v0: 0 },
    why: `Der Startwert ist $s_0=${p.s0}\\,\\mathrm{m}$. Nach $2\\,\\mathrm{s}$ sind $\\tfrac12\\cdot a\\cdot 4=${2 * p.a}\\,\\mathrm{m}$ dazugekommen, also ist $a=${p.a}\\,\\mathrm{m/s^2}$.`,
    ask: ask(
      'Doppelte Zeit aus der Ruhe: Wie viel Weg?',
      'Viermal so viel',
      ['Doppelt so viel', 'Gleich viel'],
      'Die Zeit steht im Quadrat, darum wird der Weg viermal so gross.',
    ),
  };
});
const accelStory = gen('accelStory', () => {
  const p = { a: R.int(1, 5), v0: R.int(0, 4) * 2 },
    t = R.pick([2, 4, 6]),
    s = 0.5 * p.a * t * t + p.v0 * t;
  return (
    s <= 80 && {
      ...AC,
      tex: 's(t)=\\tfrac12\\cdot{a}\\cdot t^2+{v0}\\cdot t',
      goal: 'Ein Töff beschleunigt gleichmässig. Welche Kurve gehört dazu?',
      target: p,
      fix: { s0: 0 },
      own: { v0: { ...FAM.accel.s.v0, start: p.v0 === 4 ? 2 : 4 } },
      facts: [
        { k: 'slope', x: 0, m: p.v0, say: p.v0 ? `Am Anfang fährt er schon mit $${p.v0}\\,\\mathrm{m/s}$.` : 'Er startet aus der Ruhe.' },
        { k: 'pt', x: t, y: s, say: `Nach $${t}\\,\\mathrm{s}$ hat er $${s}\\,\\mathrm{m}$ zurückgelegt.` },
      ],
      why: `$${s}\\,\\mathrm{m}=\\tfrac12\\cdot a\\cdot(${t}\\,\\mathrm{s})^2${p.v0 ? `+${p.v0}\\,\\mathrm{m/s}\\cdot${t}\\,\\mathrm{s}` : ''}$, umgestellt ist $a=${p.a}\\,\\mathrm{m/s^2}$.`,
    }
  );
});
const SH = {
  fam: 'shot',
  x: [0, 60],
  y: [0, 30],
  grid: 10,
  gridY: 10,
  equal: true,
  ax: ['x in m', 'y in m'],
  units: { w: '^\\circ', v: U('m/s') },
  tex: 'v_0={v},\\quad \\beta={w}',
  many: true,
};
const shotWall = gen('shotWall', () => {
  const p = { w: R.int(7, 14) * 5, v: R.int(15, 24) },
    f = fOf('shot', p),
    x = Math.round(landing(f)),
    wx = Math.round(x * R.pick([0.4, 0.5, 0.75])),
    top = Math.floor(f(wx)) - 2;
  return (
    x <= 56 &&
    x >= 20 &&
    top >= 5 &&
    top <= 18 && {
      ...SH,
      goal: `Triff das grüne Ziel bei $${x}\\,\\mathrm{m}$. Die Mauer bei $${wx}\\,\\mathrm{m}$ ist $${top}\\,\\mathrm{m}$ hoch.`,
      target: p,
      extra: [
        {
          seg: [
            [wx, 0],
            [wx, top],
          ],
          c: 'c',
          w: 5,
        },
        {
          seg: [
            [x - 1, 0],
            [x + 1, 0],
          ],
          c: 'g',
          w: 7,
        },
      ],
      facts: [
        { k: 'over', x: wx, h: top, say: 'Der Ball fliegt über die Mauer.' },
        { k: 'hit', x, tol: 1, say: 'Der Ball landet im Ziel.' },
      ],
      why: 'Die Wurfweite ist $R=\\dfrac{v_0^2}{g}\\sin(2\\beta)$. Bei gleichem Tempo gehen zwei Winkel, die zusammen 90° ergeben. Über eine Mauer kommt der steilere besser.',
    }
  );
});
const shotAngle = gen('shotAngle', () => {
  const w = R.pick([15, 20, 25, 30, 60, 65, 70, 75]),
    v = R.int(15, 24),
    p = { w },
    dir = w > 45 ? 1 : -1,
    x = +((v * v * sin(2 * w * RAD)) / G).toFixed(1);
  return (
    x <= 56 && {
      ...SH,
      fix: { v },
      y: [0, 30],
      goal: `Ein Ball fliegt mit $v_0=${v}\\,\\mathrm{m/s}$ los. Bei welchem Winkel trifft er das Ziel bei $${N(x)}\\,\\mathrm{m}$?`,
      target: p,
      extra: [
        {
          seg: [
            [x - 1, 0],
            [x + 1, 0],
          ],
          c: 'g',
          w: 7,
        },
      ],
      facts: [
        { k: 'hit', x, tol: 1, say: 'Der Ball landet im Ziel.' },
        { k: 'steep', dir, say: `Nimm den ${dir > 0 ? 'steileren' : 'flacheren'} der beiden möglichen Winkel.` },
      ],
      why: `$${w}^\\circ$ und $${90 - w}^\\circ$ ergeben die gleiche Weite, weil $\\sin(2\\beta)$ für beide gleich ist.`,
      ask: ask(
        'Bei welchem Winkel fliegt der Ball am weitesten (ohne Luftwiderstand)?',
        '$45^\\circ$',
        ['$30^\\circ$', '$60^\\circ$'],
        '$\\sin(2\\beta)$ ist bei $\\beta=45^\\circ$ am grössten, nämlich 1.',
      ),
    }
  );
});
const fallTable = gen('fallTable', () => {
  const T = R.int(1, 3),
    p = { h: 5 * T * T, v: R.int(2, 12, 5) },
    x = p.v * T;
  return {
    fam: 'fall',
    x: [0, 40],
    y: [0, 50],
    grid: 5,
    gridY: 10,
    ax: ['x in m', 'y in m'],
    tex: `y=h-\\dfrac{g}{2v_0^2}x^2,\\quad v_0={v},\\; h={h}`,
    units: { v: U('m/s'), h: U('m') },
    goal: 'Ein Ball rollt waagrecht über eine Kante. Rechne mit $g=10\\,\\mathrm{m/s^2}$.',
    target: p,
    facts: [
      {
        k: 'pt',
        x: 0,
        y: p.h,
        say: `Er ist $${T}\\,\\mathrm{s}$ in der Luft.`,
        tip: `Rechne zuerst die Fallhöhe aus: $h=\\tfrac12 g t^2$ mit $t=${T}\\,\\mathrm{s}$.`,
      },
      {
        k: 'pt',
        x,
        y: 0,
        say: `Er landet $${x}\\,\\mathrm{m}$ neben der Kante.`,
        tip: `Waagrecht wirkt keine Kraft: $v_0=\\dfrac{x}{t}$. Dein Ball landet am falschen Ort oder fällt aus der falschen Höhe.`,
      },
    ],
    why: `Senkrecht: $h=\\tfrac12\\cdot10\\cdot${T}^2=${p.h}\\,\\mathrm{m}$. Waagrecht: $v_0=\\dfrac{${x}\\,\\mathrm{m}}{${T}\\,\\mathrm{s}}=${p.v}\\,\\mathrm{m/s}$. Beide Richtungen laufen unabhängig.`,
  };
});

/* ---------------- proportional laws ---------------- */
const ohmI = gen('ohmI', () => {
  const Rw = R.pick([10, 15, 20, 25, 30, 40, 50, 60]),
    I = R.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]),
    V = +(Rw * I).toFixed(3);
  return (
    V <= 12 &&
    V >= 2 && {
      fam: 'ohm',
      x: [0, 12],
      y: [0, 1.2],
      grid: 2,
      gridY: 0.2,
      target: { R: Rw },
      xs: 'U',
      ax: ['U in V', 'I in A'],
      tex: 'I=\\dfrac{U}{{R}}',
      units: { R: '\\,\\Omega' },
      goal: 'Welcher Widerstand wurde hier gemessen?',
      facts: [{ k: 'pt', x: V, y: I, say: `Bei $U=${N(V)}\\,\\mathrm{V}$ fliessen $I=${N(I)}\\,\\mathrm{A}$.` }],
      why: `$R=\\dfrac{U}{I}=\\dfrac{${N(V)}\\,\\mathrm{V}}{${N(I)}\\,\\mathrm{A}}=${Rw}\\,\\Omega$.`,
      ask: ask(
        'Du verdoppelst den Widerstand. Was macht die Gerade im $U$-$I$-Diagramm ($I$ nach oben)?',
        'Sie wird halb so steil.',
        ['Sie wird doppelt so steil.', 'Sie verschiebt sich nach oben.'],
        'Bei gleicher Spannung fliesst nur noch halb so viel Strom.',
      ),
    }
  );
});
const ohmSeries = gen('ohmSeries', () => {
  const R1 = R.pick([10, 20, 30]),
    Rw = R.pick([15, 20, 25, 30, 40, 50, 60].filter((r) => r > R1)),
    I = R.pick([0.1, 0.2, 0.3, 0.4]),
    V = +(Rw * I).toFixed(3);
  return (
    V <= 12 &&
    V >= 2 && {
      fam: 'series',
      x: [0, 12],
      y: [0, 1.2],
      grid: 2,
      gridY: 0.2,
      xs: 'U',
      ax: ['U in V', 'I in A'],
      fix: { R1 },
      target: { R2: Rw - R1 },
      tex: 'I=\\dfrac{U}{{R1}+{R2}}',
      units: { R1: '\\,\\Omega', R2: '\\,\\Omega' },
      goal: `Zwei Widerstände hängen in Reihe: $R_1=${R1}\\,\\Omega$ (allein: blaue Gerade) und $R_2$. Wie gross ist $R_2$?`,
      extra: [{ fam: 'ohm', p: { R: R1 } }],
      facts: [{ k: 'pt', x: V, y: I, say: `Bei $U=${N(V)}\\,\\mathrm{V}$ fliessen $I=${N(I)}\\,\\mathrm{A}$ durch beide.` }],
      why: `Zusammen sind es $R=\\dfrac{U}{I}=${Rw}\\,\\Omega$. Davon gehen $${R1}\\,\\Omega$ für $R_1$ weg: $R_2=${Rw - R1}\\,\\Omega$.`,
    }
  );
});
const FD = {
  fam: 'spring',
  x: [0, 20],
  y: [0, 10],
  grid: 4,
  gridY: 2,
  xs: '\\Delta x',
  ax: ['Δx in cm', 'F in N'],
  tex: 'F={D}\\cdot\\Delta x',
  units: { D: U('N/m') },
};
const hookeMass = gen('hookeMass', () => {
  const D = R.int(1, 15, 3) * 10,
    F = R.int(1, 9),
    cm = (F / D) * 100;
  return (
    cm <= 20 &&
    near(cm % 1, 0) && {
      ...FD,
      goal: 'Eine Masse hängt an einer Feder. Rechne mit $g=10\\,\\mathrm{m/s^2}$.',
      target: { D },
      facts: [
        { k: 'pt', x: Math.round(cm), y: F, say: `$${F * 100}\\,\\mathrm{g}$ dehnen die Feder um $${Math.round(cm)}\\,\\mathrm{cm}$.` },
      ],
      why: `$F_G=${N(F / 10)}\\,\\mathrm{kg}\\cdot10\\,\\mathrm{m/s^2}=${F}\\,\\mathrm{N}$ und $\\Delta x=${N(cm / 100)}\\,\\mathrm{m}$, also $D=\\dfrac{F}{\\Delta x}=${D}\\,\\mathrm{N/m}$.`,
      ask: ask(
        'Welche Feder ist härter?',
        'Die mit der steileren Geraden',
        ['Die mit der flacheren Geraden', 'Das sieht man im Diagramm nicht.'],
        'Steile Gerade heisst: Für die gleiche Dehnung brauchst du mehr Kraft, also ist $D$ grösser.',
      ),
    }
  );
});
const hookeCurve = gen('hookeCurve', () => {
  const D = R.int(1, 12, 3) * 10,
    b = R.int(1, 12) * 10;
  return (
    b !== D &&
    b !== 30 && {
      ...FD,
      goal: 'Vergleiche deine Feder mit der blauen und finde ihre Federkonstante.',
      target: { D },
      extra: [{ fam: 'spring', p: { D: b } }],
      facts: [
        {
          k: 'pt',
          x: 10,
          y: D / 10,
          say:
            D > b && D % b === 0
              ? `Deine Feder ist ${D / b}-mal so hart wie die blaue mit $D=${b}\\,\\mathrm{N/m}$.`
              : `Deine Feder braucht bei $10\\,\\mathrm{cm}$ Dehnung $${N(Math.abs(D - b) / 10)}\\,\\mathrm{N}$ ${D > b ? 'mehr' : 'weniger'} als die blaue mit $D=${b}\\,\\mathrm{N/m}$.`,
        },
      ],
      why: `Bei $10\\,\\mathrm{cm}$ zieht deine Feder mit $${N(D / 10)}\\,\\mathrm{N}$. Das ergibt $D=\\dfrac{${N(D / 10)}\\,\\mathrm{N}}{0{,}1\\,\\mathrm{m}}=${D}\\,\\mathrm{N/m}$.`,
    }
  );
});
const energy = gen('energy', () => {
  const m = R.int(1, 10, 2),
    v = R.pick([2, 3, 4, 5]),
    E = 0.5 * m * v * v;
  return (
    E <= 100 && {
      fam: 'square',
      x: [0, 6],
      y: [0, 100],
      gridY: 20,
      xs: 'v',
      ax: ['v in m/s', 'E in J'],
      own: { k: S('m', 1, 10, 1, 2, 'Rechne $m=\\dfrac{2E}{v^2}$.') },
      tex: 'E=\\tfrac12\\cdot{k}\\cdot v^2',
      units: { k: U('kg') },
      goal: 'Ein Wagen rollt. Welche Masse hat er?',
      target: { k: m },
      facts: [{ k: 'pt', x: v, y: E, say: `Bei $${v}\\,\\mathrm{m/s}$ hat er $${N(E)}\\,\\mathrm{J}$ Bewegungsenergie.` }],
      why: `$m=\\dfrac{2E}{v^2}=\\dfrac{${N(2 * E)}\\,\\mathrm{J}}{(${v}\\,\\mathrm{m/s})^2}=${m}\\,\\mathrm{kg}$.`,
      ask: ask(
        'Der Wagen fährt doppelt so schnell. Was passiert mit der Energie?',
        'Sie wird viermal so gross.',
        ['Sie wird doppelt so gross.', 'Sie wird halb so gross.'],
        'Das Tempo steht im Quadrat: $2^2=4$.',
      ),
    }
  );
});
const springE = gen('springE', () => {
  const D = R.int(1, 10, 2) * 100,
    cm = R.pick([4, 6, 8, 10]),
    E = 0.5 * D * (cm / 100) ** 2;
  return {
    fam: 'square',
    x: [0, 0.12],
    y: [0, 5],
    grid: 0.02,
    gridY: 1,
    xs: 's',
    ax: ['s in m', 'E in J'],
    own: { k: S('D', 100, 1000, 100, 200, 'Rechne $D=\\dfrac{2E}{s^2}$.') },
    tex: 'E=\\tfrac12\\cdot{k}\\cdot s^2',
    units: { k: U('N/m') },
    goal: 'Eine Feder wird gespannt. Welche Federkonstante hat sie?',
    target: { k: D },
    facts: [
      {
        k: 'pt',
        x: cm / 100,
        y: +E.toFixed(4),
        say: `Bei $${cm}\\,\\mathrm{cm}$ Dehnung stecken $${N(E, 4)}\\,\\mathrm{J}$ in der Feder.`,
      },
    ],
    why: `$D=\\dfrac{2E}{s^2}=\\dfrac{${N(2 * E)}\\,\\mathrm{J}}{(${N(cm / 100)}\\,\\mathrm{m})^2}=${D}\\,\\mathrm{N/m}$. Die Dehnung gehört in Meter.`,
  };
});
const density = gen('density', () => {
  const r = half(0.5, 10, 2),
    V = R.pick([2, 4, 5, 6, 8]),
    m = r * V;
  return (
    m <= 40 && {
      fam: 'lin',
      fix: { q: 0 },
      x: [0, 10],
      y: [0, 40],
      gridY: 5,
      xs: 'V',
      ax: ['V in cm³', 'm in g'],
      own: { m: S('\\rho', 0.5, 10, 0.5, 2, 'Rechne $\\rho=\\dfrac{m}{V}$.') },
      tex: 'm={m}\\cdot V',
      units: { m: U('g/cm^3') },
      goal: 'Aus welchem Material ist der Körper? Stell seine Dichte ein.',
      target: { m: r },
      facts: [{ k: 'pt', x: V, y: m, say: `$${V}\\,\\mathrm{cm^3}$ davon wiegen $${N(m)}\\,\\mathrm{g}$.` }],
      why: `$\\rho=\\dfrac{m}{V}=\\dfrac{${N(m)}\\,\\mathrm{g}}{${V}\\,\\mathrm{cm^3}}=${N(r)}\\,\\mathrm{g/cm^3}$. Die Dichte ist die Steigung der Geraden.`,
      ask: ask(
        `Schwimmt der Körper in Wasser?`,
        r < 1 ? 'Ja' : r === 1 ? 'Er schwebt gerade.' : 'Nein',
        r < 1 ? ['Nein', 'Er schwebt gerade.'] : r === 1 ? ['Ja', 'Nein'] : ['Ja', 'Er schwebt gerade.'],
        'Wasser hat $1\\,\\mathrm{g/cm^3}$. Nur was eine kleinere Dichte hat, schwimmt oben.',
      ),
    }
  );
});
const interest = gen('interest', () => {
  const p = { q: R.int(2, 6) * 100, m: R.int(1, 10, 2) },
    [a, b] = R.pick([
      [5, 10],
      [2, 7],
      [4, 9],
    ]);
  return {
    fam: 'interest',
    x: [0, 10],
    y: [0, 900],
    gridY: 100,
    xs: 'n',
    ax: ['n in Jahren', 'K in Fr.'],
    tex: 'K_n={q}\\cdot(1+\\tfrac{{m!}}{100}\\cdot n)',
    units: { q: '\\,\\text{Fr.}' },
    goal: 'Ein Kapital wächst mit einfachem Zins (ohne Zinseszins). Finde Startkapital und Zinssatz.',
    target: p,
    facts: [a, b].map((n) => ({
      k: 'pt',
      x: n,
      y: +(p.q * (1 + (p.m * n) / 100)).toFixed(4),
      say: `Nach ${n} Jahren sind es Fr. ${num(p.q * (1 + (p.m * n) / 100))}.`,
    })),
    why: `Pro Jahr kommen Fr. ${num((p.q * p.m) / 100)} dazu. Zurückgerechnet ist $K_0=${p.q}\\,\\text{Fr.}$, der Zinssatz also ${p.m} %.`,
  };
});

/* ---------------- growth, decay, capacitor ---------------- */
const DC = {
  fam: 'half',
  x: [0, 16],
  y: [0, 100],
  grid: 2,
  gridY: 20,
  xs: 't',
  ax: ['t in h', 'N in mg'],
  units: { N: U('mg'), T: U('h') },
  tex: 'N(t)={N}\\cdot\\left(\\tfrac12\\right)^{t/{T}}',
};
const decayCurve = gen('decayCurve', () => {
  const p = { N: R.int(4, 10) * 10, T: R.int(1, 8) };
  return (
    p.N !== 50 && {
      ...DC,
      goal: `${DRAWN} Such die Zeit, nach der noch die Hälfte da ist.`,
      target: p,
      why: `Am Anfang sind es $${p.N}\\,\\mathrm{mg}$. Nach $${p.T}\\,\\mathrm{h}$ sind noch $${N(p.N / 2)}\\,\\mathrm{mg}$ da, das ist die Halbwertszeit.`,
      ask: ask(
        'Wie viel ist nach drei Halbwertszeiten noch übrig?',
        'Ein Achtel',
        ['Ein Drittel', 'Ein Sechstel'],
        '$\\left(\\tfrac12\\right)^3=\\tfrac18$: Jede Halbwertszeit halbiert den Rest.',
      ),
    }
  );
});
const decayTwo = gen('decayTwo', () => {
  const p = { N: R.pick([40, 60, 80, 100]), T: R.int(2, 6) },
    i = R.pick([0, 1]),
    j = i + R.int(1, 2) + (i ? 0 : 1),
    y = (n) => p.N / 2 ** n;
  return {
    ...DC,
    goal: 'Eine radioaktive Probe zerfällt. Welche Kurve gehört dazu?',
    target: p,
    facts: [i, j].map((n) => ({
      k: 'pt',
      x: n * p.T,
      y: y(n),
      say: n ? `Nach $${n * p.T}\\,\\mathrm{h}$ sind noch $${N(y(n))}\\,\\mathrm{mg}$ da.` : `Am Anfang sind es $${p.N}\\,\\mathrm{mg}$.`,
    })),
    why: `Von $${N(y(i))}$ auf $${N(y(j))}\\,\\mathrm{mg}$ ist es ${j - i === 1 ? 'eine Halbierung' : `${j - i === 2 ? 'zweimal' : 'dreimal'} halbiert`}. Das dauert $${(j - i) * p.T}\\,\\mathrm{h}$, also ist $T=${p.T}\\,\\mathrm{h}$.`,
  };
});
const GR = {
  fam: 'double',
  x: [0, 12],
  y: [0, 200],
  grid: 2,
  gridY: 40,
  xs: 't',
  ax: ['t in h', 'Anzahl N'],
  units: { T: U('h') },
  tex: 'N(t)={N}\\cdot 2^{t/{T}}',
};
const growCurve = gen('growCurve', () => {
  const p = { N: R.int(1, 8, 5) * 10, T: R.int(2, 8, 3) };
  return {
    ...GR,
    goal: `${DRAWN} Such die Verdopplungszeit.`,
    target: p,
    why: `Am Anfang sind es $${p.N}$. Nach $${p.T}\\,\\mathrm{h}$ sind es $${2 * p.N}$, das ist die Verdopplungszeit $T_2$.`,
  };
});
const growTwo = gen('growTwo', () => {
  const p = { N: R.pick([10, 20, 30, 40]), T: R.int(2, 5) },
    j = R.int(2, 3);
  return (
    p.N * 2 ** j <= 200 && {
      ...GR,
      goal: 'Eine Bakterienkultur wächst exponentiell. Welche Kurve gehört dazu?',
      target: p,
      facts: [1, j].map((n) => ({
        k: 'pt',
        x: n * p.T,
        y: p.N * 2 ** n,
        say: `Nach $${n * p.T}\\,\\mathrm{h}$ sind es $${p.N * 2 ** n}$ Bakterien.`,
      })),
      why: `Von $${2 * p.N}$ auf $${p.N * 2 ** j}$ wird ${j === 2 ? 'einmal' : 'zweimal'} verdoppelt, also ist $T_2=${p.T}\\,\\mathrm{h}$. Eine Verdopplung zurück waren es $${p.N}$.`,
    }
  );
});
const CH = { x: [0, 10], y: [0, 13], gridY: 2, xs: 't', ax: ['t in s', 'U in V'], units: { U: U('V'), T: U('s') } };
const chargeTex = { charge: 'U_C(t)={U}\\cdot\\left(1-e^{-t/{T}}\\right)', discharge: 'U_C(t)={U}\\cdot e^{-t/{T}}' };
const rcT = () => ({ U: R.int(3, 12, 6), T: half(0.5, 4, 1) });
const rcCurve = (fam) =>
  gen(`${fam}Curve`, () => {
    const p = rcT();
    return {
      fam,
      ...CH,
      tex: chargeTex[fam],
      goal: `${DRAWN} Lies ${fam === 'charge' ? 'den Endwert' : 'den Anfangswert'} und die Zeitkonstante ab.`,
      target: p,
      why: `$U_0=${p.U}\\,\\mathrm{V}$. Bei $t=\\tau=${N(p.T)}\\,\\mathrm{s}$ sind ${fam === 'charge' ? '63 % davon erreicht' : 'noch 37 % davon übrig'}, das sind etwa $${N(+(p.U * (fam === 'charge' ? 1 - exp(-1) : exp(-1))).toFixed(1))}\\,\\mathrm{V}$.`,
      ask: ask(
        `Du nimmst einen doppelt so grossen Widerstand. Wie lange dauert das ${fam === 'charge' ? 'Laden' : 'Entladen'}?`,
        'Doppelt so lang',
        ['Halb so lang', 'Gleich lang'],
        'Die Zeitkonstante ist $\\tau=R\\cdot C$. Doppeltes $R$ heisst doppeltes $\\tau$.',
      ),
    };
  });
const rcParts = (fam) =>
  gen(`${fam}Parts`, () => {
    const p = rcT(),
      [Rk, C] = R.pick([
        [1, 500],
        [2, 500],
        [3, 500],
        [4, 500],
        [5, 500],
        [2, 250],
        [4, 250],
        [10, 100],
        [15, 100],
        [20, 100],
        [25, 100],
        [10, 250],
        [6, 500],
        [40, 100],
        [2, 1000],
        [3, 1000],
      ]);
    p.T = (Rk * C) / 1000;
    return (
      p.T !== 1 &&
      p.T <= 4 &&
      p.T % 0.5 === 0 && {
        fam,
        ...CH,
        tex: chargeTex[fam],
        goal:
          fam === 'charge'
            ? 'Ein leerer Kondensator wird über einen Widerstand geladen. Stell die Kurve ein.'
            : 'Ein geladener Kondensator wird über einen Widerstand entladen. Stell die Kurve ein.',
        target: p,
        facts: [
          { k: 'rc', R: Rk, C },
          fam === 'charge'
            ? {
                k: 'pt',
                x: 1e5,
                y: p.U,
                say: `Die Quelle liefert $${p.U}\\,\\mathrm{V}$.`,
                tip: 'Schau auf den Endwert: Ganz am Schluss liegt die volle Spannung der Quelle am Kondensator.',
              }
            : { k: 'pt', x: 0, y: p.U, say: `Am Anfang liegen $${p.U}\\,\\mathrm{V}$ am Kondensator.` },
        ],
        why: `$\\tau=R\\cdot C=${N(Rk * 1000)}\\,\\Omega\\cdot${N(C / 1e6, 6)}\\,\\mathrm{F}=${N(p.T)}\\,\\mathrm{s}$. Nach etwa $5\\tau$ ist der Vorgang praktisch vorbei.`,
      }
    );
  });

/* ---------------- oscillations and waves ---------------- */
const OS = {
  fam: 'osc',
  x: [0, 8],
  y: [-6, 6],
  gridY: 2,
  xs: 't',
  ax: ['t in s', 's in cm'],
  units: { A: U('cm'), T: U('s') },
  tex: 's(t)={A}\\cdot\\sin\\!\\left(\\tfrac{2\\pi}{{T}}\\,t<h>\\right)',
};
const freq = (T) => N(+(1 / T).toFixed(3));
const oscCurve = gen('oscCurve', () => {
  const p = { A: R.int(1, 5, 2), T: R.int(2, 6) };
  return {
    ...OS,
    tex: OS.tex.replace('<h>', ''),
    goal: `${DRAWN} Lies Amplitude und Schwingungsdauer ab.`,
    target: p,
    fix: { h: 0 },
    why: `Amplitude $${p.A}\\,\\mathrm{cm}$, Schwingungsdauer $T=${p.T}\\,\\mathrm{s}$. Die Frequenz ist $f=\\dfrac1T\\approx${freq(p.T)}\\,\\mathrm{Hz}$.`,
  };
});
const oscPhase = gen('oscPhase', () => {
  const p = { A: R.int(1, 5, 2), T: R.pick([4, 6, 8, 2, 5]), h: R.pick([-0.75, -0.5, -0.25, 0.25, 0.5, 0.75, 1]) };
  return {
    ...OS,
    goal: `${DRAWN} Achte darauf, wo sie bei $t=0$ beginnt.`,
    target: p,
    own: { T: { ...FAM.osc.s.T, start: p.T === 8 ? 4 : 8 } },
    why: `Ein positives $\\varphi$ verschiebt die Kurve nach rechts: um $\\dfrac{\\varphi}{2\\pi}\\cdot T$. Bei $t=0$ ist sie darum schon bei $${N(+(p.A * sin(-p.h * PI)).toFixed(1))}\\,\\mathrm{cm}$.`,
  };
});
const oscText = gen('oscText', () => {
  const p = { A: R.int(1, 5, 2), T: R.pick([2, 4, 5, 8]), h: R.pick([0.5, -0.5, 1]) },
    start = { 0.5: 'ganz unten', '-0.5': 'ganz oben', 1: 'in der Ruhelage und geht nach unten' }[p.h];
  return {
    ...OS,
    goal: 'Ein Federpendel schwingt. Welche Kurve gehört dazu?',
    target: p,
    own: { T: { ...FAM.osc.s.T, start: p.T === 8 ? 4 : 8 } },
    facts: [
      {
        k: 'period',
        T: p.T,
        say: `Die Frequenz ist $${N(1 / p.T)}\\,\\mathrm{Hz}$.`,
        tip: 'Die Schwingungsdauer stimmt noch nicht: $T=\\dfrac1f$.',
      },
      {
        k: 'pt',
        ...(p.h === 1 ? { x: p.T / 4, y: -p.A } : { x: 0, y: -p.A * Math.sign(p.h) }),
        say: `Bei $t=0$ ist die Masse ${start}.`,
        tip: 'Der Start stimmt noch nicht. Schau, wo deine Kurve bei $t=0$ ist und in welche Richtung sie geht. Prüfe auch die Amplitude.',
      },
      {
        k: 'amp',
        A: p.A,
        to: 40,
        n: 640,
        say: `Vom tiefsten bis zum höchsten Punkt sind es $${2 * p.A}\\,\\mathrm{cm}$.`,
        tip: 'Die Amplitude ist nur die Hälfte der Strecke vom tiefsten zum höchsten Punkt.',
      },
    ],
    why: `$T=\\dfrac1f=${p.T}\\,\\mathrm{s}$, die Amplitude ist die halbe Strecke, also $${p.A}\\,\\mathrm{cm}$, und der Startpunkt liefert $\\varphi$.`,
  };
});
const waveText = gen('waveText', () => {
  const L = R.int(2, 6),
    f = R.pick([0.5, 2, 4, 5, 10]),
    p = { A: R.int(1, 5, 2), T: L };
  return {
    ...OS,
    fix: { h: 0 },
    own: { T: { ...FAM.osc.s.T, tip: 'Rechne die Wellenlänge mit $\\lambda=\\dfrac{v}{f}$ aus.' } },
    xs: 'x',
    ax: ['x in m', 'y in cm'],
    units: { A: U('cm'), T: U('m') },
    names: { A: 'A', T: '\\lambda' },
    tex: 'y(x)={A}\\cdot\\sin\\!\\left(\\tfrac{2\\pi}{{T}}\\,x\\right)',
    goal: 'Du siehst eine Momentaufnahme einer Welle. Stell sie ein.',
    target: p,
    facts: [
      {
        k: 'period',
        T: L,
        say: `Sie läuft mit $${N(L * f)}\\,\\mathrm{m/s}$, die Frequenz ist $${N(f)}\\,\\mathrm{Hz}$.`,
        tip: 'Die Wellenlänge stimmt noch nicht: $\\lambda=\\dfrac{v}{f}$.',
      },
      { k: 'amp', A: p.A, to: 60, n: 960, say: `Die grösste Auslenkung ist $${p.A}\\,\\mathrm{cm}$.` },
    ],
    why: `$\\lambda=\\dfrac{v}{f}=\\dfrac{${N(L * f)}\\,\\mathrm{m/s}}{${N(f)}\\,\\mathrm{Hz}}=${L}\\,\\mathrm{m}$. Die Amplitude hat mit der Wellenlänge nichts zu tun.`,
    ask: ask(
      'Die Welle läuft gleich schnell, aber die Frequenz verdoppelt sich. Und die Wellenlänge?',
      'Sie halbiert sich.',
      ['Sie verdoppelt sich.', 'Sie bleibt gleich.'],
      '$v=\\lambda\\cdot f$ bleibt gleich. Also ist $\\lambda$ umgekehrt proportional zu $f$.',
    ),
  };
});
const DA = {
  fam: 'damp',
  x: [0, 8],
  y: [-6, 6],
  gridY: 2,
  xs: 't',
  ax: ['t in s', 'x in cm'],
  units: { A: U('cm') },
  tex: 'x(t)={A}\\cdot e^{-{d!}\\,t}\\cdot\\cos({w!}\\,t)',
};
const dampCurve = gen('dampCurve', () => {
  const p = { A: R.int(3, 5), d: R.int(1, 5) / 10, w: R.int(2, 5) };
  return {
    ...DA,
    goal: `${DRAWN} Achte auf den Start, die Dichte der Wellen und wie schnell sie schrumpfen.`,
    target: p,
    why: `Der Faktor $e^{-\\delta t}$ drückt die Amplitude zusammen, $\\omega_d=${p.w}\\,\\mathrm{s^{-1}}$ bestimmt den Takt. Der Takt bleibt gleich, nur die Höhe nimmt ab.`,
    ask: ask(
      'Was ändert sich, wenn $\\delta$ grösser wird?',
      'Die Schwingung klingt schneller ab.',
      ['Die Schwingung startet höher.', 'Die Schwingung klingt langsamer ab.'],
      '$\\delta$ steht im Exponenten mit Minus: Je grösser, desto schneller geht die Amplitude gegen null.',
    ),
  };
});
const dampText = gen('dampText', () => {
  const m = R.pick([0.5, 1, 2, 2.5, 5]),
    d = R.int(1, 8) / 10,
    p = { A: R.int(1, 5, 2), d, w: R.int(2, 6) };
  return {
    ...DA,
    goal: 'Ein gedämpftes Federpendel wird ausgelenkt und losgelassen. Stell die Kurve ein.',
    target: p,
    facts: [
      { k: 'pt', x: 0, y: p.A, say: `Am Anfang ist es $${p.A}\\,\\mathrm{cm}$ ausgelenkt.` },
      {
        k: 'turns',
        w: p.w,
        say: `Es schwingt mit $\\omega_d=${p.w}\\,\\mathrm{s^{-1}}$.`,
        tip: 'Die Kreisfrequenz stimmt noch nicht. Sie steht direkt im Kosinus.',
      },
      { k: 'damped', m, d: +(2 * m * d).toFixed(4), w: p.w },
    ],
    why: `$\\delta=\\dfrac{d}{2m}=\\dfrac{${N(2 * m * d)}}{2\\cdot${N(m)}}=${N(d)}\\,\\mathrm{s^{-1}}$. Dieser Wert steht im Exponenten.`,
  };
});
const SU = { fam: 'sum', x: [0, 8], y: [-8, 8], gridY: 2, xs: 'x', ax: ['x in cm', 'y in cm'] };
const sumTex = (A1) => `y=${A1}\\sin(kx)+{A}\\sin(k(x-{d}))`;
const sumCurve = gen('sumCurve', () => {
  const L = R.pick([4, 6]),
    A1 = R.int(2, 4),
    p = { A: R.int(2, 4), d: R.int(1, L * 2 - 1) / 2 };
  return {
    ...SU,
    fix: { A1, L },
    own: { d: { ...FAM.sum.s.d, max: L - 0.5 } },
    tex: sumTex(A1),
    goal: `Blau ist fest ($\\lambda=${L}\\,\\mathrm{cm}$), rot stellst du ein. Die gelbe Summe soll auf der gestrichelten liegen.`,
    target: p,
    why: `An jeder Stelle werden die beiden Auslenkungen addiert. Hier ist die rote Welle um $\\Delta s=${N(p.d)}\\,\\mathrm{cm}$ versetzt.`,
  };
});
const sumGoal = gen('sumGoal', () => {
  const L = R.pick([4, 6]),
    A1 = R.int(1, 4),
    kind = R.pick(['null', 'less', 'more', 'right']),
    A = kind === 'null' ? A1 : R.int(2, 4, A1),
    W = kind === 'right' ? 5 : kind === 'more' ? A1 + A : Math.abs(A1 - A),
    d = kind === 'more' ? 0 : kind === 'right' ? L / 4 : L / 2;
  if (kind === 'more' ? A1 + A > 8 : kind === 'right' && hypot(A1, A) !== 5) return null;
  return {
    ...SU,
    fix: { A1, L },
    many: true,
    own: { A: { ...FAM.sum.s.A, start: A === 1 ? 2 : 1 }, d: { ...FAM.sum.s.d, max: L - 0.5, start: 1 } },
    tex: sumTex(A1),
    goal: `Die blaue Welle ist fest: Amplitude $${A1}\\,\\mathrm{cm}$, $\\lambda=${L}\\,\\mathrm{cm}$. Stell die rote ein.`,
    target: { A, d },
    facts:
      kind === 'null'
        ? [
            {
              k: 'amp',
              A: 0,
              to: 12,
              n: 240,
              say: 'Die beiden Wellen löschen sich überall aus.',
              tip: 'Zum Auslöschen braucht es zweierlei: gleiche Amplitude und einen Gangunterschied von einer halben Wellenlänge.',
            },
          ]
        : [
            { k: 'second', A, say: `Die rote Welle hat die Amplitude $${A}\\,\\mathrm{cm}$.` },
            {
              k: 'amp',
              A: W,
              to: 12,
              n: 240,
              say: `Die Summe hat die Amplitude $${W}\\,\\mathrm{cm}$.`,
              tip: 'Die Summe wird am grössten bei $\\Delta s=0$ und am kleinsten bei $\\Delta s=\\tfrac{\\lambda}{2}$. Dazwischen gibt es alle Werte.',
            },
          ],
    why: {
      null: `Bei $\\Delta s=\\tfrac{\\lambda}{2}$ trifft jeder Berg auf ein Tal. Sind sie gleich gross, bleibt nichts übrig.`,
      less: `Bei $\\Delta s=\\tfrac{\\lambda}{2}$ trifft Berg auf Tal: Die Amplituden werden subtrahiert, $|${A1}-${A}|=${W}$.`,
      more: `Bei $\\Delta s=0$ trifft Berg auf Berg: Die Amplituden werden addiert, $${A1}+${A}=${W}$.`,
      right: `Bei $\\Delta s=\\tfrac{\\lambda}{4}$ (Phasendifferenz $90^\\circ$) gilt $\\sqrt{${A1}^2+${A}^2}=5$. Auch $\\tfrac34\\lambda$ geht.`,
    }[kind],
  };
});

/* ---------------- best line ---------------- */
const NOISE = [
  [1, -2, 1, 0, 0],
  [0, 1, -2, 1, 0],
  [1, -1, -1, 1, 0],
  [0, 1, -1, -1, 1],
  [-1, 2, -1, 0, 0],
  [0, 0, -1, 2, -1],
  [1, -1, 0, -1, 1],
  [-1, 1, 0, 1, -1],
]; // each sums to 0, also when weighted with x
const bestLine = gen('bestLine', () => {
  const p = { q: R.int(0, 4), m: half(-1, 1.5, 0, 0.5) },
    s = R.pick([0.5, 1, 1, -1, -0.5]),
    e = R.pick(NOISE),
    pts = e.map((r, i) => [i + 1, p.q + p.m * (i + 1) + r * s]);
  return (
    pts.every(([, y]) => y >= 0.5 && y <= 8) && {
      fam: 'line',
      x: [0, 6],
      y: [0, 9],
      tex: '\\hat y={q}+{m}\\cdot x',
      names: { q: 'a', m: 'b' },
      own: { q: S('a', 0, 5, 1, 2, 'Das ist der Wert bei $x=0$.'), m: S('b', -1, 2, 0.5, 0, 'Das ist die Steigung.') },
      goal: 'Leg die Regressionsgerade durch die Messpunkte: Die Summe der quadrierten Residuen soll so klein wie möglich sein.',
      target: p,
      pts,
      facts: [{ k: 'least', pts, say: 'Die Summe $\\sum r_i^2$ ist minimal.' }],
      why: `Die beste Gerade geht durch den Schwerpunkt $${P(...mean(pts))}$. Kein anderes $a$ und $b$ gibt eine kleinere Summe als $${N(squares(pts, fOf('line', p)))}$.`,
      ask: ask(
        'Warum werden die Residuen quadriert?',
        'Damit sich Plus und Minus nicht aufheben.',
        ['Damit die Gerade steiler wird.', 'Damit alle Punkte auf der Geraden liegen.'],
        'Ohne Quadrat würden sich Abweichungen nach oben und unten wegkürzen. Grosse Abweichungen zählen so ausserdem stärker.',
      ),
    }
  );
});

/* ---------------- the exercise ---------------- */
const line = (q) => [lineCurve(q), lineTwo(q)];
const L16 = line('n'),
  L74 = [linePar('t'), lineCut('t'), lineCurve('t')],
  TANG = [tangent2, tangent3],
  MOT = [sTime, sStory];
const charge = [rcCurve('charge'), rcParts('charge')],
  unload = [rcCurve('discharge'), rcParts('discharge')];
export const bank = {
  'mathematik-02-1': [zerosTouch, vertexCurve, zerosCurve],
  'mathematik-02-2': [zerosText, zerosCurve],
  'mathematik-04-2': [zerosCurve, zerosText, cubicText],
  'mathematik-06-1': [cubicCurve, cubicText, cubicTouch],
  'mathematik-16-1': L16,
  'mathematik-16-2': [vertexCurve, absCurve, rootCurve, vertexText, rootText],
  'mathematik-17-1': [sineCurve, sineText, cosAsSine],
  'mathematik-17-2': [expoCurve, expoTable, logCurve, logText],
  'mathematik-19-1': [moved, scaled, sineShift, vertexText, absCurve],
  'mathematik-19-2': [mirrored, rootText, scaled],
  'mathematik-29-2': [hyperText, hyperPole],
  'mathematik-30-1': [hyperCurve, hyperText],
  'mathematik-30-2': [hyperPole, hyperCurve],
  'mathematik-32-2': [secant, tangent2],
  'mathematik-41-1': [cubicCurve, cubicTouch, hyperText],
  'mathematik-44-1': TANG,
  'mathematik-45-1': [antiderivative],
  'mathematik-45-2': [antiderivative],
  'mathematik-51-1': [antiderivative],
  'mathematik-56-1': [sineCurve, cosAsSine, sineShift],
  'mathematik-73-1': vecPoints,
  'mathematik-74-1': L74,
  'mathematik-76-1': [circleCurve, circleGeneral, circlePoint, circleDia],
  'mathematik-76-2': [circleLine],
  'mathematik-77-1': [circleLine, circlePoint],
  'mathematik-77-2': [circleTwo],
  'physik-06-1': [sTime, accelCurve, vTime],
  'physik-06-2': [vTime, vArea, sTime],
  'physik-07-1': MOT,
  'physik-07-2': [accelCurve, accelStory, vBrake, vTime],
  'physik-09-2': [density],
  'physik-11-1': [hookeMass, hookeCurve],
  'physik-16-1': [energy, springE],
  'physik-38-1': [ohmI],
  'physik-38-2': [ohmSeries],
  'physik-43-1': [oscCurve, waveText],
  'physik-46-1': [sumCurve, sumGoal],
  'physik-49-1': [decayCurve, decayTwo],
  'physik-50-1': [powerTable, powerCurve, density],
  'physik-50-2': [decayCurve, decayTwo, growCurve, growTwo],
  'physik-51-1': [powerTable, powerCurve],
  'sf-physik-am-01-1': [oscPhase, oscText, oscCurve],
  'sf-physik-am-02-1': [dampCurve, dampText],
  'sf-physik-am-04-1': [waveText, oscCurve],
  'sf-physik-am-05-1': [sumCurve, sumGoal],
  'sf-physik-am-08-1': [shotWall, shotAngle, fallTable],
  'sf-physik-am-08-4': [sStory, accelStory, vArea, vBrake],
  'sf-physik-am-09-1': [springE],
  'sf-physik-am-17-1': charge,
  'sf-physik-am-17-2': unload,
  'sf-physik-am-28-1': [odeStart],
  'sf-physik-am-28-2': TANG,
  'sf-physik-am-38-1': [bestLine],
  'sf-physik-am-40-1': [interest],
  'sf-physik-am-40-3': [expoCurve, expoTable, logText],
  'sf-physik-am-44-1': [cubicText, cubicTouch],
  'sf-physik-am-45-2': TANG,
};
