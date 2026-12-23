// You choose the step: the learner picks what to do on both sides, Lumen calculates exactly, until the letter stands alone.
import { exercise, h, rich, tex, R, plus, poly, gcd, linesEl, num } from './kit.js';
import { parse, evaluate, freeVars } from '../../math/expr.js';

/* ---------------- exact arithmetic: a side is a sum of terms { c: [n, d], f: { key: [atom, exponent] } } ----------------
   atoms: v letter · s bracket (a sum) · p power with a variable exponent · l logarithm · # number under a root · ± both signs */
const q = (n, d = 1) => { const g = (gcd(n, d) || 1) * (d < 0 ? -1 : 1); return [n / g || 0, d / g]; };
const mulQ = (a, b) => q(a[0] * b[0], a[1] * b[1]), addQ = (a, b) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const isOne = (c) => c[0] === 1 && c[1] === 1;
const atomKey = (a) => (a.k === 'v' ? a.n : a.k === 's' ? `(${sumKey(a.e)})` : a.k === 'p' ? `${a.b}^(${sumKey(a.e)})` : a.k === 'l' ? `ln(${a.r || sumKey(a.e)})` : a.k === '#' ? `#${a.n}` : '±');
const restKey = (t) => Object.keys(t.f).sort().map((k) => `${k}^${t.f[k][1]}`).join('*');
const sumKey = (s) => s.map((t) => `${t.c}:${restKey(t)}`).sort().join('+');
const term = (c, ...atoms) => ({ c, f: Object.fromEntries(atoms.map(([a, e = 1]) => [atomKey(a), [a, e]])) });
const number = (n, d = 1) => term(q(n, d)), letter = (n) => ({ k: 'v', n });
const atoms = (t) => Object.values(t.f);
const inside = (a) => (a.k === 's' || a.k === 'p' || (a.k === 'l' && a.e) ? a.e : []);
/** does this sum / term contain the letter u? */
const has = (s, u) => [s].flat().some((t) => atoms(t).some(([a]) => (a.k === 'v' && a.n === u) || a.b === u || has(inside(a), u)));
const lettersIn = (s, set = new Set()) => { for (const t of [s].flat()) for (const [a] of atoms(t)) { if (a.k === 'v') set.add(a.n); if (a.k === 'p' && typeof a.b === 'string') set.add(a.b); lettersIn(inside(a), set); } return set; };
const isFormula = (s) => [...lettersIn(s)].some((n) => !/^[xy]$/.test(n));

const squares = (n) => { let out = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; out *= i; } return [out, n]; };
function tidy(t) {
  let c = t.c; const f = {}; let p = 1, r = 1;
  for (const [k, [a, e]] of Object.entries(t.f)) {
    if (!e) continue;
    if (a.k === '±') { if (e % 2) f[k] = [a, 1]; } else if (a.k === '#') { if (e > 0) p *= a.n ** (2 * e); else r *= a.n ** (-2 * e); } else f[k] = [a, e];
  }
  if (p > 1 || r > 1) {
    const g = gcd(p, r), [a, b] = squares(p / g), [d, x] = squares(r / g); c = mulQ(c, [a, d]);
    if (b > 1) f[`#${b}`] = [{ k: '#', n: b }, 0.5];
    if (x > 1) f[`#${x}`] = [{ k: '#', n: x }, -0.5];
  }
  if (f['±']) c = [Math.abs(c[0]), c[1]];
  if (c[0] < 0) for (const [k, [a, e]] of Object.entries(f)) if (a.k === 's' && Math.abs(e) === 1 && isFormula(a.e) && a.e.some((x) => x.c[0] < 0)) { // -(a - b) = (b - a)
    const s = a.e.map((x) => ({ ...x, c: [-x.c[0], x.c[1]] })).sort((x, y) => y.c[0] - x.c[0]), b = { k: 's', e: s };
    delete f[k]; f[atomKey(b)] = [b, e]; c = [-c[0], c[1]]; break;
  }
  return { c, f };
}
function times(a, b, inv = false) {
  const f = Object.fromEntries(Object.entries(a.f).map(([k, [x, e]]) => [k, [x, e]]));
  for (const [k, [x, e]] of Object.entries(b.f)) f[k] = [x, (f[k]?.[1] || 0) + (inv ? -e : e)];
  return tidy({ c: mulQ(a.c, inv ? q(b.c[1], b.c[0]) : b.c), f });
}
/** a term to the power n (whole or 1/2); null when it isn't real */
function power(t, n) {
  if (n === 0.5 && (t.c[0] < 0 || atoms(t).some(([a, e]) => a.k === '#' || (e * 2) % 1 || (a.k === 'p' && e % 2)))) return null;
  const f = Object.fromEntries(Object.entries(t.f).map(([k, [a, e]]) => [k, [a, e * n]]));
  if (n !== 0.5) return tidy({ c: q(t.c[0] ** n, t.c[1] ** n), f });
  const out = tidy({ c: [1, 1], f });
  return times(out, tidy({ c: [1, 1], f: { a: [{ k: '#', n: t.c[0] }, 0.5], b: [{ k: '#', n: t.c[1] }, -0.5] } }));
}
/** k·ln(s) with the smallest whole s: ln 8 = 3·ln 2 */
function lnTerm([a, b]) {
  if (a === b) return number(0);
  if (a < b) { const t = lnTerm([b, a]); return { ...t, c: [-t.c[0], t.c[1]] }; }
  for (let k = 20; k > 1; k--) { const x = Math.round(a ** (1 / k)), y = Math.round(b ** (1 / k)); if (x ** k === a && y ** k === b) return term([k, 1], [{ k: 'l', r: [x, y] }]); }
  return term([1, 1], [{ k: 'l', r: [a, b] }]);
}
const lnOf = (t) => atoms(t).find(([a, e]) => a.k === 'l' && a.r && e === 1)?.[0];
const degree = (t) => (t.f.y ? 50 : 0) + (t.f.x?.[1] || 0) - (t.f['±'] ? 1 : 0) + (atoms(t).some(([a]) => a.k !== 'v' && has(inside(a), 'x')) ? 9 : 0);
function sum(list) {
  const m = new Map();
  list = list.flatMap((t) => { const f = atoms(t); return isOne(t.c) && f.length === 1 && f[0][0].k === 's' && f[0][1] === 1 ? f[0][0].e : [t]; });
  for (const t of list) { const k = restKey(t); m.set(k, m.has(k) ? { ...t, c: addQ(m.get(k).c, t.c) } : t); }
  let out = [...m.values()].filter((t) => t.c[0]);
  for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) { // ln 12 - ln 3 = ln 4
    const a = lnOf(out[i]), b = lnOf(out[j]); if (!a || !b) continue;
    const ra = times(out[i], term([1, 1], [a]), true), rb = times(out[j], term([1, 1], [b]), true); if (restKey(ra) !== restKey(rb)) continue;
    const D = (ra.c[1] * rb.c[1]) / gcd(ra.c[1], rb.c[1]), x = (ra.c[0] * D) / ra.c[1], y = (rb.c[0] * D) / rb.c[1];
    const pw = (r, n) => (n < 0 ? [r[1] ** -n, r[0] ** -n] : [r[0] ** n, r[1] ** n]), v = mulQ(pw(a.r, x), pw(b.r, y));
    if (Math.max(...v) > 1e6) continue;
    const one = times(times({ c: [1, D], f: ra.f }, lnTerm(v)), number(1));
    out = [...out.slice(0, i), ...(one.c[0] ? [one] : []), ...out.slice(i + 1, j), ...out.slice(j + 1)]; i = -1; break;
  }
  if (!isFormula(out)) out.sort((a, b) => degree(b) - degree(a));
  if (out.length === 1 && isOne(out[0].c)) { const [[a, e] = [], more] = atoms(out[0]); if (!more && a?.k === 's' && e === 1) return a.e; }
  return out;
}
const asTerm = (s) => (s.length === 1 ? s[0] : term([1, 1], [{ k: 's', e: s }]));
function read(a) {
  switch (a.t) {
    case 'num': return sum([number(Math.round(a.v * 1000), 1000)]);
    case 'const': case 'var': return [term([1, 1], [letter(a.n)])];
    case 'neg': return sum(read(a.a).map((t) => times(t, number(-1))));
    case 'fn': return sum([power(asTerm(read(a.args[0])), 0.5)]); // only sqrt occurs
    default:
  }
  const x = read(a.a), y = read(a.b);
  if (a.op === '+') return sum([...x, ...y]);
  if (a.op === '-') return sum([...x, ...y.map((t) => times(t, number(-1)))]);
  if (a.op === '^') return y.length === 1 && !atoms(y[0]).length ? sum([power(asTerm(x), y[0].c[0] / y[0].c[1])]) : [term([1, 1], [{ k: 'p', b: atoms(x[0]).length ? atoms(x[0])[0][0].n : x[0].c, e: y }])];
  return x.length ? sum([times(asTerm(x), asTerm(y), a.op === '/')]) : [];
}
const value = (s, env) => s.reduce((n, t) => n + atoms(t).reduce((p, [a, e]) => p * (a.k === 'v' ? env[a.n] ?? (a.n === 'pi' ? Math.PI : NaN) : a.k === 's' ? value(a.e, env) : a.k === '#' ? a.n : a.k === 'l' ? Math.log(a.r ? a.r[0] / a.r[1] : value(a.e, env)) : a.k === 'p' ? (a.b === 'e' ? Math.E : typeof a.b === 'string' ? env[a.b] : a.b[0] / a.b[1]) ** value(a.e, env) : env['±'] ?? 1) ** e, t.c[0] / t.c[1]), 0);

/* ---------------- writing it ---------------- */
const GREEK = { pi: '\\pi', rho: '\\rho', lam: '\\lambda', tau: '\\tau', mu: '\\mu', eta: '\\eta', om: '\\omega', gam: '\\gamma', alp: '\\alpha', eps0: '\\varepsilon_0', mu0: '\\mu_0', sig: '\\sigma', sina: '\\sin\\alpha', sinb: '\\sin\\beta', cosa: '\\cos\\alpha', cosg: '\\cos\\gamma', dT: '\\Delta T', dl: '\\Delta l', dV: '\\Delta V', dp: '\\Delta p', dt: '\\Delta t', dx: '\\Delta x', dE: '\\Delta E', qe: 'e', kB: 'k_B', Qzu: 'Q_{zu}', Qab: 'Q_{ab}', vB: 'v_B', FA: 'F_A', FG: 'F_G', FN: 'F_N', FR: 'F_R', Jr: 'J' };
const nameTex = (n) => GREEK[n] || n.replace(/^([A-Za-z])(\d+)$/, '$1_$2');
const ratio = ([n, d]) => (d === 1 ? String(n) : `\\frac{${n}}{${d}}`);
const bracket = (s) => `\\left(${s}\\right)`;
function atomTex(a, e, alone) {
  const p = e === 1 ? '' : `^{${e}}`;
  if (a.k === 'v') return /^(sin|cos)/.test(a.n) && p ? nameTex(a.n).replace(/^(\\\w+)/, `$1${p}`) : nameTex(a.n) + p;
  if (a.k === 's') return alone && !p ? sumTex(a.e) : bracket(sumTex(a.e)) + p;
  if (a.k === '#') return a.n ** e + '';
  if (a.k === 'l') { const s = a.r ? ratio(a.r) : sumTex(a.e); const body = `\\ln ${/^(\d+|[A-Za-z](_\d)?|\\frac\{.*\})$/.test(s) && (a.r || a.e.length === 1) ? s : bracket(s)}`; return p ? bracket(body) + p : body; }
  if (a.k === 'p') return `${Array.isArray(a.b) && a.b[1] > 1 ? bracket(ratio(a.b)) : Array.isArray(a.b) ? a.b[0] : nameTex(a.b)}^{${sumTex(a.e)}}${p}`;
  return '';
}
function bodyTex(c, f) { // without the sign
  let [n, d] = [Math.abs(c[0]), c[1]];
  const up = [], down = [], ru = [], rd = [];
  let list = Object.values(f).filter(([a]) => a.k !== '±');
  const ln = list.filter(([a, e]) => a.k === 'l' && a.r && e === 1);
  if (ln.length === 1 && n > 1 && ln[0][0].r[0] ** n <= 5000) { const a = ln[0][0]; list = list.map((x) => (x === ln[0] ? [{ k: 'l', r: [a.r[0] ** n, a.r[1] ** n] }, 1] : x)); n = 1; }
  list.sort((a, b) => (a[0].n === 'pi' ? 0 : a[0].k === 'l' || /^(sin|cos)/.test(a[0].n) ? 2 : 1) - (b[0].n === 'pi' ? 0 : b[0].k === 'l' || /^(sin|cos)/.test(b[0].n) ? 2 : 1));
  const deep = list.some(([, e]) => (e * 2) % 1) ? 4 : 2; // a fourth root?
  for (const [a, e] of list) { const w = Math.floor(Math.abs(e)), half = Math.abs(e) % 1; if (w) (e > 0 ? up : down).push([a, w]); if (half) (e > 0 ? ru : rd).push([a, half * deep]); }
  const join = (xs, k) => { const only = k === 1 && xs.length === 1; const parts = xs.map(([a, e]) => atomTex(a, e, only)); return (k === 1 && parts.length ? '' : k + (/^\d/.test(parts[0] || '') ? '\\cdot ' : '')) + parts.join(' '); };
  let root = '';
  if (ru.length || rd.length) {
    const side = (as) => { const k = as.filter(([a]) => a.k === '#').reduce((p, [a]) => p * a.n, 1); return join(as.filter(([a]) => a.k !== '#'), k); };
    root = `\\sqrt${deep > 2 ? '[4]' : ''}{${rd.length ? `\\frac{${side(ru)}}{${side(rd)}}` : side(ru)}}`;
  }
  const flat = !down.length && d > 1 && !root && !up.some(([a]) => a.k === 's' || a.k === 'l'); // 5/2 x, not 5x/2
  if (flat) return `\\frac{${n}}{${d}}${up.length ? join(up, 1).replace(/^(\d)/, '\\cdot $1').replace(/^\\left\(|^(?!\\left)/, '$&') : ''}`;
  if (!down.length && d === 1) return root ? `${n === 1 && !up.length ? '' : join(up, n)}${root}` : up.length === 1 && up[0][0].k === 's' && n === 1 ? atomTex(up[0][0], up[0][1]) : join(up, n);
  const lower = join(down, d);
  return root && !rd.length ? `\\frac{${n === 1 && !up.length ? '' : join(up, n)}${root}}{${lower}}` : `\\frac{${join(up, n)}}{${lower}}${root}`;
}
const termTex = (t, first = true) => (t.f['±'] ? (first ? '\\pm ' : ' \\pm ') : t.c[0] < 0 ? '-' : first ? '' : '+') + bodyTex(t.c, t.f);
function sumTex(s) {
  if (s.length > 1 && s[0].c[0] < 0 && isFormula(s)) { const i = s.findIndex((t) => t.c[0] > 0 && !t.f['±']); if (i > 0) s = [s[i], ...s.slice(0, i), ...s.slice(i + 1)]; } // c^2 - a^2, not -a^2 + c^2
  return s.length ? s.map((t, i) => termTex(t, !i)).join('') : '0';
}
const REL = { '=': '=', '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge' }, FLIP = { '=': '=', '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
const oder = ' \\;\\text{oder}\\; ';
const lineOf = (st) => (st.sols ? (st.pm ? st.sols.filter((s) => !s.length || s[0].c[0] > 0).map((s) => `${st.x} = ${s.length ? '\\pm ' : ''}${sumTex(s)}`) : st.sols.map((s) => `${st.x} = ${sumTex(s)}`)).join(oder) : `${sumTex(st.L)} ${REL[st.rel]} ${sumTex(st.R)}`);

/* ---------------- one step on both sides ---------------- */
const split = (t) => { const [, a, rel, b] = /^(.*?)(<=|>=|=|<|>)(.*)$/.exec(t.start); return [parse(a, { names: new Set(t.names) }), parse(b, { names: new Set(t.names) }), rel]; };
const begin = (t) => { const [a, b, rel] = split(t); return { L: read(a), R: read(b), rel }; };
const stateKey = (st) => (st.sols ? 'done' : `${sumKey(st.L)}|${st.rel}|${sumKey(st.R)}`);
const isLetter = (s, x) => s.length === 1 && isOne(s[0].c) && Object.keys(s[0].f).length === 1 && s[0].f[x]?.[1] === 1;
const solved = (st, t) => !!st.sols || [[st.L, st.R], [st.R, st.L]].some(([a, b]) => isLetter(a, t.x) && !has(b, t.x) && !(t.flat && b.some((k) => atoms(k).some(([z]) => z.k === 's'))));
/** all solutions as sums, ± written out */
function solutions(st, t) {
  if (st.sols) return st.sols;
  const s = isLetter(st.L, t.x) && !has(st.R, t.x) ? st.R : st.L;
  if (!s.some((k) => k.f['±'])) return [s];
  return [1, -1].map((g) => sum(s.map((k) => { if (!k.f['±']) return k; const { '±': _, ...f } = k.f; return { c: [k.c[0] * g, k.c[1]], f }; })));
}
const cost = (s) => s.reduce((n, t) => n + 1 + (t.c[0] < 0 ? 0.2 : 0) + (Math.abs(t.c[0]) > 1 ? 1 : 0) + (t.c[1] > 1 ? 1 : 0) + atoms(t).reduce((m, [a, e]) => m + Math.abs(e) + cost(inside(a)), 0), 0);

function scale(s, m, inv) {
  if (s.length < 2) return sum(s.map((t) => times(t, m, inv)));
  const all = s.map((t) => times(t, m, inv)), pure = !atoms(m).length;
  const cancels = Object.entries(m.f).every(([k, [, e]]) => s.every((t) => { const h0 = t.f[k]?.[1] || 0; return inv ? h0 >= e : h0 <= -e; }));
  if (pure ? !isFormula(s) || all.every((t) => t.c[1] === 1) : cancels) return sum(all);
  return sum([times(asTerm(s), m, inv)]);
}
const mult = (a, b) => sum(a.flatMap((x) => b.map((y) => times(x, y))));
function expand(s) {
  let hit = false;
  const out = s.flatMap((t) => {
    const br = Object.entries(t.f).filter(([, [a, e]]) => a.k === 's' && e > 0 && e % 1 === 0); if (!br.length) return [t];
    hit = true; const f = { ...t.f }; br.forEach(([k]) => delete f[k]);
    return br.reduce((acc, [, [a, e]]) => { for (let i = 0; i < e; i++) acc = mult(acc, a.e); return acc; }, [{ c: t.c, f }]);
  });
  return hit ? sum(out) : null;
}
const no = (hint) => ({ hint });
const SPECIAL = {
  expand: { name: 'ausmultiplizieren', op: '\\text{ausmult.}', run(st) {
    const L = expand(st.L), Rr = expand(st.R);
    return L || Rr ? { ...st, L: L || st.L, R: Rr || st.R } : no('Hier gibt es keine Klammer zum Ausmultiplizieren.');
  } },
  root: { name: 'Wurzel ziehen', op: '\\sqrt{\\;}', run(st, t) {
    const sides = [st.L, st.R];
    if (!t.formula) {
      if (has(st.L, t.x) && has(st.R, t.x)) return no(`Auf beiden Seiten steht noch $${t.x}$. Bring es zuerst auf eine Seite, dann hilft die Wurzel.`);
      const i = has(st.L, t.x) ? 0 : 1, c = sides[1 - i], u = sides[i];
      if (u.length === 1 && u[0].c[0] < 0) return no('Vor der Unbekannten steht ein Minus. Teile zuerst durch die negative Zahl, dann hat die Wurzel einen Sinn.');
      const vals = (c.some((k) => k.f['±']) ? [1, -1] : [1]).map((g) => value(c, { '±': g }));
      if (vals.every((v) => v < 0)) return no('Aus einer negativen Zahl gibt es keine reelle Wurzel.');
      if (vals.length > 1) {
        if (!(u.length === 1 && isOne(u[0].c) && Object.keys(u[0].f).length === 1 && u[0].f[t.x]?.[1] === 2)) return no('Bring zuerst das Quadrat allein auf eine Seite.');
        const list = solutions({ L: [term([1, 1], [letter(t.x)])], R: c, rel: '=' }, t).filter((s) => value(s, {}) >= 0);
        return { ...st, x: t.x, sols: list.flatMap((s) => { const w = s.length ? [power(s[0], 0.5)] : []; return w.length ? [w, [times(w[0], number(-1))]] : [w]; }), pm: true };
      }
    }
    if (sides.some((s) => s.length === 1 && s[0].c[0] < 0)) return no('Aus einer negativen Grösse gibt es keine Wurzel. Schau zuerst auf das Vorzeichen.');
    if (t.formula && sides.some((s) => s.length === 1 && atoms(s[0]).some(([a, e]) => a.k === 's' && Math.abs(e) % 4 === 2 && a.e.some((x) => x.c[0] < 0)))) return no('Ob die Klammer positiv ist, weiss man hier nicht. Darum ist die Wurzel nicht eindeutig. Geh einen anderen Weg.');
    let pm = false;
    const out = sides.map((s) => {
      if (!s.length) return [];
      const w = power(asTerm(s), 0.5); if (!w) return null;
      if (!t.formula) for (const [a, e] of atoms(w)) if (has([term([1, 1], [a])], t.x) && Math.abs(e) % 2 === 1) pm = true;
      return w;
    });
    if (out.some((w) => !w || (!t.formula && !Array.isArray(w) && atoms(w).some(([, e]) => (e * 2) % 1)))) return no('Das ergäbe eine Wurzel in der Wurzel. Hier hilft ein anderer Schritt mehr.');
    const res = out.map((w, i) => { if (Array.isArray(w)) return w; return sum([pm && !has(sides[i], t.x) ? times(w, term([1, 1], [{ k: '±' }])) : w]); });
    return { ...st, L: res[0], R: res[1], pm };
  } },
  square: { name: 'quadrieren', op: '(\\;)^2', run(st) {
    const out = [st.L, st.R].map((s) => (s.length ? sum([power(asTerm(s), 2)]) : s));
    if (out.flat().some((t) => atoms(t).some(([a, e]) => Math.abs(e) > 4 || (a.k === 's' && a.e.some((x) => x.f['±']))))) return no('Nochmals quadrieren macht es nur länger. Nimm einen anderen Schritt.');
    return { ...st, L: out[0], R: out[1] };
  } },
  ln: { name: 'ln anwenden', op: '\\ln', run(st, t) {
    const sides = [st.L, st.R], out = [];
    if (!sides.some((s) => s.some((k) => atoms(k).some(([a]) => a.k === 'p' && has(a.e, t.x))))) return no(`$${nameTex(t.x)}$ steht nicht im Exponenten. Der Logarithmus hilft hier nicht.`);
    for (const s of sides) {
      const pw = s.length && s.some((k) => atoms(k).some(([a]) => a.k === 'p'));
      if (!s.length) return no('$\\ln(0)$ gibt es nicht.');
      if (s.length > 1 && pw) return no('Der Logarithmus einer Summe lässt sich nicht aufteilen. Bring zuerst die Potenz allein auf eine Seite.');
      if (s.length === 1 && s[0].c[0] < 0) return no('Der Logarithmus einer negativen Zahl ist nicht definiert. Schau zuerst auf das Vorzeichen.');
      const rest = s.length === 1 ? { c: s[0].c, f: Object.fromEntries(Object.entries(s[0].f).filter(([, [a]]) => a.k !== 'p')) } : asTerm(s), parts = [];
      if (pw) for (const [a, e] of atoms(s[0])) if (a.k === 'p') parts.push(times(times(asTerm(a.e), number(e)), a.b === 'e' ? number(1) : Array.isArray(a.b) ? lnTerm(a.b) : term([1, 1], [{ k: 'l', e: [term([1, 1], [letter(a.b)])] }])));
      if (atoms(rest).length) { if (!t.formula) return no('Hier hilft der Logarithmus nicht weiter.'); parts.push(term([1, 1], [{ k: 'l', e: s.length > 1 ? s : [rest] }])); } else if (!isOne(rest.c)) parts.push(lnTerm(rest.c));
      out.push(sum(parts));
    }
    return { ...st, L: out[0], R: out[1] };
  } },
  binom: { name: 'als Quadrat schreiben', op: '(\\;)^2\\text{ bilden}', run(st, t) {
    let hit = false;
    const f = (s) => {
      const at = (e) => s.find((k) => (e ? Object.keys(k.f).length === 1 && k.f[t.x]?.[1] === e : !atoms(k).length))?.c || [0, 1], a = at(2), b = at(1), c = at(0);
      if (s.length !== 3 || !a[0] || !b[0] || !c[0]) return s;
      const p = q(b[0] * a[1], 2 * a[0] * b[1]), want = mulQ(a, mulQ(p, p));
      if (want[0] !== c[0] || want[1] !== c[1]) return s;
      hit = true; return sum([times({ c: a, f: {} }, power(asTerm(sum([term([1, 1], [letter(t.x)]), { c: p, f: {} }])), 2))]);
    };
    const out = { ...st, L: f(st.L), R: f(st.R) };
    return hit ? out : no('Das ist noch kein vollständiges Quadrat. Als Zahl brauchst du das Quadrat der halben Zahl vor $x$.');
  } },
  factor: { name: `$x$ ausklammern`, op: '\\text{ausklammern}', run(st, t) {
    let hit = false;
    const f = (s) => {
      if (s.length < 2 || !s.every((k) => k.f[t.x]?.[1] >= 1 && k.c[1] === 1 && Object.keys(k.f).length === 1)) return s;
      hit = true; const m = term([s.reduce((g, k) => gcd(g, k.c[0]), 0), 1], [letter(t.x), Math.min(...s.map((k) => k.f[t.x][1]))]);
      return [times(m, asTerm(sum(s.map((k) => times(k, m, true)))))];
    };
    const out = { ...st, L: f(st.L), R: f(st.R) };
    return hit ? out : no('Ausklammern geht, wenn auf einer Seite jeder Summand ein $x$ enthält.');
  } },
  zero: { name: 'Nullprodukt', op: '\\text{Nullprodukt}', run(st, t) {
    const s = !st.R.length ? st.L : !st.L.length ? st.R : null;
    if (!s) return no('Der Satz vom Nullprodukt gilt nur, wenn auf einer Seite 0 steht.');
    if (s.length !== 1) return no('Links steht noch eine Summe, kein Produkt. Klammere zuerst aus.');
    const sols = [];
    for (const [a] of atoms(s[0])) {
      if (a.k === 'v') { sols.push([]); continue; }
      const m = a.e.find((k) => k.f[t.x]), c = a.e.find((k) => !atoms(k).length) || number(0); sols.push(sum([times({ c: [-c.c[0], c.c[1]], f: {} }, { c: m.c, f: {} }, true)]));
    }
    return { ...st, pm: false, sols: [...new Map(sols.map((s) => [sumKey(s), s])).values()], x: t.x };
  } },
};
/** A move: { op: '+' | '-' | '*' | ':', key: { t: term } } or { sp: 'root' }. Gives the new state or { hint }. */
function apply(st, mv, t) {
  let out;
  if (mv.sp) out = SPECIAL[mv.sp].run(st, t);
  else {
    const { op, key: { t: m } } = mv, zero = !m.c[0];
    if (op === '+' || op === '-') { const g = op === '-' ? times(m, number(-1)) : m; out = { ...st, L: sum([...st.L, g]), R: sum([...st.R, g]) }; } else {
      if (!atoms(m).length && isOne(m.c)) return no(op === ':' ? 'Durch 1 dividieren ändert nichts.' : 'Mal 1 ändert nichts.');
      if (isZero(m, t)) return no('Diese Klammer ist hier gleich 0. Damit darfst du nicht dividieren und nicht multiplizieren.');
      if (zero) return no(op === ':' ? 'Durch 0 darfst du nie dividieren.' : 'Mal 0 ergibt immer $0 = 0$. Damit ist die ganze Gleichung weg.');
      if (!t.formula) { const v = ['x', 'y'].find((n) => has(m, n)); if (v && !(t.allow || []).includes(sumKey(sum([m])))) return no(op === ':' ? `Durch $${termTex(m)}$ darfst du nicht dividieren: $${v}$ könnte 0 sein, und dann verlierst du eine Lösung. Nimm eine Zahl.` : `Mit $${termTex(m)}$ multiplizieren kann neue Lösungen erzeugen, denn $${v}$ könnte 0 sein. Nimm eine Zahl.`); }
      out = { ...st, L: scale(st.L, m, op === ':'), R: scale(st.R, m, op === ':'), rel: m.c[0] < 0 ? FLIP[st.rel] : st.rel };
    }
  }
  if (out.hint) return out;
  if (!out.sols && ([...out.L, ...out.R].some((k) => Math.abs(k.c[0]) > 1e5 || k.c[1] > 1e5) || cost(out.L) + cost(out.R) > 34)) return no('Die Zeile wird zu lang. Mach einen Schritt zurück oder nimm einen anderen.');
  return out;
}

/* ---------------- what can be picked, and the shortest way ---------------- */
const abs = (t) => ({ ...t, c: [Math.abs(t.c[0]), t.c[1]] });
/** operands built from the numbers and letters of the current line */
function keysOf(st, t) {
  const m = new Map(), all = [...st.L, ...st.R];
  const put = (k) => { if (m.size > 15) return; const id = sumKey([k]); if (!m.has(id)) m.set(id, { id, t: k }); };
  const nums = [], rest = [], neg = [], int = (n) => n > 1 && nums.push(number(n));
  if (!st.L.length || !st.R.length) nums.push(number(0));
  const free = (k) => !atoms(k).some(([a, e]) => 'sp#±'.includes(a.k) || e % 1);
  for (const s of [st.L, st.R]) for (const k of s) {
    const [n, d] = [Math.abs(k.c[0]), k.c[1]], mine = has([k], t.x), fs = atoms(k);
    int(n); int(d); if (n === 1 && d === 1 && !fs.length) nums.push(number(1)); if (d > 1 && n !== 1 && !t.formula) nums.push(number(n, d)); if (d > 1 && n === 1 && !fs.length) nums.push(number(1, d));
    if (free(k) && fs.length && (s.length > 1 || !t.formula)) rest.push(abs(k));
    for (const [a, e] of fs) {
      if (a.k === '±' || a.k === '#' || a.k === 'p') continue;
      if (!t.formula && (a.k === 'v' || a.k === 's') && !(t.allow || []).includes(a.k === 's' ? sumKey(a.e) : sumKey([term([1, 1], [a])]))) continue;
      const w = Math.floor(Math.abs(e)) || 1; rest.push(term([1, 1], [a])); if (w > 1) rest.push(term([1, 1], [a, w]));
    }
    if (mine) { // everything that stands in front of the letter, in one go
      const front = tidy({ c: [n, 1], f: Object.fromEntries(Object.entries(k.f).filter(([, [a, e]]) => e >= 1 && e % 1 === 0 && a.k !== '±' && !has([term([1, 1], [a])], t.x))) });
      if (atoms(front).length && (t.formula ? Object.keys(front.f).length > 1 || !isOne(front.c) : true)) rest.push(front);
      const low = tidy({ c: [d, 1], f: Object.fromEntries(Object.entries(k.f).filter(([, [a, e]]) => e <= -1 && e % 1 === 0 && !has([term([1, 1], [a])], t.x)).map(([x, [a, e]]) => [x, [a, -e]])) }); // the whole denominator
      if (t.formula && atoms(low).length) rest.push(low);
      if (k.c[0] < 0) { neg.push(times(front, number(-1))); if (d > 1 || atoms(low).length) neg.push(times(low, number(-1))); const mineLow = fs.find(([a, e]) => e <= -1 && has([term([1, 1], [a])], t.x)); if (t.formula && mineLow) neg.push(term([-d, 1], [mineLow[0], -mineLow[1]])); }
    }
  }
  const ds = [...new Set(all.map((k) => k.c[1]).filter((d) => d > 1))]; if (ds.length > 1) int(ds.reduce((a, b) => (a * b) / gcd(a, b)));
  if (t.extra?.includes('binom')) for (const s of [st.L, st.R]) { const b = half(s, t); if (b) { nums.push(number(Math.abs(b[0]), b[1]), { c: mulQ(b, b), f: {} }); } }
  nums.sort((a, b) => a.c[0] / a.c[1] - b.c[0] / b.c[1]);
  [...nums, ...rest, ...neg].forEach(put);
  return [...m.values()];
}
const half = (s, t) => { const a = s.find((k) => k.f[t.x]?.[1] === 2 && Object.keys(k.f).length === 1), b = s.find((k) => k.f[t.x]?.[1] === 1 && Object.keys(k.f).length === 1); return a && b && isOne(a.c) ? q(b.c[0], 2 * b.c[1]) : null; };
/** in the order a teacher would try them: denominators and brackets, sums, factors */
const movesOf = (st, t) => {
  const keys = keysOf(st, t), by = (op, list = keys) => list.map((key) => ({ op, key })), first = t.formula ? [] : ['expand'], sp = t.extra || [], plain = keys.filter((k) => !atoms(k.t).length);
  return [...by('*', plain), ...sp.filter((x) => first.includes(x)).map((x) => ({ sp: x })), ...['-', '+', ':'].flatMap((op) => by(op)), ...by('*', keys.filter((k) => !plain.includes(k))), ...sp.filter((x) => !first.includes(x)).map((x) => ({ sp: x }))];
};
/** moves that make something fall away; the search for the shortest way only looks at these */
function useful(st, mv, next, t) {
  if (mv.sp && mv.sp !== 'root' && mv.sp !== 'square') return true;
  const hid = (s) => (has(s, t.x) ? cost(s) + (s.some((k) => atoms(k).some(([a, e]) => e < 0 && has([term([1, 1], [a])], t.x))) ? 6 : 0) : 0);
  if (mv.sp === 'square') return [st.L, st.R].some((s) => s.length === 1 && has(s, t.x) && atoms(s[0]).some(([, e]) => e % 1));
  if (mv.sp || mv.op === '*' || mv.op === ':') return !!next.sols || hid(next.L) + hid(next.R) < hid(st.L) + hid(st.R);
  const id = sumKey([mv.op === '+' ? times(mv.key.t, number(-1)) : mv.key.t]), both = has(st.L, t.x) && has(st.R, t.x);
  if ([st.L, st.R].some((s) => (s.length > 1 || both || t.flat) && s.some((k) => sumKey([k]) === id))) return true;
  if (!t.extra?.includes('binom') || mv.op !== '+') return false;
  return [st.L, st.R].some((s) => { const b = s.length === 2 && half(s, t); return b && sumKey([{ c: mulQ(b, b), f: {} }]) === sumKey([mv.key.t]); });
}
/** shortest list of moves to the solution, or null */
function way(st, t, all = false, depth = 9, cap = 1500) {
  if (solved(st, t)) return [];
  const seen = new Set([stateKey(st)]); let row = [{ st, path: [] }];
  for (let d = 0; d < depth && row.length; d++) {
    const next = [];
    for (const { st: s, path } of row) for (const mv of movesOf(s, t)) {
      const pm = mv.op === '+' || mv.op === '-'; if (pm && !all && !useful(s, mv, null, t)) continue;
      const n = apply(s, mv, t); if (n.hint || !(all || pm || useful(s, mv, n, t))) continue;
      if (solved(n, t)) return [...path, mv];
      const k = stateKey(n); if (seen.has(k)) continue;
      if (seen.size > cap) return null;
      seen.add(k); next.push({ st: n, path: [...path, mv] });
    }
    row = next;
  }
  return null;
}
const big = (s) => { const n = s.replace(/\\(left|right|frac|cdot|sqrt|;|text)|[{}_^\s\\]/g, '').length; return `${n > 34 ? '\\footnotesize ' : n > 24 ? '\\small ' : ''}\\displaystyle ${s}`; }; // long lines a little smaller
const keyTex = (k) => termTex(k.t);
function opTex(mv, st) {
  if (mv.sp) return mv.sp === 'root' && st?.pm ? '\\pm\\sqrt{\\;}' : SPECIAL[mv.sp].op;
  const s = keyTex(mv.key), f = Object.keys(mv.key.t.f).length, wrap = /^-/.test(s) || (mv.op === ':' && (f > 1 || (f && !isOne(mv.key.t.c)) || mv.key.t.c[1] > 1));
  return `${{ '+': '+', '-': '-', '*': '\\cdot ', ':': ':' }[mv.op]}${wrap ? bracket(s) : s}`;
}
function reason(mv, t) {
  if (mv.sp) return { expand: 'Ohne Klammer kannst du die Summanden einzeln verschieben.', root: 'Die Wurzel hebt das Quadrat auf.', square: 'Quadrieren hebt die Wurzel auf.', ln: 'Der Logarithmus holt die Unbekannte aus dem Exponenten.', binom: 'Als Quadrat geschrieben steht $x$ nur noch einmal da.', factor: 'Jeder Summand enthält $x$, also kannst du es ausklammern.', zero: 'Ein Produkt ist 0, wenn einer der Faktoren 0 ist.' }[mv.sp];
  const s = `$${keyTex(mv.key)}$`;
  if (mv.op === '+' || mv.op === '-') return t.extra?.includes('binom') && mv.op === '+' && !has(mv.key.t, t.x) ? `${s} addieren bringt dich zum vollständigen Quadrat oder räumt die Zahl weg.` : `So fällt ${s} auf einer Seite weg.`;
  return mv.op === '*' ? `Mal ${s}: Der Nenner fällt weg.` : `Geteilt durch ${s}: Der Faktor vor der Unbekannten fällt weg.`;
}

/* ---------------- tasks: numbers ---------------- */
const LOESE = 'Löse die Gleichung nach $x$ auf.';
const T = (start, o = {}) => ({ goal: LOESE, start, x: 'x', ...o });
const LIN = 'Zuerst alle $x$ auf eine Seite und die Zahlen auf die andere, am Schluss teilen.';
const xBoth = () => { const x = R.int(-8, 8), c = R.int(-5, 7, 0), k = R.int(2, 7), a = c + k, b = R.int(-10, 10, 0); return a && k * x + b ? T(`${poly([a, b])}=${poly([c, k * x + b])}`, { why: LIN }) : xBoth(); };
const xRight = () => { const x = R.int(-8, 8), a = R.int(2, 6), k = R.int(2, 6), b = R.int(-10, 10, 0), d = b - k * x; return d ? T(`${poly([a, b])}=${poly([a + k, d])}`, { why: 'Das $x$ darf auch rechts stehen. Hol es dorthin, wo mehr $x$ sind, dann bleibt der Faktor positiv.' }) : xRight(); };
const bracketEq = () => { const x = R.int(-7, 7), a = R.int(2, 5), b = R.int(-6, 6, 0), c = R.int(-4, 7, 0, a), k = a - c, d = a * b + k * x; return Math.abs(k) > 1 && d ? T(`${a}(x${plus(b)})=${poly([c, d])}`, { extra: ['expand'], why: 'Erst wenn die Klammer weg ist, kannst du die $x$ zusammenfassen.' }) : bracketEq(); };
const twoBrackets = () => { const x = R.int(-7, 7), a = R.int(3, 7), c = R.int(2, a - 1), b = R.int(-5, 5, 0); const e = (a * (x + b)) / c - x; return a - c > 1 && Number.isInteger(e) && e && e !== b ? T(`${a}(x${plus(b)})=${c}(x${plus(e)})`, { extra: ['expand'], why: 'Beide Klammern ausmultiplizieren, dann sortieren.' }) : twoBrackets(); };
const fraction = () => { const n = R.int(2, 5), x = R.int(-7, 9), a = R.int(n + 1, 9), b = R.int(-9, 9, 0), c = (a * x + b) / n - x; return gcd(a, gcd(b, n)) === 1 && Number.isInteger(c) && c ? T(`(${poly([a, b])})/${n}=x${plus(c)}`, { extra: ['expand'], why: 'Bei einem Bruch multiplizierst du am besten zuerst mit dem Nenner.' }) : fraction(); };
const twoFractions = () => { const [m, n] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 6]]), l = (m * n) / gcd(m, n), x = l * R.int(-3, 3, 0), b = R.int(-6, 6, 0); return T(`x/${m}${plus(b)}=x/${n}${plus(b + x / m - x / n)}`.replace(/\+0$|-0$/, ''), { why: `Mit dem Hauptnenner ${l} verschwinden beide Brüche auf einmal.` }); };
const PM = 'Beim Wurzelziehen gehören beide Vorzeichen dazu.';
const pureSquare = () => { const r = R.int(1, 9), c = R.int(0, 3), k = R.int(2, 4), b = R.int(-20, 20, 0), d = b + k * r * r; return d && (c || b) ? T(`${poly([c + k, 0, b])}=${poly([c, 0, d])}`, { goal: 'Bestimme alle Lösungen.', extra: ['root', 'square'], why: PM }) : pureSquare(); };
const shifted = () => { const r = R.int(2, 7), p = R.int(-6, 6, 0), a = R.int(2, 4), b = R.int(-9, 9, 0); return T(`${a}(x${plus(p)})^2${plus(b)}=${a * r * r + b}`, { goal: 'Bestimme beide Lösungen.', extra: ['expand', 'root'], why: `Hier lohnt sich Ausmultiplizieren nicht: Das Quadrat steht schon da. ${PM}` }); };
const complete = () => { const p = R.int(-7, 7, 0), r = R.int(1, 8), c = p * p - r * r; return c ? T(`${poly([1, 2 * p, c])}=0`, { goal: 'Löse mit quadratischer Ergänzung.', extra: ['binom', 'root'], why: `Die Ergänzung ist das Quadrat der halben Zahl vor $x$: $${p < 0 ? `(${p})` : p}^2 = ${p * p}$.` }) : complete(); };
const complete2 = () => { const p = R.int(-5, 5, 0), r = R.int(1, 6), a = R.int(2, 3), c = p * p - r * r; return c ? T(`${poly([a, 2 * p * a, a * c])}=0`, { goal: 'Löse mit quadratischer Ergänzung.', extra: ['binom', 'root'], why: `Zuerst durch ${a} teilen, damit vor $x^2$ keine Zahl mehr steht.` }) : complete2(); };
const factorOut = () => { const r = R.int(-8, 8, 0), a = R.int(2, 6); return T(`${a}x^2=${poly([a * r, 0])}`, { goal: 'Bestimme alle Lösungen.', extra: ['factor', 'zero'], why: 'Durch $x$ teilen hätte die Lösung $x = 0$ verschluckt.' }); };
const biquad = () => { const a = R.int(0, 6), b = R.int(a + 1, 7), s = a * a + b * b; return s % 2 ? biquad() : T(`(x^2-${s / 2})^2=${((b * b - a * a) / 2) ** 2}`, { goal: 'Bestimme alle Lösungen. Tipp: Setze in Gedanken $z$ für die Klammer.', extra: ['expand', 'root'], why: 'Nach der ersten Wurzel hast du zwei Werte für $x^2$. Zu jedem positiven gehören zwei Lösungen.' }); };
const fourth = () => { const r = R.int(1, 3), a = R.int(2, 5), b = R.int(-20, 20, 0); return a * r ** 4 + b ? T(`${poly([a, 0, 0, 0, b])}=${a * r ** 4 + b}`, { goal: 'Bestimme alle reellen Lösungen.', extra: ['root', 'square'], why: '$x^4$ ist $(x^2)^2$, darum ziehst du zweimal die Wurzel. $x^2$ selbst kann nicht negativ sein.' }) : fourth(); };
const SQ = 'Die Wurzel muss allein stehen, bevor du quadrierst. Danach machst du die Probe.';
const rootEq = () => { const r = R.int(1, 7), a = R.int(2, 5), b = R.int(-9, 12, 0), d = R.int(-6, 8, 0), k = R.int(1, 3); return (r * r - b) % a || !(k * r + d) ? rootEq() : T(`${k > 1 ? k : ''}sqrt(${poly([a, b])})${plus(d)}=${k * r + d}`, { extra: ['square', 'root'], why: SQ }); };
const rootSquare = () => { const [x, y, z] = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), d = R.int(-4, 9, 0); return z + d ? T(`sqrt(x^2+${y * y})${plus(d)}=${z + d}`, { goal: 'Bestimme alle Lösungen.', extra: ['square', 'root'], why: `${SQ} ${x} und −${x} bestehen die Probe beide.` }) : rootSquare(); };
const denominator = () => { const b = R.int(-7, 7, 0), w = R.int(-6, 6, 0, b), k = R.int(2, 9), c = R.int(-6, 6, 0); return k + c && w !== 1 ? T(`${k * w}/(x${plus(b)})${plus(c)}=${k + c}`, { goal: `Löse nach $x$ auf ($x \\neq ${-b}$).`, extra: ['expand'], allow: [`x${plus(b)}`], why: `Mit dem Nenner darfst du multiplizieren, weil $x = ${-b}$ ausgeschlossen ist.` }) : denominator(); };
const denominatorX = () => { const x = R.int(-9, 9, 0, 1, -1), k = R.int(2, 6), c = R.int(-7, 7, 0); return k + c ? T(`${k * x}/x${plus(c)}=${k + c}`, { goal: 'Löse nach $x$ auf ($x \\neq 0$).', allow: ['x'], why: 'Hier darfst du mit $x$ multiplizieren, denn $x = 0$ ist ausgeschlossen.' }) : denominatorX(); };
const NEG = 'Beim Multiplizieren oder Dividieren mit einer negativen Zahl dreht das Zeichen. Bei plus und minus bleibt es.';
const ineq = (start, o) => T(start, { goal: 'Löse die Ungleichung nach $x$ auf.', why: NEG, ...o }), sign = () => R.pick(['<', '>', '<=', '>=']);
const ineqNeg = () => { const x = R.int(-8, 8), a = -R.int(2, 7), b = R.int(-10, 10, 0); return a * x + b ? ineq(`${poly([a, b])}${sign()}${a * x + b}`) : ineqNeg(); };
const ineqBoth = () => { const x = R.int(-7, 7), c = R.int(2, 8), k = -R.int(2, 6), a = c + k, b = R.int(-10, 10, 0), d = k * x + b; return a && d ? ineq(`${poly([a, b])}${sign()}${poly([c, d])}`) : ineqBoth(); };
const ineqBracket = () => { const x = R.int(-6, 6), a = -R.int(2, 5), b = R.int(-5, 5, 0), c = R.int(1, 4), d = a * (x + b) - c * x; return d ? ineq(`${a}(x${plus(b)})${sign()}${poly([c, d])}`, { extra: ['expand'] }) : ineqBracket(); };
const ineqFrac = () => { const n = R.int(2, 5), x = n * R.int(-4, 4), b = R.int(-9, 9, 0), c = b - x / n; return c ? ineq(`-x/${n}${plus(b)}${sign()}${c}`) : ineqFrac(); };
const LOG = { goal: 'Löse nach $x$ auf. Den Logarithmus lässt du stehen.', extra: ['ln'], why: 'Zuerst die Potenz allein stellen, dann den Logarithmus anwenden.' };
const expE = () => { const a = R.int(2, 6), k = R.int(2, 5), c = R.pick([2, 3, 5, 6, 7, 10]), b = R.int(-9, 9, 0); return a * c + b ? T(`${a}*e^(${k}x)${plus(b)}=${a * c + b}`, LOG) : expE(); };
const expShift = () => { const a = R.int(2, 6), k = R.int(-5, 5, 0), c = R.pick([2, 3, 5, 6, 7, 10]); return T(`${a}*e^(x${plus(k)})=${a * c}`, LOG); };
const expBase = () => { const b = R.pick([2, 3, 5]), c = R.pick([6, 7, 10, 12, 15, 20].filter((v) => v !== b)), a = R.int(2, 6), d = R.int(-9, 9, 0); return T(`${a}*${b}^x${plus(d)}=${a * c + d}`, { ...LOG, why: `$\\ln(${b}^x) = x \\cdot \\ln ${b}$: Der Exponent rutscht nach vorn.` }); };
const expPower = () => { const b = R.pick([2, 3]), n = R.int(2, 5), k = R.int(-4, 4, 0, n), a = R.int(2, 5); return T(`${a}*${b}^(x${plus(k)})=${a * b ** n}`, { ...LOG, goal: 'Löse nach $x$ auf.', extra: ['expand', 'ln'], why: `$\\ln ${b ** n} = ${n} \\cdot \\ln ${b}$, darum geht es hier ganzzahlig auf.` }); };
const FORM = { goal: 'Bringe die Gerade in die Form $y = mx + q$.', x: 'y', flat: true, extra: ['expand'] };
const lineForm = () => { const m = R.int(-4, 4, 0, 1), s = R.int(-6, 6, 0), b = R.int(2, 5); return T(`${poly([-m * b, 0])}+${b}y=${s * b}`, { ...FORM, extra: [], why: `Beim Teilen durch ${b} kommt jeder Summand dran, auch der mit $x$.` }); };
const pointForm = () => { const m = R.int(-5, 5, 0, 1, -1), x0 = R.int(-4, 4, 0), y0 = R.int(-6, 6, 0); return T(`y${plus(-y0)}=${m}(x${plus(-x0)})`, { ...FORM, why: `Die Steigung ${num(m)} liest du jetzt direkt ab.` }); };

/* two equations: which multiples do you add? */
const system = (easy) => () => {
  const x = R.int(-6, 6), y = R.int(-6, 6), c = () => R.int(-5, 5, 0), [a, b, d, e] = [c(), c(), c(), c()], D = a * e - b * d;
  const free = Math.abs(a) === Math.abs(d) || Math.abs(b) === Math.abs(e);
  if (!D || free !== easy || [a, b, d, e].filter((v) => Math.abs(v) === 1).length > 1) return system(easy)();
  const sys = [[a, b, a * x + b * y], [d, e, d * x + e * y]];
  if (shortestSystem(sys).n !== 2) return system(easy)();
  return { goal: 'Eine Variable soll wegfallen. Welche Vielfachen der zwei Gleichungen nimmst du?', sys };
};
const sysEasy = system(true), sysHard = system(false);

/* ---------------- tasks: formulas ---------------- */
const NAMES = [...Object.keys(GREEK), 'v0', 's0', 'x0', 'N0', 'U0', 'U1', 'U2', 'K0', 'Q0', 'I0', 'I1', 'I2', 'T0', 'T1', 'T2', 'l0', 'V0', 'E0', 'L0', 'p0', 'p1', 'p2', 'V1', 'V2', 'F1', 'F2', 'A1', 'A2', 'm1', 'm2', 'r1', 'r2', 'n1', 'n2', 'f1', 'f2', 'R1', 'R2', 'v1', 'v2', 'u1', 'u2', 'c1', 'c2'].filter((n) => n !== 'pi');
/** forms(['s=1/2*a*t^2', 't a', 'legend']) — one formula and one of its letters per call */
const forms = (...list) => {
  const all = list.flatMap(([start, us, note]) => us.split(' ').map((x) => [start, x, note]));
  const make = ([start, x, note]) => {
    const names = NAMES.filter((n) => new RegExp(`(^|[^A-Za-z0-9])${n}([^A-Za-z0-9]|$)`).test(start));
    const extra = [/\+.*\)|-.*\)/.test(start) && 'expand', /\^2|\^4/.test(start) && 'root', /sqrt/.test(start) && 'square', /\^\(|\^n/.test(start) && 'ln'].filter(Boolean);
    if (extra.includes('square') && !extra.includes('root')) extra.push('root'); else if (extra.includes('root') && !extra.includes('square')) extra.push('square');
    const why = extra.includes('ln') ? 'Steht die Grösse im Exponenten, hilft der Logarithmus.' : `Trage von aussen nach innen ab, was bei $${nameTex(x)}$ steht${new RegExp(`(^|[^A-Za-z0-9])${x}\\^[24]`).test(start) ? (new RegExp(`(^|[^A-Za-z0-9])${x}\\^4`).test(start) ? '. Das Gegenstück zu «hoch 4» ist die vierte Wurzel.' : '. Das Gegenstück zum Quadrat ist die Wurzel.') : ': Plus löst du mit minus, mal mit geteilt.'}`;
    return { goal: `Löse nach $${nameTex(x)}$ auf.${note ? ` ${note}` : ''}`, start, x, names, extra, formula: true, why };
  };
  let good = null; // one-step formulas would be too easy
  return () => R.pick(good ||= all.map(make).filter((t) => way(begin(t), t)?.length > 1));
};
const wayTime = forms(['s=s0+v*t', 't v'], ['v=(s-s0)/t', 's t s0'], ['t=(s-s0)/v', 's v']);
const accel = forms(['v=v0+a*t', 't a'], ['s=1/2*a*t^2', 't a'], ['s=v^2/(2*a)', 'v a'], ['v^2=v0^2+2*a*s', 's v0 a'], ['s=v0*t+1/2*a*t^2', 'a v0'], ['s=1/2*(v+v0)*t', 't v'], ['v=v0-a*t', 't a']);
const circle = forms(['a=v^2/r', 'v r'], ['v=2*pi*r/T', 'T r'], ['a=om^2*r', 'om'], ['a=4*pi^2*r/T^2', 'T r']);
const radial = forms(['F=m*v^2/r', 'v r m'], ['F=m*om^2*r', 'om'], ['F=4*pi^2*m*r/T^2', 'T r']);
const density = forms(['rho=m/V', 'V'], ['FG=rho*V*g', 'V rho'], ['rho=m/(a*b*h)', 'h'], ['rho=m/(pi*r^2*h)', 'h r']);
const incline = forms(['F=m*g*sina', 'm sina'], ['F=mu*m*g*cosa', 'mu m'], ['F=m*g*sina-mu*m*g*cosa', 'mu'], ['m*a=m*g*sina-FR', 'sina FR'], ['m*a=m*g*sina-mu*m*g*cosa', 'mu sina']);
const spring = forms(['F=D*(x-x0)', 'x D x0'], ['E=1/2*D*s^2', 's D'], ['D*s=m*g', 's m']);
const friction = forms(['F=mu*m*g', 'mu m'], ['m*a=F-FR', 'F FR a'], ['m*a=F-mu*m*g', 'mu F'], ['F=mu*(m1+m2)*g', 'm1 m2'], ['a=(F-mu*m*g)/m', 'F mu']);
const newton = forms(['m*a=F-FR', 'a FR F'], ['F=m*(v-v0)/t', 'v t m v0']);
const momentum = forms(['F*t=m*(v-v0)', 'v m t v0'], ['m1*v1+m2*v2=(m1+m2)*u', 'u v1 v2']);
const work = forms(['W=F*s*cosa', 's F'], ['W=m*g*h', 'h m'], ['W=1/2*m*v^2-1/2*m*v0^2', 'v v0'], ['W=mu*m*g*s', 's mu'], ['W=1/2*m*(v^2-v0^2)', 'v v0'], ['W=1/2*F*s', 's F', 'So viel Arbeit steckt in der gespannten Feder.']);
const energy = forms(['E=1/2*m*v^2', 'v m'], ['E=1/2*D*s^2', 's D'], ['E=m*g*h', 'h m']);
const conserve = forms(['m*g*h=1/2*m*v^2', 'v h'], ['1/2*D*s^2=1/2*m*v^2', 'v s D'], ['m*g*h=1/2*D*s^2', 's h D'], ['E=m*g*h+1/2*m*v^2', 'v h']);
const powerF = forms(['P=W/t', 't'], ['P=m*g*h/t', 't h m'], ['P=F*s/t', 's t']);
const eff = forms(['eta=Qab/Qzu', 'Qzu'], ['eta=m*g*h/(U*I*t)', 'h t I m'], ['eta=1-T1/T2', 'T1 T2']);
const pressure = forms(['p=F/A', 'A'], ['p=m*g/A', 'A m'], ['p=p0+F/A', 'F A'], ['p=F/(pi*r^2)', 'r F']);
const depth = forms(['p=p0+rho*g*h', 'h rho g'], ['p=rho*g*h', 'h rho'], ['p=F/A+rho*g*h', 'h F A']);
const hydraulic = forms(['F1/A1=F2/A2', 'F2 A2 A1 F1'], ['F2=F1*A2/A1', 'A1 A2'], ['F1/A1=m*g/A2', 'm A2']);
const buoy = forms(['FA=rho*V*g', 'V rho'], ['F=m*g-rho*V*g', 'V rho m'], ['m*g=rho*V*g+F', 'V F m']);
const orbit = forms(['m*v^2/r=G*m*M/r^2', 'v r M'], ['F=G*m*M/r^2', 'r M m'], ['T=2*pi*r/v', 'v r']);
const kepler = forms(['T^2=4*pi^2*r^3/(G*M)', 'M T'], ['G*M*m/r^2=m*om^2*r', 'om M'], ['T1^2/T2^2=r1^3/r2^3', 'T1 T2']);
const expandF = forms(['l=l0+l0*alp*dT', 'alp dT'], ['l=l0*(1+alp*dT)', 'dT alp l0'], ['dl=alp*l0*dT', 'dT l0']);
const expandV = forms(['V=V0*(1+gam*dT)', 'dT gam V0'], ['dV=gam*V0*dT', 'dT V0'], ['V1/T1=V2/T2', 'V2 T2'], ['V=V0+V0*gam*dT', 'dT gam']);
const heat = forms(['Q=c*m*dT', 'dT c m'], ['Q=c*m*(T2-T1)', 'T2 T1 m'], ['P*t=c*m*dT', 't dT'], ['c=Q/(m*dT)', 'm dT'], ['P*t=c*m*(T2-T1)', 'T2 T1']);
const melt = forms(['Q=c*m*dT+m*L', 'dT L c'], ['Q=c*m*(T2-T1)', 'T2 T1 c'], ['P*t=m*L', 't m'], ['Q=m*L+m*c*dT', 'dT']);
const firstLaw = forms(['eta=(Qzu-Qab)/Qzu', 'Qab'], ['W=Qzu-Qab', 'Qab Qzu'], ['W=p*(V2-V1)', 'V2 V1 p'], ['eta=1-T1/T2', 'T1 T2']);
const carnot = forms(['eta=1-T1/T2', 'T1 T2'], ['W=(1-T1/T2)*Q', 'T1 T2 Q']);
const mix = forms(['c1*m1*(T1-T)=Q', 'T T1', 'Der heisse Körper gibt die Wärme $Q$ ab.'], ['c2*m2*(T-T2)=Q', 'T T2', 'Der kalte Körper nimmt die Wärme $Q$ auf.'], ['m1*(T1-T)=m2*(T-T2)', 'T1 T2 m1']);
const coulomb = forms(['F=k*q*Q/r^2', 'r Q', '$q$ und $Q$ sind die Ladungen.'], ['F=q*Q/(4*pi*eps0*r^2)', 'r q', '$q$ und $Q$ sind die Ladungen.']);
const field = forms(['F=q*U/d', 'U d q'], ['W=q*E*s', 's E'], ['m*a=q*U/d', 'd U a']);
const charge = forms(['U=W/(I*t)', 't W I'], ['W=U*I*t', 't I'], ['1/2*m*v^2=q*U', 'v U m']);
const current = forms(['I=n*q/t', 't n'], ['W=U*I*t', 't I'], ['I=(Q-Q0)/t', 'Q t Q0']);
const ohm = forms(['U=R*I', 'I R'], ['U=(R1+R2)*I', 'I R1 R2'], ['U0=U1+R2*I', 'I U1 R2']);
const series = forms(['U=(R1+R2)*I', 'I R1 R2'], ['U0=U1+R2*I', 'I R2 U1'], ['I=U/(R1+R2)', 'R1 R2 U']);
const wire = forms(['R=rho*l/A', 'A l rho'], ['R=rho*l/(pi*r^2)', 'r l'], ['R=4*rho*l/(pi*d^2)', 'd l']);
const elPower = forms(['P=R*I^2', 'I R'], ['P=U^2/R', 'U R'], ['P=(R1+R2)*I^2', 'I R1']);
const magnet = forms(['B=mu0*I/(2*pi*r)', 'r I'], ['B=mu0*n*I/l', 'n l I'], ['F=I*l*B*sina', 'l B I']);
const wires = forms(['F=mu0*l*I1*I2/(2*pi*r)', 'r I2 l'], ['F=I*l*B*sina', 'l B I'], ['F/l=mu0*I1*I2/(2*pi*r)', 'r I2']);
const wave = forms(['v=lam/T', 'T'], ['f=v/lam', 'lam'], ['om=2*pi/T', 'T'], ['om=2*pi*v/lam', 'lam v']);
const snell = forms(['n1*sina=n2*sinb', 'n2 sinb n1 sina'], ['sina/sinb=n2/n1', 'n1 sinb'], ['n2=c/v2', 'v2'], ['sina/sinb=v1/v2', 'v2 sinb']);
const interfer = forms(['x=k*lam*l/d', 'd lam l'], ['x=(k+1/2)*lam*l/d', 'k d lam']);
const decay = forms(['N=N0*e^(-lam*t)', 't lam'], ['N=N0*(1/2)^(t/T)', 't T', '$T$ ist die Halbwertszeit.']);
const growth = forms(['N=N0*e^(lam*t)', 't lam'], ['N=N0*b^(t/T)', 't T', '$b$ ist der Wachstumsfaktor pro Zeit $T$.']);
const gas = forms(['p*V=n*R*T', 'T n V'], ['p1*V1=p2*V2', 'V2 p2'], ['p1*V1/T1=p2*V2/T2', 'T2 p2 V2'], ['p*V/T=n*R', 'T V']);
const linearPhys = forms(['F=E*A*dl/l0', 'dl A l0'], ['R=rho*l/A', 'A l'], ['p1*V1=p2*V2', 'V2 p2']);
const pendulum = forms(['T=2*pi*sqrt(l/g)', 'l g'], ['T=2*pi*sqrt(Jr/(m*g*d))', 'Jr d']);
const oscillator = forms(['T=2*pi*sqrt(m/D)', 'm D'], ['om=sqrt(D/m)', 'D m'], ['1/2*D*s^2+1/2*m*v^2=E', 'v s']);
const doppler = forms(['f=f1*(1+vB/c)', 'vB c', '$f_1$ ist die Frequenz der Quelle.'], ['f=f1/(1-v/c)', 'v f1', '$f_1$ ist die Frequenz der Quelle.'], ['f=f1*(c+vB)/c', 'vB', '$f_1$ ist die Frequenz der Quelle.']);
const standing = forms(['L=n*lam/2', 'lam n'], ['f=n*v/(2*L)', 'L v n']);
const inelastic = forms(['m1*v1+m2*v2=(m1+m2)*u', 'u v1 v2'], ['m1*v1=(m1+m2)*u', 'v1 u m2'], ['m1*v1-m2*v2=(m1+m2)*u', 'u v1 v2']);
const throwUp = forms(['h=v0^2*sina^2/(2*g)', 'v0 sina g'], ['h=1/2*g*t^2', 't'], ['v=v0*sina-g*t', 't v0']);
const lift = forms(['W=1/2*D*s^2', 's D'], ['W=m*g*(s-s0)', 's s0 m'], ['W=1/2*D*(x^2-x0^2)', 'x x0 D']);
const coulombW = forms(['W=Q*E*s', 's E'], ['1/2*m*v^2=Q*U', 'v U'], ['E=U/d', 'd'], ['W=Q*(U1-U2)', 'U1 U2'], ['F=q*Q/(4*pi*eps0*r^2)', 'r q']);
const lever = forms(['F1*r1=F2*r2', 'r2 F2 r1'], ['M=r*F*sina', 'r F sina'], ['F1*r1+F2*r2=F*d', 'r1 r2 F1 F2'], ['F1*r1=F2*(l-r1)', 'l']);
const inertia = forms(['J=1/2*m*r^2', 'r m'], ['J=2/5*m*r^2', 'r m'], ['J=I+m*d^2', 'd m I', '$I$ ist das Trägheitsmoment um den Schwerpunkt.'], ['J=1/12*m*l^2', 'l m']);
const rotation = forms(['E=1/2*J*om^2', 'om J'], ['E=L^2/(2*J)', 'L J'], ['L=m*r^2*om', 'r om']);
const particles = forms(['p*V=N*kB*T', 'T N'], ['1/2*m*v^2=3/2*kB*T', 'v T m'], ['p=1/3*rho*v^2', 'v rho']);
const charging = forms(['U=U0*(1-e^(-t/tau))', 't tau U0'], ['U=U0-R*I', 'I R']);
const discharging = forms(['U=U0*e^(-t/tau)', 't tau'], ['Q=Q0*e^(-t/tau)', 't tau'], ['I=U0/R*e^(-t/tau)', 't R']);
const ampere = forms(['H=I/(2*pi*r)', 'r I'], ['H=N*I/L', 'L N I'], ['B=mu0*N*I/L', 'N L']);
const inField = forms(['1/2*m*v^2=Q*U', 'v U m'], ['m*a=Q*U/d', 'd U'], ['v=sqrt(2*Q*U/m)', 'U m']);
const lorentz = forms(['Q*v*B=m*v^2/r', 'r v B'], ['r=m*v/(Q*B)', 'B v'], ['F=Q*v*B*sina', 'v B']);
const conductor = forms(['F=I*l*B*sina', 'l B I'], ['F=mu0*l*I1*I2/(2*pi*r)', 'r I2'], ['F=m*g+I*l*B', 'I l B']);
const flux = forms(['U=B*A*cosa', 'A B', '$U$ steht hier für den Fluss.'], ['U=B*l*v', 'v l'], ['I=B*l*v/R', 'v R B'], ['U=n*B*A/t', 't B', '$U$ ist die Induktionsspannung, $n$ die Windungszahl.']);
const relativity = forms(['L=L0*sqrt(1-v^2/c^2)', 'v L0'], ['T=T0/sqrt(1-v^2/c^2)', 'v T0']);
const rest = forms(['E=(gam-1)*m*c^2', 'gam m', '$E$ ist die kinetische Energie.'], ['E=gam*m*c^2', 'gam m c'], ['E^2=E0^2+p^2*c^2', 'p E0']);
const radiation = forms(['lam=b/T', 'T'], ['P=sig*A*T^4', 'T A'], ['P/A=sig*T^4', 'A T'], ['P=sig*A*(T^4-T0^4)', 'T T0', '$T_0$ ist die Temperatur der Umgebung.'], ['P=eta*sig*A*T^4', 'T', '$\\eta$ ist hier der Emissionsgrad.']);
const photon = forms(['E=h*c/lam', 'lam h'], ['p=h*f/c', 'f c'], ['E=m*c^2', 'c'], ['h*c/lam=q*U', 'lam U']);
const matter = forms(['lam=h/(m*v)', 'v m'], ['lam=h/sqrt(2*m*qe*U)', 'U m'], ['U=h^2/(2*m*qe*lam^2)', 'lam m']);
const blur = forms(['dx*m*v=h/(4*pi)', 'v dx', '$v$ ist hier die Unschärfe der Geschwindigkeit.'], ['dp=h/(4*pi*dx)', 'dx h'], ['m*v=h/(4*pi*dx)', 'dx', '$v$ ist hier die Unschärfe der Geschwindigkeit.'], ['sina=lam/dx', 'dx'], ['v=h/(4*pi*m*dx)', 'dx m', '$v$ ist hier die Unschärfe der Geschwindigkeit.']);
const bohr = forms(['m*v*r=n*h/(2*pi)', 'v r n'], ['h*f=E/n^2', 'n f'], ['h*c/lam=E', 'lam'], ['m*v^2/r=k*qe^2/r^2', 'v r']);
const defect = forms(['E=m*c^2', 'c m', '$m$ ist der Massendefekt.'], ['E=(m1-m2)*c^2', 'm1 m2 c', '$m_1$ ist die Masse vorher, $m_2$ nachher.']);
const cooling = forms(['T=C*e^(-a*t)+U', 't a C', '$U$ ist die Umgebungstemperatur.'], ['Q=C*e^(-a*t)', 't a']);
const interest = forms(['K=K0*(1+n*i)', 'n i K0'], ['K=K0*q^n', 'n K0'], ['K=K0*(1+i)^2', 'i K0'], ['Z=K0*i*t/360', 't i']);
const steady = forms(['K=K0*e^(i*n)', 'n i K0'], ['K=K0*(1+i)^2', 'i'], ['K=K0*(1+i/2)^2', 'i', 'Der Zins kommt hier in zwei halben Jahren dazu.']);
const pythagoras = forms(['a^2+b^2=c^2', 'a b'], ['d^2=a^2+b^2', 'a b', '$d$ ist die Diagonale im Rechteck.'], ['s^2=h^2+1/4*c^2', 'h c', '$h$ ist die Höhe auf $c$ im gleichschenkligen Dreieck.']);
const trig = forms(['sina=a/c', 'c'], ['a/sina=b/sinb', 'b sinb a'], ['A=1/2*a*b*sina', 'a sina']);
const sines = forms(['a/sina=b/sinb', 'sinb sina a b'], ['A=1/2*b*c*sina', 'b sina']);
const cosines = forms(['c^2=a^2+b^2-2*a*b*cosg', 'cosg'], ['a*b*cosg=1/2*(a^2+b^2-c^2)', 'cosg'], ['A=1/2*a*b*sina', 'a sina'], ['c^2=a^2+b^2-2*a*b*cosg', 'c'], ['a^2=c^2-b^2', 'c b', 'Hier ist der Winkel 90°.']);

/* ---------------- playing ---------------- */
const press = (on, o, content) => h('button', { class: 'btn', type: 'button', 'aria-pressed': String(on), style: { minHeight: '46px', whiteSpace: 'nowrap', ...o.style }, onclick: o.onclick }, content);
const OPS = [['+', '+', 'plus'], ['-', '−', 'minus'], ['*', '·', 'times'], [':', ':', 'divided by']];

function play(stage, t0, ctx) {
  let t = t0.sys ? null : t0, tries = 0, slowed = false;
  const st = t && begin(t), top = []; // lines of the two-equation part
  if (t) t = ready(t);
  let hist = t ? [{ st }] : [], pick = {}, finished = false;
  const sysBest = t0.sys && shortestSystem(t0.sys), least = () => (t0.sys ? sysBest.n : best.length);
  const best = t && way(st, t);
  const eq = (r) => `${poly([r[0], 0])}${r[1] ? (r[1] > 0 && r[0] ? '+' : '') + poly([r[1], 0], 'y') : ''}`.replace(/^0(?=.)/, '') + `=${r[2]}`;
  const lines = () => [...(t && top.length ? top.slice(0, -1) : top).map((l) => ({ ...l })), ...hist.map((x, i) => ({ tex: big(lineOf(x.st)), op: hist[i + 1]?.op, note: i || !top.length ? null : top.at(-1).note }))];
  const used = () => top.filter((l) => l.step).length + Math.max(0, hist.length - 1);
  if (t0.sys) t0.sys.forEach((r, i) => top.push({ tex: `\\text{${i ? 'II' : 'I'}:}\\quad{${eq(r)}}` }));

  const draw = (scroll) => {
    const goal = h('p', { class: 'ex-goal' }, rich(t0.goal)), card = h('div', { class: 'card' }, linesEl(lines()));
    if (t && solved(hist.at(-1).st, t)) return end(goal, card);
    stage.replaceChildren(goal, card, ...(t ? controls() : sysControls()), h('div', { class: 'btn-row' }, h('button', { class: 'btn', disabled: !used(), onclick: undo }, 'Undo'), h('button', { class: 'btn', disabled: !used(), onclick: restart }, 'Start again')),
      h('button', { class: 'btn ghost', onclick: help }, 'Show me a good step'));
    if (scroll) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  function controls() {
    const cur = hist.at(-1).st, keys = keysOf(cur, t), sel = pick.sp ? { sp: pick.sp } : pick.op && pick.key ? { op: pick.op, key: pick.key } : null;
    const set = (o) => () => { pick = o; ctx.say(); draw(); };
    return [h('div', { class: 'small muted' }, 'Do this on both sides:'),
      h('div', { class: 'pick-row' }, OPS.map(([op, s, name]) => { const b = press(pick.op === op, { onclick: set({ op, key: pick.key }) }, s); b.setAttribute('aria-label', name); return b; })),
      h('div', { class: 'pick-row' }, keys.map((key) => press(pick.key?.id === key.id, { style: { flex: '1 1 auto', minWidth: '48px' }, onclick: set({ op: pick.op, key }) }, tex(keyTex(key))))),
      t.extra?.length ? h('div', { class: 'pick-row' }, t.extra.map((sp) => press(pick.sp === sp, { style: { flex: '1 1 auto', fontWeight: '500', paddingInline: '.7rem' }, onclick: set({ sp }) }, rich(SPECIAL[sp].name)))) : null,
      h('button', { class: 'btn primary block', onclick: () => go(sel) }, 'Apply ', sel ? (sel.sp ? rich(SPECIAL[sel.sp].name) : tex(opTex(sel))) : '')].filter(Boolean);
  }
  function go(mv) {
    if (!mv) return ctx.say(null, pick.op ? 'Now pick what to use it with.' : pick.key ? 'Now pick +, −, · or : for it.' : 'Pick a step first.');
    const cur = hist.at(-1).st, next = apply(cur, mv, t);
    if (next.hint) return ctx.say(null, next.hint);
    if (cur.rel !== '=' && (mv.op === '*' || mv.op === ':')) return askSign(mv, cur, next);
    ctx.say(); push(mv, next);
  }
  function push(mv, next) { hist.push({ st: next, op: opTex(mv, next) }); pick = {}; count(); draw(true); }
  function count() {
    tries++;
    if (slowed || tries <= 3 * least() + 6) return;
    slowed = true; ctx.slip(`Du bist schon ${tries} Schritte unterwegs, es geht in ${least()}. Überlege bei jedem Schritt: Was steht noch bei der Unbekannten, und wie wird man es los?`);
  }
  function askSign(mv, cur, next) {
    const m = mv.key.t, neg = m.c[0] < 0, op = opTex(mv);
    const opt = (rel) => h('button', { class: 'option', onclick: () => {
      if (rel === next.rel) ctx.say(); else ctx.slip(`${neg ? `$${keyTex(mv.key)}$ ist negativ: Das Zeichen dreht um.` : `$${keyTex(mv.key)}$ ist positiv: Das Zeichen bleibt.`} Zum Vergleich: $2 < 3$, aber $-2 > -3$.`);
      push(mv, next);
    } }, tex(big(lineOf({ ...next, rel }))));
    const shown = [cur.rel, FLIP[cur.rel]];
    stage.replaceChildren(h('p', { class: 'ex-goal' }, rich(t0.goal)), h('div', { class: 'card' }, linesEl(lines().map((l, i, a) => (i === a.length - 1 ? { ...l, op } : l)))),
      h('div', { class: 'ex-do' }, h('b', null, rich(`Du rechnest auf beiden Seiten $${op}$.`)), h('div', null, 'Wohin zeigt das Zeichen jetzt?')), h('div', { class: 'options' }, shown.map(opt)), h('button', { class: 'btn', onclick: () => { ctx.say(); draw(); } }, 'Back'));
    ctx.say();
  }
  function undo() { ctx.say(); pick = {}; if (hist.length > 1) hist.pop(); else if (t0.sys) { top.pop(); t = null; hist = []; } draw(); }
  function restart() { ctx.say(); pick = {}; if (t0.sys) { top.length = 2; t = null; hist = []; } else hist.length = 1; draw(); }
  function help() {
    ctx.slip();
    if (!t) { const { k, g, m } = sysBest; ctx.say(null, 'So haben beide Gleichungen bei einer Variablen gleich viele, und sie fällt weg.'); return combine(k, g, m); }
    const cur = hist.at(-1).st, w = way(cur, t);
    if (!w) { ctx.say(null, 'Von hier aus wird es unnötig lang. Ich gehe eine Zeile zurück.'); if (hist.length > 1) hist.pop(); pick = {}; return draw(); }
    const next = apply(cur, w[0], t);
    ctx.say(null, `${reason(w[0], t)}${next.rel !== cur.rel ? ' Die Zahl ist negativ, also dreht das Zeichen.' : ''}`); push(w[0], next);
  }

  /* two equations */
  function sysControls() {
    const [k1, k2] = factorsFor(t0.sys);
    const row = (name, list, id) => h('div', { class: 'row', style: { gap: '.6rem', alignItems: 'center', flexWrap: 'nowrap' } }, h('b', { style: { width: '2.3rem', flex: 'none' } }, name), h('div', { class: 'pick-row', style: { flex: '1' } }, list.map((n) => press(pick[id] === n, { onclick: () => { pick = { ...pick, [id]: n }; ctx.say(); draw(); } }, n === '-' ? '−' : String(n)))));
    const ready = pick.k && pick.g && pick.m;
    return [h('div', { class: 'small muted' }, 'Multiply each equation, then add or subtract:'), row('I ·', k1, 'k'), row('', ['+', '-'], 'g'), row('II ·', k2, 'm'),
      h('button', { class: 'btn primary block', onclick: () => { if (!ready) return ctx.say(null, 'Pick a number for I, a number for II, and + or −.'); ctx.say(); combine(pick.k, pick.g, pick.m); } }, 'Apply ', ready ? tex(comboTex(pick.k, pick.g, pick.m)) : '')];
  }
  function combine(k, g, m) {
    const r = comboOf(t0.sys, k, g, m); pick = {};
    const l = { tex: eq(r), note: `$${comboTex(k, g, m)}$`, step: true };
    if (r[0] && r[1]) { top.push(l); ctx.say(null, 'Erlaubt, aber beide Variablen sind noch da. Achte darauf, dass vor $x$ oder vor $y$ am Schluss 0 steht.'); count(); return draw(true); }
    top.push(l); t = sysEq(r); const s = begin(t); hist = [{ st: s }];
    count(); draw(true);
  }
  function end(goal, card) {
    if (finished) return;
    finished = true;
    const n = used(), min = least(), last = hist.at(-1).st, sols = solutions(last, t);
    let more = t0.why || '';
    if (t0.sys) {
      const [a, b, c] = t0.sys[0], x = (t0.sys[0][2] * t0.sys[1][1] - b * t0.sys[1][2]) / (a * t0.sys[1][1] - b * t0.sys[1][0]), y = (c - a * x) / b;
      more = `$${t.x} = ${t.x === 'x' ? x : y}$ in I eingesetzt gibt $${t.x === 'x' ? `y = ${y}` : `x = ${x}`}$. Die Lösung ist das Paar $(${x};\\, ${y})$.`;
    } else if (!t.formula && t.x === 'x' && last.rel === '=') {
      const good = sols.filter((s) => holds(t, value(s, {}))), bad = sols.filter((s) => !good.includes(s)), list = (l) => l.map((s) => `$x = ${sumTex(s)}$`).join(' und ');
      more = `${sols.length > 1 && !last.sols ? `Also ${list(good)}. ` : ''}${bad.length ? `${list(bad)} besteht die Probe nicht: Das ist eine Scheinlösung vom Quadrieren. ` : ''}${more}`;
    } else if (last.rel !== '=' && isLetter(last.R, t.x)) more = `Von $x$ aus gelesen: $x ${REL[FLIP[last.rel]]} ${sumTex(last.L)}$. ${more}`;
    const parts = [goal, card];
    if (n > min && t0.start) { // the short way, to compare
      let s = begin(t); const short = [{ tex: big(lineOf(s)) }];
      for (const mv of best) { s = apply(s, mv, t); short.at(-1).op = opTex(mv, s); short.push({ tex: big(lineOf(s)) }); }
      parts.push(h('div', { class: 'small muted' }, 'The short way:'), h('div', { class: 'card' }, linesEl(short)));
    }
    stage.replaceChildren(...parts);
    ctx.done(true, `Solved in ${n} step${n === 1 ? '' : 's'}. ${n <= min ? 'It can’t be done in fewer.' : `It works in ${min}.`} ${more}`.trim());
  }
  draw();
}
/** adds to a task: operands with x that are allowed, because the task excludes their zero, and the solution of a formula */
const ready = (t) => {
  const r = { ...t, allow: t.allow?.map((s) => sumKey(read(parse(s)))) }, w = t.formula && way(begin(t), r);
  if (w) r.sol = solutions(w.reduce((st, mv) => apply(st, mv, r), begin(t)), r)[0];
  return r;
};
/** is this operand 0 for the solution? (v - v0 after everything was moved to one side) */
function isZero(m, t) {
  if (!t.sol || !atoms(m).some(([a]) => a.k === 's')) return false;
  for (let k = 0; k < 30; k++) {
    const env = Object.fromEntries([...lettersIn([m]), ...lettersIn(t.sol)].map((v, i) => [v, 0.2 + ((k * 7 + i * 11) % 37) / (/^(sin|cos)/.test(v) ? 50 : 9)]));
    env.pi = Math.PI; env[t.x] = value(t.sol, env); const v = value([m], env); if (Number.isFinite(v)) return Math.abs(v) < 1e-9;
  }
  return false;
}
const holds = (t, x) => { const [a, b] = split(t), p = evaluate(a, { [t.x]: x }), r = evaluate(b, { [t.x]: x }); return Math.abs(p - r) < 1e-7 * Math.max(1, Math.abs(p)); };
const comboTex = (k, g, m) => `${k > 1 ? `${k} \\cdot ` : ''}\\text{I} ${g} ${m > 1 ? `${m} \\cdot ` : ''}\\text{II}`;
const comboOf = (s, k, g, m) => s[0].map((v, i) => v * k + (g === '+' ? 1 : -1) * m * s[1][i]);
const sysEq = (r) => { const x = r[0] ? 'x' : 'y'; return { start: `${poly([r[0] || r[1], 0], x)}=${r[2]}`, x, extra: [] }; };
const factorsFor = (s) => [1, 0].map((o) => { const set = new Set([1]); for (const i of [0, 1]) { const a = Math.abs(s[o][i]), g = gcd(a, s[1 - o][i]); set.add(a); set.add(a / g); } return [...set].sort((a, b) => a - b); });
function shortestSystem(s) {
  const [k1, k2] = factorsFor(s); let best = null;
  for (const k of k1) for (const m of k2) for (const g of ['+', '-']) { const r = comboOf(s, k, g, m); if (!r[0] === !r[1]) continue; const t = sysEq(r), n = 1 + way(begin(t), t).length; if (!best || n < best.n) best = { k, g, m, n }; }
  return best;
}

/** for the checker and its auto-player: the shortest list of clicks */
export const _test = { begin, way, apply, keysOf, movesOf, keyTex, opTex, solved, solutions, value, lineOf, shortestSystem, ready, stateKey };

export default exercise({
  id: 'choose', name: 'You choose the step', icon: 'target', blurb: 'Pick what to do on both sides, Lumen calculates',
  bank: {
    'mathematik-01-1': [xBoth, xRight, bracketEq, twoBrackets, fraction, twoFractions], 'mathematik-01-2': [sysEasy, sysHard],
    'mathematik-02-1': [complete, complete2, shifted], 'mathematik-02-2': [pureSquare, factorOut, complete2], 'mathematik-04-1': [factorOut],
    'mathematik-05-1': [biquad, fourth], 'mathematik-05-2': [rootEq, rootSquare], 'mathematik-05-3': [denominator, denominatorX],
    'mathematik-07-1': [ineqNeg, ineqBoth, ineqBracket, ineqFrac], 'mathematik-17-2': [expE, expShift, expBase, expPower],
    'mathematik-44-1': [pointForm], 'mathematik-73-1': [pointForm], 'mathematik-73-2': [lineForm], 'mathematik-74-1': [lineForm, pointForm],
    'mathematik-55-1': [pythagoras], 'mathematik-55-2': [trig], 'mathematik-63-1': [sines], 'mathematik-63-2': [cosines],
    'physik-04-3': [expE, expBase, growth], 'physik-07-1': [wayTime], 'physik-07-2': [accel], 'physik-08-1': [circle], 'physik-09-2': [density], 'physik-11-1': [spring], 'physik-11-2': [friction], 'physik-12-2': [incline],
    'physik-13-1': [newton], 'physik-13-2': [radial], 'physik-14-1': [momentum], 'physik-15-1': [work], 'physik-16-1': [energy], 'physik-17-1': [conserve], 'physik-18-1': [powerF], 'physik-18-2': [eff],
    'physik-19-1': [pressure], 'physik-19-2': [depth], 'physik-20-1': [hydraulic], 'physik-21-1': [buoy], 'physik-22-1': [orbit], 'physik-23-2': [kepler], 'physik-25-1': [heat], 'physik-26-1': [expandF], 'physik-26-2': [expandV],
    'physik-27-1': [heat], 'physik-27-2': [melt], 'physik-28-1': [firstLaw], 'physik-28-2': [carnot], 'physik-28-3': [firstLaw], 'physik-31-1': [heat], 'physik-31-2': [melt], 'physik-32-1': [mix], 'physik-33-1': [coulomb], 'physik-35-1': [field],
    'physik-36-1': [charge], 'physik-37-1': [current], 'physik-38-1': [ohm], 'physik-38-2': [series], 'physik-39-1': [wire], 'physik-40-1': [elPower], 'physik-40-2': [elPower], 'physik-41-1': [magnet], 'physik-42-1': [magnet], 'physik-42-2': [wires],
    'physik-43-1': [wave], 'physik-45-2': [snell], 'physik-46-2': [interfer], 'physik-49-1': [decay], 'physik-50-2': [growth], 'physik-51-1': [linearPhys], 'physik-51-2': [gas],
    'sf-physik-am-01-1': [oscillator], 'sf-physik-am-01-2': [pendulum], 'sf-physik-am-03-1': [doppler], 'sf-physik-am-04-1': [wave], 'sf-physik-am-04-2': [wave], 'sf-physik-am-05-2': [standing], 'sf-physik-am-05-3': [interfer], 'sf-physik-am-06-1': [snell],
    'sf-physik-am-07-2': [inelastic], 'sf-physik-am-08-1': [throwUp], 'sf-physik-am-08-2': [circle, radial], 'sf-physik-am-08-4': [accel], 'sf-physik-am-09-1': [lift], 'sf-physik-am-09-2': [coulombW], 'sf-physik-am-10-1': [lever],
    'sf-physik-am-11-1': [inertia], 'sf-physik-am-11-2': [rotation], 'sf-physik-am-13-1': [particles], 'sf-physik-am-14-1': [firstLaw], 'sf-physik-am-14-2': [carnot], 'sf-physik-am-15-1': [carnot], 'sf-physik-am-17-1': [charging], 'sf-physik-am-17-2': [discharging],
    'sf-physik-am-18-1': [ampere], 'sf-physik-am-19-1': [inField], 'sf-physik-am-19-2': [lorentz], 'sf-physik-am-19-3': [conductor], 'sf-physik-am-20-1': [flux], 'sf-physik-am-21-1': [relativity], 'sf-physik-am-21-2': [relativity], 'sf-physik-am-22-1': [rest],
    'sf-physik-am-23-1': [radiation], 'sf-physik-am-24-1': [photon], 'sf-physik-am-25-1': [matter], 'sf-physik-am-25-2': [blur], 'sf-physik-am-26-1': [bohr], 'sf-physik-am-27-1': [defect], 'sf-physik-am-32-1': [cooling],
    'sf-physik-am-40-1': [interest], 'sf-physik-am-40-2': [steady], 'sf-physik-am-40-3': [expE, expBase], 'sf-physik-am-48-1': [sysEasy, sysHard],
  },
  play,

  verify(t) {
    const bad = [];
    for (const w of t.start?.match(/[A-Za-z]\w+/g) || []) if (t.formula && !t.names.includes(w) && !/^(pi|sqrt)$/.test(w)) bad.push(`unknown name ${w}`);
    if (t.sys) { // Cramer's rule, and the suggested step must remove exactly one variable
      const [[a, b, c], [d, e, f]] = t.sys, D = a * e - b * d, s = shortestSystem(t.sys);
      if (!D || !Number.isInteger((c * e - b * f) / D) || !Number.isInteger((a * f - c * d) / D)) bad.push('no whole-number solution');
      if (!s || s.n > 2) bad.push('no short way');
      return bad;
    }
    const [A, B, rel] = split(t), T1 = ready(t), s0 = begin(t), path = way(s0, T1);
    if (!path?.length) return [`no way to the solution, or solved at the start: ${t.start} for ${t.x}`];
    const states = [s0]; for (const mv of path) states.push(apply(states.at(-1), mv, T1));
    // a few random legal steps must not change the solutions either
    let s = s0; for (let i = 0; i < 5; i++) { const mv = R.pick(movesOf(s, T1)), n = mv && apply(s, mv, T1); if (n && !n.hint && !solved(n, T1)) states.push(s = n); }
    for (const x of states) if (/undefined|NaN|null|--|\+-|\+\+|\{\}/.test(lineOf(x))) bad.push(`odd line ${lineOf(x)} from ${t.start}`);
    const end = states[path.length], sols = solutions(end, T1), near = (p, r) => Math.abs(p - r) < 2e-6 * Math.max(1, Math.abs(p), Math.abs(r));
    const cmp = (p, r, o) => { const eq = Math.abs(p - r) < 1e-11 * Math.max(1, Math.abs(p)); return eq ? !!o[1] : o[0] === '<' ? p < r : p > r; };
    const ok = (x, env) => x.sols || (!x.L.length && Math.abs(value(x.R, env)) < 1e-3) || (!x.R.length && Math.abs(value(x.L, env)) < 1e-3) || [1, -1].some((g) => near(value(x.L, { ...env, '±': g }), value(x.R, { ...env, '±': g })));
    if (rel !== '=') { for (let x = -20.5; x < 21; x += 0.5) for (const z of states) { const e = { x }; if (cmp(evaluate(A, e), evaluate(B, e), rel) !== cmp(value(z.L, e), value(z.R, e), z.rel)) return [`${lineOf(z)} is not equivalent to ${t.start}`]; } return bad; }
    const vars = [...freeVars(B, freeVars(A))].filter((v) => v !== t.x);
    let tested = 0; const miss = {};
    for (let k = 0; k < 60 && tested < 3; k++) {
      const env = Object.fromEntries(vars.map((v) => [v, /^(sin|cos)/.test(v) ? 0.1 + 0.8 * Math.random() : 0.3 + 4 * Math.random()]));
      for (const x of sols) {
        const e = { ...env, [t.x]: value(x, env) }; if (!Number.isFinite(e[t.x]) || (t.formula && e[t.x] <= 0)) continue;
        const p = evaluate(A, e), r = evaluate(B, e); if (!Number.isFinite(p) || !Number.isFinite(r)) continue;
        tested++;
        if (!near(p, r)) bad.push(`${t.x} = ${sumTex(x)} does not solve ${t.start}`);
        states.forEach((z, i) => { if (!z.sols && Number.isFinite(value(z.L, e)) && Number.isFinite(value(z.R, e)) && !ok(z, e) && (i <= path.length || (miss[i] = (miss[i] || 0) + 1) > 1)) bad.push(`${lineOf(z)} does not follow from ${t.start}`); });
      }
    }
    if (!tested) bad.push(`never testable: ${t.start} for ${t.x}`);
    if (!vars.length) { // no root of the start line may be missing
      const f = (x) => evaluate(A, { x }) - evaluate(B, { x }), at = sols.map((x) => value(x, {}));
      for (let x = -80.013; x < 80; x += 0.05) { const p = f(x), r = f(x + 0.05); if (p * r < 0 && Math.abs(p) + Math.abs(r) < 1e4 && Math.abs(f(x + 0.025)) <= Math.max(Math.abs(p), Math.abs(r)) && !at.some((v) => v > x - 0.01 && v < x + 0.06)) bad.push(`${t.start}: a solution near ${x.toFixed(2)} is missing`); }
    }
    return [...new Set(bad)];
  },
});
