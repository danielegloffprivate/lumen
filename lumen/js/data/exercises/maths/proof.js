// The tasks of "proof" (js/games/maths/proof.js): generators per block, each call makes a task with fresh numbers.
import { R, plus, poly, gcd, num, shuffle } from '../../../games/maths/kit.js';
import { localDecimals } from '../../../math/decimals.js';

/* A task: { goal, start: ['given line'], lines: [{ why, tex, need?, c? }], extra: [{ tex, no, c? }], ask?: { i, no: ['wrong reason', …] }, end, fig?, … }
   why = the reason written above the line. need = the lines (numbers) that have to stand before it; without it: all lines before.
   extra = false lines that never belong, with the reason. ask = at this line the learner picks the reason instead of the line.
   For verify: env = values or formulas of letters, fn = functions, root = the unknown of the first given equation, list = data for sums,
   c = what to check instead of the line itself (c: 0 = words only). Letters without a value get any number. */

/* ---------------- reading the shown LaTeX, so that verify checks exactly what the learner sees ---------------- */
const norm = (s) => s.replace(/\\text|\\mathrm|\\[,;:! ]|[{}\s]/g, '');
const UNARY = {
  '\\sin': Math.sin,
  '\\cos': Math.cos,
  '\\tan': Math.tan,
  '\\arcsin': Math.asin,
  '\\arccos': Math.acos,
  '\\arctan': Math.atan,
  '\\ln': Math.log,
};
const REL = { '=': '=', '\\approx': '~', '<': '<', '>': '>', '\\le': '<=', '\\ge': '>=', '\\neq': '!=' };
const vec = Array.isArray,
  zip = (a, b, f) => (vec(a) ? a.map((x, i) => zip(x, vec(b) ? b[i] : NaN, f)) : vec(b) ? NaN : f(a, b));
const times = (a, b) =>
  vec(a) && vec(b) ? a.reduce((s, x, i) => s + x * b[i], 0) : vec(a) ? a.map((x) => x * b) : vec(b) ? b.map((x) => x * a) : a * b;
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const tokens = (s) =>
  s
    .replace(/\\left|\\right|\\displaystyle|\\[,;:!]/g, ' ')
    .replace(/\\[dt]frac/g, '\\frac')
    .match(/\\[a-zA-Z]+|\\.|\d+(?:(?:\{,\}|\.)\d+)?|\S/g) || [];
/** LaTeX expression → function of an environment */
function readTex(src, T) {
  const t = vec(src) ? [...src] : tokens(src);
  let p = 0,
    abs = 0,
    int = 0;
  const eat = (x) => {
    if (t[p] !== x) throw new Error(`expected ${x} but got ${t[p]} in ${t.join(' ')}`);
    p++;
  };
  const group = () => {
    // the next {…} or single sign, as tokens
    if (t[p] === '{') {
      let d = 0;
      const a = p + 1;
      do {
        if (t[p] === '{') d++;
        if (t[p] === '}') d--;
        p++;
      } while (d && p < t.length);
      return t.slice(a, p - 1);
    }
    if (/^\d\d/.test(t[p])) {
      const s = t[p];
      t.splice(p, 1, s[0], s.slice(1));
    }
    return [t[p++]];
  };
  const sub = (g) => readTex(g, T);
  const starts = () => {
    const x = t[p];
    return (
      x !== undefined &&
      !(x === '|' && abs) &&
      !(x === 'd' && int) &&
      !['+', '-', ')', ']', '}', '\\pm', '\\mp', '\\cdot', '\\times', '/', ':', '\\end', '\\\\', '&', '\\to'].includes(x)
    );
  };
  const sum = () => {
    let sign = 1,
      pm = 0;
    if (t[p] === '-') {
      sign = -1;
      p++;
    } else if (t[p] === '+') p++;
    else if (t[p] === '\\pm') {
      pm = 1;
      p++;
    }
    let a = prod();
    {
      const b = a,
        s = sign,
        q = pm;
      a = (e) => times(b(e), q ? e.pm : s);
    }
    while (['+', '-', '\\pm', '\\mp'].includes(t[p])) {
      const op = t[p++],
        l = a,
        q = prod();
      a = (e) => zip(l(e), times(q(e), op === '+' ? 1 : op === '-' ? -1 : op === '\\pm' ? e.pm : -e.pm), (x, y) => x + y);
    }
    return a;
  };
  const prod = () => {
    let a = factor();
    for (;;) {
      const l = a;
      if (t[p] === '\\cdot') {
        p++;
        const q = factor();
        a = (e) => times(l(e), q(e));
      } else if (t[p] === '\\times') {
        p++;
        const q = factor();
        a = (e) => cross(l(e), q(e));
      } else if (t[p] === '/' || t[p] === ':') {
        p++;
        const q = factor();
        a = (e) => times(l(e), 1 / q(e));
      } else if (starts()) {
        const q = factor();
        a = (e) => times(l(e), q(e));
      } else return a;
    }
  };
  const factor = () => {
    if (t[p] === '-') {
      p++;
      const q = factor();
      return (e) => times(q(e), -1);
    }
    let a = base();
    for (;;) {
      const l = a;
      if (t[p] === '^') {
        p++;
        const g = group();
        if (g.join('') === '\\circ') a = (e) => (l(e) * Math.PI) / 180;
        else {
          const q = sub(g);
          a = (e) => {
            const b = l(e),
              n = q(e);
            return vec(b) ? (n === 2 ? times(b, b) : NaN) : b < 0 && Math.abs(n - 1 / 3) < 1e-12 ? -((-b) ** n) : b ** n;
          };
        }
      } else if (t[p] === '\\%') {
        p++;
        a = (e) => l(e) / 100;
      } else if (t[p] === '!') {
        p++;
        a = (e) => {
          let r = 1;
          for (let i = 2; i <= l(e); i++) r *= i;
          return r;
        };
      } else return a;
    }
  };
  const base = () => {
    const x = t[p++];
    if (/^\d/.test(x)) {
      const v = +x.replace('{,}', '.');
      return () => v;
    }
    if (x === '(' || x === '{') {
      const [aa, ii] = [abs, int];
      abs = int = 0;
      const a = sum();
      [abs, int] = [aa, ii];
      eat(x === '(' ? ')' : '}');
      return a;
    }
    if (x === '[') {
      const a = sum();
      eat(']');
      let lo, hi;
      if (t[p] === '_') {
        p++;
        lo = sub(group());
        eat('^');
        hi = sub(group());
        return (e) => a({ ...e, x: hi(e) }) - a({ ...e, x: lo(e) });
      }
      return a;
    }
    if (x === '|') {
      abs++;
      const a = sum();
      abs--;
      eat('|');
      return (e) => {
        const v = a(e);
        return vec(v) ? Math.hypot(...v) : Math.abs(v);
      };
    }
    if (x === '\\frac') {
      const a = sub(group()),
        b = sub(group());
      return (e) => times(a(e), 1 / b(e));
    }
    if (x === '\\sqrt') {
      let n = () => 2;
      if (t[p] === '[') {
        const a = p + 1;
        while (t[p] !== ']') p++;
        n = sub(t.slice(a, p));
        p++;
      }
      const a = sub(group());
      return (e) => (n(e) === 3 ? Math.cbrt(a(e)) : a(e) ** (1 / n(e)));
    }
    if (x === '\\pi') return () => Math.PI;
    if (x === '\\infty') return () => Infinity;
    if (x === '\\Omega') return () => 1;
    if (x === '\\text' || x === '\\mathrm') {
      group();
      return () => 1;
    } // a unit
    if (x === '\\begin') {
      group();
      const rows = [sum()];
      while (t[p] === '\\\\') {
        p++;
        rows.push(sum());
      }
      eat('\\end');
      group();
      return (e) => rows.map((f) => f(e));
    }
    if (UNARY[x] || x === '\\log') {
      let n = null,
        b = null;
      if (t[p] === '_') {
        p++;
        b = sub(group());
      }
      if (t[p] === '^') {
        p++;
        n = sub(group());
      }
      let a;
      if (t[p] === '(') a = base();
      else {
        a = factor();
        while (starts() && !UNARY[t[p]]) {
          const l = a,
            q = factor();
          a = (e) => l(e) * q(e);
        }
      }
      return (e) => {
        const v = b ? Math.log(a(e)) / Math.log(b(e)) : UNARY[x](a(e));
        return n ? v ** n(e) : v;
      };
    }
    if (x === '\\int') {
      eat('_');
      const lo = sub(group());
      eat('^');
      const hi = sub(group());
      int++;
      const f = sum();
      int--;
      eat('d');
      const v = norm(t[p++]);
      return (e) => {
        const a = lo(e),
          b = hi(e),
          n = 400;
        let s = 0;
        for (let i = 0; i <= n; i++) s += f({ ...e, [v]: a + ((b - a) * i) / n }) * (i % n ? (i % 2 ? 4 : 2) : 1);
        return (s * (b - a)) / n / 3;
      };
    }
    if (x === '\\lim') {
      eat('_');
      const g = group(),
        k = g.indexOf('\\to'),
        v = norm(g.slice(0, k).join('')),
        q = sub(g.slice(k + 1)),
        f = prod();
      return (e) => {
        const c = q(e);
        return Number.isFinite(c) ? (f({ ...e, [v]: c + 1e-4 }) + f({ ...e, [v]: c - 1e-4 })) / 2 : f({ ...e, [v]: Math.sign(c) * 1e7 });
      };
    }
    if (x === '\\sum') {
      while (t[p] === '_' || t[p] === '^') {
        p++;
        group();
      }
      const f = prod();
      return (e) => {
        let s = 0;
        for (let i = 0; i < T.list.x.length; i++)
          s += f({ ...e, ...Object.fromEntries(Object.entries(T.list).map(([k, l]) => [`${k}_i`, l[i]])) });
        return s;
      };
    }
    let name = /^\\(vec|bar|hat|tilde|d?dot|overline|overrightarrow)$/.test(x) ? x + group().join('') : x === '\\Delta' ? x + t[p++] : x;
    if (!/^([a-zA-Z]|\\[a-zA-Z]+)/.test(name)) throw new Error(`cannot read ${x} in ${t.join(' ')}`);
    if (t[p] === '_') {
      p++;
      name += `_${group().join('')}`;
    }
    name = norm(name);
    let primes = '';
    while (t[p] === "'") {
      primes += "'";
      p++;
    }
    if (T.fn[name]) {
      const [v, body] = T.fn[name],
        f = (e, u) => body({ ...e, [v]: u });
      let a = (e) => T.get(e, v);
      if (t[p] === '(') a = base();
      const D = (g, u) => (g(u - 2e-3) - 8 * g(u - 1e-3) + 8 * g(u + 1e-3) - g(u + 2e-3)) / 12e-3;
      return (e) => {
        const g = (u) => f(e, u),
          u = a(e);
        return primes === "''"
          ? (-g(u - 2e-3) + 16 * g(u - 1e-3) - 30 * g(u) + 16 * g(u + 1e-3) - g(u + 2e-3)) / 12e-6
          : primes
            ? D(g, u)
            : g(u);
      };
    }
    name += primes;
    if (t[p] === '(') {
      let d = 0,
        q = p;
      do {
        if (t[q] === '(') d++;
        if (t[q] === ')') d--;
        q++;
      } while (d && q < t.length);
      const full = norm(name + t.slice(p, q).join(''));
      if (T.has(full)) {
        p = q;
        name = full;
      }
    }
    return (e) => T.get(e, name);
  };
  const a = sum();
  if (p < t.length) throw new Error(`left over ${t.slice(p).join(' ')} in ${t.join(' ')}`);
  return a;
}
/** How well does a task hold? Gives { bad: [errors], holds(line, false?) } */
export function truth(task) {
  const env = Object.fromEntries(Object.entries(task.env || {}).map(([k, v]) => [norm(k), v]));
  const T = { fn: {}, list: task.list, has: (n) => n in env };
  let round = 0;
  const auto = (n) => {
    let s = 7;
    for (const c of n) s = (s * 31 + c.charCodeAt(0)) % 9973;
    return 0.55 + ((s * (round * 13 + 17)) % 197) / 97;
  };
  T.get = (e, n) => {
    if (n in e) return e[n];
    if (n in env) {
      const v = env[n];
      return typeof v === 'string' ? (T[`$${n}`] ||= readTex(v, T))(e) : v;
    }
    return n === 'e' ? Math.E : auto(n);
  };
  for (const [k, v] of Object.entries(task.fn || {})) {
    const [x, body] = vec(v) ? v : ['x', v];
    T.fn[norm(k)] = [norm(x), readTex(body, T)];
  }
  const cut = (t, seps) => {
    const out = [[]];
    let d = 0;
    for (const x of t) {
      if ('{(['.includes(x) || x === '\\begin') d++;
      if ('})]'.includes(x) || x === '\\end') d--;
      if (!d && seps.includes(x)) out.push([]);
      else out.at(-1).push(x);
    }
    return out.filter((x) => x.length);
  };
  const relation = (t) => {
    // one statement "a = b = c", as [first expression or null, test]
    const parts = [[]],
      ops = [];
    let d = 0;
    for (const x of t) {
      if ('{(['.includes(x) || x === '\\begin') d++;
      if ('})]'.includes(x) || x === '\\end') d--;
      if (!d && REL[x]) {
        ops.push(REL[x]);
        parts.push([]);
      } else parts.at(-1).push(x);
    }
    const f = parts.map((x) => (x.length ? readTex(x, T) : null));
    if (f.slice(1).includes(null)) throw new Error(`no statement: ${t.join(' ')}`);
    const near = (a, b, tol) =>
      vec(a) || vec(b)
        ? vec(a) && vec(b) && a.length === b.length && a.every((x, i) => near(x, b[i], tol))
        : a === b || Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b)) + (tol < 1e-4 ? 1e-6 : 1e-9);
    const test = (e, ref) => {
      const v = f.map((g) => (g ? g(e) : ref));
      return ops.every((o, i) => {
        const a = v[i],
          b = v[i + 1];
        return o === '='
          ? near(a, b, 1e-5)
          : o === '~'
            ? near(a, b, 8e-3)
            : o === '!='
              ? !near(a, b, 1e-5)
              : o === '<'
                ? a < b
                : o === '>'
                  ? a > b
                  : o === '<='
                    ? a <= b + 1e-9
                    : a >= b - 1e-9;
      });
    };
    return [f[0], test];
  };
  const memo = {};
  const line = (s) =>
    (memo[s] ||= cut(tokens(s.replace(/\\text\{ ?(oder) ?\}/g, ' \\lor ').replace(/\\text\{ ?(und|also|mit) ?\}/g, ',')), [
      ',',
      ';',
      '\\Rightarrow',
      '\\quad',
      '\\qquad',
      '\\iff',
    ])
      .filter((c) => !(c[0] === '\\text'))
      .map((c) => cut(c, ['\\lor']).map(relation)));
  // The points to test: all solutions of the first given equation, or three sets of numbers.
  const envs = [];
  const start = vec(task.start) ? task.start : [task.start];
  const src = (l) => (typeof l === 'string' ? l : (l.c ?? l.tex));
  if (task.root) {
    const [L, Rr] = (() => {
      const t = tokens(start[0]),
        k = t.indexOf('=');
      return [readTex(t.slice(0, k), T), readTex(t.slice(k + 1), T)];
    })();
    const f = (x) => {
      const e = { [task.root]: x };
      return L(e) - Rr(e);
    };
    for (let x = -80.0037; x < 80; x += 0.0191) {
      let a = x,
        b = x + 0.0191;
      if (!(f(a) * f(b) < 0)) continue;
      for (let i = 0; i < 60; i++) {
        const m = (a + b) / 2;
        if (f(a) * f(m) <= 0) b = m;
        else a = m;
      }
      if (Math.abs(f(a)) < 1e-5) envs.push({ [task.root]: a });
    }
  } else envs.push({}, {}, {});
  const check = (l, ref) => {
    // does this line hold everywhere? ref(e) = value a leading "=" is compared with
    const s = src(l);
    if (!s) return true;
    return envs.every((e, i) => {
      round = i;
      return line(s).every((or) =>
        or.some(([, test]) =>
          [1, -1].some((pm) => {
            const x = { ...e, pm };
            return test(x, ref ? ref(x) : NaN);
          }),
        ),
      );
    });
  };
  let ref = null;
  const used = new Set();
  const own = (l) => {
    const s = src(l);
    if (!s || s[0] === '~' || l.tex?.[0] === '~') return;
    if (!s.trim().startsWith('=')) {
      ref = line(s)[0]?.[0]?.[0] || ref;
    } else used.add(ref);
  };
  return {
    points: envs.length,
    ok(l) {
      if (!src(l) || src(l)[0] === '~') return true;
      own(l);
      return check(l, ref);
    },
    /** false line: must fail against every value a "=" line of this task continues from */
    wrong(l) {
      return src(l)[0] === '=' ? used.size > 0 && [...used].every((f) => !check(l, f)) : !check(l, null);
    },
    text: src,
  };
}

/* ---------------- building tasks ---------------- */
export const r = String.raw,
  bank = {};
const FILE = { m: 'mathematik-', p: 'physik-', s: 'sf-physik-am-' };
const clean = (s) => localDecimals(String(s), !String(s).includes('$') && !String(s).startsWith('~'));
/** German text: decimal comma and a real minus sign outside of $…$ */
const words = (s) =>
  localDecimals(String(s))
    .split('$')
    .map((x, i) => (i % 2 ? x : x.replace(/(^|[\s(])-(?=\d)/g, '$1−')))
    .join('$');
/** Adds a generator to blocks: put('m02-1 s48-1', () => T(…)). A generator may return null: these numbers were ugly, take new ones. */
function put(keys, f) {
  const g = () => {
    for (let k = 0; k < 400; k++) {
      const t = f();
      if (!t) continue;
      const all = [...t.start, ...t.lines.map((l) => l.tex)];
      if (new Set(all).size === all.length) return t;
    }
    throw new Error(`no task for ${keys}`);
  };
  Object.defineProperty(g, 'name', { value: keys });
  for (const k of keys.split(' ')) (bank[FILE[k[0]] + k.slice(1)] ||= []).push(g);
}
/** lines: [why, tex, { ask, need, c }], extras: [tex, why it is wrong, c?] */
function T(goal, start, lines, extras, end, o = {}) {
  const L = lines.map(([why, x, q = {}]) => ({
    why: words(why),
    tex: clean(x),
    ...(q.need ? { need: q.need } : {}),
    ...('c' in q ? { c: q.c } : {}),
  }));
  const t = {
    goal: words(goal),
    start: (vec(start) ? start : [start]).filter(Boolean).map(clean),
    lines: L,
    extra: [],
    end: words(end),
    ...o,
  };
  const asks = lines
    .map(([, , q], i) => (q?.ask ? { i, no: q.ask.map((x) => words(x)) } : null))
    .filter((x) => x && !x.no.includes(L[x.i].why));
  if (asks.length && Math.random() < 0.6) t.ask = R.pick(asks);
  const probe = truth(t),
    seen = new Set([...t.start, ...L.map((l) => l.tex)]);
  (t.startC || t.start).forEach((s) => probe.ok(s));
  L.forEach((l) => probe.ok(l));
  const all = extras
    .map(([x, no, c]) => ({ tex: clean(x), no: words(no), ...(c !== undefined ? { c } : {}) }))
    .filter((x) => !seen.has(x.tex) && seen.add(x.tex) && (x.c === 0 || probe.wrong(x)));
  t.extra = shuffle(all).slice(0, R.pick([1, 2, 2]));
  return t;
}
const b = (n) => (n < 0 ? `(${n})` : `${n}`);
const fr = (n, d) => {
  const g = gcd(n, d) || 1,
    s = n * d < 0 ? '-' : '',
    a = Math.abs(n / g),
    c = Math.abs(d / g);
  return c === 1 ? `${s}${a}` : r`${s}\frac{${a}}{${c}}`;
};
/** sum of terms [numerator, denominator, power] */
const sumOf = (terms, v = 'x') =>
  terms
    .filter((k) => k[0])
    .map(([n, d, e], i) => {
      let c = fr(n, d);
      if (e && /^-?1$/.test(c)) c = c.slice(0, -1);
      return (n * d > 0 && i ? '+' : '') + c + (e > 1 ? `${v}^${e}` : e ? v : '');
    })
    .join('') || '0';
const V = (...a) => r`\begin{pmatrix}${a.join('\\\\')}\end{pmatrix}`;
const oder = r`\text{ oder }`;
const rd = (x, d = 2) => +x.toFixed(d);
const lin = (a, v = 'x') => (Math.abs(a) === 1 ? (a < 0 ? `-${v}` : v) : `${a}${v}`),
  pl = (a, v) => (a > 0 ? '+' : '') + lin(a, v);

/* ================= algebra ================= */
put('m01-1', () => {
  const x = R.int(-7, 7, 0),
    a = R.int(3, 6),
    q = R.int(-6, 6, 0),
    c = R.int(1, a - 2),
    k = a - c,
    d = a * q + k * x;
  return (
    d &&
    T(
      'Löse die Gleichung.',
      `${a}(x${plus(q)})=${poly([c, d])}`,
      [
        ['Klammer ausmultiplizieren', `${poly([a, a * q])}=${poly([c, d])}`],
        [`$${lin(c)}$ auf beiden Seiten wegnehmen`, `${poly([k, a * q])}=${d}`],
        [
          'Die Zahl ohne $x$ auf die rechte Seite bringen',
          `${k}x=${d - a * q}`,
          { ask: ['Durch die Zahl vor $x$ teilen', 'Klammer ausmultiplizieren'] },
        ],
        [`Durch ${k} teilen`, `x=${x}`],
      ],
      [
        [`${poly([a, q])}=${poly([c, d])}`, `Der Faktor ${a} multipliziert jeden Summanden in der Klammer, auch ${q}.`],
        [`${k}x=${d + a * q}`, `Auf beiden Seiten musst du dasselbe tun: Was du links wegnimmst, nimmst du auch rechts weg.`],
        [`x=${d - a * q - k}`, `$${k}x$ heisst ${k} mal $x$. Du musst teilen, nicht subtrahieren.`],
      ],
      'Jede Zeile ist eine Äquivalenzumformung: Auf beiden Seiten passiert dasselbe.',
      { root: 'x' },
    )
  );
});
put('m01-2 s48-1', () => {
  const x = R.int(-5, 6, 0),
    y = R.int(-5, 6, 0),
    a = R.int(2, 7),
    q = R.int(2, 5) * R.pick([1, -1]),
    c = R.int(-4, 5, 0, 1, -1),
    p1 = a * x + q * y,
    p2 = c * x + y,
    k = a - q * c;
  return (
    p1 &&
    p2 &&
    Math.abs(k) > 1 &&
    T(
      'Löse mit dem Additionsverfahren. Oben steht Gleichung I, darunter Gleichung II.',
      [`${lin(a)}${pl(q, 'y')}=${p1}`, `${lin(c)}+y=${p2}`],
      [
        [`Gleichung II mit ${-q} multiplizieren`, `${lin(-q * c)}${pl(-q, 'y')}=${-q * p2}`],
        [
          'Zu Gleichung I addieren: $y$ fällt weg',
          `${k}x=${p1 - q * p2}`,
          { ask: ['$y$ in Gleichung I einsetzen', 'Gleichung I nach $x$ auflösen'] },
        ],
        [`Durch ${k} teilen`, `x=${x}`],
        ['$x$ in Gleichung II einsetzen', `${c}\\cdot ${b(x)}+y=${p2}`],
        ['Nach $y$ auflösen', `y=${y}`],
      ],
      [
        [`${lin(-q * c)}${pl(-q, 'y')}=${p2}`, 'Beim Multiplizieren kommt die rechte Seite auch dran.'],
        [
          `${lin(a + q * c)}=${p1 - q * p2}`,
          'Addiert wird mit dem neuen Vorzeichen: Die $x$-Terme der beiden Zeilen werden zusammengezählt.',
        ],
        [`y=${p2 + c * x}`, `Beim Hinüberbringen wechselt $${c}\\cdot ${b(x)}$ das Vorzeichen.`],
      ],
      `Probe in Gleichung I: $${a}\\cdot ${b(x)}${plus(q)}\\cdot ${b(y)}=${p1}$ stimmt.`,
      { env: { x, y } },
    )
  );
});
put('m01-3 s48-1', () => {
  const [x, y, z] = [R.int(-3, 4), R.int(-3, 4, 0), R.int(-3, 4, 0)],
    b1 = R.int(1, 2),
    c1 = R.int(-2, 3, 0),
    a2 = R.int(2, 3),
    a3 = R.int(2, 4),
    s = R.pick([1, -1]),
    k = R.int(2, 3),
    C2 = R.int(-3, 3, 0),
    C = R.int(2, 5);
  const c2 = C2 + a2 * c1,
    c3 = k * C2 + C + a3 * c1,
    b2 = s + a2 * b1,
    b3 = k * s + a3 * b1; // chosen backwards so that the staircase has nice numbers
  if (!b2 || !b3 || !c2 || !c3 || !(k * C2 + C)) return null;
  const E = (l) => l.map((n, i) => (n ? (i && l.slice(0, i).some(Boolean) ? pl(n, 'xyz'[i]) : lin(n, 'xyz'[i])) : '')).join(''),
    p = (l) => l[0] * x + l[1] * y + l[2] * z;
  const I = [1, b1, c1],
    II = [a2, b2, c2],
    III = [a3, b3, c3],
    IIs = [0, s, C2],
    IIIs = [0, k * s, k * C2 + C];
  return T(
    'Löse mit dem Gauss-Verfahren. Die Gleichungen heissen von oben I, II und III.',
    [I, II, III].map((l) => `${E(l)}=${p(l)}`),
    [
      [`II − ${a2} · I ergibt II′`, `${E(IIs)}=${p(IIs)}`],
      [`III − ${a3} · I ergibt III′`, `${E(IIIs)}=${p(IIIs)}`, { need: [] }],
      [`III′ − ${k} · II′: $y$ fällt weg`, `${C}z=${C * z}`],
      [`Durch ${C} teilen`, `z=${z}`],
      ['$z$ in II′ einsetzen', `y=${y}`],
      ['$y$ und $z$ in I einsetzen', `x=${x}`],
    ],
    [
      [`${E(IIs)}=${p(II) + a2 * p(I)}`, `Auch rechts wird ${a2} · I abgezogen, nicht addiert.`],
      [`${E([0, k * s, c3])}=${p(IIIs)}`, `Bei III − ${a3} · I ändert sich auch der $z$-Term.`],
      [`y=${y + 2 * C2 * z}`, 'Beim Auflösen nach $y$ wechselt der $z$-Teil das Vorzeichen.'],
    ],
    'Zuerst die Treppe nach unten, dann von unten nach oben einsetzen.',
    { env: { x, y, z } },
  );
});
put('m02-1', () =>
  T(
    'Leite die Lösungsformel her ($a \\neq 0$).',
    'ax^2+bx+c=0',
    [
      ['$c$ auf die rechte Seite bringen', 'ax^2+bx=-c'],
      ['Beide Seiten mit $4a$ multiplizieren', '4a^2x^2+4abx=-4ac', { ask: ['Durch $a$ teilen', 'Beide Seiten quadrieren'] }],
      ['Auf beiden Seiten $b^2$ addieren (quadratische Ergänzung)', '4a^2x^2+4abx+b^2=b^2-4ac'],
      ['Links als Quadrat einer Klammer schreiben', '(2ax+b)^2=b^2-4ac', { ask: ['Die Wurzel ziehen', 'Die Klammer ausmultiplizieren'] }],
      ['Die Wurzel ziehen, mit beiden Vorzeichen', r`2ax+b=\pm\sqrt{b^2-4ac}`],
      ['$b$ abziehen und durch $2a$ teilen', r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`],
    ],
    [
      ['(2ax+b)^2=b^2+4ac', 'Rechts stand schon $-4ac$. Dieses Minus bleibt.'],
      ['4a^2x^2+4abx+b^2=-4ac', '$b^2$ muss auf beiden Seiten dazukommen.'],
      [r`x=-b\pm\frac{\sqrt{b^2-4ac}}{2a}`, 'Der ganze Zähler wird durch $2a$ geteilt, auch $-b$.'],
      ['(2ax+b)^2=-4ac', 'Rechts fehlt $b^2$ aus der Ergänzung.'],
    ],
    'Unter der Wurzel steht die Diskriminante $D = b^2 - 4ac$. Sie sagt, wie viele Lösungen es gibt.',
    { root: 'x', env: { a: 2, b: -3, c: -7 } },
  ),
);
put('m02-1', () => {
  const p = R.int(-6, 6, 0),
    s = R.int(1, 7),
    c = p * p - s * s;
  return (
    c &&
    T(
      'Löse mit quadratischer Ergänzung.',
      `${poly([1, 2 * p, c])}=0`,
      [
        ['Die Zahl auf die rechte Seite bringen', `${poly([1, 2 * p, 0])}=${-c}`],
        [
          `Auf beiden Seiten ${p * p} addieren`,
          `${poly([1, 2 * p, p * p])}=${s * s}`,
          { ask: [`Auf beiden Seiten ${Math.abs(2 * p)} addieren`, 'Die Wurzel ziehen'] },
        ],
        ['Links als Quadrat einer Klammer schreiben', `(x${plus(p)})^2=${s * s}`],
        ['Die Wurzel ziehen, mit beiden Vorzeichen', `x${plus(p)}=\\pm ${s}`],
        ['Nach $x$ auflösen', `x=${s - p}${oder}x=${-s - p}`],
      ],
      [
        [`(x${plus(2 * p)})^2=${s * s}`, `In die Klammer kommt die Hälfte von ${2 * p}, also ${p}.`],
        [`${poly([1, 2 * p, p * p])}=${-c}`, 'Die Ergänzung muss auf beiden Seiten dazu, sonst stimmt die Gleichung nicht mehr.'],
        [`x${plus(p)}=${s}`, `Auch $-${s}$ gibt im Quadrat ${s * s}. So ginge eine Lösung verloren.`],
      ],
      `Ergänzt wird immer das Quadrat der halben Zahl vor $x$: $${b(p)}^2 = ${p * p}$.`,
      { root: 'x' },
    )
  );
});
put('m02-2', () => {
  const a = R.int(1, 3),
    x1 = R.int(-6, 7),
    n = R.int(-9, 9, 0),
    B = -(a * x1 + n),
    c = n * x1,
    D = B * B - 4 * a * c,
    s = Math.sqrt(D); // roots x1 and n/a
  if (!B || !c || !s || a * x1 === n) return null;
  const [lo, hi] = [-B - s, -B + s];
  return T(
    'Löse mit der Lösungsformel.',
    `${poly([a, B, c])}=0`,
    [
      ['Die drei Zahlen ablesen', `a=${a},\\quad b=${B},\\quad c=${c}`],
      ['In die Diskriminante $D = b^2-4ac$ einsetzen', `D=${b(B)}^2-4\\cdot ${a}\\cdot ${b(c)}`],
      ['$D$ ausrechnen', `D=${D}`],
      [
        '$a$, $b$ und $D$ in die Lösungsformel einsetzen',
        r`x=\frac{${-B}\pm\sqrt{${D}}}{2\cdot ${a}}`,
        { ask: ['Die Diskriminante ausrechnen', 'Durch Faktorisieren lösen'] },
      ],
      ['Die Wurzel ausrechnen', r`x=\frac{${-B}\pm ${s}}{${2 * a}}`],
      ['Einmal plus, einmal minus rechnen', `x=${fr(hi, 2 * a)}${oder}x=${fr(lo, 2 * a)}`],
    ],
    [
      [r`x=\frac{${B}\pm\sqrt{${D}}}{2\cdot ${a}}`, `In der Formel steht $-b$, also ${-B}.`],
      [`D=${B * B + 4 * a * c}`, `$-4\\cdot ${a}\\cdot ${b(c)}=${-4 * a * c}$. Achte auf die Vorzeichen.`],
      [r`x=${-B}\pm\frac{${s}}{${2 * a}}`, 'Der ganze Zähler wird geteilt, auch $-b$.'],
    ],
    `$D = ${D}$ ist positiv, also gibt es zwei Lösungen.`,
    { root: 'x', env: { a, b: B, c, D: 'b^2-4ac' } },
  );
});
put('m04-1', () => {
  const a = R.int(2, 5),
    c = R.int(2, 7),
    s = R.pick([1, -1]);
  return (
    gcd(a, c) === 1 &&
    T(
      'Multipliziere aus.',
      `(${a}x${plus(s * c)})^2`,
      [
        ['Das Quadrat als Produkt schreiben', `=(${a}x${plus(s * c)})(${a}x${plus(s * c)})`],
        ['Jeden Summanden mit jedem multiplizieren', `=${a * a}x^2${plus(s * a * c)}x${plus(s * a * c)}x+${c * c}`],
        [
          'Die beiden mittleren Glieder zusammenfassen',
          `=${a * a}x^2${plus(2 * s * a * c)}x+${c * c}`,
          { ask: ['Das Quadrat auf beide Summanden verteilen', 'Einen gemeinsamen Faktor ausklammern'] },
        ],
      ],
      [
        [`=${a * a}x^2+${c * c}`, `Das gemischte Glied $2\\cdot ${a}x\\cdot ${b(s * c)}$ fehlt.`],
        [`=${a * a}x^2${plus(s * a * c)}x+${c * c}`, 'Das gemischte Glied kommt zweimal vor.'],
        [`=${a}x^2${plus(2 * s * a * c)}x+${c * c}`, `Auch die Zahl vor $x$ wird quadriert: $${a}^2=${a * a}$.`],
      ],
      s > 0 ? 'Das ist die 1. binomische Formel: $(a+b)^2 = a^2+2ab+b^2$.' : 'Das ist die 2. binomische Formel: $(a-b)^2 = a^2-2ab+b^2$.',
    )
  );
});
put('m04-1', () => {
  const k = R.int(2, 6),
    p = R.int(2, 7) * R.pick([1, -1]);
  return T(
    'Zerlege so weit wie möglich in Faktoren.',
    poly([k, 2 * k * p, k * p * p]),
    [
      [`Den gemeinsamen Faktor ${k} ausklammern`, `=${k}(${poly([1, 2 * p, p * p])})`],
      ['Die binomische Formel erkennen', `=${k}(x^2${p > 0 ? '+' : '-'}2\\cdot ${Math.abs(p)}\\cdot x+${Math.abs(p)}^2)`],
      ['Als Quadrat einer Klammer schreiben', `=${k}(x${plus(p)})^2`],
    ],
    [
      [`=${k}(x^2+${p * p})`, 'So geht das mittlere Glied verloren.'],
      [`=${k}(x${plus(-p)})^2`, 'Das Vorzeichen in der Klammer ist das Vorzeichen des mittleren Gliedes.'],
      [`=${k}(${poly([1, 2 * k * p, k * p * p])})`, 'Beim Ausklammern wird jeder Summand geteilt.'],
    ],
    'Zuerst ausklammern, dann nach einer binomischen Formel suchen.',
  );
});
put('m04-1', () => {
  const k = R.int(2, 6),
    a = R.int(1, 4),
    c = R.int(2, 7);
  return (
    gcd(a, c) === 1 &&
    T(
      'Zerlege so weit wie möglich in Faktoren.',
      poly([k * a * a, 0, -k * c * c]),
      [
        [`Den gemeinsamen Faktor ${k} ausklammern`, `=${k}(${poly([a * a, 0, -c * c])})`],
        ['Beide Glieder als Quadrate schreiben', a > 1 ? `=${k}((${a}x)^2-${c}^2)` : `=${k}(x^2-${c}^2)`],
        ['3. binomische Formel anwenden', `=${k}(${poly([a, c])})(${poly([a, -c])})`],
      ],
      [
        [`=${k}(${poly([a, -c])})^2`, '$(a-b)^2$ hätte ein mittleres Glied. Hier gibt es nur zwei Glieder.'],
        [`=${k}(${poly([a * a, 0, -k * c * c])})`, 'Beim Ausklammern wird jeder Summand geteilt.'],
        [`=${k}(${poly([a, c])})^2`, 'Eine der Klammern hat ein Minus, die andere ein Plus.'],
      ],
      'Zwei Quadrate mit einem Minus dazwischen: $a^2-b^2=(a+b)(a-b)$.',
    )
  );
});
put('m04-2', () => {
  const a = R.int(2, 4),
    u = R.int(-6, 7, 0),
    v = R.int(-6, 7, 0, u, -u),
    S = u + v,
    P = u * v,
    lo = Math.min(u, v),
    hi = Math.max(u, v);
  return T(
    'Zerlege in Linearfaktoren. $x_1$ ist die kleinere Nullstelle.',
    poly([a, -a * S, a * P]),
    [
      [`Den Faktor ${a} ausklammern`, `=${a}(${poly([1, -S, P])})`],
      ['Satz von Vieta für die Klammer', `x_1\\cdot x_2=${P},\\quad x_1+x_2=${S}`],
      ['Passende Teiler suchen', `x_1=${lo},\\quad x_2=${hi}`],
      ['Linearfaktoren mit dem Faktor vorne aufschreiben', `${poly([a, -a * S, a * P])}=${a}(x${plus(-lo)})(x${plus(-hi)})`],
    ],
    [
      [
        `${poly([a, -a * S, a * P])}=${a}(x${plus(lo)})(x${plus(hi)})`,
        'Die Nullstelle $x_1$ gehört zum Faktor $(x-x_1)$: Das Vorzeichen dreht sich.',
      ],
      [`${poly([a, -a * S, a * P])}=(x${plus(-lo)})(x${plus(-hi)})`, `Der Faktor ${a} vorne fehlt.`],
      [`x_1\\cdot x_2=${P},\\quad x_1+x_2=${-S}`, 'Nach Vieta ist die Summe $-p$, also das Gegenteil der Zahl vor $x$.'],
    ],
    'Setze zur Probe eine Nullstelle ein: Ein Faktor wird null.',
    { env: { x_1: lo, x_2: hi } },
  );
});
put('m05-1', () => {
  const p = R.int(1, 3),
    q = R.int(p + 1, 5),
    A = p * p,
    B = q * q;
  return T(
    'Löse die biquadratische Gleichung.',
    `x^4-${A + B}x^2+${A * B}=0`,
    [
      ['$z = x^2$ setzen', `z^2-${A + B}z+${A * B}=0`],
      ['In zwei Klammern zerlegen', `${A === 1 ? '(z-1)' : `(z-${A})`}(z-${B})=0`],
      ['Lösungen für $z$ ablesen', `z=${A}${oder}z=${B}`],
      [
        'Zurück zu $x$: $z$ wieder durch $x^2$ ersetzen',
        `x^2=${A}${oder}x^2=${B}`,
        { ask: ['Aus $z$ die Wurzel ziehen', 'Die Klammern ausmultiplizieren'] },
      ],
      ['Aus beiden Zahlen die Wurzel ziehen', `x=\\pm ${p}${oder}x=\\pm ${q}`],
    ],
    [
      [`x=${p}${oder}x=${q}`, 'Es fehlen die negativen Lösungen.'],
      [`x=${A}${oder}x=${B}`, `${A} und ${B} sind die Werte von $z$, nicht von $x$.`],
      [`(z+${A})(z+${B})=0`, 'Die Vorzeichen in den Klammern müssen negativ sein, weil die Summe negativ vorkommt.'],
    ],
    'Zwei positive Werte für $z$ geben vier Lösungen für $x$.',
    { root: 'x', env: { z: 'x^2' } },
  );
});
put('m05-2', () => {
  const s = R.int(2, 5),
    c = R.int(1, 4),
    x = s + c,
    a = s * s - x,
    o = 1 + c - s,
    k = c * c - a; // sqrt(x+a) = x-c
  return (
    a &&
    k &&
    T(
      'Löse die Wurzelgleichung.',
      `\\sqrt{x${plus(a)}}+${c}=x`,
      [
        ['Die Wurzel allein stellen', `\\sqrt{x${plus(a)}}=x-${c}`],
        ['Beide Seiten quadrieren', `x${plus(a)}=(x-${c})^2`],
        ['Die Klammer mit der binomischen Formel auflösen', `x${plus(a)}=x^2-${lin(2 * c)}+${c * c}`],
        [
          'Alles auf eine Seite bringen',
          `${poly([1, -(2 * c + 1), k])}=0`,
          { ask: ['Beide Seiten quadrieren', 'Die Wurzel allein stellen'] },
        ],
        ['Die quadratische Gleichung lösen', `x=${x}${oder}x=${o}`],
        ['Probe: Nur eine der Zahlen erfüllt die erste Gleichung', `x=${x}`],
      ],
      [
        [`x${plus(a)}=x^2+${c * c}`, 'Beim Quadrieren von $x-' + c + '$ fehlt das gemischte Glied.'],
        [`x${plus(a)}=x^2-${c * c}`, `$(x-${c})^2$ ist nicht $x^2-${c * c}$. Brauche die binomische Formel.`],
        [`x=${o}`, `${o} ist eine Scheinlösung: In der ersten Gleichung stimmen die Seiten nicht überein.`],
      ],
      'Quadrieren kann falsche Lösungen erzeugen. Darum gehört die Probe immer dazu.',
      { root: 'x' },
    )
  );
});
put('m05-3', () => {
  const p = R.int(-6, 7, 0),
    q = R.int(-6, 7, 0, p, -p),
    S = p + q,
    P = p * q;
  return T(
    'Löse die Bruchgleichung.',
    r`x${P > 0 ? '+' : '-'}\frac{${Math.abs(P)}}{x}=${S}`,
    [
      ['Definitionsmenge: Der Nenner darf nicht null sein', 'x\\neq 0'],
      ['Mit dem Nenner $x$ multiplizieren', `x^2${plus(P)}=${lin(S)}`],
      ['Alles auf eine Seite bringen', `${poly([1, -S, P])}=0`],
      ['In zwei Klammern zerlegen', `(x${plus(-p)})(x${plus(-q)})=0`, { ask: ['Mit $x$ multiplizieren', 'Quadratisch ergänzen'] }],
      ['Beide Lösungen ablesen', `x=${p}${oder}x=${q}`],
    ],
    [
      [`x${plus(P)}=${lin(S)}`, 'Auch $x$ wird mit $x$ multipliziert: Das gibt $x^2$.'],
      [`x^2${plus(P)}=${S}`, 'Auch die rechte Seite wird mit $x$ multipliziert.'],
      [`(x${plus(p)})(x${plus(q)})=0`, 'Multipliziere aus: Das mittlere Glied hätte das falsche Vorzeichen.'],
    ],
    'Beide Lösungen sind nicht null, also gehören sie zur Definitionsmenge.',
    { root: 'x' },
  );
});
put('m06-1', () => {
  const x1 = R.int(-3, 4, 0),
    B = R.int(-6, 6, 0),
    C = R.int(-8, 8, 0),
    p = [1, B - x1, C - x1 * B, -x1 * C];
  if (p.slice(1).some((n) => !n) || Math.abs(B) === 1) return null;
  return T(
    `Spalte von $P(x)$ einen Linearfaktor ab. Rechne mit der Polynomdivision durch $x${plus(-x1)}$.`,
    `P(x)=${poly(p)}`,
    [
      ['Eine Nullstelle raten und prüfen', `P(${x1})=0`],
      ['$x^3 : x = x^2$ rechnen und zurückmultiplizieren', `x^2(x${plus(-x1)})=${poly([1, -x1, 0, 0])}`],
      ['Abziehen', `P(x)-(${poly([1, -x1, 0, 0])})=${poly(p.map((n, i) => (i ? (i === 1 ? B : n) : 0)))}`],
      [`$${B}x^2 : x$ rechnen und zurückmultiplizieren`, `${lin(B)}(x${plus(-x1)})=${poly([B, -x1 * B, 0])}`],
      ['Nochmals abziehen: Der Rest geht auf', `${poly([C, -x1 * C])}=${C}(x${plus(-x1)})`],
      ['Die drei Teilergebnisse zum Quotienten zusammensetzen', `P(x)=(x${plus(-x1)})(${poly([1, B, C])})`],
    ],
    [
      [`P(x)=(x${plus(x1)})(${poly([1, B, C])})`, `Zur Nullstelle ${x1} gehört der Faktor $x${plus(-x1)}$.`],
      [`P(x)-(${poly([1, -x1, 0, 0])})=${poly([p[1] - x1, p[2], p[3]])}`, 'Das Minus vor der Klammer dreht beide Vorzeichen.'],
      [`P(x)=(x${plus(-x1)})(${poly([1, -B, C])})`, 'Das mittlere Glied des Quotienten hat das falsche Vorzeichen.'],
    ],
    'Ist die geratene Zahl eine Nullstelle, geht die Division ohne Rest auf.',
    { fn: { P: poly(p) } },
  );
});
put('m06-1', () => {
  const [u, v, w] = R.shuffle([1, -1, 2, -2, 3, -3, 4, -4, 5]).slice(0, 3),
    S = v + w,
    Q = v * w,
    p = [1, -u - S, Q + u * S, -u * Q];
  if (Math.abs(u) > 2 || !S || !p[1] || !p[2]) return null;
  return T(
    'Löse die Gleichung 3. Grades.',
    `${poly(p)}=0`,
    [
      ['Einen Teiler der letzten Zahl einsetzen', `${b(u)}^3${plus(p[1])}\\cdot ${b(u)}^2${plus(p[2])}\\cdot ${b(u)}${plus(p[3])}=0`],
      [`Polynomdivision durch $x${plus(-u)}$`, `(x${plus(-u)})(${poly([1, -S, Q])})=0`],
      ['Den quadratischen Faktor zerlegen', `(x${plus(-u)})(x${plus(-v)})(x${plus(-w)})=0`],
      ['Ein Produkt ist null, wenn ein Faktor null ist', `x=${u}${oder}x=${v}${oder}x=${w}`],
    ],
    [
      [`(x${plus(u)})(${poly([1, -S, Q])})=0`, `Die Lösung ${u} gibt den Faktor $x${plus(-u)}$.`],
      [`${poly([1, -S, Q])}=0`, `So ginge die Lösung ${u} verloren. Der Faktor $x${plus(-u)}$ gehört dazu.`],
      [`x=${v}${oder}x=${w}`, 'Die geratene Lösung zählt auch.'],
    ],
    'Eine Gleichung 3. Grades hat höchstens drei Lösungen.',
    { root: 'x' },
  );
});
put('m07-2', () => {
  const p = R.int(-6, 4),
    q = p + 2 * R.int(1, 4),
    m = (p + q) / 2,
    S = p + q,
    P = p * q,
    neg = Math.random() < 0.5;
  return (
    S &&
    P &&
    T(
      `Für welche $x$ gilt $${poly([1, -S, P])} ${neg ? '<' : '>'} 0$?`,
      `f(x)=${poly([1, -S, P])}`,
      [
        ['In Linearfaktoren zerlegen', `f(x)=(x${plus(-p)})(x${plus(-q)})`],
        ['Die Nullstellen ablesen: Das sind die Grenzen', `x_1=${p},\\quad x_2=${q}`],
        ['Einen Testpunkt zwischen den Grenzen einsetzen', `f(${m})=${(m - p) * (m - q)}<0`],
        ['Das passende Gebiet angeben', neg ? `${p}<x<${q}` : `x<${p}${oder}x>${q}`],
      ],
      [
        [
          neg ? `x<${p}${oder}x>${q}` : `${p}<x<${q}`,
          `Der Testpunkt zeigt: Zwischen den Nullstellen ist $f$ negativ. Gesucht ist aber $f(x) ${neg ? '<' : '>'} 0$.`,
        ],
        [`f(x)=(x${plus(p)})(x${plus(q)})`, 'Multipliziere aus: Das mittlere Glied hätte das falsche Vorzeichen.'],
        [`f(${m})=${-(m - p) * (m - q)}>0`, `Rechne nach: $f(${m})=${(m - p) * (m - q)}$.`],
      ],
      'Das Vorzeichen kann sich nur an den Nullstellen ändern. Ein Testpunkt pro Gebiet genügt.',
      { fn: { f: poly([1, -S, P]) }, env: { x: neg ? m + 0.3 : q + 1.3, x_1: p, x_2: q } },
    )
  );
});
put('m17-2 p04-3 s40-3', () =>
  T(
    'Führe den Logarithmus zur Basis $a$ auf $\\ln$ zurück.',
    r`y=\log_a(x)`,
    [
      ['Als Potenz schreiben', 'a^y=x', { ask: ['Durch $a$ teilen', 'Beide Seiten ableiten'] }],
      ['Auf beiden Seiten $\\ln$ anwenden', r`\ln(a^y)=\ln(x)`],
      [
        'Den Exponenten vor den Logarithmus ziehen',
        r`y\cdot\ln(a)=\ln(x)`,
        { ask: ['Den Logarithmus auf Basis und Exponent verteilen', 'Durch $\\ln(a)$ teilen'] },
      ],
      ['Durch $\\ln(a)$ teilen', r`y=\frac{\ln(x)}{\ln(a)}`],
    ],
    [
      [r`y=\ln(x)-\ln(a)`, 'Das ist $\\ln\\frac{x}{a}$. Der Quotient zweier Logarithmen ist etwas anderes.'],
      [r`y+\ln(a)=\ln(x)`, 'Aus dem Exponenten wird ein Faktor, kein Summand.'],
      ['x^y=a', 'Die Basis des Logarithmus bleibt die Basis der Potenz: $a^y=x$.'],
      [r`y=\frac{\ln(a)}{\ln(x)}`, 'Geteilt wird durch den Logarithmus der Basis.'],
    ],
    'So rechnest du mit dem Taschenrechner jeden Logarithmus aus.',
    { env: { y: r`\ln(x)/\ln(a)` } },
  ),
);
put('m17-2 p04-3 s40-3', () => {
  const a = R.int(2, 6),
    c = R.int(2, 9),
    k = R.int(2, 5),
    q = R.int(-4, 4, 0);
  return T(
    'Löse die Exponentialgleichung exakt.',
    `${a}\\cdot e^{${k}x${plus(q)}}=${a * c}`,
    [
      [`Durch ${a} teilen`, `e^{${k}x${plus(q)}}=${c}`, { ask: ['Beide Seiten logarithmieren', `Den Exponenten durch ${a} teilen`] }],
      ['Auf beiden Seiten $\\ln$ anwenden', `${k}x${plus(q)}=\\ln(${c})`],
      [`${Math.abs(q)} auf die rechte Seite bringen`, `${k}x=\\ln(${c})${plus(-q)}`],
      [`Durch ${k} teilen`, r`x=\frac{\ln(${c})${plus(-q)}}{${k}}`],
    ],
    [
      [`${k}x${plus(q)}=\\ln(${a * c})`, `Zuerst muss der Faktor ${a} weg. Erst dann hebt $\\ln$ die Exponentialfunktion auf.`],
      [r`x=\frac{\ln(${c})}{${k}}${plus(-q)}`, `Die ganze rechte Seite wird durch ${k} geteilt.`],
      [r`${k}x${plus(q)}=\frac{${c}}{e}`, '$e$ hoch etwas wird mit $\\ln$ aufgelöst, nicht mit Teilen durch $e$.'],
    ],
    'Zuerst die Potenz allein stellen, dann logarithmieren.',
    { root: 'x' },
  );
});

/* ================= limits and derivatives ================= */
put('m29-1 m26-1 m30-2', () => {
  const p = R.int(-4, 5, 0),
    s = R.int(-6, 6, 0, p, -p),
    B = -(p + s),
    c = p * s;
  return (
    B &&
    T(
      'Bestimme den Grenzwert.',
      r`\lim_{x \to ${p}}\frac{${poly([1, B, c])}}{x${plus(-p)}}`,
      [
        [
          `$x=${p}$ probeweise einsetzen`,
          '~Zähler und Nenner werden null.',
          { c: `${b(p)}^2${plus(B)}\\cdot ${b(p)}${plus(c)}=0,\\quad ${p}${plus(-p)}=0` },
        ],
        ['Den Zähler faktorisieren', r`=\lim_{x \to ${p}}\frac{(x${plus(-p)})(x${plus(-s)})}{x${plus(-p)}}`],
        [
          'Den gemeinsamen Faktor kürzen',
          r`=\lim_{x \to ${p}}(x${plus(-s)})`,
          { ask: ['Im Nenner null einsetzen', 'Zähler und Nenner ableiten'] },
        ],
        [`Jetzt $x=${p}$ einsetzen`, `=${p - s}`],
      ],
      [
        [r`=\lim_{x \to ${p}}(x${plus(s)})`, `Zur Nullstelle ${s} gehört der Faktor $x${plus(-s)}$.`],
        [r`=\frac{0}{0}=1`, '$\\frac{0}{0}$ ist kein Wert, sondern ein Zeichen: Forme zuerst um.'],
        ['=0', 'Der Zähler allein entscheidet nicht. Der Nenner geht auch gegen null.'],
      ],
      `Der Graph hat bei $x=${p}$ ein Loch auf der Höhe ${p - s}.`,
    )
  );
});
put('m29-2 m30-1', () => {
  const a = R.int(1, 9),
    c = R.int(2, 7),
    B = R.int(-9, 9, 0),
    d = R.int(1, 9);
  return (
    a !== c &&
    T(
      'Bestimme den Grenzwert.',
      r`\lim_{x \to \infty}\frac{${poly([a, B, 0])}}{${poly([c, 0, d])}}`,
      [
        [
          'Oben und unten $x^2$ ausklammern',
          r`=\lim_{x \to \infty}\frac{x^2(${a}${B > 0 ? '+' : '-'}\frac{${Math.abs(B)}}{x})}{x^2(${c}+\frac{${d}}{x^2})}`,
        ],
        [
          '$x^2$ kürzen',
          r`=\lim_{x \to \infty}\frac{${a}${B > 0 ? '+' : '-'}\frac{${Math.abs(B)}}{x}}{${c}+\frac{${d}}{x^2}}`,
          { ask: ['Die höchste Potenz ausklammern', 'Für $x$ null einsetzen'] },
        ],
        ['Brüche mit $x$ im Nenner gehen gegen null', r`=\frac{${a}+0}{${c}+0}`],
        ['Ausrechnen', `=${fr(a, c)}`],
      ],
      [
        [r`=\frac{${a}${plus(B)}}{${c}+${d}}`, 'Die Glieder mit $x$ im Nenner bleiben nicht stehen, sie gehen gegen null.'],
        ['=\\infty', 'Zähler und Nenner wachsen gleich stark. Der Quotient bleibt endlich.'],
        ['=0', 'Null gibt es nur, wenn der Nenner den höheren Grad hat.'],
      ],
      `Gleicher Grad oben und unten: Es zählen nur die Zahlen vor $x^2$. Die Asymptote ist $y=${fr(a, c)}$.`,
    )
  );
});
put('m30-1 m30-2', () => {
  const p = R.int(-4, 4),
    s = R.int(-5, 5, p),
    t = R.int(-5, 5, p, s),
    num2 = poly([1, -(p + s), p * s]),
    den = poly([1, -(p + t), p * t]);
  const lf = (z) => (z ? `(x${plus(-z)})` : 'x'),
    l1 = (z) => `x${plus(-z)}`;
  return T(
    'Bestimme alle Asymptoten von $f$.',
    r`f(x)=\frac{${num2}}{${den}}`,
    [
      ['Zähler und Nenner faktorisieren', r`f(x)=\frac{${lf(p)}${s ? '' : '\\cdot '}${lf(s)}}{${lf(p)}${t ? '' : '\\cdot '}${lf(t)}}`],
      ['Vollständig kürzen', r`f(x)=\frac{${l1(s)}}{${l1(t)}}`, { ask: ['Den Nenner null setzen', 'Zähler und Nenner ausmultiplizieren'] }],
      ['Nullstelle des gekürzten Nenners: senkrechte Asymptote', `x=${t}`, { c: r`\lim_{x \to ${t}}\frac{1}{f(x)}=0` }],
      ['Gleicher Grad oben und unten: waagrechte Asymptote', 'y=1', { c: r`\lim_{x \to \infty}f(x)=1`, need: [] }],
    ],
    [
      [
        `x=${p}`,
        `Bei $x=${p}$ fällt der Faktor beim Kürzen weg. Dort ist ein Loch, keine Asymptote.`,
        r`\lim_{x \to ${p}}\frac{1}{f(x)}=0`,
      ],
      ['y=0', 'Das wäre richtig, wenn der Nenner den höheren Grad hätte.', r`\lim_{x \to \infty}f(x)=0`],
      [
        `x=${s}`,
        `$x=${s}$ ist eine Nullstelle des Zählers, also von $f$. Eine Asymptote gibt es, wo der Nenner null wird.`,
        r`\lim_{x \to ${s}}\frac{1}{f(x)}=0`,
      ],
    ],
    'Immer zuerst kürzen. Sonst hältst du ein Loch für eine Asymptote.',
    { fn: { f: r`\frac{${num2}}{${den}}` } },
  );
});
put('m36-1 m32-1 s28-2 m34-3', () => {
  const a = R.int(1, 6);
  const k = a === 1 ? '' : a;
  return T(
    `Leite $f(x)=${k}x^2$ mit der h-Methode ab.`,
    r`\frac{f(x+h)-f(x)}{h}`,
    [
      ['Die Funktion einsetzen', r`=\frac{${k}(x+h)^2-${k}x^2}{h}`],
      ['Klammer ausmultiplizieren', r`=\frac{${k}x^2+${2 * a}xh+${k}h^2-${k}x^2}{h}`],
      [`$${k}x^2$ fällt weg`, r`=\frac{${2 * a}xh+${k}h^2}{h}`, { ask: ['$h$ kürzen', '$h$ gegen 0 gehen lassen'] }],
      ['$h$ ausklammern', r`=\frac{h\,(${2 * a}x+${k}h)}{h}`],
      ['$h$ kürzen', `=${2 * a}x+${k}h`, { ask: ['$h$ gegen 0 gehen lassen', '$h$ ausklammern'] }],
      ['$h$ gegen 0 gehen lassen', `f'(x)=${2 * a}x`],
    ],
    [
      [r`=\frac{${k}x^2+${k}h^2-${k}x^2}{h}`, `Beim Quadrat von $x+h$ fehlt das gemischte Glied $${2 * a}xh$.`],
      ["f'(x)=0", 'Du darfst erst $h=0$ setzen, wenn $h$ gekürzt ist. Sonst steht $\\frac{0}{0}$ da.'],
      [`=${2 * a}x+${k}h^2`, 'Beim Kürzen verliert jedes Glied ein $h$: Aus $h^2$ wird $h$.'],
    ],
    `Erst kürzen, dann $h \\to 0$: So entsteht die Ableitung von $${k}x^2$.`,
    { fn: { f: `${a}x^2` } },
  );
});
put('m36-1 m32-1 m32-2', () => {
  const x0 = R.int(1, 5),
    c = R.int(-4, 5, 0),
    F = x0 * x0 + c * x0,
    m = 2 * x0 + c;
  return (
    F &&
    m &&
    Math.abs(m) > 1 &&
    T(
      `Bestimme $f'(${x0})$ für $f(x)=${poly([1, c, 0])}$ mit der h-Methode.`,
      r`\frac{f(${x0}+h)-f(${x0})}{h}`,
      [
        ['Die Funktion einsetzen', r`=\frac{(${x0}+h)^2${plus(c)}(${x0}+h)${plus(-F)}}{h}`],
        ['Klammern ausmultiplizieren', r`=\frac{${x0 * x0}+${2 * x0}h+h^2${plus(c * x0)}${pl(c, 'h')}${plus(-F)}}{h}`],
        ['Zusammenfassen: Die Zahlen ohne $h$ fallen weg', r`=\frac{${m}h+h^2}{h}`],
        ['$h$ ausklammern und kürzen', `=${m}+h`, { ask: ['$h$ gegen 0 gehen lassen', 'Den Nenner null setzen'] }],
        ['$h$ gegen 0 gehen lassen', `f'(${x0})=${m}`],
      ],
      [
        [r`=\frac{${x0 * x0}+h^2${plus(c * x0)}${pl(c, 'h')}${plus(-F)}}{h}`, `Das gemischte Glied $${2 * x0}h$ fehlt.`],
        [`f'(${x0})=${F}`, `${F} ist der Funktionswert $f(${x0})$, nicht die Steigung.`],
        [`f'(${x0})=${m + 1}`, 'Für $h$ setzt du am Schluss 0 ein, nicht 1.'],
      ],
      `Die Sekantensteigung $${m}+h$ strebt gegen die Tangentensteigung ${m}.`,
      { fn: { f: poly([1, c, 0]) } },
    )
  );
});
put('m36-1 m32-1 m34-3', () =>
  T(
    'Leite $f(x)=x^3$ mit der h-Methode ab.',
    r`\frac{f(x+h)-f(x)}{h}`,
    [
      ['Die Funktion einsetzen', r`=\frac{(x+h)^3-x^3}{h}`],
      ['Klammer ausmultiplizieren', r`=\frac{x^3+3x^2h+3xh^2+h^3-x^3}{h}`, { ask: ['$h$ ausklammern', '$x^3$ kürzen'] }],
      ['$x^3$ fällt weg', r`=\frac{3x^2h+3xh^2+h^3}{h}`],
      ['$h$ ausklammern', r`=\frac{h\,(3x^2+3xh+h^2)}{h}`],
      ['$h$ kürzen', '=3x^2+3xh+h^2', { ask: ['$h$ gegen 0 gehen lassen', '$x^3$ fällt weg'] }],
      ['$h$ gegen 0 gehen lassen', "f'(x)=3x^2"],
    ],
    [
      [r`=\frac{x^3+h^3-x^3}{h}`, 'Beim Ausmultiplizieren von $(x+h)^3$ fehlen die gemischten Glieder.'],
      ["f'(x)=3x^2+3x", '$3xh$ enthält $h$ und geht ganz gegen null.'],
      ['=3x^2+3xh^2+h^3', 'Beim Kürzen verliert jedes Glied ein $h$.'],
      ["f'(x)=0", 'Erst kürzen, dann $h=0$ setzen.'],
    ],
    'Nur das Glied ohne $h$ bleibt übrig: $3x^2$.',
    { fn: { f: 'x^3' } },
  ),
);
put('m36-1 m32-1 m34-3', () => {
  const k = R.int(1, 6);
  return T(
    `Leite $f(x)=\\frac{${k}}{x}$ mit der h-Methode ab.`,
    r`\frac{f(x+h)-f(x)}{h}`,
    [
      ['Die Funktion einsetzen', r`=\frac{1}{h}\left(\frac{${k}}{x+h}-\frac{${k}}{x}\right)`],
      [
        'Auf den gemeinsamen Nenner bringen',
        r`=\frac{1}{h}\cdot\frac{${k === 1 ? '' : k}x-${k === 1 ? '' : k}(x+h)}{x(x+h)}`,
        { ask: ['$h$ kürzen', 'Den Kehrwert nehmen'] },
      ],
      ['Den Zähler zusammenfassen', r`=\frac{1}{h}\cdot\frac{-${lin(k, 'h')}}{x(x+h)}`],
      ['$h$ kürzen', r`=\frac{-${k}}{x(x+h)}`],
      ['$h$ gegen 0 gehen lassen', r`f'(x)=-\frac{${k}}{x^2}`],
    ],
    [
      [r`=\frac{1}{h}\cdot\frac{${lin(k, 'h')}}{x(x+h)}`, 'Das Minus vor der Klammer dreht das Vorzeichen von $h$.'],
      [r`=\frac{1}{h}\cdot\frac{${k}}{h}`, 'Brüche darfst du nicht einfach im Nenner subtrahieren. Du brauchst einen gemeinsamen Nenner.'],
      [r`f'(x)=\frac{${k}}{x^2}`, 'Die Funktion fällt, also muss die Ableitung negativ sein.'],
    ],
    'Das Minus passt zum Graphen: Er fällt auf beiden Seiten von 0.',
    { fn: { f: r`\frac{${k}}{x}` } },
  );
});
put('m36-1 m34-3', () =>
  T(
    'Leite $f(x)=\\sqrt{x}$ mit der h-Methode ab ($x>0$).',
    r`\frac{f(x+h)-f(x)}{h}`,
    [
      ['Die Funktion einsetzen', r`=\frac{\sqrt{x+h}-\sqrt{x}}{h}`],
      ['Mit $N=\\sqrt{x+h}+\\sqrt{x}$ erweitern', r`=\frac{(\sqrt{x+h}-\sqrt{x})\cdot N}{h\cdot N}`],
      [
        'Im Zähler die 3. binomische Formel anwenden',
        r`=\frac{(x+h)-x}{h\cdot N}`,
        { ask: ['Den Bruch mit $h$ kürzen', 'Beide Seiten quadrieren'] },
      ],
      ['Den Zähler zusammenfassen', r`=\frac{h}{h\cdot N}`],
      ['$h$ kürzen und $N$ wieder einsetzen', r`=\frac{1}{\sqrt{x+h}+\sqrt{x}}`],
      ['$h$ gegen 0 gehen lassen', r`f'(x)=\frac{1}{2\sqrt{x}}`],
    ],
    [
      [r`=\frac{\sqrt{h}}{h}`, '$\\sqrt{x+h}-\\sqrt{x}$ ist nicht $\\sqrt{h}$. Wurzeln darf man nicht so zusammenziehen.'],
      [r`f'(x)=\frac{1}{\sqrt{x}}`, 'Im Nenner steht $\\sqrt{x}$ zweimal, also $2\\sqrt{x}$.'],
      [r`=\frac{(x+h)+x}{h\cdot N}`, '$(a-b)(a+b)=a^2-b^2$: Im Zähler steht ein Minus.'],
      [r`f'(x)=2\sqrt{x}`, 'Der Kehrwert geht nicht verloren: $2\\sqrt{x}$ steht im Nenner.'],
    ],
    'Erweitern mit der Summe macht aus Wurzeln eine Differenz ohne Wurzeln.',
    { fn: { f: r`\sqrt{x}` }, env: { N: r`\sqrt{x+h}+\sqrt{x}` } },
  ),
);
put('p05-4', () => {
  const a = R.int(1, 5),
    t0 = R.int(1, 6),
    k = a === 1 ? '' : a;
  const D = r`\Delta t`;
  return T(
    `Ein Wagen rollt nach $s(t)=${k}t^2$ (in m, $t$ in s). Bestimme sein Tempo im Moment $t=${t0}$.`,
    r`\frac{\Delta s}{${D}}=\frac{s(${t0}+${D})-s(${t0})}{${D}}`,
    [
      ['Das Weg-Zeit-Gesetz einsetzen', r`=\frac{${k}(${t0}+${D})^2-${a * t0 * t0}}{${D}}`],
      ['Klammer ausmultiplizieren', r`=\frac{${a * t0 * t0}+${2 * a * t0}${D}+${k}(${D})^2-${a * t0 * t0}}{${D}}`],
      [
        `Zusammenfassen und durch $${D}$ kürzen`,
        `=${2 * a * t0}+${k}${D}`,
        { ask: [`$${D}$ gegen 0 gehen lassen`, 'Das Weg-Zeit-Gesetz einsetzen'] },
      ],
      [`$${D}$ gegen 0 gehen lassen`, r`v(${t0})=${2 * a * t0}\,\text{m/s}`, { c: `s'(${t0})=${2 * a * t0}` }],
    ],
    [
      [r`=\frac{${a * t0 * t0}+${k}(${D})^2-${a * t0 * t0}}{${D}}`, 'Beim Quadrat der Summe fehlt das gemischte Glied.'],
      [
        r`v(${t0})=${a * t0}\,\text{m/s}`,
        `Das ist das mittlere Tempo von 0 bis ${t0} s, nicht das Tempo in diesem Moment.`,
        `s'(${t0})=${a * t0}`,
      ],
      [r`=\frac{${k}(${D})^2}{${D}}`, `$s(${t0}+${D})-s(${t0})$ ist nicht $s(${D})$.`],
    ],
    'Aus dem mittleren Tempo wird das momentane, wenn die Zeitspanne gegen null geht.',
    { fn: { s: ['t', `${a}t^2`] }, env: { [r`\Delta s`]: r`s(${t0}+\Delta t)-s(${t0})`.replace('${t0}', t0) } },
  );
});
put('m34-2', () => {
  const a = R.int(2, 5),
    c = R.int(-7, 7, 0);
  return T(
    'Leite mit der Produktregel ab.',
    `f(x)=x^2\\cdot(${poly([a, c])})`,
    [
      ['Die beiden Faktoren benennen', `u(x)=x^2,\\quad v(x)=${poly([a, c])}`],
      ['Beide Faktoren einzeln ableiten', `u'(x)=2x,\\quad v'(x)=${a}`],
      [
        "In $f'=u'v+uv'$ einsetzen",
        `f'(x)=2x(${poly([a, c])})+x^2\\cdot ${a}`,
        { ask: ["In $f'=u'v'$ einsetzen", 'Die Kettenregel anwenden'] },
      ],
      ['Ausmultiplizieren', `f'(x)=${poly([2 * a, 2 * c, 0])}+${a}x^2`],
      ['Zusammenfassen', `f'(x)=${poly([3 * a, 2 * c, 0])}`],
    ],
    [
      [`f'(x)=2x\\cdot ${a}`, "Die Ableitung eines Produkts ist nicht $u'\\cdot v'$."],
      [`f'(x)=2x(${poly([a, c])})-x^2\\cdot ${a}`, 'In der Produktregel steht ein Plus. Das Minus gehört zur Quotientenregel.'],
      [`u'(x)=2x,\\quad v'(x)=${poly([a, c])}`, `$v$ ist noch nicht abgeleitet: $v'(x)=${a}$.`],
    ],
    `Probe: $f(x)=${poly([a, c, 0, 0])}$ gliedweise abgeleitet gibt dasselbe.`,
    { fn: { f: `x^2(${poly([a, c])})`, u: 'x^2', v: poly([a, c]) } },
  );
});
put('m34-2', () => {
  const a = R.int(2, 7),
    c = R.int(1, 6);
  return T(
    'Leite mit der Quotientenregel ab.',
    r`f(x)=\frac{${a}x}{x^2+${c}}`,
    [
      ['Zähler und Nenner benennen', `u(x)=${a}x,\\quad v(x)=x^2+${c}`],
      ['Beide einzeln ableiten', `u'(x)=${a},\\quad v'(x)=2x`],
      [
        "In die Formel mit $u'v-uv'$ einsetzen",
        r`f'(x)=\frac{${a}(x^2+${c})-${a}x\cdot 2x}{(x^2+${c})^2}`,
        { ask: ["In die Formel mit $u'v+uv'$ einsetzen", 'Mit $x^2$ kürzen'] },
      ],
      ['Den Zähler ausmultiplizieren', r`f'(x)=\frac{${a}x^2+${a * c}-${2 * a}x^2}{(x^2+${c})^2}`],
      ['Den Zähler zusammenfassen', r`f'(x)=\frac{${a * c}-${a}x^2}{(x^2+${c})^2}`],
    ],
    [
      [r`f'(x)=\frac{${a}}{2x}`, 'Zähler und Nenner darf man nicht einfach einzeln ableiten.'],
      [r`f'(x)=\frac{${a}x\cdot 2x-${a}(x^2+${c})}{(x^2+${c})^2}`, "Die Reihenfolge zählt: zuerst $u'v$, dann minus $uv'$."],
      [r`f'(x)=\frac{${a}(x^2+${c})-${a}x\cdot 2x}{x^2+${c}}`, 'Der Nenner wird quadriert.'],
    ],
    "Wegen des Minus darfst du im Zähler nichts vertauschen: $u'v-uv'$.",
    { fn: { f: r`\frac{${a}x}{x^2+${c}}`, u: `${a}x`, v: `x^2+${c}` } },
  );
});
put('m36-2 s28-2', () => {
  const a = R.int(2, 6),
    c = R.int(-7, 7, 0),
    n = R.int(3, 6);
  return T(
    'Leite mit der Kettenregel ab.',
    `f(x)=(${poly([a, c])})^${n}`,
    [
      ['Innere Funktion benennen und ableiten', `v(x)=${poly([a, c])},\\quad v'(x)=${a}`],
      ['Äussere Funktion benennen und ableiten', `u(v)=v^${n},\\quad u'(v)=${n}v^${n - 1}`],
      [
        'Äussere Ableitung mal innere Ableitung',
        `f'(x)=${n}(${poly([a, c])})^${n - 1}\\cdot ${a}`,
        { ask: ['Äussere Ableitung plus innere Ableitung', 'Die Klammer ausmultiplizieren'] },
      ],
      ['Die Zahlen zusammenfassen', `f'(x)=${n * a}(${poly([a, c])})^${n - 1}`],
    ],
    [
      [`f'(x)=${n}(${poly([a, c])})^${n - 1}`, `Die innere Ableitung ${a} fehlt.`],
      [`f'(x)=${n}\\cdot ${a}^${n - 1}`, 'Die innere Funktion bleibt in der Klammer stehen. Sie wird nicht durch ihre Ableitung ersetzt.'],
      [`f'(x)=${n * a}(${poly([a, c])})^${n}`, `Beim Ableiten sinkt der Exponent um 1.`],
    ],
    'Merke: aussen ableiten, innen stehen lassen, mal innere Ableitung.',
    { fn: { f: `(${poly([a, c])})^${n}`, v: poly([a, c]), u: ['w', `w^${n}`] } },
  );
});
put('m36-2', () => {
  const c = R.int(1, 9),
    a = R.int(1, 6) * 2;
  return T(
    'Leite mit der Kettenregel ab.',
    r`f(x)=\sqrt{${a}x^2+${c}}`,
    [
      ['Innere Funktion benennen und ableiten', `v(x)=${a}x^2+${c},\\quad v'(x)=${2 * a}x`],
      ['Äussere Funktion benennen und ableiten', r`u(v)=\sqrt{v},\quad u'(v)=\frac{1}{2\sqrt{v}}`],
      ['Äussere Ableitung mal innere Ableitung', r`f'(x)=\frac{1}{2\sqrt{${a}x^2+${c}}}\cdot ${2 * a}x`],
      ['Durch 2 kürzen', r`f'(x)=\frac{${a}x}{\sqrt{${a}x^2+${c}}}`, { ask: ['Die Wurzel auflösen', 'Die innere Ableitung bilden'] }],
    ],
    [
      [r`f'(x)=\frac{1}{2\sqrt{${a}x^2+${c}}}`, `Die innere Ableitung $${2 * a}x$ fehlt.`],
      [r`f'(x)=\frac{1}{2\sqrt{${2 * a}x}}`, 'Unter der Wurzel bleibt die innere Funktion stehen, nicht ihre Ableitung.'],
      [r`f'(x)=\sqrt{${2 * a}x}`, 'Man darf nicht einfach unter der Wurzel ableiten.'],
    ],
    'Unter der Wurzel ändert sich beim Ableiten nichts. Die innere Ableitung kommt als Faktor dazu.',
    { fn: { f: r`\sqrt{${a}x^2+${c}}`, v: `${a}x^2+${c}`, u: ['w', r`\sqrt{w}`] } },
  );
});
put('m44-1', () => {
  const a = R.int(1, 3),
    B = R.int(-6, 6, 0),
    c = R.int(-6, 8, 0),
    x0 = R.int(-3, 4, 0),
    y0 = a * x0 * x0 + B * x0 + c,
    m = 2 * a * x0 + B,
    q = y0 - m * x0;
  return (
    m &&
    q &&
    y0 &&
    Math.abs(m) > 1 &&
    T(
      `Bestimme die Tangente an $f$ an der Stelle $x_0=${x0}$.`,
      `f(x)=${poly([a, B, c])}`,
      [
        ['Schritt 1: den Berührpunkt berechnen', `y_0=f(${x0})=${y0}`],
        ['Schritt 2: die Ableitung bilden', `f'(x)=${poly([2 * a, B])}`, { need: [] }],
        ['Schritt 3: die Steigung im Berührpunkt berechnen', `m=f'(${x0})=${m}`, { need: [1] }],
        ['Schritt 4: Punkt und Steigung in $y=mx+b$ einsetzen', `${y0}=${m}\\cdot ${b(x0)}+b`],
        ['Nach $b$ auflösen', `b=${q}`],
        ['Die Tangente aufschreiben', `y=${poly([m, q])}`, { c: `f(${x0})=${m}\\cdot ${b(x0)}${plus(q)},\\quad f'(${x0})=${m}` }],
      ],
      [
        [`m=f(${x0})=${y0}`, 'Die Steigung kommt aus der Ableitung, nicht aus der Funktion.'],
        [`b=${y0 + m * x0}`, 'Beim Auflösen nach $b$ wird $m\\cdot x_0$ abgezogen.'],
        [`${x0}=${m}\\cdot ${b(y0)}+b`, 'Hier sind $x$ und $y$ vertauscht: $y_0$ steht links.'],
      ],
      'Tangente und Graph haben im Berührpunkt denselben Wert und dieselbe Steigung.',
      { fn: { f: poly([a, B, c]) }, env: { y_0: `f(${x0})`, m: `f'(${x0})`, b: `f(${x0})-f'(${x0})\\cdot ${b(x0)}` } },
    )
  );
});
put('m40-1', () => {
  const x = 2 * R.int(2, 12),
    river = Math.random() < 0.5,
    U = 4 * x; // square, or half of it along a river
  const l = river ? 2 * x : x,
    g = river ? `${U}-2b` : `${U / 2}-b`;
  return T(
    river
      ? `Mit ${U} m Zaun entsteht an einem Fluss ein Rechteck. Am Fluss braucht es keinen Zaun. Für welche Breite $b$ ist die Fläche am grössten?`
      : `Mit ${U} m Zaun entsteht ein Rechteck. Für welche Breite $b$ ist die Fläche am grössten?`,
    '',
    [
      ['Hauptbedingung: Das soll maximal werden', 'A=l\\cdot b'],
      ['Nebenbedingung: So viel Zaun ist da', river ? `l+2b=${U}` : `2l+2b=${U}`, { need: [] }],
      ['Die Nebenbedingung nach $l$ auflösen', `l=${g}`, { need: [1] }],
      ['In die Hauptbedingung einsetzen: Zielfunktion', `A(b)=${river ? `${U}b-2b^2` : `${U / 2}b-b^2`}`],
      [
        'Ableiten und null setzen',
        `A'(b)=${river ? `${U}-4b` : `${U / 2}-2b`}=0`,
        { ask: ['Die Zielfunktion null setzen', 'Die Nebenbedingung ableiten'] },
      ],
      ['Nach $b$ auflösen', `b=${x}`],
      ['Mit der zweiten Ableitung prüfen: Es ist ein Maximum', `A''(b)=${river ? -4 : -2}<0`, { need: [0, 1, 2, 3, 4] }],
      ['Länge und Fläche berechnen', `l=${l},\\quad A=${l * x}`, { need: [0, 1, 2, 3, 4, 5] }],
    ],
    [
      [
        `l=${river ? `${U}-b` : `${U}-b`}`,
        river ? 'Es gibt zwei Breiten, also wird $2b$ abgezogen.' : 'Beide Seiten kommen doppelt vor. Teile zuerst alles durch 2.',
      ],
      [`A(b)=l+${river ? 2 : 1}b`, 'Die Fläche ist ein Produkt, keine Summe.', `A=l+${river ? 2 : 1}b`],
      [`b=${2 * x}`, 'Dort ist die Zielfunktion null. Gesucht ist die Nullstelle der Ableitung.'],
    ],
    river ? 'Am Fluss ist das beste Rechteck doppelt so lang wie breit.' : 'Das beste Rechteck ist ein Quadrat.',
    { fn: { A: ['b', `b(${g})`] }, env: { b: x, l } },
  );
});
put('m40-1', () => {
  const k = R.int(1, 5),
    c = 3 * k * k;
  return T(
    `Unter $f(x)=${c}-x^2$ liegt ein Rechteck mit zwei Ecken auf der x-Achse bei $\\pm x$. Wie gross kann seine Fläche werden?`,
    '',
    [
      ['Breite mal Höhe', `A(x)=2x\\cdot(${c}-x^2)`],
      ['Ausmultiplizieren', `A(x)=${2 * c}x-2x^3`],
      ['Ableiten', `A'(x)=${2 * c}-6x^2`],
      [
        'Die Ableitung null setzen und nach $x^2$ auflösen',
        `x^2=${k * k}`,
        { ask: ['Die Fläche null setzen', 'Die zweite Ableitung null setzen'] },
      ],
      ['Die positive Lösung nehmen, denn $x$ ist eine Länge', `x=${k}`],
      ['Mit der zweiten Ableitung prüfen: Es ist ein Maximum', `A''(${k})=${-12 * k}<0`],
      ['In die Zielfunktion einsetzen', `A(${k})=${4 * k ** 3}`, { need: [0, 1, 2, 3, 4] }],
    ],
    [
      [`A(x)=x\\cdot(${c}-x^2)`, 'Das Rechteck reicht von $-x$ bis $x$. Es ist $2x$ breit.'],
      [`x^2=${c}`, 'Dort ist die Fläche null. Gesucht ist die Nullstelle der Ableitung.'],
      [`A(${k})=${2 * k ** 3}`, 'Das ist nur die halbe Fläche.'],
    ],
    'Zielfunktion aufstellen, ableiten, null setzen, prüfen, Wert berechnen.',
    { fn: { A: `2x(${c}-x^2)` }, env: { x: k } },
  );
});
put('m41-2', () => {
  const p = R.int(-3, 2),
    q = p + 2 * R.int(1, 2),
    d = R.int(-4, 6),
    S = p + q,
    P = p * q,
    co = [1, (-3 * S) / 2, 3 * P, d],
    f = (x) => co.reduce((s, n) => s * x + n, 0);
  return (
    S &&
    P &&
    T(
      'Bestimme Hoch- und Tiefpunkt. $x_1$ ist die kleinere Stelle.',
      `f(x)=${poly(co)}`,
      [
        ['Ableiten', `f'(x)=${poly([3, -3 * S, 3 * P])}`],
        ['Die Ableitung faktorisieren', `f'(x)=3(x${plus(-p)})(x${plus(-q)})`],
        ["$f'(x)=0$: mögliche Extremstellen", `x_1=${p},\\quad x_2=${q}`],
        ['Ein zweites Mal ableiten', `f''(x)=${poly([6, -3 * S])}`, { need: [0] }],
        ['$x_1$ in die zweite Ableitung einsetzen', r`f''(${p})=${3 * (p - q)}<0\Rightarrow\text{Hochpunkt}`],
        ['$x_2$ in die zweite Ableitung einsetzen', r`f''(${q})=${3 * (q - p)}>0\Rightarrow\text{Tiefpunkt}`, { need: [0, 1, 2, 3] }],
        ['Die y-Werte mit $f$ berechnen', `f(${p})=${rd(f(p))},\\quad f(${q})=${rd(f(q))}`, { need: [0, 1, 2] }],
      ],
      [
        [`f''(x)=${poly([3, -3 * S])}`, 'Beim Ableiten von $3x^2$ kommt der Exponent als Faktor nach vorne: $6x$.'],
        [
          r`f''(${p})=${3 * (p - q)}<0\Rightarrow\text{Tiefpunkt}`,
          'Negative zweite Ableitung heisst Rechtskurve. Das ist ein Hochpunkt.',
          0,
        ],
        [`f'(x)=3(x${plus(p)})(x${plus(q)})`, 'Multipliziere aus: Das mittlere Glied hätte das falsche Vorzeichen.'],
      ],
      `Hochpunkt $(${p}\\,|\\,${rd(f(p))})$, Tiefpunkt $(${q}\\,|\\,${rd(f(q))})$.`,
      { fn: { f: poly(co) }, env: { x_1: p, x_2: q } },
    )
  );
});
put('m41-2', () => {
  const w = R.int(-3, 3, 0),
    c = R.int(-5, 5, 0),
    d = R.int(-5, 5, 0),
    co = [1, -3 * w, c, d],
    f = (x) => co.reduce((s, n) => s * x + n, 0),
    m = c - 3 * w * w;
  return (
    m &&
    f(w) &&
    T(
      'Bestimme den Wendepunkt und die Steigung der Wendetangente.',
      `f(x)=${poly(co)}`,
      [
        ['Ableiten', `f'(x)=${poly([3, -6 * w, c])}`],
        ['Ein zweites Mal ableiten', `f''(x)=${poly([6, -6 * w])}`],
        ["$f''(x)=0$ lösen", `x_W=${w}`, { ask: ["$f'(x)=0$ lösen", '$f(x)=0$ lösen'] }],
        ['Die dritte Ableitung prüfen: Sie ist nicht null', "f'''(x)=6\\neq 0", { c: "f''(x+1)-f''(x)=6", need: [0, 1] }],
        ['Den y-Wert mit $f$ berechnen', `f(${w})=${f(w)}`, { need: [0, 1, 2] }],
        ['Die Steigung mit der ersten Ableitung berechnen', `f'(${w})=${m}`, { need: [0, 1, 2] }],
      ],
      [
        [`x_W=${2 * w}`, `Setze ein: $f''(${2 * w})$ ist nicht null.`],
        [`f''(x)=${poly([3, -6 * w])}`, 'Aus $3x^2$ wird beim Ableiten $6x$.'],
        [`f'(${w})=0`, 'Im Wendepunkt ist die zweite Ableitung null, nicht die erste.'],
      ],
      `Der Wendepunkt ist $(${w}\\,|\\,${f(w)})$. Dort wechselt die Krümmung.`,
      { fn: { f: poly(co) }, env: { x_W: w } },
    )
  );
});
put('m41-1', () => {
  const odd = Math.random() < 0.5,
    a = R.int(1, 4),
    c = R.int(-6, 6, 0),
    d = R.int(-6, 6, 0),
    F = odd ? poly([a, 0, c, 0]) : poly([a, 0, c, 0, d]),
    k = a === 1 ? '' : a;
  return odd
    ? T(
        'Untersuche die Symmetrie von $f$.',
        `f(x)=${F}`,
        [
          ['$-x$ einsetzen', `f(-x)=${k}(-x)^3${pl(c, '')}(-x)`.replace(/([+-])1?\(-x\)$/, '$1(-x)')],
          ['Ungerade Potenzen behalten das Minus', `f(-x)=${poly([-a, 0, -c, 0])}`],
          ['Das Minus ausklammern', `f(-x)=-(${F})`],
          [
            'Mit $f(x)$ vergleichen: punktsymmetrisch zum Ursprung',
            'f(-x)=-f(x)',
            { ask: ['Mit $f(x)$ vergleichen: achsensymmetrisch zur y-Achse', '$x=0$ einsetzen'] },
          ],
        ],
        [
          [`f(-x)=${poly([a, 0, -c, 0])}`, '$(-x)^3=-x^3$: Auch dieses Glied wird negativ.'],
          ['f(-x)=f(x)', 'Alle Vorzeichen sind gekippt. Das ist $-f(x)$.'],
          [`f(-x)=${poly([-a, 0, c, 0])}`, 'Beide Glieder wechseln das Vorzeichen.'],
        ],
        'Nur ungerade Exponenten: punktsymmetrisch zum Ursprung.',
        { fn: { f: F } },
      )
    : T(
        'Untersuche die Symmetrie von $f$.',
        `f(x)=${F}`,
        [
          ['$-x$ einsetzen', `f(-x)=${k}(-x)^4${c > 0 ? '+' : '-'}${Math.abs(c) === 1 ? '' : Math.abs(c)}(-x)^2${plus(d)}`],
          ['Bei geraden Potenzen fällt das Minus weg', `f(-x)=${F}`],
          [
            'Mit $f(x)$ vergleichen: achsensymmetrisch zur y-Achse',
            'f(-x)=f(x)',
            { ask: ['Mit $f(x)$ vergleichen: punktsymmetrisch zum Ursprung', 'Das Minus ausklammern'] },
          ],
        ],
        [
          [`f(-x)=${poly([-a, 0, -c, 0, d])}`, '$(-x)^4=x^4$ und $(-x)^2=x^2$: Das Minus fällt weg.'],
          ['f(-x)=-f(x)', 'Kein Vorzeichen hat gewechselt. Die Werte bleiben gleich.'],
        ],
        'Nur gerade Exponenten (auch die Zahl ohne $x$ zählt dazu): achsensymmetrisch.',
        { fn: { f: F } },
      );
});
put('m42-1', () => {
  const a = R.int(1, 4) * R.pick([1, -1]),
    x = R.int(-4, 5, 0),
    y = R.int(-9, 9, 0, x),
    co = [a, -2 * a * x, a * x * x + y],
    up = a > 0;
  return (
    co[2] &&
    T(
      'Bestimme den Wertebereich $W$ von $f$.',
      `f(x)=${poly(co)}`,
      [
        ['Ableiten', `f'(x)=${poly([2 * a, -2 * a * x])}`],
        ["$f'(x)=0$ lösen", `x_E=${x}`],
        [`Zweite Ableitung prüfen: ${up ? 'Tiefpunkt' : 'Hochpunkt'}`, `f''(x)=${2 * a}${up ? '>' : '<'}0`, { need: [0] }],
        ['Den y-Wert des Extrempunkts berechnen', `f(${x})=${y}`, { need: [0, 1] }],
        [
          up ? 'Alle Werte ab dem Tiefpunkt nach oben' : 'Alle Werte vom Hochpunkt nach unten',
          up ? `W=[${y};\\,\\infty[` : `W=\\,]-\\infty;\\,${y}]`,
          {
            c: `f(x)${up ? '\\ge' : '\\le'} ${y}`,
            ask: ['Alle x-Werte, für die $f$ definiert ist', 'Alle Werte zwischen den Nullstellen'],
          },
        ],
      ],
      [
        [
          up ? `W=[${x};\\,\\infty[` : `W=\\,]-\\infty;\\,${x}]`,
          `${x} ist die x-Stelle. Der Wertebereich braucht den y-Wert.`,
          `f(${x})=${x}`,
        ],
        [
          up ? `W=\\,]-\\infty;\\,${y}]` : `W=[${y};\\,\\infty[`,
          up
            ? 'Die Parabel ist nach oben offen. Die Werte gehen nach oben.'
            : 'Die Parabel ist nach unten offen. Die Werte gehen nach unten.',
          `f(x)${up ? '\\le' : '\\ge'} ${y}`,
        ],
        [`x_E=${-x}`, `Setze ein: $f'(${-x})$ ist nicht null.`],
      ],
      'Der y-Wert des Extrempunkts ist die Grenze des Wertebereichs.',
      { fn: { f: poly(co) }, env: { x_E: x } },
    )
  );
});

/* ================= integrals ================= */
put('m45-2 m46-1 m51-1 s28-1', () => {
  const a = R.int(1, 4),
    c = R.int(-5, 5, 0),
    p = R.int(-2, 3, 0),
    C = R.int(-9, 9, 0),
    F = (x) => a * x ** 3 + c * x + C,
    q = F(p),
    v = a * p ** 3 + c * p;
  return (
    v &&
    q &&
    T(
      `Bestimme die Stammfunktion $F$ von $f$, deren Graph durch $P(${p}\\,|\\,${q})$ geht.`,
      `f(x)=${poly([3 * a, 0, c])}`,
      [
        ['Alle Stammfunktionen aufschreiben', `F(x)=${poly([a, 0, c, 0])}+C`],
        [
          'Den Punkt $P$ einsetzen',
          `${lin(a, '')}${Math.abs(a) === 1 ? '' : '\\cdot '}${b(p)}^3${plus(c)}\\cdot ${b(p)}+C=${q}`,
          { ask: ['$C$ gleich null setzen', '$f(x)$ null setzen'] },
        ],
        ['Ausrechnen', `${v}+C=${q}`],
        ['Nach $C$ auflösen', `C=${C}`],
        ['$C$ in $F$ einsetzen', `F(x)=${poly([a, 0, c, C])}`],
      ],
      [
        [`F(x)=${6 * a}x+C`, 'Das ist abgeleitet. Eine Stammfunktion findest du in der Gegenrichtung.'],
        [`C=${q + v}`, `${b(v)} muss auf der rechten Seite abgezogen werden.`],
        [`F(x)=${poly([3 * a, 0, c, 0])}+C`, 'Beim Integrieren wird durch den neuen Exponenten geteilt.'],
      ],
      "Probe: $F'(x)=f(x)$, und der Punkt liegt auf dem Graphen.",
      { fn: { f: poly([3 * a, 0, c]), F: `${a}x^3${plus(c)}x+C` }, env: { C: `${q}-${a}\\cdot ${b(p)}^3-${b(c)}\\cdot ${b(p)}` } },
    )
  );
});
put('m45-1', () =>
  T(
    '$F_1$ und $F_2$ sind zwei Stammfunktionen von $f$ auf einem Intervall. Zeige, dass sie sich nur um eine Konstante unterscheiden.',
    "F_1'(x)=f(x),\\quad F_2'(x)=f(x)",
    [
      ['Die Differenz der beiden betrachten', 'D(x)=F_2(x)-F_1(x)'],
      ['Die Differenz ableiten', "D'(x)=F_2'(x)-F_1'(x)", { ask: ['Die Differenz integrieren', 'Die Differenz null setzen'] }],
      ['Beide sind Stammfunktionen von $f$', "D'(x)=f(x)-f(x)=0"],
      [
        'Eine Funktion mit Ableitung null auf dem ganzen Intervall ist konstant',
        'D(x)=C',
        { ask: ['Eine Funktion mit Ableitung null ist selbst null', 'Eine Funktion mit Ableitung null ist linear'] },
      ],
      ['Nach $F_2$ auflösen', 'F_2(x)=F_1(x)+C'],
    ],
    [
      ['D(x)=0', 'Aus Ableitung null folgt nur: konstant. Die Konstante muss nicht null sein.'],
      ['F_2(x)=C\\cdot F_1(x)', 'Die Konstante kommt als Summand dazu, nicht als Faktor.'],
      ["D'(x)=C", 'Die Ableitung ist genau null. Konstant ist $D$ selbst.'],
    ],
    'Darum schreibt man das unbestimmte Integral mit $+C$.',
    { fn: { f: '3x^2+1', F_1: 'x^3+x', F_2: 'x^3+x+2', D: 'F_2(x)-F_1(x)' }, env: { C: 2 } },
  ),
);
put('m46-2', () => {
  const a = R.int(2, 6),
    c = R.int(-7, 7, 0),
    n = R.int(2, 6),
    i = `(${poly([a, c])})`;
  return T(
    'Bestimme die Stammfunktionen mit linearer Substitution.',
    `f(x)=${i}^${n}`,
    [
      ['Die innere Funktion benennen', `u=${poly([a, c])}`],
      ['Die äussere Funktion integrieren', r`G(u)=\frac{u^${n + 1}}{${n + 1}}`],
      [
        `Durch die innere Ableitung ${a} teilen`,
        r`F(x)=\frac{1}{${a}}\cdot G(u)+C`,
        { ask: [`Mit der inneren Ableitung ${a} multiplizieren`, 'Die Klammer ausmultiplizieren'] },
      ],
      ['$u$ wieder einsetzen und zusammenfassen', r`F(x)=\frac{${i}^${n + 1}}{${a * (n + 1)}}+C`],
      ['Probe: ableiten mit der Kettenregel', r`F'(x)=\frac{${n + 1}${i}^${n}\cdot ${a}}{${a * (n + 1)}}=f(x)`],
    ],
    [
      [r`F(x)=\frac{${i}^${n + 1}}{${n + 1}}+C`, `Leite zur Probe ab: Der Faktor ${a} der inneren Ableitung wäre zu viel.`],
      [r`F(x)=${a}\cdot G(u)+C`, 'Beim Ableiten multiplizierst du mit der inneren Ableitung. Beim Integrieren teilst du durch sie.'],
      [r`G(u)=${n}u^${n - 1}`, 'Das ist die Ableitung, nicht die Stammfunktion.'],
    ],
    `Bei $f(ax+b)$ gehört immer der Faktor $\\frac{1}{a}$ vor die Stammfunktion.`,
    {
      fn: { f: `${i}^${n}`, G: ['w', r`\frac{w^${n + 1}}{${n + 1}}`], F: r`\frac{1}{${a}}\cdot\frac{${i}^${n + 1}}{${n + 1}}+C` },
      env: { u: poly([a, c]) },
    },
  );
});
put('m51-2 s10-3', () => {
  const a = R.int(1, 3),
    c = R.int(-4, 5, 0),
    lo = R.int(-2, 1),
    hi = lo + R.int(1, 3),
    F = (x) => a * x ** 3 + c * x * x;
  return (
    F(lo) &&
    F(hi) &&
    F(hi) !== F(lo) &&
    T(
      'Berechne das Integral mit dem Hauptsatz.',
      r`\int_{${lo}}^{${hi}}(${poly([3 * a, 2 * c, 0])})\,dx`,
      [
        ['Eine Stammfunktion bestimmen', `F(x)=${poly([a, c, 0, 0])}`],
        [
          'Hauptsatz: obere Grenze minus untere Grenze',
          r`\int_{${lo}}^{${hi}}(${poly([3 * a, 2 * c, 0])})\,dx=F(${hi})-F(${lo})`,
          { ask: ['Untere Grenze minus obere Grenze', 'Die Grenzen in $f$ einsetzen'] },
        ],
        ['Die obere Grenze einsetzen', `F(${hi})=${F(hi)}`, { need: [0] }],
        ['Die untere Grenze einsetzen', `F(${lo})=${F(lo)}`, { need: [0] }],
        ['Die beiden Werte abziehen', r`F(${hi})-F(${lo})=${F(hi)}-${b(F(lo))}=${F(hi) - F(lo)}`],
      ],
      [
        [`F(x)=${poly([6 * a, 2 * c])}`, 'Das ist die Ableitung. Gesucht ist die Stammfunktion.'],
        [r`\int_{${lo}}^{${hi}}(${poly([3 * a, 2 * c, 0])})\,dx=F(${lo})-F(${hi})`, 'Die obere Grenze kommt zuerst.'],
        [
          r`F(${hi})-F(${lo})=${F(hi)}-${b(F(lo))}=${F(hi) + F(lo)}`,
          F(lo) < 0 ? 'Minus mal minus gibt plus.' : 'Der Wert an der unteren Grenze wird abgezogen.',
        ],
      ],
      'Die Konstante $C$ brauchst du hier nicht: Sie fällt beim Abziehen weg.',
      { fn: { F: poly([a, c, 0, 0]) } },
    )
  );
});
put('m49-1', () => {
  const n = R.pick([4, 5]),
    w = R.pick([1, 2, 0.5]),
    B = n * w,
    k = R.int(1, 4),
    xs = Array.from({ length: n }, (_, i) => i * w),
    S = k * k * xs.reduce((s, x) => s + x * x, 0),
    ys = xs.map((x) => rd(k * k * x * x));
  const f = k === 1 ? 'x^2' : `${k * k}x^2`;
  return T(
    `Berechne die Untersumme $U_${n}$ von $f(x)=${f}$ auf $[0;\\,${B}]$.`,
    `f(x)=${f}`,
    [
      ['Die Streifenbreite berechnen', r`\Delta x=\frac{${B}-0}{${n}}=${w}`],
      [
        '$f$ steigt: Der linke Rand gibt die Höhe',
        `f(0)=0,\\quad f(${w})=${ys[1]},\\quad \\dots,\\quad f(${xs[n - 1]})=${ys[n - 1]}`,
        {
          c: `f(0)=0,f(${w})=${ys[1]},f(${xs[n - 1]})=${ys[n - 1]}`,
          ask: ['$f$ steigt: Der rechte Rand gibt die Höhe', 'Die Mitte des Streifens gibt die Höhe'],
        },
      ],
      ['Die Höhen zusammenzählen', `${ys.join('+')}=${S}`],
      ['Mit der Streifenbreite multiplizieren', `U_${n}=${w}\\cdot ${S}=${rd(w * S, 4)}`],
    ],
    [
      [
        `${[...ys.slice(1), rd(k * k * B * B)].join('+')}=${rd(S + k * k * B * B)}`,
        'Das sind die rechten Ränder. So entsteht die Obersumme.',
        0,
      ],
      [`U_${n}=${n}\\cdot ${S}=${rd(n * S)}`, `Jeder Streifen ist ${num(w)} breit. Multipliziere mit der Breite, nicht mit der Anzahl.`],
      [r`\Delta x=\frac{${n}}{${B}}=${rd(n / B, 3)}`, 'Die Länge des Intervalls wird durch die Anzahl Streifen geteilt.'],
    ],
    `Das Integral ist grösser als $U_${n}$, weil über den Rechtecken noch Fläche frei bleibt.`,
    { fn: { f }, env: { [`U_${n}`]: `${w}(${xs.map((x) => `f(${x})`).join('+')})`, [r`\Delta x`]: B / n } },
  );
});
put('m49-2 s10-3', () =>
  T(
    'Berechne $\\int_0^1 x^2\\,dx$ als Grenzwert der Obersummen.',
    r`O_n=\frac{1}{n}\left(\frac{1^2}{n^2}+\frac{2^2}{n^2}+\dots+\frac{n^2}{n^2}\right)`,
    [
      ['Den gemeinsamen Nenner ausklammern', r`O_n=\frac{1}{n^3}(1^2+2^2+\dots+n^2)`, { c: r`O_n=\frac{1}{n^3}(1+4+9+16+25)` }],
      [
        'Die Summenformel für Quadratzahlen einsetzen',
        r`O_n=\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}`,
        { ask: ['Die Summenformel für $1+2+\\dots+n$ einsetzen', 'Jeden Summanden durch $n^2$ ersetzen'] },
      ],
      ['Durch $n$ kürzen und ausmultiplizieren', r`O_n=\frac{2n^2+3n+1}{6n^2}`],
      ['In einzelne Brüche zerlegen', r`O_n=\frac{1}{3}+\frac{1}{2n}+\frac{1}{6n^2}`],
      ['$n$ gegen unendlich gehen lassen', r`\int_0^1 x^2\,dx=\frac{1}{3}`],
    ],
    [
      [r`O_n=\frac{1}{n^3}\cdot\frac{n(n+1)}{2}`, 'Das ist die Summe $1+2+\\dots+n$ ohne Quadrate.'],
      [r`\int_0^1 x^2\,dx=\frac{1}{3}+\frac{1}{2}`, '$\\frac{1}{2n}$ geht gegen null, wenn $n$ wächst.'],
      [r`O_n=\frac{1}{n^3}\cdot n^2`, 'In der Klammer stehen $n$ verschiedene Quadratzahlen, nicht nur die letzte.'],
      [r`O_n=\frac{1}{3}+\frac{1}{2}+\frac{1}{6}`, 'Beim Zerlegen bleiben $n$ und $n^2$ im Nenner stehen.'],
    ],
    'Die Untersummen streben gegen denselben Wert. Darum existiert das Integral.',
    { startC: ['n=5'], env: { n: 5, O_n: r`\frac{1}{5}(0.04+0.16+0.36+0.64+1)` } },
  ),
);
put('m49-2 s10-3', () =>
  T(
    'Berechne $\\int_0^1 x\\,dx$ als Grenzwert der Obersummen.',
    r`O_n=\frac{1}{n}\left(\frac{1}{n}+\frac{2}{n}+\dots+\frac{n}{n}\right)`,
    [
      ['Den gemeinsamen Nenner ausklammern', r`O_n=\frac{1}{n^2}(1+2+\dots+n)`, { c: r`O_n=\frac{1}{n^2}(1+2+3+4+5)` }],
      [
        'Die Summenformel einsetzen',
        r`O_n=\frac{1}{n^2}\cdot\frac{n(n+1)}{2}`,
        { ask: ['Die Summenformel für Quadratzahlen einsetzen', 'Jeden Summanden durch $n$ ersetzen'] },
      ],
      ['Durch $n$ kürzen', r`O_n=\frac{n+1}{2n}`],
      ['In einzelne Brüche zerlegen', r`O_n=\frac{1}{2}+\frac{1}{2n}`],
      ['$n$ gegen unendlich gehen lassen', r`\int_0^1 x\,dx=\frac{1}{2}`],
    ],
    [
      [r`O_n=\frac{1}{n^2}\cdot n^2`, 'In der Klammer stehen $n$ verschiedene Zahlen, nicht $n$-mal die grösste.'],
      [r`O_n=\frac{1}{2}+\frac{1}{2}`, 'Beim Zerlegen bleibt $n$ im Nenner stehen.'],
      [r`\int_0^1 x\,dx=1`, '$\\frac{1}{2n}$ geht gegen null.'],
    ],
    'Der Grenzwert ist die Fläche des Dreiecks mit Grundseite 1 und Höhe 1.',
    { startC: ['n=5'], env: { n: 5, O_n: r`\frac{1}{5}(0.2+0.4+0.6+0.8+1)` } },
  ),
);
put('m53-1', () => {
  const p = R.int(-3, 2),
    w = R.pick([2, 3, 3, 4, 6]),
    q = p + w,
    S = p + q,
    P = p * q,
    g1 = R.int(-3, 3, 0),
    g0 = R.int(-4, 5),
    D = sumOf([
      [1, 3, 3],
      [-S, 2, 2],
      [P, 1, 1],
    ]),
    A = fr(w ** 3, 6),
    d = poly([1, -S, P]);
  return (
    S &&
    P &&
    T(
      'Berechne die Fläche zwischen den beiden Graphen.',
      [`f(x)=${poly([1, g1 - S, g0 + P])}`, `g(x)=${poly([g1, g0])}`],
      [
        ['Die Differenz der Funktionen bilden', `f(x)-g(x)=${d}`],
        ['Die Differenz null setzen: Schnittstellen', `x_1=${p},\\quad x_2=${q}`],
        [
          'Eine Stammfunktion der Differenz bestimmen',
          `D(x)=${D}`,
          { need: [0], ask: ['Die Differenz ableiten', 'Die Schnittstellen in $f$ einsetzen'] },
        ],
        ['Zwischen den Schnittstellen integrieren', `D(${q})-D(${p})=-${A}`],
        ['Den Betrag nehmen, denn eine Fläche ist positiv', `A=${A}`],
      ],
      [
        [`f(x)-g(x)=${poly([1, 2 * g1 - S, 2 * g0 + P])}`, 'Beim Abziehen drehen sich alle Vorzeichen von $g$.'],
        [`x_1=${-q},\\quad x_2=${-p}`, `Setze ein: $${d}$ ist dort nicht null.`],
        [`D(x)=${poly([2, -S])}`, 'Das ist die Ableitung der Differenz.'],
      ],
      'Das Minus beim Integral heisst nur: $g$ liegt zwischen den Schnittstellen über $f$.',
      { fn: { f: poly([1, g1 - S, g0 + P]), g: poly([g1, g0]), D }, env: { x_1: p, x_2: q, A: r`|\int_{${p}}^{${q}}(f(x)-g(x))dx|` } },
    )
  );
});

/* ================= triangles and trigonometry ================= */
const SQUARE = {
  x: [-0.6, 7.6],
  y: [-0.7, 7.7],
  lines: [
    [0, 0, 7, 0],
    [7, 0, 7, 7],
    [7, 7, 0, 7],
    [0, 7, 0, 0],
    [3, 0, 7, 3, 'a'],
    [7, 3, 4, 7, 'a'],
    [4, 7, 0, 4, 'a'],
    [0, 4, 3, 0, 'a'],
  ],
  text: [
    [1.5, -0.4, 'a'],
    [5, -0.4, 'b'],
    [7.35, 1.5, 'a'],
    [7.35, 5, 'b'],
    [5.5, 7.35, 'a'],
    [2, 7.35, 'b'],
    [-0.35, 5.5, 'a'],
    [-0.35, 2, 'b'],
    [4.7, 1.9, 'c'],
    [2.3, 5.1, 'c'],
  ],
};
put('m55-1', () =>
  T(
    'Beweise den Satz des Pythagoras. Im grossen Quadrat mit Seite $a+b$ liegen vier gleiche rechtwinklige Dreiecke und ein Quadrat mit Seite $c$.',
    '',
    [
      ['Die Fläche über die Seite des grossen Quadrats berechnen', 'A=(a+b)^2'],
      ['Dieselbe Fläche aus Teilen: inneres Quadrat und vier Dreiecke', r`A=c^2+4\cdot\frac{ab}{2}`, { need: [] }],
      ['Beide Ausdrücke gleichsetzen', '(a+b)^2=c^2+2ab'],
      ['Die Klammer ausmultiplizieren', 'a^2+2ab+b^2=c^2+2ab', { ask: ['Die vier Dreiecke abziehen', 'Die Wurzel ziehen'] }],
      ['Auf beiden Seiten $2ab$ wegnehmen', 'a^2+b^2=c^2'],
    ],
    [
      ['a^2+b^2=c^2+2ab', 'Beim Ausmultiplizieren von $(a+b)^2$ fehlt das gemischte Glied $2ab$.'],
      [r`A=c^2+4\cdot ab`, 'Ein Dreieck ist nur halb so gross wie das Rechteck $a\\cdot b$.'],
      ['a+b=c', 'Aus der Summe von Quadraten darf man nicht einzeln die Wurzel ziehen.'],
    ],
    'Die Quadrate über den Katheten sind zusammen so gross wie das Quadrat über der Hypotenuse.',
    { env: { c: r`\sqrt{a^2+b^2}`, A: 'a^2+2ab+b^2' }, fig: SQUARE },
  ),
);
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [12, 35, 37],
];
put('m55-1', () => {
  const k = R.int(1, 3),
    [u, v, c] = R.pick(TRIPLES).map((n) => n * k),
    [a, B] = R.pick([
      [u, v],
      [v, u],
    ]);
  return T(
    `Ein rechtwinkliges Dreieck hat die Hypotenuse $c=${c}$ und die Kathete $a=${a}$. Berechne $b$.`,
    'a^2+b^2=c^2',
    [
      ['Nach $b^2$ auflösen', 'b^2=c^2-a^2'],
      ['Die Zahlen einsetzen', `b^2=${c}^2-${a}^2`],
      ['Quadrieren', `b^2=${c * c}-${a * a}`, { ask: ['Zuerst abziehen, dann quadrieren', 'Die Wurzel ziehen'] }],
      ['Abziehen', `b^2=${B * B}`],
      ['Die Wurzel ziehen', `b=${B}`],
    ],
    [
      ['b^2=c^2+a^2', 'Die Hypotenuse ist die längste Seite. Für eine Kathete wird abgezogen.'],
      [`b=${c - a}`, 'Man darf nicht zuerst die Wurzeln ziehen und dann abziehen.'],
      [`b=${B * B}`, 'Das ist $b^2$. Es fehlt noch die Wurzel.'],
    ],
    `Kontrolle: ${B} ist kleiner als die Hypotenuse ${c}.`,
    { env: { a, c, b: r`\sqrt{${c}^2-${a}^2}` } },
  );
});
put('m55-2 m56-1 m57-1 m17-1', () =>
  T(
    'Beweise im rechtwinkligen Dreieck: $\\sin^2\\alpha+\\cos^2\\alpha=1$. Seite $a$ liegt $\\alpha$ gegenüber, $b$ liegt an, $c$ ist die Hypotenuse.',
    '',
    [
      ['Satz des Pythagoras', 'a^2+b^2=c^2'],
      ['Durch $c^2$ teilen', r`\frac{a^2}{c^2}+\frac{b^2}{c^2}=1`, { ask: ['Die Wurzel ziehen', 'Durch $a^2$ teilen'] }],
      ['Als Quadrate von Brüchen schreiben', r`\left(\frac{a}{c}\right)^2+\left(\frac{b}{c}\right)^2=1`],
      ['Gegenkathete durch Hypotenuse und Ankathete durch Hypotenuse erkennen', r`\sin^2\alpha+\cos^2\alpha=1`],
    ],
    [
      [r`\frac{a}{c}+\frac{b}{c}=1`, 'Aus einer Summe darf man die Wurzel nicht einzeln ziehen.'],
      [r`\sin\alpha+\cos\alpha=1`, 'Die Quadrate dürfen nicht verloren gehen.'],
      [r`\frac{a^2}{c^2}+\frac{b^2}{c^2}=c^2`, 'Die rechte Seite wird auch geteilt: $\\frac{c^2}{c^2}=1$.'],
      [r`\left(\frac{c}{a}\right)^2+\left(\frac{c}{b}\right)^2=1`, 'Geteilt wird durch $c^2$, also steht $c$ unten.'],
    ],
    'Kennst du den Sinus, bekommst du daraus den Kosinus bis auf das Vorzeichen.',
    { env: { c: r`\sqrt{a^2+b^2}`, [r`\alpha`]: r`\arctan(\frac{a}{b})` } },
  ),
);
put('m57-1', () =>
  T(
    'Leite einen Zusammenhang zwischen Tangens und Kosinus her ($\\cos\\alpha\\neq 0$).',
    r`\sin^2\alpha+\cos^2\alpha=1`,
    [
      [
        'Alles durch $\\cos^2\\alpha$ teilen',
        r`\frac{\sin^2\alpha}{\cos^2\alpha}+\frac{\cos^2\alpha}{\cos^2\alpha}=\frac{1}{\cos^2\alpha}`,
        { ask: ['Alles durch $\\sin^2\\alpha$ teilen', 'Die Wurzel ziehen'] },
      ],
      ['Den zweiten Bruch kürzen', r`\frac{\sin^2\alpha}{\cos^2\alpha}+1=\frac{1}{\cos^2\alpha}`],
      ['Den ersten Bruch als Quadrat schreiben', r`\left(\frac{\sin\alpha}{\cos\alpha}\right)^2+1=\frac{1}{\cos^2\alpha}`],
      ['Sinus durch Kosinus ist Tangens', r`\tan^2\alpha+1=\frac{1}{\cos^2\alpha}`],
    ],
    [
      [r`\tan^2\alpha+1=1`, 'Auch die rechte Seite wird durch $\\cos^2\\alpha$ geteilt.'],
      [r`\tan\alpha+1=\frac{1}{\cos\alpha}`, 'Die Wurzel darf man nicht aus jedem Summanden einzeln ziehen.'],
      [r`\tan^2\alpha=\frac{1}{\cos^2\alpha}`, 'Aus $\\frac{\\cos^2\\alpha}{\\cos^2\\alpha}$ wird beim Kürzen 1, nicht 0.'],
      [r`\tan^2\alpha+1=\cos^2\alpha`, 'Der Kosinus steht rechts im Nenner.'],
    ],
    'So findest du den Kosinus direkt aus dem Tangens.',
  ),
);
put('m57-1 m56-1', () => {
  const [u, v, c] = R.pick(TRIPLES.slice(0, 5)),
    [a, B] = R.pick([
      [u, v],
      [v, u],
    ]),
    s = R.pick([1, -1]);
  const m = s < 0 ? '-' : '';
  return T(
    `Bestimme $\\cos\\alpha$ und $\\tan\\alpha$ exakt. $\\alpha$ liegt im ${s > 0 ? '1.' : '2.'} Quadranten.`,
    r`\sin\alpha=\frac{${a}}{${c}}`,
    [
      ['$\\sin^2\\alpha+\\cos^2\\alpha=1$ umstellen', r`\cos^2\alpha=1-\sin^2\alpha`],
      ['Den Sinus einsetzen', r`\cos^2\alpha=1-\frac{${a * a}}{${c * c}}`],
      ['Zusammenfassen', r`\cos^2\alpha=\frac{${B * B}}{${c * c}}`],
      [
        'Die Wurzel ziehen und das Vorzeichen aus dem Quadranten nehmen',
        r`\cos\alpha=${m}\frac{${B}}{${c}}`,
        { ask: ['Die Wurzel ziehen, das Vorzeichen ist immer plus', 'Mit dem Sinus multiplizieren'] },
      ],
      ['Tangens ist Sinus durch Kosinus', r`\tan\alpha=${m}\frac{${a}}{${B}}`],
    ],
    [
      [r`\cos\alpha=1-\frac{${a}}{${c}}`, 'Die Beziehung gilt für die Quadrate, nicht für $\\sin\\alpha$ und $\\cos\\alpha$ selbst.'],
      [
        r`\cos\alpha=${s < 0 ? '' : '-'}\frac{${B}}{${c}}`,
        `Im ${s > 0 ? '1.' : '2.'} Quadranten ist der Kosinus ${s > 0 ? 'positiv' : 'negativ'}.`,
      ],
      [r`\tan\alpha=${m}\frac{${B}}{${a}}`, 'Tangens ist Sinus durch Kosinus, nicht umgekehrt.'],
    ],
    'Das Quadrat verrät das Vorzeichen nicht. Dafür brauchst du den Quadranten.',
    { env: { [r`\alpha`]: s > 0 ? Math.asin(a / c) : Math.PI - Math.asin(a / c) } },
  );
});
put('m57-2 m56-1', () => {
  const w = R.pick([30, 45, 60]),
    q = R.int(1, 3),
    al = [180 - w, 180 + w, 360 - w][q - 1],
    s = Math.random() < 0.5,
    sign = (s ? [1, -1, -1] : [-1, -1, 1])[q - 1],
    f = s ? r`\sin` : r`\cos`,
    d = r`^\circ`;
  const val = { 0.5: r`\frac{1}{2}`, 0.71: r`\frac{\sqrt{2}}{2}`, 0.87: r`\frac{\sqrt{3}}{2}` },
    rad = (w * Math.PI) / 180,
    x = val[rd(s ? Math.sin(rad) : Math.cos(rad))],
    y = val[rd(s ? Math.cos(rad) : Math.sin(rad))],
    m = sign < 0 ? '-' : '',
    how = ['180^\\circ-', '180^\\circ+', '360^\\circ-'][q - 1] + w + d;
  return T(
    `Bestimme $${f} ${al}^\\circ$ exakt, ohne Rechner.`,
    '',
    [
      ['Den Winkel mit einem spitzen Winkel schreiben', `${al}${d}=${how}`],
      ['Einsetzen', `${f} ${al}${d}=${f}(${how})`],
      [
        `Das Vorzeichen im ${q + 1}. Quadranten bestimmen`,
        `${f} ${al}${d}=${m}${f} ${w}${d}`,
        { ask: [`Das Vorzeichen im 1. Quadranten bestimmen`, `${s ? 'Sinus' : 'Kosinus'} mit ${s ? 'Kosinus' : 'Sinus'} vertauschen`] },
      ],
      ['Den bekannten Wert einsetzen', `${f} ${al}${d}=${m}${x}`],
    ],
    [
      [
        `${f} ${al}${d}=${sign < 0 ? '' : '-'}${f} ${w}${d}`,
        `Im ${q + 1}. Quadranten ist der ${s ? 'Sinus' : 'Kosinus'} ${sign > 0 ? 'positiv' : 'negativ'}.`,
      ],
      [`${f} ${al}${d}=${m}${y}`, `Das ist der Wert von $${s ? r`\cos` : r`\sin`} ${w}^\\circ$.`],
      [`${al}${d}=90${d}+${w}${d}`, 'Rechne nach: Die Summe stimmt nicht.'],
    ],
    'Am Einheitskreis: Der Sinus ist die y-Koordinate, der Kosinus die x-Koordinate.',
  );
});
put('m59-1', () =>
  T(
    'Leite aus dem Additionstheorem zwei Formeln für den doppelten Winkel her.',
    r`\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta`,
    [
      [
        'Für $\\beta$ den Winkel $\\alpha$ einsetzen',
        r`\cos(\alpha+\alpha)=\cos\alpha\cos\alpha-\sin\alpha\sin\alpha`,
        { ask: ['Für $\\beta$ null einsetzen', 'Beide Seiten verdoppeln'] },
      ],
      ['Zusammenfassen', r`\cos 2\alpha=\cos^2\alpha-\sin^2\alpha`],
      [
        '$\\cos^2\\alpha=1-\\sin^2\\alpha$ einsetzen',
        r`\cos 2\alpha=(1-\sin^2\alpha)-\sin^2\alpha`,
        { ask: ['$\\cos^2\\alpha=1+\\sin^2\\alpha$ einsetzen', 'Die 3. binomische Formel anwenden'] },
      ],
      ['Zusammenfassen: nur noch Sinus', r`\cos 2\alpha=1-2\sin^2\alpha`],
    ],
    [
      [r`\cos 2\alpha=2\cos\alpha`, 'Der Faktor 2 im Winkel darf nicht nach vorne gezogen werden.'],
      [r`\cos 2\alpha=\cos^2\alpha+\sin^2\alpha`, 'Das wäre immer 1. Beim Kosinus steht ein Minus.'],
      [r`\cos 2\alpha=1-\sin^2\alpha`, '$\\sin^2\\alpha$ wird zweimal abgezogen.'],
    ],
    'Je nach Aufgabe brauchst du die Form mit Sinus oder die mit Kosinus.',
    { startC: ['1=1'] },
  ),
);
put('m59-1', () =>
  T(
    'Leite das Additionstheorem für den Tangens her.',
    r`\tan(\alpha+\beta)=\frac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}`,
    [
      [
        'Die Additionstheoreme für Sinus und Kosinus einsetzen',
        r`=\frac{\sin\alpha\cos\beta+\cos\alpha\sin\beta}{\cos\alpha\cos\beta-\sin\alpha\sin\beta}`,
      ],
      [
        'Zähler und Nenner durch $\\cos\\alpha\\cos\\beta$ teilen',
        r`=\frac{\frac{\sin\alpha\cos\beta}{\cos\alpha\cos\beta}+\frac{\cos\alpha\sin\beta}{\cos\alpha\cos\beta}}{1-\frac{\sin\alpha\sin\beta}{\cos\alpha\cos\beta}}`,
        { ask: ['Zähler und Nenner durch $\\sin\\alpha\\sin\\beta$ teilen', 'Zähler und Nenner quadrieren'] },
      ],
      [
        'In den kleinen Brüchen kürzen',
        r`=\frac{\frac{\sin\alpha}{\cos\alpha}+\frac{\sin\beta}{\cos\beta}}{1-\frac{\sin\alpha}{\cos\alpha}\cdot\frac{\sin\beta}{\cos\beta}}`,
      ],
      ['Sinus durch Kosinus ist Tangens', r`=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}`],
    ],
    [
      [r`=\tan\alpha+\tan\beta`, 'Der Tangens einer Summe ist nicht die Summe der Tangenswerte.'],
      [
        r`=\frac{\sin\alpha\cos\beta+\cos\alpha\sin\beta}{\cos\alpha\cos\beta+\sin\alpha\sin\beta}`,
        'Beim Kosinus einer Summe steht ein Minus.',
      ],
      [r`=\frac{\tan\alpha+\tan\beta}{1+\tan\alpha\tan\beta}`, 'Das Minus im Nenner bleibt bis zum Schluss.'],
    ],
    'Für $\\beta=\\alpha$ wird daraus die Formel für $\\tan 2\\alpha$.',
  ),
);
put('m59-1', () => {
  const [f, A, B, op] = R.pick([
      ['s', 45, 30, 1],
      ['s', 45, 30, -1],
      ['c', 45, 30, 1],
      ['c', 45, 30, -1],
      ['s', 60, 45, 1],
      ['c', 60, 45, 1],
    ]),
    d = r`^\circ`,
    sum = A + op * B,
    s = f === 's',
    F = s ? r`\sin` : r`\cos`,
    val = { s30: ['1', 1], s45: [r`\sqrt{2}`, 2], s60: [r`\sqrt{3}`, 3], c30: [r`\sqrt{3}`, 3], c45: [r`\sqrt{2}`, 2], c60: ['1', 1] };
  const v = (k) => r`\frac{${val[k][0]}}{2}`,
    g = s ? 'c' : 's',
    G = { s: r`\sin`, c: r`\cos` },
    sg = s ? op : -op,
    root = (k, l) => r`\sqrt{${val[k][1] * val[l][1]}}`,
    [k1, k2, k3, k4] = s ? [`s${A}`, `c${B}`, `c${A}`, `s${B}`] : [`c${A}`, `c${B}`, `s${A}`, `s${B}`],
    pm = (x) => (x > 0 ? '+' : '-');
  const tm = (k) => `${G[k[0]]} ${k.slice(1)}${d}`;
  return (
    g &&
    T(
      `Berechne $${F} ${sum}^\\circ$ exakt.`,
      '',
      [
        ['Den Winkel aus bekannten Winkeln zusammensetzen', `${sum}${d}=${A}${d}${pm(op)}${B}${d}`],
        [
          'Das Additionstheorem anwenden',
          `${F} ${sum}${d}=${tm(k1)}\\cdot ${tm(k2)}${pm(sg)}${tm(k3)}\\cdot ${tm(k4)}`,
          { ask: [`${s ? 'Sinus' : 'Kosinus'} auf beide Winkel verteilen`, 'Den doppelten Winkel verwenden'] },
        ],
        ['Die bekannten Werte einsetzen', `${F} ${sum}${d}=${v(k1)}\\cdot ${v(k2)}${pm(sg)}${v(k3)}\\cdot ${v(k4)}`],
        ['Zusammenfassen', r`${F} ${sum}${d}=\frac{${root(k1, k2)}${pm(sg)}${root(k3, k4)}}{4}`],
      ],
      [
        [
          `${F} ${sum}${d}=${F} ${A}${d}${pm(op)}${F} ${B}${d}`,
          `Der ${s ? 'Sinus' : 'Kosinus'} einer Summe ist nicht die Summe der einzelnen Werte.`,
        ],
        [
          `${F} ${sum}${d}=${tm(k1)}\\cdot ${tm(k2)}${pm(-sg)}${tm(k3)}\\cdot ${tm(k4)}`,
          s ? 'Beim Sinus bleibt das Vorzeichen gleich.' : 'Beim Kosinus kehrt sich das Vorzeichen um.',
        ],
        [r`${F} ${sum}${d}=\frac{${root(k1, k2)}${pm(sg)}${root(k3, k4)}}{2}`, '$2\\cdot 2=4$: Im Nenner steht 4.'],
      ],
      'Aus $30^\\circ$, $45^\\circ$ und $60^\\circ$ lassen sich viele weitere Winkel zusammensetzen.',
    )
  );
});
put('m61-1', () => {
  const s = Math.random() < 0.5,
    [c, w] = R.pick(
      s
        ? [
            [r`\frac{1}{2}`, 30],
            [r`\frac{\sqrt{2}}{2}`, 45],
            [r`\frac{\sqrt{3}}{2}`, 60],
          ]
        : [
            [r`\frac{1}{2}`, 60],
            [r`\frac{\sqrt{2}}{2}`, 45],
            [r`\frac{\sqrt{3}}{2}`, 30],
            [r`-\frac{1}{2}`, 120],
            [r`-\frac{\sqrt{2}}{2}`, 135],
            [r`-\frac{\sqrt{3}}{2}`, 150],
          ],
    ),
    z2 = s ? 180 - w : 360 - w,
    d = r`^\circ`,
    F = s ? r`\sin` : r`\cos`;
  return T(
    'Bestimme alle Lösungen in Grad.',
    `${F} z=${c}`,
    [
      [`Mit $${s ? r`\arcsin` : r`\arccos`}$ den Hauptwert bestimmen`, `z_1=${s ? r`\arcsin` : r`\arccos`}\\left(${c}\\right)=${w}${d}`],
      [
        'Am Einheitskreis die zweite Lösung suchen',
        `z_2=${s ? 180 : 360}${d}-z_1`,
        { ask: ['Das Vorzeichen des Winkels umkehren', 'Eine volle Umdrehung addieren'] },
      ],
      ['Ausrechnen', `z_2=${z2}${d}`],
      ['Volle Umdrehungen dazunehmen ($k$ ist ganzzahlig)', `z=${w}${d}+k\\cdot 360${d}${oder}z=${z2}${d}+k\\cdot 360${d}`],
    ],
    [
      [
        `z_2=${s ? 360 : 180}${d}-z_1`,
        s
          ? 'Gleicher Sinus heisst gleiche Höhe: Spiegle an der y-Achse, also $180^\\circ-z_1$.'
          : 'Gleicher Kosinus heisst gleiche x-Koordinate: Spiegle an der x-Achse, also $360^\\circ-z_1$.',
      ],
      [`z=${w}${d}+k\\cdot 180${d}`, `Alle $180^\\circ$ wiederholt sich nur der Tangens, nicht der ${s ? 'Sinus' : 'Kosinus'}.`],
    ],
    `Pro Umdrehung gibt es zwei Lösungen: ${w}° und ${z2}°.`,
    { env: { z_1: s ? r`\arcsin(${c})` : r`\arccos(${c})`, z_2: s ? r`\pi-z_1` : r`2\pi-z_1`, z: 'z_2', k: 0 } },
  );
});
put('m61-2', () => {
  const a = R.int(2, 3),
    [c, w] = R.pick([
      [r`\frac{1}{2}`, 30],
      [r`\frac{\sqrt{2}}{2}`, 45],
      [r`\frac{\sqrt{3}}{2}`, 60],
    ]),
    B = R.pick([10, 15, 20, 30, 40, 50]) * R.pick([1, -1]),
    z2 = 180 - w,
    x1 = (w - B) / a,
    x2 = (z2 - B) / a,
    d = r`^\circ`,
    sg = B > 0 ? '+' : '-',
    in_ = `${a}x${sg}${Math.abs(B)}${d}`;
  return (
    x1 % 1 === 0 &&
    x2 % 1 === 0 &&
    x1 &&
    T(
      'Bestimme alle Lösungen in Grad.',
      r`\sin(${in_})=${c}`,
      [
        ['Den Inhalt der Klammer durch $z$ ersetzen', r`\sin z=${c},\quad z=${in_}`],
        ['Den Hauptwert bestimmen', `z_1=${w}${d}`],
        ['Die zweite Lösung bestimmen', `z_2=180${d}-${w}${d}=${z2}${d}`],
        [
          'Zurück zu $x$: $z_1$ einsetzen und auflösen',
          r`x_1=\frac{${w}${d}${B > 0 ? '-' : '+'}${Math.abs(B)}${d}}{${a}}=${x1}${d}`,
          { need: [0, 1] },
        ],
        ['Dasselbe mit $z_2$', r`x_2=\frac{${z2}${d}${B > 0 ? '-' : '+'}${Math.abs(B)}${d}}{${a}}=${x2}${d}`, { need: [0, 1, 2] }],
        [
          `Die Periode wird durch ${a} geteilt`,
          r`p=\frac{360${d}}{${a}}=${360 / a}${d}`,
          { need: [0], ask: [`Die Periode wird mit ${a} multipliziert`, 'Die Periode bleibt gleich'] },
        ],
      ],
      [
        [`z_2=360${d}-${w}${d}=${360 - w}${d}`, 'Das wäre richtig beim Kosinus. Beim Sinus ist es $180^\\circ-z_1$.'],
        [
          r`x_1=\frac{${w}${d}}{${a}}${B > 0 ? '-' : '+'}${Math.abs(B)}${d}`,
          `Zuerst ${Math.abs(B)}° wegbringen, dann alles durch ${a} teilen.`,
        ],
        [`p=${a}\\cdot 360${d}`, `Mit dem Faktor ${a} schwingt der Sinus schneller. Die Periode wird kürzer.`],
      ],
      `Alle Lösungen: $x_1$ und $x_2$, je plus Vielfache von ${360 / a}°.`,
      {
        env: {
          x: 'x_1',
          z: `${in_}`,
          z_1: r`\arcsin(${c})`,
          z_2: r`\pi-z_1`,
          x_1: `(z_1-${b(B)}${d})/${a}`,
          x_2: `(z_2-${b(B)}${d})/${a}`,
          p: (2 * Math.PI) / a,
        },
      },
    )
  );
});
const TRI = (h1, h2) => ({
  x: [-0.6, 8.6],
  y: [-0.7, 4.7],
  lines: [
    [0, 0, 8, 0],
    [0, 0, 3, 4],
    [3, 4, 8, 0],
    [3, 0, 3, 4, 'a', true],
  ],
  text: [
    [3.3, 1.7, 'h'],
    [1.1, 2.3, h1[0]],
    [5.9, 2.3, h1[1]],
    [4, -0.4, h1[2]],
    [0.75, 0.35, h2[0]],
    [6.9, 0.35, h2[1]],
    ...(h1[3] ? [[1.5, 0.4, h1[3]]] : []),
  ],
});
put('m63-1', () =>
  T(
    'Beweise den Sinussatz mit der Höhe $h$ auf der Seite $c$.',
    '',
    [
      ['Linkes Teildreieck: Sinus von $\\alpha$', r`\sin\alpha=\frac{h}{b}`],
      ['Rechtes Teildreieck: Sinus von $\\beta$', r`\sin\beta=\frac{h}{a}`, { need: [] }],
      ['Links nach $h$ auflösen', r`h=b\sin\alpha`, { need: [0] }],
      ['Rechts nach $h$ auflösen', r`h=a\sin\beta`, { need: [1] }],
      ['Es ist dieselbe Höhe: gleichsetzen', r`b\sin\alpha=a\sin\beta`],
      [
        'Durch beide Sinuswerte teilen',
        r`\frac{b}{\sin\beta}=\frac{a}{\sin\alpha}`,
        { ask: ['Mit beiden Sinuswerten multiplizieren', 'Die Winkelsumme verwenden'] },
      ],
    ],
    [
      [r`\frac{b}{\sin\alpha}=\frac{a}{\sin\beta}`, 'Jede Seite gehört zu ihrem Gegenwinkel: $a$ zu $\\alpha$, $b$ zu $\\beta$.'],
      [r`\sin\alpha=\frac{h}{a}`, 'Im linken Teildreieck ist $b$ die Hypotenuse, nicht $a$.'],
      [r`h=\frac{\sin\alpha}{b}`, 'Beim Auflösen wird mit $b$ multipliziert.'],
    ],
    'Mit einer anderen Höhe folgt dasselbe für $c$ und $\\gamma$.',
    { env: { h: 4, [r`\alpha`]: 0.9, [r`\beta`]: 0.6, b: r`4/\sin 0.9`, a: r`4/\sin 0.6` }, fig: TRI(['b', 'a', 'c'], ['α', 'β']) },
  ),
);
put('m63-2', () =>
  T(
    'Beweise den Kosinussatz. Die Höhe $h$ teilt die Seite $b$. Das linke Stück heisst $x$.',
    '',
    [
      ['Linkes Teildreieck mit dem Winkel $\\gamma$', r`h=a\sin\gamma,\quad x=a\cos\gamma`],
      ['Rechtes Teildreieck: Satz des Pythagoras', 'c^2=h^2+(b-x)^2', { need: [] }],
      ['$h$ und $x$ einsetzen', r`c^2=(a\sin\gamma)^2+(b-a\cos\gamma)^2`],
      [
        'Die Klammern auflösen',
        r`c^2=a^2\sin^2\gamma+b^2-2ab\cos\gamma+a^2\cos^2\gamma`,
        { ask: ['$\\sin^2\\gamma+\\cos^2\\gamma=1$ verwenden', 'Die Wurzel ziehen'] },
      ],
      ['$a^2$ ausklammern', r`c^2=a^2(\sin^2\gamma+\cos^2\gamma)+b^2-2ab\cos\gamma`],
      ['$\\sin^2\\gamma+\\cos^2\\gamma=1$ verwenden', r`c^2=a^2+b^2-2ab\cos\gamma`],
    ],
    [
      [r`c^2=a^2+b^2+2ab\cos\gamma`, 'Das gemischte Glied kommt aus $(b-x)^2$ und ist negativ.'],
      ['c^2=h^2+b^2-x^2', '$(b-x)^2$ braucht die binomische Formel.'],
      ['c^2=h^2+b^2', 'Die Kathete des rechten Teildreiecks ist nur das Stück $b-x$.'],
    ],
    'Bei $\\gamma=90^\\circ$ ist der Kosinus null. Dann bleibt der Satz des Pythagoras übrig.',
    {
      env: {
        h: r`a\sin\gamma`,
        x: r`a\cos\gamma`,
        a: 5,
        b: 8,
        [r`\gamma`]: 0.93,
        c: r`|\begin{pmatrix}8-5\cos 0.93\\5\sin 0.93\end{pmatrix}|`,
      },
      fig: TRI(['a', 'c', 'b', 'x'], ['γ', '']),
    },
  ),
);
put('m63-2', () => {
  const [a, B, c, g] = R.pick([
      [3, 8, 7, 60],
      [5, 8, 7, 60],
      [7, 15, 13, 60],
      [8, 15, 13, 60],
      [5, 21, 19, 60],
      [3, 5, 7, 120],
      [7, 8, 13, 120],
      [5, 16, 19, 120],
    ]),
    k = R.int(1, 2),
    [x, y, z] = [a * k, B * k, c * k],
    cs = g === 60 ? 0.5 : -0.5;
  return T(
    `Im Dreieck sind $a=${x}$, $b=${y}$ und $\\gamma=${g}^\\circ$ gegeben. Berechne $c$.`,
    '',
    [
      ['Der Winkel $\\gamma$ liegt zwischen $a$ und $b$: Kosinussatz', r`c^2=a^2+b^2-2ab\cos\gamma`],
      ['Die Zahlen einsetzen', r`c^2=${x}^2+${y}^2-2\cdot ${x}\cdot ${y}\cdot\cos ${g}^\circ`],
      [`$\\cos ${g}^\\circ=${cs}$ verwenden`, `c^2=${x * x}+${y * y}-${2 * x * y}\\cdot ${b(cs)}`],
      ['Zusammenfassen', `c^2=${z * z}`],
      ['Die Wurzel ziehen', `c=${z}`],
    ],
    [
      [`c^2=${x * x + y * y}`, 'Das gilt nur bei einem rechten Winkel. Das Glied mit dem Kosinus fehlt.'],
      [
        `c^2=${x * x + y * y + 2 * x * y * cs}`,
        cs < 0 ? 'Der Kosinus ist negativ: Minus mal minus gibt plus.' : 'Das Glied mit dem Kosinus wird abgezogen.',
      ],
      [r`c^2=(${x}^2+${y}^2-2\cdot ${x}\cdot ${y})\cdot\cos ${g}^\circ`, 'Der Kosinus gehört nur zum letzten Glied. Punkt vor Strich.'],
    ],
    g === 60
      ? 'Bei einem spitzen Winkel ist $c$ kürzer als beim rechten Winkel.'
      : 'Bei einem stumpfen Winkel ist $c$ länger als beim rechten Winkel.',
    {
      env: {
        a: x,
        b: y,
        [r`\gamma`]: (g * Math.PI) / 180,
        c: r`|\begin{pmatrix}${y}-${x}\cos ${g}^\circ\\${x}\sin ${g}^\circ\end{pmatrix}|`,
      },
    },
  );
});

/* ================= vectors ================= */
put('m65-2 m67-1', () => {
  const a = [1, R.int(-4, 5, 0)],
    q = [R.int(-4, 5, 0), R.int(-4, 5, 0)],
    u = R.int(-4, 5, 0),
    s = R.int(-4, 5, 0),
    v = [0, 1].map((i) => u * a[i] + s * q[i]),
    k = q[1] - a[1] * q[0];
  return (
    Math.abs(k) > 1 &&
    v[0] &&
    T(
      `Schreibe $\\vec v$ als Linearkombination $r\\vec a+s\\vec b$. Bestimme $r$ und $s$.`,
      r`r${V(...a)}+s${V(...q)}=${V(...v)}`,
      [
        ['Die erste Zeile aufschreiben und nach $r$ auflösen', `r=${v[0]}${pl(-q[0], 's')}`],
        ['Die zweite Zeile aufschreiben', `${lin(a[1], 'r')}${pl(q[1], 's')}=${v[1]}`, { need: [] }],
        [
          '$r$ in die zweite Zeile einsetzen',
          `${a[1]}\\cdot(${v[0]}${pl(-q[0], 's')})${pl(q[1], 's')}=${v[1]}`,
          { ask: ['Die beiden Zeilen addieren', '$s$ gleich null setzen'] },
        ],
        ['Nach $s$ auflösen', `s=${s}`],
        ['$s$ in die erste Zeile einsetzen', `r=${v[0]}${plus(-q[0])}\\cdot ${b(s)}=${u}`],
      ],
      [
        [`r=${v[0]}${pl(q[0], 's')}`, 'Beim Hinüberbringen wechselt das Vorzeichen.'],
        [`${lin(a[1], 'r')}${pl(q[0], 's')}=${v[1]}`, 'In der zweiten Zeile stehen die zweiten Komponenten der Vektoren.'],
        [`s=${-s}`, 'Setze zur Probe in die zweite Zeile ein.'],
      ],
      `$r=${u}$ und $s=${s}$ sind die Koordinaten von $\\vec v$ bezüglich der Basis $\\vec a$, $\\vec b$.`,
      { env: { r: u, s } },
    )
  );
});
put('m65-2 m67-1', () => {
  const a = [1, R.int(-5, 5, 0)],
    q = [R.int(-5, 5, 0), R.int(-5, 5, 0)],
    k = q[1] - a[1] * q[0],
    x = V(...a),
    y = V(...q);
  return (
    Math.abs(k) > 1 &&
    T(
      'Zeige, dass die beiden Vektoren linear unabhängig sind.',
      r`r${x}+s${y}=\vec 0`,
      [
        ['Die erste Zeile nach $r$ auflösen', `r=${lin(-q[0], 's')}`],
        [
          'In die zweite Zeile einsetzen',
          `${a[1]}\\cdot(${lin(-q[0], 's')})${pl(q[1], 's')}=0`,
          { c: `${a[1]}r${plus(q[1])}s=${a[1]}(${-q[0]}s)${plus(q[1])}s`, ask: ['Die zweite Zeile verdoppeln', '$r=1$ einsetzen'] },
        ],
        ['Zusammenfassen', `${lin(k, 's')}=0`, { c: `${a[1]}r${plus(q[1])}s=${k}s` }],
        [`Durch ${k} teilen`, 's=0', { c: `${k}\\neq 0` }],
        ['Zurück in die erste Zeile: Es gibt nur diese eine Lösung', 'r=0', { c: `${k}\\neq 0` }],
      ],
      [
        [
          `${lin(q[1] + a[1] * q[0], 's')}=0`,
          `${a[1]} mal ${b(-q[0])} gibt ${-a[1] * q[0]}. Achte auf das Vorzeichen.`,
          `${a[1]}r${plus(q[1])}s=${q[1] + a[1] * q[0]}s`,
        ],
        [`r=${lin(q[0], 's')}`, 'Beim Hinüberbringen wechselt das Vorzeichen.'],
      ],
      'Nur $r=s=0$ gibt den Nullvektor. Genau das heisst linear unabhängig.',
      { env: { r: `${-q[0]}s` }, startC: [`r${plus(q[0])}s=0`] },
    )
  );
});
put('m68-1', () =>
  T(
    'Zeige: Der Schwerpunkt $S$ hat den Ortsvektor $\\frac{1}{3}(\\vec a+\\vec b+\\vec c)$. $M$ ist die Mitte von $BC$, und $S$ teilt die Strecke $AM$ im Verhältnis $2:1$.',
    r`\vec s=\vec a+\frac{2}{3}\overrightarrow{AM}`,
    [
      ['Der Ortsvektor der Seitenmitte $M$', r`\vec m=\frac{1}{2}(\vec b+\vec c)`],
      [
        'Verbindungsvektor: Spitze minus Fuss',
        r`\overrightarrow{AM}=\frac{1}{2}(\vec b+\vec c)-\vec a`,
        { ask: ['Verbindungsvektor: Fuss minus Spitze', 'Die Mitte zwischen $A$ und $M$ nehmen'] },
      ],
      ['In die erste Gleichung einsetzen', r`\vec s=\vec a+\frac{2}{3}\left(\frac{1}{2}(\vec b+\vec c)-\vec a\right)`],
      ['Die Klammer ausmultiplizieren', r`\vec s=\vec a+\frac{1}{3}(\vec b+\vec c)-\frac{2}{3}\vec a`],
      ['Zusammenfassen', r`\vec s=\frac{1}{3}(\vec a+\vec b+\vec c)`],
    ],
    [
      [r`\overrightarrow{AM}=\vec a-\frac{1}{2}(\vec b+\vec c)`, 'Das ist der Vektor von $M$ nach $A$, also die falsche Richtung.'],
      [r`\vec s=\frac{1}{2}(\vec a+\vec b+\vec c)`, 'Bei drei Punkten wird durch 3 geteilt.'],
      [r`\vec s=\vec a+\frac{1}{3}(\vec b+\vec c)-\vec a`, 'Auch $\\vec a$ in der Klammer wird mit $\\frac{2}{3}$ multipliziert.'],
    ],
    'Das Ergebnis ist in $A$, $B$ und $C$ gleich aufgebaut: Alle drei Seitenhalbierenden treffen sich in $S$.',
    {
      env: {
        [r`\vec a`]: [1, 2, -1],
        [r`\vec b`]: [4, -1, 3],
        [r`\vec c`]: [0, 5, 2],
        [r`\vec m`]: [2, 2, 2.5],
        [r`\overrightarrow{AM}`]: [1, 0, 3.5],
        [r`\vec s`]: r`\begin{pmatrix}5/3\\2\\4/3\end{pmatrix}`,
      },
    },
  ),
);
const some = (k, lo = -4, hi = 5, ...not) => Array.from({ length: k }, () => R.int(lo, hi, ...not));
const minus = (a, c) => a.map((x, i) => x - c[i]),
  dot = (a, c) => times(a, c),
  pt = (a) => `(${a.map((x) => (x < 0 ? `{${x}}` : x)).join('\\,|\\,')})`;
const terms = (a, op = '+') => a.map((x, i) => (i ? op : '') + x).join('');
put('m69-1 m70-1 m67-3', () => {
  const N = [
      [1, 2, 2],
      [2, 1, 2],
      [2, 3, 6],
      [6, 2, 3],
      [1, 4, 8],
      [4, 4, 7],
      [2, 2, 1],
      [4, 0, 3],
    ],
    a = R.shuffle(R.pick(N)).map((x) => x * R.pick([1, -1])),
    q = R.shuffle(R.pick(N)).map((x) => x * R.pick([1, -1])),
    s = dot(a, q),
    la = Math.hypot(...a),
    lb = Math.hypot(...q),
    w = rd((Math.acos(s / la / lb) * 180) / Math.PI, 1);
  return (
    s &&
    Math.abs(s) < la * lb * 0.95 &&
    T(
      'Berechne den Winkel $\\varphi$ zwischen den beiden Vektoren.',
      r`\vec a=${V(...a)},\quad\vec b=${V(...q)}`,
      [
        [
          'Skalarprodukt: Komponenten multiplizieren und addieren',
          r`\vec a\cdot\vec b=${terms(a.map((x, i) => `${b(x)}\\cdot ${b(q[i])}`))}=${s}`,
        ],
        ['Die beiden Längen berechnen', r`|\vec a|=${la},\quad|\vec b|=${lb}`, { need: [] }],
        [
          'Skalarprodukt durch das Produkt der Längen',
          r`\cos\varphi=\frac{${s}}{${la}\cdot ${lb}}`,
          { ask: ['Produkt der Längen durch das Skalarprodukt', 'Skalarprodukt mal das Produkt der Längen'] },
        ],
        ['Mit dem Arkuskosinus den Winkel bestimmen', r`\varphi\approx ${w}^\circ`],
      ],
      [
        [r`\cos\varphi=\frac{${la}\cdot ${lb}}{${s}}`, 'Zähler und Nenner sind vertauscht. Der Kosinus liegt immer zwischen $-1$ und $1$.'],
        [r`\cos\varphi=\frac{${s}}{${la}+${lb}}`, 'Die Längen werden multipliziert, nicht addiert.'],
        [
          r`\varphi\approx ${rd((Math.asin(s / la / lb) * 180) / Math.PI, 1)}^\circ`,
          'Zum Skalarprodukt gehört der Kosinus, nicht der Sinus.',
        ],
      ],
      s > 0 ? 'Positives Skalarprodukt: Der Winkel ist spitz.' : 'Negatives Skalarprodukt: Der Winkel ist stumpf.',
      { env: { [r`\vec a`]: a, [r`\vec b`]: q, [r`\varphi`]: r`\arccos\left(\frac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}\right)` } },
    )
  );
});
put('m71-1', () => {
  const a = some(3, -3, 4),
    q = some(3, -3, 4),
    n = cross(a, q),
    L = Math.hypot(...n);
  return (
    L > 2 &&
    L % 1 === 0 &&
    n.every(Boolean) &&
    T(
      'Berechne die Fläche des Dreiecks, das die beiden Vektoren aufspannen.',
      r`\vec a=${V(...a)},\quad\vec b=${V(...q)}`,
      [
        [
          'Das Kreuzprodukt aufschreiben',
          r`\vec a\times\vec b=${V(
            ...[
              [1, 2],
              [2, 0],
              [0, 1],
            ].map(([i, j]) => `${a[i]}\\cdot ${b(q[j])}-${b(a[j])}\\cdot ${b(q[i])}`),
          )}`,
        ],
        ['Die Komponenten ausrechnen', r`\vec a\times\vec b=${V(...n)}`],
        [
          'Seine Länge ist die Fläche des Parallelogramms',
          r`A_P=\sqrt{${terms(n.map((x) => `${b(x)}^2`))}}=${L}`,
          { ask: ['Seine Länge ist die Fläche des Dreiecks', 'Seine Länge ist der Umfang'] },
        ],
        ['Das Dreieck ist halb so gross', `A_D=${L / 2}`],
      ],
      [
        [r`\vec a\times\vec b=${V(n[0], -n[1], n[2])}`, 'Die mittlere Komponente hat das falsche Vorzeichen.'],
        [r`A_P=${terms(n.map((x) => b(x)))}=${n[0] + n[1] + n[2]}`, 'Die Länge ist die Wurzel aus der Summe der Quadrate.'],
        [`A_D=${2 * L}`, 'Das Dreieck ist die Hälfte des Parallelogramms, nicht das Doppelte.'],
      ],
      `Kontrolle: $${V(...n)}$ steht senkrecht auf beiden Vektoren.`,
      { env: { [r`\vec a`]: a, [r`\vec b`]: q, A_P: r`|\vec a\times\vec b|`, A_D: 'A_P/2' } },
    )
  );
});
put('m71-2', () => {
  const [A, B, C] = [some(2), some(2), some(2)],
    u = minus(B, A),
    v = minus(C, A),
    d = u[0] * v[1] - u[1] * v[0];
  return (
    Math.abs(d) > 3 &&
    u.every(Boolean) &&
    v.every(Boolean) &&
    T(
      `Berechne die Fläche des Dreiecks $A${pt(A)}$, $B${pt(B)}$, $C${pt(C)}$.`,
      '',
      [
        ['Den Vektor von $A$ nach $B$ bestimmen', r`\vec u=\overrightarrow{AB}=${V(...u)}`],
        ['Den Vektor von $A$ nach $C$ bestimmen', r`\vec v=\overrightarrow{AC}=${V(...v)}`, { need: [] }],
        ['Die Determinante $u_1v_2-u_2v_1$ ausrechnen', `${u[0]}\\cdot ${b(v[1])}-${b(u[1])}\\cdot ${b(v[0])}=${d}`],
        [
          'Halber Betrag der Determinante',
          r`A_D=\frac{1}{2}\cdot|{${d}}|=${Math.abs(d) / 2}`,
          { ask: ['Ganzer Betrag der Determinante', 'Quadratwurzel der Determinante'] },
        ],
      ],
      [
        [r`\vec u=\overrightarrow{AB}=${V(...B.map((x, i) => x + A[i]))}`, 'Spitze minus Fuss: Die Koordinaten werden abgezogen.'],
        [
          `${u[0]}\\cdot ${b(v[1])}+${b(u[1])}\\cdot ${b(v[0])}=${u[0] * v[1] + u[1] * v[0]}`,
          'In der Determinante steht ein Minus zwischen den Produkten.',
          `u_1v_2-u_2v_1=${u[0] * v[1] + u[1] * v[0]}`,
        ],
        [`A_D=${Math.abs(d)}`, 'Das ist das Parallelogramm. Das Dreieck ist halb so gross.'],
      ],
      'Das Vorzeichen der Determinante zeigt nur den Umlaufsinn. Die Fläche ist positiv.',
      {
        env: {
          [r`\overrightarrow{AB}`]: u,
          [r`\overrightarrow{AC}`]: v,
          [r`\vec u`]: u,
          [r`\vec v`]: v,
          u_1: u[0],
          u_2: u[1],
          v_1: v[0],
          v_2: v[1],
          A_D: `|${d}|/2`,
        },
      },
    )
  );
});
put('m73-2', () => {
  const p = some(2, -5, 6, 0),
    d = some(2, -5, 5, 0),
    n = [d[1], -d[0]],
    c = dot(n, p),
    L = `${lin(n[0])}${pl(n[1], 'y')}`;
  return (
    c &&
    gcd(...d) === 1 &&
    T(
      'Wandle die Parameterform in die Koordinatenform um.',
      r`g:\ \vec x=${V(...p)}+\lambda ${V(...d)}`,
      [
        ['Einen Normalenvektor bilden: Komponenten tauschen, ein Vorzeichen ändern', r`\vec n=${V(...n)}`],
        ['Normalenform aufstellen', r`${V(...n)}\cdot\left(\vec x-${V(...p)}\right)=0`],
        [
          'Das Skalarprodukt ausrechnen',
          `${L}-(${n[0]}\\cdot ${b(p[0])}${plus(n[1])}\\cdot ${b(p[1])})=0`,
          { ask: ['Das Kreuzprodukt ausrechnen', 'Nach $\\lambda$ auflösen'] },
        ],
        ['Die Zahl auf die rechte Seite bringen', `${L}=${c}`],
      ],
      [
        [r`\vec n=${V(d[1], d[0])}`, `Prüfe: Das Skalarprodukt mit dem Richtungsvektor ist nicht null.`, `${2 * d[0] * d[1]}=0`],
        [`${L}=${-c}`, 'Beim Hinüberbringen wechselt das Vorzeichen.'],
        [
          r`${V(...d)}\cdot\left(\vec x-${V(...p)}\right)=0`,
          'Hier steht der Richtungsvektor. Die Normalenform braucht den Normalenvektor.',
        ],
      ],
      `Setze zur Probe den Punkt $${pt(p)}$ ein.`,
      {
        startC: ['1=1'],
        env: { [r`\vec x`]: p.map((x, i) => x + 1.7 * d[i]), x: p[0] + 1.7 * d[0], y: p[1] + 1.7 * d[1], [r`\vec n`]: n },
      },
    )
  );
});
put('m74-1', () => {
  const m1 = R.int(-5, 6, 0),
    m2 = R.int(-5, 6, 0, m1),
    x = R.int(-6, 6, 0),
    y = R.int(-12, 12, 0),
    t1 = y - m1 * x,
    t2 = y - m2 * x;
  return (
    t1 &&
    t2 &&
    t1 !== t2 &&
    Math.abs(m1 - m2) > 1 &&
    T(
      'Bestimme den Schnittpunkt der beiden Geraden.',
      [`f(x)=${poly([m1, t1])}`, `g(x)=${poly([m2, t2])}`],
      [
        ['Die Steigungen vergleichen: Es gibt genau einen Schnittpunkt', `${m1}\\neq ${m2}`],
        ['Im Schnittpunkt sind die Funktionswerte gleich', `${poly([m1, t1])}=${poly([m2, t2])}`, { need: [] }],
        ['$x$ auf eine Seite, Zahlen auf die andere', `${m1 - m2}x=${t2 - t1}`, { need: [1] }],
        [`Durch ${m1 - m2} teilen`, `x_S=${x}`],
        ['In eine der Funktionen einsetzen', `y_S=f(${x})=${y}`, { ask: ['Beide Funktionswerte addieren', '$x=0$ einsetzen'] }],
      ],
      [
        [`${m1 + m2}x=${t2 - t1}`, `$${lin(m2)}$ wechselt beim Hinüberbringen das Vorzeichen.`],
        [`x_S=${-x}`, 'Achte beim Teilen auf das Vorzeichen.'],
        [`y_S=f(0)=${t1}`, 'Das ist der Schnittpunkt mit der y-Achse, nicht mit der anderen Geraden.'],
      ],
      `Der Schnittpunkt ist $S${pt([x, y])}$. Er liegt auf beiden Geraden.`,
      { fn: { f: poly([m1, t1]), g: poly([m2, t2]) }, startC: ['1=1'], env: { x, x_S: x, y_S: y } },
    )
  );
});
put('m74-2 m84-1', () => {
  const u = [1, R.int(-4, 5, 0)],
    v = some(2, -4, 5, 0),
    S = some(2, -6, 7),
    s = R.int(-4, 5, 0),
    t = R.int(-3, 4, 0),
    p = S.map((x, i) => x - s * u[i]),
    q = S.map((x, i) => x - t * v[i]),
    k = u[1] * v[0] - v[1],
    D = q[0] - p[0];
  return (
    Math.abs(k) > 1 &&
    D &&
    p[1] &&
    q[1] &&
    T(
      'Bestimme den Schnittpunkt der beiden Geraden.',
      [r`g:\ \vec x=${V(...p)}+s${V(...u)}`, r`h:\ \vec x=${V(...q)}+t${V(...v)}`],
      [
        ['Die beiden Geraden gleichsetzen', r`${V(...p)}+s${V(...u)}=${V(...q)}+t${V(...v)}`],
        ['Die erste Zeile nach $s$ auflösen', `s=${D}${pl(v[0], 't')}`],
        ['In die zweite Zeile einsetzen', `${p[1]}${plus(u[1])}\\cdot(${D}${pl(v[0], 't')})=${q[1]}${pl(v[1], 't')}`],
        ['Nach $t$ auflösen', `t=${t}`],
        [
          '$t$ in die Geradengleichung von $h$ einsetzen',
          r`\vec x_S=${V(...q)}${plus(t)}\cdot ${V(...v)}=${V(...S)}`,
          { ask: ['$t$ in die Geradengleichung von $g$ einsetzen', 'Beide Richtungsvektoren addieren'] },
        ],
      ],
      [
        [
          r`\vec x_S=${V(...p)}${plus(t)}\cdot ${V(...u)}=${V(...p.map((x, i) => x + t * u[i]))}`,
          '$t$ gehört zur Geraden $h$, nicht zu $g$.',
        ],
        [`s=${D}${pl(-v[0], 't')}`, `$${lin(v[0], 't')}$ steht schon rechts. Das Vorzeichen bleibt.`],
        [`t=${-t}`, 'Achte beim Teilen auf das Vorzeichen.'],
      ],
      `Kontrolle mit $s=${s}$ in $g$: Es kommt derselbe Punkt heraus.`,
      { startC: ['1=1'], env: { s, t, [r`\vec x_S`]: S } },
    )
  );
});
put('m73-1 m82-1', () => {
  const k = R.pick([2, 3, 3]),
    a = some(k, -5, 6),
    u = some(k, -4, 5, 0),
    l = R.int(-4, 5, 0),
    on = Math.random() < 0.6,
    off = on ? 0 : R.pick([1, -1, 2]) * u[k - 1],
    P = a.map((x, i) => x + l * u[i] + (i === k - 1 ? off : 0)),
    L = P.map((x, i) => (x - a[i]) / u[i]),
    z = ['ersten', 'zweiten', 'dritten'];
  return (
    L.every(Boolean) &&
    T(
      `Liegt der Punkt $P${pt(P)}$ auf der Geraden $g$?`,
      r`g:\ \vec x=${V(...a)}+\lambda ${V(...u)}`,
      [
        ['Den Punkt für $\\vec x$ einsetzen', r`${V(...P)}=${V(...a)}+\lambda ${V(...u)}`, { c: 0 }],
        ...L.map((x, i) => [
          `$\\lambda$ aus der ${z[i]} Zeile bestimmen`,
          r`${P[i]}=${a[i]}${pl(u[i], r`\lambda`)}\Rightarrow\lambda=${x}`,
          { need: [0], c: `(${P[i]}-${b(a[i])})/${b(u[i])}=${x}` },
        ]),
        [
          on ? 'In allen Zeilen ist $\\lambda$ gleich' : '$\\lambda$ ist nicht in allen Zeilen gleich',
          on ? 'P\\in g' : 'P\\notin g',
          { c: on ? L.map((x) => `${x}=${L[0]}`).join(',') : `${L[0]}\\neq ${L[k - 1]}` },
        ],
      ],
      [
        [
          on ? 'P\\notin g' : 'P\\in g',
          on
            ? 'Alle Zeilen geben dasselbe $\\lambda$. Also liegt der Punkt auf der Geraden.'
            : 'Es müsste ein einziges $\\lambda$ geben, das in allen Zeilen stimmt.',
          on ? `${L[0]}\\neq ${L[k - 1]}` : `${L[0]}=${L[k - 1]}`,
        ],
        [
          r`${P[0]}=${a[0]}${pl(u[0], r`\lambda`)}\Rightarrow\lambda=${rd((P[0] + a[0]) / u[0])}`,
          `Rechne nach: ${b(a[0])} wird auf beiden Seiten abgezogen.`,
          `(${P[0]}-${b(a[0])})/${b(u[0])}=${rd((P[0] + a[0]) / u[0])}`,
        ],
      ],
      on
        ? `Man erreicht $P$ von $A$ aus mit dem ${b(l)}-Fachen des Richtungsvektors.`
        : 'Schon eine unpassende Zeile genügt: Der Punkt liegt nicht auf der Geraden.',
      { startC: ['1=1'] },
    )
  );
});
put('m75-1', () => {
  const m1 = R.int(-4, 5, 0),
    m2 = R.int(-4, 5, 0, m1),
    z = m1 - m2,
    n = 1 + m1 * m2,
    t1 = R.int(-5, 5, 0),
    t2 = R.int(-5, 5, 0),
    w = rd((Math.atan(Math.abs(z / n)) * 180) / Math.PI, 1);
  return (
    n &&
    Math.abs(z) > 1 &&
    Math.abs(n) > 1 &&
    T(
      'Bestimme den Schnittwinkel $\\alpha$ der beiden Geraden.',
      [`y=${poly([m1, t1])}`, `y=${poly([m2, t2])}`],
      [
        ['Die Steigungen ablesen', `m_1=${m1},\\quad m_2=${m2}`],
        ['In die Formel für $\\tan\\alpha$ einsetzen', r`\tan\alpha=\left|\frac{${m1}-${b(m2)}}{1${plus(m1)}\cdot ${b(m2)}}\right|`],
        ['Zähler und Nenner ausrechnen', r`\tan\alpha=\left|\frac{${z}}{${n}}\right|`],
        ['Den Arkustangens nehmen', r`\alpha\approx ${w}^\circ`, { ask: ['Den Arkuskosinus nehmen', 'Den Kehrwert nehmen'] }],
      ],
      [
        [r`\tan\alpha=${b(m1)}-${b(m2)}`, 'Die Differenz der Steigungen muss noch durch $1+m_1m_2$ geteilt werden.'],
        [r`\tan\alpha=\left|\frac{${z}}{${1 - m1 * m2}}\right|`, 'Im Nenner steht $1+m_1m_2$.'],
        [r`\tan\alpha=\left|\frac{${n}}{${z}}\right|`, 'Zähler und Nenner sind vertauscht.'],
      ],
      'Der Betrag sorgt dafür, dass der spitze Winkel herauskommt.',
      {
        startC: ['1=1'],
        env: {
          m_1: m1,
          m_2: m2,
          [r`\alpha`]: r`|\arctan(${m1})-\arctan(${m2})|`.replace(/^(.*)$/, (s) =>
            Math.abs(Math.atan(m1) - Math.atan(m2)) > Math.PI / 2 ? r`\pi-${s}` : s,
          ),
        },
      },
    )
  );
});
put('m75-2', () => {
  const [n1, n2, L] = R.pick([
      [3, 4, 5],
      [4, 3, 5],
      [5, 12, 13],
      [12, 5, 13],
      [8, 6, 10],
      [6, 8, 10],
      [8, 15, 17],
    ]),
    a = n1,
    B = n2 * R.pick([1, -1]),
    [x, y] = some(2, -5, 6, 0),
    d = R.int(1, 5),
    s = R.pick([1, -1]),
    c = s * d * L - a * x - B * y;
  return (
    c &&
    T(
      `Berechne den Abstand $d$ des Punktes $Q${pt([x, y])}$ von der Geraden $g$.`,
      `g:\\ ${a}x${pl(B, 'y')}${plus(c)}=0`,
      [
        ['Die Länge des Normalenvektors berechnen', r`|\vec n|=\sqrt{${a}^2+${b(B)}^2}=${L}`],
        ['Den Punkt in die Geradengleichung einsetzen', `${a}\\cdot ${b(x)}${plus(B)}\\cdot ${b(y)}${plus(c)}=${s * d * L}`, { need: [] }],
        [
          'Betrag nehmen und durch die Länge des Normalenvektors teilen',
          r`d=\frac{|{${s * d * L}}|}{${L}}`,
          { ask: ['Mit der Länge des Normalenvektors multiplizieren', 'Die Wurzel ziehen'] },
        ],
        ['Ausrechnen', `d=${d}`],
      ],
      [
        [`d=${d * L}`, 'So viel gibt das Einsetzen. Es muss noch durch die Länge des Normalenvektors geteilt werden.'],
        [r`|\vec n|=${a}+${Math.abs(B)}=${a + Math.abs(B)}`, 'Die Länge kommt aus dem Satz des Pythagoras.'],
        ['d=0', 'Null wäre der Abstand nur, wenn $Q$ auf $g$ liegt. Das Einsetzen gibt aber nicht null.'],
      ],
      'Das ist die Hessesche Normalenform: Der Betrag macht den Abstand positiv.',
      {
        startC: ['1=1'],
        env: { [r`\vec n`]: [a, B], d: r`\frac{|${a}\cdot ${b(x)}${plus(B)}\cdot ${b(y)}${plus(c)}|}{\sqrt{${a * a + B * B}}}` },
      },
    )
  );
});
put('m76-1', () => {
  const p = R.int(-6, 6, 0),
    q = R.int(-6, 6, 0),
    rr = R.int(2, 9),
    c = p * p + q * q - rr * rr,
    K = (v, m) => `(${v}${plus(-m)})^2`;
  return (
    c &&
    T(
      'Bestimme Mittelpunkt und Radius des Kreises.',
      `x^2+y^2${pl(-2 * p, 'x')}${pl(-2 * q, 'y')}${plus(c)}=0`,
      [
        ['Nach $x$ und $y$ ordnen, die Zahl nach rechts', `x^2${pl(-2 * p, 'x')}+y^2${pl(-2 * q, 'y')}=${-c}`],
        [
          `Quadratisch ergänzen: auf beiden Seiten ${p * p} und ${q * q} addieren`,
          `x^2${pl(-2 * p, 'x')}+${p * p}+y^2${pl(-2 * q, 'y')}+${q * q}=${rr * rr}`,
        ],
        [
          'Als Quadrate von Klammern schreiben',
          `${K('x', p)}+${K('y', q)}=${rr * rr}`,
          { ask: ['Die Klammern ausmultiplizieren', 'Die Wurzel ziehen'] },
        ],
        ['Mittelpunkt und Radius ablesen', `x_M=${p},\\quad y_M=${q},\\quad r=${rr}`],
      ],
      [
        [`x_M=${-p},\\quad y_M=${-q},\\quad r=${rr}`, 'In der Klammer steht $x-x_M$. Das Vorzeichen dreht sich beim Ablesen.'],
        [`${K('x', p)}+${K('y', q)}=${-c}`, 'Die Ergänzungen müssen auch rechts dazu.'],
        [`${K('x', 2 * p)}+${K('y', 2 * q)}=${rr * rr}`, 'In die Klammer kommt die Hälfte der Zahl vor $x$ und vor $y$.'],
      ],
      'Rechts steht $r^2$. Für den Radius musst du noch die Wurzel ziehen.',
      { env: { x: p + rr * 0.6, y: q + rr * 0.8, x_M: p, y_M: q, r: rr } },
    )
  );
});
put('m76-2', () => {
  const m = some(2, -5, 5, 0),
    [u, v, L] = R.pick([
      [3, 4, 5],
      [4, 3, 5],
      [6, 8, 10],
      [5, 12, 13],
      [12, 5, 13],
    ]),
    w = [u * R.pick([1, -1]), v * R.pick([1, -1])],
    B = m.map((x, i) => x + w[i]),
    c = L * L + dot(w, m);
  return (
    c &&
    B.every(Boolean) &&
    T(
      `Bestimme die Tangente an den Kreis im Punkt $B${pt(B)}$.`,
      `(x${plus(-m[0])})^2+(y${plus(-m[1])})^2=${L * L}`,
      [
        ['Mittelpunkt und Radius ablesen', `x_M=${m[0]},\\quad y_M=${m[1]},\\quad r=${L}`],
        ['Den Vektor vom Mittelpunkt zum Berührpunkt bestimmen', r`\overrightarrow{MB}=${V(...w)}`],
        ['In die Tangentengleichung einsetzen', `${w[0]}(x${plus(-m[0])})${plus(w[1])}(y${plus(-m[1])})=${L * L}`],
        ['Ausmultiplizieren und zusammenfassen', `${w[0]}x${pl(w[1], 'y')}=${c}`, { ask: ['Quadratisch ergänzen', 'Die Wurzel ziehen'] }],
      ],
      [
        [`${w[0]}(x${plus(-m[0])})${plus(w[1])}(y${plus(-m[1])})=${L}`, 'Rechts steht $r^2$, nicht $r$.'],
        [r`\overrightarrow{MB}=${V(...w.map((x) => -x))}`, 'Das ist der Vektor von $B$ nach $M$.'],
        [`${w[0]}x${pl(w[1], 'y')}=${L * L}`, 'Beim Ausmultiplizieren entstehen noch Zahlen. Bring sie nach rechts.'],
      ],
      'Der Vektor $\\overrightarrow{MB}$ steht senkrecht auf der Tangente.',
      { startC: ['1=1'], env: { x_M: m[0], y_M: m[1], r: L, [r`\overrightarrow{MB}`]: w, x: B[0] - 1.3 * w[1], y: B[1] + 1.3 * w[0] } },
    )
  );
});
put('m77-1', () => {
  const [rr, pts] = R.pick([
      [
        5,
        [
          [3, 4],
          [4, 3],
          [5, 0],
          [0, 5],
        ],
      ],
      [
        10,
        [
          [6, 8],
          [8, 6],
          [10, 0],
          [0, 10],
        ],
      ],
      [
        13,
        [
          [5, 12],
          [12, 5],
          [13, 0],
          [0, 13],
        ],
      ],
    ]),
    P = R.pick(pts).map((x) => x * R.pick([1, -1])),
    Q = R.pick(pts).map((x) => x * R.pick([1, -1])),
    m = (Q[1] - P[1]) / (Q[0] - P[0]),
    q = P[1] - m * P[0],
    k = 1 + m * m,
    S = P[0] + Q[0],
    C = P[0] * Q[0];
  return (
    Number.isInteger(m) &&
    m &&
    q &&
    S &&
    C &&
    P[1] &&
    Q[1] &&
    T(
      'Bestimme die Schnittpunkte von Gerade und Kreis.',
      [`x^2+y^2=${rr * rr}`, `y=${poly([m, q])}`],
      [
        ['Die Gerade in die Kreisgleichung einsetzen', `x^2+(${poly([m, q])})^2=${rr * rr}`],
        ['Die Klammer auflösen und alles nach links bringen', `${poly([k, 2 * m * q, q * q - rr * rr])}=0`],
        [`Durch ${k} teilen`, `${poly([1, -S, C])}=0`],
        ['Die quadratische Gleichung lösen', `x=${P[0]}${oder}x=${Q[0]}`],
        [
          'Beide Werte in die Geradengleichung einsetzen',
          `y=${P[1]}${oder}y=${Q[1]}`,
          { ask: ['Nur den grösseren Wert einsetzen', 'Die Werte in die Ableitung einsetzen'] },
        ],
      ],
      [
        [`x^2+${m === 1 || m === -1 ? '' : m * m}x^2+${q * q}=${rr * rr}`, 'Beim Quadrieren der Klammer fehlt das gemischte Glied.'],
        [`x=${-P[0]}${oder}x=${-Q[0]}`, 'Achte auf die Vorzeichen: Setze zur Probe ein.'],
        [
          `x^2+${poly([m, q]).replace(/^-/, '(-')}${m < 0 ? ')' : ''}=${rr * rr}`,
          '$y$ steht im Quadrat, also wird auch die Klammer quadriert.',
        ],
      ],
      `Die Schnittpunkte sind $${pt(P)}$ und $${pt(Q)}$.`,
      { root: 'x', env: { y: poly([m, q]) } },
    )
  );
});
put('m77-2', () => {
  const [y, a, r1, c, r2] = R.pick([
      [4, 3, 5, 3, 5],
      [12, 5, 13, 9, 15],
      [12, 9, 15, 5, 13],
      [12, 9, 15, 16, 20],
      [12, 16, 20, 5, 13],
      [8, 6, 10, 15, 17],
      [8, 15, 17, 6, 10],
      [15, 8, 17, 20, 25],
    ]),
    d = a + c;
  return T(
    'Bestimme die Schnittpunkte der beiden Kreise.',
    [`x^2+y^2=${r1 * r1}`, `(x-${d})^2+y^2=${r2 * r2}`],
    [
      ['Die zweite Klammer ausmultiplizieren', `x^2-${2 * d}x+${d * d}+y^2=${r2 * r2}`],
      [
        'Die Gleichungen voneinander abziehen: Die Quadrate fallen weg',
        `${2 * d}x-${d * d}=${r1 * r1 - r2 * r2}`,
        { ask: ['Die Gleichungen addieren: Die Quadrate fallen weg', 'Quadratisch ergänzen'] },
      ],
      ['Nach $x$ auflösen', `x=${a}`],
      ['In die erste Kreisgleichung einsetzen', `y^2=${r1 * r1}-${a}^2=${y * y}`],
      ['Die Wurzel ziehen, mit beiden Vorzeichen', `y=${y}${oder}y=-${y}`],
    ],
    [
      [`x^2+${d * d}+y^2=${r2 * r2}`, `Beim Ausmultiplizieren fehlt das gemischte Glied $-${2 * d}x$.`],
      [`y^2=${r1 * r1}+${a}^2=${r1 * r1 + a * a}`, `$x^2$ wechselt beim Hinüberbringen das Vorzeichen.`],
      [`x=${r1 + r2}`, 'Die Radien darf man nicht einfach addieren.'],
    ],
    `Die Schnittpunkte $${pt([a, y])}$ und $${pt([a, -y])}$ liegen symmetrisch zur Verbindung der Mittelpunkte.`,
    { env: { x: a, y } },
  );
});
put('m82-2', () => {
  const [A, B, C] = [some(3, -4, 6), some(3, -4, 6), some(3, -4, 6)],
    u = minus(B, A),
    v = minus(C, A);
  return (
    Math.hypot(...cross(u, v)) > 1 &&
    u.every(Boolean) &&
    v.every(Boolean) &&
    u.join() !== v.join() &&
    T(
      `Stelle die Ebene durch $A${pt(A)}$, $B${pt(B)}$ und $C${pt(C)}$ in Parameterform auf. $A$ ist der Stützpunkt.`,
      '',
      [
        ['Den Stützvektor aufschreiben', r`\vec p=\overrightarrow{OA}=${V(...A)}`],
        ['Erster Spannvektor: von $A$ nach $B$', r`\vec u=\overrightarrow{AB}=${V(...u)}`, { need: [] }],
        ['Zweiter Spannvektor: von $A$ nach $C$', r`\vec v=\overrightarrow{AC}=${V(...v)}`, { need: [] }],
        ['Prüfen: Die Spannvektoren sind nicht parallel', r`\vec u\times\vec v\neq\vec 0`, { need: [1, 2] }],
        ['Alles in die Parameterform einsetzen', r`\vec x=${V(...A)}+s${V(...u)}+t${V(...v)}`],
      ],
      [
        [
          r`\vec x=${V(...A)}+s${V(...B)}+t${V(...C)}`,
          'Als Spannvektoren braucht es die Verbindungsvektoren, nicht die Ortsvektoren von $B$ und $C$.',
        ],
        [r`\vec u=\overrightarrow{AB}=${V(...B.map((x, i) => x + A[i]))}`, 'Spitze minus Fuss: Die Koordinaten werden abgezogen.'],
        [r`\vec v=\overrightarrow{AC}=${V(...v.map((x) => -x))}`, 'Das ist der Vektor von $C$ nach $A$.'],
      ],
      'Für $s=1$, $t=0$ kommt man zu $B$, für $s=0$, $t=1$ zu $C$.',
      {
        env: {
          [r`\overrightarrow{OA}`]: A,
          [r`\overrightarrow{AB}`]: u,
          [r`\overrightarrow{AC}`]: v,
          [r`\vec p`]: A,
          [r`\vec u`]: u,
          [r`\vec v`]: v,
          [r`\vec 0`]: [0, 0, 0],
          s: 0.7,
          t: -1.3,
          [r`\vec x`]: A.map((x, i) => x + 0.7 * u[i] - 1.3 * v[i]),
        },
      },
    )
  );
});
put('m84-2', () => {
  const p = some(3, -3, 4),
    a = R.int(-3, 4, 0),
    c = R.int(-3, 4, 0),
    u = some(3, -3, 4, 0),
    s = R.int(-3, 4, 0),
    t = R.int(-3, 3),
    w = R.int(-3, 3),
    S = [p[0] + t, p[1] + w, p[2] + a * t + c * w],
    q = S.map((x, i) => x - s * u[i]),
    D = minus(q, p),
    k = u[2] - a * u[0] - c * u[1];
  return (
    Math.abs(k) > 1 &&
    D[0] &&
    D[1] &&
    T(
      'Bestimme den Durchstosspunkt der Geraden $g$ durch die Ebene $E$.',
      [r`E:\ \vec x=${V(...p)}+t${V(1, 0, a)}+r${V(0, 1, c)}`, r`g:\ \vec x=${V(...q)}+s${V(...u)}`],
      [
        ['Gleichsetzen, dann die erste Zeile nach $t$ auflösen', `t=${D[0]}${pl(u[0], 's')}`],
        ['Die zweite Zeile nach $r$ auflösen', `r=${D[1]}${pl(u[1], 's')}`, { need: [] }],
        [
          'Beides in die dritte Zeile einsetzen',
          `${p[2]}${pl(a, '')}(${D[0]}${pl(u[0], 's')})${pl(c, '')}(${D[1]}${pl(u[1], 's')})=${q[2]}${pl(u[2], 's')}`,
        ],
        ['Nach $s$ auflösen', `s=${s}`],
        [
          '$s$ in die Geradengleichung einsetzen',
          r`\vec x_S=${V(...S)}`,
          { ask: ['$s$ in die Ebenengleichung einsetzen', 'Die Spannvektoren addieren'] },
        ],
      ],
      [
        [`t=${D[0]}${pl(-u[0], 's')}`, 'Der Term mit $s$ steht schon auf der rechten Seite. Sein Vorzeichen bleibt.'],
        [`s=${-s}`, 'Achte beim Teilen auf das Vorzeichen.'],
        [r`\vec x_S=${V(...u.map((x) => x * s))}`, 'Der Stützvektor der Geraden fehlt.'],
      ],
      `Kontrolle mit $t=${t}$ und $r=${w}$ in der Ebene: Es kommt derselbe Punkt heraus.`,
      { startC: ['1=1'], env: { s, t, r: w, [r`\vec x_S`]: S } },
    )
  );
});

/* ================= probability and statistics ================= */
put('m98-2 s43-2', () => {
  const d = R.shuffle(
      R.pick([
        [3, -1, -1, -1],
        [6, -2, -2, -2],
        [2, -2, 2, -2, 0],
        [3, -2, -1, -1, 1],
        [3, 3, -3, -3, 0],
        [5, -1, -1, -3, 0],
        [4, -3, -3, 1, 1],
        [6, -4, -2, -2, 2],
      ]),
    ).map((k, i, l) => k * (l[0] > 0 ? 1 : -1)),
    n = d.length,
    m = R.int(7, 20),
    x = d.map((k) => m + k),
    Q = d.reduce((a, c) => a + c * c, 0),
    s = Math.sqrt(Q / (n - 1));
  return T(
    'Berechne die Standardabweichung $s$ der Stichprobe.',
    `~Werte: $${x.join(';\\;')}$`,
    [
      ['Den Mittelwert berechnen', r`\bar x=\frac{${x.join('+')}}{${n}}=${m}`],
      ['Die Abweichungen vom Mittelwert bestimmen', `~$${d.join(';\\;')}$`, { c: `\\bar x=${m}` }],
      [
        'Die Abweichungen quadrieren und addieren',
        `${d.map((k) => k * k).join('+')}=${Q}`,
        { ask: ['Die Abweichungen addieren und quadrieren', 'Die Beträge der Abweichungen addieren'] },
      ],
      [`Durch $n-1=${n - 1}$ teilen: Varianz der Stichprobe`, r`s^2=\frac{${Q}}{${n - 1}}=${Q / (n - 1)}`],
      ['Die Wurzel ziehen', `s=${s}`],
    ],
    [
      [r`s^2=\frac{${Q}}{${n}}=${rd(Q / n)}`, `Bei einer Stichprobe wird durch $n-1$ geteilt, nicht durch $n$.`],
      [`${d.map((k) => b(k)).join('+')}=0`, 'Die Summe der Abweichungen ist immer null. Darum wird zuerst quadriert.', 0],
      [`s=${Q / (n - 1)}`, 'Das ist die Varianz. Es fehlt noch die Wurzel.'],
    ],
    'Die Standardabweichung hat dieselbe Einheit wie die Werte.',
    { startC: ['1=1'], env: { [r`\bar x`]: r`\frac{1}{${n}}\sum x_i`, s: r`\sqrt{\frac{1}{${n - 1}}\sum (x_i-${m})^2}` }, list: { x } },
  );
});
put('m98-2 s43-2', () =>
  T(
    'Beweise den Verschiebungssatz für die Varianz.',
    r`\tilde s^2=\frac{1}{n}\sum(x_i-\bar x)^2`,
    [
      ['Die Klammer mit der binomischen Formel auflösen', r`\tilde s^2=\frac{1}{n}\sum(x_i^2-2\bar x x_i+\bar x^2)`],
      [
        'Die Summe aufteilen, gemeinsame Faktoren davor',
        r`\tilde s^2=\frac{1}{n}\sum x_i^2-2\bar x\cdot\frac{1}{n}\sum x_i+\bar x^2`,
        { ask: ['Die Summe quadrieren', 'Die Wurzel ziehen'] },
      ],
      ['$\\frac{1}{n}\\sum x_i$ ist der Mittelwert $\\bar x$', r`\tilde s^2=\frac{1}{n}\sum x_i^2-2\bar x\cdot\bar x+\bar x^2`],
      ['Zusammenfassen', r`\tilde s^2=\frac{1}{n}\sum x_i^2-\bar x^2`],
    ],
    [
      [r`\tilde s^2=\frac{1}{n}\sum(x_i^2-\bar x^2)^2`, 'Die binomische Formel macht aus der Klammer drei Glieder ohne Quadrat aussen.'],
      [r`\tilde s^2=\frac{1}{n}\sum x_i^2+\bar x^2`, '$-2\\bar x^2+\\bar x^2=-\\bar x^2$: Das Minus bleibt.'],
      [r`\tilde s^2=\frac{1}{n}\sum x_i-\bar x^2`, 'Zuerst werden die Werte quadriert, dann wird gemittelt.'],
    ],
    'Mittelwert der Quadrate minus Quadrat des Mittelwerts: So rechnest du schneller.',
    { env: { n: 4, [r`\bar x`]: 4.5, [r`\tilde s`]: r`\sqrt{7.25}` }, list: { x: [1, 3, 6, 8] } },
  ),
);
put('m102-1', () => {
  const n = R.int(2, 8),
    [q, g] = R.pick([
      ['mindestens eine Sechs', 6],
      ['mindestens eine Eins', 6],
    ]),
    P = 1 - (5 / 6) ** n,
    B = r`\bar A`;
  return T(
    `Ein Würfel wird ${n}-mal geworfen. Wie wahrscheinlich ist «${q}» (Ereignis $A$)?`,
    '',
    [
      ['Das Gegenereignis verwenden', `P(A)=1-P(${B})`],
      [`Ein einzelner Wurf zeigt ${q.includes('Sechs') ? 'keine Sechs' : 'keine Eins'}`, r`p=1-\frac{1}{${g}}=\frac{5}{6}`, { need: [] }],
      [
        `Alle ${n} Würfe hintereinander: multiplizieren`,
        `P(${B})=\\left(\\frac{5}{6}\\right)^${n}`,
        { need: [1], ask: [`Alle ${n} Würfe hintereinander: addieren`, 'Mit der Gegenwahrscheinlichkeit dividieren'] },
      ],
      ['In die erste Formel einsetzen', `P(A)=1-\\left(\\frac{5}{6}\\right)^${n}`],
      ['Ausrechnen', `P(A)\\approx ${rd(P, 3)}`],
    ],
    [
      [
        r`P(A)=${n}\cdot\frac{1}{6}`,
        'Wahrscheinlichkeiten von Würfen darf man nicht einfach addieren. Bei 7 Würfen käme mehr als 1 heraus.',
      ],
      [`P(${B})=\\left(\\frac{1}{6}\\right)^${n}`, `Das ist die Wahrscheinlichkeit, dass alle ${n} Würfe treffen.`],
      [`P(A)=\\left(\\frac{5}{6}\\right)^${n}`, 'Das ist die Wahrscheinlichkeit des Gegenereignisses.'],
    ],
    'Bei «mindestens ein …» ist das Gegenereignis fast immer der kürzere Weg.',
    { env: { 'P(A)': `1-(\\frac{5}{6})^${n}`, 'P(\\bar A)': `(\\frac{5}{6})^${n}`, p: '5/6' } },
  );
});
put('m102-1 m17-2', () => {
  const [z, g, what] = R.pick([
      [1, 6, 'Würfel, Sechs'],
      [1, 4, 'Glücksrad mit 4 gleichen Feldern'],
      [1, 5, 'Glücksrad mit 5 gleichen Feldern'],
      [1, 10, 'Glücksrad mit 10 gleichen Feldern'],
    ]),
    p = R.pick([80, 90, 95, 99]),
    q = (g - z) / g,
    x = Math.log(1 - p / 100) / Math.log(q),
    N = Math.ceil(x),
    f = r`\left(\frac{${g - z}}{${g}}\right)`,
    rest = num(1 - p / 100);
  return (
    x % 1 > 0.05 &&
    x % 1 < 0.97 &&
    T(
      `${what}: Ein Treffer hat die Wahrscheinlichkeit $\\frac{${z}}{${g}}$. Wie oft muss man es mindestens versuchen, damit mit ${p} % Wahrscheinlichkeit mindestens ein Treffer dabei ist?`,
      '',
      [
        ['Mit dem Gegenereignis «kein Treffer» ansetzen', `1-${f}^n\\ge ${p / 100}`],
        ['Umstellen', `${f}^n\\le ${rd(1 - p / 100)}`],
        ['Auf beiden Seiten $\\ln$ anwenden', `n\\cdot\\ln${f}\\le\\ln(${rd(1 - p / 100)})`],
        [
          'Durch eine negative Zahl teilen: Das Zeichen dreht sich',
          r`n\ge\frac{\ln(${rd(1 - p / 100)})}{\ln${f}}\approx ${rd(x)}`,
          { ask: ['Durch eine positive Zahl teilen: Das Zeichen bleibt', 'Den Logarithmus ableiten'] },
        ],
        ['Auf die nächste ganze Zahl aufrunden', `n=${N}`],
      ],
      [
        [`n\\le ${rd(x)}`, `$\\ln${f}$ ist negativ. Beim Teilen dreht sich das Zeichen.`],
        [`n=${N - 1}`, `Mit ${N - 1} Versuchen werden ${p} % noch nicht erreicht. Hier wird immer aufgerundet.`],
        [
          `${f}^n\\le ${p / 100}`,
          `${p} % gehört zu «mindestens ein Treffer». Für «kein Treffer» bleiben ${rest}.`,
          `${f}^{${N - 1}}\\le ${rd(1 - p / 100)}`,
        ],
      ],
      'Der Logarithmus einer Zahl unter 1 ist negativ. Darum dreht sich das Zeichen.',
      { env: { n: N } },
    )
  );
});
put('m102-2', () =>
  T(
    '$A$ und $B$ sind unabhängig. Zeige, dass dann auch $A$ und $\\bar B$ unabhängig sind.',
    r`P(A\cap B)=P(A)\cdot P(B)`,
    [
      ['$A$ zerfällt in zwei Teile: mit $B$ und ohne $B$', r`P(A)=P(A\cap B)+P(A\cap\bar B)`],
      ['Nach dem gesuchten Teil auflösen', r`P(A\cap\bar B)=P(A)-P(A\cap B)`],
      [
        'Die Unabhängigkeit von $A$ und $B$ einsetzen',
        r`P(A\cap\bar B)=P(A)-P(A)\cdot P(B)`,
        { ask: ['Das Gegenereignis von $A$ einsetzen', 'Durch $P(B)$ teilen'] },
      ],
      ['$P(A)$ ausklammern', r`P(A\cap\bar B)=P(A)\cdot(1-P(B))`],
      ['Das Gegenereignis von $B$ erkennen', r`P(A\cap\bar B)=P(A)\cdot P(\bar B)`],
    ],
    [
      [r`P(A\cap\bar B)=P(A)-P(B)`, 'Abgezogen wird nur der Teil von $B$, der in $A$ liegt.'],
      [r`P(A)=P(A\cap B)\cdot P(A\cap\bar B)`, 'Die beiden Teile überschneiden sich nicht. Ihre Wahrscheinlichkeiten werden addiert.'],
      [r`P(A\cap\bar B)=P(A)+P(\bar B)`, 'Unabhängig heisst: Produkt, nicht Summe.'],
    ],
    'Genauso folgt es für $\\bar A$ und $B$ und für $\\bar A$ und $\\bar B$.',
    { env: { 'P(A)': 0.6, 'P(B)': 0.3, 'P(\\bar B)': 0.7, 'P(A\\cap B)': 0.18, 'P(A\\cap\\bar B)': 0.42 } },
  ),
);
put('m104-1', () => {
  const [A, An] = R.pick([
      [[2, 4, 6], 'gerade Zahl'],
      [[1, 3, 5], 'ungerade Zahl'],
      [[2, 3, 5], 'Primzahl'],
      [[1, 2, 3, 4], 'kleiner als 5'],
      [[5, 6], 'grösser als 4'],
    ]),
    [B, Bn] = R.pick([
      [[4, 5, 6], 'grösser als 3'],
      [[1, 2, 3, 4], 'kleiner als 5'],
      [[1, 2, 3], 'kleiner als 4'],
      [[3, 4, 5, 6], 'grösser als 2'],
      [[2, 4, 6], 'gerade Zahl'],
    ]),
    S = A.filter((x) => B.includes(x)),
    c = r`\cap`;
  return (
    S.length &&
    S.length < B.length &&
    S.length < A.length &&
    A.length !== B.length &&
    T(
      `Ein Würfel zeigt ein Ergebnis aus $B$: «${Bn}». Wie wahrscheinlich ist dann $A$: «${An}»?`,
      '',
      [
        ['Die Wahrscheinlichkeit der Bedingung $B$', `P(B)=\\frac{${B.length}}{6}`],
        [`Was in $A$ und in $B$ liegt: ${S.join(', ')}`, `P(A${c} B)=\\frac{${S.length}}{6}`, { need: [] }],
        [
          'Durch die Wahrscheinlichkeit der Bedingung teilen',
          `P_B(A)=\\frac{${S.length}}{6}:\\frac{${B.length}}{6}`,
          { ask: ['Mit der Wahrscheinlichkeit der Bedingung multiplizieren', 'Durch $P(A)$ teilen'] },
        ],
        ['Kürzen', `P_B(A)=${fr(S.length, B.length)}`],
      ],
      [
        [`P_B(A)=\\frac{${S.length}}{6}:\\frac{${A.length}}{6}`, 'Geteilt wird durch die Bedingung $B$, nicht durch $A$.'],
        [`P_B(A)=\\frac{${S.length}}{6}\\cdot\\frac{${B.length}}{6}`, 'Die Bedingung verkleinert die Möglichkeiten. Darum wird geteilt.'],
        [`P(A${c} B)=\\frac{${new Set([...A, ...B]).size}}{6}`, 'Gezählt werden nur Zahlen, die in beiden Ereignissen liegen.'],
      ],
      `Abzählen gibt dasselbe: ${S.length} von ${B.length} Zahlen aus $B$ gehören zu $A$.`,
      { env: { 'P(A)': A.length / 6, 'P(B)': B.length / 6, 'P(A\\cap B)': S.length / 6, 'P_B(A)': S.length / B.length } },
    )
  );
});
put('m104-2 m104-1', () => {
  const k = R.pick([1, 2, 5, 10]) / 100,
    s = R.pick([80, 90, 95]) / 100,
    f = R.pick([2, 5, 10]) / 100,
    t = rd(k * s + (1 - k) * f, 5),
    P = (k * s) / t,
    B = r`\bar K`,
    show4 = (x) => rd(x, 4);
  return T(
    `Von allen Personen sind ${num(100 * k)} % krank ($K$). Ein Test ist bei Kranken zu ${num(100 * s)} % positiv ($T$), bei Gesunden zu ${num(100 * f)} %. Eine Person ist positiv. Wie wahrscheinlich ist sie krank?`,
    '',
    [
      ['Pfad «krank und positiv»', `P(K\\cap T)=${k}\\cdot ${s}=${show4(k * s)}`],
      ['Pfad «gesund und positiv»', `P(${B}\\cap T)=${rd(1 - k)}\\cdot ${f}=${show4((1 - k) * f)}`, { need: [] }],
      [
        'Totale Wahrscheinlichkeit: beide Pfade addieren',
        `P(T)=${show4(k * s)}+${show4((1 - k) * f)}=${show4(t)}`,
        { ask: ['Beide Pfade multiplizieren', 'Nur den ersten Pfad nehmen'] },
      ],
      ['Satz von Bayes: günstiger Pfad durch alle positiven', r`P_T(K)=\frac{${show4(k * s)}}{${show4(t)}}`],
      ['Ausrechnen', `P_T(K)\\approx ${rd(P, 3)}`],
    ],
    [
      [`P_T(K)=${s}`, 'Das ist $P_K(T)$. Bedingung und Ereignis sind vertauscht.'],
      [`P(T)=${s}+${f}=${rd(s + f)}`, `Die Trefferquoten müssen zuerst mit dem Anteil der Kranken und der Gesunden multipliziert werden.`],
      [`P(${B}\\cap T)=${k}\\cdot ${f}=${rd(k * f, 5)}`, `Gesund sind ${num(100 * (1 - k))} %, nicht ${num(100 * k)} %.`],
    ],
    P < 0.5
      ? 'Obwohl der Test gut ist, sind viele positive Personen gesund: Es gibt einfach viel mehr Gesunde.'
      : 'Je häufiger die Krankheit ist, desto mehr sagt ein positiver Test aus.',
    { env: { 'P(K)': k, 'P(K\\cap T)': k * s, 'P(\\bar K\\cap T)': (1 - k) * f, 'P(T)': t, 'P_T(K)': `P(K\\cap T)/P(T)` } },
  );
});
put('m104-2 m106-1', () => {
  const u1 = [R.int(1, 7), R.int(1, 7)],
    u2 = [R.int(1, 7), R.int(1, 7)],
    n1 = u1[0] + u1[1],
    n2 = u2[0] + u2[1],
    p1 = u1[0] / n1,
    p2 = u2[0] / n2,
    z = u1[0] * n2 + u2[0] * n1;
  return (
    p1 !== p2 &&
    n1 !== n2 &&
    T(
      `Urne 1 enthält ${u1[0]} rote und ${u1[1]} blaue Kugeln, Urne 2 enthält ${u2[0]} rote und ${u2[1]} blaue. Eine Münze entscheidet über die Urne, dann wird eine Kugel gezogen. Wie wahrscheinlich ist «rot» ($R$)?`,
      '',
      [
        ['Die Wahrscheinlichkeiten der Urnen', r`P(U_1)=P(U_2)=\frac{1}{2}`],
        ['Rot aus Urne 1', r`P_{U_1}(R)=\frac{${u1[0]}}{${n1}}`, { need: [] }],
        ['Rot aus Urne 2', r`P_{U_2}(R)=\frac{${u2[0]}}{${n2}}`, { need: [] }],
        [
          'Jeden Pfad multiplizieren, dann beide Pfade addieren',
          r`P(R)=\frac{1}{2}\cdot\frac{${u1[0]}}{${n1}}+\frac{1}{2}\cdot\frac{${u2[0]}}{${n2}}`,
          { ask: ['Jeden Pfad addieren, dann beide Pfade multiplizieren', 'Alle Kugeln in eine Urne legen'] },
        ],
        ['Zusammenfassen', `P(R)=${fr(z, 2 * n1 * n2)}`],
      ],
      [
        [
          r`P(R)=\frac{${u1[0] + u2[0]}}{${n1 + n2}}`,
          'So rechnest du, wenn alle Kugeln in einer Urne liegen. Hier entscheidet zuerst die Münze.',
        ],
        [r`P(R)=\frac{${u1[0]}}{${n1}}+\frac{${u2[0]}}{${n2}}`, 'Der Faktor $\\frac{1}{2}$ für die Wahl der Urne fehlt.'],
        [r`P_{U_1}(R)=\frac{${u1[0]}}{${u1[1]}}`, 'Geteilt wird durch alle Kugeln der Urne, nicht nur durch die blauen.'],
      ],
      'Das ist der Satz von der totalen Wahrscheinlichkeit: Alle Wege zu «rot» zählen.',
      {
        env: {
          'P(U_1)': 0.5,
          'P(U_2)': 0.5,
          'P_{U_1}(R)': p1,
          'P_{U_2}(R)': p2,
          'P(R)': r`(\frac{${u1[0]}}{${n1}}+\frac{${u2[0]}}{${n2}})/2`,
        },
      },
    )
  );
});
put('m106-1', () => {
  const B = R.int(2, 6),
    r0 = R.int(2, 6, B),
    n = B + r0,
    N = n * (n - 1),
    z = B * r0;
  return T(
    `In einer Urne sind ${B} blaue und ${r0} rote Kugeln. Zwei werden ohne Zurücklegen gezogen. Wie wahrscheinlich ist «genau eine blaue» (Ereignis $E$)?`,
    '',
    [
      ['Pfad «blau, dann rot»', r`P_1=\frac{${B}}{${n}}\cdot\frac{${r0}}{${n - 1}}`],
      ['Pfad «rot, dann blau»', r`P_2=\frac{${r0}}{${n}}\cdot\frac{${B}}{${n - 1}}`, { need: [] }],
      [
        'Beide Pfade führen zu $E$: addieren',
        r`P(E)=\frac{${z}}{${N}}+\frac{${z}}{${N}}`,
        { ask: ['Beide Pfade führen zu $E$: multiplizieren', 'Die beiden Pfade voneinander abziehen'] },
      ],
      ['Zusammenfassen und kürzen', `P(E)=${fr(2 * z, N)}`],
    ],
    [
      [r`P_1=\frac{${B}}{${n}}\cdot\frac{${r0}}{${n}}`, 'Nach dem ersten Zug liegt eine Kugel weniger in der Urne.'],
      [r`P(E)=\frac{${z}}{${N}}`, 'Es gibt zwei Wege: Die blaue Kugel kann zuerst oder zuletzt kommen.'],
      [r`P_2=\frac{${r0}}{${n}}+\frac{${B}}{${n - 1}}`, 'Entlang eines Pfades wird multipliziert.'],
    ],
    'Entlang des Pfades multiplizieren, verschiedene Pfade addieren.',
    { env: { P_1: z / N, P_2: z / N, 'P(E)': (2 * z) / N } },
  );
});
put('p07-2 s08-4', () =>
  T(
    'Leite für konstante Beschleunigung eine Formel ohne die Zeit her.',
    [r`v=v_0+a\,t`, r`s=v_0t+\frac{1}{2}at^2`],
    [
      ['Die erste Gleichung nach $t$ auflösen', r`t=\frac{v-v_0}{a}`],
      ['$t$ in das Weg-Zeit-Gesetz einsetzen', r`s=v_0\cdot\frac{v-v_0}{a}+\frac{1}{2}a\cdot\frac{(v-v_0)^2}{a^2}`],
      ['Mit $2a$ multiplizieren', '2as=2v_0(v-v_0)+(v-v_0)^2', { ask: ['Durch $2a$ teilen', 'Beide Seiten quadrieren'] }],
      ['Ausmultiplizieren', '2as=2v_0v-2v_0^2+v^2-2v_0v+v_0^2'],
      ['Zusammenfassen', '2as=v^2-v_0^2'],
      ['Nach $v^2$ auflösen', 'v^2=v_0^2+2as'],
    ],
    [
      ['v=v_0+2as', 'Die Geschwindigkeiten stehen im Quadrat. Prüfe auch die Einheiten.'],
      ['2as=v^2-2v_0v', 'Beim Zusammenfassen fallen die Glieder mit $v_0v$ weg.'],
      [r`t=\frac{v+v_0}{a}`, '$v_0$ wechselt beim Hinüberbringen das Vorzeichen.'],
    ],
    'Diese Formel ist praktisch, wenn die Zeit nicht gefragt ist, zum Beispiel beim Bremsweg.',
    { env: { v: 'v_0+at', s: r`v_0t+\frac{1}{2}at^2` } },
  ),
);
put('p08-1 p13-2 s08-2', () =>
  T(
    'Leite eine Formel für die Radialkraft her, in der nur $m$, $r$ und $T$ vorkommen.',
    '',
    [
      ['Die Radialkraft mit der Bahngeschwindigkeit', r`F_r=\frac{mv^2}{r}`],
      ['Ein Umlauf hat die Länge $2\\pi r$ und dauert $T$', r`v=\frac{2\pi r}{T}`, { need: [] }],
      ['$v$ einsetzen', r`F_r=\frac{m}{r}\cdot\left(\frac{2\pi r}{T}\right)^2`],
      ['Den Bruch quadrieren', r`F_r=\frac{m}{r}\cdot\frac{4\pi^2r^2}{T^2}`, { ask: ['Mit $T$ erweitern', 'Die Wurzel ziehen'] }],
      ['Durch $r$ kürzen', r`F_r=\frac{4\pi^2mr}{T^2}`],
    ],
    [
      [r`F_r=\frac{m}{r}\cdot\frac{2\pi r^2}{T^2}`, 'Auch $2\\pi$ wird quadriert: Das gibt $4\\pi^2$.'],
      [r`F_r=\frac{4\pi^2m}{rT^2}`, '$r^2$ geteilt durch $r$ gibt $r$ im Zähler.'],
      [r`v=\frac{2\pi T}{r}`, 'Tempo ist Weg durch Zeit: Die Umlaufzeit steht im Nenner.'],
    ],
    'Bei gleicher Umlaufzeit braucht ein grösserer Radius mehr Kraft.',
    { env: { v: r`\frac{2\pi r}{T}`, F_r: r`\frac{m}{r}v^2` } },
  ),
);
put('p12-2', () =>
  T(
    'Ein Klotz liegt auf einer schiefen Ebene. Bei welchem Winkel $\\alpha$ beginnt er zu rutschen?',
    '',
    [
      ['Die Hangabtriebskraft zieht nach unten', r`F_H=mg\sin\alpha`],
      ['Die grösste Haftreibung hält dagegen', r`F_R=\mu mg\cos\alpha`, { need: [] }],
      [
        'Im Grenzfall sind beide gleich gross',
        r`mg\sin\alpha=\mu mg\cos\alpha`,
        { ask: ['Im Grenzfall ist die Reibung null', 'Beide Kräfte addieren'] },
      ],
      ['Durch $mg$ teilen', r`\sin\alpha=\mu\cos\alpha`],
      ['Durch $\\cos\\alpha$ teilen', r`\tan\alpha=\mu`],
    ],
    [
      [r`F_H=mg\cos\alpha`, 'Das ist die Normalkraft. Bei $\\alpha=0$ gibt es keinen Hangabtrieb.'],
      [r`\sin\alpha=\mu`, 'Durch $\\cos\\alpha$ muss noch geteilt werden.'],
      [r`\tan\alpha=\mu mg`, 'Die Masse fällt auf beiden Seiten weg.'],
    ],
    'Die Masse spielt keine Rolle: Schwere und leichte Klötze rutschen beim gleichen Winkel.',
    { env: { [r`\alpha`]: 0.45, [r`\mu`]: r`\tan 0.45`, F_H: r`mg\sin\alpha`, F_R: r`mg\sin\alpha` } },
  ),
);
put('p15-1 p16-1', () =>
  T(
    'Leite die Formel für die Bewegungsenergie her. Ein Körper wird aus der Ruhe mit konstanter Kraft beschleunigt.',
    '',
    [
      ['Die Arbeit ist Kraft mal Weg', r`W=F\cdot s`],
      ['Newton: Kraft ist Masse mal Beschleunigung', r`F=m\cdot a`, { need: [] }],
      ['Weg bei gleichmässiger Beschleunigung aus der Ruhe', r`s=\frac{v^2}{2a}`, { need: [] }],
      ['$F$ und $s$ in die Arbeit einsetzen', r`W=ma\cdot\frac{v^2}{2a}`],
      ['Durch $a$ kürzen', r`W=\frac{1}{2}mv^2`, { ask: ['Mit $a$ multiplizieren', 'Nach $v$ auflösen'] }],
    ],
    [
      ['W=mv^2', 'Im Nenner steht $2a$. Der Faktor $\\frac{1}{2}$ bleibt.'],
      [r`W=\frac{1}{2}mv`, 'Das Tempo steht im Quadrat.'],
      [r`s=\frac{v}{2a}`, 'Prüfe die Einheiten: Es muss $v^2$ sein.'],
    ],
    'Die Beschleunigung fällt weg: Es zählt nur das Tempo am Schluss.',
    { env: { F: 'ma', s: r`\frac{v^2}{2a}`, W: r`ma\cdot\frac{v^2}{2a}` } },
  ),
);
put('p17-1', () =>
  T(
    'Ein Körper fällt aus der Höhe $h$. Wie schnell ist er unten (ohne Luftwiderstand)?',
    '',
    [
      ['Oben gibt es nur Lageenergie', r`E_{\text{oben}}=mgh`],
      ['Unten gibt es nur Bewegungsenergie', r`E_{\text{unten}}=\frac{1}{2}mv^2`, { need: [] }],
      ['Die Energie bleibt erhalten: gleichsetzen', r`mgh=\frac{1}{2}mv^2`],
      ['Durch $m$ teilen und mit 2 multiplizieren', '2gh=v^2', { ask: ['Durch $m$ und durch 2 teilen', 'Die Wurzel ziehen'] }],
      ['Die Wurzel ziehen', r`v=\sqrt{2gh}`],
    ],
    [
      [r`v=\sqrt{2mgh}`, 'Die Masse fällt beim Teilen weg.'],
      ['v=2gh', 'Links steht $v^2$. Es fehlt noch die Wurzel.'],
      [r`gh=2v^2`, 'Beim Auflösen wird mit 2 multipliziert, also $2gh=v^2$.'],
    ],
    'Das Tempo hängt nur von der Höhe ab, nicht von der Masse.',
    { env: { v: r`\sqrt{2gh}`, [r`E_{\text{oben}}`]: 'mgh', [r`E_{\text{unten}}`]: 'mgh' } },
  ),
);
put('p17-1', () => {
  const h1 = R.pick([5, 6, 8, 10, 12, 15, 20]),
    v0 = R.int(2, 9),
    v = Math.sqrt(v0 * v0 + 2 * 9.81 * h1);
  return T(
    `Ein Wagen fährt oben mit $v_0=${v0}\\,\\text{m/s}$ in eine ${h1} m tiefe Mulde. Wie schnell ist er unten (ohne Reibung)?`,
    '',
    [
      ['Energie oben gleich Energie unten', r`\frac{1}{2}mv_0^2+mgh=\frac{1}{2}mv^2`],
      ['Durch $m$ teilen und mit 2 multiplizieren', 'v_0^2+2gh=v^2', { ask: ['Mit $m$ multiplizieren', 'Die Wurzel ziehen'] }],
      ['Die Wurzel ziehen', r`v=\sqrt{v_0^2+2gh}`],
      ['Die Zahlen einsetzen', r`v=\sqrt{${v0}^2+2\cdot 9.81\cdot ${h1}}\,\text{m/s}`],
      ['Ausrechnen', r`v\approx ${rd(v, 1)}\,\text{m/s}`],
    ],
    [
      [r`v=v_0+\sqrt{2gh}`, 'Man darf die Wurzel nicht aus jedem Summanden einzeln ziehen.'],
      [r`v\approx ${rd(v0 + Math.sqrt(2 * 9.81 * h1), 1)}\,\text{m/s}`, 'Addiert werden die Energien, nicht die Geschwindigkeiten.'],
      [r`mgh=\frac{1}{2}mv^2`, `Der Wagen ist oben schon in Bewegung. Seine Bewegungsenergie fehlt.`],
    ],
    'Die Masse des Wagens fällt weg. Du brauchst sie nicht.',
    { env: { v_0: v0, g: 9.81, h: h1, v: r`\sqrt{v_0^2+2gh}` } },
  );
});
put('p19-2', () =>
  T(
    'Leite den Schweredruck in der Tiefe $h$ her. Denke dir eine Wassersäule mit Grundfläche $A$ und Höhe $h$.',
    '',
    [
      ['Druck ist Kraft durch Fläche', r`p=\frac{F_G}{A}`],
      ['Die Kraft ist das Gewicht der Säule', r`F_G=m\cdot g`, { need: [] }],
      ['Masse aus Dichte und Volumen', r`m=\rho\cdot A\cdot h`, { need: [] }],
      ['Alles einsetzen', r`p=\frac{\rho\cdot A\cdot h\cdot g}{A}`],
      ['Durch $A$ kürzen', r`p=\rho\cdot g\cdot h`, { ask: ['Mit $A$ multiplizieren', 'Durch $\\rho$ teilen'] }],
    ],
    [
      [r`p=\rho\cdot g\cdot h\cdot A`, 'Das ist die Kraft auf den Boden, nicht der Druck. $A$ fällt weg.'],
      [r`p=F_G\cdot A`, 'Druck ist Kraft durch Fläche.'],
      [r`m=\frac{A\cdot h}{\rho}`, 'Dichte ist Masse durch Volumen, also Masse gleich Dichte mal Volumen.'],
    ],
    'Die Grundfläche fällt weg: Der Druck hängt nur von der Tiefe und der Dichte ab.',
    { env: { m: r`\rho Ah`, F_G: 'mg', p: r`\rho gh` } },
  ),
);
put('p20-1', () => {
  const A1 = R.pick([2, 4, 5, 8, 10]),
    k = R.int(5, 40),
    F1 = R.pick([50, 80, 100, 120, 150, 200]),
    A2 = A1 * k,
    u = r`\,\text{N}`,
    q = r`\,\text{cm}^2`;
  return T(
    `Hydraulische Presse: Auf den kleinen Kolben ($A_1=${A1}${q}$) wirkt $F_1=${F1}${u}$. Welche Kraft $F_2$ wirkt am grossen Kolben ($A_2=${A2}${q}$)?`,
    '',
    [
      ['Der Druck ist überall gleich', 'p_1=p_2'],
      ['Druck als Kraft durch Fläche schreiben', r`\frac{F_1}{A_1}=\frac{F_2}{A_2}`],
      ['Nach $F_2$ auflösen', r`F_2=F_1\cdot\frac{A_2}{A_1}`, { ask: ['Nach $F_1$ auflösen', 'Die Flächen kürzen'] }],
      ['Die Zahlen einsetzen', r`F_2=${F1}${u}\cdot\frac{${A2}}{${A1}}`],
      ['Ausrechnen', `F_2=${F1 * k}${u}`],
    ],
    [
      [r`F_2=F_1\cdot\frac{A_1}{A_2}`, 'Dann wäre die Kraft am grossen Kolben kleiner. Der Bruch steht verkehrt.'],
      [`F_2=${F1}${u}`, 'Gleich ist der Druck, nicht die Kraft.'],
      [r`F_1\cdot A_1=F_2\cdot A_2`, 'Druck ist Kraft durch Fläche, nicht Kraft mal Fläche.'],
    ],
    `Die Kraft wird ${k}-mal so gross. Dafür ist der Weg ${k}-mal so klein.`,
    { env: { F_1: F1, A_1: A1, A_2: A2, F_2: F1 * k, p_1: 'F_1/A_1', p_2: 'F_2/A_2' } },
  );
});
put('p21-1', () =>
  T(
    'Leite die Auftriebskraft her. Ein Quader mit Grundfläche $A$ taucht ganz ein: oben in der Tiefe $h_1$, unten in der Tiefe $h_2$.',
    '',
    [
      ['Kraft von oben auf die Deckfläche', r`F_1=\rho gh_1\cdot A`],
      ['Kraft von unten auf die Grundfläche', r`F_2=\rho gh_2\cdot A`, { need: [] }],
      ['Der Auftrieb ist der Unterschied', 'F_A=F_2-F_1'],
      [
        'Einsetzen und ausklammern',
        r`F_A=\rho g\,(h_2-h_1)\cdot A`,
        { ask: ['Einsetzen und durch $A$ teilen', 'Die beiden Tiefen addieren'] },
      ],
      ['Höhe mal Grundfläche ist das Volumen', r`F_A=\rho\cdot g\cdot V`],
    ],
    [
      ['F_A=F_1+F_2', 'Die Kräfte wirken in entgegengesetzte Richtungen.'],
      [r`F_A=\rho gh_2\cdot V`, 'Prüfe die Einheiten: Eine Länge ist zu viel.'],
      [r`F_A=\rho g\,(h_2+h_1)\cdot A`, 'Die Höhe des Quaders ist die Differenz der Tiefen.'],
    ],
    '$\\rho$ ist die Dichte der Flüssigkeit. Die Tiefe selbst fällt weg.',
    { env: { h_1: 1.3, h_2: 2.9, F_1: r`\rho gh_1A`, F_2: r`\rho gh_2A`, F_A: r`\rho g\cdot 1.6A`, V: '1.6A' } },
  ),
);
put('p21-2', () => {
  const [name, k, f] = R.pick([
      ['Eis', 920, 1000],
      ['Holz', 600, 1000],
      ['Holz', 750, 1000],
      ['Kork', 250, 1000],
      ['Eis', 920, 1030],
    ]),
    x = rd((100 * k) / f, 1);
  return T(
    `Welcher Anteil von ${name} ($\\rho_K=${k}\\,\\text{kg/m}^3$) ist unter Wasser ($\\rho_F=${f}\\,\\text{kg/m}^3$)?`,
    '',
    [
      ['Beim Schwimmen sind Auftrieb und Gewicht gleich gross', 'F_A=F_G'],
      ['Beide Kräfte einsetzen', r`\rho_F\cdot V_{\text{ein}}\cdot g=\rho_K\cdot V\cdot g`],
      ['Durch $g$ teilen', r`\rho_F\cdot V_{\text{ein}}=\rho_K\cdot V`],
      [
        'Nach dem Verhältnis der Volumen auflösen',
        r`\frac{V_{\text{ein}}}{V}=\frac{\rho_K}{\rho_F}`,
        { ask: ['Nach dem Verhältnis der Massen auflösen', 'Durch beide Volumen teilen'] },
      ],
      ['Die Zahlen einsetzen', r`\frac{V_{\text{ein}}}{V}=\frac{${k}}{${f}}\approx ${rd(k / f, 3)}`],
    ],
    [
      [r`\frac{V_{\text{ein}}}{V}=\frac{\rho_F}{\rho_K}`, 'Dieser Bruch ist grösser als 1. So viel kann nicht eintauchen.'],
      [r`\rho_F\cdot V\cdot g=\rho_K\cdot V\cdot g`, 'Auftrieb gibt nur der Teil, der eingetaucht ist.'],
      [r`\frac{V_{\text{ein}}}{V}=1-\frac{${k}}{${f}}`, 'Das ist der Teil über dem Wasser.'],
    ],
    `Etwa ${num(x)} % sind unter Wasser.`,
    { env: { [r`\rho_K`]: k, [r`\rho_F`]: f, [r`V_{\text{ein}}`]: `V\\cdot ${k}/${f}`, F_A: r`\rho_FV_{\text{ein}}g`, F_G: r`\rho_KVg` } },
  );
});
put('p22-1', () =>
  T(
    'Wie schnell fliegt ein Satellit auf einer Kreisbahn mit Radius $r$ um einen Planeten der Masse $M$?',
    '',
    [
      ['Die Gravitation ist die Radialkraft', r`\frac{mv^2}{r}=G\frac{Mm}{r^2}`],
      [
        'Durch die Masse $m$ des Satelliten teilen',
        r`\frac{v^2}{r}=\frac{GM}{r^2}`,
        { ask: ['Durch die Masse $M$ des Planeten teilen', 'Mit $r^2$ multiplizieren'] },
      ],
      ['Mit $r$ multiplizieren', r`v^2=\frac{GM}{r}`],
      ['Die Wurzel ziehen', r`v=\sqrt{\frac{GM}{r}}`],
    ],
    [
      [r`v=\sqrt{\frac{GMm}{r}}`, 'Die Masse des Satelliten fällt weg.'],
      [r`v^2=\frac{GM}{r^3}`, 'Mit $r$ multiplizieren heisst: Im Nenner fällt ein $r$ weg.'],
      [r`v=\frac{GM}{r}`, 'Es fehlt noch die Wurzel.'],
    ],
    'Je näher am Planeten, desto schneller. Die Masse des Satelliten ist egal.',
    { env: { v: r`\sqrt{GM/r}` } },
  ),
);
put('p23-2 p23-1 p22-1', () =>
  T(
    'Leite das 3. Keplersche Gesetz für Kreisbahnen her.',
    '',
    [
      ['Die Gravitation ist die Radialkraft', r`m\omega^2r=\frac{GMm}{r^2}`],
      ['Die Winkelgeschwindigkeit mit der Umlaufzeit', r`\omega=\frac{2\pi}{T}`, { need: [] }],
      [
        '$\\omega$ einsetzen und durch $m$ teilen',
        r`\frac{4\pi^2}{T^2}\,r=\frac{GM}{r^2}`,
        { ask: ['$\\omega$ einsetzen und mit $m$ multiplizieren', 'Nach $M$ auflösen'] },
      ],
      ['Mit $T^2$ und $r^2$ multiplizieren', r`4\pi^2r^3=GM\,T^2`],
      ['Nach $\\frac{T^2}{r^3}$ auflösen', r`\frac{T^2}{r^3}=\frac{4\pi^2}{GM}`],
    ],
    [
      [r`\frac{T^3}{r^2}=\frac{4\pi^2}{GM}`, 'Die Umlaufzeit steht im Quadrat, der Radius hoch drei.'],
      [r`\frac{2\pi}{T^2}\,r=\frac{GM}{r^2}`, 'Auch $2\\pi$ wird quadriert.'],
      [r`\omega=\frac{T}{2\pi}`, 'Ein Umlauf ist der Winkel $2\\pi$ in der Zeit $T$.'],
    ],
    'Rechts steht nur die Masse im Zentrum. Darum ist $\\frac{T^2}{r^3}$ für alle Planeten gleich.',
    { env: { [r`\omega`]: r`\sqrt{GM/r^3}`, T: r`2\pi/\omega` } },
  ),
);
put('p32-1 p27-1', () => {
  const [m1, m2] = [R.pick([100, 200, 300, 400]), R.pick([100, 200, 300, 500])],
    t2 = R.int(8, 25),
    D = R.int(4, 14) * 5,
    t1 = t2 + D,
    tm = (m1 * t1 + m2 * t2) / (m1 + m2),
    d = r`\vartheta`,
    g = '';
  return (
    tm % 1 === 0 &&
    T(
      `${m1} g Wasser mit ${t1} °C werden mit ${m2} g Wasser mit ${t2} °C gemischt. Welche Temperatur $${d}_M$ stellt sich ein?`,
      '',
      [
        ['Abgegebene Wärme gleich aufgenommene Wärme', `c\\,m_1(${d}_1-${d}_M)=c\\,m_2(${d}_M-${d}_2)`],
        ['Durch $c$ teilen und die Zahlen einsetzen', `${m1}(${t1}-${d}_M)=${m2}(${d}_M-${t2})`],
        ['Ausmultiplizieren', `${m1 * t1}-${m1}${d}_M=${m2}${d}_M-${m2 * t2}`],
        [
          `Alles mit $${d}_M$ auf eine Seite bringen`,
          `${m1 * t1 + m2 * t2}=${m1 + m2}${d}_M`,
          { ask: ['Durch die Summe der Massen teilen', 'Beide Temperaturen addieren'] },
        ],
        ['Teilen', `${d}_M=${tm}${g}`],
      ],
      [
        [
          m1 === m2 ? `${d}_M=${t1 - t2}` : `${d}_M=${(t1 + t2) / 2}`,
          m1 === m2
            ? 'Die Mischung liegt zwischen den beiden Temperaturen. Das ist nur ihr Unterschied.'
            : 'Der einfache Mittelwert gilt nur bei gleichen Massen.',
        ],
        [
          `${m1 * t1 + m2 * t2}=${Math.abs(m1 - m2) || 2 * m1 + m2}${d}_M`,
          'Beide Terme mit $\\vartheta_M$ kommen auf dieselbe Seite. Die Massen werden addiert.',
        ],
        [`${m1}(${d}_M-${t1})=${m2}(${d}_M-${t2})`, 'Das warme Wasser kühlt ab: Der Unterschied ist $\\vartheta_1-\\vartheta_M$.'],
      ],
      `Die Mischung hat ${tm} °C. Sie liegt näher bei der Temperatur der grösseren Menge.`,
      { env: { [`${d}_1`]: t1, [`${d}_2`]: t2, m_1: m1, m_2: m2, [`${d}_M`]: tm } },
    )
  );
});
const ICE = (q, t, name) =>
  T(
    'Eis von 0 °C kommt in warmes Wasser und schmilzt ganz. Leite die Mischtemperatur her.',
    '',
    [
      [`Aufgenommene Wärme: schmelzen und erwärmen`, `Q_{\\text{zu}}=m_E${q}+m_Ec\\,${t}_${name}`],
      ['Abgegebene Wärme des warmen Wassers', `Q_{\\text{ab}}=m_Wc\\,(${t}_W-${t}_${name})`, { need: [] }],
      ['Beide gleichsetzen und ausmultiplizieren', `m_E${q}+m_Ec\\,${t}_${name}=m_Wc\\,${t}_W-m_Wc\\,${t}_${name}`],
      [
        `Alles mit $${t}_${name}$ auf eine Seite bringen`,
        `(m_E+m_W)\\,c\\,${t}_${name}=m_Wc\\,${t}_W-m_E${q}`,
        { ask: ['Durch die gesamte Masse teilen', 'Die Schmelzwärme weglassen'] },
      ],
      ['Durch $(m_E+m_W)\\,c$ teilen', `${t}_${name}=\\frac{m_Wc\\,${t}_W-m_E${q}}{(m_E+m_W)\\,c}`],
    ],
    [
      [`Q_{\\text{zu}}=m_E${q}`, 'Das Schmelzwasser hat 0 °C und wird danach noch erwärmt.'],
      [`(m_E+m_W)\\,c\\,${t}_${name}=m_Wc\\,${t}_W`, 'Die Wärme zum Schmelzen fehlt. So wäre die Mischung zu warm.'],
      [`(m_E+m_W)\\,c\\,${t}_${name}=m_Wc\\,${t}_W+m_E${q}`, 'Beim Hinüberbringen wechselt die Schmelzwärme das Vorzeichen.'],
    ],
    'Das Schmelzen kostet viel Wärme, ohne dass die Temperatur steigt.',
    {
      env: {
        m_E: 0.1,
        m_W: 0.5,
        c: 4.19,
        [q]: 335,
        [`${t}_W`]: 60,
        [`${t}_${name}`]: r`\frac{0.5\cdot 4.19\cdot 60-33.5}{0.6\cdot 4.19}`,
        'Q_{\\text{zu}}': `33.5+0.1\\cdot 4.19${t}_${name}`,
        'Q_{\\text{ab}}': `33.5+0.1\\cdot 4.19${t}_${name}`,
      },
    },
  );
put('p32-2', () => ICE('q_S', r`\vartheta`, 'M'));
put('p27-2', () => ICE('L_s', 'T', 'm'));
put('p35-1 s19-1', () =>
  T(
    'Ein Elektron startet in Ruhe und durchläuft die Spannung $U$. Leite seine Geschwindigkeit her.',
    '',
    [
      ['Die Kraft im elektrischen Feld', r`F=e\cdot E`],
      ['Arbeit auf der Strecke $d$', r`W=e\cdot E\cdot d`],
      ['$E\\cdot d$ ist die Spannung', r`W=e\cdot U`, { ask: ['$E\\cdot d$ ist die Kraft', '$E\\cdot d$ ist die Ladung'] }],
      ['Die Arbeit wird zu Bewegungsenergie', r`e\cdot U=\frac{1}{2}mv^2`],
      ['Nach $v^2$ auflösen', r`v^2=\frac{2eU}{m}`],
      ['Die Wurzel ziehen', r`v=\sqrt{\frac{2eU}{m}}`],
    ],
    [
      [r`v=\sqrt{\frac{eU}{2m}}`, 'Beim Auflösen wird mit 2 multipliziert, nicht geteilt.'],
      [r`v^2=\frac{2m}{eU}`, 'Zähler und Nenner sind vertauscht: Mehr Spannung muss mehr Tempo geben.'],
      [r`e\cdot E=\frac{1}{2}mv^2`, 'Links steht eine Kraft, rechts eine Energie. Es braucht die Spannung.'],
    ],
    'Der Abstand der Platten fällt weg: Nur die Spannung zählt.',
    { env: { e: 1.6, F: r`e\cdot E`, W: 'eEd', U: 'Ed', v: r`\sqrt{2eEd/m}` } },
  ),
);
put('p38-2', () =>
  T(
    'Leite den Ersatzwiderstand $R$ von zwei parallelen Widerständen her.',
    '',
    [
      ['Am Knoten teilt sich der Strom', 'I=I_1+I_2'],
      ['An beiden liegt dieselbe Spannung $U$: Ströme einsetzen', r`\frac{U}{R}=\frac{U}{R_1}+\frac{U}{R_2}`],
      ['Durch $U$ teilen', r`\frac{1}{R}=\frac{1}{R_1}+\frac{1}{R_2}`],
      [
        'Rechts auf den gemeinsamen Nenner bringen',
        r`\frac{1}{R}=\frac{R_1+R_2}{R_1\cdot R_2}`,
        { ask: ['Rechts die Nenner addieren', 'Beide Seiten quadrieren'] },
      ],
      ['Auf beiden Seiten den Kehrwert nehmen', r`R=\frac{R_1\cdot R_2}{R_1+R_2}`],
    ],
    [
      ['R=R_1+R_2', 'Das gilt für die Reihenschaltung.'],
      [r`\frac{1}{R}=\frac{1}{R_1+R_2}`, 'Brüche addiert man nicht, indem man die Nenner addiert.'],
      [r`R=\frac{R_1+R_2}{R_1\cdot R_2}`, 'Prüfe die Einheit: Oben muss Ohm mal Ohm stehen.'],
    ],
    'Der Ersatzwiderstand ist kleiner als jeder der beiden Widerstände.',
    { env: { R_1: 6, R_2: 9.5, R: r`\frac{R_1R_2}{R_1+R_2}`, I_1: 'U/R_1', I_2: 'U/R_2', I: 'U/R' } },
  ),
);
put('p38-2 p40-2', () => {
  const R1 = R.int(2, 12),
    R2 = R.int(2, 12, R1),
    I = R.int(1, 4),
    U = I * (R1 + R2),
    o = r`\,\Omega`,
    W = r`\,\text{W}`;
  return T(
    `Zwei Widerstände $R_1=${R1}${o}$ und $R_2=${R2}${o}$ liegen in Reihe an ${U} V. Welche Leistung nimmt jeder auf?`,
    '',
    [
      ['Reihenschaltung: Die Widerstände addieren sich', `R=${R1}${o}+${R2}${o}=${R1 + R2}${o}`],
      ['Der gemeinsame Strom', r`I=\frac{${U}\,\text{V}}{${R1 + R2}${o}}=${I}\,\text{A}`],
      ['Leistung am ersten Widerstand: $P_1=I^2\\cdot R_1$', `P_1=${I}^2\\cdot ${R1}=${I * I * R1}${W}`, { need: [0, 1] }],
      ['Leistung am zweiten Widerstand: $P_2=I^2\\cdot R_2$', `P_2=${I}^2\\cdot ${R2}=${I * I * R2}${W}`, { need: [0, 1] }],
      [
        'Kontrolle mit der ganzen Schaltung',
        `P_1+P_2=${U}\\cdot ${I}=${U * I}${W}`,
        { ask: ['Kontrolle mit dem ersten Widerstand', 'Kontrolle ohne Strom'] },
      ],
    ],
    [
      [r`P_1=\frac{${U}^2}{${R1}}=${rd((U * U) / R1, 1)}${W}`, 'In der Reihenschaltung liegt an $R_1$ nicht die ganze Spannung.'],
      [r`I=\frac{${U}\,\text{V}}{${R1}${o}}=${rd(U / R1)}\,\text{A}`, 'Der Strom muss durch beide Widerstände.'],
      [`R=\\frac{${R1}\\cdot ${R2}}{${R1 + R2}}${o}`, 'Das gilt für die Parallelschaltung.'],
    ],
    'In der Reihenschaltung nimmt der grössere Widerstand mehr Leistung auf.',
    { env: { R: R1 + R2, I, P_1: `I^2\\cdot ${R1}`, P_2: `I^2\\cdot ${R2}` } },
  );
});
put('p40-1', () =>
  T(
    'Leite aus $P=U\\cdot I$ eine Formel mit $I$ und $R$ und eine mit $U$ und $R$ her.',
    r`P=U\cdot I`,
    [
      ['Ohmsches Gesetz für die Spannung', r`U=R\cdot I`],
      ['Für $U$ einsetzen', r`P=(R\cdot I)\cdot I`],
      ['Zusammenfassen: erste Formel', r`P=R\cdot I^2`],
      [
        'Ohmsches Gesetz nach dem Strom auflösen',
        r`I=\frac{U}{R}`,
        { need: [0], ask: ['Ohmsches Gesetz nach dem Widerstand auflösen', 'Die Leistung durch $R$ teilen'] },
      ],
      ['Für $I$ in $P=U\\cdot I$ einsetzen: zweite Formel', r`P=\frac{U^2}{R}`, { need: [0, 3] }],
    ],
    [
      [r`P=\frac{R}{U^2}`, 'Der Bruch steht verkehrt: Mehr Spannung gibt mehr Leistung.'],
      [r`P=2RI`, '$I\\cdot I$ ist $I^2$, nicht $2I$.'],
      [r`I=\frac{R}{U}`, 'Aus $U=RI$ folgt $I=\\frac{U}{R}$.'],
    ],
    'Bei gleichem Strom zählt $RI^2$, bei gleicher Spannung $\\frac{U^2}{R}$.',
    { env: { U: 'RI', P: 'RI^2' } },
  ),
);
put('p42-1 s19-3', () =>
  T(
    'Leite die Kraft auf einen stromführenden Leiter aus der Lorentzkraft her. $Q$ ist die Ladung, die sich im Leiterstück der Länge $l$ mit $v$ bewegt.',
    '',
    [
      ['Lorentzkraft auf alle bewegten Ladungen', r`F=Q\cdot v\cdot B`],
      ['Zeit, bis die Ladung das Stück $l$ durchlaufen hat', r`t=\frac{l}{v}`, { need: [] }],
      ['Strom ist Ladung durch Zeit', r`I=\frac{Q}{t}=\frac{Q\cdot v}{l}`, { need: [1] }],
      ['Nach $Q\\cdot v$ auflösen', r`Q\cdot v=I\cdot l`, { need: [1, 2], ask: ['Nach $B$ auflösen', 'Durch $l$ teilen'] }],
      ['In die Lorentzkraft einsetzen', r`F=I\cdot l\cdot B`],
    ],
    [
      [r`t=\frac{v}{l}`, 'Zeit ist Weg durch Tempo.'],
      [r`Q\cdot v=\frac{I}{l}`, 'Beim Auflösen wird mit $l$ multipliziert.'],
      [r`I=Q\cdot t`, 'Strom ist Ladung pro Zeit, also ein Quotient.'],
    ],
    'Das gilt, wenn der Leiter senkrecht zum Magnetfeld steht.',
    { env: { t: 'l/v', I: 'Qv/l', F: 'QvB' } },
  ),
);
put('p45-2 s06-1', () => {
  const [name, n] = R.pick([
      ['Wasser', 1.33],
      ['Glas', 1.5],
      ['Diamant', 2.42],
    ]),
    a = R.int(4, 15) * 5,
    s = Math.sin((a * Math.PI) / 180) / n,
    w = rd((Math.asin(s) * 180) / Math.PI, 1),
    d = r`^\circ`;
  return T(
    `Licht fällt mit $\\alpha=${a}^\\circ$ aus Luft ($n_1=1$) auf ${name} ($n_2=${n}$). Berechne den Brechungswinkel $\\beta$.`,
    '',
    [
      ['Brechungsgesetz', r`n_1\cdot\sin\alpha=n_2\cdot\sin\beta`],
      [
        'Nach $\\sin\\beta$ auflösen',
        r`\sin\beta=\frac{n_1\cdot\sin\alpha}{n_2}`,
        { ask: ['Nach $\\beta$ auflösen', 'Mit $n_2$ multiplizieren'] },
      ],
      ['Die Zahlen einsetzen', r`\sin\beta=\frac{\sin ${a}${d}}{${n}}\approx ${rd(s, 3)}`],
      ['Den Arkussinus nehmen', r`\beta\approx ${w}${d}`],
    ],
    [
      [
        r`\sin\beta=\frac{n_2\cdot\sin\alpha}{n_1}`,
        'Dann wäre $\\beta$ grösser. Im dichteren Stoff wird der Strahl aber zum Lot hin gebrochen.',
      ],
      [r`\beta=\frac{${a}${d}}{${n}}\approx ${rd(a / n, 1)}${d}`, 'Das Brechungsgesetz gilt für die Sinuswerte, nicht für die Winkel.'],
      [r`n_1\cdot\cos\alpha=n_2\cdot\cos\beta`, 'Die Winkel werden zum Lot gemessen. Dazu gehört der Sinus.'],
    ],
    'Im optisch dichteren Stoff ist der Winkel zum Lot kleiner.',
    { env: { n_1: 1, n_2: n, [r`\alpha`]: r`${a}^\circ`, [r`\beta`]: r`\arcsin(\sin ${a}^\circ/${n})` } },
  );
});
put('s06-1', () =>
  T(
    'Leite das Brechungsgesetz nach Huygens her. Das Stück $s$ der Grenzfläche gehört zu beiden Wellen.',
    '',
    [
      ['Weg der Welle im ersten Stoff in der Zeit $t$', r`\sin\delta_1=\frac{c_1t}{s}`],
      ['Weg der Welle im zweiten Stoff in derselben Zeit', r`\sin\delta_2=\frac{c_2t}{s}`, { need: [] }],
      [
        'Die erste Gleichung durch die zweite teilen',
        r`\frac{\sin\delta_1}{\sin\delta_2}=\frac{c_1}{c_2}`,
        { ask: ['Beide Gleichungen multiplizieren', 'Beide Gleichungen addieren'] },
      ],
      ['$c_1=\\frac{c}{n_1}$ und $c_2=\\frac{c}{n_2}$ einsetzen', r`\frac{\sin\delta_1}{\sin\delta_2}=\frac{n_2}{n_1}`],
      ['Über Kreuz multiplizieren', r`n_1\sin\delta_1=n_2\sin\delta_2`],
    ],
    [
      [r`\frac{\sin\delta_1}{\sin\delta_2}=\frac{n_1}{n_2}`, 'Der Brechungsindex steht im Nenner: Grosses $n$ heisst langsame Welle.'],
      [r`n_2\sin\delta_1=n_1\sin\delta_2`, 'Jeder Winkel gehört zum Brechungsindex seines Stoffes.'],
      [r`\frac{\sin\delta_1}{\sin\delta_2}=c_1\cdot c_2`, 'Beim Teilen kürzen sich $t$ und $s$, übrig bleibt ein Quotient.'],
    ],
    'Im langsameren Stoff ist der Winkel kleiner.',
    {
      env: {
        n_1: 1.2,
        n_2: 1.7,
        c_1: 'c/n_1',
        c_2: 'c/n_2',
        [r`\delta_1`]: 0.6,
        [r`\delta_2`]: r`\arcsin(1.2/1.7\cdot\sin 0.6)`,
        s: r`c_1t/\sin 0.6`,
      },
    },
  ),
);
put('p49-1 p50-2 s32-1', () =>
  T(
    'Leite die Halbwertszeit $T_{1/2}$ aus dem Zerfallsgesetz her.',
    r`N(t)=N_0\cdot e^{-\lambda t}`,
    [
      ['Nach der Zeit $T_{1/2}$ ist noch die Hälfte da', r`\frac{N_0}{2}=N_0\cdot e^{-\lambda T_{1/2}}`],
      ['Durch $N_0$ teilen', r`\frac{1}{2}=e^{-\lambda T_{1/2}}`],
      ['Auf beiden Seiten $\\ln$ anwenden', r`\ln\frac{1}{2}=-\lambda T_{1/2}`, { ask: ['Beide Seiten ableiten', 'Die Wurzel ziehen'] }],
      ['$\\ln\\frac{1}{2}=-\\ln 2$ verwenden', r`-\ln 2=-\lambda T_{1/2}`],
      ['Durch $-\\lambda$ teilen', r`T_{1/2}=\frac{\ln 2}{\lambda}`],
    ],
    [
      [r`T_{1/2}=\lambda\cdot\ln 2`, 'Beim Auflösen wird durch $\\lambda$ geteilt.'],
      [r`T_{1/2}=\frac{1}{2\lambda}`, 'Die Hälfte steht im Logarithmus: $\\ln 2$ ist nicht $\\frac{1}{2}$.'],
      [r`\frac{1}{2}=N_0\cdot e^{-\lambda T_{1/2}}`, 'Beim Teilen durch $N_0$ fällt $N_0$ rechts weg.'],
    ],
    'Die Menge am Anfang fällt weg: Die Halbwertszeit ist immer gleich lang.',
    { env: { [r`T_{1/2}`]: r`\ln 2/\lambda` }, fn: { N: ['t', r`N_0\cdot e^{-\lambda t}`] } },
  ),
);
put('p49-1 p50-2', () => {
  const [name, T0, u] = R.pick([
      ['C-14', 5730, 'Jahre'],
      ['Jod-131', 8, 'Tage'],
      ['Cäsium-137', 30, 'Jahre'],
      ['Tritium', 12.3, 'Jahre'],
    ]),
    p = R.pick([80, 70, 60, 40, 30, 20, 10]),
    t = (T0 * Math.log(p / 100)) / Math.log(0.5),
    a = rd(t, T0 > 1000 ? 0 : 2);
  return T(
    `${name} hat die Halbwertszeit ${num(T0)} ${u}. In einer Probe sind noch ${p} % da. Wie alt ist sie?`,
    r`N(t)=N_0\cdot\left(\frac{1}{2}\right)^{t/T_{1/2}}`,
    [
      [`${p} % der Anfangsmenge einsetzen und durch $N_0$ teilen`, r`${p / 100}=\left(\frac{1}{2}\right)^{t/T_{1/2}}`],
      ['Auf beiden Seiten $\\ln$ anwenden', r`\ln(${p / 100})=\frac{t}{T_{1/2}}\cdot\ln\frac{1}{2}`],
      [
        'Nach $t$ auflösen',
        r`t=T_{1/2}\cdot\frac{\ln(${p / 100})}{\ln\frac{1}{2}}`,
        { ask: ['Nach $T_{1/2}$ auflösen', 'Beide Logarithmen abziehen'] },
      ],
      ['Einsetzen und ausrechnen', r`t\approx ${a}\,\text{${u}}`],
    ],
    [
      [r`t=T_{1/2}\cdot(\ln(${p / 100})-\ln\frac{1}{2})`, 'Geteilt wird durch den Logarithmus. Das ist nicht dasselbe wie abziehen.'],
      [r`${rd(1 - p / 100)}=\left(\frac{1}{2}\right)^{t/T_{1/2}}`, `${100 - p} % sind zerfallen. In die Formel gehört, was noch da ist.`],
      [r`t=T_{1/2}\cdot\frac{\ln\frac{1}{2}}{\ln(${p / 100})}`, 'Zähler und Nenner sind vertauscht.'],
    ],
    p > 50
      ? 'Es ist noch mehr als die Hälfte da: Das Alter ist kürzer als eine Halbwertszeit.'
      : 'Weniger als die Hälfte ist da: Das Alter ist länger als eine Halbwertszeit.',
    { env: { [r`T_{1/2}`]: T0, t: `${T0}\\ln(${p / 100})/\\ln(0.5)` }, fn: { N: ['t', r`N_0\cdot(\frac{1}{2})^{t/T_{1/2}}`] } },
  );
});
put('p50-2 s40-1', () => {
  const p = R.pick([2, 3, 4, 5, 6, 8, 10, 12]),
    q = 1 + p / 100,
    t = rd(Math.log(2) / Math.log(q), 1);
  return T(
    `Eine Grösse wächst jedes Jahr um ${p} %. Nach welcher Zeit $T$ hat sie sich verdoppelt?`,
    r`B(t)=A\cdot ${q}^t`,
    [
      ['Nach der Zeit $T$ ist das Doppelte da', `2A=A\\cdot ${q}^T`],
      ['Durch $A$ teilen', `2=${q}^T`, { ask: ['Den Logarithmus nehmen', 'Durch 2 teilen'] }],
      ['Auf beiden Seiten $\\ln$ anwenden', `\\ln 2=T\\cdot\\ln(${q})`],
      ['Nach $T$ auflösen', r`T=\frac{\ln 2}{\ln(${q})}\approx ${t}`],
    ],
    [
      [r`T=\frac{100}{${p}}=${rd(100 / p, 1)}`, 'So lange dauert es ohne Zinseszins. Das Wachstum kommt aber immer auf den neuen Wert.'],
      [r`T=\ln 2-\ln(${q})`, 'Geteilt wird durch den Logarithmus, nicht abgezogen.'],
      [`2A=A\\cdot(1+${q}T)`, 'Das wäre lineares Wachstum.'],
    ],
    `Nach rund ${num(t)} Jahren ist es doppelt so viel, egal wie gross der Anfangswert ist.`,
    { env: { T: `\\ln 2/\\ln(${q})` }, fn: { B: ['t', `A\\cdot ${q}^t`] } },
  );
});
put('p14-1 s07-2', () => {
  const m1 = R.int(2, 9),
    m2 = R.int(1, 9),
    v1 = R.int(3, 12),
    v2 = R.pick([0, 0, R.int(-5, 2)]),
    p = m1 * v1 + m2 * v2,
    u = p / (m1 + m2),
    E = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2,
    dE = E - 0.5 * (m1 + m2) * u * u,
    U = r`\,\text{m/s}`,
    J = r`\,\text{J}`;
  return (
    u % 1 === 0 &&
    u &&
    m1 !== m2 &&
    T(
      `Ein Wagen (${m1} kg, ${v1} m/s) stösst auf einen zweiten (${m2} kg, ${num(v2)} m/s). Sie bleiben aneinander hängen. Wie viel Bewegungsenergie geht verloren?`,
      '',
      [
        ['Der Impuls bleibt erhalten', `${m1}\\cdot ${v1}+${m2}\\cdot ${b(v2)}=(${m1}+${m2})\\cdot u`],
        ['Nach der gemeinsamen Geschwindigkeit auflösen', r`u=\frac{${p}}{${m1 + m2}}=${u}${U}`],
        [
          'Bewegungsenergie vor dem Stoss',
          r`E_1=\frac{1}{2}\cdot ${m1}\cdot ${v1}^2${v2 ? r`+\frac{1}{2}\cdot ${m2}\cdot ${b(v2)}^2` : ''}=${E}${J}`,
          { need: [] },
        ],
        ['Bewegungsenergie nach dem Stoss', r`E_2=\frac{1}{2}\cdot ${m1 + m2}\cdot ${b(u)}^2=${E - dE}${J}`, { need: [0, 1] }],
        [
          'Der Unterschied wird zu Wärme und Verformung',
          `E_1-E_2=${dE}${J}`,
          { ask: ['Der Unterschied wird zu Impuls', 'Der Unterschied ist immer null'] },
        ],
      ],
      [
        [`u=\\frac{${v1}+${b(v2)}}{2}=${(v1 + v2) / 2}${U}`, 'Der Mittelwert stimmt nur bei gleichen Massen.'],
        [
          r`${m1}\cdot ${v1}^2${v2 ? `+${m2}\\cdot ${b(v2)}^2` : ''}=(${m1}+${m2})\cdot u^2`,
          'Hier geht Bewegungsenergie verloren. Erhalten bleibt nur der Impuls.',
        ],
        [r`E_2=\frac{1}{2}\cdot ${m1 + m2}\cdot ${u}=${((m1 + m2) * u) / 2}${J}`, 'Die Geschwindigkeit steht im Quadrat.'],
      ],
      'Beim unelastischen Stoss bleibt der Impuls erhalten, die Bewegungsenergie nicht.',
      { env: { u, E_1: E, E_2: E - dE } },
    )
  );
});
put('s07-1', () =>
  T(
    'Elastischer Stoss: Zeige, dass sich die Körper danach gleich schnell voneinander entfernen, wie sie sich vorher genähert haben.',
    [`m_1v_1+m_2v_2=m_1u_1+m_2u_2`, r`m_1v_1^2+m_2v_2^2=m_1u_1^2+m_2u_2^2`],
    [
      ['Impulssatz nach den Massen ordnen', 'm_1(v_1-u_1)=m_2(u_2-v_2)'],
      ['Energiesatz nach den Massen ordnen', 'm_1(v_1^2-u_1^2)=m_2(u_2^2-v_2^2)', { need: [] }],
      [
        'Im Energiesatz die 3. binomische Formel anwenden',
        'm_1(v_1-u_1)(v_1+u_1)=m_2(u_2-v_2)(u_2+v_2)',
        { need: [1], ask: ['Im Energiesatz die Wurzel ziehen', 'Den Impulssatz quadrieren'] },
      ],
      ['Durch den geordneten Impulssatz teilen', 'v_1+u_1=u_2+v_2'],
      ['Nach den Differenzen ordnen', 'v_1-v_2=u_2-u_1'],
    ],
    [
      ['v_1-v_2=u_1-u_2', 'Die Richtung kehrt sich um: Vorher nähern sie sich, nachher entfernen sie sich.'],
      ['v_1-u_1=u_2-v_2', 'Das gilt nur bei gleichen Massen. Teile den Energiesatz durch den Impulssatz.'],
      ['m_1(v_1-u_1)^2=m_2(u_2-v_2)^2', '$v_1^2-u_1^2$ ist nicht $(v_1-u_1)^2$.'],
    ],
    'Mit dieser Zeile und dem Impulssatz findest du $u_1$ und $u_2$ ohne quadratische Gleichung.',
    {
      env: {
        m_1: 2.5,
        m_2: 1.4,
        v_1: 3,
        v_2: -1.2,
        u_1: r`\frac{2\cdot 1.4\cdot(-1.2)+1.1\cdot 3}{3.9}`,
        u_2: r`\frac{2\cdot 2.5\cdot 3-1.1\cdot(-1.2)}{3.9}`,
      },
    },
  ),
);
put('s01-1', () =>
  T(
    'Leite die Schwingungsdauer des Federpendels her.',
    r`F=-D\cdot s`,
    [
      ['Newton: Kraft ist Masse mal Beschleunigung', r`m\cdot a=-D\cdot s`],
      ['Bei einer Sinusschwingung gilt für die Beschleunigung', r`a=-\omega^2\cdot s`, { need: [] }],
      ['Einsetzen und durch $-s$ teilen', r`m\cdot\omega^2=D`, { ask: ['Einsetzen und durch $m$ teilen', 'Beide Seiten ableiten'] }],
      ['Nach $\\omega$ auflösen', r`\omega=\sqrt{\frac{D}{m}}`],
      ['$\\omega=\\frac{2\\pi}{T}$ einsetzen und nach $T$ auflösen', r`T=2\pi\sqrt{\frac{m}{D}}`],
    ],
    [
      [r`T=2\pi\sqrt{\frac{D}{m}}`, 'Eine härtere Feder schwingt schneller. $D$ muss im Nenner stehen.'],
      [r`\omega=\frac{D}{m}`, 'Links stand $\\omega^2$. Es fehlt die Wurzel.'],
      [r`T=\frac{1}{2\pi}\sqrt{\frac{m}{D}}`, '$T=\\frac{2\\pi}{\\omega}$: Der Faktor $2\\pi$ steht im Zähler.'],
    ],
    'Die Auslenkung kommt nicht vor: Grosse und kleine Schwingungen dauern gleich lang.',
    { env: { [r`\omega`]: r`\sqrt{D/m}`, T: r`2\pi/\omega`, a: r`-\omega^2s`, F: '-Ds' } },
  ),
);
put('s02-1', () =>
  T(
    'Zeige, dass $x(t)=\\hat x\\sin(\\omega_0t)$ die Schwingungsgleichung löst, und bestimme $\\omega_0$.',
    r`m\ddot x=-kx`,
    [
      ['Einmal ableiten', r`\dot x(t)=\hat x\,\omega_0\cos(\omega_0t)`],
      ['Ein zweites Mal ableiten', r`\ddot x(t)=-\hat x\,\omega_0^2\sin(\omega_0t)`],
      [
        'Rechts steckt wieder $x(t)$',
        r`\ddot x(t)=-\omega_0^2\,x(t)`,
        { ask: ['Rechts steht die Geschwindigkeit', 'Ein drittes Mal ableiten'] },
      ],
      ['In die Schwingungsgleichung einsetzen', r`-m\omega_0^2\,x(t)=-k\,x(t)`],
      ['Durch $-x(t)$ teilen und nach $\\omega_0$ auflösen', r`\omega_0=\sqrt{\frac{k}{m}}`],
    ],
    [
      [r`\ddot x(t)=\omega_0^2\,x(t)`, 'Zweimal ableiten macht aus dem Sinus minus Sinus.'],
      [r`\dot x(t)=\hat x\cos(\omega_0t)`, 'Die innere Ableitung $\\omega_0$ fehlt.'],
      [r`\omega_0=\sqrt{\frac{m}{k}}`, 'Eine härtere Feder schwingt schneller. $k$ gehört in den Zähler.'],
    ],
    'Die Amplitude $\\hat x$ fällt weg. Jede Amplitude passt zur Gleichung.',
    {
      env: { [r`\omega_0`]: r`\sqrt{k/m}` },
      fn: { x: ['t', r`\hat x\sin(\omega_0t)`], [r`\dot x`]: ['t', "x'(t)"], [r`\ddot x`]: ['t', "x''(t)"] },
    },
  ),
);
put('s01-2', () =>
  T(
    'Leite die Schwingungsdauer des Fadenpendels für kleine Winkel her.',
    '',
    [
      ['Die Rückstellkraft entlang des Bogens', r`F=-mg\sin\alpha`],
      ['Für kleine Winkel gilt', r`\sin\alpha\approx\alpha=\frac{s}{l}`, { need: [] }],
      ['In die Kraft einsetzen', r`F\approx-\frac{mg}{l}\cdot s`],
      [
        'Mit dem Federgesetz $F=-D\\cdot s$ vergleichen',
        r`D=\frac{mg}{l}`,
        { ask: ['Mit der Gewichtskraft vergleichen', 'Nach $l$ auflösen'] },
      ],
      ['In die Formel für das Federpendel einsetzen', r`T=2\pi\sqrt{\frac{m}{D}}=2\pi\sqrt{\frac{l}{g}}`],
    ],
    [
      [r`T=2\pi\sqrt{\frac{g}{l}}`, 'Ein langes Pendel schwingt langsam. $l$ muss im Zähler stehen.'],
      [r`D=mg\,l`, 'Beim Vergleich bleibt $l$ im Nenner.'],
      [r`F=-mg\cos\alpha`, 'In der Ruhelage ist die Rückstellkraft null. Das passt nur zum Sinus.'],
    ],
    'Die Masse fällt weg. Es zählen nur Länge und Ortsfaktor.',
    { env: { [r`\alpha`]: 0.05, s: '0.05l', F: r`-mg\sin 0.05`, D: 'mg/l', T: r`2\pi\sqrt{l/g}` } },
  ),
);
put('s03-1', () =>
  T(
    'Eine Schallquelle fährt mit $v_S$ auf dich zu. Leite die Frequenz $f_B$ her, die du hörst.',
    '',
    [
      ['Wellenlänge, wenn die Quelle ruht', r`\lambda=c\cdot T`],
      [
        'In der Zeit $T$ fährt die Quelle ihrer Welle nach',
        r`\lambda_B=c\cdot T-v_S\cdot T`,
        { ask: ['In der Zeit $T$ fährt die Quelle ihrer Welle davon', 'Die Welle wird schneller'] },
      ],
      ['$T$ ausklammern und $T=\\frac{1}{f_S}$ einsetzen', r`\lambda_B=\frac{c-v_S}{f_S}`],
      ['Die gehörte Frequenz', r`f_B=\frac{c}{\lambda_B}`, { need: [] }],
      ['$\\lambda_B$ einsetzen', r`f_B=f_S\cdot\frac{c}{c-v_S}`],
    ],
    [
      [r`f_B=f_S\cdot\frac{c}{c+v_S}`, 'So klingt es, wenn die Quelle wegfährt: tiefer.'],
      [r`\lambda_B=c\cdot T+v_S\cdot T`, 'Die Quelle kommt näher. Die Wellenlänge wird kürzer.'],
      [r`f_B=c\cdot\lambda_B`, '$c=\\lambda\\cdot f$: Die Frequenz ist ein Quotient.'],
    ],
    'Kommt die Quelle näher, wird der Nenner kleiner und der Ton höher.',
    { env: { c: 340, v_S: 30, f_S: 440, T: '1/440', [r`\lambda`]: '340/440', [r`\lambda_B`]: '310/440', f_B: '440\\cdot 340/310' } },
  ),
);
put('s05-2', () => {
  const n = R.int(2, 5),
    L = R.pick([0.6, 0.8, 1.2, 1.5, 2]),
    l = (2 * L) / n,
    f = R.int(3, 20) * 20,
    c = l * f;
  return (
    rd(l, 3) === l &&
    T(
      `Eine ${num(L)} m lange Saite schwingt mit ${n} Bäuchen, die Wellen laufen mit ${num(rd(c, 3))} m/s. Bestimme die Frequenz.`,
      '',
      [
        ['Zwischen zwei Knoten liegt eine halbe Wellenlänge', r`L=n\cdot\frac{\lambda}{2}`],
        ['Nach $\\lambda$ auflösen', r`\lambda=\frac{2L}{n}`, { ask: ['Nach $n$ auflösen', 'Durch 2 teilen'] }],
        ['Die Zahlen einsetzen', r`\lambda=\frac{2\cdot ${L}\,\text{m}}{${n}}=${l}\,\text{m}`],
        ['Aus $c=\\lambda\\cdot f$ folgt die Frequenz', r`f=\frac{c}{\lambda}=${f}\,\text{Hz}`],
      ],
      [
        [r`\lambda=\frac{L}{n}`, 'Ein Bauch ist nur eine halbe Wellenlänge lang.'],
        [r`f=c\cdot\lambda=${rd(c * l, 2)}\,\text{Hz}`, 'Aus $c=\\lambda f$ folgt ein Quotient, kein Produkt.'],
        [r`L=n\cdot\lambda`, 'Pro Bauch passt eine halbe Wellenlänge auf die Saite.'],
      ],
      `Das ist das ${n}-Fache der Grundfrequenz ${num(rd(f / n, 1))} Hz.`,
      { env: { n, L, [r`\lambda`]: l, c, f } },
    )
  );
});
put('s05-3', () =>
  T(
    'Leite den Abstand $\\Delta x$ der hellen Streifen beim Doppelspalt her. $d$ ist der Spaltabstand, $L$ der Abstand zum Schirm.',
    '',
    [
      ['Der Gangunterschied der beiden Strahlen', r`\Delta s=d\cdot\sin\alpha`],
      [
        'Hell ist es bei ganzen Wellenlängen',
        r`d\cdot\sin\alpha=k\cdot\lambda`,
        { ask: ['Hell ist es bei halben Wellenlängen', 'Hell ist es bei Gangunterschied $d$'] },
      ],
      ['Für kleine Winkel gilt', r`\sin\alpha\approx\tan\alpha=\frac{x_k}{L}`, { need: [] }],
      ['Einsetzen', r`d\cdot\frac{x_k}{L}\approx k\cdot\lambda`],
      ['Nach dem Ort des Streifens auflösen', r`x_k\approx k\cdot\frac{\lambda L}{d}`],
      ['Von $k$ zu $k+1$ ist der Unterschied', r`\Delta x\approx\frac{\lambda L}{d}`],
    ],
    [
      [r`\Delta x\approx\frac{\lambda d}{L}`, 'Weiter weg liegen die Streifen weiter auseinander. $L$ gehört in den Zähler.'],
      [r`d\cdot\sin\alpha=\frac{\lambda}{2}`, 'Bei einer halben Wellenlänge löschen sich die Wellen aus.'],
      [r`x_k\approx k\cdot\frac{d}{\lambda L}`, 'Beim Auflösen wird mit $L$ multipliziert und durch $d$ geteilt.'],
    ],
    'Ein kleinerer Spaltabstand zieht das Muster auseinander.',
    {
      env: {
        k: 2,
        d: 7,
        [r`\lambda`]: 0.35,
        L: 9,
        [r`\alpha`]: r`\arcsin 0.1`,
        x_k: r`9\tan(\arcsin 0.1)`,
        [r`\Delta x`]: '0.45',
        [r`\Delta s`]: 0.7,
      },
    },
  ),
);
put('s08-1', () =>
  T(
    'Leite die Wurfweite $W$ beim schiefen Wurf vom Boden aus her.',
    [r`x(t)=v_0t\cos\beta`, r`y(t)=v_0t\sin\beta-\frac{g}{2}t^2`],
    [
      ['Bei der Landung ist die Höhe null', r`v_0t\sin\beta-\frac{g}{2}t^2=0`],
      ['Durch $t$ teilen und nach der Flugzeit auflösen', r`t=\frac{2v_0\sin\beta}{g}`],
      [
        'Die Flugzeit in $x(t)$ einsetzen',
        r`W=v_0\cdot\frac{2v_0\sin\beta}{g}\cdot\cos\beta`,
        { ask: ['Die Flugzeit in $y(t)$ einsetzen', 'Die Flugzeit halbieren'] },
      ],
      ['Zusammenfassen', r`W=\frac{v_0^2\cdot 2\sin\beta\cos\beta}{g}`],
      ['$2\\sin\\beta\\cos\\beta=\\sin 2\\beta$ verwenden', r`W=\frac{v_0^2\sin 2\beta}{g}`],
    ],
    [
      [r`t=\frac{v_0\sin\beta}{g}`, 'Das ist die Zeit bis zum höchsten Punkt, also erst die Hälfte.'],
      [r`W=\frac{v_0^2\sin^2\beta}{g}`, '$\\sin\\beta\\cos\\beta$ ist nicht $\\sin^2\\beta$.'],
      [r`W=\frac{v_0\sin 2\beta}{g}`, '$v_0$ kommt zweimal vor, also $v_0^2$.'],
    ],
    '$\\sin 2\\beta$ ist bei $\\beta=45^\\circ$ am grössten: Dann fliegt der Ball am weitesten.',
    { startC: ['1=1'], env: { [r`\beta`]: 0.6, t: r`2v_0\sin\beta/g`, W: r`v_0t\cos\beta` } },
  ),
);
put('s09-1', () => {
  const D = R.pick([20, 40, 50, 80, 100, 200]),
    a = R.int(1, 4) / 10,
    c = rd(a + R.int(1, 5) / 10, 1),
    W = rd((D * (c * c - a * a)) / 2, 3),
    J = r`\,\text{J}`;
  return T(
    `Eine Feder ($D=${D}\\,\\text{N/m}$) ist schon um ${num(a)} m gedehnt. Welche Arbeit braucht es, um sie auf ${num(c)} m zu dehnen?`,
    r`F(s)=D\cdot s`,
    [
      ['Arbeit ist das Integral der Kraft über den Weg', r`W=\int_{${a}}^{${c}}D\cdot s\,ds`],
      ['Eine Stammfunktion bestimmen', r`G(s)=\frac{1}{2}Ds^2`],
      ['Hauptsatz: obere Grenze minus untere Grenze', `W=G(${c})-G(${a})`],
      ['Die Zahlen einsetzen', r`W=\frac{1}{2}\cdot ${D}\cdot(${c}^2-${a}^2)`],
      ['Ausrechnen', `W=${W}${J}`],
    ],
    [
      [r`W=\frac{1}{2}\cdot ${D}\cdot(${c}-${a})^2`, 'Die Kraft ist am Anfang nicht null. Zuerst quadrieren, dann abziehen.'],
      [`W=${D}\\cdot(${c}-${a})`, 'Die Kraft wächst mit der Dehnung. Kraft mal Weg geht nur bei konstanter Kraft.'],
      [r`W=\frac{1}{2}\cdot ${D}\cdot ${c}^2`, `Das wäre die Arbeit aus der Ruhelage. Der Anfang bei ${num(a)} m muss weg.`],
    ],
    'Die Arbeit ist die Fläche unter der Geraden $F=D\\cdot s$, hier ein Trapez.',
    { env: { D, W: r`\frac{1}{2}${D}(${c}^2-${a}^2)` }, fn: { G: ['s', r`\frac{1}{2}Ds^2`], F: ['s', 'Ds'] } },
  );
});
put('s09-2', () =>
  T(
    'Welche Arbeit verrichtet das Feld der Ladung $Q$ an $q$ zwischen den Abständen $r_1$ und $r_2$? Kürze: $k=\\frac{1}{4\\pi\\varepsilon_0}$.',
    r`F(r)=k\cdot\frac{Qq}{r^2}`,
    [
      ['Arbeit ist das Integral der Kraft über den Weg', r`W=\int_{r_1}^{r_2}k\cdot\frac{Qq}{r^2}\,dr`],
      ['Die Konstanten vor das Integral ziehen', r`W=kQq\cdot\int_{r_1}^{r_2}\frac{1}{r^2}\,dr`],
      [
        'Eine Stammfunktion von $\\frac{1}{r^2}$',
        r`G(r)=-\frac{1}{r}`,
        { need: [], ask: ['Die Ableitung von $\\frac{1}{r^2}$', 'Eine Stammfunktion von $r^2$'] },
      ],
      ['Die Grenzen einsetzen', r`W=kQq\cdot\left(-\frac{1}{r_2}+\frac{1}{r_1}\right)`],
      ['Umstellen', r`W=kQq\cdot\left(\frac{1}{r_1}-\frac{1}{r_2}\right)`],
    ],
    [
      [r`W=kQq\cdot\left(\frac{1}{r_2}-\frac{1}{r_1}\right)`, 'Die Stammfunktion hat ein Minus. Dadurch dreht sich die Reihenfolge.'],
      [r`W=\frac{kQq}{r_1^2}\cdot(r_2-r_1)`, 'Die Kraft ändert sich unterwegs. Kraft mal Weg geht hier nicht.'],
      [r`W=kQq\cdot\frac{1}{r_1-r_2}`, 'Brüche darf man nicht zusammenziehen, indem man die Nenner abzieht.'],
    ],
    'Geht $r_2$ gegen unendlich, bleibt $\\frac{kQq}{r_1}$ übrig.',
    { env: { r_1: 1.2, r_2: 3.1, W: r`kQq(1/1.2-1/3.1)` }, fn: { F: ['r', r`k\frac{Qq}{r^2}`], G: ['r', r`-\frac{1}{r}`] } },
  ),
);
put('s11-1', () =>
  T(
    'Bestimme das Trägheitsmoment eines Stabs (Masse $m$, Länge $l$) um eine Achse am Ende.',
    '',
    [
      ['Um die Mitte gilt für den Stab', r`J_S=\frac{1}{12}ml^2`],
      ['Abstand der neuen Achse vom Schwerpunkt', r`d=\frac{l}{2}`, { need: [] }],
      [
        'Satz von Steiner mit $d$ einsetzen',
        r`J_A=\frac{1}{12}ml^2+m\left(\frac{l}{2}\right)^2`,
        { ask: ['Energieerhaltung mit $d$ einsetzen', 'Das Integral über die Masse bilden'] },
      ],
      ['Das Quadrat ausrechnen', r`J_A=\frac{1}{12}ml^2+\frac{1}{4}ml^2`],
      ['Die Brüche addieren', r`J_A=\frac{1}{3}ml^2`],
    ],
    [
      [r`J_A=\frac{1}{12}ml^2+\frac{1}{2}ml^2`, 'Der Abstand wird quadriert: $\\left(\\frac{l}{2}\\right)^2=\\frac{l^2}{4}$.'],
      [r`J_A=\frac{1}{16}ml^2`, 'Brüche addiert man über den gemeinsamen Nenner: $\\frac{1}{12}+\\frac{3}{12}$.'],
      [
        r`J_A=\frac{1}{12}ml^2-m\left(\frac{l}{2}\right)^2`,
        'Der Steiner-Anteil kommt immer dazu. Um den Schwerpunkt ist $J$ am kleinsten.',
      ],
    ],
    'Am Ende angefasst ist der Stab viermal so träge wie in der Mitte.',
    { env: { J_S: r`\frac{1}{12}ml^2`, d: 'l/2', J_A: 'ml^2/3' } },
  ),
);
put('s11-2', () =>
  T(
    'Drücke die Rotationsenergie durch Drehimpuls $L$ und Trägheitsmoment $J$ aus.',
    r`E=\frac{1}{2}J\omega^2`,
    [
      ['Definition des Drehimpulses', r`L=J\cdot\omega`],
      ['Nach $\\omega$ auflösen', r`\omega=\frac{L}{J}`],
      ['In die Energie einsetzen', r`E=\frac{1}{2}J\cdot\left(\frac{L}{J}\right)^2`],
      ['Den Bruch quadrieren', r`E=\frac{1}{2}J\cdot\frac{L^2}{J^2}`, { ask: ['Mit $J$ erweitern', 'Nach $L$ auflösen'] }],
      ['Durch $J$ kürzen', r`E=\frac{L^2}{2J}`],
    ],
    [
      [r`E=\frac{L^2}{2}`, '$J$ kürzt sich nur einmal. Eines bleibt im Nenner.'],
      [r`E=\frac{L^2J}{2}`, 'Im Nenner steht $J^2$, im Zähler nur $J$.'],
      [r`\omega=\frac{J}{L}`, 'Aus $L=J\\omega$ folgt $\\omega=\\frac{L}{J}$.'],
    ],
    'Zieht eine Eisläuferin die Arme an, bleibt $L$ gleich, $J$ sinkt und die Energie steigt.',
    { env: { L: r`J\omega`, E: r`\frac{1}{2}J\omega^2` } },
  ),
);
put('s16-1', () =>
  T(
    'Leite das Feld einer Punktladung $Q$ aus dem Gaussschen Gesetz her. Nimm eine Kugel mit Radius $r$ um die Ladung.',
    '',
    [
      ['Gausssches Gesetz: Fluss durch die Kugel', r`\Phi=\frac{Q}{\varepsilon_0}`],
      [
        '$E$ ist überall auf der Kugel gleich: Feld mal Oberfläche',
        r`\Phi=E\cdot 4\pi r^2`,
        { need: [], ask: ['$E$ ist überall auf der Kugel null', 'Feld mal Volumen der Kugel'] },
      ],
      ['Gleichsetzen', r`E\cdot 4\pi r^2=\frac{Q}{\varepsilon_0}`],
      ['Nach $E$ auflösen', r`E=\frac{Q}{4\pi\varepsilon_0r^2}`],
    ],
    [
      [r`\Phi=E\cdot\frac{4}{3}\pi r^3`, 'Das ist das Volumen. Für den Fluss zählt die Oberfläche.'],
      [r`E=\frac{Q}{4\pi\varepsilon_0r}`, 'Die Oberfläche wächst mit $r^2$.'],
      [r`\Phi=Q\cdot\varepsilon_0`, 'Im Gaussschen Gesetz wird durch $\\varepsilon_0$ geteilt.'],
    ],
    'Das ist das Coulomb-Feld: Im doppelten Abstand bleibt ein Viertel.',
    { env: { E: r`\frac{Q}{4\pi\varepsilon_0r^2}`, [r`\Phi`]: r`Q/\varepsilon_0` } },
  ),
);
put('s16-1', () =>
  T(
    'Leite die Kapazität eines Plattenkondensators her (Fläche $A$, Abstand $d$).',
    '',
    [
      ['Das Feld zwischen den Platten', r`E=\frac{Q}{\varepsilon_0A}`],
      ['Spannung ist Feld mal Abstand', r`U=E\cdot d`, { need: [] }],
      ['$E$ einsetzen', r`U=\frac{Q\cdot d}{\varepsilon_0A}`],
      [
        'Kapazität ist Ladung durch Spannung',
        r`C=\frac{Q}{U}`,
        { need: [], ask: ['Kapazität ist Ladung mal Spannung', 'Kapazität ist Spannung durch Ladung'] },
      ],
      ['$U$ einsetzen und $Q$ kürzen', r`C=\frac{\varepsilon_0A}{d}`],
    ],
    [
      [r`C=\frac{\varepsilon_0d}{A}`, 'Grosse Platten speichern mehr Ladung. $A$ gehört in den Zähler.'],
      [r`U=\frac{E}{d}`, 'Aus $E=\\frac{U}{d}$ folgt $U=E\\cdot d$.'],
      [r`C=\frac{\varepsilon_0A}{Qd}`, 'Die Ladung kürzt sich weg.'],
    ],
    'Die Kapazität hängt nur von der Bauform ab, nicht von Ladung oder Spannung.',
    { env: { E: r`\frac{Q}{\varepsilon_0A}`, U: 'Ed', C: 'Q/U' } },
  ),
);
put('s17-1', () =>
  T(
    'Leite die Spannung am Kondensator beim Aufladen her. Es ist $\\tau=RC$, und am Anfang ist $U_C(0)=0$.',
    '',
    [
      ['Maschenregel: Die Spannungen addieren sich zu $U_0$', r`\tau\cdot U_C'(t)+U_C(t)=U_0`],
      ['Die Variablen trennen', r`\frac{U_C'(t)}{U_0-U_C(t)}=\frac{1}{\tau}`],
      ['Beide Seiten integrieren', r`-\ln(U_0-U_C(t))=\frac{t}{\tau}+K`, { ask: ['Beide Seiten ableiten', 'Beide Seiten quadrieren'] }],
      ['Mit $U_C(0)=0$ die Konstante bestimmen', r`K=-\ln(U_0)`],
      ['Einsetzen und mit der $e$-Funktion auflösen', r`U_0-U_C(t)=U_0\cdot e^{-t/\tau}`],
      ['Nach $U_C(t)$ auflösen', r`U_C(t)=U_0\,(1-e^{-t/\tau})`],
    ],
    [
      [r`U_C(t)=U_0\cdot e^{-t/\tau}`, 'Das ist das Entladen. Beim Aufladen beginnt die Spannung bei null.'],
      [r`\ln(U_0-U_C(t))=\frac{t}{\tau}+K`, 'Die innere Ableitung von $U_0-U_C$ ist negativ. Darum steht ein Minus davor.'],
      ['K=0', 'Setze $t=0$ und $U_C(0)=0$ ein.'],
      [r`U_C(t)=U_0\,(1-e^{t/\tau})`, 'Im Exponenten steht ein Minus. Sonst würde die Spannung unendlich gross.'],
    ],
    'Nach der Zeit $\\tau$ sind etwa 63 % der Spannung erreicht.',
    { env: { K: r`-\ln(U_0)`, U_0: 5.5, t: 1.1, [r`\tau`]: 1.7 }, fn: { U_C: ['t', r`U_0(1-e^{-t/\tau})`] } },
  ),
);
put('s17-2', () =>
  T(
    'Leite die Ladung beim Entladen eines Kondensators her. Es ist $\\tau=RC$.',
    r`Q'(t)=-\frac{1}{\tau}\cdot Q(t)`,
    [
      ['Durch $Q(t)$ teilen: Die Variablen sind getrennt', r`\frac{Q'(t)}{Q(t)}=-\frac{1}{\tau}`],
      ['Beide Seiten integrieren', r`\ln Q(t)=-\frac{t}{\tau}+K`],
      ['Mit der $e$-Funktion auflösen', r`Q(t)=e^K\cdot e^{-t/\tau}`],
      ['Den Startwert $Q(0)=Q_0$ einsetzen', r`Q_0=e^K`, { ask: ['Den Endwert einsetzen', 'Die Konstante null setzen'] }],
      ['Die Lösung aufschreiben', r`Q(t)=Q_0\cdot e^{-t/\tau}`],
    ],
    [
      [r`Q(t)=e^{-t/\tau}+Q_0`, 'Aus dem Summanden im Exponenten wird ein Faktor, kein Summand.'],
      [r`Q(t)=Q_0\cdot e^{t/\tau}`, 'Die Ladung nimmt ab. Im Exponenten steht ein Minus.'],
      [r`Q(t)=Q_0\,(1-\frac{t}{\tau})`, 'Die Ladung nimmt nicht gleichmässig ab: Je weniger da ist, desto langsamer.'],
    ],
    'Nach der Zeit $\\tau$ sind noch etwa 37 % der Ladung da.',
    { env: { Q_0: 3.2, K: r`\ln(3.2)`, t: 1.3, [r`\tau`]: 2.1 }, fn: { Q: ['t', r`3.2e^{-t/\tau}`] } },
  ),
);
put('s18-1', () =>
  T(
    'Leite das Magnetfeld $B$ im Abstand $r$ von einem langen geraden Draht her.',
    '',
    [
      ['Ampèresches Gesetz für einen Kreis um den Draht', r`\oint\vec B\cdot d\vec s=\mu_0I`, { c: r`2\pi rB=\mu_0I` }],
      [
        '$B$ ist auf dem Kreis überall gleich gross',
        r`\oint\vec B\cdot d\vec s=B\cdot 2\pi r`,
        { c: 0, need: [], ask: ['$B$ ist auf dem Kreis überall null', 'Feld mal Kreisfläche rechnen'] },
      ],
      ['Beides gleichsetzen', r`B\cdot 2\pi r=\mu_0I`],
      ['Nach $B$ auflösen', r`B=\frac{\mu_0I}{2\pi r}`],
    ],
    [
      [r`B\cdot\pi r^2=\mu_0I`, 'Es zählt der Umfang des Kreises, nicht seine Fläche.'],
      [r`B=\frac{\mu_0I}{4\pi r^2}`, 'Beim Draht nimmt das Feld mit $\\frac{1}{r}$ ab.'],
      [r`B=\mu_0I\cdot 2\pi r`, 'Weiter weg wird das Feld schwächer. $r$ gehört in den Nenner.'],
    ],
    'Im doppelten Abstand ist das Feld halb so stark.',
    { env: { B: r`\frac{\mu_0I}{2\pi r}` } },
  ),
);
put('s19-2', () =>
  T(
    'Ein Teilchen fliegt senkrecht in ein Magnetfeld. Zeige, dass die Umlaufzeit nicht vom Tempo abhängt.',
    '',
    [
      ['Die Lorentzkraft ist die Radialkraft', r`Q\,v\,B=\frac{mv^2}{r}`],
      ['Nach dem Radius auflösen', r`r=\frac{mv}{QB}`],
      ['Die Umlaufzeit ist Umfang durch Tempo', r`T=\frac{2\pi r}{v}`, { need: [] }],
      ['Den Radius einsetzen', r`T=\frac{2\pi}{v}\cdot\frac{mv}{QB}`],
      ['Durch $v$ kürzen', r`T=\frac{2\pi m}{QB}`, { ask: ['Durch $m$ kürzen', 'Mit $v$ multiplizieren'] }],
    ],
    [
      [r`r=\frac{QB}{mv}`, 'Schnelle Teilchen fliegen grössere Kreise. $v$ gehört in den Zähler.'],
      [r`T=\frac{v}{2\pi r}`, 'Zeit ist Weg durch Tempo.'],
      [r`T=\frac{2\pi mv}{QB}`, 'Das Tempo kürzt sich weg.'],
    ],
    'Schnellere Teilchen fliegen grössere Kreise, brauchen aber gleich lang.',
    { env: { r: r`\frac{mv}{QB}`, T: r`2\pi r/v` } },
  ),
);
put('s20-1', () =>
  T(
    'Ein Stab der Länge $L$ wird mit $v$ auf Schienen senkrecht durch ein Magnetfeld $B$ gezogen. Leite den Betrag der induzierten Spannung her.',
    '',
    [
      ['Der Weg des Stabs', r`x(t)=v\cdot t`],
      ['Die Fläche der Leiterschleife', r`A(t)=L\cdot x(t)=L\cdot v\cdot t`],
      ['Fluss ist Feld mal Fläche', r`\Phi(t)=B\cdot L\cdot v\cdot t`],
      [
        'Induktionsgesetz: Betrag der Ableitung des Flusses',
        r`U=|\Phi'(t)|=B\cdot L\cdot v`,
        { ask: ['Induktionsgesetz: das Integral des Flusses', 'Den Fluss durch die Fläche teilen'] },
      ],
    ],
    [
      [r`U=B\cdot L\cdot v\cdot t`, 'Das ist der Fluss. Die Spannung ist seine Änderung pro Zeit.'],
      [r`\Phi(t)=\frac{B}{L\cdot v\cdot t}`, 'Fluss ist Feld mal Fläche.'],
      [r`U=B\cdot L\cdot\frac{v}{t}`, 'Die Ableitung von $t$ ist 1. Die Zeit fällt ganz weg.'],
    ],
    'Bei konstantem Tempo ist auch die Spannung konstant.',
    { env: { t: 1.7, U: 'BLv' }, fn: { x: ['t', 'vt'], A: ['t', 'Lvt'], [r`\Phi`]: ['t', 'BLvt'] } },
  ),
);
put('s20-1', () =>
  T(
    'Eine Spule mit $N$ Windungen dreht sich mit $\\omega$ in einem Magnetfeld. Leite die induzierte Spannung her.',
    '',
    [
      ['Der Winkel zwischen Feld und Fläche wächst gleichmässig', r`\theta=\omega t`],
      ['Der Fluss durch eine Windung', r`\Phi(t)=BA\cos(\omega t)`],
      [
        'Den Fluss mit der Kettenregel ableiten',
        r`\Phi'(t)=-BA\,\omega\sin(\omega t)`,
        { ask: ['Den Fluss integrieren', 'Den Fluss mit $\\omega$ multiplizieren'] },
      ],
      ['Induktionsgesetz mit $N$ Windungen', r`U(t)=-N\cdot\Phi'(t)`],
      ['Einsetzen: Minus mal minus gibt plus', r`U(t)=NBA\,\omega\sin(\omega t)`],
    ],
    [
      [r`\Phi'(t)=-BA\sin(\omega t)`, 'Die innere Ableitung $\\omega$ fehlt.'],
      [r`U(t)=NBA\,\omega\cos(\omega t)`, 'Beim Ableiten wird aus dem Kosinus ein Sinus.'],
      [r`U(t)=-NBA\,\omega\sin(\omega t)`, 'Das Minus im Induktionsgesetz hebt das Minus der Ableitung auf.'],
    ],
    'So entsteht Wechselspannung. Schnelleres Drehen gibt mehr Spannung und eine höhere Frequenz.',
    { env: { t: 1.7, [r`\theta`]: r`\omega t` }, fn: { [r`\Phi`]: ['t', r`BA\cos(\omega t)`], U: ['t', r`NBA\omega\sin(\omega t)`] } },
  ),
);
const CLOCK = {
  x: [-0.8, 8.8],
  y: [-0.9, 5],
  lines: [
    [0, 0, 8, 0, 'muted'],
    [0, 4, 8, 4, 'muted'],
    [1, 0, 6, 4, 'a'],
    [6, 0, 6, 4, 't', true],
  ],
  text: [
    [2.6, 2.5, "c·T'"],
    [6.9, 2, 'c·T₀'],
    [3.5, -0.5, "v·T'"],
  ],
};
put('s21-1', () =>
  T(
    "Leite die Zeitdilatation mit der Lichtuhr her. In der bewegten Uhr läuft das Licht für uns schräg. Die Uhr selbst misst $T_0$, wir messen $T'$.",
    '',
    [
      ['Satz des Pythagoras im rechtwinkligen Dreieck', "(c\\,T')^2=(c\\,T_0)^2+(v\\,T')^2"],
      ["Alles mit $T'$ auf eine Seite bringen", "c^2T'^2-v^2T'^2=c^2T_0^2"],
      ["$T'^2$ ausklammern", "T'^2(c^2-v^2)=c^2T_0^2"],
      ['Durch $c^2$ teilen', r`T'^2\left(1-\frac{v^2}{c^2}\right)=T_0^2`, { ask: ['Durch $v^2$ teilen', 'Mit $c^2$ multiplizieren'] }],
      ['Auflösen und die Wurzel ziehen', r`T'=\frac{T_0}{\sqrt{1-\frac{v^2}{c^2}}}`],
    ],
    [
      [r`T'=T_0\cdot\sqrt{1-\frac{v^2}{c^2}}`, "So wäre $T'$ kürzer. Der schräge Weg ist aber länger, also dauert es länger."],
      ["(c\\,T_0)^2=(c\\,T')^2+(v\\,T')^2", "Der schräge Weg $c\\,T'$ ist die Hypotenuse."],
      [r`T'=\frac{T_0}{1-\frac{v^2}{c^2}}`, "Links stand $T'^2$. Es fehlt die Wurzel."],
    ],
    'Bewegte Uhren gehen langsamer. Der Faktor vor $T_0$ heisst $\\gamma$.',
    { env: { c: 3, v: 1.8, T_0: 2, "T'": 2.5 }, fig: CLOCK },
  ),
);
put('s21-2', () =>
  T(
    'Ein Myon fliegt mit $v$ zur Erde. Leite her, wie lang die Strecke $L_0$ aus seiner Sicht ist.',
    "T'=\\gamma\\,T_0",
    [
      ["Sicht der Erde: Der Flug dauert $T'$", "L_0=v\\cdot T'"],
      ['Sicht des Myons: Der Flug dauert nur $T_0$', 'L=v\\cdot T_0', { need: [] }],
      ['Die Zeitdilatation in die Strecke der Erde einsetzen', r`L_0=v\cdot\gamma\,T_0`, { need: [0] }],
      [
        'Darin steckt die Strecke des Myons',
        r`L_0=\gamma\cdot L`,
        { ask: ['Die Geschwindigkeit null setzen', 'Beide Zeiten gleichsetzen'] },
      ],
      ['Nach $L$ auflösen', r`L=\frac{L_0}{\gamma}`],
    ],
    [
      [r`L=\gamma\cdot L_0`, '$\\gamma$ ist grösser als 1. Bewegte Strecken sind aber verkürzt.'],
      ["L=v\\cdot T'", "$T'$ misst die Erde. Für das Myon vergeht nur $T_0$."],
      [r`L=\frac{L_0}{\gamma^2}`, 'Der Faktor $\\gamma$ kommt nur einmal vor.'],
    ],
    'Darum erreicht das Myon den Boden: Für die Erde lebt es länger, für das Myon ist der Weg kürzer.',
    { env: { [r`\gamma`]: 1.8, T_0: 2.2, "T'": 3.96, v: 2.9, L_0: '2.9\\cdot 3.96', L: '2.9\\cdot 2.2' } },
  ),
);
put('s22-1', () =>
  T(
    'Leite den Zusammenhang zwischen Energie $E$ und Impuls $p$ her.',
    [r`E=\gamma mc^2`, r`p=\gamma mv`],
    [
      ['Beides quadrieren und $p^2c^2$ abziehen', r`E^2-p^2c^2=\gamma^2m^2c^4-\gamma^2m^2v^2c^2`],
      ['Gemeinsame Faktoren ausklammern', r`E^2-p^2c^2=\gamma^2m^2c^4\left(1-\frac{v^2}{c^2}\right)`],
      [
        'Die Klammer ist genau $\\frac{1}{\\gamma^2}$',
        'E^2-p^2c^2=m^2c^4',
        { ask: ['Die Klammer ist genau $\\gamma^2$', 'Die Klammer ist null'] },
      ],
      ['Nach $E^2$ auflösen', 'E^2=m^2c^4+p^2c^2'],
    ],
    [
      ['E=mc^2+pc', 'Die Wurzel darf man nicht aus jedem Summanden einzeln ziehen.'],
      [r`E^2-p^2c^2=\gamma^2m^2c^4`, 'Die Klammer fehlt. Sie kürzt $\\gamma^2$ weg.'],
      ['E^2=m^2c^4-p^2c^2', 'Beim Hinüberbringen wechselt $p^2c^2$ das Vorzeichen.'],
    ],
    'Für Licht ist $m=0$. Dann bleibt $E=p\\,c$.',
    { env: { c: 3, v: 1.8, [r`\gamma`]: 1.25, E: r`\gamma mc^2`, p: r`\gamma mv` } },
  ),
);
put('s24-1', () =>
  T(
    'Leite den Impuls eines Photons aus seiner Wellenlänge her.',
    '',
    [
      ['Energie eines Photons nach Planck', r`E=h\cdot f`],
      ['Energie eines Teilchens ohne Masse', r`E=p\cdot c`, { need: [] }],
      ['Gleichsetzen', r`p\cdot c=h\cdot f`],
      ['Durch $c$ teilen', r`p=\frac{h\cdot f}{c}`],
      [
        '$\\frac{f}{c}=\\frac{1}{\\lambda}$ einsetzen',
        r`p=\frac{h}{\lambda}`,
        { ask: ['$\\frac{f}{c}=\\lambda$ einsetzen', 'Mit $\\lambda$ multiplizieren'] },
      ],
    ],
    [
      [r`p=h\cdot\lambda`, 'Kurzwelliges Licht hat mehr Impuls. $\\lambda$ gehört in den Nenner.'],
      [r`E=\frac{h}{f}`, 'Blaues Licht hat mehr Energie: Es ist ein Produkt.'],
      [r`p=h\cdot f\cdot c`, 'Beim Auflösen nach $p$ wird durch $c$ geteilt.'],
    ],
    'Photonen haben Impuls, obwohl sie keine Masse haben.',
    { env: { [r`\lambda`]: 'c/f', E: 'hf', p: 'hf/c' } },
  ),
);
put('s25-1', () =>
  T(
    'Elektronen werden mit der Spannung $U$ beschleunigt. Leite ihre de-Broglie-Wellenlänge her.',
    '',
    [
      ['Die elektrische Arbeit wird zu Bewegungsenergie', r`e\,U=\frac{1}{2}m_ev^2`],
      ['Mit $2m_e$ multiplizieren', r`2m_e\,e\,U=(m_ev)^2`, { ask: ['Durch $m_e$ teilen', 'Die Wurzel ziehen'] }],
      ['Die Wurzel ziehen: Rechts steht der Impuls', r`p=\sqrt{2m_e\,e\,U}`],
      ['Wellenlänge nach de Broglie', r`\lambda=\frac{h}{p}`, { need: [] }],
      ['Den Impuls einsetzen', r`\lambda=\frac{h}{\sqrt{2m_e\,e\,U}}`],
    ],
    [
      [r`\lambda=\frac{h}{2m_e\,e\,U}`, 'Das wäre $\\frac{h}{p^2}$. Es fehlt die Wurzel.'],
      [r`\lambda=h\cdot p`, 'Schnelle Teilchen haben kurze Wellenlängen. $p$ steht im Nenner.'],
      [r`p=\sqrt{\frac{2e\,U}{m_e}}`, 'Das ist die Geschwindigkeit, nicht der Impuls.'],
    ],
    'Viermal so viel Spannung halbiert die Wellenlänge.',
    { env: { e: 1.6, U: 2.3, m_e: 0.9, v: r`\sqrt{2eU/m_e}`, p: 'm_ev', [r`\lambda`]: 'h/p' } },
  ),
);
put('s26-1', () =>
  T(
    'Leite den Bohrschen Radius her (Wasserstoff, $n=1$). Kürze: $k=\\frac{1}{4\\pi\\varepsilon_0}$.',
    '',
    [
      ['Die Coulombkraft ist die Radialkraft', r`k\,\frac{e^2}{r^2}=\frac{mv^2}{r}`],
      ['Bohrs Bedingung für den Drehimpuls', r`m\,v\,r=\hbar`, { need: [] }],
      ['Nach $v$ auflösen', r`v=\frac{\hbar}{mr}`, { need: [1] }],
      [
        '$v$ in die Kraftgleichung einsetzen',
        r`k\,\frac{e^2}{r^2}=\frac{\hbar^2}{mr^3}`,
        { ask: ['$v$ in den Drehimpuls einsetzen', 'Die Coulombkraft weglassen'] },
      ],
      ['Mit $r^3$ multiplizieren und auflösen', r`r=\frac{\hbar^2}{k\,m\,e^2}`],
    ],
    [
      [r`k\,\frac{e^2}{r^2}=\frac{\hbar^2}{mr^2}`, 'Rechts steht $v^2$ durch $r$: Das gibt $r^3$ im Nenner.'],
      [r`v=\frac{\hbar r}{m}`, 'Beim Auflösen wird durch $r$ geteilt.'],
      [r`r=\frac{\hbar}{k\,m\,e^2}`, '$v$ steht im Quadrat, also auch $\\hbar$.'],
    ],
    'Mit den Naturkonstanten sind das 52,9 pm. So gross ist ein Wasserstoffatom.',
    { env: { e: 1.4, k: 1.9, m: 0.8, r: r`\frac{\hbar^2}{kme^2}`, v: r`\frac{\hbar}{mr}` } },
  ),
);

/* ================= differential equations ================= */
put('s28-1 s29-1', () => {
  const k = R.int(-4, 5, 0, 1, -1),
    y0 = R.int(-6, 7, 0, 1, -1);
  return T(
    'Löse das Anfangswertproblem und mache die Probe.',
    [`y'(x)=${k}\\,y(x)`, `y(0)=${y0}`],
    [
      ['Allgemeine Lösung', `y(x)=C\\cdot e^{${k}x}`],
      ['Den Anfangswert einsetzen', `C\\cdot e^0=${y0}`],
      ['$e^0=1$ verwenden', `C=${y0}`],
      ['Die Lösung aufschreiben', `y(x)=${y0}e^{${k}x}`],
      [
        'Probe: ableiten und vergleichen',
        `y'(x)=${k * y0}e^{${k}x}=${k}\\,y(x)`,
        { ask: ['Probe: integrieren und vergleichen', 'Probe: $x=0$ einsetzen'] },
      ],
    ],
    [
      [`y(x)=e^{${k}x}+${b(y0)}`, 'Die Konstante ist ein Faktor. Mit einem Summanden stimmt die Gleichung nicht.'],
      ['C=0', '$e^0$ ist 1, nicht 0.'],
      [`y'(x)=${y0}e^{${k}x}`, `Die innere Ableitung ${k} fehlt.`],
    ],
    k > 0 ? `Positiver Faktor ${k}: Der Betrag wächst exponentiell.` : `Negativer Faktor ${k}: Die Lösung nähert sich null.`,
    { env: { C: y0, x: 0.37 }, fn: { y: `${b(y0)}e^{${k}x}` } },
  );
});
put('s29-1', () => {
  const a = R.int(2, 5) * R.pick([1, -1]),
    q = R.int(-5, 5, 0),
    B = -a * q;
  return T(
    'Prüfe durch Einsetzen, ob $y$ eine Lösung der Differentialgleichung ist.',
    [`y'=${a}y${plus(B)}`, `y(x)=C\\,e^{${a}x}${plus(q)}`],
    [
      ['Die linke Seite: $y$ ableiten', `y'=${a}C\\,e^{${a}x}`],
      ['Die rechte Seite: $y$ einsetzen', `${a}y${plus(B)}=${a}(C\\,e^{${a}x}${plus(q)})${plus(B)}`, { need: [] }],
      ['Rechts ausmultiplizieren', `${a}y${plus(B)}=${a}C\\,e^{${a}x}${plus(a * q)}${plus(B)}`, { need: [1] }],
      [
        'Die Zahlen heben sich auf',
        `${a}y${plus(B)}=${a}C\\,e^{${a}x}`,
        { need: [1, 2], ask: ['Den Exponenten kürzen', '$C$ gleich null setzen'] },
      ],
      ['Beide Seiten vergleichen: $y$ ist eine Lösung', `${a}C\\,e^{${a}x}=${a}C\\,e^{${a}x}`],
    ],
    [
      [`y'=C\\,e^{${a}x}`, `Die innere Ableitung ${a} fehlt.`],
      [`y'=${a}C\\,e^{${a}x}${plus(q)}`, `Die Konstante ${q} fällt beim Ableiten weg.`],
      [`${a}y${plus(B)}=${a}C\\,e^{${a}x}${plus(q)}${plus(B)}`, `Der Faktor ${a} gehört auch zu ${q}.`],
    ],
    'Es stimmt für jedes $x$ und jedes $C$. Genau das verlangt eine Lösung.',
    { env: { C: 1.3, x: 0.41 }, fn: { y: `C\\,e^{${a}x}${plus(q)}` } },
  );
});
put('s30-1', () =>
  T(
    'Leite die Variation der Konstanten her. $A(x)$ ist eine Stammfunktion von $a(x)$.',
    "y'+a(x)\\,y=b(x)",
    [
      ['Ansatz: Aus der Konstanten wird eine Funktion', 'y=c(x)\\,e^{-A(x)}'],
      ['Mit Produkt- und Kettenregel ableiten', "y'=c'(x)\\,e^{-A(x)}-c(x)\\,a(x)\\,e^{-A(x)}"],
      [
        'Einsetzen: Die Glieder mit $c(x)$ heben sich auf',
        "c'(x)\\,e^{-A(x)}=b(x)",
        { ask: ['Einsetzen: Die Glieder mit $b(x)$ heben sich auf', 'Die Störfunktion null setzen'] },
      ],
      ["Nach $c'(x)$ auflösen", "c'(x)=b(x)\\,e^{A(x)}"],
    ],
    [
      ["y'=c'(x)\\,e^{-A(x)}", 'Es ist ein Produkt. Der zweite Teil der Produktregel fehlt.'],
      ["c'(x)=b(x)\\,e^{-A(x)}", 'Beim Teilen durch $e^{-A(x)}$ dreht sich das Vorzeichen im Exponenten.'],
      ["y'=c'(x)\\,e^{-A(x)}+c(x)\\,a(x)\\,e^{-A(x)}", 'Die innere Ableitung von $-A(x)$ ist $-a(x)$.'],
    ],
    "Jetzt noch $c'(x)$ integrieren und in den Ansatz einsetzen.",
    {
      env: { x: 0.8, y: 'c(x)e^{-A(x)}', "y'": "c'(x)e^{-A(x)}-c(x)a(x)e^{-A(x)}" },
      fn: { a: '2x+1', A: 'x^2+x', c: 'x^3+2', b: '3x^2e^{-x^2-x}' },
    },
  ),
);
put('s30-1', () => {
  const a = R.int(2, 5),
    k = R.int(1, 4),
    B = R.int(1, 5) * (a + k),
    q = B / (a + k),
    E = (n) => `e^{${lin(n)}}`;
  return (
    a !== k &&
    T(
      'Löse mit Variation der Konstanten.',
      `y'+${a}y=${B}${E(k)}`,
      [
        ['Homogene Lösung', `y_h=C\\,${E(-a)}`, { c: 0 }],
        ['Ansatz: Aus $C$ wird $c(x)$', `y=c(x)\\,${E(-a)}`],
        ["Einsetzen: Es bleibt nur das Glied mit $c'(x)$", `c'(x)\\,${E(-a)}=${B}${E(k)}`],
        [`Mit $${E(a)}$ multiplizieren`, `c'(x)=${B}${E(a + k)}`, { ask: [`Durch $${E(a)}$ teilen`, 'Den Logarithmus nehmen'] }],
        ['Integrieren', `c(x)=${q === 1 ? '' : q}${E(a + k)}+C`],
        ['In den Ansatz einsetzen und ausmultiplizieren', `y=${q === 1 ? '' : q}${E(k)}+C\\,${E(-a)}`],
      ],
      [
        [`c'(x)=${B}${E(k - a)}`, 'Beim Multiplizieren werden die Exponenten addiert.'],
        [`c(x)=${B * (a + k)}${E(a + k)}+C`, `Beim Integrieren wird durch ${a + k} geteilt.`],
        [`y=${q === 1 ? '' : q}${E(k)}+C`, `Auch $C$ wird mit $${E(-a)}$ multipliziert.`],
      ],
      'Die Lösung besteht aus einer speziellen Lösung und der homogenen Lösung.',
      {
        env: { x: 0.43, C: 1.7, y: `${q}e^{${k}x}+1.7e^{${-a}x}`, "y'": `${q * k}e^{${k}x}-${rd(1.7 * a, 1)}e^{${-a}x}` },
        fn: { c: `${q}e^{${a + k}x}+1.7` },
      },
    )
  );
});
put('s32-1 s28-1', () =>
  T(
    'Heisser Tee kühlt ab: Leite seine Temperatur $T(t)$ her. $U$ ist die Temperatur der Umgebung.',
    "T'(t)=-a\\,(T(t)-U)",
    [
      ['Den Unterschied zur Umgebung betrachten', 'D(t)=T(t)-U'],
      ['Ableiten: $U$ ist konstant', "D'(t)=-a\\,D(t)", { ask: ['Integrieren: $U$ ist konstant', 'Die Zeit null setzen'] }],
      ['Das ist die Gleichung des exponentiellen Zerfalls', 'D(t)=C\\,e^{-at}'],
      ['Den Startwert $T(0)=T_0$ einsetzen', 'C=T_0-U'],
      ['$U$ wieder addieren', 'T(t)=U+(T_0-U)\\,e^{-at}'],
    ],
    [
      ['T(t)=T_0\\,e^{-at}', 'So würde der Tee auf 0 °C abkühlen, nicht auf die Temperatur der Umgebung.'],
      ['C=T_0', 'Bei $t=0$ ist der Unterschied $T_0-U$.'],
      ['T(t)=U+T_0\\,e^{-at}', 'Für $t=0$ käme $U+T_0$ heraus, also zu viel.'],
    ],
    'Nicht die Temperatur zerfällt exponentiell, sondern der Unterschied zur Umgebung.',
    { env: { T_0: 90, U: 20, a: 0.4, C: 70, t: 1.3 }, fn: { T: ['t', '20+70e^{-0.4t}'], D: ['t', '70e^{-0.4t}'] } },
  ),
);
put('s31-1', () => {
  const a = R.pick([1, 2, -1]),
    c = R.int(-3, 4, 0),
    h1 = R.pick([0.5, 0.2, 0.1]),
    y0 = R.int(1, 5),
    f = (x, y) => a * y + c * x,
    y1 = rd(y0 + h1 * f(0, y0), 4),
    f1 = rd(f(h1, y1), 4),
    y2 = rd(y1 + h1 * f1, 4),
    Y = (y) => `${a === 1 ? '' : a === -1 ? '-' : `${a}\\cdot `}${a === 1 ? y : b(y)}`;
  return (
    y1 > 0 &&
    y2 &&
    f1 &&
    y1 !== y0 &&
    T(
      `Mache zwei Euler-Schritte mit $h=${h1}$. Es ist $x_0=0$ und $y_0=${y0}$.`,
      `y'=${a === 1 ? 'y' : a === -1 ? '-y' : '2y'}${pl(c, 'x')}`,
      [
        ['Steigung am Start', `f_0=${Y(y0)}${plus(c)}\\cdot 0=${f(0, y0)}`],
        ['Erster Schritt: alter Wert plus $h$ mal Steigung', `y_1=${y0}+${h1}\\cdot ${b(f(0, y0))}=${y1}`],
        [`Neue Steigung bei $x_1=${h1}$`, `f_1=${Y(y1)}${plus(c)}\\cdot ${h1}=${f1}`],
        [
          'Zweiter Schritt: gleich weiter',
          `y_2=${y1}+${h1}\\cdot ${b(f1)}=${y2}`,
          { ask: ['Zweiter Schritt: noch einmal mit der alten Steigung', 'Zweiter Schritt: beide Steigungen mitteln'] },
        ],
      ],
      [
        [`y_2=${y1}+${h1}\\cdot ${b(f(0, y0))}=${rd(y1 + h1 * f(0, y0), 4)}`, 'Die Steigung muss am neuen Punkt neu berechnet werden.'],
        [`y_1=${y0}+${b(f(0, y0))}=${y0 + f(0, y0)}`, 'Der Schritt geht nur um $h$ nach rechts. Multipliziere die Steigung mit $h$.'],
        [`f_1=${Y(y0)}${plus(c)}\\cdot ${h1}=${rd(f(h1, y0), 4)}`, 'Im neuen Punkt gilt auch der neue $y$-Wert.'],
      ],
      'Kleinere Schritte machen das Ergebnis genauer, brauchen aber mehr Rechnungen.',
      { startC: ['1=1'], env: { f_0: f(0, y0), y_1: y1, f_1: f1, y_2: y2 } },
    )
  );
});

/* ================= data, money, algorithms ================= */
const DATA = () => {
  const x = R.shuffle([1, 2, 3, 4, 5])
      .slice(0, 5)
      .sort((a, c) => a - c),
    B = R.int(1, 4) * R.pick([1, 1, -1]),
    e = R.pick([
      [1, -1, 0, -1, 1],
      [0, 1, -2, 1, 0],
      [-1, 1, 0, 1, -1],
      [1, -2, 1, 0, 0],
      [2, -1, -2, -1, 2],
    ]),
    A = R.int(6, 15) - Math.min(0, 5 * B),
    y = x.map((k, i) => A + B * k + e[i]);
  return { x, y };
};
put('s38-1', () => {
  const { x, y } = DATA(),
    mx = 3,
    my = y.reduce((a, c) => a + c, 0) / 5,
    Sxy = x.reduce((s, k, i) => s + (k - mx) * (y[i] - my), 0),
    B = Sxy / 10,
    A = rd(my - B * mx, 4);
  return (
    my % 1 === 0 &&
    y.every((k) => k > 0) &&
    B &&
    A &&
    T(
      'Bestimme die Regressionsgerade $\\hat y=a+bx$ nach der Methode der kleinsten Quadrate.',
      `~Punkte: $${x.map((k, i) => `(${k}|${y[i]})`).join('\\;')}$`,
      [
        ['Die beiden Mittelwerte berechnen', r`\bar x=${mx},\quad\bar y=${my}`],
        ['Produkte der Abweichungen addieren', r`\sum(x_i-\bar x)(y_i-\bar y)=${rd(Sxy, 4)}`],
        ['Quadrate der Abweichungen in $x$ addieren', r`\sum(x_i-\bar x)^2=10`, { need: [0] }],
        [
          'Die Steigung ist der Quotient',
          r`b=\frac{${rd(Sxy, 4)}}{10}=${rd(B, 4)}`,
          { ask: ['Die Steigung ist das Produkt', 'Die Steigung ist die Differenz'] },
        ],
        ['Die Gerade geht durch den Schwerpunkt', r`a=\bar y-b\,\bar x=${my}-${b(rd(B, 4))}\cdot ${mx}=${A}`],
      ],
      [
        [r`b=\frac{10}{${rd(Sxy, 4)}}=${rd(10 / Sxy, 2)}`, 'Zähler und Nenner sind vertauscht. Unten steht die Streuung von $x$.'],
        [r`a=\bar y=${my}`, 'Das wäre nur richtig, wenn $\\bar x=0$ ist.'],
        [r`\sum(x_i-\bar x)^2=${x.reduce((s, k) => s + k * k, 0)}`, 'Zuerst wird der Mittelwert abgezogen, dann quadriert.'],
      ],
      `Die Gerade ist $\\hat y=${A}${plus(rd(B, 4))}x$. Sie geht immer durch $(\\bar x\\,|\\,\\bar y)$.`,
      {
        list: { x, y },
        startC: ['1=1'],
        env: { [r`\bar x`]: r`\frac{1}{5}\sum x_i`, [r`\bar y`]: r`\frac{1}{5}\sum y_i`, b: B, a: my - B * mx },
      },
    )
  );
});
put('s37-1', () => {
  const { x, y } = DATA(),
    mx = 3,
    my = y.reduce((a, c) => a + c, 0) / 5,
    Sxy = x.reduce((s, k, i) => s + (k - mx) * (y[i] - my), 0),
    Q = y.reduce((s, k) => s + (k - my) ** 2, 0),
    c = rd(Sxy / Math.sqrt(10 * Q), 3);
  return (
    my % 1 === 0 &&
    Math.abs(c) < 0.99 &&
    y.every((k) => k > 0) &&
    T(
      'Berechne den Korrelationskoeffizienten $r$.',
      `~Punkte: $${x.map((k, i) => `(${k}|${y[i]})`).join('\\;')}$`,
      [
        ['Die beiden Mittelwerte berechnen', r`\bar x=${mx},\quad\bar y=${my}`],
        ['Produkte der Abweichungen addieren', r`\sum(x_i-\bar x)(y_i-\bar y)=${rd(Sxy)}`],
        ['Quadrate der Abweichungen in $x$', r`\sum(x_i-\bar x)^2=10`, { need: [0] }],
        ['Quadrate der Abweichungen in $y$', r`\sum(y_i-\bar y)^2=${rd(Q)}`, { need: [0] }],
        [
          'Durch die Wurzel aus dem Produkt teilen',
          r`r=\frac{${rd(Sxy)}}{\sqrt{10\cdot ${rd(Q)}}}\approx ${c}`,
          { ask: ['Durch das Produkt teilen', 'Mit der Wurzel multiplizieren'] },
        ],
      ],
      [
        [r`r=\frac{${rd(Sxy)}}{10\cdot ${rd(Q)}}\approx ${rd(Sxy / 10 / Q, 3)}`, 'Im Nenner fehlt die Wurzel.'],
        [
          r`r=\frac{\sqrt{10\cdot ${rd(Q)}}}{${rd(Sxy)}}\approx ${rd(1 / c, 3)}`,
          'Der Betrag von $r$ ist nie grösser als 1. Der Bruch steht verkehrt.',
        ],
        [r`r=\frac{${rd(Sxy)}}{10}=${rd(Sxy / 10, 3)}`, 'Das ist die Steigung der Regressionsgeraden, nicht $r$.'],
      ],
      Math.abs(c) > 0.9
        ? 'Der Betrag ist nahe bei 1: Die Punkte liegen fast auf einer Geraden.'
        : 'Je kleiner der Betrag, desto stärker streuen die Punkte um eine Gerade.',
      {
        list: { x, y },
        startC: ['1=1'],
        env: { [r`\bar x`]: r`\frac{1}{5}\sum x_i`, [r`\bar y`]: r`\frac{1}{5}\sum y_i`, r: Sxy / Math.sqrt(10 * Q) },
      },
    )
  );
});
put('s39-1', () => {
  const n = R.pick([100, 200, 400, 500, 1000]),
    p = R.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]),
    k = rd(n * p),
    se = Math.sqrt((p * (1 - p)) / n),
    d = rd(1.96 * se, 4),
    P = r`\hat p`;
  return T(
    `Von ${n} Befragten sagen ${k} Ja. Bestimme das 95-%-Vertrauensintervall für den Anteil ($c=1{,}96$).`,
    '',
    [
      ['Den Anteil in der Stichprobe berechnen', `${P}=\\frac{${k}}{${n}}=${p}`],
      ['Den Standardfehler berechnen', `S\\!E=\\sqrt{\\frac{${p}\\cdot ${rd(1 - p)}}{${n}}}\\approx ${rd(se, 4)}`],
      ['Mit $c$ multiplizieren: halbe Breite', `d\\approx 1.96\\cdot ${rd(se, 4)}\\approx ${d}`],
      [
        'Nach beiden Seiten abtragen',
        `p_u\\approx ${rd(p - d, 3)},\\quad p_o\\approx ${rd(p + d, 3)}`,
        { ask: ['Nur nach oben abtragen', 'Durch die halbe Breite teilen'] },
      ],
    ],
    [
      [`S\\!E=\\frac{${p}\\cdot ${rd(1 - p)}}{${n}}`, 'Es fehlt die Wurzel.'],
      [`p_u\\approx ${rd(p - se, 3)},\\quad p_o\\approx ${rd(p + se, 3)}`, 'Für 95 % braucht es 1,96 Standardfehler, nicht nur einen.'],
      [`S\\!E=\\sqrt{\\frac{${p}}{${n}}}`, `Der Faktor $1-\\hat p$ fehlt.`],
    ],
    'Für ein halb so breites Intervall brauchst du viermal so viele Befragte.',
    { env: { [P]: p, S: se, E: 1, d: 1.96 * se, p_u: p - 1.96 * se, p_o: p + 1.96 * se } },
  );
});
put('s40-1', () =>
  T(
    'Leite die Zinseszinsformel her. $K_0$ ist das Startkapital, $i$ der Zinssatz pro Jahr.',
    '',
    [
      ['Nach einem Jahr kommt der Zins dazu', r`K_1=K_0+K_0\cdot i`],
      ['$K_0$ ausklammern', r`K_1=K_0\cdot(1+i)`],
      ['Mit $q=1+i$ abkürzen', r`K_1=K_0\cdot q`],
      [
        'Im zweiten Jahr wird auch der Zins verzinst',
        r`K_2=K_1\cdot q=K_0\cdot q^2`,
        { ask: ['Im zweiten Jahr wird nur das Startkapital verzinst', 'Nach zwei Jahren wird der Zins abgehoben'] },
      ],
      ['Nach $n$ Jahren steht der Faktor $n$-mal da', r`K_n=K_0\cdot q^n`],
    ],
    [
      [r`K_2=K_0\cdot(1+2i)`, 'Das sind einfache Zinsen. Hier wird auch der Zins vom ersten Jahr verzinst.'],
      [r`K_n=K_0\cdot n\cdot q`, 'Der Faktor $q$ wird $n$-mal multipliziert. Das ist eine Potenz.'],
      [r`K_n=K_0+q^n`, '$K_0$ ist ein Faktor.'],
    ],
    'Mit den Jahren macht der Zins auf dem Zins immer mehr aus.',
    { env: { i: 0.3, q: '1+i', n: 5, K_1: 'K_0q', K_2: 'K_0q^2', K_n: 'K_0q^5' } },
  ),
);
put('s40-1', () => {
  const K0 = R.int(1, 9) * 1000,
    q = R.pick([1.02, 1.03, 1.04, 1.05, 1.1]),
    n = R.int(2, 3),
    K = rd(K0 * q ** n, 2),
    p = rd(100 * (q - 1));
  return T(
    `${K0} Franken wachsen in ${n} Jahren auf ${num(K)} Franken. Wie hoch ist der Zinssatz?`,
    r`K_n=K_0\cdot q^n`,
    [
      ['Die Zahlen einsetzen', `${K}=${K0}\\cdot q^${n}`],
      [`Durch ${K0} teilen`, `q^${n}=${rd(K / K0, 6)}`, { ask: [`Die ${n}. Wurzel ziehen`, `${K0} abziehen`] }],
      [`Die ${n}. Wurzel ziehen`, `q=${q}`],
      ['1 abziehen', `i=${rd(q - 1)}`],
    ],
    [
      [`q=${rd(K / K0 / n, 4)}`, `Die Potenz verschwindet mit der ${n}. Wurzel, nicht mit Teilen durch ${n}.`],
      [`i=${q}`, 'Der Aufzinsungsfaktor ist $q=1+i$. Der Zinssatz ist nur der Teil über 1.'],
      [`q^${n}=${rd(K - K0, 2)}`, `${K0} ist ein Faktor. Du musst teilen, nicht abziehen.`],
    ],
    `Der Zinssatz ist ${p} % pro Jahr.`,
    { env: { K_n: K, K_0: K0, n, q, i: q - 1 } },
  );
});
put('s40-2', () => {
  const [m, w] = R.pick([
      [2, 'halbjährlich'],
      [4, 'vierteljährlich'],
      [12, 'monatlich'],
    ]),
    p = R.pick([3, 4, 6, 8, 12]),
    i = p / 100,
    z = rd(i / m, 5),
    e = (1 + i / m) ** m - 1;
  return (
    rd(i / m, 6) === i / m &&
    T(
      `Ein Konto hat ${p} % Jahreszins, der Zins wird ${w} gutgeschrieben. Wie hoch ist der effektive Jahreszins?`,
      '',
      [
        [`Den Zins auf ${m} Perioden verteilen`, `i_{rel}=\\frac{${i}}{${m}}=${z}`],
        ['Faktor pro Periode', `1+i_{rel}=${rd(1 + z, 5)}`],
        [
          `Ein Jahr hat ${m} Perioden: potenzieren`,
          `q=${rd(1 + z, 5)}^{${m}}\\approx ${rd(1 + e, 5)}`,
          { ask: [`Ein Jahr hat ${m} Perioden: multiplizieren`, `Ein Jahr hat ${m} Perioden: die Wurzel ziehen`] },
        ],
        ['1 abziehen', `i_{eff}\\approx ${rd(e, 5)}`],
      ],
      [
        [`i_{eff}=${m}\\cdot ${z}`, 'So fehlt der Zins auf dem Zins während des Jahres.'],
        [`q=1+${m}\\cdot ${rd(1 + z, 5)}`, 'Der Faktor pro Periode wird potenziert.'],
        [`i_{rel}=${i}\\cdot ${m}`, 'Pro Periode gibt es nur einen Teil des Jahreszinses.'],
      ].map((x, k) => (k ? x : [`i_{eff}=${i}`, x[1], `i_{eff}=${i - 0.5 * e}`])),
      `Effektiv sind es ${num(rd(100 * e, 2))} % statt ${p} %.`,
      { env: { 'i_{rel}': i / m, q: 1 + e, 'i_{eff}': e } },
    )
  );
});
put('s41-1 s41-2', () =>
  T(
    'Am Ende jedes Jahres wird die Rate $r$ eingezahlt. Leite den Endwert $E$ nach $n$ Jahren her.',
    '',
    [
      ['Alle Raten mit ihren Zinsen addieren', r`E=r+rq+rq^2+\dots+rq^{n-1}`, { c: 'E=r+rq+rq^2+rq^3+rq^4' }],
      ['Alles mit $q$ multiplizieren', r`qE=rq+rq^2+\dots+rq^n`, { c: 'qE=rq+rq^2+rq^3+rq^4+rq^5' }],
      [
        'Die erste Zeile abziehen: Fast alles fällt weg',
        'qE-E=rq^n-r',
        { ask: ['Die erste Zeile addieren: Fast alles fällt weg', 'Durch $q$ teilen'] },
      ],
      ['Links $E$, rechts $r$ ausklammern', 'E\\,(q-1)=r\\,(q^n-1)'],
      ['Durch $q-1$ teilen', r`E=r\cdot\frac{q^n-1}{q-1}`],
    ],
    [
      [r`E=r\cdot n\cdot q`, 'Jede Rate liegt verschieden lang auf dem Konto. Sie hat ihre eigene Potenz.'],
      [r`E=r\cdot\frac{q^{n-1}-1}{q-1}`, 'Nach dem Multiplizieren ist die höchste Potenz $q^n$.'],
      ['qE-E=rq^n', 'Auch die erste Rate $r$ bleibt beim Abziehen übrig.'],
    ],
    'Dieser Trick gilt für jede geometrische Summe.',
    { env: { n: 5, q: 1.3, r: 2.1, E: r`2.1\cdot\frac{1.3^5-1}{0.3}` } },
  ),
);
put('s41-2', () =>
  T(
    'Eine Schuld $S_0$ wird mit $n$ gleichen Raten $R$ getilgt. Leite die Rate her ($q=1+i$).',
    '',
    [
      ['Die Schuld würde ohne Zahlung wachsen auf', r`S_n=S_0\cdot q^n`],
      ['Die Raten wachsen mit Zinsen auf', r`E=R\cdot\frac{q^n-1}{q-1}`, { need: [] }],
      [
        'Am Schluss ist die Schuld getilgt: gleichsetzen',
        r`S_0\cdot q^n=R\cdot\frac{q^n-1}{q-1}`,
        { ask: ['Am Schluss bleibt die Schuld gleich', 'Beide Werte addieren'] },
      ],
      ['Nach $R$ auflösen', r`R=S_0\cdot\frac{q^n(q-1)}{q^n-1}`],
      ['$q-1=i$ einsetzen', r`R=S_0\cdot\frac{q^n\cdot i}{q^n-1}`],
    ],
    [
      [r`R=\frac{S_0}{n}`, 'So werden nur die Schulden verteilt. Die Zinsen fehlen.'],
      [r`R=S_0\cdot\frac{q^n-1}{q^n\cdot i}`, 'Der Bruch steht verkehrt.'],
      [r`S_0=R\cdot\frac{q^n-1}{q-1}`, 'Beide Werte müssen zum gleichen Zeitpunkt gehören. Die Schuld wächst auch.'],
    ],
    'Am Anfang ist die Rate fast nur Zins, am Schluss fast nur Tilgung.',
    { env: { n: 5, i: 0.3, q: '1+i', S_0: 7, S_n: '7q^5', E: '7q^5', R: r`7\cdot\frac{0.3q^5}{q^5-1}` } },
  ),
);
put('s44-1', () => {
  const x = R.int(-3, 4, 0, 1),
    c = [R.int(1, 3), R.int(-5, 5, 0), R.int(-6, 6, 0), R.int(-9, 9, 0)],
    B = [c[0]];
  for (let i = 1; i < 4; i++) B.push(c[i] + x * B[i - 1]);
  return (
    B.every(Boolean) &&
    T(
      `Berechne $p(${x})$ mit dem Horner-Schema.`,
      `p(x)=${poly(c)}`,
      [
        ['Die erste Zahl übernehmen', `b_3=${c[0]}`],
        [`Mit ${x} multiplizieren, nächste Zahl dazu`, `b_2=${b(x)}\\cdot ${b(B[0])}${plus(c[1])}=${B[1]}`],
        [`Wieder mit ${x} multiplizieren, nächste Zahl dazu`, `b_1=${b(x)}\\cdot ${b(B[1])}${plus(c[2])}=${B[2]}`],
        ['Noch einmal: Das Ergebnis ist der Funktionswert', `b_0=${b(x)}\\cdot ${b(B[2])}${plus(c[3])}=${B[3]}`],
        ['Das Ergebnis aufschreiben', `p(${x})=${B[3]}`],
      ],
      [
        [
          `b_1=${b(x)}\\cdot ${b(c[1])}${plus(c[2])}=${x * c[1] + c[2]}`,
          'Multipliziert wird immer das letzte Ergebnis, nicht die Zahl aus dem Polynom.',
        ],
        [`b_2=${x}${plus(B[0])}${plus(c[1])}=${x + B[0] + c[1]}`, 'Das letzte Ergebnis wird mit der Stelle multipliziert, nicht addiert.'],
        [`p(${x})=${B[2]}`, 'Es fehlt noch der letzte Schritt mit der Zahl ohne $x$.'],
      ],
      `$b_3$, $b_2$ und $b_1$ sind die Zahlen des Quotienten beim Teilen durch $x${plus(-x)}$.`,
      { fn: { p: poly(c) }, env: { b_3: B[0], b_2: B[1], b_1: B[2], b_0: B[3] } },
    )
  );
});
put('s45-2 m44-1', () =>
  T(
    'Leite die Formel des Newton-Verfahrens her. $t$ ist die Tangente an $f$ bei $x_n$.',
    '',
    [
      ['Die Tangente bei $x_n$', "t(x)=f(x_n)+f'(x_n)\\,(x-x_n)"],
      [
        'Bei $x_{n+1}$ trifft die Tangente die x-Achse',
        "0=f(x_n)+f'(x_n)\\,(x_{n+1}-x_n)",
        { ask: ['Bei $x_{n+1}$ hat die Tangente die Steigung null', 'Bei $x_{n+1}$ trifft die Tangente die y-Achse'] },
      ],
      ['$f(x_n)$ auf die andere Seite bringen', "-f(x_n)=f'(x_n)\\,(x_{n+1}-x_n)"],
      ["Durch $f'(x_n)$ teilen", r`-\frac{f(x_n)}{f'(x_n)}=x_{n+1}-x_n`],
      ['$x_n$ addieren', r`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`],
    ],
    [
      [r`x_{n+1}=x_n+\frac{f(x_n)}{f'(x_n)}`, 'Das Minus geht nicht verloren. Sonst läuft man von der Nullstelle weg.'],
      [r`x_{n+1}=x_n-\frac{f'(x_n)}{f(x_n)}`, 'Geteilt wird durch die Steigung.'],
      [r`x_{n+1}=-\frac{f(x_n)}{f'(x_n)}`, '$x_n$ muss auf beiden Seiten addiert werden.'],
    ],
    "Ist $f'(x_n)=0$, geht es nicht: Die Tangente trifft die x-Achse nie.",
    { env: { x_n: 1.7, 'x_{n+1}': "1.7-f(1.7)/f'(1.7)" }, fn: { f: 'x^3-2', t: "f(1.7)+f'(1.7)(x-1.7)" } },
  ),
);
put('s45-2', () => {
  const a = R.int(2, 15),
    x = Math.round(Math.sqrt(a)) || 1,
    n = [x];
  for (let i = 0; i < 2; i++) n.push(rd((n[i] + a / n[i]) / 2, 4));
  return (
    x * x !== a &&
    T(
      `Leite die Heron-Formel für $\\sqrt{${a}}$ aus dem Newton-Verfahren her und mache einen Schritt mit $x_0=${x}$.`,
      r`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`,
      [
        [`$\\sqrt{${a}}$ ist eine Nullstelle von`, `f(x)=x^2-${a}`],
        ['Ableiten', "f'(x)=2x"],
        ['In die Newton-Formel einsetzen', r`x_{n+1}=x_n-\frac{x_n^2-${a}}{2x_n}`],
        [
          'Auf einen Bruch bringen und kürzen',
          r`x_{n+1}=\frac{1}{2}\left(x_n+\frac{${a}}{x_n}\right)`,
          { ask: ['Den Bruch mit $x_n$ erweitern', 'Nach $x_n$ auflösen'] },
        ],
        ['Den Startwert einsetzen', r`x_1=\frac{1}{2}\left(${x}+\frac{${a}}{${x}}\right)\approx ${rd(n[1], 3)}`],
      ],
      [
        [`f(x)=x-${a}`, `Diese Funktion hat die Nullstelle ${a}, nicht $\\sqrt{${a}}$.`],
        [r`x_{n+1}=x_n-\frac{2x_n}{x_n^2-${a}}`, 'Geteilt wird durch die Ableitung.'],
        [r`x_{n+1}=\frac{1}{2}\left(x_n-\frac{${a}}{x_n}\right)`, '$-(x_n^2-' + a + ')$ gibt $+' + a + '$.'],
      ],
      `Der genaue Wert ist ${num(rd(Math.sqrt(a), 4))}. Schon der nächste Schritt gibt ${num(n[2])}.`,
      { env: { x_n: 2.3, 'x_{n+1}': `(2.3+${a}/2.3)/2`, x_1: `(${x}+${a}/${x})/2` }, fn: { f: `x^2-${a}` } },
    )
  );
});
put('s46-1', () => {
  const g = R.int(2, 15),
    qs = [R.int(2, 4), R.int(1, 4), R.int(1, 4), R.int(2, 4)],
    v = [0, 1];
  for (const q of qs) v.push(q * v.at(-1) + v.at(-2));
  const n = v.map((x) => x * g).reverse(),
    A = n[0],
    B = n[1],
    G = r`\text{ggT}`;
  return (
    A < 1200 &&
    n[3] < n[2] &&
    T(
      `Bestimme $\\text{ggT}(${A};${B})$ mit dem euklidischen Algorithmus.`,
      '',
      [
        ['Die grössere Zahl durch die kleinere teilen, mit Rest', `${A}=${qs[3]}\\cdot ${B}+${n[2]}`],
        ['Den Teiler durch den Rest teilen', `${B}=${qs[2]}\\cdot ${n[2]}+${n[3]}`],
        [
          'Wieder den Teiler durch den Rest teilen',
          `${n[2]}=${qs[1]}\\cdot ${n[3]}+${n[4]}`,
          { ask: ['Den Rest durch den Teiler teilen', 'Die beiden Reste addieren'] },
        ],
        ['Weiter, bis der Rest null ist', `${n[3]}=${qs[0]}\\cdot ${n[4]}+${n[5]}`],
        ['Der letzte Rest vor der Null ist der ggT', `${G}(${A};${B})=${n[4]}`, { c: `G=${n[4]}` }],
      ],
      [
        [`${G}(${A};${B})=0`, 'Der Rest null zeigt nur, dass du fertig bist.', 'G=0'],
        [`${G}(${A};${B})=${n[3]}`, `${n[3]} ist nicht der letzte Rest vor der Null.`, `G=${n[3]}`],
        [`${A}=${qs[3]}\\cdot ${B}+${n[2] + g}`, 'Rechne nach: Der Rest ist zu gross.'],
      ],
      'Jeder gemeinsame Teiler teilt auch den Rest. Darum darf man die Zahlen verkleinern.',
      { env: { G: g } },
    )
  );
});
put('s47-1', () => {
  const [a, c] = R.pick([
      [3, 7],
      [4, 13],
      [5, 7],
      [5, 11],
      [4, 5],
      [6, 7],
      [7, 15],
      [3, 11],
      [5, 8],
      [7, 12],
      [4, 9],
      [5, 9],
      [7, 9],
      [5, 6],
      [9, 20],
    ]),
    n1 = Math.ceil(c / a),
    p = n1 * a - c,
    q = n1 * c,
    n2 = Math.ceil(q / p),
    g = gcd(p, q),
    one = g === p;
  const p2 = n2 * p - q,
    q2 = n2 * q,
    one2 = !one && q2 % p2 === 0;
  return (
    p &&
    (one || (one2 && q2 / p2 < 1000)) &&
    T(
      `Schreibe $\\frac{${a}}{${c}}$ mit dem Greedy-Verfahren als Summe von verschiedenen Stammbrüchen.`,
      '',
      [
        ['Den Kehrwert aufrunden: So findest du den grössten Stammbruch', r`\frac{${c}}{${a}}\approx ${rd(c / a, 2)}\Rightarrow n_1=${n1}`],
        ['Diesen Stammbruch abziehen', r`\frac{${a}}{${c}}-\frac{1}{${n1}}=\frac{${p}}{${q}}`],
        ...(one
          ? []
          : [
              ['Mit dem Rest gleich weiterfahren', r`\frac{${q}}{${p}}\approx ${rd(q / p, 2)}\Rightarrow n_2=${n2}`],
              ['Wieder abziehen', r`\frac{${p}}{${q}}-\frac{1}{${n2}}=${fr(p2, q2)}`],
            ]),
        [
          'Der Rest ist ein Stammbruch: Fertig',
          one
            ? r`\frac{${a}}{${c}}=\frac{1}{${n1}}+\frac{1}{${q / p}}`
            : r`\frac{${a}}{${c}}=\frac{1}{${n1}}+\frac{1}{${n2}}+\frac{1}{${q2 / p2}}`,
        ],
      ],
      [
        [
          r`\frac{${c}}{${a}}\approx ${rd(c / a, 2)}\Rightarrow n_1=${n1 - 1}`,
          `$\\frac{1}{${n1 - 1}}$ ist grösser als $\\frac{${a}}{${c}}$. Es wird immer aufgerundet.`,
        ],
        [r`\frac{${a}}{${c}}-\frac{1}{${n1}}=\frac{${a - 1}}{${c - n1}}`, 'Brüche zieht man über den gemeinsamen Nenner ab.'],
        [
          r`\frac{${a}}{${c}}=${Array(a)
            .fill(r`\frac{1}{${c}}`)
            .slice(0, 3)
            .join('+')}${a > 3 ? r`+\dots` : ''}`,
          'Die Stammbrüche müssen alle verschieden sein.',
          0,
        ],
      ],
      'Der Zähler wird bei jedem Schritt kleiner. Darum hört das Verfahren immer auf.',
      { env: { n_1: n1, n_2: n2 } },
    )
  );
});
