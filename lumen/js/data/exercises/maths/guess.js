// The tasks of "guess" (js/games/maths/guess.js): generators per block, each call makes a task with fresh numbers.
import { R, gcd, frac } from '../../../games/maths/kit.js';
import { parse, evaluate } from '../../../math/expr.js';

/* An entry of G: name: [generator, truth].
   generator → { q: German question (all numbers of the task are in it), need?: constants, u: unit, d: digits after the comma (or sig: 3),
     f: formula in LaTeX, c: the calculation as typed text (its value is the result), pre?: [[note, LaTeX]] lines before it,
     h: [[wrong calculation, what went wrong]], why: one sentence of intuition, r: range, deg?: angles in degrees, rel?: tolerance, plot? }
   truth(numbers read from q) → the result, worked out in another way; only verify() uses it.
   Range r: nothing = from 0; 'pct' = 0 to 100 %; { log: factor }; { from: smallest }; [min, max]. */

/* ---------------- numbers ---------------- */
const st = (a, b, s = 1) => +(s * R.int(Math.round(a / s), Math.round(b / s))).toFixed(6);
export const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const group = (s) => {
  const [a, b] = s.split('.');
  return (a.length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, '\u202f') : a) + (b ? `,${b}` : '');
};
/** German number for running text; very big and very small ones with a power of ten */
export const N = (v, d = 6) => {
  if (v && (Math.abs(v) >= 1e8 || Math.abs(v) < 1e-3)) {
    const [m, e] = v.toExponential(2).split('e');
    return `${+m === 1 ? '' : `${String(+m).replace('.', ',')} · `}10${[...String(+e)].map((x) => SUP[x]).join('')}`;
  }
  return group(String(+Math.abs(v).toFixed(d))).replace(/^/, v < 0 ? '−' : '');
};
export const sig = (v, n) => +v.toPrecision(n);
/** Franken: 27,5 → 27,50 */
export const fr = (v) => (Number.isInteger(v) ? N(v) : v.toFixed(2).replace('.', ','));
const toDeg = (a) => {
  if (!a || typeof a !== 'object') return a;
  const b = Array.isArray(a) ? a.map(toDeg) : Object.fromEntries(Object.entries(a).map(([k, v]) => [k, toDeg(v)])),
    K = { t: 'num', v: Math.PI / 180 };
  if (b.t === 'fn' && ['sin', 'cos', 'tan'].includes(b.n)) b.args = [{ t: 'bin', op: '*', a: b.args[0], b: K }];
  return b.t === 'fn' && /^(arc|a)(sin|cos|tan)$/.test(b.n) ? { t: 'bin', op: '/', a: b, b: K } : b;
};
export const val = (src, deg) => evaluate(deg ? toDeg(parse(src)) : parse(src));
export const tolOf = (t) => Math.max(t.sig ? 0 : 0.55 * 10 ** -t.d, (t.rel ?? 0.005) * Math.abs(t.v));
export const near = (x, v, t) =>
  Math.abs(x - v) <= Math.max(t.sig ? 0 : 0.55 * 10 ** -t.d, (t.rel < 0.001 && t.rel ? t.rel : 0.005) * Math.abs(v));

/* ---------------- the slider's range: the result sits somewhere else every time ---------------- */
export const nice = (x, list, up) => {
  const p = 10 ** Math.floor(Math.log10(x) + 1e-9),
    l = [...list, 10];
  return +((up ? l.find((k) => k * p >= x * (1 - 1e-9)) : [...l].reverse().find((k) => k * p <= x * (1 + 1e-9))) * p).toPrecision(3);
};
export const LIN = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8],
  LOG = [1, 2, 5];
export const place = (t) => (t.log ? Math.log(t.v / t.min) / Math.log(t.max / t.min) : (t.v - t.min) / (t.max - t.min));
function range(r, v) {
  const pos = 0.2 + 0.6 * Math.random();
  if (r === 'pct') return v < 1 ? { min: 0.01, max: 100, log: true } : v < 8 ? { min: 0.1, max: 100, log: true } : { min: 0, max: 100 };
  if (Array.isArray(r)) return { min: r[0], max: r[1] };
  if (r?.log) return { min: nice(v / r.log ** pos, LOG), max: nice(v * r.log ** (1 - pos), LOG, true), log: true };
  const from = r?.from || 0;
  return { min: from, max: +(from + nice((v - from) / pos, LIN, true)).toFixed(9) };
}
function build(k, g) {
  for (let n = 0; n < 400; n++) {
    const o = g();
    if (!o) continue;
    const { r, h: hints = [], ...t } = { k, d: 0, ...o };
    t.v = val(t.c, t.deg);
    for (const x of ['q', 'need', 'why']) t[x] = t[x]?.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f');
    t.q = t.q.replace(/(\d) (?=(?:%|°C|Fr|km|kWh|[kmcMµn]?[mgJWNVAsΩhlFTC](?![a-zäöü])))/g, '$1\u00a0');
    Object.assign(t, range(r, t.v));
    if (!(place(t) > 0.08 && place(t) < 0.92)) continue;
    t.hints = hints
      .map(([c, say]) => [val(c, t.deg), say])
      .filter(([x], i, all) => Number.isFinite(x) && Math.abs(x - t.v) > 2.2 * tolOf(t) && !all.slice(0, i).some(([y]) => near(x, y, t)));
    return t;
  }
  throw new Error(`no task for ${k}`);
}

const GR = '$g = 9{,}81\\,\\text{m/s}^2$',
  CC = '$c = 3{,}00\\cdot 10^{8}\\,\\text{m/s}$',
  HP = '$h = 6{,}63\\cdot 10^{-34}\\,\\text{Js}$',
  EC = '$e = 1{,}60\\cdot 10^{-19}\\,\\text{C}$',
  ME = '$m_e = 9{,}11\\cdot 10^{-31}\\,\\text{kg}$',
  CW = '$c_W = 4{,}18\\,\\text{kJ/(kg·K)}$',
  KC = '$k = 8{,}99\\cdot 10^{9}\\,\\text{N·m}^2/\\text{C}^2$',
  MU = '$\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\text{Vs/(Am)}$';
export const KMH = 'Rechne zuerst km/h in m/s um: durch 3,6 teilen.',
  KELVIN = 'Hier brauchst du Kelvin: Rechne zu den °C zuerst 273 dazu.';
const vec = (...v) => `\\begin{pmatrix}${v.join('\\\\')}\\end{pmatrix}`;
const sum = (l) => l.reduce((a, b) => a + b, 0);
/** numerical integral, for the truths */
const integ = (f, a, b, n = 4000) => {
  let s = 0;
  for (let i = 0; i < n; i++) s += f(a + ((i + 0.5) * (b - a)) / n);
  return (s * (b - a)) / n;
};
export const best = (f, a, b) => {
  let m = -Infinity;
  for (let i = 0; i <= 20000; i++) m = Math.max(m, f(a + ((b - a) * i) / 20000));
  return m;
};
const rad = (a) => (a * Math.PI) / 180;

export const G = {
  /* ---------------- money ---------------- */
  compound: [
    () => {
      const K = st(1000, 5000, 500),
        n = st(12, 40),
        p = st(1.5, 6, 0.5),
        q = +(1 + p / 100).toFixed(4);
      return {
        q: `${N(K)} Franken liegen ${n} Jahre lang zu ${N(p)} % Zins, mit Zinseszins. Wie viel ist es am Ende?`,
        u: 'Fr.',
        rel: 0.0006,
        r: { from: K },
        f: 'K_n = K_0\\cdot q^n',
        c: `${K}*${q}^${n}`,
        h: [
          [`${K}*(1+${n}*${p}/100)`, 'Das ist ohne Zinseszins gerechnet. Auch die Zinsen tragen Zins: Rechne jedes Jahr mal $q$.'],
          [`${K}*${q}`, 'Das ist der Betrag nach einem Jahr.'],
          [`${K}*${q}^${n}-${K}`, 'Das ist nur der Zins. Gefragt ist das ganze Guthaben.'],
          [`${K}*(1+${p})^${n}`, `${N(p)} % heisst ${N(p / 100)}, nicht ${N(p)}. Der Zinsfaktor ist $1+\\frac{p}{100}$.`],
          [`${K}*${q}^${n - 1}`, 'Das ist ein Jahr zu wenig.'],
        ],
        why: 'Exponentielles Wachstum wird am Anfang überschätzt und auf lange Sicht unterschätzt.',
      };
    },
    ([K, n, p]) => {
      for (; n--; ) K += (K * p) / 100;
      return K;
    },
  ],
  simpleInterest: [
    () => {
      const K = st(2000, 9000, 500),
        p = st(0.5, 2.5, 0.25),
        k = R.pick([3, 4, 5, 7, 8, 9]);
      return {
        q: `Du legst ${N(K)} Franken zu ${N(p)} % pro Jahr an und hebst alles nach ${k} Monaten wieder ab. Wie viel Zins bekommst du?`,
        u: 'Fr.',
        d: 2,
        f: 'Z = K_0\\cdot i\\cdot\\frac{k}{12}',
        c: `${K}*${p}/100*${k}/12`,
        h: [
          [`${K}*${p}/100`, 'Das ist der Zins für ein ganzes Jahr. Nimm davon nur den Anteil der Monate.'],
          [`${K}*${p}/100*${k}`, 'Das wäre der Zins für so viele Jahre. Es sind nur Monate.'],
          [`${K}*(1+${p}/100*${k}/12)`, 'Das ist das ganze Guthaben. Gefragt ist nur der Zins.'],
        ],
        why: 'Kurze Zeit und kleiner Zinssatz: Vom Kapital kommt nur ein winziger Bruchteil dazu.',
      };
    },
    ([K, p, k]) => {
      let z = 0;
      for (let i = 0; i < k; i++) z += (K * p) / 1200;
      return z;
    },
  ],
  doubleYears: [
    () => {
      const p = st(1, 7, 0.5),
        q = +(1 + p / 100).toFixed(3);
      return {
        q: `Ein Vermögen wächst jedes Jahr um ${N(p)} %. Nach wie vielen Jahren hat es sich verdoppelt?`,
        u: 'Jahre',
        d: 1,
        rel: 0.012,
        f: 'n = \\frac{\\ln 2}{\\ln q}',
        c: `ln(2)/ln(${q})`,
        h: [
          [`100/${p}`, 'Das wäre ohne Zinseszins. Mit Zinseszins geht es schneller.'],
          [`2/${q}`, 'Der Exponent ist gesucht: Löse $q^n = 2$ mit dem Logarithmus.'],
        ],
        why: `Faustregel: 70 geteilt durch den Prozentsatz. Hier also etwa ${N(70 / p, 0)}.`,
      };
    },
    ([p]) => {
      let k = 1,
        n = 0;
      while (k * (1 + p / 100) < 2) {
        k *= 1 + p / 100;
        n++;
      }
      return n + Math.log(2 / k) / Math.log1p(p / 100);
    },
  ],
  effective: [
    () => {
      const p = R.pick([9, 10, 11, 12, 13, 14, 15]),
        i = +(p / 1200).toFixed(6),
        K = st(1000, 4000, 500);
      return {
        q: `Bei einem Kredit über ${N(K)} Franken kommen jeden Monat ${N(p / 12, 4)} % Zins dazu, mit Zinseszins. Wie viel schuldest du nach 12 Monaten?`,
        u: 'Fr.',
        rel: 0.0006,
        r: { from: K },
        f: 'K = K_0\\cdot\\left(1+\\frac{i_{nom}}{m}\\right)^{m}',
        c: `${K}*(1+${+(p / 12).toFixed(4)}/100)^12`,
        h: [
          [`${K}*(1+${p}/100)`, 'Das ist zwölfmal der Monatszins ohne Zinseszins. Rechne hoch 12 statt mal 12.'],
          [`${K}*(1+${p}/1200)`, 'Das ist die Schuld nach einem Monat.'],
          [`${K}*(1+${p}/1200)^12-${K}`, 'Das ist nur der Zins. Gefragt ist die ganze Schuld.'],
        ],
        why: 'Der effektive Jahreszins ist immer höher als zwölfmal der Monatszins.',
      };
    },
    ([K, m]) => {
      for (let i = 0; i < 12; i++) K += (K * m) / 100;
      return K;
    },
  ],
  continuous: [
    () => {
      const K = st(1000, 6000, 1000),
        p = st(2, 8),
        n = st(8, 25);
      return {
        q: `${N(K)} Franken werden ${n} Jahre lang stetig zu ${p} % verzinst. Wie viel ist es am Ende?`,
        u: 'Fr.',
        rel: 0.0006,
        r: { from: K },
        f: 'K_n = K_0\\cdot e^{i\\cdot n}',
        c: `${K}*e^(${p / 100}*${n})`,
        h: [
          [`${K}*(1+${p}/100)^${n}`, 'Das ist mit jährlichem Zins gerechnet. Stetig heisst: $e^{i\\cdot n}$.'],
          [`${K}*(1+${n}*${p}/100)`, 'Das ist ganz ohne Zinseszins. Stetig heisst: $e^{i\\cdot n}$.'],
          [`${K}*e^(${p}/100)`, 'Im Exponenten fehlt noch die Anzahl Jahre.'],
        ],
        why: 'Stetige Verzinsung bringt nur wenig mehr als jährliche. Entscheidend sind Zinssatz und Zeit.',
      };
    },
    ([K, n, p]) => {
      const m = 1e6;
      return K * (1 + p / 100 / m) ** (m * n);
    },
  ],
  saving: [
    () => {
      const r = st(600, 6000, 300),
        n = st(10, 40, 5),
        p = st(2, 5),
        q = 1 + p / 100;
      return {
        q: `Du zahlst jeweils am Jahresende ${N(r)} Franken ein, ${n} Jahre lang, zu ${p} % Zins. Wie viel hast du direkt nach der letzten Einzahlung?`,
        u: 'Fr.',
        rel: 0.0006,
        r: { from: r * n * 0.5 },
        f: 'E = r\\cdot\\frac{q^n-1}{q-1}',
        c: `${r}*(${q}^${n}-1)/${p / 100}`,
        h: [
          [`${r}*${n}`, 'Das sind nur die Einzahlungen. Es fehlen die Zinsen.'],
          [`${r}*${n}*${q}^${n}`, 'So würde alles von Anfang an verzinst. Spätere Einzahlungen tragen aber weniger lang Zins.'],
          [`${r}*${q}*(${q}^${n}-1)/${p / 100}`, 'Das gilt für Einzahlungen am Jahresanfang (vorschüssig). Hier zahlst du am Jahresende.'],
          [`${r}*${q}^${n}`, 'Das ist nur eine einzige Einzahlung. Du zahlst jedes Jahr.'],
        ],
        why: `Eingezahlt hast du ${N(r * n)} Franken. Der Rest ist Zins und Zinseszins.`,
      };
    },
    ([r, n, p]) => {
      let K = 0;
      for (; n--; ) K = K * (1 + p / 100) + r;
      return K;
    },
  ],
  annuity: [
    () => {
      const S = st(200000, 800000, 50000),
        n = R.pick([15, 20, 25, 30]),
        p = st(1.5, 4, 0.5),
        q = +(1 + p / 100).toFixed(4);
      return {
        q: `Eine Hypothek von ${N(S)} Franken zu ${N(p)} % Zins wird in ${n} gleich grossen Jahresraten (Zins und Tilgung) zurückgezahlt. Wie hoch ist eine Rate?`,
        u: 'Fr.',
        rel: 0.0006,
        f: 'R = S_0\\cdot\\frac{q^n\\cdot i}{q^n-1}',
        c: `${S}*${q}^${n}*${+(p / 100).toFixed(4)}/(${q}^${n}-1)`,
        h: [
          [`${S}/${n}`, 'Das ist nur die Tilgung. Der Zins fehlt noch.'],
          [
            `${S}/${n}+${S}*${p}/100`,
            'Das ist die erste Rate bei Ratentilgung. Hier sind alle Raten gleich, und die Schuld sinkt mit der Zeit.',
          ],
          [`${S}*${q}^${n}/${n}`, 'So würde die ganze Schuld bis zum Schluss verzinst. Sie sinkt aber mit jeder Rate.'],
          [`${S}*${p}/100`, 'Das ist nur der Zins im ersten Jahr.'],
        ],
        why: 'Die Rate liegt über der reinen Tilgung, aber unter Tilgung plus Zins des ersten Jahres.',
      };
    },
    ([S, p, n]) => {
      let lo = 0,
        hi = S * 2;
      for (let i = 0; i < 80; i++) {
        const m = (lo + hi) / 2;
        let s = S;
        for (let j = 0; j < n; j++) s = s * (1 + p / 100) - m;
        if (s > 0) lo = m;
        else hi = m;
      }
      return lo;
    },
  ],
  crash: [
    () => {
      const K = st(1000, 9000, 1000),
        a = st(20, 60, 5),
        b = R.pick([a, a, a - 10, a + 10]);
      return {
        q: `Eine Aktie steht bei ${N(K)} Franken. Sie fällt um ${a} % und steigt danach um ${b} %. Wo steht sie jetzt?`,
        u: 'Fr.',
        rel: 0.0006,
        f: 'K = K_0\\cdot(1-r_1)\\cdot(1+r_2)',
        c: `${K}*${1 - a / 100}*${1 + b / 100}`,
        h: [
          [`${K}`, 'Die Prozente heben sich nicht auf: Die Zunahme bezieht sich auf den kleineren Kurs.'],
          [`${K}*(1+(${b}-${a})/100)`, 'Prozente darfst du nicht verrechnen: Die Zunahme bezieht sich auf den kleineren Kurs.'],
          [`${K}*${1 - a / 100}`, 'Das ist der Kurs nach dem Fall. Jetzt steigt er wieder.'],
        ],
        why: 'Nach einem Verlust braucht es prozentual mehr Gewinn, um wieder am Anfang zu sein.',
      };
    },
    ([K, a, b]) => {
      const low = K - (K * a) / 100;
      return low + (low * b) / 100;
    },
  ],
  volatility: [
    () => {
      const s = st(0.6, 2.4, 0.2);
      return {
        q: `Die Tagesrenditen einer Aktie haben die Standardabweichung ${N(s)} %. Ein Jahr hat 250 Handelstage. Wie gross ist die Volatilität pro Jahr?`,
        u: '%',
        d: 1,
        r: {},
        f: '\\sigma_{Jahr} = \\sigma_{Tag}\\cdot\\sqrt{m}',
        c: `${s}*sqrt(250)`,
        h: [[`${s}*250`, 'Schwankungen heben sich teilweise auf. Sie wachsen nur mit der Wurzel der Anzahl Tage.']],
        why: 'Zufällige Schwankungen wachsen mit der Wurzel der Zeit: viermal so lange, doppelt so grosse Streuung.',
      };
    },
    ([s, m]) => Math.sqrt(m * s * s),
  ],
  survive: [
    () => {
      const a = 98000 + R.int(0, 9) * 50,
        b = R.int(170, 184) * 500,
        z = R.int(90, 125) * 500,
        x = R.pick([
          [40, 65, a, b],
          [65, 85, b, z],
          [40, 85, a, z],
        ]);
      return {
        q: `Laut Sterbetafel leben von 100 000 Geborenen mit ${x[0]} Jahren noch ${N(x[2])} und mit ${x[1]} Jahren noch ${N(x[3])}. Wie wahrscheinlich ist es, dass eine ${x[0]}-jährige Person vor ${x[1]} stirbt?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: '{}_kq_x = \\frac{l_x-l_{x+k}}{l_x}',
        c: `(${x[2]}-${x[3]})/${x[2]}*100`,
        h: [
          [`${x[3]}/${x[2]}*100`, 'Das ist die Wahrscheinlichkeit zu überleben. Gefragt ist das Gegenereignis.'],
          [`(100000-${x[3]})/1000`, 'Die Person hat das erste Alter schon erreicht. Teile durch die, die dann noch leben.'],
        ],
        why: 'Bezugsgrösse sind nur die Menschen, die das erste Alter schon erreicht haben.',
      };
    },
    (n) => (1 - n[4] / n[2]) * 100,
  ],
  endowment: [
    () => {
      const C = st(50000, 200000, 50000),
        n = R.pick([10, 15, 20]),
        p = R.pick([1, 1.5, 2, 2.5]),
        a = 97000 + R.int(0, 8) * 100,
        b = 90000 - n * 300 + R.int(0, 8) * 100;
      return {
        q: `Eine Versicherung zahlt dir in ${n} Jahren ${N(C)} Franken, falls du dann noch lebst. Heute leben aus deinem Jahrgang ${N(a)} Personen, dann noch ${N(b)}. Der Zins ist ${N(p)} %. Was ist das heute wert?`,
        u: 'Fr.',
        rel: 0.0006,
        r: { from: C / 5 },
        f: 'C\\cdot v^n\\cdot\\frac{l_{x+n}}{l_x}',
        pre: [['Abzinsfaktor', `v = \\frac{1}{1+i} = \\frac{1}{${String(1 + p / 100).replace('.', '{,}')}}`]],
        c: `${C}/${+(1 + p / 100).toFixed(4)}^${n}*${b}/${a}`,
        h: [
          [`${C}*${b}/${a}`, 'Der Zins fehlt: Geld in der Zukunft ist heute weniger wert. Zinse ab.'],
          [`${C}/${+(1 + p / 100).toFixed(4)}^${n}`, 'Du hast nur abgezinst. Multipliziere noch mit der Überlebenswahrscheinlichkeit.'],
          [`${C}*${+(1 + p / 100).toFixed(4)}^${n}*${b}/${a}`, 'Du hast aufgezinst. Für den Wert heute teilst du durch $q^n$.'],
        ],
        why: 'Zwei Gründe machen es billiger: Das Geld trägt bis dann Zins, und nicht alle leben dann noch.',
      };
    },
    ([n, C, a, b, p]) => {
      let v = (C * b) / a;
      for (; n--; ) v /= 1 + p / 100;
      return v;
    },
  ],
  deathCover: [
    () => {
      const C = st(100000, 500000, 50000),
        qx = st(0.6, 4.8, 0.2),
        p = R.pick([1, 1.5, 2]);
      return {
        q: `Eine Versicherung zahlt ${N(C)} Franken Ende Jahr, falls du in diesem Jahr stirbst. Von 1000 Personen in deinem Alter sterben im Schnitt ${N(qx)} pro Jahr, der Zins ist ${N(p)} %. Wie hoch ist die faire Prämie?`,
        u: 'Fr.',
        r: { log: 100 },
        rel: 0.002,
        f: 'C\\cdot v\\cdot q_x',
        c: `${C}/${+(1 + p / 100).toFixed(4)}*${qx}/1000`,
        h: [
          [`${C}*${qx}/1000`, 'Fast. Bezahlt wird erst Ende Jahr: Zinse noch ein Jahr ab.'],
          [`${C}/${+(1 + p / 100).toFixed(4)}*${qx}/100`, 'Die Angabe ist pro 1000 Personen, nicht pro 100.'],
        ],
        why: 'Kleine Wahrscheinlichkeit mal grosser Betrag ergibt eine erstaunlich kleine Prämie.',
      };
    },
    ([C, , qx, p]) => {
      const pool = (C * qx) / (1 + p / 100);
      return pool / 1000;
    },
  ],
  breakEven: [
    () => {
      const x = st(12, 60),
        a = R.pick([12, 14, 16, 18]),
        b = R.pick([6, 7, 8, 9]),
        F = x * (a - b);
      return {
        q: `Das Hallenbad kostet ${a} Franken pro Eintritt. Mit einer Jahreskarte für ${N(F)} Franken kostet der Eintritt nur ${b} Franken. Ab wie vielen Besuchen kostet beides gleich viel?`,
        u: 'Besuche',
        rel: 0,
        f: `${a}\\,x = ${F} + ${b}\\,x`,
        c: `${F}/(${a}-${b})`,
        h: [
          [`${F}/${a}`, 'Auch mit der Karte zahlst du noch pro Eintritt. Rechne mit der Ersparnis pro Besuch.'],
          [`${F}/${b}`, 'Rechne mit der Ersparnis pro Besuch, also mit der Differenz der beiden Preise.'],
          [`${F}/(${a}+${b})`, 'Bringe $x$ auf eine Seite: Dabei wird abgezogen, nicht addiert.'],
        ],
        why: 'Jeder Besuch spart die Preisdifferenz. So oft muss sie in den Preis der Karte passen.',
      };
    },
    ([a, F, b]) => {
      let x = 0;
      while (a * x < F + b * x) x++;
      return x;
    },
  ],
  twoPrices: [
    () => {
      const x = st(3.5, 6, 0.5),
        y = st(1.5, 3, 0.5),
        a = R.int(3, 5),
        b = R.int(2, 6),
        c = a - 1,
        e = b + R.int(1, 3);
      if (x <= y || a * e === b * c) return null;
      const S = a * x + b * y,
        T = c * x + e * y,
        D = a * e - c * b;
      return {
        q: `${a} Kaffee und ${b} Gipfeli kosten ${fr(S)} Franken, ${c} Kaffee und ${e} Gipfeli kosten ${fr(T)} Franken. Was kostet ein Kaffee?`,
        u: 'Fr.',
        d: 2,
        rel: 0,
        r: [0, R.pick([8, 10, 12])],
        f: `${a}x+${b}y=${String(S).replace('.', '{,}')}\\;,\\;${c}x+${e}y=${String(T).replace('.', '{,}')}`,
        pre: [
          [
            `Erste Gleichung mal ${e} minus zweite Gleichung mal ${b}: $y$ fällt weg`,
            `${D}\\,x = ${e}\\cdot ${String(S).replace('.', '{,}')} - ${b}\\cdot ${String(T).replace('.', '{,}')}`,
          ],
        ],
        c: `(${e}*${S}-${b}*${T})/${D}`,
        h: [
          [`${y}`, 'Das ist der Preis eines Gipfeli. Gefragt ist der Kaffee.'],
          [`${S}/${a + b}`, 'Das ist der Durchschnitt pro Stück. Kaffee und Gipfeli kosten nicht gleich viel.'],
        ],
        why: 'Zwei Unbekannte brauchen zwei Gleichungen. Beim Abziehen fällt eine davon weg.',
      };
    },
    ([a, b, S, c, e, T]) => {
      for (let x = 0; x < 15; x += 0.05) {
        const y = (S - a * x) / b;
        if (Math.abs(c * x + e * y - T) < 1e-6) return x;
      }
      return NaN;
    },
  ],
  profit: [
    () => {
      const x = R.int(10, 30),
        y = R.int(10, 40),
        k1 = R.int(3, 9) * 10,
        k2 = k1 - 10,
        A = x + y,
        B = 2 * x + y;
      return {
        q: `Eine Schreinerei baut Tische und Stühle. Pro Woche schafft sie höchstens ${A} Stück. Ein Tisch braucht 2 Bretter, ein Stuhl 1 Brett, vorhanden sind ${B} Bretter. Gewinn: ${k1} Franken pro Tisch, ${k2} Franken pro Stuhl. Wie hoch ist der grösste Gewinn?`,
        u: 'Fr.',
        rel: 0,
        f: 'x+y\\le ' + A + '\\;,\\;2x+y\\le ' + B,
        pre: [['Ecke, wo beide Grenzen gleichzeitig erreicht sind', `x = ${B}-${A} = ${x},\\quad y = ${A}-${x} = ${y}`]],
        c: `${k1}*${x}+${k2}*${y}`,
        h: [
          [`${k1}*${B / 2}`, 'Das ist nur mit Tischen. Dann reichen die Bretter, aber es bleiben Plätze frei: Prüfe die Ecke mit Stühlen.'],
          [`${k2}*${A}`, 'Das ist nur mit Stühlen. Dann bleiben Bretter übrig: Prüfe die Ecke mit Tischen.'],
          [`${k1}*${A}`, 'So viele Tische gehen nicht: Dafür fehlen Bretter.'],
        ],
        why: 'Der grösste Gewinn liegt an einer Ecke des erlaubten Bereichs.',
      };
    },
    ([A, , , B, k1, k2]) => {
      let m = 0;
      for (let x = 0; x <= A; x++) for (let y = 0; x + y <= A && 2 * x + y <= B; y++) m = Math.max(m, k1 * x + k2 * y);
      return m;
    },
  ],

  /* ---------------- powers, logarithms, growth ---------------- */
  fold: [
    () => {
      const n = st(15, 41);
      return {
        q: `Ein Blatt Papier ist 0,1 mm dick. Stell dir vor, du faltest es ${n}-mal. Wie dick wird der Stapel?`,
        u: 'm',
        sig: 3,
        r: { log: 1e4 },
        f: 'd = d_0\\cdot 2^n',
        pre: [['0,1 mm in Meter', '0{,}1\\,\\text{mm} = 10^{-4}\\,\\text{m}']],
        c: `10^(-4)*2^${n}`,
        h: [
          [`10^(-4)*2*${n}`, 'Jedes Falten verdoppelt die Dicke: $2^n$, nicht $2\\cdot n$.'],
          [`10^(-4)*${n}^2`, 'Die Anzahl gehört in den Exponenten: $2^n$, nicht $n^2$.'],
          [`10^(-4)*2^${n}*1000`, 'Das ist in Millimetern. Gefragt sind Meter.'],
          [`10^(-4)*2^${n - 1}`, 'Einmal Falten fehlt noch.'],
        ],
        why: 'Zehnmal verdoppeln heisst etwa mal 1000. Darum explodiert der Wert so schnell.',
      };
    },
    ([d, n]) => {
      let x = d / 1000;
      for (; n--; ) x += x;
      return x;
    },
  ],
  foldsNeeded: [
    () => {
      const [w, km] = R.pick([
        ['zum Mond', 384000],
        ['zur Höhe des Matterhorns', 4.478],
        ['bis zur Raumstation ISS', 400],
        ['zur Sonne', 150000000],
        ['zur Höhe des Prime Tower in Zürich', 0.126],
        ['zur Höhe des Säntis', 2.502],
      ]);
      return {
        q: `Ein Blatt Papier ist 0,1 mm dick. Bis ${w} sind es ${N(km)} km. Wie oft müsstest du es falten, damit der Stapel so hoch ist?`,
        u: 'Mal',
        d: 1,
        rel: 0.006,
        f: 'n = \\frac{\\ln(s/d_0)}{\\ln 2}',
        pre: [
          [
            'Die Strecke in Millimetern',
            `s = ${String(sig(km * 1e6, 4) >= 1e6 ? `${String(+((km * 1e6) / 10 ** Math.floor(Math.log10(km * 1e6) + 1e-9)).toFixed(3)).replace('.', '{,}')}\\cdot 10^{${Math.floor(Math.log10(km * 1e6) + 1e-9)}}` : km * 1e6)}\\,\\text{mm}`,
          ],
        ],
        c: `ln(${km}*10^6/0.1)/ln(2)`,
        h: [
          [`ln(${km}/0.1)/ln(2)`, 'Die Einheiten passen nicht: Rechne km zuerst in mm um.'],
          [`log(${km}*10^6/0.1)`, 'Das ist der Zehnerlogarithmus. Du suchst die Zahl $n$ mit $2^n$, teile also durch $\\lg 2$.'],
          [`ln(${km}*10^6/0.1)`, 'Teile noch durch $\\ln 2$.'],
        ],
        why: 'Der Logarithmus zählt die Verdopplungen. Zehn Verdopplungen sind etwa ein Faktor 1000.',
      };
    },
    ([d, km]) => {
      let n = 0,
        x = d;
      const goal = km * 1e6;
      while (x * 2 <= goal) {
        x *= 2;
        n++;
      }
      return n + Math.log2(goal / x);
    },
  ],
  bacteria: [
    () => {
      const T = R.pick([15, 20, 30]),
        H = st(3, 9),
        A = R.pick([1, 10, 100]),
        n = (H * 60) / T;
      if (n < 8 || A * 2 ** n > 2e7) return null;
      return {
        q: `In der Kartoffelsuppe ${A === 1 ? 'ist 1 Bakterium' : `sind ${A} Bakterien`}. Sie verdoppeln sich alle ${T} Minuten. Wie viele sind es nach ${H} Stunden?`,
        u: 'Bakterien',
        sig: 3,
        r: { log: 1e4 },
        f: 'B(t) = A\\cdot 2^{t/T_2}',
        pre: [['Anzahl Verdopplungen', `n = \\frac{${H * 60}}{${T}} = ${n}`]],
        c: `${A}*2^${n}`,
        h: [
          [`${A}*2*${n}`, 'Jede Verdopplung ist ein Faktor 2: $2^n$, nicht $2\\cdot n$.'],
          [`${A}*2^${H}`, `Pro Stunde sind es ${60 / T} Verdopplungen, nicht eine.`],
          [`${A}*${n}^2`, 'Die Anzahl Verdopplungen gehört in den Exponenten: $2^n$.'],
        ],
        why: 'Lange passiert scheinbar wenig, dann geht es sehr schnell. Darum gehören Reste in den Kühlschrank.',
      };
    },
    ([A, T, H]) => {
      for (let t = T; t <= H * 60; t += T) A *= 2;
      return A;
    },
  ],
  growthTime: [
    () => {
      const A = st(2000, 9000, 500),
        p = st(2, 9),
        f = R.pick([1.5, 2, 3, 4]);
      return {
        q: `Eine Gemeinde hat ${N(A)} Einwohner und wächst jedes Jahr um ${p} %. Nach wie vielen Jahren sind es ${N(A * f)}?`,
        u: 'Jahre',
        d: 1,
        rel: 0.008,
        f: 'n = \\frac{\\ln(B/A)}{\\ln b}',
        c: `ln(${A * f}/${A})/ln(${1 + p / 100})`,
        h: [
          [
            `${(f - 1) * 100}/${p}`,
            `So wächst die Gemeinde jedes Jahr um gleich viele Personen. Die ${p} % beziehen sich aber auf immer mehr Einwohner.`,
          ],
          [`ln(${A * f}/${A})/${p / 100}`, 'Teile durch $\\ln b$ mit dem Wachstumsfaktor $b$, nicht durch den Prozentsatz.'],
        ],
        why: 'Das Wachstum bezieht sich jedes Jahr auf mehr Einwohner. Darum geht es schneller als in gleichen Schritten.',
      };
    },
    ([A, p, B]) => {
      let n = 0;
      while (A * (1 + p / 100) < B) {
        A *= 1 + p / 100;
        n++;
      }
      return n + Math.log(B / A) / Math.log(1 + p / 100);
    },
  ],
  caffeine: [
    () => {
      const A = st(80, 240, 20),
        T = R.pick([4, 5, 6]),
        t = st(6, 15);
      if (t === T) return null;
      return {
        q: `Du trinkst Kaffee mit ${A} mg Koffein. Die Halbwertszeit im Körper ist ${T} Stunden. Wie viel ist nach ${t} Stunden noch da?`,
        u: 'mg',
        d: 1,
        r: [0, A],
        f: 'N(t) = N_0\\cdot\\left(\\frac12\\right)^{t/T_{1/2}}',
        c: `${A}*0.5^(${t}/${T})`,
        h: [
          [`${A}-${A}*0.5^(${t}/${T})`, 'So viel ist abgebaut. Gefragt ist, was noch da ist.'],
          [`${A}*0.5^${t}`, 'Der Exponent ist die Anzahl Halbwertszeiten, also $t/T_{1/2}$.'],
          [`${A}/2`, 'Das ist der Wert nach einer einzigen Halbwertszeit.'],
          [`${A}*0.5^(${T}/${t})`, 'Im Exponenten steht die Zeit oben und die Halbwertszeit unten.'],
        ],
        why: 'Nach zwei Halbwertszeiten ist noch ein Viertel da, nicht null.',
      };
    },
    ([A, T, t]) => {
      const s = 0.001,
        k = Math.log(2) / T;
      for (let x = 0; x < t; x += s) A -= A * k * s * (1 - (k * s) / 2);
      return A;
    },
  ],
  carbon: [
    () => {
      const p = R.pick([12, 15, 20, 30, 35, 40, 60, 70, 80, 85]);
      return {
        q: `In einem Knochen ist noch ${p} % des ursprünglichen C-14 vorhanden. Die Halbwertszeit ist 5730 Jahre. Wie alt ist der Knochen?`,
        u: 'Jahre',
        sig: 3,
        r: {},
        f: 't = T_{1/2}\\cdot\\log_2\\!\\left(\\frac{N_0}{N}\\right)',
        c: `5730*ln(100/${p})/ln(2)`,
        h: [
          [`5730*2*(100-${p})/100`, 'So nimmt der Bestand in gleichen Schritten ab. Er halbiert sich aber alle 5730 Jahre.'],
          [`5730*ln(100/${100 - p})/ln(2)`, 'Du hast mit dem Anteil gerechnet, der schon zerfallen ist.'],
          [`5730*ln(100/${p})`, 'Teile noch durch $\\ln 2$.'],
        ],
        why: 'Die ersten 50 % brauchen eine Halbwertszeit, die nächsten 25 % noch einmal gleich lang.',
      };
    },
    ([p]) => {
      let lo = 0,
        hi = 1e5;
      for (let i = 0; i < 60; i++) {
        const m = (lo + hi) / 2;
        if (0.5 ** (m / 5730) > p / 100) lo = m;
        else hi = m;
      }
      return lo;
    },
  ],
  shield: [
    () => {
      const D = R.pick([1.2, 1.3, 1.5, 6, 7]),
        m = D > 5 ? 'Beton' : 'Blei',
        p = R.pick([1, 2, 5, 10, 20, 0.1]);
      return {
        q: `Eine Schicht von ${N(D)} cm ${m} halbiert eine Gammastrahlung. Wie dick muss die Schicht sein, damit nur noch ${N(p)} % durchkommt?`,
        u: 'cm',
        d: 1,
        f: 'I(d) = I_0\\cdot\\left(\\frac12\\right)^{d/d_{1/2}}',
        c: `${D}*ln(100/${p})/ln(2)`,
        h: [
          [`${D}*50/${p}`, 'So rechnest du mit gleichen Schritten. Jede Schicht halbiert aber, was noch übrig ist.'],
          [`${D}*2*(100-${p})/100`, 'Zwei Schichten lassen noch ein Viertel durch, nicht null.'],
          [`${D}*ln(100/${p})`, 'Teile noch durch $\\ln 2$.'],
        ],
        why: 'Sieben Halbwertsschichten lassen etwa 1 % durch, zehn etwa ein Tausendstel. Ganz null wird es nie.',
      };
    },
    ([D, p]) => {
      let x = 0,
        I = 100;
      while (I > p) {
        I *= 0.5 ** 0.001;
        x += 0.001;
      }
      return (x - 0.0005) * D;
    },
  ],
  hair: [
    () => {
      const v = st(10, 18);
      return {
        q: `Haare wachsen etwa ${v} cm pro Jahr. Wie viele Nanometer sind das pro Sekunde?`,
        u: 'nm/s',
        d: 1,
        rel: 0.012,
        r: { log: 1000 },
        f: 'v = \\frac{\\Delta s}{\\Delta t}',
        pre: [
          ['Strecke in Nanometern', `${v}\\,\\text{cm} = ${v}\\cdot 10^{7}\\,\\text{nm}`],
          ['Ein Jahr in Sekunden', '365\\cdot 24\\cdot 3600\\,\\text{s}'],
        ],
        c: `${v}*10^7/(365*24*3600)`,
        h: [
          [`${v}*10^7/(365*24*60)`, 'Das ist pro Minute.'],
          [`${v}*10^7/(365*3600)`, 'Ein Tag hat 24 Stunden: Dieser Faktor fehlt.'],
        ],
        why: 'Ein Atom ist etwa 0,1 nm gross: Dein Haar wächst jede Sekunde um viele Atomschichten.',
      };
    },
    ([v]) => (v / 100 / 31536000) * 1e9,
  ],
  lightYear: [
    () => {
      const [s, y] = R.pick([
        ['Proxima Centauri', 4.2],
        ['Sirius', 8.6],
        ['Wega', 25],
        ['Arktur', 37],
        ['Beteigeuze', 550],
        ['Polarstern', 430],
      ]);
      return {
        q: `Das Licht vom Stern ${s} ist ${N(y)} Jahre zu uns unterwegs. Es legt 300 000 km pro Sekunde zurück. Wie viele Kilometer sind das?`,
        u: 'km',
        sig: 3,
        r: { log: 1e6 },
        rel: 0.008,
        f: 's = c\\cdot t',
        pre: [['Zeit in Sekunden', `t = ${N(y).replace(',', '{,}')}\\cdot 365\\cdot 24\\cdot 3600\\,\\text{s}`]],
        c: `300000*${y}*365*24*3600`,
        h: [
          [`300000*${y}*365*24*60`, 'Eine Stunde hat 3600 Sekunden, nicht 60.'],
          [`300000*${y}*365*24`, 'Du hast die Zeit in Stunden. Es braucht Sekunden.'],
          [`300000*${y}`, 'Rechne die Jahre zuerst in Sekunden um.'],
        ],
        why: 'Ein Lichtjahr sind rund $10^{13}$ km, also zehn Billionen Kilometer.',
      };
    },
    ([y, c]) => y * 8760 * 60 * 60 * c,
  ],
  rain: [
    () => {
      const r = st(3, 45),
        A = st(80, 240, 10);
      return {
        q: `Bei einem Gewitter fallen ${r} mm Regen auf ein Hausdach von ${A} m². Wie viele Liter sind das?`,
        u: 'l',
        rel: 0.003,
        r: { log: 300 },
        f: 'V = A\\cdot h',
        pre: [
          [
            'Höhe in Metern, und ein Kubikmeter hat 1000 Liter',
            `h = \\frac{${r}}{1000}\\,\\text{m},\\quad 1\\,\\text{m}^3 = 1000\\,\\text{l}`,
          ],
        ],
        c: `${A}*${r}/1000*1000`,
        h: [],
        why: 'Ein Millimeter Regen ist genau ein Liter pro Quadratmeter.',
      };
    },
    ([r, A]) => A * 100 * (r / 100),
  ],

  /* ---------------- Fermi ---------------- */
  heart: [
    () => {
      const p = st(60, 80, 5),
        y = st(16, 85);
      return {
        q: `Ein Herz schlägt etwa ${p}-mal pro Minute. Wie viele Millionen Schläge sind es bis zum ${y}. Geburtstag?`,
        u: 'Mio.',
        r: { log: 1000 },
        rel: 0.01,
        f: 'N = \\text{Schläge pro Minute}\\cdot\\text{Minuten}',
        c: `${p}*60*24*365*${y}/10^6`,
        h: [
          [`${p}*60*365*${y}/10^6`, 'Ein Tag hat 24 Stunden: Dieser Faktor fehlt.'],
          [`${p}*24*365*${y}/10^6`, 'Eine Stunde hat 60 Minuten: Dieser Faktor fehlt.'],
          [`${p}*3600*24*365*${y}/10^6`, 'Die Schläge sind pro Minute angegeben, nicht pro Sekunde.'],
        ],
        why: 'Ein Jahr hat rund eine halbe Million Minuten. Damit schätzt du solche Fragen im Kopf.',
      };
    },
    ([p, y]) => (p * 525600 * y) / 1e6,
  ],
  tuners: [
    () => {
      const [s, E] = R.pick([
          ['Zürich', 440000],
          ['Genf', 200000],
          ['Basel', 180000],
          ['Bern', 135000],
          ['Lausanne', 140000],
        ]),
        a = R.pick([10, 20, 25]);
      return {
        q: `Wie viele Klavierstimmer braucht ${s}? Annahmen: ${N(E)} Einwohner, 2 pro Haushalt, jeder ${a}. Haushalt hat ein Klavier, 1 Stimmung pro Jahr. Eine Person schafft 800 Stimmungen pro Jahr.`,
        u: 'Personen',
        d: 1,
        r: { log: 1000 },
        f: 'N = \\frac{\\text{Stimmungen pro Jahr}}{\\text{Stimmungen pro Person}}',
        c: `${E}/2/${a}/800`,
        h: [
          [`${E}/${a}/800`, 'Es zählen Haushalte, nicht Personen: Teile noch durch 2.'],
          [`${E}/2/800`, `Nur jeder ${a}. Haushalt hat ein Klavier.`],
          [`${E}/2/${a}`, 'So viele Klaviere gibt es. Eine Person stimmt aber viele davon.'],
        ],
        why: 'Bei Fermi-Fragen zählt die Grössenordnung. Zu hohe und zu tiefe Annahmen gleichen sich oft aus.',
      };
    },
    ([E, h, a, , s]) => {
      const pianos = E / (h * a);
      return pianos / s;
    },
  ],
  coffee: [
    () => {
      const E = R.pick([8.8, 9, 9.1]),
        p = st(50, 75, 5),
        k = st(2, 4),
        g = R.pick([7, 8, 10]);
      return {
        q: `Wie viel Kaffeepulver braucht die Schweiz pro Tag? Annahmen: ${N(E)} Mio. Einwohner, ${p} % trinken Kaffee, je ${k} Tassen, pro Tasse ${g} g.`,
        u: 't',
        rel: 0.01,
        r: { log: 1000 },
        f: 'm = N\\cdot\\text{Anteil}\\cdot\\text{Tassen}\\cdot m_1',
        pre: [['Eine Tonne hat eine Million Gramm', '1\\,\\text{t} = 10^{6}\\,\\text{g}']],
        c: `${E}*10^6*${p / 100}*${k}*${g}/10^6`,
        h: [
          [`${E}*${k}*${g}`, `Nur ${p} % trinken Kaffee.`],
          [`${E}*${p / 100}*${g}`, 'Du hast nur eine Tasse pro Person gerechnet.'],
        ],
        why: 'Die Millionen Einwohner und die Millionen Gramm pro Tonne kürzen sich weg.',
      };
    },
    ([E, p, k, g]) => (((E * 1e6 * p) / 100) * k * (g / 1000)) / 1000,
  ],
  phoneTime: [
    () => {
      const m = st(90, 260, 10),
        y = R.pick([50, 60, 70]);
      return {
        q: `Jemand schaut jeden Tag ${m} Minuten aufs Handy, ${y} Jahre lang. Wie viele volle Jahre (Tag und Nacht) ergibt das?`,
        u: 'Jahre',
        d: 1,
        r: { log: 100 },
        f: 't = \\text{Anteil am Tag}\\cdot\\text{Jahre}',
        c: `${m}/(24*60)*${y}`,
        h: [
          [`${m}/60*${y}/12`, 'Ein Tag hat 24 Stunden, nicht 12.'],
          [`${m}/60*${y}`, 'Das sind Stunden pro Tag mal Jahre. Teile noch durch 24.'],
        ],
        why: 'Der Anteil am Tag ist auch der Anteil am Leben.',
      };
    },
    ([m, y]) => (m * 365 * y) / 60 / 8760,
  ],

  /* ---------------- chance ---------------- */
  sixAtLeast: [
    () => {
      const n = st(2, 12);
      return {
        q: `Du würfelst ${n}-mal. Wie gross ist die Wahrscheinlichkeit für mindestens eine Sechs?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P(A) = 1-P(\\bar A)',
        c: `(1-(5/6)^${n})*100`,
        h: [
          [`${n}/6*100`, 'So zählst du Würfe mit mehreren Sechsen doppelt. Rechne mit dem Gegenereignis «keine Sechs».'],
          [`(5/6)^${n}*100`, 'Das ist die Wahrscheinlichkeit für keine Sechs. Es fehlt «1 minus».'],
          [`(1-(1/6)^${n})*100`, 'Das Gegenereignis ist «kein einziges Mal eine Sechs», also $\\left(\\frac56\\right)^n$.'],
          [`(1/6)^${n}*100`, 'Das ist die Wahrscheinlichkeit für lauter Sechsen.'],
        ],
        why: 'Bei «mindestens ein» ist das Gegenereignis fast immer der kürzeste Weg.',
      };
    },
    ([n]) => {
      let none = 1;
      for (; n--; ) none -= none / 6;
      return 100 - none * 100;
    },
  ],
  months: [
    () => {
      const n = st(3, 7),
        top = Array.from({ length: n }, (_, i) => 12 - i).join('*');
      return {
        q: `${n} Personen sitzen am Tisch. Alle 12 Geburtsmonate sind gleich wahrscheinlich. Wie wahrscheinlich ist es, dass mindestens zwei im selben Monat Geburtstag haben?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P(A) = 1-P(\\text{alle verschieden})',
        c: `(1-${top}/12^${n})*100`,
        h: [
          [`${top}/12^${n}*100`, 'Das ist die Wahrscheinlichkeit, dass alle verschieden sind. Es fehlt «1 minus».'],
          [`${n}/12*100`, 'Es zählen alle Paare am Tisch, nicht nur die Personen.'],
          [`(1-(11/12)^${n - 1})*100`, 'So vergleichst du alle nur mit dir. Auch die anderen können untereinander zusammenfallen.'],
        ],
        why: `${n} Personen bilden schon ${(n * (n - 1)) / 2} Paare. Darum kommt es so oft vor.`,
      };
    },
    ([n]) => {
      const go = (used, k) => (k === n ? 1 : ((12 - used) / 12) * go(used + 1, k + 1));
      return 100 * (1 - go(0, 0));
    },
  ],
  test: [
    () => {
      const p = R.pick([0.5, 1, 2, 3, 5]),
        s = R.pick([90, 95, 98, 99]),
        f = R.pick([2, 3, 4, 5, 8]);
      return {
        q: `${N(p)} % der Leute haben eine Krankheit. Ein Test erkennt ${s} % der Kranken. Er schlägt aber auch bei ${f} % der Gesunden an. Dein Test ist positiv. Wie wahrscheinlich bist du krank?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P_T(K) = \\frac{P(K)\\cdot P_K(T)}{P(T)}',
        pre: [
          [
            'Alle positiven Tests: Kranke und Gesunde',
            `P(T) = ${`${p / 100}\\cdot ${s / 100} + ${+(1 - p / 100).toFixed(3)}\\cdot ${f / 100}`.replace(/\./g, '{,}')}`,
          ],
        ],
        c: `${p / 100}*${s / 100}/(${p / 100}*${s / 100}+${+(1 - p / 100).toFixed(3)}*${f / 100})*100`,
        h: [
          [`${s}`, 'Das ist die Wahrscheinlichkeit für einen positiven Test, wenn man krank ist. Gefragt ist es umgekehrt.'],
          [`100-${f}`, 'So lässt du weg, wie selten die Krankheit ist. Stell dir 1000 Leute vor und zähle.'],
          [`${p}*${s}/100`, 'Das ist der Anteil «krank und positiv» an allen. Teile noch durch den Anteil aller positiven Tests.'],
          [`${p}*${s}/100+(100-${p})*${f}/100`, 'Das ist der Anteil aller positiven Tests. Wie viele davon sind krank?'],
        ],
        why: 'Bei einer seltenen Krankheit kommen viele positive Tests von den vielen Gesunden.',
      };
    },
    ([p, s, f]) => {
      const ill = (1e6 * p) / 100,
        tp = (ill * s) / 100,
        fp = ((1e6 - ill) * f) / 100;
      return (tp / (tp + fp)) * 100;
    },
  ],
  totalP: [
    () => {
      const a = st(20, 80, 10),
        x = st(55, 95, 5),
        y = st(5, 50, 5);
      return {
        q: `An ${a} % der Tage regnet es. Bei Regen kommt dein Bus mit ${x} % Wahrscheinlichkeit zu spät, sonst mit ${y} %. Wie wahrscheinlich ist er an einem beliebigen Tag zu spät?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P(A) = P(B)\\cdot P_B(A)+P(\\bar B)\\cdot P_{\\bar B}(A)',
        c: `(${a / 100}*${x / 100}+${+(1 - a / 100).toFixed(2)}*${y / 100})*100`,
        h: [
          [`(${x}+${y})/2`, 'Das wäre der Mittelwert. Regen und kein Regen sind aber nicht gleich häufig.'],
          [`${a}*${x}/100`, 'Das ist nur der Pfad mit Regen. Zähle den anderen Pfad dazu.'],
          [`${x}+${y}`, 'Multipliziere zuerst entlang jedes Pfades, dann addiere.'],
        ],
        why: 'Das Resultat liegt immer zwischen den beiden Werten, näher beim häufigeren Fall.',
      };
    },
    ([a, x, y]) => {
      let n = 0;
      for (let i = 0; i < 100; i++) n += i < a ? x : y;
      return n / 100;
    },
  ],
  urn: [
    () => {
      const [r, b] = R.shuffle(R.pick([true, false]) ? [st(3, 8), st(3, 9)] : [st(2, 3), st(8, 14)]),
        n = r + b;
      return {
        q: `In einer Schachtel sind ${r} dunkle und ${b} helle Pralinen. Du nimmst blind zwei heraus. Wie wahrscheinlich haben beide die gleiche Farbe?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P(E) = P(dd)+P(hh)',
        c: `(${r}*${r - 1}/(${n}*${n - 1})+${b}*${b - 1}/(${n}*${n - 1}))*100`,
        h: [
          [`((${r}/${n})^2+(${b}/${n})^2)*100`, 'So legst du die erste zurück. Beim zweiten Griff fehlt aber eine Praline.'],
          [`${r}/${n}*${r - 1}/${n - 1}*100`, 'Das ist nur «beide dunkel». Auch zwei helle zählen.'],
          [`${b}/${n}*${b - 1}/${n - 1}*100`, 'Das ist nur «beide hell». Auch zwei dunkle zählen.'],
          [
            `(1-(${r}/${n}*${r - 1}/${n - 1}+${b}/${n}*${b - 1}/${n - 1}))*100`,
            'Das ist «verschiedene Farben». Gefragt ist das Gegenereignis.',
          ],
        ],
        why: 'Ohne Zurücklegen sind gleiche Farben etwas seltener als verschiedene, wenn beide Sorten etwa gleich viele sind.',
      };
    },
    ([r, b]) => {
      let same = 0,
        all = 0;
      for (let i = 0; i < r + b; i++)
        for (let j = 0; j < r + b; j++)
          if (i !== j) {
            all++;
            same += i < r === j < r;
          }
      return (100 * same) / all;
    },
  ],
  diceSum: [
    () => {
      const s = st(4, 10),
        k = 6 - Math.abs(s - 7),
        w = Array.from({ length: 36 }, (_, i) => Math.floor(i / 6) + (i % 6) + 2).filter((x) => x >= s).length;
      return {
        q: `Du wirfst zwei Würfel. Wie wahrscheinlich ist die Augensumme mindestens ${s}?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P(E) = \\frac{\\text{günstige}}{\\text{mögliche}}',
        pre: [['Günstige Paare zählen, von 36 möglichen', `${w}\\text{ Paare}`]],
        c: `${w}/36*100`,
        h: [
          [`${13 - s}/11*100`, 'Die Summen 2 bis 12 sind nicht gleich wahrscheinlich. Zähle die 36 Paare.'],
          [`${k}/36*100`, `Das ist nur die Summe ${s} genau. «Mindestens» heisst: auch alle grösseren.`],
          [`${w - k}/36*100`, `Die Summe ${s} gehört bei «mindestens» dazu.`],
          [`(36-${w})/36*100`, 'Das ist das Gegenereignis.'],
        ],
        why: 'Mittlere Summen haben am meisten Paare. Die 7 ist die häufigste Summe.',
      };
    },
    ([s]) => {
      let n = 0;
      for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) n += a + b >= s;
      return (n / 36) * 100;
    },
  ],
  lotto: [
    () => {
      const [k, n] = R.pick([
          [6, 42],
          [5, 50],
          [6, 49],
          [5, 35],
          [6, 45],
          [4, 30],
          [5, 39],
        ]),
        top = Array.from({ length: k }, (_, i) => n - i).join('*');
      return {
        q: `Beim Lotto kreuzt du ${k} von ${n} Zahlen an. Wie viele verschiedene Tipps gibt es?`,
        u: 'Tipps',
        sig: 3,
        r: { log: 1e4 },
        f: '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}',
        c: `${top}/${k}!`,
        h: [
          [top, 'Die Reihenfolge der Kreuze spielt keine Rolle: Teile noch durch $k!$.'],
          [`${n}^${k}`, 'Keine Zahl darf doppelt vorkommen, und die Reihenfolge ist egal.'],
          [`${n}*${k}`, 'Für jedes Kreuz gibt es eine Auswahl: Diese Anzahlen werden multipliziert.'],
        ],
        why: 'Mit einem Tipp pro Woche wartest du im Schnitt Jahrhunderte auf den Hauptgewinn, oft noch viel länger.',
      };
    },
    ([k, n]) => {
      let row = [1];
      for (let i = 0; i < n; i++) row = [1, ...row.map((x, j) => x + (row[j + 1] || 0))];
      return row[k];
    },
  ],
  independent: [
    () => {
      const p = R.pick([90, 95, 98, 99]),
        n = st(5, 40, 5);
      return {
        q: `Eine Lichterkette hat ${n} Lämpchen in Reihe. Jedes hält die Saison mit ${p} % Wahrscheinlichkeit durch. Wie wahrscheinlich brennt die ganze Kette bis zum Schluss?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: 'P = p^n',
        c: `${p / 100}^${n}*100`,
        h: [
          [`${p}`, 'Das gilt für ein Lämpchen. Es müssen aber alle halten.'],
          [`(1-${p / 100}^${n})*100`, 'Das ist die Wahrscheinlichkeit, dass mindestens eines ausfällt.'],
          [`100-${n}*(100-${p})`, 'So zählst du Fälle mit mehreren Ausfällen mehrfach. Multipliziere die Wahrscheinlichkeiten.'],
        ],
        why: 'Viele fast sichere Dinge nacheinander sind zusammen gar nicht mehr sicher.',
      };
    },
    ([n, p]) => {
      let w = 100;
      for (; n--; ) w = (w * p) / 100;
      return w;
    },
  ],
  poll: [
    () => {
      const n = R.pick([200, 400, 500, 800, 1000, 1500, 2000]),
        p = R.pick([20, 30, 40, 45, 50, 55, 60, 70]);
      return {
        q: `Bei einer Umfrage sagen ${p} % von ${N(n)} zufällig Befragten Ja. Wie gross ist die Fehlerschranke (±) für 95 % Sicherheit?`,
        need: '$c = 1{,}96$',
        u: '%',
        d: 1,
        rel: 0.02,
        r: { log: 100 },
        f: 'c\\cdot\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}',
        c: `1.96*sqrt(${p / 100}*${+(1 - p / 100).toFixed(2)}/${n})*100`,
        h: [
          [`sqrt(${p / 100}*${1 - p / 100}/${n})*100`, 'Das ist der Standardfehler. Für 95 % Sicherheit noch mal 1,96.'],
          [`1.96*sqrt(${p / 100}*${1 - p / 100})/${n}*100`, 'Auch das $n$ steht unter der Wurzel.'],
          [`1.96*${p / 100}*${1 - p / 100}/${n}*100`, 'Es fehlt die Wurzel.'],
        ],
        why: 'Für eine halb so grosse Schranke brauchst du viermal so viele Leute.',
      };
    },
    ([p, n]) => 196 * Math.sqrt((p * (100 - p)) / 1e4 / n),
  ],

  /* ---------------- statistics ---------------- */
  meanOut: [
    () => {
      const n = R.pick([5, 6, 8]),
        l = Array.from({ length: n - 1 }, () => st(20, 40, 5)),
        x = st(150, 400, 50);
      return {
        q: `So viel Taschengeld bekommen ${n} Kinder pro Monat (in Franken): ${[...l, x].join(', ')}. Wie hoch ist der Mittelwert?`,
        u: 'Fr.',
        d: 1,
        r: [0, R.pick([100, 120, 150, 200])],
        f: '\\bar x = \\frac{x_1+x_2+\\dots+x_n}{n}',
        c: `(${[...l, x].join('+')})/${n}`,
        h: [
          [
            `${(() => {
              const s = [...l, x].sort((a, b) => a - b);
              return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
            })()}`,
            'Das ist der Median. Gefragt ist der Mittelwert: Summe durch Anzahl.',
          ],
          [`(${l.join('+')})/${n - 1}`, 'Der grosse Wert zählt auch dazu.'],
          [l.join('+') + `+${x}`, 'Das ist die Summe. Teile sie noch durch die Anzahl.'],
        ],
        why: 'Ein einziger Ausreisser zieht den Mittelwert hoch. Der Median bleibt fast, wo er ist.',
      };
    },
    ([, ...l]) => l.reduce((m, x, i) => m + (x - m) / (i + 1), 0),
  ],
  sd: [
    () => {
      const m = st(6, 14),
        dev = R.pick([
          [-4, -1, 0, 2, 3],
          [-3, -2, 0, 1, 4],
          [-5, -2, 1, 2, 4],
          [-2, -1, 0, 1, 2],
          [-6, -1, 1, 2, 4],
          [-3, 0, 0, 1, 2],
          [-5, -4, 1, 3, 5],
        ]),
        l = R.shuffle([...dev]).map((x) => x + m);
      const dd = l.map((x) => x - m);
      return {
        q: `Du misst an fünf Tagen die Wartezeit am Skilift (in Minuten): ${l.join(', ')}. Wie gross ist die Standardabweichung? Teile durch $n$.`,
        u: 'min',
        d: 2,
        f: '\\tilde s = \\sqrt{\\frac1n\\sum (x_i-\\bar x)^2}',
        pre: [
          ['Mittelwert', `\\bar x = ${m}`],
          ['Abweichungen vom Mittelwert', dd.join(',\\;')],
        ],
        c: `sqrt((${dd.map((x) => `${Math.abs(x)}^2`).join('+')})/5)`,
        h: [
          [`(${dd.map((x) => `${Math.abs(x)}^2`).join('+')})/5`, 'Das ist die Varianz. Es fehlt die Wurzel.'],
          [`sqrt((${dd.map((x) => `${Math.abs(x)}^2`).join('+')})/4)`, 'Du hast durch $n-1$ geteilt. Hier ist $n$ verlangt.'],
          [
            `(${dd.map((x) => Math.abs(x)).join('+')})/5`,
            'Das ist die mittlere Abweichung. Quadriere die Abweichungen und ziehe am Schluss die Wurzel.',
          ],
          [`sqrt(${dd.map((x) => `${Math.abs(x)}^2`).join('+')})`, 'Teile unter der Wurzel noch durch die Anzahl.'],
        ],
        why: 'Die Standardabweichung ist ungefähr der typische Abstand vom Mittelwert.',
      };
    },
    (l) => {
      const n = l.length;
      return Math.sqrt(sum(l.map((x) => x * x)) / n - (sum(l) / n) ** 2);
    },
  ],
  corr: [
    () => {
      const y = R.pick([
          [2, 5, 3, 7, 8],
          [4, 3, 6, 5, 7],
          [3, 7, 4, 8, 3],
          [6, 2, 5, 9, 3],
          [2, 6, 3, 4, 5],
          [5, 4, 8, 3, 10],
          [1, 6, 7, 4, 7],
          [4, 8, 2, 5, 6],
        ]),
        m = sum(y) / 5,
        a = y.map((v, i) => (i - 2) * (v - m)),
        S = +sum(a).toFixed(4),
        Q = +sum(y.map((v) => (v - m) ** 2)).toFixed(4);
      if (S <= 0) return null;
      return {
        q: `Fünf Leute lernen 1, 2, 3, 4 und 5 Stunden und lösen dann ${y.join(', ')} Aufgaben (in dieser Reihenfolge). Wie gross ist der Korrelationskoeffizient $r$?`,
        u: '',
        d: 2,
        r: [0, 1],
        f: 'r=\\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sqrt{\\sum (x_i-\\bar x)^2\\cdot\\sum (y_i-\\bar y)^2}}',
        pre: [
          ['Mittelwerte', `\\bar x = 3,\\quad\\bar y = ${String(m).replace('.', '{,}')}`],
          ['Summen', `\\sum (x_i-\\bar x)(y_i-\\bar y) = ${String(S).replace('.', '{,}')}`],
          ['', `\\sum (x_i-\\bar x)^2 = 10,\\;\\sum (y_i-\\bar y)^2 = ${String(Q).replace('.', '{,}')}`],
        ],
        c: `${S}/sqrt(10*${Q})`,
        h: [
          [`${S * S}/(10*${Q})`, 'Das ist $r^2$, das Bestimmtheitsmass. Ziehe noch die Wurzel.'],
          [`${S}/10`, 'Das ist die Steigung der Regressionsgeraden. Für $r$ teilst du durch $\\sqrt{10\\cdot\\sum (y_i-\\bar y)^2}$.'],
          [`${S}/(10*${Q})`, 'Unter dem Bruchstrich fehlt die Wurzel.'],
        ],
        why: 'Nahe bei 1 liegen die Punkte fast auf einer steigenden Geraden, nahe bei 0 gibt es keinen linearen Zusammenhang.',
      };
    },
    (n) => {
      const x = n.slice(0, 5),
        y = n.slice(5),
        S = (a, b) => 5 * sum(a.map((v, i) => v * b[i])) - sum(a) * sum(b);
      return S(x, y) / Math.sqrt(S(x, x) * S(y, y));
    },
  ],
  regress: [
    () => {
      const b = R.int(2, 12),
        e = R.pick([
          [1, -2, 1, 1, -1],
          [-1, 2, 0, -2, 1],
          [0, 3, -1, -3, 1],
          [2, -1, -2, 0, 1],
        ]),
        y = e.map((x, i) => 20 + b * (i + 1) + x),
        m = sum(y) / 5;
      return {
        q: `Ein Bäumchen ist nach 1, 2, 3, 4 und 5 Jahren ${y.join(', ')} cm hoch. Wie viele cm wächst es pro Jahr laut Regressionsgerade?`,
        u: 'cm',
        d: 1,
        f: 'b = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2}',
        pre: [
          ['Mittelwerte', `\\bar x = 3,\\quad\\bar y = ${String(m).replace('.', '{,}')}`],
          ['Abweichungen von $\\bar x$', '-2,\\;-1,\\;0,\\;1,\\;2'],
        ],
        c: `(-2*${y[0]}-1*${y[1]}+1*${y[3]}+2*${y[4]})/10`,
        h: [
          [`(${y[4]}-${y[0]})/4`, 'Das nimmt nur den ersten und den letzten Wert. Die Regressionsgerade berücksichtigt alle Punkte.'],
          [`(${y[4]}-${y[0]})/5`, 'Von Jahr 1 bis 5 sind es nur 4 Schritte. Und die Gerade berücksichtigt alle Punkte.'],
          [`${m}`, 'Das ist die mittlere Höhe. Gefragt ist die Steigung.'],
        ],
        why: 'Die Regressionsgerade gleicht Schwankungen aus. Einzelne Ausreisser zählen am Rand am stärksten.',
      };
    },
    (n) => {
      const x = n.slice(0, 5),
        y = n.slice(5, 10);
      let b = 0,
        a = 0;
      for (let k = 0; k < 40000; k++) {
        let ga = 0,
          gb = 0;
        x.forEach((v, i) => {
          const d = a + b * v - y[i];
          ga += d;
          gb += d * v;
        });
        a -= 0.02 * ga;
        b -= 0.02 * gb;
      }
      return b;
    },
  ],
  relFreq: [
    () => {
      const N0 = st(400, 1600, 100),
        p = st(12, 70),
        H = Math.round((N0 * p) / 100);
      return {
        q: `Von ${N(N0)} Schülerinnen und Schülern kommen ${H} mit dem Velo. Wie gross wird dieses Stück im Kreisdiagramm?`,
        u: '°',
        d: 1,
        r: [0, 360],
        f: '\\alpha = \\frac{H}{n}\\cdot 360^\\circ',
        c: `${H}/${N0}*360`,
        h: [
          [`${H}/${N0}*100`, 'Das sind Prozent. Der ganze Kreis hat 360°.'],
          [`${H}/${N0}*180`, 'Ein ganzer Kreis hat 360°, nicht 180°.'],
          [`(1-${H}/${N0})*360`, 'Das ist das Stück der anderen.'],
        ],
        why: 'Ein Prozent ist im Kreisdiagramm 3,6° breit.',
      };
    },
    ([n, H]) => 360 - (360 * (n - H)) / n,
  ],

  /* ---------------- geometry ---------------- */
  shortcut: [
    () => {
      const a = st(80, 400, 20),
        b = st(80, 400, 20);
      return {
        q: `Ein Park ist rechteckig, ${a} m lang und ${b} m breit. Statt aussen herum gehst du quer von Ecke zu Ecke. Wie viele Meter sparst du?`,
        u: 'm',
        rel: 0.01,
        f: '\\text{gespart} = a+b-\\sqrt{a^2+b^2}',
        c: `${a}+${b}-sqrt(${a}^2+${b}^2)`,
        h: [
          [`sqrt(${a}^2+${b}^2)`, 'Das ist der Weg quer durch den Park. Gefragt ist, wie viel du sparst.'],
          [`${a}+${b}`, 'Das ist der Weg aussen herum. Zieh den direkten Weg ab.'],
          [`${a}+${b}-sqrt(${a}+${b})`, 'Unter der Wurzel stehen die Quadrate der Seiten.'],
        ],
        why: 'Die Diagonale ist immer kürzer als beide Seiten zusammen, aber länger als jede einzelne.',
      };
    },
    ([a, b]) => {
      let lo = 0,
        hi = a + b;
      for (let i = 0; i < 80; i++) {
        const m = (lo + hi) / 2;
        if (m * m < a * a + b * b) lo = m;
        else hi = m;
      }
      return a + b - lo;
    },
  ],
  horizon: [
    () => {
      const [s, hh] = R.pick([
          ['am Strand (Augenhöhe', 1.7],
          ['auf einem Sprungturm (Augenhöhe', 11.7],
          ['auf einem Leuchtturm (Augenhöhe', 45],
          ['auf einem Hügel (Augenhöhe', 120],
          ['auf einer Klippe (Augenhöhe', 80],
          ['auf einem Berg am Meer (Augenhöhe', 1000],
        ]),
        km = hh / 1000;
      return {
        q: `Du stehst ${s} ${N(hh)} m) und schaust übers Meer. Der Erdradius ist 6370 km. Wie weit entfernt ist der Horizont?`,
        u: 'km',
        d: 1,
        r: { log: 100 },
        f: 's = \\sqrt{(R+h)^2-R^2}',
        pre: [['Die Sichtlinie berührt die Erde: Dort ist ein rechter Winkel', `h = ${String(km).replace('.', '{,}')}\\,\\text{km}`]],
        c: `sqrt((6370+${km})^2-6370^2)`,
        h: [
          [`sqrt(2*6370*${hh})`, 'Die Höhe ist in Metern, der Radius in Kilometern. Bring beides auf km.'],
          [`sqrt(6370*${km})`, 'Beim Ausmultiplizieren entsteht $2Rh$: Der Faktor 2 fehlt.'],
          [`2*6370*${km}`, 'Ziehe noch die Wurzel.'],
        ],
        why: 'Doppelt so weit siehst du erst aus vierfacher Höhe.',
      };
    },
    ([hh, Rk]) => {
      const h1 = hh / 1000;
      return Rk * Math.tan(Math.acos(Rk / (Rk + h1)));
    },
  ],
  tower: [
    () => {
      const d = st(20, 90, 5),
        a = st(25, 72);
      return {
        q: `Du stehst ${d} m vom Fuss eines Kirchturms entfernt. Seine Spitze siehst du unter einem Winkel von ${a}° zur Horizontalen. Wie hoch ist der Turm (Augenhöhe weglassen)?`,
        u: 'm',
        d: 1,
        deg: true,
        r: { log: 30 },
        f: 'h = d\\cdot\\tan\\alpha',
        c: `${d}*tan(${a})`,
        h: [
          [`${d}*sin(${a})`, 'Die Entfernung ist die Ankathete, nicht die Hypotenuse. Gegenkathete durch Ankathete ist der Tangens.'],
          [`${d}*cos(${a})`, 'Gegenkathete durch Ankathete ist der Tangens, nicht der Kosinus.'],
          [`${d}/tan(${a})`, 'Du hast geteilt statt multipliziert: $\\tan\\alpha = \\frac{h}{d}$.'],
        ],
        why: 'Bei 45° ist der Turm genau so hoch, wie du entfernt bist. Darüber wächst die Höhe schnell.',
      };
    },
    ([d, a]) => (d * Math.sin(rad(a))) / Math.sin(rad(90 - a)),
  ],
  roadAngle: [
    () => {
      const p = st(6, 36);
      return {
        q: `Ein Bergsträsschen hat ${p} % Steigung: Auf 100 m horizontal geht es ${p} m hinauf. Wie gross ist der Steigungswinkel?`,
        u: '°',
        d: 1,
        deg: true,
        r: {},
        f: 'm = \\tan\\alpha',
        c: `arctan(${p}/100)`,
        h: [
          [`${p}*90/100`, '100 % Steigung sind nicht 90°, sondern 45°. Nimm den Arkustangens.'],
          [`${p}/100`, 'Das ist die Steigung $m$. Der Winkel ist $\\arctan m$.'],
          [`tan(${p})`, 'Du brauchst die Umkehrfunktion: $\\alpha = \\arctan m$.'],
        ],
        why: 'Strassen fühlen sich steiler an, als sie sind: Schon 20 % sind nur gut 11°.',
      };
    },
    ([p]) => {
      let a = 0;
      while (Math.tan(rad(a)) < p / 100) a += 0.001;
      return a;
    },
  ],
  slopeAngle: [
    () => {
      const x = R.int(2, 9),
        y = R.int(1, 9),
        x0 = R.int(-3, 3),
        y0 = R.int(-3, 3);
      return {
        q: `Eine Gerade geht durch $A(${x0}\\mid ${y0})$ und $B(${x0 + x}\\mid ${y0 + y})$. Welchen Winkel schliesst sie mit der $x$-Achse ein?`,
        u: '°',
        d: 1,
        deg: true,
        r: [0, 90],
        f: '\\tan\\alpha = \\frac{y_B-y_A}{x_B-x_A}',
        c: `arctan(${y}/${x})`,
        h: [
          [`arctan(${x}/${y})`, 'Das ist der Winkel zur $y$-Achse. Steigung ist Höhe durch Breite.'],
          [`${y}/${x}`, 'Das ist die Steigung. Der Winkel ist $\\arctan m$.'],
        ],
        why: 'Steigung 1 gehört zu 45°. Kleinere Steigung heisst kleinerer Winkel.',
      };
    },
    ([a, b, c, d]) => (Math.atan2(d - b, c - a) * 180) / Math.PI,
  ],
  ferris: [
    () => {
      const r = R.pick([20, 25, 30, 40, 50, 60]),
        T = R.pick([6, 8, 10, 12]),
        t = st(1.5, T / 2 - 0.5, 0.5),
        a = (360 * t) / T;
      return {
        q: `Ein Riesenrad mit Radius ${r} m braucht ${T} Minuten für eine Runde. Du steigst ganz unten ein. Wie hoch über dem Einstieg bist du nach ${N(t)} Minuten?`,
        u: 'm',
        d: 1,
        deg: true,
        r: [0, 2 * r],
        f: 'h = r-r\\cdot\\cos\\alpha',
        pre: [
          [
            'Gedrehter Winkel',
            `\\alpha = \\frac{${String(t).replace('.', '{,}')}}{${T}}\\cdot 360^\\circ = ${String(sig(a, 5)).replace('.', '{,}')}^\\circ`,
          ],
        ],
        c: `${r}-${r}*cos(360*${t}/${T})`,
        h: [
          [`${2 * r}*${t}/(${T}/2)`, 'So steigst du gleichmässig. Unten und oben geht es aber langsamer: Rechne mit dem Kosinus.'],
          [`${r}*cos(360*${t}/${T})`, 'Das ist der Abstand zur Höhe der Nabe. Zieh ihn vom Radius ab.'],
          [`${r}*sin(360*${t}/${T})`, 'Der Sinus gibt hier den seitlichen Abstand. Für die Höhe brauchst du den Kosinus.'],
          [`${r}+${r}*cos(360*${t}/${T})`, 'So startest du ganz oben. Du steigst aber unten ein.'],
        ],
        why: 'Unten und oben ändert sich die Höhe kaum, auf halber Höhe am schnellsten.',
      };
    },
    ([r, T, t]) => integ((x) => ((2 * Math.PI * r) / T) * Math.sin((2 * Math.PI * x) / T), 0, t),
  ],
  sunAngle: [
    () => {
      const hh = st(1.5, 2, 0.1),
        s = st(1, 7, 0.2);
      return {
        q: `Eine Person ist ${N(hh)} m gross. Ihr Schatten auf dem ebenen Boden ist ${N(s)} m lang. Wie hoch steht die Sonne über dem Horizont (Winkel)?`,
        u: '°',
        d: 1,
        deg: true,
        r: [0, 90],
        f: '\\tan\\alpha = \\frac{\\text{Höhe}}{\\text{Schatten}}',
        c: `arctan(${hh}/${s})`,
        h: [
          [`arctan(${s}/${hh})`, 'Das ist der Winkel zur Senkrechten. Höhe durch Schatten, nicht umgekehrt.'],
          [`arcsin(${hh}/${s})`, 'Der Schatten ist die Ankathete, nicht die Hypotenuse: Nimm den Tangens.'],
          [`${hh}/${s}`, 'Das ist der Tangens des Winkels. Den Winkel gibt der Arkustangens.'],
        ],
        why: 'Ist der Schatten so lang wie du, steht die Sonne auf 45°. In der Schweiz steigt sie nie über 68°.',
      };
    },
    ([hh, s]) => (Math.acos(s / Math.hypot(hh, s)) * 180) / Math.PI,
  ],
  sineRule: [
    () => {
      const c = st(200, 900, 50),
        a = st(35, 80),
        b = st(35, 80),
        g = 180 - a - b;
      if (g < 25) return null;
      return {
        q: `Zwei Beobachter $A$ und $B$ stehen ${c} m auseinander am Seeufer. Beide peilen ein Boot $C$ an: $\\alpha = ${a}^\\circ$, $\\beta = ${b}^\\circ$. Wie weit ist das Boot von $A$ entfernt?`,
        u: 'm',
        deg: true,
        f: '\\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma}',
        pre: [['Dritter Winkel', `\\gamma = 180^\\circ-${a}^\\circ-${b}^\\circ = ${g}^\\circ`]],
        c: `${c}*sin(${b})/sin(${g})`,
        h: [
          [`${c}*sin(${a})/sin(${g})`, 'Das ist die Entfernung von $B$. Die Seite $b = AC$ liegt gegenüber von $\\beta$.'],
          [`${c}*sin(${g})/sin(${b})`, 'Der Bruch steht auf dem Kopf: $b = c\\cdot\\frac{\\sin\\beta}{\\sin\\gamma}$.'],
          [`${c}*sin(${b})`, 'Es fehlt $\\sin\\gamma$. Das Dreieck hat bei $C$ keinen rechten Winkel.'],
        ],
        why: 'Dem grösseren Winkel liegt die längere Seite gegenüber. So prüfst du dein Resultat.',
      };
    },
    ([c, a, b]) => {
      const y = c / (1 / Math.tan(rad(a)) + 1 / Math.tan(rad(b)));
      return Math.hypot(y, y / Math.tan(rad(a)));
    },
  ],
  cosineRule: [
    () => {
      const a = st(3, 12),
        b = st(3, 12),
        g = st(35, 150, 5);
      if (g === 90) return null;
      return {
        q: `Zwei Wege starten an derselben Hütte und schliessen einen Winkel von ${g}° ein. Du gehst auf dem einen ${a} km, Lea auf dem anderen ${b} km, beide geradeaus. Wie weit seid ihr dann auseinander?`,
        u: 'km',
        d: 1,
        deg: true,
        r: [0, a + b],
        f: 'c^2 = a^2+b^2-2ab\\cos\\gamma',
        c: `sqrt(${a}^2+${b}^2-2*${a}*${b}*cos(${g}))`,
        h: [
          [`sqrt(${a}^2+${b}^2)`, 'Pythagoras gilt nur bei 90°. Es fehlt $-2ab\\cos\\gamma$.'],
          [`${a}^2+${b}^2-2*${a}*${b}*cos(${g})`, 'Das ist $c^2$. Ziehe noch die Wurzel.'],
          [`sqrt(${a}^2+${b}^2+2*${a}*${b}*cos(${g}))`, 'Achte auf das Vorzeichen: minus $2ab\\cos\\gamma$.'],
          [`sqrt(${a}^2+${b}^2-2*${a}*${b}*sin(${g}))`, 'Im Kosinussatz steht der Kosinus, nicht der Sinus.'],
        ],
        why: 'Bei 0° wäre es die Differenz der Wege, bei 180° die Summe. Dazwischen hilft der Kosinussatz.',
      };
    },
    ([g, a, b]) => Math.hypot(a - b * Math.cos(rad(g)), b * Math.sin(rad(g))),
  ],
  rope: [
    () => {
      const x = st(0.5, 4, 0.5);
      return {
        q: `Ein Seil liegt straff um den Äquator (Radius 6 370 000 m). Es soll überall ${N(x)} m über dem Boden schweben. Um wie viele Meter musst du es verlängern?`,
        u: 'm',
        d: 1,
        r: { log: 1e5 },
        f: '\\Delta U = 2\\pi(R+h)-2\\pi R = 2\\pi h',
        c: `2*pi*${x}`,
        h: [
          [`pi*${x}`, 'Der Umfang ist $2\\pi r$: Der Faktor 2 fehlt.'],
          [`2*pi*6370000`, 'Das ist der ganze Umfang. Gefragt ist nur, wie viel dazukommt.'],
          [`pi*${x}^2`, 'Das ist eine Kreisfläche. Gefragt ist der Umfang.'],
        ],
        why: 'Der Radius der Erde kürzt sich weg. Bei einem Fussball wäre es genau gleich viel.',
      };
    },
    ([Rm, x]) => {
      const f = (r) => 2 * Math.PI * r;
      return f(Rm + x) - f(Rm);
    },
  ],
  pizza: [
    () => {
      const a = st(20, 30, 2),
        b = a + st(6, 24, 2);
      return {
        q: `Eine kleine Pizza hat ${a} cm Durchmesser, eine grosse ${b} cm. Wie viel mehr Pizza bekommst du bei der grossen, in Prozent der kleinen?`,
        u: '%',
        r: {},
        f: '\\frac{A_2}{A_1} = \\left(\\frac{d_2}{d_1}\\right)^2',
        c: `((${b}/${a})^2-1)*100`,
        h: [
          [`(${b}/${a}-1)*100`, 'So wächst der Durchmesser. Die Fläche wächst mit dem Quadrat.'],
          [`(${b}/${a})^2*100`, 'So viel Prozent der kleinen Pizza ist die grosse. Gefragt ist, wie viel dazukommt.'],
          [`((${b}/${a})^3-1)*100`, 'Das wäre das Volumen einer Kugel. Eine Pizza wächst mit dem Quadrat.'],
        ],
        why: 'Doppelter Durchmesser heisst vierfache Fläche. Darum lohnt sich die grosse Pizza meistens.',
      };
    },
    ([a, b]) => {
      const A = (d) => integ((x) => 2 * Math.sqrt(Math.max(0, (d * d) / 4 - x * x)), -d / 2, d / 2);
      return (100 * (A(b) - A(a))) / A(a);
    },
  ],
  cubeScale: [
    () => {
      const a = st(3, 8),
        k = R.pick([1.5, 2, 2.5, 3, 4]),
        m = st(20, 90, 10);
      return {
        q: `Ein Schokoladewürfel mit ${a} cm Kante wiegt ${m} g. Wie schwer ist ein Würfel aus derselben Schokolade mit ${N(a * k)} cm Kante?`,
        u: 'g',
        r: { log: 100 },
        f: 'm_2 = m_1\\cdot\\left(\\frac{a_2}{a_1}\\right)^3',
        c: `${m}*(${a * k}/${a})^3`,
        h: [
          [`${m}*${k}`, 'So wächst nur eine Richtung. Der Würfel wird auch breiter und höher.'],
          [`${m}*${k}^2`, 'So wächst eine Fläche. Beim Volumen steht hoch 3.'],
        ],
        why: 'Doppelte Kante heisst achtfaches Volumen: $2^3 = 8$.',
      };
    },
    ([a, m, b]) => (m / (a * a * a)) * b * b * b,
  ],
  garden: [
    () => {
      const x = st(4, 20),
        d = st(2, 15);
      return {
        q: `Ein rechteckiger Garten ist ${d} m länger als breit und hat ${x * (x + d)} m² Fläche. Wie breit ist er?`,
        u: 'm',
        d: 1,
        rel: 0.003,
        f: `x\\,(x+${d}) = ${x * (x + d)}`,
        pre: [['Als quadratische Gleichung', `x^2+${d}x-${x * (x + d)} = 0`]],
        c: `(-${d}+sqrt(${d}^2+4*${x * (x + d)}))/2`,
        h: [
          [`${x + d}`, 'Das ist die Länge. Gefragt ist die Breite.'],
          [`sqrt(${x * (x + d)})`, 'Das wäre ein Quadrat. Hier sind die Seiten verschieden lang.'],
          [`(-${d}+sqrt(${d}^2+4*${x * (x + d)}))`, 'Teile noch durch $2a$, also durch 2.'],
        ],
        why: 'Die Seite des flächengleichen Quadrats liegt immer zwischen Breite und Länge.',
      };
    },
    ([d, A]) => {
      let lo = 0,
        hi = 100;
      for (let i = 0; i < 80; i++) {
        const m = (lo + hi) / 2;
        if (m * (m + d) < A) lo = m;
        else hi = m;
      }
      return lo;
    },
  ],

  /* ---------------- vectors ---------------- */
  drone: [
    () => {
      const v = R.shuffle([st(10, 90, 10), st(10, 90, 10), st(10, 60, 10)]);
      return {
        q: `Eine Drohne fliegt ${v[0]} m nach Osten, ${v[1]} m nach Norden und ${v[2]} m nach oben. Wie weit ist sie jetzt vom Start entfernt (Luftlinie)?`,
        u: 'm',
        d: 1,
        r: {},
        f: '|\\vec a| = \\sqrt{a_x^2+a_y^2+a_z^2}',
        c: `sqrt(${v.map((x) => `${x}^2`).join('+')})`,
        h: [
          [v.join('+'), 'Das ist die Länge der drei Teilwege. Die Luftlinie ist kürzer.'],
          [`sqrt(${v[0]}^2+${v[1]}^2)`, 'Die Höhe fehlt noch.'],
          [`sqrt(${v.join('+')})`, 'Quadriere jede Komponente, bevor du addierst.'],
          [v.map((x) => `${x}^2`).join('+'), 'Ziehe noch die Wurzel.'],
        ],
        why: 'Die Luftlinie ist länger als der längste Teilweg, aber kürzer als alle zusammen.',
      };
    },
    (v) => Math.hypot(Math.hypot(v[0], v[1]), v[2]),
  ],
  vecLen: [
    () => {
      const a = [0, 1, 2].map(() => st(-6, 6)),
        b = [0, 1, 2].map(() => st(-6, 6)),
        d = b.map((x, i) => x - a[i]);
      if (d.some((x) => !x)) return null;
      const D = d.map(Math.abs);
      return {
        q: `Wie weit sind die Punkte $A(${a.join('\\mid ')})$ und $B(${b.join('\\mid ')})$ voneinander entfernt?`,
        u: 'LE',
        d: 1,
        rel: 0.004,
        f: '|\\overrightarrow{AB}| = \\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}',
        pre: [['Verbindungsvektor', `\\overrightarrow{AB} = ${vec(...d)}`]],
        c: `sqrt(${D.map((x) => `${x}^2`).join('+')})`,
        h: [
          [D.map((x) => `${x}^2`).join('+'), 'Ziehe noch die Wurzel.'],
          [D.join('+'), 'Quadriere die Komponenten, addiere sie und ziehe dann die Wurzel.'],
          [
            `sqrt(${b.map((x, i) => `${Math.abs(x + a[i])}^2`).join('+')})`,
            'Du hast die Koordinaten addiert. Rechne Endpunkt minus Anfangspunkt.',
          ],
          [`sqrt(${D[0]}^2+${D[1]}^2)`, 'Die dritte Koordinate fehlt.'],
        ],
        why: 'Der Betrag ist der Satz des Pythagoras in drei Dimensionen.',
      };
    },
    (n) => {
      let s = 0;
      for (let i = 0; i < 3; i++) s += (n[i] - n[i + 3]) * (n[i] - n[i + 3]);
      return s ** 0.5;
    },
  ],
  vecAngle: [
    () => {
      const a = [0, 1, 2].map(() => st(-4, 5)),
        b = [0, 1, 2].map(() => st(-4, 5)),
        dot = sum(a.map((x, i) => x * b[i])),
        A = sum(a.map((x) => x * x)),
        B = sum(b.map((x) => x * x));
      if (!dot || !A || !B || dot * dot === A * B) return null;
      return {
        q: `Wie gross ist der Winkel zwischen $\\vec a = ${vec(...a)}$ und $\\vec b = ${vec(...b)}$?`,
        u: '°',
        d: 1,
        deg: true,
        r: [0, 180],
        f: '\\cos\\varphi = \\frac{\\vec a\\cdot\\vec b}{|\\vec a|\\cdot|\\vec b|}',
        pre: [['Skalarprodukt und Beträge', `\\vec a\\cdot\\vec b = ${dot},\\;|\\vec a| = \\sqrt{${A}},\\;|\\vec b| = \\sqrt{${B}}`]],
        c: `arccos(${dot}/(sqrt(${A})*sqrt(${B})))`,
        h: [
          [`180-arccos(${dot}/(sqrt(${A})*sqrt(${B})))`, 'Das Vorzeichen des Skalarprodukts stimmt nicht: Negativ heisst stumpfer Winkel.'],
          [`${dot}/sqrt(${A * B})`, 'Das ist der Kosinus. Den Winkel gibt der Arkuskosinus.'],
          [`arcsin(${Math.abs(dot)}/sqrt(${A * B}))`, 'Zum Skalarprodukt gehört der Kosinus, nicht der Sinus.'],
        ],
        why: 'Skalarprodukt positiv: spitzer Winkel. Negativ: stumpfer Winkel. Null: rechter Winkel.',
      };
    },
    (n) => {
      const a = n.slice(0, 3),
        b = n.slice(3),
        l = (v) => Math.sqrt(sum(v.map((x) => x * x))),
        u = a.map((x) => x / l(a)),
        w = b.map((x) => x / l(b));
      return (2 * Math.asin(l(u.map((x, i) => x - w[i])) / 2) * 180) / Math.PI;
    },
  ],
  lineAngle: [
    () => {
      const m = R.pick([0.5, 1, 1.5, 2, 3, 4]),
        k = R.pick([-3, -2, -1, -0.5, 0.25, 0.5, 1, 2]),
        b = st(-3, 3),
        c = st(-3, 3);
      if (m === k || m * k === -1) return null;
      const T = Math.abs((m - k) / (1 + m * k)),
        w = `${m}-(${k})`;
      const eq = (s, t) => `y = ${s === 1 ? '' : s === -1 ? '-' : String(s).replace('.', '{,}')}x${t ? (t > 0 ? `+${t}` : t) : ''}`;
      return {
        q: `Zwei Geraden schneiden sich: $g:\\;${eq(m, b)}$ und $h:\\;${eq(k, c)}$. Wie gross ist der spitze Zwischenwinkel?`,
        u: '°',
        d: 1,
        deg: true,
        r: [0, 90],
        f: '\\tan\\varphi = \\left|\\frac{m_1-m_2}{1+m_1 m_2}\\right|',
        c: `arctan(abs((${w})/(1+${m}*(${k}))))`,
        h: [
          [`180-arctan(${T})`, 'Gefragt ist der spitze Winkel, also höchstens 90°.'],
          [`arctan(abs(${w}))`, 'Der Nenner $1+m_1m_2$ fehlt.'],
          [`abs(arctan(${m})-arctan(${-k}))`, 'Achte auf das Vorzeichen der zweiten Steigung.'],
        ],
        why: 'Du kannst auch beide Steigungswinkel mit dem Arkustangens berechnen und voneinander abziehen.',
      };
    },
    (n, t) => {
      const [m, k] = t.q.match(/y = -?[\d{},]*x/g).map((s) => {
        const x = s.slice(4, -1).replace('{,}', '.');
        return x === '' ? 1 : x === '-' ? -1 : +x;
      });
      const d = (Math.abs(Math.atan(m) - Math.atan(k)) * 180) / Math.PI;
      return Math.min(d, 180 - d);
    },
  ],
  pointLine: [
    () => {
      const [a, b] = R.pick([
          [3, 4, 5],
          [4, 3, 5],
          [5, 12, 13],
          [8, 6, 10],
          [2, 1, 0],
          [1, 3, 0],
          [2, 5, 0],
        ]),
        c = st(1, 20),
        px = st(2, 9),
        py = st(2, 9),
        z = a * px + b * py - c;
      if (z < 5) return null;
      return {
        q: `Wie weit ist der Punkt $P(${px}\\mid ${py})$ von der Geraden $${a === 1 ? '' : a}x+${b === 1 ? '' : b}y-${c} = 0$ entfernt?`,
        u: 'LE',
        d: 2,
        f: 'd = \\frac{|a\\,x_P+b\\,y_P+c|}{\\sqrt{a^2+b^2}}',
        c: `abs(${a}*${px}+${b}*${py}-${c})/sqrt(${a}^2+${b}^2)`,
        h: [
          [`${z}`, `Teile noch durch die Länge des Normalenvektors: $\\sqrt{${a}^2+${b}^2}$.`],
          [`${z}/(${a}^2+${b}^2)`, 'Unter dem Bruchstrich fehlt die Wurzel.'],
          [`${z}/(${a}+${b})`, 'Der Normalenvektor hat die Länge $\\sqrt{a^2+b^2}$, nicht $a+b$.'],
        ],
        why: 'Der Abstand ist der kürzeste Weg, und der steht senkrecht auf der Geraden.',
      };
    },
    (n, t) => {
      const m = /\$(\d*)x\+(\d*)y-(\d+) = 0/.exec(t.q),
        a = +(m[1] || 1),
        b = +(m[2] || 1),
        c = +m[3];
      return -best((x) => -Math.hypot(x - n[0], (c - a * x) / b - n[1]), -40, 40);
    },
  ],
  triArea: [
    () => {
      const a = [st(1, 5), st(-4, 5), st(-3, 4)],
        b = [st(-4, 5), st(1, 5), st(-3, 4)],
        x = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const s = sum(x.map((v) => v * v));
      if (s < 40) return null;
      const l = `sqrt(${x.map((v) => `${Math.abs(v)}^2`).join('+')})`;
      return {
        q: `Ein Dreieck wird von $\\vec a = ${vec(...a)}$ und $\\vec b = ${vec(...b)}$ aufgespannt. Wie gross ist seine Fläche?`,
        u: 'FE',
        d: 1,
        f: 'A = \\frac12\\,|\\vec a\\times\\vec b|',
        pre: [['Kreuzprodukt', `\\vec a\\times\\vec b = ${vec(...x)}`]],
        c: `${l}/2`,
        h: [
          [l, 'Das ist das Parallelogramm. Das Dreieck ist halb so gross.'],
          [`${s}/2`, 'Ziehe die Wurzel aus der Summe der Quadrate.'],
          [`abs(${sum(a.map((v, i) => v * b[i]))})/2`, 'Das ist das halbe Skalarprodukt. Für die Fläche brauchst du das Kreuzprodukt.'],
        ],
        why: 'Die Länge des Kreuzprodukts ist die Fläche des Parallelogramms, das Dreieck ist die Hälfte.',
      };
    },
    (n) => {
      const a = n.slice(0, 3),
        b = n.slice(3),
        d = (u, v) => sum(u.map((x, i) => x * v[i]));
      return Math.sqrt(d(a, a) * d(b, b) - d(a, b) ** 2) / 2;
    },
  ],
  detArea: [
    () => {
      const A = [st(-3, 2), st(-3, 2)],
        u = [st(3, 8), st(-2, 4)],
        v = [st(-3, 4), st(2, 8)],
        D = u[0] * v[1] - u[1] * v[0];
      if (D < 8) return null;
      return {
        q: `Wie gross ist die Fläche des Dreiecks mit den Ecken $A(${A.join('\\mid ')})$, $B(${A[0] + u[0]}\\mid ${A[1] + u[1]})$ und $C(${A[0] + v[0]}\\mid ${A[1] + v[1]})$?`,
        u: 'FE',
        d: 1,
        rel: 0.003,
        f: 'A = \\frac12\\left|\\det(\\overrightarrow{AB},\\overrightarrow{AC})\\right|',
        pre: [['Verbindungsvektoren', `\\overrightarrow{AB} = ${vec(...u)},\\;\\overrightarrow{AC} = ${vec(...v)}`]],
        c: `abs(${u[0]}*(${v[1]})-(${u[1]})*(${v[0]}))/2`,
        h: [
          [`${D}`, 'Das ist das Parallelogramm. Das Dreieck ist halb so gross.'],
          [`abs(${u[0] * v[1] + u[1] * v[0]})/2`, 'In der Determinante steht minus zwischen den beiden Produkten.'],
          [`abs(${u[0] * v[0] + u[1] * v[1]})/2`, 'Das ist das Skalarprodukt. Multipliziere über Kreuz.'],
        ],
        why: 'Die Determinante gibt die Fläche des Parallelogramms, das Dreieck ist die Hälfte.',
      };
    },
    ([a, b, c, d, e, f]) => Math.abs(a * d - c * b + (c * f - e * d) + (e * b - a * f)) / 2,
  ],
  tangentLen: [
    () => {
      const r = st(2, 6),
        x = st(3, 12),
        y = st(2, 12),
        D = x * x + y * y;
      if (D <= r * r + 4) return null;
      return {
        q: `Vom Punkt $P(${x}\\mid ${y})$ legst du eine Tangente an den Kreis $x^2+y^2 = ${r * r}$. Wie lang ist sie von $P$ bis zum Berührpunkt?`,
        u: 'LE',
        d: 1,
        f: 't = \\sqrt{\\overline{PM}^2-r^2}',
        c: `sqrt(${x}^2+${y}^2-${r * r})`,
        h: [
          [`sqrt(${D})`, 'Das ist der Abstand zum Mittelpunkt. Er ist die Hypotenuse.'],
          [`sqrt(${D})-${r}`, 'Das ist der kürzeste Abstand zum Kreis. Die Tangente trifft den Kreis seitlich.'],
          [`sqrt(${D}+${r * r})`, 'Der Abstand zum Mittelpunkt ist die Hypotenuse: Zieh $r^2$ ab.'],
          [`${D}-${r * r}`, 'Ziehe noch die Wurzel.'],
        ],
        why: 'Im Berührpunkt stehen Radius und Tangente senkrecht aufeinander. Darum gilt Pythagoras.',
      };
    },
    (n) => {
      const [x, y] = n,
        r = Math.sqrt(n.at(-1)),
        D = Math.hypot(x, y);
      return D * Math.sin(Math.acos(r / D));
    },
  ],
  circleR: [
    () => {
      const p = st(2, 12, 2),
        q = st(2, 12, 2),
        r = st(3, 12),
        k = r * r - (p * p + q * q) / 4;
      if (k <= 0) return null;
      return {
        q: `Ein Kreis hat die Gleichung $x^2+y^2-${p}x+${q}y = ${k}$. Wie gross ist sein Radius?`,
        u: 'LE',
        d: 1,
        rel: 0.003,
        f: '(x-m_1)^2+(y-m_2)^2 = r^2',
        pre: [['Quadratisch ergänzen', `(x-${p / 2})^2+(y+${q / 2})^2 = ${k}+${(p * p) / 4}+${(q * q) / 4}`]],
        c: `sqrt(${k}+${p / 2}^2+${q / 2}^2)`,
        h: [
          [`sqrt(${k})`, 'Zuerst quadratisch ergänzen. Rechts kommt dabei etwas dazu.'],
          [`${r * r}`, 'Das ist $r^2$. Ziehe noch die Wurzel.'],
          [`sqrt(${k}+${p}^2+${q}^2)`, 'Ergänzt wird mit der Hälfte des Koeffizienten, im Quadrat.'],
          [`${r * 2}`, 'Das ist der Durchmesser.'],
        ],
        why: 'Erst nach der quadratischen Ergänzung siehst du Mittelpunkt und Radius.',
      };
    },
    (n, t) => {
      const [, p, q, k] = /-(\d+)x\+(\d+)y = (\d+)/.exec(t.q).map(Number);
      const y = -q / 2,
        C = y * y + q * y - k;
      return Math.sqrt(p * p - 4 * C) / 2;
    },
  ],

  /* ---------------- calculus ---------------- */
  areaPow: [
    () => {
      const a = st(2, 6),
        n = R.pick([2, 2, 3]),
        k = R.pick(n === 2 ? [2, 3, 4, 5] : [4, 6, 8, 10]);
      return {
        q: `Wie gross ist die gefärbte Fläche zwischen $f(x) = \\frac{x^${n}}{${k}}$ und der $x$-Achse von 0 bis ${a}?`,
        u: 'FE',
        d: 2,
        f: '\\int_0^b x^n\\,dx = \\frac{b^{n+1}}{n+1}',
        c: `${a}^${n + 1}/(${n + 1}*${k})`,
        plot: { x: [0, a], top: `x^${n}/${k}`, bot: '0', fns: [`x^${n}/${k}`] },
        h: [
          [`${a}*${a}^${n}/${k}`, 'Das ist das ganze Rechteck um die Fläche herum.'],
          [`${a}*${a}^${n}/${k}/2`, 'Das ist das Dreieck. Die Kurve liegt darunter, also ist die Fläche kleiner.'],
          [`${a}^${n}/${k}`, 'Das ist der Funktionswert am rechten Rand. Bilde zuerst die Stammfunktion.'],
          [`${a}^${n + 1}/${k}`, `Teile noch durch den neuen Exponenten ${n + 1}.`],
          [`${n}*${a}^${n - 1}/${k}`, 'Das ist die Ableitung. Hier brauchst du die Stammfunktion.'],
        ],
        why:
          n === 2
            ? 'Unter einer Parabel vom Scheitel aus liegt genau ein Drittel des Rechtecks.'
            : 'Unter $x^3$ liegt genau ein Viertel des Rechtecks.',
      };
    },
    (m, t) => {
      const [, n, k, b] = /x\^(\d)\}\{(\d+)\}.*bis (\d+)/.exec(t.q).map(Number);
      return integ((x) => x ** n / k, 0, b);
    },
  ],
  areaSin: [
    () => {
      const A = R.int(2, 9),
        w = R.pick([1, 1, 2, 0.5]);
      return {
        q: `Wie gross ist die Fläche unter einem Bogen von $f(x) = ${A}\\sin(${w === 1 ? '' : w === 0.5 ? '\\frac12 ' : w}x)$, also von 0 bis zur nächsten Nullstelle?`,
        u: 'FE',
        d: 1,
        rel: 0.003,
        f: '\\int \\sin(ax)\\,dx = -\\frac1a\\cos(ax)+C',
        pre: [['Der Bogen endet bei', `x = ${w === 1 ? '\\pi' : w === 2 ? '\\frac{\\pi}{2}' : '2\\pi'}`]],
        c: `${A}*2/${w}`,
        plot: { x: [0, Math.PI / w], top: `${A}*sin(${w}*x)`, bot: '0', fns: [`${A}*sin(${w}*x)`] },
        h: [
          [`${A}*pi/${w}`, 'Das ist das ganze Rechteck um den Bogen.'],
          [`${A}*pi/${w}/2`, 'Das ist das halbe Rechteck. Der Bogen ist bauchiger, also ist die Fläche grösser.'],
          [`${A}/${w}`, 'Setze beide Grenzen ein: $-\\cos$ geht von $-1$ bis $+1$, das macht 2.'],
          [`${A}*2*${w}`, `Beim Integrieren teilst du durch ${N(w)}, statt damit zu multiplizieren.`],
        ],
        why: 'Ein Bogen von $\\sin x$ hat genau die Fläche 2, obwohl $\\pi$ in den Grenzen steht.',
      };
    },
    (n, t) => {
      const [, A, w] = /= (\d+)\\sin\((.*?)x\)/.exec(t.q),
        a = w.trim() === '' ? 1 : w.includes('frac') ? 0.5 : +w;
      return integ((x) => A * Math.sin(a * x), 0, Math.PI / a);
    },
  ],
  areaBetween: [
    () => {
      const b = R.int(2, 6),
        k = R.pick([1, 1, 2]),
        c = R.int(0, 3),
        m = k * b;
      return {
        q: `Wie gross ist die Fläche zwischen der Geraden $g(x) = ${m}x${c ? `+${c}` : ''}$ und der Parabel $f(x) = ${k === 1 ? '' : k}x^2${c ? `+${c}` : ''}$?`,
        u: 'FE',
        d: 2,
        f: 'A = \\int_{x_1}^{x_2}\\left(g(x)-f(x)\\right)dx',
        pre: [
          ['Schnittstellen', `x_1 = 0,\\quad x_2 = ${b}`],
          ['Stammfunktion der Differenz', `\\frac{${m}}{2}x^2-\\frac{${k}}{3}x^3`],
        ],
        c: `${m}*${b}^2/2-${k}*${b}^3/3`,
        plot: { x: [0, b], top: `${m}*x+${c}`, bot: `${k}*x^2+${c}`, fns: [`${m}*x+${c}`, `${k}*x^2+${c}`] },
        h: [
          [`${m}*${b}^2/2+${c * b}`, 'Das ist die Fläche unter der Geraden. Zieh die Fläche unter der Parabel ab.'],
          [`${k}*${b}^3/3+${c * b}`, 'Das ist die Fläche unter der Parabel. Zieh sie von der Fläche unter der Geraden ab.'],
          [`${m}*${b}^2/2+${k}*${b}^3/3`, 'Du hast die Flächen addiert. Rechne obere minus untere Funktion.'],
        ],
        why: 'Oben minus unten: So spielt es keine Rolle, wie hoch die beiden Graphen liegen.',
      };
    },
    (n, t) => {
      const [, m] = /g\(x\) = (\d+)x/.exec(t.q),
        k = +(/f\(x\) = (\d*)x\^2/.exec(t.q)[1] || 1);
      return integ((x) => m * x - k * x * x, 0, m / k);
    },
  ],
  areaInv: [
    () => {
      const a = R.int(1, 3),
        b = a * R.pick([2, 3, 4, 5, 6]),
        k = R.int(1, 6);
      return {
        q: `Wie gross ist die Fläche zwischen $f(x) = \\frac{${k}}{x}$ und der $x$-Achse von ${a} bis ${b}?`,
        u: 'FE',
        d: 2,
        f: '\\int \\frac1x\\,dx = \\ln|x|+C',
        c: `${k}*ln(${b}/${a})`,
        plot: { x: [a, b], top: `${k}/x`, bot: '0', fns: [`${k}/x`], from: a / 2 },
        h: [
          [`${k}/${b}-${k}/${a}`, 'Du hast die Randwerte abgezogen. Zuerst brauchst du die Stammfunktion $\\ln x$.'],
          [`${k}*(${b}-${a})/${a}`, 'Das ist das Rechteck mit der grössten Höhe.'],
          [`${k}*(ln(${b})+ln(${a}))`, 'Obere Grenze minus untere Grenze, nicht plus.'],
          [`${k}*log(${b}/${a})`, 'Das ist der Zehnerlogarithmus. Gebraucht wird der natürliche, $\\ln$.'],
          [`${k}*(1/${a}^2-1/${b}^2)`, 'Das kommt von der Ableitung. Die Stammfunktion von $\\frac1x$ ist $\\ln x$.'],
        ],
        why: 'Nur das Verhältnis der Grenzen zählt: Von 1 bis 2 ist die Fläche gleich gross wie von 2 bis 4.',
      };
    },
    (n, t) => {
      const [, k, a, b] = /frac\{(\d+)\}\{x\}.*von (\d+) bis (\d+)/.exec(t.q).map(Number);
      return integ((x) => k / x, a, b);
    },
  ],
  lowerSum: [
    () => {
      const n = R.pick([3, 4, 5]),
        w = R.pick([1, 1, 2]),
        k = R.pick([1, 2, 0.5]),
        b = n * w,
        l = Array.from({ length: n }, (_, i) => i * w);
      return {
        q: `Nähere die Fläche unter $f(x) = ${k === 1 ? '' : k === 0.5 ? '\\frac12 ' : k}x^2$ von 0 bis ${b} mit ${n} gleich breiten Streifen an. Wie gross ist die Untersumme $U_${n}$?`,
        u: 'FE',
        d: 1,
        rel: 0.003,
        f: `U_n = \\Delta x\\cdot\\left(f(x_0)+\\dots+f(x_{n-1})\\right)`,
        pre: [['Streifenbreite', `\\Delta x = \\frac{${b}}{${n}} = ${w}`]],
        c: `${w}*${k}*(${l.map((x) => `${x}^2`).join('+')})`,
        plot: { x: [0, b], bars: l.map((x) => [x, x + w, k * x * x]), fns: [`${k}*x^2`] },
        h: [
          [
            `${w}*${k}*(${l.map((x) => `${x + w}^2`).join('+')})`,
            'Das ist die Obersumme. Für die Untersumme nimmst du die Höhe am linken Rand.',
          ],
          [`${k}*${b}^3/3`, 'Das ist die genaue Fläche. Gefragt ist die Untersumme mit den Rechtecken.'],
          [`${k}*(${l.map((x) => `${x}^2`).join('+')})`, 'Multipliziere noch mit der Streifenbreite.'],
        ],
        why: 'Die Untersumme ist immer zu klein. Mit mehr Streifen kommt sie dem Integral näher.',
      };
    },
    (m, t) => {
      const k = /= \\frac12/.test(t.q) ? 0.5 : +(/= (\d*)x\^2/.exec(t.q)[1] || 1),
        [, b, n] = /bis (\d+) mit (\d+)/.exec(t.q).map(Number);
      let s = 0;
      for (let i = 0; i < n; i++) s += (b / n) * Math.min(k * ((i * b) / n) ** 2, k * (((i + 1) * b) / n) ** 2);
      return s;
    },
  ],
  tank: [
    () => {
      const a = st(20, 60, 5),
        b = R.pick([1, 2, 3]),
        T = st(6, 15);
      if (a - b * T < 5) return null;
      return {
        q: `Wasser läuft in eine Wanne, erst schnell, dann immer langsamer: $V'(t) = ${a}-${b === 1 ? '' : b}t$ (Liter pro Minute). Am Anfang ist sie leer. Wie viel Wasser ist nach ${T} Minuten drin?`,
        u: 'l',
        d: 1,
        f: `V(t) = ${a}t-\\frac{${b}}{2}t^2+C`,
        pre: [['Leer am Anfang heisst', 'C = 0']],
        c: `${a}*${T}-${b}*${T}^2/2`,
        h: [
          [`${a}*${T}`, 'So würde das Wasser immer gleich schnell laufen.'],
          [`${a}-${b}*${T}`, 'Das ist, wie schnell es dann noch läuft. Für die Menge brauchst du die Stammfunktion.'],
          [`${a}*${T}-${b}*${T}^2`, 'Die Stammfunktion von $t$ ist $\\frac12t^2$: Das $\\frac12$ fehlt.'],
          [`(${a}-${b}*${T})*${T}`, 'So rechnest du mit dem kleinsten Zufluss. Am Anfang läuft es aber schneller.'],
        ],
        why: 'Aus der Änderungsrate wird durch Integrieren die Menge.',
      };
    },
    (n, t) => {
      const [, a, b] = /= (\d+)-(\d*)t/.exec(t.q);
      return integ((x) => a - (b || 1) * x, 0, n.at(-1));
    },
  ],
  momentary: [
    () => {
      const k = R.pick([1.5, 2, 2.5, 3, 4, 5]),
        t0 = st(2, 8);
      return {
        q: `Ein Schlitten hat nach $t$ Sekunden den Weg $s(t) = ${String(k).replace('.', '{,}')}\\,t^2$ zurückgelegt (in Metern). Wie schnell ist er genau bei $t = ${t0}$?`,
        u: 'm/s',
        d: 1,
        f: "v(t) = s'(t) = 2kt",
        c: `2*${k}*${t0}`,
        h: [
          [`${k}*${t0}`, 'Das ist die Durchschnittsgeschwindigkeit seit dem Start. Gefragt ist die momentane: Leite ab.'],
          [`${k}*${t0}^2`, 'Das ist der Weg bis dahin. Gefragt ist die Ableitung.'],
          [`2*${k}`, 'Das ist die Beschleunigung. Einmal ableiten genügt.'],
        ],
        why: 'Bei gleichmässiger Beschleunigung aus dem Stand ist man am Schluss doppelt so schnell wie im Durchschnitt.',
      };
    },
    ([k, , t0]) => {
      const s = (t) => k * t * t;
      return (s(t0 + 1e-4) - s(t0 - 1e-4)) / 2e-4;
    },
  ],
  rateE: [
    () => {
      const A = st(50, 400, 50),
        k = st(0.1, 0.5, 0.1),
        t0 = st(2, 8);
      return {
        q: `Eine Bakterienkultur wächst nach $B(t) = ${A}\\,e^{${String(k).replace('.', '{,}')}t}$ ($t$ in Stunden). Wie viele Bakterien kommen bei $t = ${t0}$ gerade pro Stunde dazu?`,
        u: 'pro h',
        d: 1,
        r: { log: 300 },
        f: "\\left(A\\,e^{kt}\\right)' = A\\,k\\,e^{kt}",
        c: `${A}*${k}*e^(${k}*${t0})`,
        h: [
          [`${A}*e^(${k}*${t0})`, 'So viele sind es dann. Für die Änderung kommt der innere Faktor $k$ dazu (Kettenregel).'],
          [
            `${A}*${k}*${t0}*e^(${k}*${t0}-1)`,
            'Die Potenzregel gilt hier nicht: $e^{kt}$ bleibt beim Ableiten stehen, dazu kommt der Faktor $k$.',
          ],
          [`${A}*${k}`, 'Das ist die Rate ganz am Anfang.'],
        ],
        why: 'Beim exponentiellen Wachstum ist die Änderung immer der gleiche Anteil vom Bestand.',
      };
    },
    (n) => {
      const [A, k, t0] = n,
        B = (t) => A * Math.exp(k * t);
      return (B(t0 + 1e-5) - B(t0 - 1e-5)) / 2e-5;
    },
  ],
  tangentRoot: [
    () => {
      const a = R.int(4, 15),
        d = R.int(1, a - 1),
        n = a * a + d;
      return {
        q: `Du willst $\\sqrt{${n}}$ ohne Taschenrechner. Lege im Punkt $(${a * a}\\mid ${a})$ die Tangente an $f(x) = \\sqrt x$. Welchen Wert hat die Tangente bei $x = ${n}$?`,
        u: '',
        d: 3,
        rel: 0.0001,
        r: { from: a - 1 },
        f: "t(x) = f(x_0)+f'(x_0)\\cdot(x-x_0)",
        pre: [['Steigung', `f'(x) = \\frac{1}{2\\sqrt x},\\quad f'(${a * a}) = \\frac{1}{${2 * a}}`]],
        c: `${a}+${d}/(2*${a})`,
        h: [
          [`${a}+${d}/${a}`, 'Die Ableitung ist $\\frac{1}{2\\sqrt x}$: Die 2 fehlt.'],
          [`${a}+${d}*2*${a}`, 'Die Steigung ist der Kehrwert davon: $\\frac{1}{2\\sqrt x}$.'],
          [`${d}/(2*${a})`, 'Das ist nur die Zunahme. Zähle den Wert am Berührpunkt dazu.'],
          ...(a + d / (2 * a) - Math.sqrt(n) > 0.002
            ? [[`sqrt(${n})`, 'Das ist die Wurzel selbst. Gesucht ist der Wert der Tangente.']]
            : []),
        ],
        why: 'Die Tangente liegt fast auf der Kurve, solange du nahe beim Berührpunkt bleibst.',
      };
    },
    (n) => {
      const [x, x0, y0] = n,
        f = Math.sqrt,
        h1 = 1e-5;
      return y0 + ((f(x0 + h1) - f(x0 - h1)) / (2 * h1)) * (x - x0);
    },
  ],
  dose: [
    () => {
      const a = st(2, 12),
        b = R.int(2, 6);
      return {
        q: `Nach einer Tablette ist die Konzentration im Blut $c(t) = ${a}\\,t\\,e^{-t/${b}}$ (in mg/l, $t$ in Stunden). Wie hoch steigt sie höchstens?`,
        u: 'mg/l',
        d: 1,
        f: "c'(t) = 0",
        pre: [
          ['Produktregel', `c'(t) = ${a}\\,e^{-t/${b}}\\left(1-\\frac{t}{${b}}\\right) = 0`],
          ['Maximum bei', `t = ${b}`],
        ],
        c: `${a}*${b}*e^(-1)`,
        h: [
          [`${b}`, 'Das ist der Zeitpunkt des Maximums. Setze ihn in $c(t)$ ein.'],
          [`${a}*${b}`, 'Der Faktor $e^{-1}$ fehlt.'],
          [`${a}*e^(-1/${b})`, "Das ist der Wert nach einer Stunde. Suche zuerst die Stelle mit $c'(t) = 0$."],
        ],
        why: 'Zuerst gewinnt der Faktor $t$, später die Exponentialfunktion. Dazwischen liegt das Maximum.',
      };
    },
    (n, t) => {
      const [, a, b] = /= (\d+)\\,t.*?-t\/(\d+)/.exec(t.q).map(Number);
      return best((x) => a * x * Math.exp(-x / b), 0, 40);
    },
  ],
  fence: [
    () => {
      const L = st(40, 200, 4);
      return {
        q: `Du hast ${L} m Zaun für eine rechteckige Weide an einem Fluss. Am Ufer braucht es keinen Zaun. Wie gross kann die Weide höchstens werden?`,
        u: 'm²',
        r: {},
        f: 'A(x) = x\\,(L-2x)',
        pre: [['Ableiten und null setzen', `A'(x) = ${L}-4x = 0,\\quad x = ${L / 4}`]],
        c: `${L / 4}*(${L}-2*${L / 4})`,
        h: [
          [`(${L}/4)^2`, 'Das ist das Quadrat mit Zaun auf allen vier Seiten. Hier braucht es nur drei.'],
          [`(${L}/3)^2`, 'Drei gleich lange Seiten sind nicht das Beste. Stelle $A(x) = x(L-2x)$ auf und leite ab.'],
          [`${L / 4}`, 'Das ist die Seite $x$. Gefragt ist die Fläche.'],
        ],
        why: 'Am besten geht genau die Hälfte des Zauns in die lange Seite.',
      };
    },
    ([L]) => best((x) => x * (L - 2 * x), 0, L / 2),
  ],
  boxVol: [
    () => {
      const a = st(12, 60, 6);
      return {
        q: `Aus einem quadratischen Karton (Seite ${a} cm) schneidest du an den Ecken gleich grosse Quadrate weg und faltest eine offene Schachtel. Wie gross ist ihr Volumen höchstens?`,
        u: 'cm³',
        r: { log: 100 },
        f: 'V(x) = x\\,(a-2x)^2',
        pre: [['Ableiten und null setzen', `V'(x) = (a-2x)(a-6x) = 0,\\quad x = \\frac{a}{6} = ${a / 6}`]],
        c: `${a / 6}*(${a}-2*${a / 6})^2`,
        h: [
          [`${a / 4}*(${a}-2*${a / 4})^2`, 'Einen Viertel wegschneiden ist zu viel. Leite $V(x) = x(a-2x)^2$ ab.'],
          [`${a / 6}*(${a}-${a / 6})^2`, 'Auf jeder Seite fallen zwei Quadrate weg: $a-2x$.'],
          [`${a / 6}`, 'Das ist die Schnittlänge $x$. Gefragt ist das Volumen.'],
          [`(${a}/3)^3`, 'Ein Würfel ist nicht die beste Form, denn oben fehlt der Deckel.'],
        ],
        why: 'Die beste Schachtel ist flach: Ihre Höhe ist nur ein Viertel der Breite.',
      };
    },
    ([a]) => best((x) => x * (a - 2 * x) ** 2, 0, a / 2),
  ],

  /* ---------------- numerical methods, whole numbers ---------------- */
  newtonRoot: [
    () => {
      const n = R.int(5, 95),
        x = R.int(2, 10);
      if (Math.abs(x * x - n) < 2 || x * x > 3 * n || x * x < n / 4) return null;
      return {
        q: `Newton-Verfahren für $\\sqrt{${n}}$, also für $f(x) = x^2-${n}$. Du startest bei $x_0 = ${x}$. Wo bist du nach einem Schritt?`,
        u: '',
        d: 2,
        rel: 0.001,
        f: "x_1 = x_0-\\frac{f(x_0)}{f'(x_0)}",
        c: `${x}-(${x}^2-${n})/(2*${x})`,
        h: [
          [`sqrt(${n})`, 'Das ist die genaue Wurzel. Gefragt ist $x_1$ nach einem einzigen Schritt.'],
          [`${x}+(${x}^2-${n})/(2*${x})`, "Das Vorzeichen stimmt nicht: $x_0$ minus $\\frac{f(x_0)}{f'(x_0)}$."],
          [`${x}-(${x}^2-${n})/${x}`, 'Die Ableitung von $x^2$ ist $2x$. Teile durch das Doppelte.'],
          [`${n}/${x}`, 'Nimm noch den Mittelwert von $x_0$ und diesem Wert.'],
        ],
        why: `Zum Vergleich: $\\sqrt{${n}} \\approx ${Math.sqrt(n).toFixed(3).replace('.', '{,}')}$. Jeder Schritt verdoppelt etwa die Zahl der richtigen Stellen.`,
      };
    },
    (n) => {
      const [a] = n,
        x = n.at(-1);
      return (x + a / x) / 2;
    },
  ],
  bisect: [
    () => {
      const w = R.int(1, 8),
        e = R.pick([1, 2, 3, 4, 6]);
      return {
        q: `Eine Nullstelle liegt in einem Intervall der Länge ${w}. Bei jeder Bisektion halbierst du es. Wie viele Schritte braucht es, bis es höchstens $10^{-${e}}$ lang ist?`,
        u: 'Schritte',
        d: 0,
        rel: 0,
        r: {},
        f: 'n \\ge \\log_2\\left(\\frac{b-a}{\\varepsilon}\\right)',
        pre: [
          [
            'Ohne Aufrunden',
            `\\log_2\\left(${w}\\cdot 10^{${e}}\\right) \\approx ${String((Math.log2(w) + e * Math.log2(10)).toFixed(2)).replace('.', '{,}')}`,
          ],
        ],
        c: `ceil(ln(${w}*10^${e})/ln(2))`,
        h: [
          [`ceil(ln(${w}*10^${e})/ln(2))-1`, 'Aufrunden: So viele Schritte reichen noch nicht ganz.'],
          [`${w * 10 ** e}/2`, 'Jeder Schritt halbiert die Länge. Rechne mit $2^n$, nicht mit $2n$.'],
          [`ceil(ln(${w}*10^${e}))`, 'Teile noch durch $\\ln 2$.'],
        ],
        why: 'Zehn Halbierungen bringen etwa drei Stellen mehr nach dem Komma.',
      };
    },
    (n, t) => {
      const [, w, e] = /Länge (\d+).*10\^\{-(\d)\}/.exec(t.q).map(Number);
      let k = 0,
        x = w;
      while (x > 10 ** -e * (1 + 1e-12)) {
        x /= 2;
        k++;
      }
      return k;
    },
  ],
  horner: [
    () => {
      const a = R.int(1, 4),
        b = R.int(-6, 6, 0),
        c = R.int(-6, 6, 0),
        d = R.int(-9, 9, 0),
        x = R.int(3, 7),
        b1 = a * x + b,
        b2 = b1 * x + c,
        v = b2 * x + d;
      if (v < 60) return null;
      const s = (k) => (k > 0 ? `+${k}` : k);
      const co = (k) => (Math.abs(k) === 1 ? (k > 0 ? '+' : '-') : s(k));
      return {
        q: `Wie gross ist $p(${x})$ für $p(x) = ${a === 1 ? '' : a}x^3${co(b)}x^2${co(c)}x${s(d)}$?`,
        u: '',
        rel: 0,
        r: { log: 100 },
        f: 'p(x) = ((a_3x+a_2)x+a_1)x+a_0',
        pre: [['Horner-Schema: letzte Zeile', `${a},\\quad ${b1},\\quad ${b2},\\quad ${v}`]],
        c: `((${a}*${x}${s(b)})*${x}${s(c)})*${x}${s(d)}`,
        h: [
          [`${b2}`, 'Das ist ein Zwischenwert. Im Horner-Schema fehlt noch ein Schritt.'],
          [`${v - 2 * d}`, 'Achte auf das Vorzeichen der letzten Zahl.'],
          [`${a}*${x}^3`, 'Das ist nur der erste Summand.'],
        ],
        why: 'Bei grossem $x$ bestimmt fast allein die höchste Potenz den Wert.',
      };
    },
    (n, t) => {
      const m = /p\((\d+)\).*= (\d*)x\^3([+-]\d*)x\^2([+-]\d*)x([+-]\d+)\$/.exec(t.q),
        g = (s) => (s === '' || s === '+' ? 1 : s === '-' ? -1 : +s);
      return g(m[2]) * m[1] ** 3 + g(m[3]) * m[1] ** 2 + g(m[4]) * m[1] + +m[5];
    },
  ],
  lcm: [
    () => {
      const g = R.pick([4, 6, 12, 14, 15, 18]),
        [x, y] = R.pick([
          [3, 4],
          [4, 5],
          [5, 6],
          [5, 7],
          [7, 8],
          [3, 5],
          [6, 7],
          [5, 8],
        ]),
        a = g * x,
        b = g * y;
      return {
        q: `Am Hafen blinken zwei Leuchtfeuer gleichzeitig auf. Das eine blinkt alle ${a} Sekunden, das andere alle ${b} Sekunden. Nach wie vielen Sekunden blinken sie wieder gleichzeitig?`,
        u: 's',
        rel: 0,
        r: { log: 100 },
        f: '\\operatorname{kgV}(a,b) = \\frac{a\\cdot b}{\\operatorname{ggT}(a,b)}',
        pre: [['Euklidischer Algorithmus', `\\operatorname{ggT}(${b},${a}) = ${g}`]],
        c: `${a}*${b}/${g}`,
        h: [
          [`${a}*${b}`, 'Dann blinken sie zwar gemeinsam, aber nicht zum ersten Mal. Teile durch den ggT.'],
          [`${g}`, 'Das ist der ggT. Gesucht ist das kleinste gemeinsame Vielfache.'],
          [`${a}+${b}`, 'Gesucht ist eine Zahl, die durch beide teilbar ist.'],
        ],
        why: 'Je grösser der gemeinsame Teiler, desto früher treffen sich die beiden wieder.',
      };
    },
    ([a, b]) => {
      let s = a;
      while (s % b) s += a;
      return s;
    },
  ],
  greedy: [
    () => {
      const [a, b] = R.pick([
        [3, 7],
        [4, 5],
        [5, 7],
        [6, 7],
        [7, 9],
        [8, 11],
        [4, 13],
        [5, 11],
        [9, 11],
        [7, 13],
        [9, 10],
        [7, 11],
      ]);
      const n = [];
      let p = a,
        q = b;
      for (let i = 0; i < 5 && p; i++) {
        const k = Math.ceil(q / p),
          P = p * k - q,
          Q = q * k,
          g = gcd(P, Q);
        n.push([k, frac(P, Q)]);
        if (!P) break;
        p = P / g;
        q = Q / g;
      }
      if (n.length !== 3 || n[2][0] > 99999) return null;
      const [, [n2]] = n,
        before = n[1][1].split('/');
      return {
        q: `Zerlege $\\frac{${a}}{${b}}$ mit dem Greedy-Algorithmus in drei Stammbrüche, immer den grösstmöglichen zuerst. Welchen Nenner hat der letzte?`,
        u: '',
        rel: 0,
        r: { log: 1000 },
        f: 'n = \\left\\lceil\\frac{b}{a}\\right\\rceil',
        pre: [
          ['Erster Schritt', `\\frac{${a}}{${b}}-\\frac{1}{${n[0][0]}} = \\frac{${n[0][1].split('/').join('}{')}}`],
          ['Zweiter Schritt', `\\frac{${n[0][1].split('/').join('}{')}}-\\frac{1}{${n2}} = \\frac{${before.join('}{')}}`],
        ],
        c: `${before[1]}/${before[0]}`,
        h: [
          [`${n2}`, 'Das ist der zweite Nenner. Es bleibt noch ein Rest übrig.'],
          [`${n[0][0]}`, 'Das ist der erste Nenner. Zieh diesen Bruch ab und mach mit dem Rest weiter.'],
          [`${b}*${n[0][0]}`, 'Das ist der Nenner nach dem ersten Schritt. Mach mit dem Rest weiter.'],
        ],
        why: 'Der Greedy-Algorithmus findet immer eine Zerlegung, aber die Nenner können schnell sehr gross werden.',
      };
    },
    (n, t) => {
      let [, a, b] = /frac\{(\d+)\}\{(\d+)\}/.exec(t.q).map(Number),
        k;
      for (let i = 0; i < 3; i++) {
        for (k = 1; a * k < b; k++);
        a = a * k - b;
        b *= k;
      }
      return k;
    },
  ],
  euler: [
    () => {
      const y0 = st(20, 200, 20),
        k = R.pick([0.2, 0.4, 0.5, 0.3, -0.2, -0.4]),
        hh = R.pick([1, 0.5]),
        T = 3 * hh,
        q = +(1 + k * hh).toFixed(4);
      return {
        q: `Löse $y' = ${String(k).replace('.', '{,}')}\\,y$ mit $y(0) = ${y0}$ näherungsweise: Mache 3 Euler-Schritte mit $h = ${String(hh).replace('.', '{,}')}$. Welchen Wert $y_3$ bekommst du?`,
        u: '',
        d: 1,
        r: {},
        f: 'y_{k+1} = y_k+h\\cdot f(x_k,y_k)',
        pre: [
          [
            'Jeder Schritt ist hier ein Faktor',
            `y_{k+1} = y_k\\cdot(1${k > 0 ? '+' : '-'}${`${hh}\\cdot ${Math.abs(k)}`.replace(/\./g, '{,}')}) = y_k\\cdot ${String(q).replace('.', '{,}')}`,
          ],
        ],
        c: `${y0}*${q}^3`,
        rel: 0.003,
        h: [
          [`${y0}*e^(${k * T})`, 'Das ist die genaue Lösung. Gefragt ist die Näherung mit drei Schritten.'],
          [`${y0}*(1+${k * T})`, 'Die Steigung ändert sich nach jedem Schritt: Rechne sie mit dem neuen $y$ neu aus.'],
          [`${y0}*${q}`, 'Das ist $y_1$. Mache noch zwei Schritte.'],
          [`${y0}*(1+${k})^3`, 'Vergiss die Schrittweite $h$ nicht.'],
        ],
        why:
          k > 0
            ? `Genau wäre es ${N(y0 * Math.exp(k * T), 1)}. Euler hinkt der steiler werdenden Kurve hinterher.`
            : `Genau wäre es ${N(y0 * Math.exp(k * T), 1)}. Euler fällt hier etwas zu schnell.`,
      };
    },
    (n, t) => {
      const [, k] = /y' = (-?[\d{},]+)\\,y/.exec(t.q),
        K = +k.replace('{,}', '.'),
        hh = +/h = ([\d{},]+)\$/.exec(t.q)[1].replace('{,}', '.');
      let y = +/y\(0\) = (\d+)/.exec(t.q)[1];
      for (let i = 0; i < 3; i++) y += hh * K * y;
      return y;
    },
  ],
  tea: [
    () => {
      const T0 = st(80, 95, 5),
        U = st(18, 24, 2),
        a = R.pick([0.04, 0.05, 0.06, 0.08]),
        t = st(8, 40, 2);
      return {
        q: `Ein Tee ist ${T0} °C heiss, das Zimmer hat ${U} °C. Er kühlt nach Newton ab: $T'(t) = -${String(a).replace('.', '{,}')}\\,(T-${U})$, $t$ in Minuten. Wie warm ist er nach ${t} Minuten?`,
        u: '°C',
        d: 1,
        rel: 0.006,
        r: [U, T0],
        f: 'T(t) = U+(T_0-U)\\cdot e^{-at}',
        c: `${U}+(${T0}-${U})*e^(-${a}*${t})`,
        h: [
          [
            `${T0}*e^(-${a}*${t})`,
            'So würde der Tee auf 0 °C abkühlen. Es nähert sich aber der Zimmertemperatur: Nur der Unterschied zum Zimmer schrumpft.',
          ],
          [`(${T0}-${U})*e^(-${a}*${t})`, 'Das ist der Unterschied zum Zimmer. Zähle die Zimmertemperatur dazu.'],
          [`${T0}-${a}*(${T0}-${U})*${t}`, 'So kühlt er immer gleich schnell ab. Er wird aber immer langsamer kühler.'],
        ],
        why: 'Je kleiner der Unterschied zum Zimmer, desto langsamer kühlt der Tee ab.',
      };
    },
    (n) => {
      let T = n[0];
      const U = n[1],
        a = -n[2],
        m = n.at(-1),
        s = 1e-3;
      for (let x = 0; x < m - 1e-9; x += s) {
        const k = -a * (T - U);
        T += s * -a * (T + (s / 2) * k - U);
      }
      return T;
    },
  ],
  saturate: [
    () => {
      const S = st(200, 1000, 100),
        B = S * R.pick([0.05, 0.1, 0.2]),
        k = R.pick([0.1, 0.15, 0.2, 0.25, 0.3]),
        t = st(3, 12);
      return {
        q: `In einer Schule mit ${N(S)} Leuten kennen ${N(B)} ein neues Lied. Pro Tag lernen es ${N(k * 100)} % von denen kennen, die es noch nicht kennen: $B'(t) = ${String(k).replace('.', '{,}')}\\,(${S}-B)$. Wie viele kennen es nach ${t} Tagen?`,
        u: 'Personen',
        rel: 0.006,
        r: [0, S],
        f: 'B(t) = S-(S-B_0)\\cdot e^{-kt}',
        c: `${S}-(${S}-${B})*e^(-${k}*${t})`,
        h: [
          [`(${S}-${B})*e^(-${k}*${t})`, 'So viele kennen es noch nicht. Zieh sie von allen ab.'],
          [`${B}*e^(${k}*${t})`, 'Das wäre unbegrenztes Wachstum. Hier ist bei allen Leuten der Schule Schluss.'],
          [`${S}*(1-e^(-${k}*${t}))`, 'Am Anfang kennen es schon einige: Rechne mit $S-B_0$.'],
          [`${B}+${k}*(${S}-${B})*${t}`, 'So kämen jeden Tag gleich viele dazu. Es werden aber immer weniger.'],
        ],
        why: 'Am Anfang geht es schnell, dann wird die Kurve flach: Es gibt immer weniger Leute, die es noch nicht kennen.',
      };
    },
    (n) => {
      const [S, B, p] = n,
        t = n.at(-1);
      let A = S - B;
      const s = 1e-3;
      for (let x = 0; x < t - 1e-9; x += s) {
        const m = A - (s / 2) * (p / 100) * A;
        A -= s * (p / 100) * m;
      }
      return S - A;
    },
  ],

  /* ---------------- physics: motion and forces ---------------- */
  thunder: [
    () => {
      const t = st(3, 18);
      return {
        q: `Du siehst einen Blitz und hörst den Donner ${t} Sekunden später. Schall ist 340 m/s schnell. Wie weit weg war der Blitz?`,
        u: 'km',
        d: 2,
        f: 's = v\\cdot t',
        c: `340*${t}/1000`,
        h: [
          [`${t}`, 'Der Schall schafft in einer Sekunde nur einen Drittel Kilometer.'],
          [`340/${t}/10`, 'Weg ist Geschwindigkeit mal Zeit.'],
        ],
        why: 'Drei Sekunden sind etwa ein Kilometer. Das Licht selbst ist praktisch sofort da.',
      };
    },
    ([t, v]) => (v * 3.6 * t) / 3600,
  ],
  avgSpeed: [
    () => {
      const [a, b] = R.pick([
          [60, 30],
          [40, 10],
          [20, 5],
          [30, 15],
          [80, 40],
          [60, 20],
          [90, 45],
          [120, 60],
          [40, 24],
          [100, 60],
          [30, 10],
          [24, 12],
        ]),
        s = R.pick([12, 24, 36, 60]);
      return {
        q: `Du fährst ${s} km hin mit ${a} km/h und den gleichen Weg zurück mit ${b} km/h. Wie gross ist die Durchschnittsgeschwindigkeit für alles zusammen?`,
        u: 'km/h',
        d: 1,
        rel: 0.004,
        r: { from: b },
        f: '\\bar v = \\frac{\\Delta s}{\\Delta t}',
        pre: [['Zeit für beide Wege', `t = \\frac{${s}}{${a}}\\,\\text{h}+\\frac{${s}}{${b}}\\,\\text{h}`]],
        c: `2*${s}/(${s}/${a}+${s}/${b})`,
        h: [
          [`(${a}+${b})/2`, 'Du bist länger langsam unterwegs als schnell. Rechne ganzer Weg durch ganze Zeit.'],
          [`${s}/(${s}/${a}+${s}/${b})`, 'Der ganze Weg ist hin und zurück, also doppelt so lang.'],
        ],
        why: 'Der langsame Weg braucht mehr Zeit und zählt darum stärker. Der Schnitt liegt immer unter dem Mittelwert.',
      };
    },
    ([s, a, b]) => {
      let T = 0;
      for (let i = 0; i < 1000; i++) T += s / 1000 / a + s / 1000 / b;
      return (2 * s) / T;
    },
  ],
  displacement: [
    () => {
      const v = st(3, 12),
        w = st(1, 5),
        t = st(1, 4) * 60,
        n = t / 60;
      return {
        q: `Ein Boot fährt mit ${v} m/s quer über einen Fluss, die Strömung treibt es mit ${w} m/s zur Seite. Wie weit ist es nach ${n} min vom Start entfernt (Luftlinie)?`,
        u: 'm',
        f: 's = \\sqrt{v_x^2+v_y^2}\\cdot t',
        c: `sqrt(${v}^2+${w}^2)*${n}*60`,
        h: [
          [`(${v}+${w})*${t}`, 'Die Geschwindigkeiten stehen senkrecht aufeinander: Addiere als Vektoren, mit Pythagoras.'],
          [`${v}*${t}`, 'Die Strömung fehlt noch.'],
          [`sqrt(${v}^2+${w}^2)`, 'Das ist die Geschwindigkeit. Multipliziere mit der Zeit in Sekunden.'],
          [`sqrt(${v}^2+${w}^2)*${n}`, 'Rechne die Minuten in Sekunden um.'],
        ],
        why: 'Geschwindigkeiten sind Vektoren. Quer zueinander gibt es weniger als die Summe der Beträge.',
      };
    },
    ([v, w, n]) => {
      let x = 0,
        y = 0;
      for (let i = 0; i < n * 60; i++) {
        x += v;
        y += w;
      }
      return Math.hypot(x, y);
    },
  ],
  sprint: [
    () => {
      const v = R.pick([50, 80, 100, 120]),
        t = st(3, 12, 0.5);
      return {
        q: `Ein Auto beschleunigt in ${N(t)} s aus dem Stand auf ${v} km/h. Wie gross ist die mittlere Beschleunigung?`,
        u: 'm/s²',
        d: 2,
        f: '\\bar a = \\frac{\\Delta v}{\\Delta t}',
        pre: [['In m/s', `\\Delta v = \\frac{${v}}{3{,}6}\\,\\text{m/s}`]],
        c: `${v}/3.6/${t}`,
        h: [
          [`${v}*3.6/${t}`, 'Von km/h zu m/s wird geteilt, nicht multipliziert.'],
          [`${t}/(${v}/3.6)`, 'Der Bruch steht auf dem Kopf: Beschleunigung ist $\\Delta v$ durch $\\Delta t$.'],
        ],
        why: 'Zum Vergleich: Im freien Fall sind es 9,81 m/s².',
      };
    },
    ([t, v]) => (v * 1000) / 3600 / t,
  ],
  brake: [
    () => {
      const v = R.pick([30, 40, 50, 60, 80, 100, 120]),
        a = R.pick([4, 5, 6, 7, 8]);
      return {
        q: `Ein Auto fährt ${v} km/h und bremst mit ${a} m/s² bis zum Stillstand. Wie lang ist der Bremsweg?`,
        u: 'm',
        d: 1,
        f: 's = \\frac{v^2}{2a}',
        c: `(${v}/3.6)^2/(2*${a})`,
        h: [
          [`${v}^2/(2*${a})`, KMH],
          [`(${v}/3.6)^2/${a}`, 'Die 2 im Nenner fehlt: $s = \\frac{v^2}{2a}$.'],
          [`(${v}/3.6)/(2*${a})`, 'Du hast das Quadrat vergessen: $v^2$.'],
          [`${v}/3.6/${a}`, 'Das ist die Bremszeit. Gefragt ist der Weg.'],
        ],
        why: 'Doppeltes Tempo heisst vierfacher Bremsweg.',
      };
    },
    ([v, a]) => {
      const u = v / 3.6,
        T = u / a;
      return integ((t) => u - a * t, 0, T);
    },
  ],
  stopWay: [
    () => {
      const v = R.pick([30, 50, 60, 80, 100, 120]),
        a = R.pick([5, 6, 7, 8]),
        t = R.pick([1, 1, 1.5, 2]);
      return {
        q: `Bei ${v} km/h springt ein Reh auf die Strasse. Du reagierst nach ${N(t)} s und bremst dann mit ${a} m/s². Wie lang ist der ganze Anhalteweg?`,
        u: 'm',
        d: 1,
        f: 's = v\\cdot t_R+\\frac{v^2}{2a}',
        c: `${v}/3.6*${t}+(${v}/3.6)^2/(2*${a})`,
        h: [
          [`(${v}/3.6)^2/(2*${a})`, 'Das ist nur der Bremsweg. Während der Reaktionszeit fährst du ungebremst weiter.'],
          [`${v}/3.6*${t}`, 'Das ist nur der Reaktionsweg. Der Bremsweg fehlt.'],
          [`${v}*${t}+${v}^2/(2*${a})`, KMH],
          [`${v}/3.6*${t}+(${v}/3.6)^2/${a}`, 'Beim Bremsweg fehlt die 2 im Nenner.'],
        ],
        why: 'Der Reaktionsweg wächst wie das Tempo, der Bremsweg wie das Quadrat.',
      };
    },
    ([v, t, a]) => {
      let x = 0,
        u = v / 3.6,
        T = 0;
      const s = 1e-4;
      while (u > 0) {
        x += u * s;
        if (T >= t) u -= a * s;
        T += s;
      }
      return x;
    },
  ],
  well: [
    () => {
      const t = st(1, 4.5, 0.5);
      return {
        q: `Du lässt einen Stein in einen Brunnen fallen. Nach ${N(t)} s hörst du ihn aufschlagen. Wie tief ist der Brunnen (ohne Luftwiderstand, Schall sofort)?`,
        need: GR,
        u: 'm',
        d: 1,
        f: 's = \\frac12 g t^2',
        c: `0.5*9.81*${t}^2`,
        h: [
          [`9.81*${t}^2`, 'Der Faktor $\\frac12$ fehlt.'],
          [`9.81*${t}`, 'Das ist die Geschwindigkeit beim Aufprall. Gefragt ist der Weg.'],
          [`0.5*9.81*${t}`, 'Du hast das Quadrat vergessen: $t^2$.'],
          [`(0.5*9.81*${t})^2`, 'Nur die Zeit wird quadriert.'],
        ],
        why: 'Doppelte Fallzeit heisst vierfache Tiefe.',
      };
    },
    ([t]) => integ((x) => 9.81 * x, 0, t),
  ],
  trapez: [
    () => {
      const v = st(8, 30, 2),
        a = st(4, 12, 2),
        b = st(10, 40, 5),
        c = st(4, 12, 2);
      return {
        q: `Ein Tram beschleunigt in ${a} s gleichmässig von 0 auf ${v} m/s, fährt ${b} s gleich schnell und bremst in ${c} s bis zum Stillstand. Wie weit fährt es?`,
        u: 'm',
        f: 's = \\text{Fläche unter dem } v\\text{-}t\\text{-Graphen}',
        c: `0.5*${v}*${a}+${v}*${b}+0.5*${v}*${c}`,
        plot: {
          x: [0, a + b + c],
          poly: [
            [0, 0],
            [a, v],
            [a + b, v],
            [a + b + c, 0],
          ],
          names: ['t', 'v'],
        },
        h: [
          [`${v}*(${a}+${b}+${c})`, 'Beim Anfahren und Bremsen ist das Tram langsamer: Dort ist die Fläche ein Dreieck.'],
          [`${v}*${b}`, 'Das ist nur das Mittelstück. Es fehlen die beiden Dreiecke.'],
          [`0.5*${v}*(${a}+${b}+${c})`, 'Nur Anfahren und Bremsen sind Dreiecke. In der Mitte ist es ein Rechteck.'],
        ],
        why: 'Die Fläche unter dem $v$-$t$-Graphen ist der Weg.',
      };
    },
    ([a, , v, b, c]) => integ((t) => (t < a ? (v * t) / a : t < a + b ? v : v * (1 - (t - a - b) / c)), 0, a + b + c),
  ],
  wheel: [
    () => {
      const d = R.pick([26, 27, 28, 29]) * 2.5,
        v = st(15, 45, 5);
      return {
        q: `Ein Velorad hat ${N(d)} cm Durchmesser. Du fährst ${v} km/h. Wie viele Umdrehungen macht das Rad pro Minute?`,
        u: 'pro min',
        f: 'f = \\frac{v}{2\\pi r} = \\frac{v}{\\pi d}',
        c: `${v}/3.6/(pi*${d}/100)*60`,
        h: [
          [`${v}/3.6/(pi*${d}/100)`, 'Das ist pro Sekunde. Gefragt ist pro Minute.'],
          [`${v}/3.6/(2*pi*${d}/100)*60`, 'Du hast den Durchmesser als Radius eingesetzt.'],
          [`${v}/(pi*${d}/100)*60`, KMH],
        ],
        why: 'Pro Umdrehung kommst du einen Radumfang weit, also gut zwei Meter.',
      };
    },
    ([d, v]) => (v * 1000) / 60 / ((d / 100) * Math.PI),
  ],
  spin: [
    () => {
      const n = R.pick([600, 800, 1000, 1200, 1400, 1600]),
        d = R.pick([44, 48, 50, 52]);
      return {
        q: `Eine Waschmaschine schleudert mit ${N(n)} Umdrehungen pro Minute. Die Trommel hat ${d} cm Durchmesser. Wievielmal so gross wie die Erdbeschleunigung ist die Beschleunigung am Rand?`,
        need: GR,
        u: 'mal g',
        r: { log: 100 },
        f: 'a = \\omega^2 r = (2\\pi f)^2\\cdot r',
        pre: [['Umdrehungen pro Sekunde', `f = \\frac{${n}}{60}\\,\\text{Hz}`]],
        c: `(2*pi*${n}/60)^2*${d / 200}/9.81`,
        h: [
          [`(2*pi*${n}/60)^2*${d / 200}`, 'Das ist in m/s². Teile noch durch $g$.'],
          [`(2*pi*${n}/60)^2*${d / 100}/9.81`, 'Du hast den Durchmesser als Radius eingesetzt.'],
          [`(2*pi*${n})^2*${d / 200}/9.81`, 'Rechne zuerst auf Umdrehungen pro Sekunde um.'],
          [`(${n}/60)^2*${d / 200}/9.81`, 'Es fehlt $2\\pi$: $\\omega = 2\\pi f$.'],
        ],
        why: 'Die Drehzahl steht im Quadrat. Darum bringt schnelleres Schleudern so viel.',
      };
    },
    ([n, d]) => {
      const v = (Math.PI * (d / 100) * n) / 60;
      return (v * v) / (d / 200) / 9.81;
    },
  ],
  curve: [
    () => {
      const m = st(1000, 2000, 100),
        v = st(30, 80, 10),
        r = st(20, 120, 10);
      if ((v / 3.6) ** 2 / r > 9) return null;
      return {
        q: `Ein Auto von ${N(m)} kg fährt mit ${v} km/h durch eine Kurve mit ${r} m Radius. Wie gross ist die Radialkraft, die die Reifen aufbringen?`,
        u: 'N',
        sig: 3,
        f: 'F_r = m\\,\\frac{v^2}{r}',
        r: { log: 100 },
        c: `${m}*(${v}/3.6)^2/${r}`,
        h: [
          [`${m}*${v}^2/${r}`, KMH],
          [`${m}*${v}/3.6/${r}`, 'Du hast das Quadrat vergessen: $v^2$.'],
          [`0.5*${m}*(${v}/3.6)^2`, 'Das ist die Bewegungsenergie. Gefragt ist eine Kraft.'],
        ],
        why: 'Doppeltes Tempo braucht die vierfache Kraft. Darum fliegt man aus engen Kurven.',
      };
    },
    ([m, v, r]) => {
      const u = (v * 1000) / 3600,
        w = u / r;
      return m * w * w * r;
    },
  ],
  equator: [
    () => {
      const [s, a] = R.pick([
        ['am Äquator', 0],
        ['in Kairo', 30],
        ['in Zürich', 47],
        ['in Helsinki', 60],
        ['in Tromsø', 70],
      ]);
      return {
        q: `Die Erde dreht sich in 24 h einmal. Ein Punkt ${s} (geografische Breite ${a}°) bewegt sich dabei auf einem Kreis mit dem Radius ${N(Math.round((6370 * Math.cos(rad(a))) / 10) * 10)} km. Wie schnell ist er?`,
        u: 'km/h',
        r: { log: 100 },
        f: 'v = \\frac{2\\pi r}{T}',
        c: `2*pi*${Math.round((6370 * Math.cos(rad(a))) / 10) * 10}/24`,
        h: [
          [`pi*${Math.round((6370 * Math.cos(rad(a))) / 10) * 10}/24`, 'Der Umfang ist $2\\pi r$: Der Faktor 2 fehlt.'],
          [`${Math.round((6370 * Math.cos(rad(a))) / 10) * 10}/24`, 'Der Weg ist der ganze Kreisumfang $2\\pi r$, nicht der Radius.'],
        ],
        why: 'Du merkst nichts davon, weil sich Boden und Luft mit dir bewegen.',
      };
    },
    ([T, , r]) => {
      let s = 0,
        p = [r, 0];
      for (let i = 1; i <= 1e4; i++) {
        const w = (2 * Math.PI * i) / 1e4,
          q = [r * Math.cos(w), r * Math.sin(w)];
        s += Math.hypot(q[0] - p[0], q[1] - p[1]);
        p = q;
      }
      return s / T;
    },
  ],
  roomAir: [
    () => {
      const a = st(4, 12),
        b = st(3, 9),
        c = R.pick([2.4, 2.5, 3]);
      return {
        q: `Ein Schulzimmer ist ${a} m lang, ${b} m breit und ${N(c)} m hoch. Luft hat die Dichte 1,2 kg/m³. Wie schwer ist die Luft darin?`,
        u: 'kg',
        d: 1,
        r: { log: 100 },
        f: 'm = \\rho\\cdot V',
        c: `1.2*${a}*${b}*${c}`,
        h: [
          [`${a}*${b}*${c}`, 'Das ist das Volumen in m³. Multipliziere mit der Dichte.'],
          [`${a}*${b}*${c}/1.2`, 'Masse ist Dichte mal Volumen, nicht Volumen durch Dichte.'],
        ],
        why: 'Luft wiegt mehr, als man denkt: Ein Kubikmeter ist schwerer als eine Flasche Wasser.',
      };
    },
    ([a, b, c, d]) => {
      const litres = a * 10 * (b * 10) * (c * 10);
      return (litres * d) / 1000;
    },
  ],
  goldBar: [
    () => {
      const [s, d] = R.pick([
          ['Gold', 19.3],
          ['Silber', 10.5],
          ['Blei', 11.3],
          ['Aluminium', 2.7],
          ['Eisen', 7.9],
        ]),
        a = R.pick([20, 25]),
        b = R.pick([6, 8, 10]),
        c = R.pick([4, 5]);
      return {
        q: `Ein Barren aus ${s} (Dichte ${N(d)} g/cm³) ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viele Kilogramm wiegt er?`,
        u: 'kg',
        d: 1,
        rel: 0.004,
        r: { log: 60 },
        f: 'm = \\rho\\cdot V',
        c: `${d}*${a}*${b}*${c}/1000`,
        h: [
          [`${a}*${b}*${c}/${d}/1000`, 'Masse ist Dichte mal Volumen, nicht Volumen durch Dichte.'],
          [`${a}*${b}*${c}/1000`, 'Das ist das Volumen in Litern, also das Gewicht von Wasser. Rechne noch mal die Dichte.'],
        ],
        why: 'Zum Vergleich: Ein Liter Wasser wiegt 1 kg, ein Liter Gold gut 19 kg.',
      };
    },
    ([d, a, b, c]) => d * 1000 * (a / 100) * (b / 100) * (c / 100),
  ],
  carForce: [
    () => {
      const m = st(900, 2000, 100),
        v = R.pick([50, 80, 100]),
        t = st(4, 12);
      return {
        q: `Ein Auto von ${N(m)} kg soll in ${t} s von 0 auf ${v} km/h kommen. Welche resultierende Kraft braucht es?`,
        u: 'N',
        r: { log: 100 },
        sig: 3,
        f: 'F_{res} = m\\cdot a = m\\cdot\\frac{\\Delta v}{\\Delta t}',
        c: `${m}*${v}/3.6/${t}`,
        h: [
          [`${m}*${v}/${t}`, KMH],
          [`${m}*9.81`, 'Das ist die Gewichtskraft. Gefragt ist die Kraft zum Beschleunigen.'],
          [`${v}/3.6/${t}`, 'Das ist die Beschleunigung. Multipliziere mit der Masse.'],
        ],
        why: 'Die Kraft ist nur ein Bruchteil der Gewichtskraft des Autos.',
      };
    },
    ([m], t) => {
      const T = +/in (\d+)/.exec(t.q)[1],
        V = +/auf (\d+)/.exec(t.q)[1];
      const p = m * V * (1000 / 3600);
      return p / T;
    },
  ],
  spring: [
    () => {
      const D = st(50, 400, 50),
        m = st(0.5, 6, 0.5);
      return {
        q: `An einer Feder mit $D = ${D}\\,\\text{N/m}$ hängst du ${N(m)} kg auf. Um wie viele Zentimeter wird sie länger?`,
        need: GR,
        u: 'cm',
        d: 1,
        f: '\\Delta x = \\frac{F}{D} = \\frac{m\\cdot g}{D}',
        c: `${m}*9.81/${D}*100`,
        h: [
          [`${m}/${D}*100`, 'Die Masse ist keine Kraft: Rechne zuerst $F_G = m\\cdot g$.'],
          [`${D}/(${m}*9.81)*100`, 'Der Bruch steht auf dem Kopf: $\\Delta x = \\frac{F}{D}$.'],
        ],
        why: 'Doppelte Masse, doppelte Verlängerung, solange die Feder elastisch bleibt.',
      };
    },
    ([D, m]) => {
      let x = 0;
      while (D * x < m * 9.81) x += 1e-6;
      return x * 100;
    },
  ],
  moon: [
    () => {
      const m = st(50, 90, 5),
        [s, g] = R.pick([
          ['dem Mond', 1.62],
          ['dem Mars', 3.71],
          ['der Venus', 8.87],
          ['dem Merkur', 3.7],
        ]);
      return {
        q: `Jemand hat ${m} kg Masse. Auf ${s} ist $g = ${String(g).replace('.', '{,}')}\\,\\text{m/s}^2$. Welche Gewichtskraft wirkt dort?`,
        u: 'N',
        r: [0, m * 10],
        f: 'F_G = m\\cdot g',
        c: `${m}*${g}`,
        h: [
          [`${m}*9.81`, 'Das ist die Gewichtskraft auf der Erde.'],
          [`${m}`, 'Das ist die Masse in Kilogramm. Gefragt ist die Kraft in Newton.'],
          [`${m}/${g}`, 'Kraft ist Masse mal Ortsfaktor, nicht geteilt.'],
        ],
        why: 'Die Masse bleibt überall gleich. Nur die Gewichtskraft ändert sich.',
      };
    },
    ([m, g]) => (m * 1000 * g) / 1000,
  ],
  friction: [
    () => {
      const m = st(20, 120, 10),
        k = R.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
      return {
        q: `Du schiebst eine Kiste von ${m} kg über einen waagrechten Boden. Die Gleitreibungszahl ist ${N(k)}. Mit welcher Kraft musst du schieben, damit sie gleichmässig rutscht?`,
        need: GR,
        u: 'N',
        r: {},
        f: 'F_R = \\mu\\cdot F_N = \\mu\\cdot m\\cdot g',
        c: `${k}*${m}*9.81`,
        h: [
          [`${m}*9.81`, 'Das ist die Gewichtskraft. Tragen brauchst du die Kiste nicht, nur schieben: mal $\\mu$.'],
          [`${k}*${m}`, 'Die Masse ist keine Kraft: Es fehlt $g$.'],
          [`${m}*9.81/${k}`, 'Die Reibungskraft ist $\\mu$ mal die Normalkraft, nicht geteilt.'],
        ],
        why: 'Bei gleichmässigem Tempo ist deine Kraft genau so gross wie die Reibung.',
      };
    },
    ([m, k]) => {
      const W = k * m * 9.81 * 7;
      return W / 7;
    },
  ],
  incline: [
    () => {
      const m = st(20, 90, 10),
        a = st(5, 40, 5);
      return {
        q: `Ein Schlitten mit Kind (${m} kg) steht auf einem Hang mit ${a}° Neigung. Wie gross ist die Hangabtriebskraft?`,
        need: GR,
        u: 'N',
        deg: true,
        r: [0, m * 10],
        f: 'F_H = m\\cdot g\\cdot\\sin\\alpha',
        c: `${m}*9.81*sin(${a})`,
        h: [
          [`${m}*9.81*cos(${a})`, 'Das ist die Normalkraft. Der Hangabtrieb gehört zum Sinus.'],
          [`${m}*sin(${a})`, 'Es fehlt $g$: Zuerst die Gewichtskraft.'],
          [`${m}*9.81*${a}/90`, 'Die Kraft wächst nicht gleichmässig mit dem Winkel, sondern mit dem Sinus.'],
          [`${m}*9.81`, 'Das ist die ganze Gewichtskraft. Nur ein Teil davon zieht den Hang hinunter.'],
        ],
        why: 'Bei 30° ist es genau die Hälfte der Gewichtskraft. Danach wächst der Anteil langsamer.',
      };
    },
    ([m, a]) => {
      const G = m * 9.81,
        FN = G * Math.cos(rad(a));
      return Math.sqrt(G * G - FN * FN);
    },
  ],
  slackline: [
    () => {
      const m = st(50, 90, 5),
        a = st(3, 20);
      return {
        q: `Eine Person von ${m} kg steht in der Mitte einer Slackline. Das Band hängt auf beiden Seiten um ${a}° unter der Horizontalen. Welche Kraft zieht im Band?`,
        need: GR,
        u: 'N',
        sig: 3,
        deg: true,
        r: { log: 100 },
        f: '2\\,F\\sin\\alpha = m\\cdot g',
        c: `${m}*9.81/(2*sin(${a}))`,
        h: [
          [`${m}*9.81/2`, 'Nur die senkrechten Anteile tragen die Person. Sie sind klein, darum muss $F$ gross sein.'],
          [`${m}*9.81/sin(${a})`, 'Zwei Bandhälften tragen zusammen: Teile noch durch 2.'],
          [`${m}*9.81/(2*cos(${a}))`, 'Der senkrechte Anteil gehört hier zum Sinus, weil der Winkel zur Horizontalen gemessen ist.'],
          [`${m}*9.81*sin(${a})`, 'Die gesuchte Kraft steht in der Gleichung beim Sinus: Teile durch $2\\sin\\alpha$.'],
        ],
        why: 'Je flacher das Band, desto grösser die Kraft. Ganz waagrecht könnte es niemanden tragen.',
      };
    },
    ([m, a]) => {
      let lo = 0,
        hi = 1e6;
      for (let i = 0; i < 80; i++) {
        const F = (lo + hi) / 2;
        if (2 * F * Math.cos(rad(90 - a)) < m * 9.81) lo = F;
        else hi = F;
      }
      return lo;
    },
  ],
  resultant: [
    () => {
      const a = st(100, 600, 50),
        b = st(100, 600, 50);
      return {
        q: `Zwei Schlepper ziehen ein Schiff, einer mit ${a} kN nach Norden, der andere mit ${b} kN nach Osten. Wie gross ist die resultierende Kraft?`,
        u: 'kN',
        r: {},
        f: 'F = \\sqrt{F_1^2+F_2^2}',
        c: `sqrt(${a}^2+${b}^2)`,
        h: [
          [`${a}+${b}`, 'Das gilt nur, wenn beide in dieselbe Richtung ziehen.'],
          [`sqrt(${a}+${b})`, 'Quadriere jede Kraft, bevor du addierst.'],
          [`abs(${a}-${b})`, 'Das gilt für entgegengesetzte Kräfte. Hier stehen sie senkrecht aufeinander.'],
        ],
        why: 'Die Resultierende liegt immer zwischen der grösseren Kraft und der Summe, wenn beide senkrecht stehen.',
      };
    },
    ([a, b]) => {
      const w = Math.atan2(a, b);
      return a * Math.sin(w) + b * Math.cos(w);
    },
  ],
  impact: [
    () => {
      const m = st(40, 80, 5),
        v = R.pick([30, 36, 50, 54, 72]),
        t = R.pick([0.05, 0.1, 0.2]);
      return {
        q: `Bei einem Aufprall mit ${v} km/h bremst der Sicherheitsgurt eine Person von ${m} kg in ${N(t)} s bis zum Stillstand. Wie gross ist die mittlere Kraft?`,
        u: 'N',
        sig: 3,
        r: { log: 100 },
        f: 'F = \\frac{\\Delta p}{\\Delta t} = \\frac{m\\cdot\\Delta v}{\\Delta t}',
        c: `${m}*${v}/3.6/${t}`,
        h: [
          [`${m}*${v}/${t}`, KMH],
          [`${m}*9.81`, 'Das ist die Gewichtskraft. Hier geht es um das Abbremsen.'],
          [`${m}*${v}/3.6*${t}`, 'Teile durch die Zeit. Je kürzer sie ist, desto grösser die Kraft.'],
          [`${m}*${v}/3.6`, 'Das ist der Impuls. Teile noch durch die Zeit.'],
        ],
        why: 'Doppelt so lange bremsen heisst halbe Kraft. Genau das machen Gurt, Airbag und Knautschzone.',
      };
    },
    ([v, m, t]) => {
      const u = v / 3.6,
        s = (u * t) / 2;
      return (0.5 * m * u * u) / s;
    },
  ],

  /* ---------------- impulse, energy, power ---------------- */
  inelastic: [
    () => {
      const m1 = st(800, 2000, 200),
        m2 = st(800, 2000, 200),
        v = st(20, 90, 10);
      if (m1 === m2) return null;
      return {
        q: `Ein Auto von ${N(m1)} kg fährt mit ${v} km/h auf ein stehendes Auto von ${N(m2)} kg auf. Beide bleiben ineinander verkeilt. Wie schnell rutschen sie weiter?`,
        u: 'km/h',
        d: 1,
        r: [0, v],
        f: 'u = \\frac{m_1v_1+m_2v_2}{m_1+m_2}',
        c: `${m1}*${v}/(${m1}+${m2})`,
        h: [
          [`${v}/2`, 'Das gilt nur bei gleichen Massen.'],
          [`${m2}*${v}/(${m1}+${m2})`, 'Im Zähler steht das Auto, das sich bewegt.'],
          [
            `${v}*sqrt(${m1}/(${m1}+${m2}))`,
            'Die Bewegungsenergie bleibt nicht erhalten, ein Teil verformt das Blech. Rechne mit dem Impuls.',
          ],
          [`${m1}*${v}/${m2}`, 'Danach bewegen sich beide zusammen: Teile durch die Summe der Massen.'],
        ],
        why: 'Der Impuls bleibt, die Bewegungsenergie nicht: Ein Teil steckt im verbogenen Blech.',
      };
    },
    ([a, v, b]) => {
      let u = v,
        w = 0;
      for (let i = 0; i < 1e5; i++) {
        const J = (u - w) * 50;
        u -= J / a;
        w += J / b;
      }
      return u;
    },
  ],
  lostEnergy: [
    () => {
      const m1 = st(2, 10),
        m2 = st(2, 20),
        v = st(2, 9);
      return {
        q: `Eine Knetkugel (${m1 * 100} g) fliegt mit ${v} m/s auf eine ruhende Kugel (${m2 * 100} g) und bleibt kleben. Wie viel Prozent der Bewegungsenergie gehen in Verformung und Wärme über?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: '\\frac{\\Delta E}{E} = \\frac{m_2}{m_1+m_2}',
        pre: [
          [
            'Gemeinsame Geschwindigkeit',
            `u = \\frac{${m1 * 100}\\cdot ${v}}{${(m1 + m2) * 100}}\\,\\text{m/s} \\approx ${((m1 * v) / (m1 + m2)).toFixed(2).replace('.', '{,}')}\\,\\text{m/s}`,
          ],
          ['Energie vorher und nachher vergleichen', '1-\\frac{(m_1+m_2)\\,u^2}{m_1\\,v^2}'],
        ],
        c: `(1-${m1}/(${m1}+${m2}))*100`,
        h: [
          [`${m1}/(${m1}+${m2})*100`, 'So viel Bewegungsenergie bleibt übrig. Gefragt ist der verlorene Teil.'],
          [`(1-(${m1}/(${m1}+${m2}))^2)*100`, 'Nach dem Stoss bewegt sich die ganze Masse, nicht nur die erste Kugel.'],
          ['0', 'Das wäre ein elastischer Stoss. Hier kleben die Kugeln zusammen.'],
        ],
        why: 'Je schwerer das ruhende Ziel, desto mehr Energie geht beim Zusammenkleben verloren. Der Impuls bleibt trotzdem.',
      };
    },
    ([a, v, b]) => {
      const u = (a * v) / (a + b),
        E = a * v * v;
      return (100 * (E - (a + b) * u * u)) / E;
    },
  ],
  elastic: [
    () => {
      const m1 = st(1, 9),
        m2 = st(1, 9),
        v = st(2, 12);
      if (m1 === m2) return null;
      return {
        q: `Ein Modell-Curlingstein von ${m1} kg gleitet mit ${v} m/s zentral auf einen ruhenden von ${m2} kg. Der Stoss ist vollkommen elastisch. Wie schnell ist der zweite danach?`,
        u: 'm/s',
        d: 1,
        rel: 0.008,
        f: 'u_2 = \\frac{2m_1v_1+(m_2-m_1)v_2}{m_1+m_2}',
        c: `2*${m1}*${v}/(${m1}+${m2})`,
        h: [
          [`${m1}*${v}/(${m1}+${m2})`, 'Das gilt, wenn beide zusammenkleben. Elastisch ist es doppelt so viel.'],
          [`abs(${m1}-${m2})*${v}/(${m1}+${m2})`, 'Das ist die Geschwindigkeit des ersten danach.'],
          [`${v}`, 'Das gilt nur bei gleichen Massen.'],
          [`${m1}*${v}/${m2}`, 'Das erste bleibt nicht stehen, es behält einen Teil des Impulses.'],
        ],
        why: 'Trifft etwas Schweres auf etwas Leichtes, fliegt das Leichte schneller weg, höchstens doppelt so schnell.',
      };
    },
    ([a, v, b]) => {
      let u = v,
        w = 0,
        x = 0;
      const k = 4000,
        s = 1e-5;
      do {
        const F = k * Math.max(0, x);
        x += (u - w) * s;
        u -= (F * s) / a;
        w += (F * s) / b;
      } while (x > 0);
      return w;
    },
  ],
  oblique: [
    () => {
      const m1 = st(1000, 2000, 200),
        m2 = st(1000, 2000, 200),
        v1 = st(30, 70, 10),
        v2 = st(30, 70, 10);
      return {
        q: `An einer Kreuzung stossen zwei Autos zusammen: ${N(m1)} kg mit ${v1} km/h nach Osten, ${N(m2)} kg mit ${v2} km/h nach Norden. Sie bleiben verkeilt. Wie schnell sind sie direkt danach?`,
        u: 'km/h',
        d: 1,
        r: {},
        f: '|\\vec p| = \\sqrt{p_x^2+p_y^2}\\,,\\quad u = \\frac{|\\vec p|}{m_1+m_2}',
        c: `sqrt((${m1}*${v1})^2+(${m2}*${v2})^2)/(${m1}+${m2})`,
        h: [
          [`(${m1}*${v1}+${m2}*${v2})/(${m1}+${m2})`, 'Die Impulse stehen senkrecht aufeinander: Addiere sie mit Pythagoras.'],
          [`sqrt(${v1}^2+${v2}^2)`, 'Rechne mit Impulsen, nicht nur mit Geschwindigkeiten: Die Massen gehören dazu.'],
          [`sqrt(${v1}^2+${v2}^2)/2`, 'Das gilt nur bei gleichen Massen.'],
        ],
        why: 'Aus der Richtung nach dem Stoss kann die Polizei berechnen, wer zu schnell war.',
      };
    },
    ([a, u, b, w]) => {
      const M = a + b;
      return Math.hypot((a * u) / M, (b * w) / M);
    },
  ],
  hike: [
    () => {
      const m = st(50, 90, 5),
        hh = st(400, 1600, 100),
        [s, E] = R.pick([
          ['Tafel Schokolade (100 g)', 2300],
          ['Banane', 400],
          ['Gipfeli', 900],
          ['Cervelat', 1100],
        ]);
      return {
        q: `Du (${m} kg mit Rucksack) steigst ${N(hh)} Höhenmeter auf. Wie viel Prozent der Energie von 1 ${s} mit ${N(E)} kJ steckt in dieser Hubarbeit?`,
        need: GR,
        u: '%',
        d: 0,
        r: { log: 60 },
        rel: 0.012,
        f: 'W_H = m\\cdot g\\cdot h',
        pre: [['Hubarbeit in kJ', `W = \\frac{${m}\\cdot 9{,}81\\cdot ${hh}}{1000}\\,\\text{kJ}`]],
        c: `${m}*9.81*${hh}/1000/${E}*100`,
        h: [
          [`${m}*${hh}/1000/${E}*100`, 'Es fehlt $g$: Arbeit ist Kraft mal Weg.'],
          [`${m}*9.81*${hh}/1000`, 'Das ist die Hubarbeit in kJ. Teile sie durch die Energie des Essens.'],
          [`${E}/(${m}*9.81*${hh}/1000)*100`, 'Der Bruch steht auf dem Kopf.'],
        ],
        why: 'Dein Körper braucht etwa viermal so viel, weil Muskeln nur rund 25 % in Arbeit umsetzen.',
      };
    },
    ([m, hh, ...r]) => {
      const E = r.at(-1),
        F = m * 9.81;
      let W = 0;
      for (let i = 0; i < hh; i++) W += F;
      return ((W / 1000) * 100) / E;
    },
  ],
  crashHeight: [
    () => {
      const v = R.pick([30, 40, 50, 60, 80, 100, 120]);
      return {
        q: `Ein Auto prallt mit ${v} km/h in eine Mauer. Aus welcher Höhe müsste es fallen, um gleich schnell aufzuprallen?`,
        need: GR,
        u: 'm',
        d: 1,
        f: 'h = \\frac{v^2}{2g}',
        c: `(${v}/3.6)^2/(2*9.81)`,
        h: [
          [`${v}^2/(2*9.81)`, KMH],
          [`(${v}/3.6)^2/9.81`, 'Die 2 im Nenner fehlt: $\\frac12mv^2 = mgh$.'],
          [`${v}/3.6/(2*9.81)`, 'Du hast das Quadrat vergessen: $v^2$.'],
        ],
        why: 'Die Masse kürzt sich weg. 50 km/h sind wie ein Sturz aus dem dritten Stock.',
      };
    },
    ([v]) => {
      const u = v / 3.6;
      let lo = 0,
        hi = 500;
      for (let i = 0; i < 80; i++) {
        const m = (lo + hi) / 2;
        if (Math.sqrt(2 * 9.81 * m) < u) lo = m;
        else hi = m;
      }
      return lo;
    },
  ],
  slide: [
    () => {
      const hh = st(2, 60, 2);
      return {
        q: `Ein Bob startet aus dem Stand und fährt ${hh} m tiefer (ohne Reibung). Wie schnell ist er unten?`,
        need: GR,
        u: 'km/h',
        d: 1,
        f: 'v = \\sqrt{2gh}',
        c: `sqrt(2*9.81*${hh})*3.6`,
        h: [
          [`sqrt(2*9.81*${hh})/3.6`, 'Von m/s zu km/h wird multipliziert.'],
          [`sqrt(9.81*${hh})*3.6`, 'Der Faktor 2 unter der Wurzel fehlt.'],
          [`2*9.81*${hh}*3.6`, 'Ziehe noch die Wurzel.'],
        ],
        why: 'Weder Masse noch Steilheit spielen eine Rolle, nur der Höhenunterschied.',
      };
    },
    ([hh]) => {
      let v = 0,
        x = 0;
      const s = 1e-4;
      while (x < hh) {
        v += 9.81 * s;
        x += v * s;
      }
      return v * 3.6;
    },
  ],
  bulletCar: [
    () => {
      const m = st(60, 100, 10),
        v = st(20, 60, 5);
      return {
        q: `Wie viel Bewegungsenergie hast du auf dem Velo bei ${v} km/h, wenn du mit Velo ${m} kg schwer bist?`,
        u: 'J',
        sig: 3,
        r: { log: 100 },
        f: 'E_{kin} = \\frac12mv^2',
        c: `0.5*${m}*(${v}/3.6)^2`,
        h: [
          [`0.5*${m}*${v}^2`, KMH],
          [`${m}*(${v}/3.6)^2`, 'Der Faktor $\\frac12$ fehlt.'],
          [`0.5*${m}*${v}/3.6`, 'Du hast das Quadrat vergessen: $v^2$.'],
        ],
        why: 'Doppeltes Tempo heisst vierfache Energie, und die muss die Bremse aufnehmen.',
      };
    },
    ([v, m]) => integ((u) => m * u, 0, v / 3.6),
  ],
  stairs: [
    () => {
      const m = st(50, 90, 5),
        n = st(40, 200, 20),
        t = st(20, 90, 10);
      return {
        q: `Du (${m} kg) rennst eine Treppe mit ${n} Stufen zu je 17 cm in ${t} s hoch. Welche Leistung bringst du dabei?`,
        need: GR,
        u: 'W',
        f: 'P = \\frac{W}{t} = \\frac{m\\cdot g\\cdot h}{t}',
        c: `${m}*9.81*${n}*0.17/${t}`,
        h: [
          [`${m}*9.81*${n}*0.17`, 'Das ist die Arbeit in Joule. Teile durch die Zeit.'],
          [`${m}*${n}*0.17/${t}`, 'Es fehlt $g$.'],
        ],
        why: 'Ein Wasserkocher braucht rund 2000 W. So viel schafft kaum jemand, auch nicht kurz.',
      };
    },
    ([m, n, , t]) => m * 9.81 * ((n * 17) / 100 / t),
  ],
  chainEff: [
    () => {
      const a = st(35, 60, 5),
        b = R.pick([90, 92, 95]),
        c = st(20, 90, 10);
      return {
        q: `Ein Kraftwerk hat ${a} % Wirkungsgrad, die Stromleitung ${b} %, dein Gerät ${c} %. Wie gross ist der gesamte Wirkungsgrad?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: '\\eta_{ges} = \\eta_1\\cdot\\eta_2\\cdot\\eta_3',
        c: `${a}/100*${b}/100*${c}/100*100`,
        h: [
          [`(${a}+${b}+${c})/3`, 'Wirkungsgrade werden multipliziert, nicht gemittelt: Jede Stufe bekommt nur den Rest der vorigen.'],
          [`${a}*${b}/100`, 'Dein Gerät fehlt noch.'],
          [`${c}`, 'Das ist nur die letzte Stufe.'],
        ],
        why: 'Der Gesamtwirkungsgrad ist immer kleiner als der schlechteste einzelne.',
      };
    },
    ([a, b, c]) => {
      let E = 1;
      for (const x of [a, b, c]) E -= E * (1 - x / 100);
      return E * 100;
    },
  ],

  /* ---------------- pressure and buoyancy ---------------- */
  heel: [
    () => {
      const m = st(45, 80, 5),
        A = R.pick([0.5, 0.8, 1, 1.5, 2]);
      return {
        q: `Eine Person von ${m} kg steht kurz auf einem einzigen Absatz mit ${N(A)} cm² Fläche. Wie gross ist der Druck auf den Boden?`,
        need: GR,
        u: 'bar',
        d: 1,
        r: { log: 1000 },
        f: 'p = \\frac{F}{A} = \\frac{m\\cdot g}{A}',
        pre: [['Umrechnen', '1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2,\\quad 1\\,\\text{bar} = 10^5\\,\\text{Pa}']],
        c: `${m}*9.81/(${A}*10^(-4))/10^5`,
        h: [
          [`${m}/(${A}*10^(-4))/10^5`, 'Die Masse ist keine Kraft: Es fehlt $g$.'],
          [`${m}*9.81*${A}/10`, 'Druck ist Kraft durch Fläche, nicht mal Fläche.'],
          [`${m}*9.81/(${A}*10^(-2))/10^5`, 'Achtung bei Flächen: 1 cm² sind $10^{-4}$ m², nicht $10^{-2}$ m².'],
        ],
        why: 'Ein Autoreifen hat gut 2 bar. Nicht die Kraft ist gross, sondern die Fläche klein.',
      };
    },
    ([m, A]) => (m * 9.81) / A / 10,
  ],
  dive: [
    () => {
      const [s, d] = R.pick([
        ['im Freibad am Beckenboden', 5],
        ['im Rhein', 8],
        ['im Zürichsee', 136],
        ['im Genfersee', 310],
        ['im Bodensee', 251],
        ['im Walensee', 145],
        ['im Meer beim Tauchen', 40],
        ['im Meer beim Tauchen', 25],
      ]);
      return {
        q: `Wie gross ist der Schweredruck des Wassers in ${d} m Tiefe, etwa ${s}? Rechne mit $\\rho = 1000\\,\\text{kg/m}^3$.`,
        need: GR,
        u: 'bar',
        d: 2,
        rel: 0.005,
        r: { log: 200 },
        f: 'p = \\rho\\cdot g\\cdot h',
        pre: [['Umrechnen', '1\\,\\text{bar} = 10^5\\,\\text{Pa}']],
        c: `1000*9.81*${d}/10^5`,
        h: [
          [`1000*9.81*${d}/10^5+1`, 'Du hast den Luftdruck dazugezählt. Gefragt ist nur der Druck des Wassers.'],
          [`1000*${d}/10^5`, 'Es fehlt $g$.'],
        ],
        why: 'Alle 10 m Tiefe kommt rund 1 bar dazu, also noch einmal der Luftdruck.',
      };
    },
    ([d]) => {
      let p = 0;
      for (let i = 0; i < d * 10; i++) p += 1000 * 9.81 * 0.1;
      return p / 1e5;
    },
  ],
  jack: [
    () => {
      const F = st(50, 300, 50),
        a = R.pick([2, 3, 4, 5]),
        A = st(80, 400, 20);
      return {
        q: `Bei einem hydraulischen Wagenheber drückst du mit ${F} N auf einen Kolben von ${a} cm². Der grosse Kolben hat ${A} cm². Wie viele Kilogramm hebt er?`,
        need: GR,
        u: 'kg',
        r: { log: 100 },
        f: 'F_2 = F_1\\cdot\\frac{A_2}{A_1}\\,,\\quad m = \\frac{F_2}{g}',
        c: `${F}*${A}/${a}/9.81`,
        h: [
          [`${F}*${A}/${a}`, 'Das ist die Kraft in Newton. Für die Masse teilst du durch $g$.'],
          [`${F}*${a}/${A}/9.81`, 'Der Bruch steht auf dem Kopf: Der grosse Kolben bekommt die grosse Kraft.'],
          [`${F}*(${A}/${a})^2/9.81`, 'Die Flächen sind schon Flächen. Kein Quadrat mehr.'],
        ],
        why: 'Geschenkt ist nichts: Dafür musst du viele Male pumpen, der grosse Kolben steigt nur wenig.',
      };
    },
    ([F, a, A]) => {
      const p = F / (a / 1e4);
      return (p * (A / 1e4)) / 9.81;
    },
  ],
  stone: [
    () => {
      const V = st(2, 15),
        d = R.pick([2.4, 2.5, 2.6, 2.7, 3]);
      return {
        q: `Ein Stein hat ${V} Liter Volumen und die Dichte ${N(d)} kg/l. Du hebst ihn unter Wasser (1 kg/l) an. Welche Kraft brauchst du?`,
        need: GR,
        u: 'N',
        d: 1,
        f: 'F = F_G-F_A = (\\rho_K-\\rho_{Fl})\\cdot V\\cdot g',
        c: `(${d}-1)*${V}*9.81`,
        h: [
          [`${d}*${V}*9.81`, 'Das ist die Gewichtskraft an der Luft. Zieh den Auftrieb ab.'],
          [`${V}*9.81`, 'Das ist der Auftrieb. Zieh ihn von der Gewichtskraft ab.'],
          [`(${d}-1)*${V}`, 'Es fehlt $g$.'],
          [`(${d}+1)*${V}*9.81`, 'Der Auftrieb hilft dir: abziehen, nicht addieren.'],
        ],
        why: 'Der Auftrieb ist so gross wie die Gewichtskraft des verdrängten Wassers.',
      };
    },
    ([V, d, w]) => {
      const G = V * d * 9.81,
        up = V * w * 9.81;
      return G - up;
    },
  ],
  iceberg: [
    () => {
      const [a, b, x, y] = R.pick([
        ['Ein Eisberg', 'im Meer', 920, 1030],
        ['Ein Eiswürfel', 'im Süsswasser', 920, 1000],
        ['Ein Tannenstamm', 'im See', 470, 1000],
        ['Ein Eichenstamm', 'im See', 690, 1000],
        ['Ein Buchenbalken', 'im Meer', 720, 1030],
        ['Ein Korkstück', 'im See', 200, 1000],
        ['Ein Balsafloss', 'im Meer', 160, 1025],
      ]);
      return {
        q: `${a} mit der Dichte ${x} kg/m³ schwimmt ${b} (${N(y)} kg/m³). Wie viel Prozent seines Volumens schauen aus dem Wasser?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: '\\frac{V_{ein}}{V} = \\frac{\\rho_K}{\\rho_{Fl}}',
        c: `(1-${x}/${y})*100`,
        h: [
          [`${x}/${y}*100`, 'Das ist der Teil unter Wasser. Gefragt ist der Teil darüber.'],
          [`${y - x}/${x}*100`, 'Teile durch die Dichte des Wassers, nicht durch die des Körpers.'],
        ],
        why: 'Je näher die Dichte beim Wasser, desto tiefer liegt der Körper.',
      };
    },
    ([x], t) => {
      const Y = +/\(([\d ]+) ?\u00a0?kg/.exec(t.q)[1].replace(' ', '');
      let d = 0;
      while (Y * d < x) d += 1e-6;
      return (1 - d) * 100;
    },
  ],

  /* ---------------- orbits ---------------- */
  orbitV: [
    () => {
      const [s, hh] = R.pick([
        ['Die Raumstation ISS', 400],
        ['Ein Starlink-Satellit', 550],
        ['Das Hubble-Teleskop', 520],
        ['Ein Wettersatellit', 850],
        ['Ein GPS-Satellit', 20200],
      ]);
      return {
        q: `${s} kreist in ${N(hh)} km Höhe um die Erde. Wie lange dauert ein Umlauf?`,
        need: 'Erdradius 6370 km, $GM = 3{,}986\\cdot 10^{14}\\,\\text{m}^3/\\text{s}^2$',
        u: 'min',
        sig: 3,
        r: { log: 200 },
        f: 'T = 2\\pi\\sqrt{\\frac{r^3}{GM}}',
        pre: [
          [
            'Radius vom Erdmittelpunkt aus',
            `r = ${6370 + hh}\\,\\text{km} = ${String((6370 + hh) / 1000).replace('.', '{,}')}\\cdot 10^{6}\\,\\text{m}`,
          ],
        ],
        c: `2*pi*sqrt((${(6370 + hh) / 1000}*10^6)^3/(3.986*10^14))/60`,
        h: [
          [`2*pi*sqrt((${hh / 1000}*10^6)^3/(3.986*10^14))/60`, 'Der Radius zählt vom Erdmittelpunkt aus: Erdradius plus Höhe.'],
          [`2*pi*sqrt((${(6370 + hh) / 1000}*10^6)^3/(3.986*10^14))`, 'Das ist in Sekunden. Gefragt sind Minuten.'],
          [`sqrt((${(6370 + hh) / 1000}*10^6)^3/(3.986*10^14))/60`, 'Der Faktor $2\\pi$ fehlt.'],
        ],
        why: 'Je höher die Bahn, desto länger der Umlauf. Die Masse des Satelliten spielt keine Rolle.',
      };
    },
    ([hh]) => {
      const r = (6370 + hh) * 1000,
        g = 9.81 * (6370 / (6370 + hh)) ** 2,
        v = Math.sqrt((3.986e14 / r / r) * r);
      return g > 0 ? (2 * Math.PI * r) / v / 60 : 0;
    },
  ],
  people: [
    () => {
      const a = st(50, 90, 10),
        b = st(50, 90, 10),
        r = R.pick([0.5, 1, 2]);
      return {
        q: `Zwei Menschen mit ${a} kg und ${b} kg stehen ${N(r)} m voneinander entfernt. Mit welcher Kraft ziehen sie sich durch die Gravitation an? (Eine Mücke wiegt etwa 0,00002 N.)`,
        need: '$G = 6{,}67\\cdot 10^{-11}\\,\\text{m}^3/(\\text{kg·s}^2)$',
        u: 'N',
        sig: 3,
        r: { log: 1e6 },
        f: 'F = G\\,\\frac{m_1m_2}{r^2}',
        c: `6.67*10^(-11)*${a}*${b}/${r}^2`,
        h: [
          [`6.67*10^(-11)*${a}*${b}/${r}`, 'Der Abstand steht im Quadrat.'],
          [`6.67*10^(-11)*(${a}+${b})/${r}^2`, 'Die Massen werden multipliziert, nicht addiert.'],
        ],
        why: 'Die Gravitation ist winzig. Spürbar wird sie erst bei Massen wie der Erde.',
      };
    },
    ([a, b, r]) => (6.67e-11 * a * b) / (r * r),
  ],
  planet: [
    () => {
      const [s, a] = R.pick([
        ['Merkur', 0.387],
        ['Venus', 0.723],
        ['Mars', 1.52],
        ['Jupiter', 5.2],
        ['Saturn', 9.54],
        ['Uranus', 19.2],
        ['Neptun', 30.1],
      ]);
      return {
        q: `${s} ist ${N(a)}-mal so weit von der Sonne entfernt wie die Erde. Wie viele Erdenjahre dauert dort ein Umlauf?`,
        u: 'Jahre',
        sig: 3,
        r: { log: 60 },
        f: '\\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3}',
        pre: [['Für die Erde gilt', 'T_2 = 1\\,\\text{Jahr}']],
        c: `sqrt(${a}^3)`,
        h: [
          [`${a}`, 'Weiter aussen ist der Weg länger und der Planet erst noch langsamer: $T^2 = a^3$.'],
          [`${a}^3`, 'Das ist $T^2$. Ziehe noch die Wurzel.'],
          [`root(${a}^2, 3)`, 'Umgekehrt: Das Quadrat gehört zur Zeit, die dritte Potenz zum Abstand.'],
          [`${a}^2`, 'Es ist nicht das Quadrat, sondern $T^2 = a^3$.'],
        ],
        why: 'Weiter aussen wird der Weg länger und das Tempo kleiner. Darum wächst die Zeit schneller als der Abstand.',
      };
    },
    ([a]) => {
      const GM = 4 * Math.PI ** 2,
        v = Math.sqrt(GM / a);
      return (2 * Math.PI * a) / v;
    },
  ],
  geo: [
    () => {
      const [s, T, R0, GM, e] = R.pick([
        ['die Erde', 23.93, 6370, 3.986, 14],
        ['den Mars', 24.62, 3390, 4.283, 13],
        ['den Jupiter', 9.93, 69900, 1.267, 17],
        ['den Saturn', 10.66, 58200, 3.793, 16],
      ]);
      return {
        q: `Ein Satellit soll immer über demselben Punkt am Äquator stehen. Er kreist dafür in ${N(T)} h einmal um ${s} (Radius ${N(R0)} km). In welcher Höhe über dem Boden?`,
        need: `$GM = ${String(GM).replace('.', '{,}')}\\cdot 10^{${e}}\\,\\text{m}^3/\\text{s}^2$`,
        u: 'km',
        sig: 3,
        r: { log: 200 },
        f: 'r = \\sqrt[3]{\\frac{GMT^2}{4\\pi^2}}\\,,\\quad h = r-R',
        c: `root(${GM}*10^${e}*(${T}*3600)^2/(4*pi^2), 3)/1000-${R0}`,
        h: [
          [`root(${GM}*10^${e}*(${T}*3600)^2/(4*pi^2), 3)/1000`, 'Das ist der Abstand vom Mittelpunkt. Zieh den Radius ab.'],
          [`sqrt(${GM}*10^${e}*(${T}*3600)^2/(4*pi^2))/1000`, 'Es ist $r^3$: Du brauchst die dritte Wurzel.'],
        ],
        why: 'Nur in einer einzigen Höhe dreht sich der Satellit genau so schnell wie der Planet.',
      };
    },
    ([T, R0], t) => {
      const [, m, e] = /GM = ([\d{},]+)\\cdot 10\^\{(\d+)\}/.exec(t.need),
        GM = +m.replace('{,}', '.') * 10 ** e;
      let lo = 1e5,
        hi = 1e10;
      for (let i = 0; i < 200; i++) {
        const r = (lo + hi) / 2;
        if (2 * Math.PI * Math.sqrt(r ** 3 / GM) < T * 3600) lo = r;
        else hi = r;
      }
      return lo / 1000 - R0;
    },
  ],

  /* ---------------- heat ---------------- */
  rail: [
    () => {
      const [s, l, a, b] = R.pick([
          ['Der Eiffelturm (Eisen)', 300, 0.012, 'höher'],
          ['Eine Eisenbahnschiene aus Stahl', 120, 0.012, 'länger'],
          ['Die Fahrbahn einer Betonbrücke', 500, 0.012, 'länger'],
          ['Eine Fahrleitung aus Kupfer', 800, 0.017, 'länger'],
          ['Ein Aluminiumgeländer', 40, 0.024, 'länger'],
        ]),
        dT = st(20, 60, 5);
      return {
        q: `${s} ist ${l} m lang. Pro Meter und Grad dehnt sich das Material um ${N(a)} mm. Wie viele Zentimeter wird das Bauwerk ${b}, wenn es ${dT} K wärmer wird?`
          .replace('(Eisen) ist', '(Eisen) misst')
          .replace('m lang. Pro Meter', b === 'höher' ? 'm. Pro Meter' : 'm lang. Pro Meter'),
        u: 'cm',
        d: 1,
        r: { log: 100 },
        f: '\\Delta l = \\alpha\\cdot l_0\\cdot\\Delta T',
        c: `${a}*${l}*${dT}/10`,
        h: [
          [`${a}*${l}*${dT}*3/10`, 'Der Faktor 3 gilt für das Volumen. Gefragt ist die Länge.'],
          [`${a}*${l}/10`, 'Das ist die Ausdehnung pro Grad. Multipliziere mit dem Temperaturunterschied.'],
          [`${a}*${l}*(${dT}+273)/10`, 'Es zählt der Unterschied der Temperatur. Da ist nichts umzurechnen.'],
        ],
        why: 'Pro Meter ist es fast nichts, über Hunderte Meter braucht es Dehnfugen.',
      };
    },
    ([l, a, dT]) => {
      let L = 0;
      for (let i = 0; i < dT; i++) L += l * a;
      return L / 10;
    },
  ],
  petrol: [
    () => {
      const V = st(40, 80, 5),
        dT = st(10, 30, 5);
      return {
        q: `Du füllst an einem kühlen Morgen den Tank mit ${V} Litern Benzin. Am Nachmittag ist es ${dT} K wärmer. Benzin dehnt sich pro Kelvin um 0,1 % aus. Wie viel Benzin kommt an Volumen dazu?`,
        u: 'l',
        d: 2,
        f: '\\Delta V = \\gamma\\cdot V_0\\cdot\\Delta T',
        c: `0.001*${V}*${dT}`,
        h: [
          [`0.1*${V}*${dT}`, '0,1 % heisst 0,001, nicht 0,1.'],
          [`${V}*(1+0.001*${dT})`, 'Das ist das ganze neue Volumen. Gefragt ist nur die Zunahme.'],
        ],
        why: 'Flüssigkeiten dehnen sich viel stärker aus als Metall. Darum macht man den Tank nicht ganz voll.',
      };
    },
    ([V, dT, p]) => {
      const V1 = V + (V * p * dT) / 100;
      return V1 - V;
    },
  ],
  balloonGas: [
    () => {
      const V = st(2, 9),
        a = R.pick([-18, -10, 4]),
        b = R.pick([20, 25, 30, 60, 90]);
      return {
        q: `Ein Ballon mit ${V} Litern Luft kommt aus dem Kühlen (${N(a)} °C) an die Wärme (${b} °C). Der Druck bleibt gleich. Wie gross ist sein Volumen jetzt?`,
        u: 'l',
        d: 2,
        r: { from: V * 0.9 },
        f: '\\frac{V_2}{V_1} = \\frac{T_2}{T_1}\\quad(\\text{Kelvin})',
        c: `${V}*(${b}+273)/(${a}+273)`,
        h: [
          [`${V}*${b}/${Math.abs(a)}`, KELVIN],
          [`${V}*(${a}+273)/(${b}+273)`, 'Der Bruch steht auf dem Kopf: Warme Luft braucht mehr Platz.'],
        ],
        why: 'In Kelvin gerechnet ist der Unterschied klein: Von 0 °C bis 27 °C sind es nur rund 10 %.',
      };
    },
    ([V, a, b]) => {
      const n = V / (273 + a);
      return n * (b + 273);
    },
  ],
  kettle: [
    () => {
      const m = R.pick([0.5, 0.8, 1, 1.2, 1.5]),
        T = st(10, 20, 5),
        P = R.pick([1000, 1500, 2000, 2200]);
      return {
        q: `Ein Wasserkocher mit ${N(P)} W erwärmt ${N(m)} kg Wasser von ${T} °C auf 100 °C. Wie lange dauert das, wenn alle Wärme ins Wasser geht?`,
        need: CW,
        u: 's',
        f: 'Q = c\\cdot m\\cdot\\Delta T\\,,\\quad t = \\frac{Q}{P}',
        c: `4180*${m}*(100-${T})/${P}`,
        h: [
          [`4180*${m}*100/${P}`, 'Es zählt der Unterschied: Das Wasser war am Anfang schon etwas warm.'],
          [`4180*${m}*(100-${T})`, 'Das ist die Wärme in Joule. Teile durch die Leistung.'],
          [`4180*${m}*(100-${T})/${P}/60`, 'Das ist in Minuten. Gefragt sind Sekunden.'],
        ],
        why: 'Wasser braucht sehr viel Wärme pro Grad. Koch darum nur so viel, wie du brauchst.',
      };
    },
    ([P, m, a, b]) => {
      let T = a,
        s = 0;
      while (T < b - 1e-9) {
        T += (P * 0.01) / (4180 * m);
        s += 0.01;
      }
      return s;
    },
  ],
  bath: [
    () => {
      const V = st(80, 200, 10),
        T = st(36, 40),
        a = st(8, 14, 2),
        p = R.pick([0.25, 0.3, 0.35]);
      return {
        q: `Eine Badewanne mit ${V} kg Wasser wird elektrisch von ${a} °C auf ${T} °C erwärmt. Eine Kilowattstunde (3600 kJ) kostet ${fr(p)} Franken. Was kostet das Bad?`,
        need: CW,
        u: 'Fr.',
        d: 2,
        rel: 0.008,
        f: 'Q = c\\cdot m\\cdot\\Delta T',
        pre: [['In Kilowattstunden', `E = \\frac{4{,}18\\cdot ${V}\\cdot ${T - a}}{3600}\\,\\text{kWh}`]],
        c: `4.18*${V}*(${T}-${a})/3600*${p}`,
        h: [
          [`4.18*${V}*${T}/3600*${p}`, `Es zählt der Unterschied: Das Wasser kommt schon mit ${a} °C aus der Leitung.`],
          [`4.18*${V}*(${T}-${a})/3600`, 'Das sind die Kilowattstunden. Multipliziere mit dem Preis.'],
        ],
        why: 'Warmes Wasser ist einer der grössten Stromfresser im Haushalt.',
      };
    },
    ([V, a, T, k, p]) => ((4.18 * V * T - 4.18 * V * a) / k) * p,
  ],
  steam: [
    () => {
      const m = st(0.2, 2, 0.2),
        T = R.pick([10, 20]);
      return {
        q: `Du erwärmst ${N(m)} kg Wasser von ${T} °C auf 100 °C und verdampfst es dann ganz. Verdampfungswärme: 2257 kJ/kg. Wie viel Wärme braucht das zusammen?`,
        need: CW,
        u: 'kJ',
        f: 'Q = c\\cdot m\\cdot\\Delta T+m\\cdot L_v',
        c: `4.18*${m}*(100-${T})+${m}*2257`,
        h: [
          [`4.18*${m}*(100-${T})`, 'Das reicht nur bis zum Sieden. Es fehlt das Verdampfen.'],
          [`${m}*2257`, 'Das ist nur das Verdampfen. Es fehlt das Erwärmen.'],
          [`4.18*${m}*100+${m}*2257`, 'Es zählt der Temperaturunterschied, nicht 100.'],
        ],
        why: 'Verdampfen braucht rund sechsmal so viel Wärme wie das Erwärmen bis zum Sieden.',
      };
    },
    ([m, a, b, L]) => {
      let Q = 0;
      for (let T = a; T < b; T++) Q += 4.18 * m;
      return Q + m * L;
    },
  ],
  sweat: [
    () => {
      const P = st(300, 800, 100),
        h0 = R.pick([1, 1.5, 2, 3]);
      return {
        q: `Beim Sport gibt dein Körper ${P} W Wärme ab, ${N(h0)} h lang, und zwar nur durch Schwitzen. Ein Kilogramm Schweiss nimmt beim Verdunsten 2450 kJ mit. Wie viel Schweiss braucht das?`,
        u: 'kg',
        d: 2,
        rel: 0.01,
        f: 'm = \\frac{P\\cdot t}{q_V}',
        c: `${P}*${h0}*3600/2450000`,
        h: [
          [`${P}*${h0}*60/2450000`, 'Eine Stunde hat 3600 Sekunden, nicht 60.'],
          [`2450000/(${P}*${h0}*3600)`, 'Der Bruch steht auf dem Kopf: Wärme durch Verdunstungswärme.'],
        ],
        why: 'Verdunsten kühlt sehr stark. Darum musst du beim Sport viel trinken.',
      };
    },
    ([P, hh, L]) => ((P / 1000) * hh * 3600) / L,
  ],
  boil: [
    () => {
      const [s, hh] = R.pick([
        ['auf dem Säntis', 2502],
        ['auf dem Jungfraujoch', 3463],
        ['auf der Dufourspitze', 4634],
        ['auf dem Pilatus', 2128],
        ['auf dem Mount Everest', 8849],
        ['in Davos', 1560],
      ]);
      return {
        q: `Pro 300 m Höhe siedet Wasser um etwa 1 °C früher als bei 100 °C. Bei welcher Temperatur kocht es ${s} (${N(hh)} m ü. M.)?`,
        u: '°C',
        d: 1,
        r: [R.pick([50, 60, 65]), R.pick([100, 105, 110])],
        rel: 0.003,
        f: 'T_s \\approx 100\\,^\\circ\\text{C}-\\frac{h}{300\\,\\text{m}}\\cdot 1\\,^\\circ\\text{C}',
        c: `100-${hh}/300`,
        h: [
          [`100+${hh}/300`, 'Oben ist der Luftdruck kleiner: Das Wasser siedet früher, nicht später.'],
          [`${hh}/300`, 'So viele Grad früher siedet es. Zieh das von 100 °C ab.'],
        ],
        why: 'Weil das Wasser weniger heiss wird, brauchen Teigwaren in den Bergen länger.',
      };
    },
    ([s, , b, hh]) => {
      let T = b;
      for (let x = 0; x < hh; x++) T -= 1 / s;
      return T;
    },
  ],
  mix: [
    () => {
      const a = R.pick([20, 30, 40, 50, 60, 80]),
        b = R.pick([20, 30, 40, 50, 60]),
        T = st(55, 80, 5),
        t = st(10, 18, 2);
      if (a === b) return null;
      return {
        q: `In einer Wanne sind ${a} kg Wasser mit ${T} °C. Du giesst ${b} kg Wasser mit ${t} °C dazu. Welche Temperatur hat die Mischung?`,
        u: '°C',
        d: 1,
        r: [t, T],
        f: '\\vartheta_M = \\frac{m_1\\vartheta_1+m_2\\vartheta_2}{m_1+m_2}',
        c: `(${a}*${T}+${b}*${t})/(${a}+${b})`,
        h: [
          [`(${T}+${t})/2`, 'Der einfache Mittelwert gilt nur bei gleichen Mengen.'],
          [`(${b}*${T}+${a}*${t})/(${a}+${b})`, 'Du hast die Mengen vertauscht: Jede Temperatur gehört zu ihrer Menge.'],
        ],
        why: 'Die Mischung liegt näher bei der Temperatur der grösseren Menge.',
      };
    },
    ([a, T, b, t]) => {
      let x = T,
        y = t;
      for (let i = 0; i < 20000; i++) {
        const Q = (x - y) * 0.01;
        x -= Q / a;
        y += Q / b;
      }
      return x;
    },
  ],
  iceDrink: [
    () => {
      const W = st(200, 500, 50),
        E = st(20, 80, 10),
        T = st(20, 30, 5),
        v = (W * 4.18 * T - E * 335) / ((W + E) * 4.18);
      if (v < 3) return null;
      return {
        q: `In ${W} g Sirup (wie Wasser, ${T} °C) gibst du ${E} g Eis mit 0 °C. Schmelzwärme von Eis: 335 J/g, Wasser: 4,18 J/(g·K). Wie kalt wird das Getränk, wenn alles Eis geschmolzen ist?`,
        u: '°C',
        d: 1,
        r: [0, T],
        f: '\\vartheta_M = \\frac{m_Wc_W\\vartheta_W-m_Eq_S}{(m_W+m_E)\\,c_W}',
        c: `(${W}*4.18*${T}-${E}*335)/((${W}+${E})*4.18)`,
        h: [
          [`${W}*${T}/(${W}+${E})`, 'So wäre es mit Wasser von 0 °C. Das Schmelzen braucht aber viel mehr Wärme.'],
          [`(${W}*4.18*${T}-${E}*335)/(${W}*4.18)`, 'Auch das geschmolzene Eis muss sich noch erwärmen: Teile durch $(m_W+m_E)\\,c_W$.'],
        ],
        why: 'Schmelzen schluckt so viel Wärme, wie Wasser beim Abkühlen um 80 °C abgibt. Darum kühlt Eis so gut.',
      };
    },
    ([W, T, E, , q, c]) => {
      let lo = 0,
        hi = T;
      for (let i = 0; i < 80; i++) {
        const m = (lo + hi) / 2;
        if (W * c * (T - m) > E * q + E * c * m) lo = m;
        else hi = m;
      }
      return lo;
    },
  ],
  carnot: [
    () => {
      const h0 = R.pick([
        [540, 30],
        [180, 15],
        [100, 20],
        [300, 25],
        [600, 40],
        [800, 20],
        [90, 10],
      ]);
      return {
        q: `Eine Dampfturbine arbeitet zwischen ${h0[0]} °C und ${h0[1]} °C. Wie gross kann ihr Wirkungsgrad höchstens sein (Carnot)?`,
        u: '%',
        d: 1,
        r: 'pct',
        f: '\\eta_C = 1-\\frac{T_k}{T_h}\\quad(\\text{Kelvin})',
        c: `(1-(${h0[1]}+273)/(${h0[0]}+273))*100`,
        h: [
          [`(1-${h0[1]}/${h0[0]})*100`, KELVIN],
          [`(${h0[1]}+273)/(${h0[0]}+273)*100`, 'Das ist der Anteil, der verloren geht. Es fehlt «1 minus».'],
        ],
        why: 'Selbst eine perfekte Maschine kann Wärme nie ganz in Arbeit umwandeln.',
      };
    },
    ([a, b]) => ((a - b) / (a + 273)) * 100,
  ],
  engine: [
    () => {
      const Q = st(200, 900, 50),
        p = st(55, 80, 5);
      return {
        q: `Ein Benzinmotor nimmt pro Sekunde ${Q} kJ Wärme aus dem Treibstoff auf. ${p} % davon gehen über Auspuff und Kühler verloren. Welche mechanische Leistung hat er?`,
        u: 'kW',
        r: [0, Q],
        f: 'W = Q_{zu}-|Q_{ab}|',
        c: `${Q}*(1-${p / 100})`,
        h: [
          [`${Q}*${p}/100`, 'Das ist die verlorene Wärme. Gefragt ist, was als Arbeit übrig bleibt.'],
          [`${Q}-${p}`, 'Prozent darfst du nicht von Kilojoule abziehen: Rechne zuerst den Verlust in kJ aus.'],
        ],
        why: 'Bei einem Verbrennungsmotor heizt der grösste Teil des Treibstoffs die Umgebung.',
      };
    },
    ([Q, p]) => {
      const ab = (Q * p) / 100;
      return Q - ab;
    },
  ],
  heatPump: [
    () => {
      const a = st(-10, 10, 5),
        b = st(35, 55, 5),
        Q = st(6, 15);
      return {
        q: `Eine ideale Wärmepumpe holt Wärme aus der Luft (${N(a)} °C) und heizt Wasser auf ${b} °C. Das Haus braucht ${Q} kW Heizleistung. Wie viele Watt Strom braucht die Pumpe mindestens?`,
        u: 'W',
        sig: 3,
        r: { log: 60 },
        f: '\\varepsilon_{WP,C} = \\frac{T_w}{T_w-T_k}\\,,\\quad P = \\frac{\\dot Q}{\\varepsilon}',
        c: `${Q}*1000*(${b}-(${a}))/(${b}+273)`,
        h: [
          [`${Q}*1000*(${b}-(${a}))/${b}`, KELVIN],
          [`${Q}*1000`, 'Eine Wärmepumpe braucht viel weniger Strom, als sie Wärme liefert: Teile durch die Leistungszahl.'],
          [`${Q}*1000*(${b}-(${a}))/(${a}+273)`, 'Im Zähler der Leistungszahl steht die warme Seite $T_w$.'],
        ],
        why: 'Der grösste Teil der Wärme kommt gratis aus der Luft. Reale Pumpen brauchen etwa das Doppelte des Ideals.',
      };
    },
    ([a, b, Q]) => {
      const eps = 1 / (1 - (a + 273) / (b + 273));
      return (Q * 1000) / eps;
    },
  ],
  molecules: [
    () => {
      const [s, m] = R.pick([
          ['Stickstoffmoleküle', 4.65],
          ['Sauerstoffmoleküle', 5.31],
          ['Heliumatome', 0.665],
          ['Wasserstoffmoleküle', 0.335],
          ['CO₂-Moleküle', 7.31],
        ]),
        T = st(0, 40, 5);
      return {
        q: `Wie schnell sind ${s} (Masse $${String(m).replace('.', '{,}')}\\cdot 10^{-26}\\,\\text{kg}$) in Luft von ${T} °C im Schnitt? Gemeint ist die Wurzel aus $\\overline{v^2}$.`,
        need: '$k_B = 1{,}38\\cdot 10^{-23}\\,\\text{J/K}$',
        u: 'm/s',
        sig: 3,
        r: { log: 200 },
        rel: 0.006,
        f: 'v = \\sqrt{\\frac{3k_BT}{m}}\\quad(\\text{Kelvin})',
        c: `sqrt(3*1.38*10^(-23)*(${T}+273)/(${m}*10^(-26)))`,
        h: [
          [`sqrt(3*1.38*10^(-23)*${T}/(${m}*10^(-26)))`, KELVIN],
          [`sqrt(1.38*10^(-23)*(${T}+273)/(${m}*10^(-26)))`, 'Der Faktor 3 fehlt: $\\frac12m\\overline{v^2} = \\frac32k_BT$.'],
        ],
        why: 'Leichte Teilchen sind schneller. Trotzdem wandern Düfte langsam, weil die Teilchen ständig zusammenstossen.',
      };
    },
    ([m, T]) => {
      const E = 1.5 * 1.38e-23 * (T + 273);
      return Math.sqrt((2 * E) / m);
    },
  ],
  boyle: [
    () => {
      const V = R.pick([0.5, 2, 4, 6]),
        d = st(10, 60, 10);
      return {
        q: `Ein Taucher atmet in ${d} m Tiefe ${N(V)} Liter Luft aus. Dort ist der Druck ${d / 10 + 1} bar, an der Oberfläche 1 bar. Wie gross ist die Luftblase zusammen, wenn sie oben ankommt (gleiche Temperatur)?`,
        u: 'l',
        d: 1,
        f: 'p_1V_1 = p_2V_2',
        c: `${d / 10 + 1}*${V}/1`,
        h: [
          [`${V}/${d / 10 + 1}`, 'Oben ist der Druck kleiner: Die Luft dehnt sich aus.'],
          [`${d / 10}*${V}`, `Der Druck unten ist ${d / 10 + 1} bar, der Luftdruck zählt mit.`],
        ],
        why: 'Darum muss man beim Auftauchen immer ausatmen: Die Luft in der Lunge dehnt sich genauso aus.',
      };
    },
    ([, V, p]) => {
      let v = V,
        q = p;
      const n = 2e5,
        s = (p - 1) / n;
      for (let i = 0; i < n; i++) {
        v *= q / (q - s);
        q -= s;
      }
      return v;
    },
  ],

  /* ---------------- electricity and magnetism ---------------- */
  coulomb: [
    () => {
      const a = R.pick([1, 2, 3, 4, 5]),
        b = R.pick([1, 2, 3, 4, 5]),
        r = R.pick([5, 10, 20, 30, 40]);
      return {
        q: `Zwei kleine Kugeln tragen ${a} µC und ${b} µC Ladung. Sie sind ${r} cm voneinander entfernt. Wie gross ist die Kraft zwischen ihnen?`,
        need: KC,
        u: 'N',
        sig: 3,
        r: { log: 1000 },
        f: 'F = k\\cdot\\frac{q_1q_2}{r^2}',
        c: `8.99*10^9*${a}*10^(-6)*${b}*10^(-6)/${r / 100}^2`,
        h: [
          [`8.99*10^9*${a}*10^(-6)*${b}*10^(-6)/${r / 100}`, 'Der Abstand steht im Quadrat.'],
          [`8.99*10^9*${a}*10^(-6)*${b}*10^(-6)/${r}^2`, 'Der Abstand muss in Metern stehen, nicht in Zentimetern.'],
          [`8.99*10^9*(${a}+${b})*10^(-6)/${r / 100}^2`, 'Die Ladungen werden multipliziert, nicht addiert.'],
        ],
        why: 'Ein Mikrocoulomb klingt nach wenig, die Kraft ist aber deutlich spürbar.',
      };
    },
    ([a, b, r]) => (8.99e-3 * a * b * 1e4) / r ** 2,
  ],
  pointField: [
    () => {
      const q = R.pick([1, 2, 4, 5, 8, 10, 20]),
        r = R.pick([10, 20, 30, 50, 80]);
      return {
        q: `Eine kleine Kugel trägt ${q} nC Ladung. Wie stark ist das elektrische Feld in ${r} cm Entfernung?`,
        need: KC,
        u: 'V/m',
        sig: 3,
        r: { log: 1000 },
        f: 'E = \\frac{Q}{4\\pi\\varepsilon_0r^2} = k\\cdot\\frac{Q}{r^2}',
        c: `8.99*10^9*${q}*10^(-9)/${r / 100}^2`,
        h: [
          [`8.99*10^9*${q}*10^(-9)/${r / 100}`, 'Der Abstand steht im Quadrat.'],
          [`8.99*10^9*${q}*10^(-6)/${r / 100}^2`, 'Nano heisst $10^{-9}$, nicht $10^{-6}$.'],
        ],
        why: 'Doppelter Abstand, ein Viertel der Feldstärke.',
      };
    },
    ([q, r]) => {
      const eps = 1 / (4 * Math.PI * 8.99e9),
        A = 4 * Math.PI * (r / 100) ** 2;
      return (q * 1e-9) / eps / A;
    },
  ],
  fieldForce: [
    () => {
      const U = st(1, 12) * 1000,
        d = R.pick([1, 2, 4, 5]),
        q = R.pick([2, 3, 5, 10]);
      return {
        q: `Zwischen zwei Platten im Abstand ${d} cm liegen ${N(U)} V. Welche Kraft wirkt dort auf eine Ladung von ${q} nC?`,
        u: 'mN',
        d: 2,
        r: { log: 1000 },
        rel: 0.006,
        f: 'E = \\frac{U}{d}\\,,\\quad F = q\\cdot E',
        c: `${q}*10^(-9)*${U}/${d / 100}*1000`,
        h: [
          [`${q}*10^(-9)*${U}/${d}*1000`, 'Der Abstand muss in Metern stehen.'],
          [`${q}*10^(-9)*${U}*${d / 100}*1000`, 'Die Feldstärke ist $U$ geteilt durch $d$, nicht mal $d$.'],
        ],
        why: 'Je näher die Platten, desto stärker das Feld bei gleicher Spannung.',
      };
    },
    ([d, U, q]) => {
      const W = q * 1e-9 * U;
      return (W / (d / 100)) * 1000;
    },
  ],
  battery: [
    () => {
      const Q = st(3000, 5500, 250),
        p = R.pick([0.25, 0.3, 0.35]);
      return {
        q: `Ein Handyakku fasst ${N(Q)} mAh bei 3,8 V. Die Kilowattstunde kostet ${fr(p)} Franken. Wie viele Rappen kostet einmal volladen?`,
        u: 'Rp.',
        d: 2,
        rel: 0.012,
        r: { log: 1000 },
        f: 'W = U\\cdot Q',
        pre: [
          [
            'Energie in Wattstunden',
            `W = 3{,}8\\,\\text{V}\\cdot ${String(Q / 1000).replace('.', '{,}')}\\,\\text{Ah} = ${String(+((3.8 * Q) / 1000).toFixed(3)).replace('.', '{,}')}\\,\\text{Wh}`,
          ],
        ],
        c: `3.8*${Q / 1000}/1000*${p}*100`,
        h: [
          [`3.8*${Q / 1000}/1000*${p}`, 'Das ist in Franken. Gefragt sind Rappen.'],
          [`${Q / 1000}/1000*${p}*100`, 'Die Spannung fehlt: Energie ist Spannung mal Ladung.'],
        ],
        why: 'Ein ganzes Jahr Handyladen kostet weniger als drei Franken.',
      };
    },
    ([Q, U, p]) => {
      const J = (Q / 1000) * 3600 * U;
      return (J / 3.6e6) * p * 100;
    },
  ],
  electrons: [
    () => {
      const [s, I] = R.pick([
        ['eine LED', 20],
        ['ein Handyladegerät', 2000],
        ['eine Uhr', 0.002],
        ['ein Hörgerät', 1.2],
        ['eine Taschenlampe', 300],
      ]);
      return {
        q: `Durch ${s} fliessen ${N(I)} mA. Wie viele Elektronen sind das pro Sekunde?`,
        need: EC,
        u: '',
        sig: 3,
        r: { log: 1e6 },
        rel: 0.008,
        f: 'N = \\frac{Q}{e} = \\frac{I\\cdot t}{e}',
        c: `${I}*10^(-3)/(1.6*10^(-19))`,
        h: [
          [`${I}*10^(-3)*1.6*10^(-19)`, 'Teile durch die Ladung eines Elektrons, statt zu multiplizieren.'],
          [`${I}*10^(-3)/(1.6*10^(-19))*60`, 'Das ist pro Minute.'],
        ],
        why: 'Ein Elektron trägt so wenig Ladung, dass schon in kleinsten Strömen Billiarden unterwegs sind.',
      };
    },
    ([I]) => (I / 1000) * 6.25e18,
  ],
  bodyI: [
    () => {
      const Rk = R.pick([1, 1.5, 2, 5, 10, 100]);
      return {
        q: `Du berührst eine Steckdose (230 V). Der Widerstand deines Körpers ist ${N(Rk)} kΩ. Wie viele Milliampere fliessen? (Ab etwa 50 mA wird es lebensgefährlich.)`,
        u: 'mA',
        d: 1,
        r: { log: 1000 },
        f: 'I = \\frac{U}{R}',
        c: `230/(${Rk}*1000)*1000`,
        h: [
          [`230*${Rk}`, 'Der Strom ist Spannung geteilt durch Widerstand.'],
          [`${Rk}*1000/230`, 'Der Bruch steht auf dem Kopf: $I = \\frac{U}{R}$.'],
        ],
        why: 'Nasse Haut hat einen viel kleineren Widerstand. Darum ist Strom im Bad so gefährlich.',
      };
    },
    ([U, r]) => {
      let I = 0;
      while (I * r < U) I += 0.0001;
      return I;
    },
  ],
  parallel: [
    () => {
      const [a, b] = R.pick([
        [60, 30],
        [40, 60],
        [20, 30],
        [100, 25],
        [12, 24],
        [90, 45],
        [150, 100],
        [80, 20],
        [30, 70],
        [15, 60],
      ]);
      return {
        q: `Zwei Widerstände von ${a} Ω und ${b} Ω sind parallel geschaltet. Wie gross ist der Ersatzwiderstand?`,
        u: 'Ω',
        d: 1,
        r: {},
        f: '\\frac1R = \\frac{1}{R_1}+\\frac{1}{R_2}',
        c: `${a}*${b}/(${a}+${b})`,
        h: [
          [`${a}+${b}`, 'Das gilt für die Reihenschaltung.'],
          [`(${a}+${b})/2`, 'Der Mittelwert ist es nicht: Mit jedem weiteren Weg fliesst mehr Strom, der Widerstand sinkt.'],
          [`1/${a}+1/${b}`, 'Das ist $\\frac1R$. Bilde noch den Kehrwert.'],
          [`(${a}+${b})/(${a}*${b})`, 'Bilde noch den Kehrwert.'],
        ],
        why: 'Parallel ist der Ersatzwiderstand immer kleiner als der kleinste einzelne.',
      };
    },
    ([a, b]) => {
      const U = 100,
        I = U / a + U / b;
      return U / I;
    },
  ],
  wire: [
    () => {
      const l = st(10, 60, 5),
        d = R.pick([0.5, 0.8, 1, 1.4]);
      return {
        q: `Ein Verlängerungskabel hat ${l} m Kupferdraht hin und gleich viel zurück. Der Draht hat ${N(d)} mm Durchmesser. Wie gross ist sein Widerstand?`,
        need: '$\\rho = 0{,}0175\\,\\Omega\\,\\text{mm}^2/\\text{m}$',
        u: 'Ω',
        d: 2,
        rel: 0.012,
        r: { log: 100 },
        f: 'R = \\rho\\cdot\\frac{l}{A}\\,,\\quad A = \\frac{\\pi d^2}{4}',
        c: `0.0175*2*${l}/(pi*${d}^2/4)`,
        h: [
          [`0.0175*${l}/(pi*${d}^2/4)`, 'Der Strom fliesst hin und zurück: Der Draht ist doppelt so lang.'],
          [`0.0175*2*${l}/(pi*${d}^2)`, 'Du hast den Durchmesser als Radius eingesetzt.'],
          [`0.0175*2*${l}/${d}`, 'Rechne zuerst die Querschnittsfläche aus, $A = \\frac{\\pi d^2}{4}$.'],
        ],
        why: 'Halber Durchmesser heisst vierfacher Widerstand. Darum braucht ein starkes Gerät dicke Kabel.',
      };
    },
    ([l, d]) => {
      const r = d / 2,
        V = l * 2,
        A = Math.PI * r * r;
      return (0.0175 * V) / A;
    },
  ],
  powerCost: [
    () => {
      const [s, P, t] = R.pick([
          ['ein Router', 10, 24],
          ['ein alter Kühlschrank', 60, 24],
          ['ein Gaming-PC', 400, 3],
          ['eine LED-Lampe', 8, 5],
          ['ein Fernseher', 100, 4],
          ['ein Haarföhn', 2000, 0.2],
          ['ein Standby-Gerät', 5, 24],
        ]),
        p = R.pick([0.25, 0.3, 0.35]);
      return {
        q: `Wie viel Strom kostet ${s} mit ${N(P)} W pro Jahr, wenn das Gerät jeden Tag ${N(t)} h läuft? Die Kilowattstunde kostet ${fr(p)} Franken.`,
        u: 'Fr.',
        d: 1,
        rel: 0.012,
        r: { log: 100 },
        f: 'W = P\\cdot t',
        c: `${P}/1000*${t}*365*${p}`,
        h: [
          [`${P}/1000*${t}*${p}`, 'Das ist pro Tag. Gefragt ist ein ganzes Jahr.'],
          [`${P}/1000*${t}*365`, 'Das sind die Kilowattstunden. Multipliziere mit dem Preis.'],
          [`${P}/1000*${t}*30*${p}`, 'Das ist pro Monat.'],
        ],
        why: 'Die Zeit zählt genauso wie die Leistung: Kleine Geräte im Dauerbetrieb kosten erstaunlich viel.',
      };
    },
    ([P, t, p]) => {
      let k = 0;
      for (let i = 0; i < 365; i++) k += (P * t) / 1000;
      return k * p;
    },
  ],
  lampU: [
    () => {
      const P = R.pick([500, 800, 1000, 1500, 2000]),
        U = R.pick([115, 100, 120, 184]);
      return {
        q: `Ein Heizgerät ist für 230 V und ${N(P)} W gebaut. Du schliesst es an ${U} V an, der Widerstand bleibt gleich. Welche Leistung hat es jetzt?`,
        u: 'W',
        d: 1,
        r: [0, P],
        f: 'P = \\frac{U^2}{R}',
        pre: [['Widerstand', `R = \\frac{230^2}{${P}}\\,\\Omega`]],
        c: `${P}*(${U}/230)^2`,
        h: [
          [`${P}*${U}/230`, 'Mit der Spannung sinkt auch der Strom. Darum zählt das Quadrat.'],
          [`${P}`, 'Die Angabe gilt nur bei 230 V.'],
        ],
        why: 'Halbe Spannung heisst auch halber Strom, zusammen also ein Viertel der Leistung.',
      };
    },
    ([a, P, U]) => {
      const I0 = P / a,
        r = a / I0,
        I = U / r;
      return U * I;
    },
  ],
  seriesP: [
    () => {
      const a = R.pick([20, 30, 40, 60]),
        b = R.pick([10, 20, 40, 80]),
        U = R.pick([12, 24, 230]);
      return {
        q: `Zwei Widerstände (${a} Ω und ${b} Ω) hängen in Reihe an ${U} V. Welche Leistung hat der erste?`,
        u: 'W',
        d: 2,
        rel: 0.012,
        f: 'I = \\frac{U}{R_1+R_2}\\,,\\quad P_1 = I^2R_1',
        c: `(${U}/(${a}+${b}))^2*${a}`,
        h: [
          [`${U}^2/${a}`, 'Am ersten Widerstand liegt nur ein Teil der Spannung. Rechne zuerst den Strom aus.'],
          [`${U}^2/(${a}+${b})`, 'Das ist die Leistung von beiden zusammen.'],
          [`${U}/(${a}+${b})*${a}`, 'Das ist die Spannung am ersten Widerstand. Multipliziere noch mit dem Strom.'],
        ],
        why: 'In Reihe fliesst überall der gleiche Strom: Der grössere Widerstand hat die grössere Leistung.',
      };
    },
    ([a, b, U]) => {
      const U1 = (U * a) / (a + b);
      return (U1 * U1) / a;
    },
  ],
  coil: [
    () => {
      const n = st(200, 1000, 100),
        l = R.pick([5, 10, 20, 25]),
        I = R.pick([0.5, 1, 2, 3]);
      return {
        q: `Eine Spule hat ${N(n)} Windungen auf ${l} cm Länge. Es fliessen ${N(I)} A. Wie stark ist das Magnetfeld darin? (Erdmagnetfeld: etwa 0,05 mT.)`,
        need: MU,
        u: 'mT',
        d: 2,
        rel: 0.012,
        r: { log: 1000 },
        f: 'B = \\mu_0\\cdot\\frac{n\\cdot I}{l}',
        c: `4*pi*10^(-7)*${n}*${I}/${l / 100}*1000`,
        h: [
          [`4*pi*10^(-7)*${n}*${I}/${l}*1000`, 'Die Länge muss in Metern stehen.'],
          [`10^(-7)*${n}*${I}/${l / 100}*1000`, 'Bei $\\mu_0$ fehlt der Faktor $4\\pi$.'],
          [`4*pi*10^(-7)*${n}*${I}*${l / 100}*1000`, 'Teile durch die Länge: Dicht gewickelt ist stärker.'],
        ],
        why: 'Mit einem Eisenkern wird das Feld noch einmal hundert- bis tausendmal stärker.',
      };
    },
    ([n, l, I]) => {
      const per = n / (l / 100);
      return 4 * Math.PI * 1e-4 * per * I;
    },
  ],
  wireField: [
    () => {
      const I = R.pick([5, 10, 16, 50, 100, 500, 1000]),
        r = R.pick([10, 20, 50, 100, 200, 500]);
      return {
        q: `Durch ein gerades Kabel fliessen ${N(I)} A. Wie stark ist das Magnetfeld in ${r} cm Abstand? (Erdmagnetfeld: etwa 50 µT.)`,
        u: 'µT',
        d: 1,
        need: MU,
        rel: 0.01,
        r: { log: 1000 },
        f: 'B = \\frac{\\mu_0I}{2\\pi r}',
        c: `4*pi*10^(-7)*${I}/(2*pi*${r / 100})*10^6`,
        h: [
          [`4*pi*10^(-7)*${I}/(2*pi*${r / 100}^2)*10^6`, 'Der Abstand steht hier nicht im Quadrat: Doppelter Abstand, halbes Feld.'],
          [`4*pi*10^(-7)*${I}/${r / 100}*10^6`, 'Im Nenner fehlt $2\\pi$.'],
        ],
        why: 'Doppelter Abstand, halbes Feld. Schon wenige Meter neben der Leitung überwiegt das Erdfeld.',
      };
    },
    ([I, r]) => (0.2 * I) / (r / 100),
  ],
  wireForce: [
    () => {
      const I = st(2, 30, 2),
        l = st(5, 50, 5),
        B = R.pick([0.1, 0.2, 0.5, 0.8, 1.2]);
      return {
        q: `Ein Leiter von ${l} cm Länge steht senkrecht in einem Magnetfeld von ${N(B)} T. Es fliessen ${I} A. Welche Kraft wirkt auf ihn?`,
        u: 'N',
        d: 2,
        rel: 0.006,
        r: { log: 300 },
        f: 'F = I\\cdot l\\cdot B',
        c: `${I}*${l / 100}*${B}`,
        h: [
          [`${I}*${B}`, 'Die Länge fehlt noch, in Metern.'],
          [`${I}*${l / 100}/${B}`, 'Alle drei Grössen werden multipliziert.'],
        ],
        why: 'Eine Leiterschleife allein ist schwach. Ein Motor hat darum Hunderte Windungen.',
      };
    },
    ([l, B, I]) => {
      let F = 0;
      for (let i = 0; i < l; i++) F += 0.01 * I * B;
      return F;
    },
  ],
  parallelWires: [
    () => {
      const a = st(10, 90, 10),
        b = st(10, 90, 10),
        r = R.pick([1, 2, 5]);
      return {
        q: `Zwei gerade Kabel liegen ${r} cm nebeneinander. Im einen fliessen ${a} A, im anderen ${b} A. Welche Kraft wirkt pro Meter Kabel zwischen ihnen?`,
        need: '$\\frac{\\mu_0}{2\\pi} = 2\\cdot 10^{-7}\\,\\text{N/A}^2$',
        u: 'mN',
        d: 1,
        rel: 0.012,
        r: { log: 1000 },
        f: '\\frac Fl = \\frac{\\mu_0}{2\\pi}\\cdot\\frac{I_1I_2}{r}',
        c: `2*10^(-7)*${a}*${b}/${r / 100}*1000`,
        h: [
          [`2*10^(-7)*${a}*${b}/${r / 100}^2*1000`, 'Der Abstand steht hier nicht im Quadrat.'],
          [`2*10^(-7)*(${a}+${b})/${r / 100}*1000`, 'Die Ströme werden multipliziert, nicht addiert.'],
        ],
        why: 'Im Haushalt merkst du davon nichts. Bei Kurzschlüssen mit Tausenden Ampere verbiegen sich Schienen.',
      };
    },
    ([r, a, b]) => {
      const B = (2e-7 * a) / (r / 100);
      return B * b * 1000;
    },
  ],
  charging: [
    () => {
      const U = R.pick([5, 9, 12, 24]),
        r = R.pick([10, 20, 50, 100]),
        C = R.pick([10, 47, 100, 200]),
        tau = (r * C) / 1000,
        k = R.pick([0.5, 1, 1.5, 2, 2.5]),
        t = +(tau * k).toFixed(3);
      return {
        q: `Ein Kondensator (${C} µF) wird über ${r} kΩ an ${U} V aufgeladen. Welche Spannung hat er nach ${N(t)} s?`,
        u: 'V',
        d: 2,
        rel: 0.012,
        r: [0, U],
        f: 'U_C(t) = U_0\\left(1-e^{-t/\\tau}\\right)',
        pre: [['Zeitkonstante', `\\tau = R\\cdot C = ${String(tau).replace('.', '{,}')}\\,\\text{s}`]],
        c: `${U}*(1-e^(-${t}/${tau}))`,
        h: [
          [`${U}*e^(-${t}/${tau})`, 'So viel fehlt noch. Beim Aufladen steht «1 minus» davor.'],
          [`${U}*${t}/${tau}`, 'So würde die Spannung gleichmässig steigen. Sie nähert sich aber immer langsamer dem Endwert.'],
          [`${U}`, 'Das ist der Endwert. Er wird nach etwa $5\\tau$ erreicht.'],
        ],
        why: 'Nach einer Zeitkonstante sind es 63 %, nach fünf ist der Kondensator praktisch voll.',
      };
    },
    ([C, r, U, t]) => {
      let q = 0;
      const c = C * 1e-6,
        R1 = r * 1000,
        n = 20000,
        s = t / n;
      for (let i = 0; i < n; i++) {
        const k = (U - q / c) / R1,
          m = (U - (q + (s / 2) * k) / c) / R1;
        q += s * m;
      }
      return q / c;
    },
  ],
  discharge: [
    () => {
      const U = R.pick([200, 300, 320, 400]),
        V = R.pick([10, 20, 24, 40, 50]),
        r = R.pick([10, 47, 100, 220]),
        C = R.pick([100, 150, 200, 470]),
        tau = +((r * C) / 1000).toFixed(3);
      return {
        q: `Ein Blitzkondensator (${C} µF) ist auf ${U} V geladen und entlädt sich über ${r} kΩ. Wie viele Sekunden dauert es, bis nur noch ${V} V da sind?`,
        u: 's',
        d: 1,
        rel: 0.008,
        r: {},
        f: 't = \\tau\\cdot\\ln\\frac{U_0}{U_C}',
        pre: [['Zeitkonstante', `\\tau = R\\cdot C = ${String(tau).replace('.', '{,}')}\\,\\text{s}`]],
        c: `${tau}*ln(${U}/${V})`,
        h: [
          [`${tau}`, 'Nach einer Zeitkonstante sind noch 37 % da. Rechne mit dem Logarithmus weiter.'],
          [`${tau}*(1-${V}/${U})`, 'Die Spannung sinkt nicht gleichmässig: Löse $U_0e^{-t/\\tau} = U_C$ nach $t$ auf.'],
          [`${tau}*log(${U}/${V})`, 'Gebraucht wird der natürliche Logarithmus, $\\ln$.'],
          [`5*${tau}`, 'Dann ist er praktisch leer. So tief muss die Spannung aber nicht sinken.'],
        ],
        why: 'Auch nach dem Ausschalten kann ein Gerät noch lange gefährlich geladen sein.',
      };
    },
    ([C, U, r, V]) => {
      const tau = C * r * 1e-3;
      let u = U,
        t = 0;
      const s = tau * 1e-5;
      while (u > V) {
        u *= 1 - 1e-5 + 5e-11;
        t += s;
      }
      return t;
    },
  ],
  electronV: [
    () => {
      const U = R.pick([50, 100, 150, 200, 300, 500, 1000]);
      return {
        q: `Ein Elektron wird aus dem Stand mit ${N(U)} V beschleunigt. Wie schnell ist es danach, in Millionen m/s? (Lichtgeschwindigkeit: 300.)`,
        need: `${EC}, ${ME}`,
        u: 'Mio. m/s',
        d: 2,
        rel: 0.008,
        r: { log: 100 },
        f: 'v = \\sqrt{\\frac{2eU}{m}}',
        c: `sqrt(2*1.6*10^(-19)*${U}/(9.11*10^(-31)))/10^6`,
        h: [
          [`sqrt(1.6*10^(-19)*${U}/(9.11*10^(-31)))/10^6`, 'Der Faktor 2 fehlt: $eU = \\frac12mv^2$.'],
          [`2*1.6*10^(-19)*${U}/(9.11*10^(-31))/10^6`, 'Ziehe noch die Wurzel.'],
        ],
        why: 'Elektronen sind so leicht, dass schon eine kleine Spannung sie auf Millionen m/s bringt.',
      };
    },
    ([U]) => {
      const E = 1.6e-19 * U,
        p = Math.sqrt(2 * 9.11e-31 * E);
      return p / 9.11e-31 / 1e6;
    },
  ],
  electronVolt: [
    () => {
      const U = R.pick([50, 100, 200, 500]),
        Q = R.pick([2, 5, 10, 20]);
      return {
        q: `Bei einem Gewitter gleicht ein Blitz ${Q} C Ladung aus. Die Spannung ist ${U} Mio. V. Wie viele Kilowattstunden Energie sind das?`,
        u: 'kWh',
        r: { log: 1000 },
        f: 'W = Q\\cdot U',
        pre: [['Umrechnen', '1\\,\\text{kWh} = 3{,}6\\cdot 10^{6}\\,\\text{J}']],
        c: `${Q}*${U}*10^6/(3.6*10^6)`,
        h: [
          [`${Q}*${U}`, 'Das ist die Energie in Megajoule. Teile noch durch 3,6.'],
          [`${U}/${Q}/3.6`, 'Energie ist Ladung mal Spannung.'],
        ],
        why: 'Ein Haushalt braucht etwa 10 bis 15 kWh pro Tag. Ein Blitz würde ihm also nur für Tage oder wenige Wochen reichen.',
      };
    },
    ([Q, U]) => {
      const J = Q * U * 1e6;
      return J / 1000 / 3600;
    },
  ],
  electronR: [
    () => {
      const v = st(5, 40, 5),
        B = R.pick([1, 2, 4, 5]);
      return {
        q: `Ein Elektron fliegt mit ${v} Millionen m/s senkrecht in ein Magnetfeld von ${B} mT. Welchen Radius hat seine Kreisbahn?`,
        need: `${EC}, ${ME}`,
        u: 'cm',
        d: 2,
        rel: 0.012,
        r: { log: 100 },
        f: 'r = \\frac{mv}{eB}',
        c: `9.11*10^(-31)*${v}*10^6/(1.6*10^(-19)*${B}*10^(-3))*100`,
        h: [
          [`1.6*10^(-19)*${B}*10^(-3)/(9.11*10^(-31)*${v}*10^6)*100`, 'Der Bruch steht auf dem Kopf.'],
          [`9.11*10^(-31)*(${v}*10^6)^2/(1.6*10^(-19)*${B}*10^(-3))*100`, 'Ein $v$ kürzt sich: $evB = \\frac{mv^2}{r}$.'],
        ],
        why: 'Schnellere Teilchen fliegen grössere Kreise. So sortieren Massenspektrometer Teilchen.',
      };
    },
    ([v, B]) => {
      const V = v * 1e6,
        a = (1.6e-19 * V * B * 1e-3) / 9.11e-31;
      return ((V * V) / a) * 100;
    },
  ],
  induce: [
    () => {
      const [s, L, v] = R.pick([
          ['Ein Airbus A320', 34, 830],
          ['Ein Airbus A380', 80, 900],
          ['Eine Boeing 777', 61, 890],
          ['Ein Kampfjet', 10, 1800],
          ['Ein Segelflugzeug', 18, 180],
        ]),
        B = R.pick([40, 45, 50]);
      return {
        q: `${s} (Spannweite ${L} m) fliegt mit ${N(v)} km/h durch das Erdmagnetfeld (senkrechter Anteil ${B} µT). Welche Spannung entsteht zwischen den Flügelspitzen?`,
        u: 'mV',
        r: { log: 300 },
        f: 'U = B\\cdot L\\cdot v',
        c: `${B}*10^(-6)*${L}*${v}/3.6*1000`,
        h: [[`${B}*10^(-6)*${L}*${v}*1000`, KMH]],
        why: 'Das Erdfeld ist so schwach, dass selbst ein Jet weniger Spannung erzeugt als eine einzige Batterie (1,5 V).',
      };
    },
    (n, t) => {
      const L = +/Spannweite (\d+)/.exec(t.q)[1],
        v = +/mit ([\d ]+)/.exec(t.q)[1].replace(' ', ''),
        B = +/Anteil (\d+)/.exec(t.q)[1];
      const area = (L * v * 1000) / 3600;
      return B * 1e-6 * area * 1000;
    },
  ],
  generator: [
    () => {
      const n = st(100, 500, 50),
        A = R.pick([50, 100, 200]),
        B = R.pick([0.1, 0.2, 0.5]),
        f = R.pick([5, 10, 50]);
      return {
        q: `In einem Generator dreht sich eine Spule mit ${n} Windungen und ${A} cm² Fläche ${f}-mal pro Sekunde im Magnetfeld von ${N(B)} T. Wie hoch ist die Spitze der Spannung?`,
        u: 'V',
        sig: 3,
        r: { log: 300 },
        f: 'U_{max} = N\\cdot B\\cdot A\\cdot\\omega\\,,\\quad\\omega = 2\\pi f',
        c: `${n}*${B}*${A}*10^(-4)*2*pi*${f}`,
        h: [
          [`${n}*${B}*${A}*10^(-4)*${f}`, 'Es fehlt $2\\pi$: $\\omega = 2\\pi f$.'],
          [`${B}*${A}*10^(-4)*2*pi*${f}`, 'Die Anzahl Windungen fehlt.'],
          [`${n}*${B}*${A}*10^(-2)*2*pi*${f}`, 'Achtung bei Flächen: 1 cm² sind $10^{-4}$ m².'],
        ],
        why: 'Schneller drehen, mehr Windungen oder stärkere Magnete: Alles wirkt gleich stark.',
      };
    },
    ([n, A, f, B]) => {
      const F = (t) => n * B * (A / 1e4) * Math.sin(2 * Math.PI * f * t);
      return (F(1e-7) - F(-1e-7)) / 2e-7;
    },
  ],

  /* ---------------- oscillations and waves ---------------- */
  pendulum: [
    () => {
      const [s, l] = R.pick([
        ['Eine Schaukel mit 2,5 m langen Seilen', 2.5],
        ['Eine Schaukel mit 4 m langen Seilen', 4],
        ['Eine Lampe an einem 1 m langen Kabel', 1],
        ['Ein Foucault-Pendel von 67 m Länge', 67],
        ['Ein Uhrpendel von 0,3 m Länge', 0.3],
        ['Eine Kirchenlampe an einem 12 m langen Seil', 12],
      ]);
      return {
        q: `${s} schwingt mit kleiner Auslenkung hin und her. Wie lange dauert eine ganze Schwingung?`,
        need: GR,
        u: 's',
        d: 2,
        rel: 0.008,
        f: 'T = 2\\pi\\sqrt{\\frac lg}',
        c: `2*pi*sqrt(${l}/9.81)`,
        h: [
          [`2*pi*sqrt(9.81/${l})`, 'Der Bruch steht auf dem Kopf: $\\frac lg$. Lange Pendel schwingen langsam.'],
          [`2*pi*${l}/9.81`, 'Du hast die Wurzel vergessen.'],
          [`sqrt(${l}/9.81)`, 'Der Faktor $2\\pi$ fehlt.'],
          [`pi*sqrt(${l}/9.81)`, 'Das ist nur hin. Eine ganze Schwingung ist hin und zurück.'],
        ],
        why: 'Die Masse spielt keine Rolle. Erst die vierfache Länge verdoppelt die Schwingungsdauer.',
      };
    },
    ([l]) => {
      let a = 0.001,
        w = 0,
        t = 0;
      const s = 1e-4;
      while (a > 0) {
        w -= (9.81 / l) * a * s;
        a += w * s;
        t += s;
      }
      return 4 * t;
    },
  ],
  springT: [
    () => {
      const m = R.pick([200, 300, 400, 500, 800]),
        D = R.pick([5, 10, 20, 40, 80]);
      return {
        q: `An einer Feder mit $D = ${D}\\,\\text{N/m}$ schwingen ${m} g auf und ab. Wie lange dauert eine Schwingung?`,
        u: 's',
        d: 2,
        rel: 0.012,
        f: 'T = 2\\pi\\sqrt{\\frac mD}',
        c: `2*pi*sqrt(${m / 1000}/${D})`,
        h: [
          [`2*pi*sqrt(${m}/${D})`, 'Die Masse muss in Kilogramm stehen.'],
          [`2*pi*sqrt(${D}/${m / 1000})`, 'Der Bruch steht auf dem Kopf: Schwere Massen schwingen langsam.'],
          [`sqrt(${m / 1000}/${D})`, 'Der Faktor $2\\pi$ fehlt.'],
          [`2*pi*${m / 1000}/${D}`, 'Du hast die Wurzel vergessen.'],
        ],
        why: 'Vierfache Masse heisst doppelte Schwingungsdauer. Die Auslenkung spielt keine Rolle.',
      };
    },
    ([D, m]) => {
      let x = 1,
        v = 0,
        t = 0;
      const M = m / 1000,
        s = 1e-5;
      while (x > 0) {
        v -= (D / M) * x * s;
        x += v * s;
        t += s;
      }
      return 4 * t;
    },
  ],
  damped: [
    () => {
      const A = st(10, 60, 10),
        T = R.pick([1, 2, 3]),
        p = R.pick([5, 10, 15, 20]),
        n = st(4, 14);
      return {
        q: `Eine Schaukel ist am Anfang ${A} cm ausgelenkt. Mit jeder Schwingung wird die Auslenkung ${p} % kleiner. Wie gross ist sie nach ${n} Schwingungen?`,
        u: 'cm',
        d: 1,
        rel: 0.012,
        r: [0, A],
        f: '\\hat x_n = \\hat x_0\\cdot q^n',
        c: `${A}*${1 - p / 100}^${n}`,
        h: [
          [`${A}*(1-${n}*${p}/100)`, `Die ${p} % beziehen sich jedes Mal auf den neuen, kleineren Wert.`],
          [`${A}*${p / 100}^${n}`, `Es bleiben ${100 - p} % übrig: Rechne mal ${N(1 - p / 100)}.`],
          [`${A}-${A}*${1 - p / 100}^${n}`, 'So viel hat sie verloren. Gefragt ist, was noch da ist.'],
        ],
        why: 'Eine gedämpfte Schwingung nimmt immer um den gleichen Anteil ab, nicht um den gleichen Betrag.',
      };
    },
    ([A, p, n]) => {
      for (; n--; ) A -= (A * p) / 100;
      return A;
    },
  ],
  doppler: [
    () => {
      const f = R.pick([400, 440, 500, 600, 700, 800]),
        v = st(40, 140, 10),
        hin = R.pick([true, false]);
      return {
        q: `Eine Ambulanz mit Sirene (${f} Hz) fährt mit ${v} km/h ${hin ? 'auf dich zu' : 'von dir weg'}. Schall ist 340 m/s schnell. Welche Frequenz hörst du?`,
        u: 'Hz',
        d: 0,
        rel: 0.003,
        r: [Math.round(f * R.pick([0.7, 0.75, 0.8])), Math.round(f * R.pick([1.2, 1.25, 1.35]))],
        f: `f_B = \\frac{f_S}{1${hin ? '-' : '+'}\\frac{v_S}{c}}`,
        c: `${f}/(1${hin ? '-' : '+'}${v}/3.6/340)`,
        h: [
          [
            `${f}/(1${hin ? '+' : '-'}${v}/3.6/340)`,
            `Falsche Richtung: Beim ${hin ? 'Näherkommen werden die Wellen gestaucht, der Ton ist höher' : 'Wegfahren werden die Wellen gedehnt, der Ton ist tiefer'}.`,
          ],
          [`${f}/(1${hin ? '-' : '+'}${v}/340)`, KMH],
          [
            `${f}*(1${hin ? '+' : '-'}${v}/3.6/340)`,
            'Das gilt, wenn du dich bewegst. Hier bewegt sich die Quelle: Die Geschwindigkeit steht im Nenner.',
          ],
        ],
        why: 'Beim Vorbeifahren hörst du den Sprung von höher zu tiefer. Der Ton der Sirene selbst ändert sich nicht.',
      };
    },
    ([f, v, c], t) => {
      const u = ((/auf dich zu/.test(t.q) ? 1 : -1) * v) / 3.6,
        T = 1 / f,
        lam = c * T - u * T;
      return c / lam;
    },
  ],
  waveLen: [
    () => {
      const [s, f, e, c, w] = R.pick([
        ['Dein WLAN sendet mit', 2.4, 9, 3e8, 'Lichtgeschwindigkeit: 300 000 000 m/s'],
        ['Ein Radiosender auf UKW sendet mit', 103.6, 6, 3e8, 'Lichtgeschwindigkeit: 300 000 000 m/s'],
        ['Eine Mikrowelle arbeitet mit', 2.45, 9, 3e8, 'Lichtgeschwindigkeit: 300 000 000 m/s'],
        ['Dein Handy funkt mit', 800, 6, 3e8, 'Lichtgeschwindigkeit: 300 000 000 m/s'],
        ['Der Kammerton a hat', 440, 0, 340, 'Schall in Luft: 340 m/s'],
        ['Eine Bassbox spielt', 50, 0, 340, 'Schall in Luft: 340 m/s'],
        ['Eine Fledermaus ruft mit', 50, 3, 340, 'Schall in Luft: 340 m/s'],
      ]);
      return {
        q: `${s} ${N(f)} ${{ 9: 'GHz', 6: 'MHz', 3: 'kHz', 0: 'Hz' }[e]}. Wie lang ist eine Welle? (${w})`,
        u: 'cm',
        sig: 3,
        r: { log: 1000 },
        f: '\\lambda = \\frac{v}{f}',
        c: `${c}/(${f}*10^${e})*100`,
        h: [[`${f}*10^${e}/${c}*100`, 'Der Bruch steht auf dem Kopf: $\\lambda = \\frac vf$.']],
        why: 'Hohe Frequenz heisst kurze Welle. Hindernisse stören vor allem Wellen, die kürzer sind als sie selbst.',
      };
    },
    ([f, c], t) => {
      const k = { GHz: 1e9, MHz: 1e6, kHz: 1e3 }[/[GMk]Hz/.exec(t.q)?.[0]] || 1;
      const T = 1 / (f * k);
      return c * T * 100;
    },
  ],
  waterWave: [
    () => {
      const [l, T] = R.pick([
        [1, 0.8],
        [2, 1.1],
        [3, 1.4],
        [4, 1.6],
        [6, 2],
        [8, 2.3],
        [10, 2.5],
        [12, 2.8],
      ]);
      return {
        // deep water: λ ≈ 1.56 T²
        q: `Auf dem Bodensee treffen Wellen im Abstand von ${l} m ein, alle ${N(T)} s eine. Wie schnell laufen sie?`,
        u: 'km/h',
        d: 1,
        f: 'v = \\frac{\\lambda}{T}',
        c: `${l}/${T}*3.6`,
        h: [
          [`${T}/${l}*3.6`, 'Der Bruch steht auf dem Kopf: Weg durch Zeit.'],
          [`${l}*${T}*3.6`, 'Geschwindigkeit ist Weg durch Zeit, nicht mal Zeit.'],
        ],
        why: 'In einer Periode läuft die Welle genau eine Wellenlänge weiter.',
      };
    },
    ([l, T]) => ((l / 1000) * 3600) / T,
  ],
  sonar: [
    () => {
      const f = R.pick([2, 3, 5, 10]),
        v = R.pick([1540, 1540, 1500]),
        d = R.pick([5, 8, 10, 15, 20]);
      return {
        q: `Beim Ultraschall läuft der Schall mit ${N(v)} m/s durch den Körper, ${d} cm tief und wieder zurück. Wie viele Mikrosekunden dauert das?`,
        u: 'µs',
        r: { log: 1000 },
        f: 't = \\frac{2s}{v}',
        c: `2*${d / 100}/${v}*10^6`,
        h: [
          [`${d / 100}/${v}*10^6`, 'Der Schall muss auch wieder zurück: doppelter Weg.'],
          [`${v}/(2*${d / 100})`, 'Der Bruch steht auf dem Kopf: Zeit ist Weg durch Geschwindigkeit.'],
        ],
        why: 'So schafft ein Gerät Tausende Echos pro Sekunde und zeigt ein bewegtes Bild.',
      };
    },
    ([v, d]) => {
      const oneWay = d / 100 / v;
      return (oneWay + oneWay) * 1e6;
    },
  ],
  guitar: [
    () => {
      const f = R.pick([82, 110, 147, 196, 247, 330]),
        L = R.pick([62, 64, 65]);
      return {
        q: `Eine Gitarrensaite ist ${L} cm lang und klingt in der Grundschwingung mit ${f} Hz. Wie schnell laufen die Wellen auf der Saite?`,
        u: 'm/s',
        r: { log: 60 },
        f: 'L = \\frac\\lambda2\\,,\\quad v = \\lambda\\cdot f',
        c: `2*${L / 100}*${f}`,
        h: [
          [`${L / 100}*${f}`, 'Auf die Saite passt nur eine halbe Wellenlänge: $\\lambda = 2L$.'],
          [`4*${L / 100}*${f}`, 'Beide Enden sind fest: $\\lambda = 2L$, nicht $4L$.'],
        ],
        why: 'Fester gespannt laufen die Wellen schneller, und der Ton wird höher.',
      };
    },
    ([L, f]) => {
      const T = 1 / f;
      return (2 * L) / 100 / T;
    },
  ],
  refract: [
    () => {
      const a = st(15, 80, 5),
        [s, n] = R.pick([
          ['Wasser', 1.33],
          ['Fensterglas', 1.5],
          ['Diamant', 2.42],
          ['Plexiglas', 1.49],
        ]);
      return {
        q: `Ein Lichtstrahl trifft aus der Luft mit ${a}° zum Lot auf ${s} ($n = ${String(n).replace('.', '{,}')}$). Unter welchem Winkel zum Lot läuft er weiter?`,
        u: '°',
        d: 1,
        deg: true,
        r: [0, 90],
        f: 'n_1\\sin\\alpha = n_2\\sin\\beta',
        c: `arcsin(sin(${a})/${n})`,
        h: [
          [`${a}/${n}`, 'Der Winkel selbst wird nicht geteilt, sondern sein Sinus.'],
          [`arcsin(${n}*sin(${a}))`, 'Umgekehrt: Im dichteren Stoff wird der Strahl zum Lot hin gebrochen.'],
          [`90-arcsin(sin(${a})/${n})`, 'Das ist der Winkel zur Oberfläche. Gefragt ist der Winkel zum Lot.'],
          [`sin(${a})/${n}`, 'Das ist der Sinus. Den Winkel gibt der Arkussinus.'],
        ],
        why: 'Im dichteren Stoff knickt das Licht zum Lot hin. Darum sieht ein See flacher aus, als er ist.',
      };
    },
    ([a, n]) => {
      let b = 0;
      while (n * Math.sin(rad(b)) < Math.sin(rad(a))) b += 0.0005;
      return b;
    },
  ],
  critical: [
    () => {
      const [s, n] = R.pick([
        ['Wasser', 1.33],
        ['Glas', 1.5],
        ['Diamant', 2.42],
        ['einer Glasfaser', 1.46],
        ['Plexiglas', 1.49],
        ['Eis', 1.31],
      ]);
      return {
        q: `Licht läuft in ${s} ($n = ${String(n).replace('.', '{,}')}$) gegen die Grenze zur Luft. Ab welchem Winkel zum Lot kommt nichts mehr hinaus (Totalreflexion)?`,
        u: '°',
        d: 1,
        deg: true,
        r: [0, 90],
        f: '\\sin\\delta_g = \\frac{n_2}{n_1}',
        c: `arcsin(1/${n})`,
        h: [
          [`90/${n}`, 'Geteilt wird der Sinus, nicht der Winkel.'],
          [`90-arcsin(1/${n})`, 'Das ist der Winkel zur Oberfläche. Gefragt ist der Winkel zum Lot.'],
          [`arccos(1/${n})`, 'Hier gehört der Sinus hin, nicht der Kosinus.'],
          [`1/${n}`, 'Das ist der Sinus. Den Winkel gibt der Arkussinus.'],
        ],
        why: 'Darum funkelt Diamant: Licht bleibt lange im Stein gefangen. In Glasfasern reist es so kilometerweit.',
      };
    },
    ([n]) => {
      let a = 0;
      while (n * Math.sin(rad(a)) < 1) a += 0.0005;
      return a;
    },
  ],
  slits: [
    () => {
      const l = R.pick([405, 450, 532, 633, 650]),
        L = R.pick([1, 2, 3, 4, 5]),
        d = R.pick([0.1, 0.2, 0.25, 0.5]);
      return {
        q: `Ein Laser (Wellenlänge ${l} nm) trifft auf einen Doppelspalt mit ${N(d)} mm Spaltabstand. Der Schirm steht ${L} m dahinter. Wie weit liegen die hellen Streifen auseinander?`,
        u: 'mm',
        d: 1,
        rel: 0.012,
        r: { log: 300 },
        f: '\\Delta x = \\frac{\\lambda L}{d}',
        c: `${l}*10^(-9)*${L}/(${d}*10^(-3))*1000`,
        h: [
          [`${l}*10^(-9)*${L}/(${d}*10^(-3))*500`, 'Das ist der Abstand vom hellen zum nächsten dunklen Streifen.'],
          [`${d}*${L}`, 'Die Wellenlänge gehört in den Zähler, der Spaltabstand in den Nenner.'],
        ],
        why: 'Je enger die Spalte, desto weiter liegen die Streifen auseinander.',
      };
    },
    ([l, d, L]) => {
      const a = Math.asin((l * 1e-9) / (d * 1e-3));
      return L * Math.tan(a) * 1000;
    },
  ],
  singleSlit: [
    () => {
      const l = R.pick([450, 532, 633, 650]),
        a = R.pick([2, 3, 4, 5]),
        b = R.pick([0.05, 0.1, 0.2]);
      return {
        q: `Ein Laser (${l} nm) scheint durch einen Spalt von ${N(b)} mm Breite auf einen Schirm in ${a} m Entfernung. Wie breit ist der helle Fleck in der Mitte?`,
        u: 'mm',
        d: 1,
        rel: 0.012,
        r: { log: 300 },
        f: 'B = \\frac{2\\lambda a}{b}',
        c: `2*${l}*10^(-9)*${a}/(${b}*10^(-3))*1000`,
        h: [
          [`${l}*10^(-9)*${a}/(${b}*10^(-3))*1000`, 'Das ist nur die halbe Breite, von der Mitte bis zum ersten dunklen Streifen.'],
          [`${b}`, 'Licht wird am Spalt gebeugt: Der Fleck ist viel breiter als der Spalt.'],
        ],
        why: 'Ein engerer Spalt macht den Fleck breiter, nicht schmaler.',
      };
    },
    ([l, b, a]) => 2 * a * Math.tan(Math.asin((l * 1e-6) / b)) * 1000,
  ],
  twoWaves: [
    () => {
      const a = st(2, 9),
        p = R.pick([30, 45, 60, 90, 100, 120, 135, 150]);
      return {
        q: `Zwei gleich starke Wellen (Amplitude je ${a} cm) überlagern sich. Ihre Phasen sind um ${p}° verschoben. Wie gross ist die Amplitude der Summe?`,
        u: 'cm',
        d: 1,
        deg: true,
        r: [0, 2 * a],
        f: 'A = 2a\\cos\\frac{\\Delta\\varphi}{2}',
        c: `2*${a}*cos(${p}/2)`,
        h: [
          [`2*${a}`, 'Das gilt nur, wenn beide im Takt schwingen.'],
          [`2*${a}*cos(${p})`, 'In die Formel gehört die halbe Phasenverschiebung.'],
          [`2*${a}*(1-${p}/180)`, 'Die Amplitude sinkt nicht gleichmässig mit dem Winkel, sondern mit dem Kosinus.'],
        ],
        why: 'Bei 0° verstärken sich die Wellen ganz, bei 180° löschen sie sich aus. Genau das nutzen Kopfhörer gegen Lärm.',
      };
    },
    ([a, p]) => best((x) => a * Math.sin(x) + a * Math.sin(x + rad(p)), 0, 2 * Math.PI),
  ],

  /* ---------------- mechanics of the SF ---------------- */
  throwFar: [
    () => {
      const v = st(8, 30, 2),
        a = R.pick([20, 25, 30, 35, 40, 45, 50, 60, 70]);
      return {
        q: `Du wirfst einen Ball mit ${v} m/s unter ${a}° zur Horizontalen ab. Wie weit fliegt er auf ebenem Boden (ohne Luftwiderstand)?`,
        need: GR,
        u: 'm',
        d: 1,
        deg: true,
        f: 'x_W = \\frac{v_0^2\\sin(2\\beta)}{g}',
        c: `${v}^2*sin(2*${a})/9.81`,
        h: [
          [`${v}^2*sin(${a})/9.81`, 'Im Sinus steht der doppelte Winkel.'],
          [`${v}*sin(2*${a})/9.81`, 'Du hast das Quadrat vergessen: $v_0^2$.'],
          [`${v}^2*sin(${a})^2/(2*9.81)`, 'Das ist die Gipfelhöhe. Gefragt ist die Weite.'],
          [`${v}^2*sin(2*${a})/(2*9.81)`, 'Das ist der Weg bis zum höchsten Punkt. Der Ball fliegt noch einmal so weit.'],
        ],
        why: 'Am weitesten fliegt der Ball bei 45°. Bei 30° und bei 60° landet er gleich weit weg.',
      };
    },
    ([v, a]) => {
      let x = 0,
        y = 0,
        w = v * Math.sin(rad(a));
      const u = v * Math.cos(rad(a)),
        s = 1e-5;
      do {
        y += w * s;
        w -= 9.81 * s;
        x += u * s;
      } while (y > 0);
      return x;
    },
  ],
  springWork: [
    () => {
      const D = st(200, 1000, 100),
        a = st(5, 15, 5),
        b = a + st(5, 20, 5);
      return {
        q: `Eine Expanderfeder ($D = ${D}\\,\\text{N/m}$) ist schon ${a} cm gedehnt. Du ziehst sie weiter auf ${b} cm. Wie viel Arbeit brauchst du dafür?`,
        u: 'J',
        d: 2,
        rel: 0.006,
        f: 'W = \\int_{s_1}^{s_2}Ds\\,ds = \\frac12D\\,(s_2^2-s_1^2)',
        c: `0.5*${D}*(${b / 100}^2-${a / 100}^2)`,
        h: [
          [
            `0.5*${D}*((${b}-${a})/100)^2`,
            'So rechnest du, als wäre die Feder am Anfang entspannt. Zieh die Quadrate einzeln voneinander ab.',
          ],
          [`0.5*${D}*${b / 100}^2`, 'Das ist die Arbeit vom entspannten Zustand aus. Ein Teil war schon getan.'],
          [`${D}*(${b / 100}^2-${a / 100}^2)`, 'Der Faktor $\\frac12$ fehlt.'],
        ],
        why: 'Die letzten Zentimeter kosten am meisten, weil die Kraft mit der Dehnung wächst.',
      };
    },
    ([D, a, b]) => integ((s) => D * s, a / 100, b / 100),
  ],
  wrench: [
    () => {
      const M = st(80, 140, 10),
        l = st(20, 60, 5);
      return {
        q: `Eine Radmutter muss mit ${M} N·m angezogen werden. Dein Schlüssel ist ${l} cm lang, du drückst senkrecht ans Ende. Wie viele Newton brauchst du?`,
        u: 'N',
        f: 'M = r\\cdot F',
        c: `${M}/${l / 100}`,
        h: [
          [`${M}*${l / 100}`, 'Kraft ist Drehmoment geteilt durch den Hebelarm.'],
          [`${M}/${l}`, 'Der Hebelarm muss in Metern stehen.'],
        ],
        why: 'Doppelt so langer Hebel, halbe Kraft.',
      };
    },
    ([M, l]) => {
      let F = 0;
      while ((F * l) / 100 < M) F += 0.001;
      return F;
    },
  ],
  seesaw: [
    () => {
      const m = st(20, 40, 5),
        M = st(60, 90, 5),
        r = R.pick([1.5, 1.8, 2, 2.5]);
      return {
        q: `Ein Kind (${m} kg) sitzt ${N(r)} m von der Drehachse einer Wippe. Wie weit von der Achse muss eine erwachsene Person (${M} kg) sitzen, damit die Wippe im Gleichgewicht ist?`,
        u: 'm',
        d: 2,
        rel: 0.008,
        r: [0, r],
        f: 'F_1\\cdot r_1 = F_2\\cdot r_2',
        c: `${m}*${r}/${M}`,
        h: [
          [`${M}*${r}/${m}`, 'Der Bruch steht auf dem Kopf: Wer schwerer ist, sitzt näher bei der Achse.'],
          [`${r}`, 'Das gilt nur bei gleichen Massen.'],
        ],
        why: 'Dreimal so schwer heisst dreimal näher an der Drehachse: Beide Drehmomente sind gleich gross.',
      };
    },
    ([m, r, M]) => {
      let x = 0;
      while (M * x < m * r) x += 1e-6;
      return x;
    },
  ],
  centreMass: [
    () => {
      const [a, b, m1, , d, e] = R.pick([
        ['Erde', 'Mond', 81, 1, 384000, 'Der Erdradius ist 6370 km.'],
        ['Pluto', 'Charon', 8.2, 1, 19600, 'Plutos Radius ist 1190 km.'],
        ['Sonne', 'Jupiter', 1047, 1, 778000000, 'Der Sonnenradius ist 696 000 km.'],
        ['Sonne', 'Erde', 333000, 1, 150000000, 'Der Sonnenradius ist 696 000 km.'],
      ]);
      return {
        q: `${a} und ${b} haben Massen im Verhältnis ${N(m1)} : 1 und sind ${group(String(d))} km voneinander entfernt. Wie weit vom Mittelpunkt ${a === 'Pluto' ? 'von' : 'der'} ${a} liegt der gemeinsame Schwerpunkt? ${e}`,
        u: 'km',
        sig: 3,
        r: { log: 1000 },
        f: 'x_s = \\frac{m_1x_1+m_2x_2}{m_1+m_2}',
        pre: [[`Nullpunkt in der Mitte ${a === 'Pluto' ? 'von' : 'der'} ${a}`, 'x_1 = 0']],
        c: `${d}/(${m1}+1)`,
        h: [
          [`${d}/2`, 'Die Massen sind nicht gleich: Der Schwerpunkt liegt nahe beim schweren Körper.'],
          [`${d}*${m1}/(${m1}+1)`, `Das ist der Abstand von ${b} aus.`],
        ],
        why: 'Beide kreisen um diesen Punkt. Der schwere Körper wackelt dabei nur ein wenig.',
      };
    },
    ([a, b, d]) => {
      let x = 0,
        lo = 0,
        hi = d;
      for (let i = 0; i < 200; i++) {
        x = (lo + hi) / 2;
        if (a * x < b * (d - x)) lo = x;
        else hi = x;
      }
      return x;
    },
  ],
  skater: [
    () => {
      const a = R.pick([1, 1.5, 2]),
        J = R.pick([4, 4.5, 5, 6]),
        K = R.pick([1, 1.2, 1.5, 2]);
      return {
        q: `Eine Eiskunstläuferin dreht sich mit offenen Armen ${N(a)}-mal pro Sekunde ($J = ${String(J).replace('.', '{,}')}\\,\\text{kg·m}^2$). Sie zieht die Arme an, jetzt ist $J = ${String(K).replace('.', '{,}')}\\,\\text{kg·m}^2$. Wie viele Umdrehungen pro Sekunde macht sie?`,
        u: 'pro s',
        d: 2,
        rel: 0.008,
        f: 'L = J_1\\omega_1 = J_2\\omega_2',
        c: `${a}*${J}/${K}`,
        h: [
          [`${a}*${K}/${J}`, 'Der Bruch steht auf dem Kopf: Kleineres $J$ heisst schnellere Drehung.'],
          [`${a}*sqrt(${J}/${K})`, 'Die Rotationsenergie bleibt nicht gleich, sie leistet Arbeit. Erhalten bleibt der Drehimpuls.'],
          [`${a}`, 'Ohne Drehmoment bleibt $J\\omega$ gleich, nicht $\\omega$.'],
        ],
        why: 'Der Drehimpuls bleibt gleich. Die Energie nimmt sogar zu, weil sie die Arme nach innen zieht.',
      };
    },
    ([a, J, , K]) => {
      const L = J * 2 * Math.PI * a;
      return L / K / (2 * Math.PI);
    },
  ],
  flywheel: [
    () => {
      const m = st(50, 400, 50),
        d = R.pick([0.4, 0.6, 0.8, 1]),
        n = R.pick([3000, 6000, 9000]);
      return {
        q: `Ein Schwungrad (Vollzylinder, ${m} kg, ${N(d)} m Durchmesser) dreht sich ${N(n)}-mal pro Minute. Wie viele Kilojoule Rotationsenergie sind darin gespeichert?`,
        u: 'kJ',
        sig: 3,
        r: { log: 300 },
        f: 'J = \\frac12mr^2\\,,\\quad E_{rot} = \\frac12J\\omega^2',
        pre: [['Winkelgeschwindigkeit', `\\omega = 2\\pi\\cdot\\frac{${n}}{60}\\,\\text{s}^{-1}`]],
        c: `0.5*0.5*${m}*${d / 2}^2*(2*pi*${n}/60)^2/1000`,
        h: [
          [`0.5*0.5*${m}*${d}^2*(2*pi*${n}/60)^2/1000`, 'Du hast den Durchmesser als Radius eingesetzt.'],
          [`0.5*${m}*${d / 2}^2*(2*pi*${n}/60)^2/1000`, 'Es braucht zweimal $\\frac12$: eines in $J$, eines in $E_{rot}$.'],
          [`0.5*0.5*${m}*${d / 2}^2*(${n}/60)^2/1000`, 'Es fehlt $2\\pi$: $\\omega = 2\\pi f$.'],
        ],
        why: 'Doppelte Drehzahl heisst vierfache Energie. Darum drehen Schwungradspeicher so schnell.',
      };
    },
    ([m, d, n]) => {
      const w = (2 * Math.PI * n) / 60,
        r0 = d / 2;
      return integ((r) => ((2 * m * r) / (r0 * r0)) * 0.5 * (w * r) ** 2, 0, r0) / 1000;
    },
  ],

  /* ---------------- modern physics ---------------- */
  halfLife: [
    () => {
      const [s, T, u] = R.pick([
          ['Jod-131 (Schilddrüse)', 8, 'Tage'],
          ['Technetium-99m (Untersuchung)', 6, 'Stunden'],
          ['Cäsium-137 (Tschernobyl)', 30, 'Jahre'],
          ['Fluor-18 (PET-Scan)', 110, 'Minuten'],
          ['Radon-222 (im Keller)', 3.8, 'Tage'],
        ]),
        k = R.pick([1.5, 2.5, 3, 4, 5, 0.5]),
        t = +(T * k).toFixed(1);
      return {
        q: `${s} hat eine Halbwertszeit von ${N(T)} ${u === 'Tage' ? 'Tagen' : u === 'Jahre' ? 'Jahren' : u}. Wie viel Prozent sind nach ${N(t)} ${u === 'Tage' ? 'Tagen' : u === 'Jahre' ? 'Jahren' : u} noch übrig?`,
        u: '%',
        d: 1,
        rel: 0.012,
        r: 'pct',
        f: '\\frac{N(t)}{N_0} = \\left(\\frac12\\right)^{t/T_{1/2}}',
        c: `0.5^(${t}/${T})*100`,
        h: [
          [`(1-0.5^(${t}/${T}))*100`, 'So viel ist zerfallen. Gefragt ist, was übrig bleibt.'],
          [`100/(2*${t}/${T})`, 'Jede Halbwertszeit halbiert den Rest: $\\left(\\frac12\\right)^n$, nicht geteilt durch $2n$.'],
          [`0.5^(${T}/${t})*100`, 'Im Exponenten steht die Zeit oben und die Halbwertszeit unten.'],
        ],
        why: 'Nach sieben Halbwertszeiten ist noch knapp 1 % da, nach zehn ein Tausendstel.',
      };
    },
    (n) => {
      const T = n.at(-2),
        t = n.at(-1),
        s = T / 1e4;
      let N1 = 100;
      for (let i = 0; i < Math.round(t / s); i++) N1 -= ((N1 * Math.LN2 * s) / T) * (1 - (Math.LN2 * s) / T / 2);
      return N1;
    },
  ],
  nucleus: [
    () => {
      const [s, A] = R.pick([
          ['Gold', 197],
          ['Eisen', 56],
          ['Kohlenstoff', 12],
          ['Uran', 238],
          ['Blei', 208],
          ['Sauerstoff', 16],
        ]),
        x = R.pick([1, 2, 3]);
      return {
        q: `Ein ${s}-Atomkern (${A} Nukleonen) wird auf ${x} cm Radius vergrössert. Ein Atom hat in Wirklichkeit rund 0,15 nm Radius. Wie gross wäre der Radius des ganzen Atoms im gleichen Massstab?`,
        need: '$R = r_0\\cdot A^{1/3}$ mit $r_0 = 1{,}21\\,\\text{fm}$',
        u: 'm',
        sig: 3,
        r: { log: 1e4 },
        f: 'R = r_0\\cdot A^{1/3}',
        pre: [['Radius des Kerns in Metern', `R = 1{,}21\\cdot 10^{-15}\\cdot\\sqrt[3]{${A}}\\,\\text{m}`]],
        c: `${x / 100}*0.15*10^(-9)/(1.21*10^(-15)*root(${A}, 3))`,
        h: [
          [`${x / 100}*0.15*10^(-9)/(1.21*10^(-15)*${A})`, 'Der Kernradius wächst nur mit der dritten Wurzel aus $A$.'],
          [`${x / 100}*0.15*10^(-9)/(1.21*10^(-15))`, 'Der Faktor $A^{1/3}$ fehlt.'],
        ],
        why: 'Eine Murmel mitten in einer riesigen leeren Kugel: Ein Atom besteht fast nur aus Nichts.',
      };
    },
    (n, t) => {
      const [, A, x] = /\((\d+) Nukleonen\) wird auf (\d+)/.exec(t.q).map(Number);
      const Rk = 1.21e-15 * Math.exp(Math.log(A) / 3);
      return ((0.15e-9 / Rk) * x) / 100;
    },
  ],
  timeDil: [
    () => {
      const b = R.pick([0.5, 0.6, 0.8, 0.9, 0.95, 0.99, 0.995]),
        t = st(2, 10);
      return {
        q: `Eine Astronautin fliegt mit ${N(b * 100)} % der Lichtgeschwindigkeit. Auf ihrer Uhr vergehen ${t} Jahre. Wie viele Jahre vergehen auf der Erde?`,
        u: 'Jahre',
        d: 1,
        rel: 0.012,
        r: { from: t * 0.8 },
        f: "T' = \\gamma\\,T_0\\,,\\quad\\gamma = \\frac{1}{\\sqrt{1-v^2/c^2}}",
        c: `${t}/sqrt(1-${b}^2)`,
        h: [
          [`${t}*sqrt(1-${b}^2)`, 'Umgekehrt: Auf der Erde vergeht mehr Zeit als auf der bewegten Uhr.'],
          [`${t}/sqrt(1-${b})`, 'Du hast das Quadrat vergessen: $v^2/c^2$.'],
          [`${t}/(1-${b}^2)`, 'Die Wurzel fehlt.'],
          [`${t}`, 'Bei diesem Tempo laufen die Uhren nicht mehr gleich.'],
        ],
        why: 'Bis zur halben Lichtgeschwindigkeit ist der Effekt klein, ganz nahe bei $c$ wird er riesig.',
      };
    },
    ([p, t]) => {
      const L = 1,
        v = p / 100,
        tick0 = 2 * L;
      let lo = tick0,
        hi = 1e3;
      for (let i = 0; i < 100; i++) {
        const T = (lo + hi) / 2;
        if (2 * Math.hypot(L, (v * T) / 2) > T) lo = T;
        else hi = T;
      }
      return (t * lo) / tick0;
    },
  ],
  contract: [
    () => {
      const b = R.pick([0.5, 0.6, 0.8, 0.9, 0.95, 0.98, 0.99]),
        L = st(50, 300, 50);
      return {
        q: `Ein Raumschiff ist im Hangar ${L} m lang. Es fliegt mit ${N(b * 100)} % der Lichtgeschwindigkeit an dir vorbei. Welche Länge misst du?`,
        u: 'm',
        d: 1,
        rel: 0.012,
        r: [0, L],
        f: 'L = L_0\\sqrt{1-\\frac{v^2}{c^2}}',
        c: `${L}*sqrt(1-${b}^2)`,
        h: [
          [`${L}/sqrt(1-${b}^2)`, 'Umgekehrt: Bewegte Längen sind kürzer, nicht länger.'],
          [`${L}*(1-${b})`, 'So wird nicht gekürzt: Rechne mit $\\sqrt{1-v^2/c^2}$.'],
          [`${L}*(1-${b}^2)`, 'Die Wurzel fehlt.'],
          [`${L}*sqrt(1-${b})`, 'Du hast das Quadrat vergessen: $v^2/c^2$.'],
        ],
        why: 'Nur die Länge in Flugrichtung schrumpft. An Bord merkt niemand etwas davon.',
      };
    },
    ([L, p]) => L * Math.cos(Math.asin(p / 100)),
  ],
  emc2: [
    () => {
      const m = R.pick([1, 2, 3, 5, 0.5]),
        y = R.pick([4500, 4000, 5000]);
      return {
        q: `${N(m)} g Masse wird vollständig in Energie umgewandelt. Ein Haushalt braucht ${N(y)} kWh pro Jahr. Für wie viele Haushalte reicht die Energie ein Jahr lang?`,
        need: CC,
        u: '',
        sig: 3,
        r: { log: 1e6 },
        f: 'E_0 = mc^2',
        pre: [['Umrechnen', '1\\,\\text{kWh} = 3{,}6\\cdot 10^{6}\\,\\text{J}']],
        c: `${m}*10^(-3)*(3*10^8)^2/(3.6*10^6)/${y}`,
        h: [
          [`${m}*10^(-3)*3*10^8/(3.6*10^6)/${y}`, 'Du hast das Quadrat vergessen: $c^2$.'],
          [`${m}*(3*10^8)^2/(3.6*10^6)/${y}`, 'Die Masse muss in Kilogramm stehen.'],
        ],
        why: '$c^2$ ist eine riesige Zahl. Schon ein Gramm entspricht der Energie einer Atombombe.',
      };
    },
    ([m, y]) => {
      const E = (m / 1000) * 9e16;
      return E / 3600 / 1000 / y;
    },
  ],
  bodyHeat: [
    () => {
      const T = st(30, 34),
        A = R.pick([1.5, 1.6, 1.8, 2]);
      return {
        q: `Deine Haut hat etwa ${T} °C und ${N(A)} m² Fläche. Wie viel Wärme strahlt sie pro Sekunde ab, wenn sie ein schwarzer Körper ist (ohne die Strahlung zurück aus dem Zimmer)?`,
        need: '$\\sigma = 5{,}67\\cdot 10^{-8}\\,\\text{W}/(\\text{m}^2\\text{K}^4)$',
        u: 'W',
        r: { log: 300 },
        f: 'P = \\sigma AT^4\\quad(\\text{Kelvin})',
        c: `5.67*10^(-8)*${A}*(${T}+273)^4`,
        h: [
          [`5.67*10^(-8)*${A}*${T}^4`, KELVIN],
          [`5.67*10^(-8)*(${T}+273)^4`, 'Das ist pro Quadratmeter. Multipliziere mit der Fläche.'],
          [`5.67*10^(-8)*${A}*(${T}+273)^2`, 'Die Temperatur steht hoch 4.'],
        ],
        why: 'Fast alles davon strahlt das Zimmer zurück. Im kalten Freien fehlt dieser Teil, darum frierst du.',
      };
    },
    ([T, A]) => {
      const s = 5.67e-8;
      let x = s * A;
      for (let i = 0; i < 4; i++) x *= T + 273;
      return x;
    },
  ],
  wien: [
    () => {
      const [s, T] = R.pick([
        ['Die Sonne', 5800],
        ['Der rote Stern Beteigeuze', 3500],
        ['Der blaue Stern Rigel', 12100],
        ['Eine Glühlampe', 2700],
        ['Sirius', 9900],
        ['Eine Kerze', 1900],
      ]);
      return {
        q: `${s} strahlt mit einer Oberfläche von rund ${N(T)} K. Bei welcher Wellenlänge ist die Strahlung am stärksten? (Sichtbar sind 400 bis 750 nm.)`,
        need: '$b = 2{,}898\\cdot 10^{-3}\\,\\text{m·K}$',
        u: 'nm',
        sig: 3,
        r: { log: 100 },
        f: '\\lambda_{max} = \\frac bT',
        c: `2.898*10^(-3)/${T}*10^9`,
        h: [
          [`${T}/(2.898*10^(-3))`, 'Der Bruch steht auf dem Kopf: $\\lambda_{max} = \\frac bT$.'],
          [`2.898*10^(-3)/(${T}+273)*10^9`, 'Die Temperatur steht schon in Kelvin.'],
        ],
        why: 'Je heisser, desto kurzwelliger: Heisse Sterne leuchten bläulich, kühlere rötlich.',
      };
    },
    ([T]) => {
      let bestL = 0,
        m = 0;
      for (let l = 100; l < 3000; l += 0.25) {
        const x = 1.43878e7 / (l * T),
          B = (1 / l ** 5 / (Math.exp(x) - 1)) * 1e12;
        if (B > m) {
          m = B;
          bestL = l;
        }
      }
      return bestL;
    },
  ],
  photon: [
    () => {
      const [s, l] = R.pick([
        ['eines roten Lasers', 650],
        ['eines grünen Lasers', 532],
        ['eines blauen Lasers', 450],
        ['von UV-Licht im Solarium', 350],
        ['von UV-C zur Desinfektion', 254],
        ['einer Infrarot-Fernbedienung', 940],
      ]);
      return {
        q: `Wie viel Energie hat ein Photon ${s} (Wellenlänge ${l} nm)? Eine chemische Bindung bricht ab etwa 3,5 eV.`,
        need: `${HP}, ${CC}, $1\\,\\text{eV} = 1{,}60\\cdot 10^{-19}\\,\\text{J}$`,
        u: 'eV',
        d: 2,
        rel: 0.008,
        r: { log: 1000 },
        f: 'E = \\frac{hc}{\\lambda}',
        c: `6.63*10^(-34)*3*10^8/(${l}*10^(-9))/(1.6*10^(-19))`,
        h: [
          [`6.63*10^(-34)*3*10^8/(${l}*10^(-9))`, 'Das ist in Joule. Teile durch $1{,}60\\cdot 10^{-19}$ für Elektronvolt.'],
          [
            `6.63*10^(-34)*${l}*10^(-9)*3*10^8/(1.6*10^(-19))`,
            'Die Wellenlänge gehört in den Nenner: Kurzwelliges Licht hat mehr Energie.',
          ],
        ],
        why: 'Kurze Wellenlänge heisst viel Energie pro Photon. Darum macht UV Sonnenbrand und rotes Licht nicht.',
      };
    },
    ([l]) => 1243.125 / l,
  ],
  photonCount: [
    () => {
      const P = R.pick([1, 2, 5]),
        l = R.pick([532, 633, 650]);
      return {
        q: `Ein Laserpointer hat ${P} mW Leistung und ${l} nm Wellenlänge. Wie viele Photonen sendet er pro Sekunde aus?`,
        need: `${HP}, ${CC}`,
        u: '',
        sig: 3,
        r: { log: 1e6 },
        rel: 0.008,
        f: 'N = \\frac{P\\cdot t}{hf} = \\frac{P\\cdot t\\cdot\\lambda}{hc}',
        c: `${P}*10^(-3)*${l}*10^(-9)/(6.63*10^(-34)*3*10^8)`,
        h: [
          [`6.63*10^(-34)*3*10^8/(${l}*10^(-9))`, 'Das ist die Energie eines Photons. Teile die Leistung durch diesen Wert.'],
          [`${P}*10^(-3)/(6.63*10^(-34))`, 'Teile durch die Energie eines Photons, also durch $h\\cdot f$, nicht durch $h$.'],
        ],
        why: 'Es sind so viele, dass du nie einzelne Photonen siehst, sondern einen gleichmässigen Strahl.',
      };
    },
    ([P, l]) => {
      const f = 3e8 / (l * 1e-9),
        E = 6.63e-34 * f;
      return P / 1000 / E;
    },
  ],
  deBroglie: [
    () => {
      const v = R.pick([1, 2, 4, 5, 8, 10]);
      return {
        q: `Ein Elektron fliegt mit ${v} ${v === 1 ? 'Million' : 'Millionen'} m/s. Wie gross ist seine de-Broglie-Wellenlänge? (Ein Atom ist etwa 0,2 nm gross.)`,
        need: `${HP}, ${ME}`,
        u: 'nm',
        d: 3,
        rel: 0.01,
        r: { log: 1000 },
        f: '\\lambda = \\frac{h}{mv}',
        c: `6.63*10^(-34)/(9.11*10^(-31)*${v}*10^6)*10^9`,
        h: [
          [`9.11*10^(-31)*${v}*10^6/(6.63*10^(-34))`, 'Der Bruch steht auf dem Kopf: $\\lambda = \\frac{h}{mv}$.'],
          [`6.63*10^(-34)/(0.5*9.11*10^(-31)*(${v}*10^6)^2)*10^9`, 'Im Nenner steht der Impuls $mv$, nicht die Energie.'],
        ],
        why: 'Schnelle Elektronen haben kürzere Wellen als ein Atom. Darum sehen Elektronenmikroskope einzelne Atome.',
      };
    },
    ([v]) => {
      const p = 9.11e-31 * v * 1e6;
      return (6.63e-34 / p) * 1e9;
    },
  ],
  heisenberg: [
    () => {
      const d = R.pick([0.05, 0.1, 0.2, 0.5, 1, 2]);
      return {
        q: `Ein Elektron ist auf ${N(d)} nm genau eingesperrt. (Ein Atom ist etwa 0,2 nm gross.) Wie unscharf ist seine Geschwindigkeit mindestens, in km/s?`,
        need: `${HP}, ${ME}`,
        u: 'km/s',
        sig: 3,
        r: { log: 1000 },
        f: '\\Delta v_{min} = \\frac{h}{4\\pi\\,m\\,\\Delta x}',
        c: `6.63*10^(-34)/(4*pi*9.11*10^(-31)*${d}*10^(-9))/1000`,
        h: [
          [`6.63*10^(-34)/(9.11*10^(-31)*${d}*10^(-9))/1000`, 'Der Faktor $4\\pi$ im Nenner fehlt.'],
          [`6.63*10^(-34)/(4*pi*9.11*10^(-31)*${d}*10^(-9))`, 'Das ist in m/s. Gefragt sind km/s.'],
          [`6.63*10^(-34)/(2*pi*9.11*10^(-31)*${d}*10^(-9))/1000`, 'Es ist $\\frac\\hbar2 = \\frac{h}{4\\pi}$: Der Faktor 2 fehlt.'],
        ],
        why: 'Je enger der Ort, desto unschärfer das Tempo. Darum fällt das Elektron nicht in den Kern.',
      };
    },
    ([d]) => {
      const hbar = 6.63e-34 / (2 * Math.PI),
        p = hbar / 2 / (d * 1e-9);
      return p / 9.11e-31 / 1000;
    },
  ],
  bohr: [
    () => {
      const [a, b] = R.pick([
        [2, 3],
        [2, 4],
        [2, 5],
        [1, 2],
        [1, 3],
        [3, 4],
        [3, 5],
        [2, 6],
      ]);
      return {
        q: `Im Wasserstoffatom springt das Elektron von Stufe ${b} auf Stufe ${a}. Welche Wellenlänge hat das Licht? (Sichtbar sind 400 bis 750 nm.)`,
        need: '$hc = 1240\\,\\text{eV·nm}$',
        u: 'nm',
        sig: 3,
        r: { log: 100 },
        f: '\\Delta E = 13{,}6\\,\\text{eV}\\cdot\\left(\\frac{1}{n_1^2}-\\frac{1}{n_2^2}\\right)\\,,\\quad\\lambda = \\frac{hc}{\\Delta E}',
        c: `1240/(13.6*(1/${a}^2-1/${b}^2))`,
        h: [
          [`13.6*(1/${a}^2-1/${b}^2)`, 'Das ist die Energie in eV. Rechne sie in eine Wellenlänge um.'],
          [`1240/(13.6*(1/${a}-1/${b}))`, 'Die Stufen stehen im Quadrat: $\\frac{1}{n^2}$.'],
          [`1240/13.6*(1/${a}^2-1/${b}^2)`, 'Der ganze Energieunterschied gehört in den Nenner.'],
          [`1240/(13.6/${a}^2)`, 'Das ist der Sprung von ganz aussen. Zieh $\\frac{1}{n_2^2}$ ab.'],
        ],
        why: 'Jeder Sprung hat seine eigene Farbe. So erkennt man, woraus Sterne bestehen.',
      };
    },
    ([b, a]) => {
      const E = (n) => -13.6 / (n * n);
      return 1240 / (E(b) - E(a));
    },
  ],
  fusion: [
    () => {
      const [s, dm] = R.pick([
        ['Deuterium und Tritium zu Helium verschmelzen', 0.0189, 5],
        ['zwei Deuteriumkerne zu Tritium und einem Proton verschmelzen', 0.0043, 4],
        ['ein Urankern gespalten wird', 0.186, 236],
        ['vier Wasserstoffkerne zu Helium verschmelzen', 0.0276, 4],
      ]);
      return {
        q: `Wenn ${s}, verschwinden ${N(dm)} u Masse. Wie viel Energie wird dabei frei?`,
        need: '$1\\,\\text{u}\\cdot c^2 = 931{,}5\\,\\text{MeV}$',
        u: 'MeV',
        d: 1,
        rel: 0.008,
        r: { log: 1000 },
        f: '\\Delta E = \\Delta m\\cdot c^2',
        c: `${dm}*931.5`,
        h: [[`${dm}/931.5`, 'Multipliziere: Zu 1 u gehören 931,5 MeV.']],
        why: 'Eine chemische Reaktion gibt nur ein paar eV pro Molekül. Hier ist es rund eine Million Mal mehr.',
      };
    },
    ([m]) => {
      const E = m * 1.66054e-27 * 2.99792e8 ** 2;
      return E / 1.60218e-13;
    },
  ],
};

/* ---------------- which blocks get which tasks ---------------- */
const BLOCKS = {
  'mathematik-01-1': 'breakEven',
  'mathematik-01-2': 'twoPrices',
  'mathematik-02-2': 'garden',
  'mathematik-07-1': 'breakEven',
  'mathematik-16-1': 'breakEven roadAngle',
  'mathematik-16-2': 'pizza cubeScale',
  'mathematik-17-1': 'ferris',
  'mathematik-17-2': 'fold foldsNeeded doubleYears caffeine',
  'mathematik-32-2': 'momentary tangentRoot',
  'mathematik-34-1': 'momentary',
  'mathematik-34-2': 'dose',
  'mathematik-34-3': 'rateE tangentRoot',
  'mathematik-36-1': 'momentary',
  'mathematik-36-2': 'rateE dose',
  'mathematik-40-1': 'fence boxVol dose',
  'mathematik-41-2': 'dose boxVol',
  'mathematik-42-1': 'dose fence',
  'mathematik-44-1': 'tangentRoot',
  'mathematik-45-2': 'tank',
  'mathematik-46-1': 'areaPow areaSin areaInv',
  'mathematik-46-2': 'areaSin',
  'mathematik-49-1': 'lowerSum areaPow',
  'mathematik-49-2': 'lowerSum areaPow',
  'mathematik-51-1': 'tank areaPow',
  'mathematik-51-2': 'areaPow areaSin areaInv tank',
  'mathematik-53-1': 'areaBetween',
  'mathematik-55-1': 'shortcut horizon',
  'mathematik-55-2': 'tower roadAngle sunAngle',
  'mathematik-56-1': 'ferris',
  'mathematik-61-1': 'sunAngle roadAngle',
  'mathematik-63-1': 'sineRule',
  'mathematik-63-2': 'cosineRule',
  'mathematik-65-3': 'drone vecLen',
  'mathematik-67-2': 'vecLen',
  'mathematik-67-3': 'vecAngle',
  'mathematik-68-2': 'drone vecLen',
  'mathematik-69-1': 'vecAngle',
  'mathematik-70-1': 'vecAngle',
  'mathematik-71-1': 'triArea',
  'mathematik-71-2': 'detArea',
  'mathematik-71-3': 'triArea',
  'mathematik-73-1': 'slopeAngle',
  'mathematik-74-1': 'breakEven',
  'mathematik-75-1': 'lineAngle',
  'mathematik-75-2': 'pointLine',
  'mathematik-76-1': 'circleR',
  'mathematik-76-2': 'tangentLen',
  'mathematik-77-1': 'tangentLen pointLine',
  'mathematik-83-1': 'vecLen drone',
  'mathematik-96-1': 'relFreq',
  'mathematik-97-1': 'relFreq',
  'mathematik-98-1': 'meanOut',
  'mathematik-98-2': 'sd',
  'mathematik-101-2': 'diceSum lotto',
  'mathematik-102-1': 'sixAtLeast months',
  'mathematik-102-2': 'independent sixAtLeast',
  'mathematik-104-1': 'test',
  'mathematik-104-2': 'totalP test urn',
  'mathematik-106-1': 'urn totalP months',
  'physik-01-2': 'rain battery hair',
  'physik-02-1': 'rain lightYear',
  'physik-03-1': 'heart tuners coffee phoneTime',
  'physik-03-2': 'rope wheel',
  'physik-04-1': 'hair rain electrons',
  'physik-04-2': 'lightYear fold electrons',
  'physik-04-3': 'foldsNeeded growthTime carbon',
  'physik-05-1': 'displacement avgSpeed',
  'physik-05-2': 'sprint',
  'physik-05-3': 'drone displacement',
  'physik-05-4': 'momentary',
  'physik-06-2': 'trapez sprint',
  'physik-07-1': 'thunder avgSpeed',
  'physik-07-2': 'brake stopWay well',
  'physik-08-1': 'wheel spin equator',
  'physik-09-1': 'moon',
  'physik-09-2': 'roomAir goldBar',
  'physik-10-1': 'resultant',
  'physik-10-2': 'impact carForce',
  'physik-10-3': 'slackline incline',
  'physik-11-1': 'spring moon',
  'physik-11-2': 'friction',
  'physik-12-1': 'friction moon',
  'physik-12-2': 'incline',
  'physik-13-1': 'carForce impact',
  'physik-13-2': 'curve spin',
  'physik-14-1': 'inelastic impact',
  'physik-15-1': 'hike',
  'physik-16-1': 'bulletCar hike',
  'physik-17-1': 'crashHeight slide',
  'physik-18-1': 'stairs',
  'physik-18-2': 'chainEff',
  'physik-19-1': 'heel',
  'physik-19-2': 'dive',
  'physik-20-1': 'jack',
  'physik-21-1': 'stone',
  'physik-21-2': 'iceberg',
  'physik-22-1': 'orbitV people geo',
  'physik-23-1': 'planet',
  'physik-23-2': 'geo orbitV',
  'physik-25-1': 'kettle bath',
  'physik-26-1': 'rail',
  'physik-26-2': 'petrol balloonGas',
  'physik-27-1': 'kettle mix',
  'physik-27-2': 'steam',
  'physik-28-1': 'engine',
  'physik-28-2': 'carnot',
  'physik-28-3': 'engine carnot',
  'physik-30-1': 'boil sweat',
  'physik-31-1': 'kettle bath',
  'physik-31-2': 'steam sweat',
  'physik-32-1': 'mix',
  'physik-32-2': 'iceDrink',
  'physik-33-1': 'coulomb',
  'physik-34-1': 'fieldForce pointField',
  'physik-35-1': 'fieldForce',
  'physik-36-1': 'battery electronVolt',
  'physik-37-1': 'electrons',
  'physik-37-2': 'electrons',
  'physik-38-1': 'bodyI',
  'physik-38-2': 'parallel',
  'physik-39-1': 'wire',
  'physik-40-1': 'powerCost lampU',
  'physik-40-2': 'seriesP',
  'physik-41-1': 'coil wireField',
  'physik-42-1': 'wireForce',
  'physik-42-2': 'parallelWires',
  'physik-43-1': 'waveLen waterWave',
  'physik-45-2': 'refract',
  'physik-46-1': 'twoWaves',
  'physik-46-2': 'slits',
  'physik-47-1': 'nucleus',
  'physik-49-1': 'halfLife carbon',
  'physik-49-2': 'shield',
  'physik-50-1': 'pizza cubeScale',
  'physik-50-2': 'bacteria caffeine growthTime',
  'physik-51-1': 'boyle spring',
  'sf-physik-am-01-1': 'springT',
  'sf-physik-am-01-2': 'pendulum',
  'sf-physik-am-02-1': 'springT damped',
  'sf-physik-am-03-1': 'doppler',
  'sf-physik-am-04-1': 'waveLen waterWave',
  'sf-physik-am-04-2': 'waveLen sonar thunder',
  'sf-physik-am-05-1': 'twoWaves',
  'sf-physik-am-05-2': 'guitar',
  'sf-physik-am-05-3': 'slits',
  'sf-physik-am-06-1': 'refract critical',
  'sf-physik-am-06-2': 'singleSlit',
  'sf-physik-am-07-1': 'elastic',
  'sf-physik-am-07-2': 'inelastic lostEnergy',
  'sf-physik-am-07-3': 'oblique',
  'sf-physik-am-08-1': 'throwFar',
  'sf-physik-am-08-2': 'spin equator curve',
  'sf-physik-am-08-3': 'displacement resultant incline',
  'sf-physik-am-08-4': 'brake stopWay well',
  'sf-physik-am-09-1': 'springWork hike',
  'sf-physik-am-09-2': 'electronVolt',
  'sf-physik-am-10-1': 'wrench seesaw',
  'sf-physik-am-10-2': 'centreMass seesaw',
  'sf-physik-am-10-3': 'areaPow areaInv springWork',
  'sf-physik-am-10-4': 'vecAngle triArea',
  'sf-physik-am-11-1': 'flywheel',
  'sf-physik-am-11-2': 'flywheel skater planet',
  'sf-physik-am-12-1': 'skater',
  'sf-physik-am-13-1': 'molecules',
  'sf-physik-am-14-1': 'engine',
  'sf-physik-am-14-2': 'carnot',
  'sf-physik-am-15-1': 'heatPump carnot',
  'sf-physik-am-16-1': 'pointField',
  'sf-physik-am-17-1': 'charging',
  'sf-physik-am-17-2': 'discharge',
  'sf-physik-am-18-1': 'coil wireField',
  'sf-physik-am-19-1': 'electronV',
  'sf-physik-am-19-2': 'electronR',
  'sf-physik-am-19-3': 'wireForce parallelWires',
  'sf-physik-am-20-1': 'induce generator',
  'sf-physik-am-21-1': 'timeDil',
  'sf-physik-am-21-2': 'contract',
  'sf-physik-am-22-1': 'emc2',
  'sf-physik-am-23-1': 'wien bodyHeat',
  'sf-physik-am-24-1': 'photon photonCount',
  'sf-physik-am-25-1': 'deBroglie',
  'sf-physik-am-25-2': 'heisenberg',
  'sf-physik-am-26-1': 'bohr',
  'sf-physik-am-27-1': 'fusion',
  'sf-physik-am-28-2': 'momentary rateE',
  'sf-physik-am-31-1': 'euler',
  'sf-physik-am-32-1': 'tea caffeine',
  'sf-physik-am-33-1': 'euler',
  'sf-physik-am-34-1': 'saturate',
  'sf-physik-am-36-1': 'sd meanOut',
  'sf-physik-am-37-1': 'corr',
  'sf-physik-am-38-1': 'regress',
  'sf-physik-am-39-1': 'poll',
  'sf-physik-am-40-1': 'compound simpleInterest',
  'sf-physik-am-40-2': 'effective continuous',
  'sf-physik-am-40-3': 'doubleYears fold growthTime',
  'sf-physik-am-41-1': 'saving',
  'sf-physik-am-41-2': 'annuity',
  'sf-physik-am-42-1': 'survive endowment',
  'sf-physik-am-42-2': 'deathCover',
  'sf-physik-am-43-1': 'crash',
  'sf-physik-am-43-2': 'volatility',
  'sf-physik-am-44-1': 'horner',
  'sf-physik-am-45-1': 'bisect',
  'sf-physik-am-45-2': 'newtonRoot',
  'sf-physik-am-46-1': 'lcm',
  'sf-physik-am-47-1': 'greedy',
  'sf-physik-am-48-1': 'twoPrices',
  'sf-physik-am-49-1': 'profit',
};
const GEN = Object.fromEntries(Object.entries(G).map(([k, [g]]) => [k, Object.defineProperty(() => build(k, g), 'name', { value: k })]));

/** block id (without "rm-") → its generators */
export const bank = Object.fromEntries(Object.entries(BLOCKS).map(([b, list]) => [b, list.split(' ').map((k) => GEN[k])]));
