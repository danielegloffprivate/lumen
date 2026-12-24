// Is a right expression also in the form the question asks for? "Zerlege vollständig" wants a product that can't be split
// further, "Vereinfache" no leftover division or like terms, "ausmultipliziert" no brackets.
// The solution decides what is asked: a form it doesn't have itself is never demanded.
import { evaluate, freeVars } from './expr.js';

const FACTORS = /zerleg|faktorisier|linearfaktorform|linearfaktoren|klammere|factori[sz]e/i;
const EXPANDED = /ausmultiplizier|\bmultipliziere\b.*\baus\b|ohne Klammer|\bexpand/i;
const SIMPLE = /vereinfach|simplif|fasse\b.*\bzusammen|\bkürzen?\b|gekürzt|\) *: *\(/i;
const near = (x) => Math.abs(x - Math.round(x)) < 1e-9 * Math.max(1, Math.abs(x));
const constant = (ast, scope) => [...freeVars(ast)].every((v) => v in scope);
const power = (ast, scope) => { const n = constant(ast.b, scope) ? evaluate(ast.b, scope) : NaN; return near(n) && n >= 1 && n <= 12 ? Math.round(n) : 0; };

/** A polynomial as Map 'exponents → coefficient', or null when it is none. Names in scope are numbers. */
function poly(ast, vars, scope) {
  if (constant(ast, scope)) { const v = evaluate(ast, scope); return Number.isFinite(v) ? new Map(v ? [[vars.map(() => 0).join(), v]] : []) : null; }
  if (ast.t === 'var') return vars.includes(ast.n) ? new Map([[vars.map((v) => +(v === ast.n)).join(), 1]]) : null;
  const a = ast.a && poly(ast.a, vars, scope);
  if (ast.t === 'neg') return a && scale(a, -1);
  if (ast.t !== 'bin' || !a) return null;
  if (ast.op === '^') { const n = power(ast, scope); let p = n ? a : null; for (let i = 1; i < n; i++) p = times(p, a); return p; }
  if (ast.op === '/') return constant(ast.b, scope) ? scale(a, 1 / evaluate(ast.b, scope)) : null;
  const b = poly(ast.b, vars, scope);
  return !b ? null : ast.op === '*' ? times(a, b) : plus(a, ast.op === '-' ? scale(b, -1) : b);
}
const scale = (p, k) => new Map([...p].map(([e, c]) => [e, c * k]));
function plus(a, b) {
  const sum = new Map(a);
  for (const [e, c] of b) { const v = (sum.get(e) || 0) + c; if (Math.abs(v) < 1e-9 * Math.max(1, Math.abs(c))) sum.delete(e); else sum.set(e, v); }
  return sum;
}
function times(a, b) {
  let sum = new Map();
  for (const [e, c] of a) sum = plus(sum, new Map([...b].map(([f, d]) => { const g = f.split(','); return [e.split(',').map((x, i) => +x + +g[i]).join(), c * d]; })));
  return sum;
}

/** The factors with a letter in them, powers written out, or null: not a product of polynomials. */
function factors(ast, vars, scope) {
  if (constant(ast, scope)) return [];
  if (ast.t === 'neg') return factors(ast.a, vars, scope);
  if (ast.t === 'bin' && ast.op === '/') return constant(ast.b, scope) ? factors(ast.a, vars, scope) : null;
  if (ast.t === 'bin' && ast.op === '*') { const a = factors(ast.a, vars, scope), b = factors(ast.b, vars, scope); return a && b && [...a, ...b]; }
  if (ast.t === 'bin' && ast.op === '^') { const n = power(ast, scope), a = n ? factors(ast.a, vars, scope) : null; return a && Array.from({ length: n }, () => a).flat(); }
  const p = poly(ast, vars, scope);
  return p && [p];
}
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/** Whole numbers everywhere, and one factor still hides a number: 3x + 6 = 3(x + 2) */
const hidesNumber = (list) => list.every((p) => [...p.values()].every(near)) && list.some((p) => [...p.values()].reduce((g, c) => gcd(g, Math.abs(Math.round(c))), 0) > 1);

const isSum = (ast) => ast.t === 'bin' && (ast.op === '+' || ast.op === '-');
const summands = (ast) => (isSum(ast) ? [...summands(ast.a), ...summands(ast.b)] : ast.t === 'neg' && isSum(ast.a) ? summands(ast.a) : [ast]);
const some = (ast, test) => test(ast) || [ast.a, ast.b, ...(ast.args || [])].some((x) => x && typeof x === 'object' && some(x, test));
const plain = (ast) => !some(ast, (n) => n.t === 'fn' || n.t === 'const' || (n.t === 'bin' && n.op === '^' && !near(evaluate(n.b))));
/** 5x + 2x or 3 + 4, still side by side */
function likeTerms(ast, vars, scope) {
  const seen = new Set();
  return summands(ast).filter(plain).map((t) => poly(t, vars, scope)).filter((p) => p?.size === 1).some((p) => { const [e] = p.keys(); return seen.has(e) || !seen.add(e); });
}
const brackets = (ast, scope) => some(ast, (n) => n.t === 'bin' && '*/^'.includes(n.op) && !constant(n, scope) && [n.a, n.b].some((x) => some(x, (y) => isSum(y) && !constant(y, scope))));
const trigs = (ast, scope) => { let n = 0; some(ast, (x) => { if (x.t === 'fn' && /^(sin|cos|tan)$/.test(x.n) && !constant(x, scope)) n++; return false; }); return n; };

/** What the question (words) and its solution ask for, as plain data; null: every right expression counts. */
export function formOf(words, ast, vars, scope = {}) {
  if (/Stammfunktion|unbestimmte|Partialbr|antiderivative/i.test(words)) return null;
  const expanded = EXPANDED.test(words);
  if (FACTORS.test(words) && !expanded) {
    // (3x − 9)(x − 4) is a product of linear factors: the common number only has to go in front when the question says "vollständig".
    const list = factors(ast, vars, scope), open = ast.t === 'bin' && ast.op === '*';
    return list?.length > 1 || (list?.length && open) ? { is: 'factors', n: list.length, whole: !hidesNumber(list) && !(/linearfaktor/i.test(words) && !/vollständig|so weit wie/i.test(words)) } : null;
  }
  if (/vereinfach|simplif/i.test(words) && trigs(ast, scope) === 1) return { is: 'one' };
  if ((!expanded && !SIMPLE.test(words)) || !poly(ast, vars, scope) || likeTerms(ast, vars, scope)) return null;
  return { is: expanded && !brackets(ast, scope) ? 'expanded' : 'simple' };
}

/** What is still to do in a right expression, or null. */
export function toDo(ast, form, vars) {
  if (!form) return null;
  if (form.is === 'one') return trigs(ast, {}) > 1 ? 'Right so far. Write it with one single sin, cos or tan.' : null;
  if (form.is === 'factors') {
    const list = factors(ast, vars, {});
    if (list && list.length >= form.n && !(form.whole && hidesNumber(list))) return null;
    return isSum(ast) ? 'The value is right, but this is still a sum. Write it as a product.' : 'Right so far. You can factorise further.';
  }
  if (!poly(ast, vars, {})) return 'Right so far. Divide or cancel until no letter is left below the line.';
  if (form.is === 'expanded' && brackets(ast, {})) return 'Right so far. Multiply out the brackets.';
  return likeTerms(ast, vars, {}) ? 'Right so far. Combine the like terms.' : null;
}
