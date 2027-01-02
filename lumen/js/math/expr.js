// A small, safe math expression engine (no eval): parse → evaluate → LaTeX, plus answer checking.
// Understands what students type: 2x^2-3x+1, 3(x+1), sqrt(2)/2, √2, π, 0,5 (decimal comma), x², |x|, 5!, sin(x), ln(x),
// 1'200, 1 200, 1 1/2, ½, 2e5, 10⁴, 2,5x10^-3, sin 2x, sin²(x), log2(8), sin(30°)…
import { readUnit, sameUnit, looksSame, unitName } from './units.js';
import { toDo } from './form.js';

/** Rounding as in school: a half goes away from zero (-2.875 → -2.88), also when the computer stores 1.575 as 1.57499…. */
export const roundTo = (x, d = 0) => { const y = Math.abs(x) * 10 ** d; return (Math.sign(x) * Math.round(y + 1e-9 * Math.max(1, y / 1e4))) / 10 ** d || 0; };

// Computers miss zero by a hair: 0.3 - 3·0.1 and sin(π) are 0 here, so that 1.6·10⁻¹⁶ always means a real, small number.
const offZero = (x, a, b) => (Math.abs(x) < 2e-15 * Math.max(Math.abs(a), Math.abs(b)) ? 0 : x);
const trig = (f) => (x) => { const y = f(x); return Math.abs(x) > 0.1 && Math.abs(y) < 4e-16 * Math.max(1, Math.abs(x)) ? 0 : y; };
const FUNCS = {
  sin: trig(Math.sin), cos: trig(Math.cos), tan: trig(Math.tan), asin: Math.asin, acos: Math.acos, atan: Math.atan,
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  sqrt: Math.sqrt, exp: Math.exp, ln: Math.log, lg: Math.log10, abs: Math.abs,
  log: (x, b) => (b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b)),
  root: (x, n) => (n % 2 === 1 && x < 0 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n)),
  round: (x, d = 0) => roundTo(x, d), floor: Math.floor, ceil: Math.ceil,
  min: Math.min, max: Math.max, sign: Math.sign,
  isint: (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? 1 : 0),
  gcd: (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; },
  binom: (n, k) => fact(n) / (fact(k) * fact(n - k)),
};
const ARC = { sin: 'asin', cos: 'acos', tan: 'atan' };
const CONSTS = { pi: Math.PI, e: Math.E };
const FUNC_NAMES = Object.keys(FUNCS).sort((a, b) => b.length - a.length);

function fact(n) {
  if (n < 0 || Math.abs(n - Math.round(n)) > 1e-9 || n > 170) return NaN;
  let r = 1; for (let i = 2; i <= Math.round(n); i++) r *= i; return r;
}

/* ---------------- tokenizer ---------------- */
const UP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '', 'ⁿ': 'n' };
const FRACTIONS = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };
/** One spelling for the many signs that look alike. */
function normalise(src) {
  return String(src)
    .replace(/[\u200b-\u200d\u2060\ufeff]/g, '').replace(/[\u00a0\u2000-\u200a\u202f\u205f]/g, ' ')
    .replace(/[−–—‐‑‒﹣－]/g, '-').replace(/[·×∙⋅•]/g, '*').replace(/[÷⁄∕:]/g, '/').replace(/π/g, 'pi')
    .replace(/(?<![a-zA-Z])P[iI](?![a-zA-Z])/g, 'pi').replace(/√/g, 'sqrt').replace(/[⁰¹²³⁴-⁹⁻⁺ⁿ]+/g, (m) => { const e = [...m].map((c) => UP[c]).join(''); return e.length > 1 ? `^(${e})` : `^${e}`; })
    .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/\*\*/g, '^');
}
/** How numbers are typed: 1'200, 1 200, 1,234,567 · 1 1/2, 2½ · 2e5, 2,5x10^-3 · ,5. euler: "2e-1" is 2·e − 1, not 0.2. */
function typedNumbers(s, euler = false) {
  return s
    .replace(/(\d)\s*([½⅓⅔¼¾⅕⅖⅗⅘⅙⅛⅜⅝⅞])/g, (_, a, f) => `${a} ${FRACTIONS[f]}`).replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅛⅜⅝⅞]/g, (f) => `(${FRACTIONS[f]})`)
    .replace(/(\d)['’‘`´](?=\d{3}(?!\d))/g, '$1')
    .replace(/(?<![\w.,^])(\d{1,3})((?: \d{3})+)(?!\d)/g, (_, a, b) => a + b.replace(/ /g, ''))
    .replace(/(?<=[.,]\d{3}(?: \d{3})*) (?=\d{1,3}(?!\d|\/))/g, '')
    .replace(/(?<![\w.,])\d{1,3}(?:(?:,\d{3}){2,}|(?:\.\d{3}){2,})(?![\d.,])/g, (m) => m.replace(/[.,]/g, ''))
    .replace(/(^|[-+*/(;=^]\s*),(?=\d)/g, (_, a) => `${a}0.`)
    .replace(/(?<![\w.,)^/])(\d+) +(\d+) ?\/ ?(\d+)(?![\d.,])/g, (m, a, b, c) => (+b < +c ? `(${a}+${b}/${c})` : m))
    .replace(/(\d)\s*[xX]\s*(?=10\s*\^)/g, '$1*').replace(/(\d) +(?=10\s*\^)/g, '$1*')
    .replace(/(\d+(?:[.,]\d+)?)\s*E\s*([-+]?\d+)/g, '($1*10^($2))')
    .replace(/(\d+(?:[.,]\d+)?)e([-+]?\d+)(?![\d.,]*\s*[a-zA-Z(^])/g, euler ? '$&' : '($1*10^($2))');
}

// names: known multi-character variable names (template parameters like r1, sD). Without it,
// letter runs are split into single-letter variables, the way students write ("2xy" = 2·x·y).
function tokenize(src, { decimalComma = true, names = null, euler = false } = {}) {
  const typed = decimalComma && !names; // written by a person, not in a template
  const s = decimalComma ? typedNumbers(normalise(src), euler) : normalise(src);
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === ' ') { i++; continue; }
    if (/[0-9.]/.test(c)) {
      // "0,5" is a decimal comma (Swiss/German style) when it sits directly between digits.
      let j = i, num = '';
      while (j < s.length && (/[0-9.]/.test(s[j]) || (decimalComma && s[j] === ',' && /\d/.test(s[j - 1]) && /\d/.test(s[j + 1] || '')))) { num += s[j] === ',' ? '.' : s[j]; j++; }
      if (!/^\d*\.?\d*$/.test(num) || num === '.') throw new Error(`Invalid number “${num}”`);
      out.push({ t: 'num', v: parseFloat(num) });
      i = j; continue;
    }
    if (/[a-zA-Z_]/.test(c)) {
      if (names) {
        let k = i; while (k < s.length && /[a-zA-Z0-9_]/.test(s[k])) k++;
        const full = s.slice(i, k);
        if (names.has(full)) { out.push({ t: 'var', v: full }); i = k; continue; }
      }
      let j = i; while (j < s.length && /[a-zA-Z_]/.test(s[j])) j++;
      let word = s.slice(i, j);
      // log2(8), log_2(8): the logarithm to that base
      const base = typed && /^_?(\d+)\s*(?=\()/.exec(s.slice(j - (word.endsWith('_') ? 1 : 0)));
      if (base && /log_?$/i.test(word)) { j += base[0].length - (word.endsWith('_') ? 1 : 0); word = word.replace(/_$/, ''); }
      // Split letter runs into known functions/constants and single-letter variables: "2xsin" → x, sin
      while (word) {
        const lower = word.toLowerCase();
        const f = FUNC_NAMES.find((n) => lower.startsWith(n));
        if (f) { out.push({ t: 'fn', v: f, ...(base && f === 'log' && word.length === 3 ? { base: +base[1] } : {}) }); word = word.slice(f.length); continue; }
        if (lower.startsWith('pi')) { out.push({ t: 'const', v: 'pi' }); word = word.slice(2); continue; }
        out.push(word[0] === 'e' ? { t: 'const', v: 'e' } : { t: 'var', v: word[0] });
        word = word.slice(1);
      }
      i = j; continue;
    }
    if ('+-*/^()!|,°'.includes(c)) { out.push({ t: 'op', v: c }); i++; continue; }
    if (c === '[' || c === '{') { out.push({ t: 'op', v: '(' }); i++; continue; }
    if (c === ']' || c === '}') { out.push({ t: 'op', v: ')' }); i++; continue; }
    throw new Error(`“${c}” doesn’t belong in a calculation`);
  }
  return out;
}

/* ---------------- parser ---------------- */
export function parse(src, opts = {}) {
  const toks = tokenize(src, opts);
  const typed = opts.decimalComma !== false && !opts.names;
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v) => peek()?.t === 'op' && peek().v === v;
  const expect = (v) => { if (!isOp(v)) throw new Error(`Expected “${v}”`); p++; };
  const startsOperand = () => { const t = peek(); return t && (t.t !== 'op' || t.v === '(' || (t.v === '|' && !absDepth)); };
  let absDepth = 0;

  function sum() {
    let a = product();
    while (isOp('+') || isOp('-')) { const op = toks[p++].v; a = { t: 'bin', op, a, b: product() }; }
    return a;
  }
  function product() {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) { const op = toks[p++].v; a = { t: 'bin', op, a, b: unary() }; continue; }
      if (startsOperand()) { a = { t: 'bin', op: '*', a, b: power(), implicit: true }; continue; }
      return a;
    }
  }
  function unary() {
    if (isOp('-')) { p++; return { t: 'neg', a: unary() }; }
    if (isOp('+')) { p++; return unary(); }
    return power();
  }
  function power() {
    const base = postfix();
    if (isOp('^')) { p++; return { t: 'bin', op: '^', a: base, b: unary() }; }
    return base;
  }
  function postfix() {
    let a = primary();
    for (;;) {
      if (isOp('!')) { p++; a = { t: 'fact', a }; } else if (isOp('°')) { p++; a = { t: 'deg', a }; } else return a;
    }
  }
  // sin 2x means sin(2x): everything written right behind belongs to it, up to the next function or bracket.
  function openArg() {
    let a = power();
    const plainNumber = () => !freeVars(a).size;
    while (startsOperand() && peek().t !== 'fn' && !isOp('|') && (!isOp('(') || plainNumber())) a = { t: 'bin', op: '*', a, b: power(), implicit: true };
    return a;
  }
  function primary() {
    const t = peek();
    if (!t) throw new Error('Expression ends too early');
    if (t.t === 'num') { p++; return { t: 'num', v: t.v }; }
    if (t.t === 'const') { p++; return { t: 'const', n: t.v }; }
    if (t.t === 'var') { p++; return { t: 'var', n: t.v }; }
    if (t.t === 'fn') {
      p++;
      // sin²(x), sin^2 x → (sin x)^2 · sin⁻¹(x) → the inverse function
      if (typed && isOp('^') && /^(a?(sin|cos|tan)h?|ln|lg|log)$/.test(t.v)) {
        p++;
        const exp = unary(), inner = fnCall(t);
        return ARC[t.v] && exp.t === 'neg' && exp.a.v === 1 ? { ...inner, n: ARC[t.v] } : { t: 'bin', op: '^', a: inner, b: exp };
      }
      return fnCall(t);
    }
    if (isOp('(')) { p++; const a = sum(); expect(')'); return a; }
    if (isOp('|')) { p++; absDepth++; const a = sum(); absDepth--; expect('|'); return { t: 'fn', n: 'abs', args: [a] }; }
    throw new Error(`Unexpected “${t.v}”`);
  }
  function fnCall(t) {
    if (isOp('(')) {
      p++; const args = [sum()];
      while (isOp(',')) { p++; args.push(sum()); }
      expect(')');
      if (t.base) args.push({ t: 'num', v: t.base });
      return { t: 'fn', n: t.v, args };
    }
    // sqrt2, sqrt x → apply to the next power-level operand
    return { t: 'fn', n: t.v, args: [typed && !/^(sqrt|root|abs|round)$/.test(t.v) ? openArg() : power()] };
  }

  if (!toks.length) throw new Error('Empty');
  const ast = sum();
  if (p < toks.length) throw new Error(`Unexpected “${toks[p].v}”`);
  return ast;
}

/** Reads what a student typed. names: variables with several characters (v0), also when written right next to others (v0t). */
export function readExpr(src, names = null) {
  if (!names?.length) return parse(src);
  const s = [...names].sort((a, b) => b.length - a.length).reduce((t, n) => t.split(n).join(` ${n} `), String(src));
  return parse(s, { names: new Set(names) });
}

/* ---------------- evaluate ---------------- */
export function evaluate(ast, scope = {}) {
  switch (ast.t) {
    case 'num': return ast.v;
    case 'const': return CONSTS[ast.n];
    case 'var': return ast.n in scope ? scope[ast.n] : NaN;
    case 'neg': return -evaluate(ast.a, scope);
    case 'fact': return fact(evaluate(ast.a, scope));
    case 'deg': return (evaluate(ast.a, scope) * Math.PI) / 180;
    case 'fn': return FUNCS[ast.n](...ast.args.map((x) => evaluate(x, scope)));
    case 'bin': {
      const a = evaluate(ast.a, scope), b = evaluate(ast.b, scope);
      switch (ast.op) {
        case '+': return offZero(a + b, a, b); case '-': return offZero(a - b, a, b); case '*': return a * b; case '/': return a / b;
        case '^': return a < 0 && Number.isFinite(b) && Math.abs(b) < 1 && Math.round(1 / b) % 2 === 1 && Math.abs(1 / b - Math.round(1 / b)) < 1e-9 ? -Math.pow(-a, b) : Math.pow(a, b);
        default: return NaN;
      }
    }
    default: return NaN;
  }
}

export function freeVars(ast, set = new Set()) {
  if (ast.t === 'var') set.add(ast.n);
  for (const k of ['a', 'b']) if (ast[k]) freeVars(ast[k], set);
  if (ast.args) ast.args.forEach((x) => freeVars(x, set));
  return set;
}

/** Evaluate a source string (templates use '.' decimals, ',' as argument separator, and named parameters). */
export function calc(src, scope = {}) {
  return evaluate(parse(src, { decimalComma: false, names: new Set(Object.keys(scope)) }), scope);
}

/** Template constraint like "a != 0", "D > 0", "isint(x1)", "b^2-4*a*c >= 1". */
export function holds(src, scope) {
  const m = /^(.*?)(!=|>=|<=|==|=|>|<)(.*)$/.exec(src);
  if (!m) return calc(src, scope) !== 0;
  const a = calc(m[1], scope), b = calc(m[3], scope);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  const eq = Math.abs(a - b) < 1e-9;
  return { '!=': !eq, '>=': a > b || eq, '<=': a < b || eq, '==': eq, '=': eq, '>': a > b && !eq, '<': a < b && !eq }[m[2]];
}

/* ---------------- LaTeX (for the live preview) ---------------- */
/** 1.2e+24 → 1.2 \cdot 10^{24}; other numbers stay as they are */
export const numTex = (s) => String(s).replace(/(\d)e\+?(-?\d+)/, '$1 \\cdot 10^{$2}').replace(/^(-?)1 \\cdot /, '$1');
/** Whole numbers with five digits or more in groups of three: 31\,244\,900. Only for showing; tex = LaTeX without $ around it. */
export const groupTex = (tex) => String(tex).replace(/(?<![\d.,}])\d{5,}/g, (d) => d.replace(/\B(?=(\d{3})+$)/g, '\\,'));
const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 };
// Does it start with a minus (-4x)? Then it needs brackets after an operator, but not at the start.
const leadsNeg = (n) => n.t === 'neg' || (n.t === 'bin' && n.op === '*' && leadsNeg(n.a));
export function toTex(ast) {
  const wrap = (node, min) => {
    const s = toTex(node);
    const prec = leadsNeg(node) ? 1.5 : node.t === 'bin' ? PREC[node.op] : 5;
    return prec < min ? `\\left(${s}\\right)` : s;
  };
  switch (ast.t) {
    case 'num': return numTex(String(ast.v));
    case 'const': return ast.n === 'pi' ? '\\pi' : 'e';
    case 'var': return ast.n.replace(/^([a-zA-Z])(\w+)$/, '$1_{$2}');
    case 'neg': return `-${wrap(ast.a, 2)}`;
    case 'fact': return `${wrap(ast.a, 5)}!`;
    case 'deg': return `${wrap(ast.a, 5)}^\\circ`;
    case 'fn': {
      const a = ast.args.map(toTex);
      if (ast.n === 'sqrt') return `\\sqrt{${a[0]}}`;
      if (ast.n === 'abs') return `\\left|${a[0]}\\right|`;
      if (ast.n === 'root') return `\\sqrt[${a[1]}]{${a[0]}}`;
      if (ast.n === 'log' && a[1]) return `\\log_{${a[1]}}\\left(${a[0]}\\right)`;
      const known = ['sin', 'cos', 'tan', 'ln', 'log', 'exp', 'sinh', 'cosh', 'tanh', 'arcsin', 'arccos', 'arctan', 'lg', 'min', 'max'];
      return `${known.includes(ast.n) ? `\\${ast.n}` : `\\operatorname{${ast.n}}`}\\left(${a.join(', ')}\\right)`;
    }
    case 'bin': {
      const { op } = ast;
      if (op === '/') return `\\frac{${toTex(ast.a)}}{${toTex(ast.b)}}`;
      if (op === '^') return `{${wrap(ast.a, 5)}}^{${toTex(ast.b)}}`;
      if (op === '*') {
        const l = wrap(ast.a, 1.5), r = wrap(ast.b, ast.b.t === 'bin' && ast.b.op === '/' ? 2 : 2.5);
        const tight = ast.implicit || (ast.a.t === 'num' && ast.b.t !== 'num');
        return tight ? `${l}${/^\{?\d/.test(r) ? '\\cdot ' : ''}${r}` : `${l} \\cdot ${r}`;
      }
      return `${wrap(ast.a, 1)} ${op} ${wrap(ast.b, 1.6)}`;
    }
    default: return '';
  }
}

/* ---------------- reading a typed answer ---------------- */
/** What is behind the last "=": x₁ = 3, f'(2) = 5, y = 2x + 1. A name that stands behind it (2x + 1 = y) is dropped too. */
function withoutLabel(s, vars = []) {
  s = s.trim().replace(/^(~|ca\.?|circa|etwa|rund)\s*(?=[-+\d.,])/i, '').replace(/^.*[∈]\s*/, '').replace(/^\(?\s*[a-zA-Z]?\w*\s*(?:<=|>=|[<>≤≥])\s*=?\s*(?=[-+\d(.,])/, '');
  const parts = s.split(/[=≈≔]/).map((x) => x.trim());
  if (parts.length < 2) return s;
  const last = parts.at(-1);
  return /^[a-zA-Z]('|\(\w\))*$/.test(last) && !vars.includes(last) && !/^e$/.test(last) && parts.at(-2) ? parts.at(-2) : last;
}

// Split a typed answer into parts: "x1 = -1; x2 = 3", "L = {-1, 3}", "-1 und 3", "±2".
// want: how many values are expected. "-1,3" can be one number or two; with want = 2 it is two.
export function splitAnswer(src, want = 0) {
  let s = typedNumbers(normalise(src), true).trim().replace(/^(?:[lL𝕃]|[a-z]\w*)\s*[=∈]\s*(?=\{)/, '').replace(/^\{(.*)\}$/, '$1');
  s = s.replace(/\s+(und|oder|and|or|et|ou)\s+/gi, ';').replace(/\s*[∨∧]\s*|\s+v\s+(?=[-\d]|[a-z]\w*\s*=)|\n+/g, ';');
  // a comma counts as a separator unless it sits between two digits (decimal comma)
  s = s.replace(/,(?!\d)|(?<!\d),/g, ';').replace(/(\d),\s+(?=[-\d])/g, '$1;');
  const cut = (t) => t.split(';').flatMap((x) => {
    const y = withoutLabel(x), pm = /^(.*?)(?:±|\+\/-|\+-)\s*(.+)$/.exec(y);
    return pm ? [`${pm[1]}${pm[1] ? '+' : ''}${pm[2]}`, `${pm[1]}-${pm[2]}`] : [y];
  }).filter(Boolean);
  const parts = cut(s);
  if (want > 1 && parts.length === 1) { const more = cut(s.replace(/,/g, ';')); if (more.length === want) return more; }
  return parts;
}

const CURRENCY = /^(CHF|Fr\.?|€|\$)\s*(?=[-\d.])/i;
/** "48 km/h" → { num: "48", tail: "km/h" }: the words or units behind a number. Functions and constants belong to the number. */
export function cutTail(src) {
  const s = src.trim().replace(CURRENCY, '').replace(/\.-+$|(?<=[\d)%])[.…]+$/, '');
  // "3 sin(2)", "2 pi", "4 sqrt(2)" are calculations, not units ("5 min" is not the function min)
  const calculation = new RegExp(`^(${FUNC_NAMES.filter((f) => !/^(min|max|sign|ceil|floor|binom|isint|gcd)$/.test(f)).join('|')}|pi|e)(?![a-zäöüV])`);
  const m = [/^(.*\d[eE][-+]?\d+)(\s*)([a-zA-ZäöüÄÖÜµμΩ°%‰€$Å][^=;]*)$/, /^(.*?[\d)!}])(\s*)((?:°\s*C\b|1?\/\s*(?=[a-zA-Zµμ°])|[a-zA-ZäöüÄÖÜµμΩ°%‰€$Å])(?:[^=;]*))$/, /^(.*(?:pi|[)\d]\s*e))(\s+)([a-zA-ZäöüµμΩ°%‰€$Å][^=;]*)$/]
    .map((re) => re.exec(s)).find((x) => x && !calculation.test(x[3].replace(/^1?\/\s*/, '')) && !/\)[^(]*$/.test(x[3].replace(/\([^()]*\)/g, '')));
  if (!m) return { num: s, tail: '' };
  return { num: m[1], tail: m[3].trim() };
}

/** Words that stand in the question, such as "24 Samen" when it asks for Samen. */
const inText = (tail, spec) => !!spec.words && new RegExp(`(?<![a-zäöü])${tail.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?![a-zäöü])`, 'i').test(spec.words);

/** Reads one typed value. → { v, src } or { message }; other: a second way to read it (2e-1 with the number e, 12 % as 0.12). */
function readValue(part, spec = {}) {
  const { num, tail } = cutTail(part);
  let share = false;
  if (tail) {
    const want = spec.unit, got = readUnit(tail.replace(/^\//, '1/'));
    // Asked for in 10⁻²⁷ kg, typed as 63.1·10⁻²⁷ kg: the power belongs to the unit.
    const power = want?.power && got && !got.power && /^(.*[\d)])\s*\*?\s*10\^\(?([-+]?\d+)\)?$/.exec(num.trim());
    if (power && +power[2] === want.power && sameUnit({ dim: got.dim, f: got.f * 10 ** want.power }, want)) return value(power[1].replace(/\*\s*$/, ''));
    if (/^°$/.test(tail) && want?.dim !== 'deg1') { // 30° is an angle; in a task without degrees it is π/6
      if (!spec.degrees) return value(`${num}°`);
    } else if (/^(%|Prozent)$/.test(tail) && want?.dim !== 'pct1') {
      if (want) return { message: `Give the result in ${unitName(want.text)}.` };
      share = !/%|Prozent|percent/i.test(spec.words || '');
      if (!share) { const x = value(num); return { ...x, other: x.v / 100 }; }
    } else if (want && !(got && sameUnit(got, want)) && !looksSame(tail, want.text)) {
      if (!inText(tail, spec) || got) return { message: `Give the result in ${unitName(want.text)}.` };
    } else if (!want && !inText(tail, spec)) {
      return { message: got ? 'Type only the number, without a unit.' : `Type only the number. I can’t read “${tail.slice(0, 20)}”.` };
    }
  }
  const x = value(num);
  return share ? { ...x, v: x.v / 100, src: shape(num) ? `(${num})*10^(-2)` : null } : x; // 33,3 % is 0.333
}
function value(src) {
  const ast = parse(src), v = evaluate(ast), other = /\de[-+]?\d/.test(src) ? evaluate(parse(src, { euler: true })) : undefined;
  const stray = [...freeVars(ast)];
  if (stray.length) return { message: `Type a number. “${stray[0]}” is a letter.` };
  if (!Number.isFinite(v)) return { message: 'That calculation has no result (for example ÷ 0).' };
  return { v, src, ast, other };
}

/** Friendly wording for something the reader could not make sense of. */
/** A line on the way to the result, "4x = 16" for x = 4: true for the result, but not for every number. */
function rightSoFar(src, v) {
  const sides = String(src).split('=');
  if (sides.length !== 2 || !Number.isFinite(v) || /^\s*\p{L}[\w₀-₉,{}]*\s*$/u.test(sides[0])) return false;
  try {
    const [a, b] = sides.map((s) => parse(s)), vars = new Set([...freeVars(a), ...freeVars(b)]);
    if (vars.size !== 1) return false;
    const [x] = vars, off = (at) => Math.abs(evaluate(a, { [x]: at }) - evaluate(b, { [x]: at }));
    return off(v) < 1e-9 * Math.max(1, Math.abs(v)) && off(v + 1) > 1e-6;
  } catch { return false; }
}

const unread = (e) => `I can’t read that yet: ${/too early|Empty/.test(e.message) ? 'something is missing at the end'
  : /Expected “\)”/.test(e.message) ? 'a bracket is not closed' : e.message.replace(/^U/, 'u').replace(/^I/, 'i')}.`;

const bare = (s) => normalise(s).replace(/[\s*]/g, '').replace(/[[{]/g, '(').replace(/[\]}]/g, ')').toLowerCase();
function readExpression(src, spec) {
  const vars = spec.vars?.length ? spec.vars : ['x'];
  let s = withoutLabel(normalise(src), vars);
  if (spec.asked?.some((q) => bare(q) === bare(s))) return { message: 'This is the expression from the question. Type your result.' };
  let ast = parse(s);
  const strayIn = () => [...freeVars(ast)].filter((v) => !vars.includes(v));
  // A phone writes the first letter as a capital: X^2 is x^2.
  if (strayIn().length) { const low = s.replace(/[A-Z]/g, (c) => (!vars.includes(c) && vars.includes(c.toLowerCase()) ? c.toLowerCase() : c)); if (low !== s) { s = low; ast = parse(s); } }
  // F(x) + C: the constant of an antiderivative is welcome, not a mistake.
  if (spec.plusC && strayIn().length && /\+\s*[cCkK]\s*$/.test(s)) ast = parse(s.replace(/\+\s*[cCkK]\s*$/, ''));
  const stray = strayIn();
  if (stray.length) return { message: `${vars.length > 1 ? `Use only the letters ${vars.join(', ')}` : `Use the letter ${vars[0]}`}. I don’t know “${stray.join(', ')}” here.` };
  return { ast, other: /\de[-+]?\d/.test(s) ? parse(s, { euler: true }) : null, vars };
}

/**
 * Can this be read at all? null when it can, else a short message for the field. It says nothing about right or wrong,
 * so an exam may show it before the answer is handed in.
 */
export function readable(src, answer = {}) {
  if (!String(src ?? '').trim()) return 'Nothing typed yet.';
  try {
    if (answer.kind === 'expression') return readExpression(src, answer).message || null;
    const parts = splitAnswer(src, answer.kind === 'set' ? answer.values?.length : 0);
    if (!parts.length) return 'I can’t read that yet: a number is missing.';
    for (const p of parts) { const { message } = readValue(p, answer); if (message) return message; }
    if (answer.kind !== 'set' && parts.length > 1) return 'Type one value only.';
    // 3.5 where two decimals are asked for: 3.50 or 3.46? (A whole number may well be exact.)
    const d = /^\s*[-+]?\d+[.,](\d+)\s*$/.exec(cutTail(typedNumbers(normalise(src))).num)?.[1].length, asked = answer.ask?.places;
    if (d && asked > d && asked < 9 && !answer.ask.loose) return `The task asks for ${asked} decimals. If it comes out even, leave it.`;
  } catch (e) { return unread(e); }
  return null;
}

/* ---------------- answer checking ---------------- */
// One rounding rule everywhere (exercise, story, exam):
//   the text names decimals or significant figures → the correctly rounded value counts, a more exact one too;
//   the text says nothing → correctly rounded to at least 3 significant figures counts;
//   a whole number is exact, and whatever is only near the result is wrong.
/** A typed decimal number: { d: decimals, n: significant figures, u: size of its last place }; null for a calculation. */
function shape(src) {
  const m = /^\s*\(?([-+]?)\s*(\d+)(?:[.,](\d*))?\)?(?:\s*\*\s*10\s*\^\s*\(?\s*([-+]?\d+)\s*\)?\s*\)?)?\s*$/.exec(typedNumbers(normalise(src ?? 'x')));
  if (!m) return null;
  const d = (m[3] || '').length, digits = (m[2] + (m[3] || '')).replace(/^0+/, '');
  return { d, n: digits.length, u: 10 ** (+(m[4] || 0) - d), power: m[4] != null };
}
const toSig = (x, s) => (x ? +x.toPrecision(s) : 0);

/** 'ok', 'coarse' (right, but rounded too much), 'near' (within 1 %) or 'no'. ask: { places, sig, exact, factor }, see ask.js. */
export function judgeNumber(src, v, expected, ask = null) {
  if (!Number.isFinite(v) || !Number.isFinite(expected)) return 'no';
  const mag = Math.abs(expected), diff = Math.abs(v - expected), same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(b), 1e-300);
  if (diff <= (mag ? 1e-9 * mag : 1e-12)) return 'ok'; // relative, so 0 is not accepted for 10^-12
  if (!mag) return 'no';
  // The stored result is rounded already: the exact one counts as well.
  if (ask?.exact != null && judgeNumber(src, v, ask.exact, { places: ask.places, sig: ask.sig }) === 'ok') return 'ok';
  const near = diff <= 0.01 * mag ? 'near' : 'no', f = shape(src), p = ask?.places, whole = mag > 0.5 && Math.abs(expected - Math.round(expected)) < 1e-9 * Math.max(1, mag);
  if (whole && mag < 1e5 && !(p > 0)) return near;
  const wiped = p != null && roundTo(expected, p) === 0;
  const s = ask?.sig || 3;
  // More digits than asked for, the last ones off: only as much as rounding in between can do (0.403 is not 0.40).
  const between = mag >= 1 ? 0.0011 * mag : f ? Math.min(1.1 * f.u, 0.01 * mag) : 5e-5 * mag;
  if (!f) { // a calculation such as 3.14*5^2
    if (p != null && !wiped) return diff <= 0.5 * 10 ** -p && diff <= between ? 'ok' : near;
    return diff <= 5e-5 * mag ? 'ok' : near;
  }
  const rounded = diff <= 0.5 * f.u * (1 + 1e-6) + 1e-12 * mag && v !== 0;
  if (diff <= f.u * (1 + 1e-6) && f.u <= 2e-4 * mag && (p == null || f.d >= p || f.power)) return 'ok'; // 1 off in the fifth figure: rounding in between
  if (p != null && !wiped) {
    if (same(v, roundTo(expected, p)) || (rounded && f.u <= 10 ** -p * 1.001)) return 'ok';
    if (f.d > p && diff <= 0.5 * 10 ** -p && diff <= between && !ask.fixed) return 'ok';
    if (f.power && rounded && f.n > Math.min(p, 2)) return 'ok'; // decimals of a·10^n
  } else {
    // A factor such as 1.035: what counts is the part behind the 1 (four figures are always enough).
    const fine = !ask?.factor || Math.abs(mag - 1) > 0.1 || whole || f.n > s ? true : f.u <= 10 ** (Math.floor(Math.log10(Math.abs(mag - 1)) + 1e-9) - 1) * 1.001;
    if (fine && ((rounded && f.n >= s) || [s, s + 1, s + 2, s + 3].some((n) => same(v, toSig(expected, n))))) return 'ok';
    if (!ask?.sig && !ask?.fixed && f.n > 4 && diff <= 5e-5 * mag) return 'ok';
  }
  return rounded && f.n >= 2 ? 'coarse' : near;
}
/** Is the typed number close enough? Accepts exact forms (sqrt(2)/2) and sensibly rounded decimals. */
export const numbersMatch = (userSrc, userVal, expected, ask = null) => judgeNumber(userSrc, userVal, expected, ask) === 'ok';

const morePlaces = (ask) => (ask?.places != null ? `Right so far. Give ${ask.places === 1 ? '1 decimal' : `${ask.places} decimals`}.`
  : ask?.factor ? 'Right so far. Give one more digit.' : `Right so far. Give at least ${ask?.sig || 3} significant figures.`);

/** The same calculation with every angle in degrees (sin 30 → sin 30°, asin → degrees). */
export function inDegrees(ast) {
  if (!ast || typeof ast !== 'object') return ast;
  const kid = (x) => inDegrees(x);
  if (ast.t === 'fn') {
    const args = ast.args.map(kid);
    if (ARC[ast.n]) return { ...ast, args: args[0].t === 'deg' ? args : [{ t: 'deg', a: args[0] }] };
    if (/^(asin|acos|atan|arcsin|arccos|arctan)$/.test(ast.n)) return { t: 'bin', op: '*', a: { ...ast, args }, b: { t: 'num', v: 180 / Math.PI } };
    return { ...ast, args };
  }
  return { ...ast, ...(ast.a ? { a: kid(ast.a) } : {}), ...(ast.b ? { b: kid(ast.b) } : {}) };
}

/**
 * Check a typed answer against an expected answer.
 * spec: { kind: 'number', value } | { kind: 'set', values: [], ordered? } | { kind: 'expression', fn: (vars)=>number, vars: ['x'] },
 *       and, from ask.js: ask (rounding rule), unit, words (the question), degrees; for an expression asked, plusC and form
 *       (form.js: factorised, simplified, … as the question wants it)
 * returns { ok, message, near }: a message means "not counted as a try, please type it differently"; near = within 1 %
 */
export function checkAnswer(userSrc, spec) {
  try {
    if (spec.kind === 'number' && rightSoFar(userSrc, spec.value)) return { ok: false, message: 'This line is right. Go on until you have the value itself.' };
    if (spec.kind === 'expression') {
      const { ast, other, vars, message } = readExpression(userSrc, spec);
      if (message) return { ok: false, message };
      const right = sameFunction(ast, spec, vars) ? ast : other && sameFunction(other, spec, vars) ? other : null;
      const open = right && toDo(right, spec.form, vars); // 4(x² + 7x + 6) is right, but not "vollständig zerlegt"
      return open ? { ok: false, message: open, ast } : { ok: !!right, ast };
    }
    if (spec.kind !== 'number' && spec.kind !== 'set') return { ok: false };
    const vals = splitAnswer(userSrc, spec.kind === 'set' ? spec.values.length : 0).map((x) => readValue(x, spec));
    const bad = vals.find((x) => x.message);
    if (bad) return { ok: false, message: bad.message };
    if (!vals.length) return { ok: false, message: 'Type your result first.' };
    const judge = (x, w) => {
      const r = judgeNumber(x.src, x.v, w, spec.ask);
      if (r !== 'ok' && x.other != null && judgeNumber(null, x.other, w, spec.ask) === 'ok') return 'ok';
      if (r !== 'ok' && x.ast && /[a-z]/.test(x.src || '')) {
        const d = evaluate(inDegrees(x.ast));
        if (Math.abs(d - x.v) > 1e-9 && judgeNumber(null, d, w, spec.ask) === 'ok') return /asin|acos|atan|arc|(sin|cos|tan)\^\(?-1/.test(x.src) && spec.unit?.dim === 'deg1' ? 'ok' : 'radians';
      }
      return r;
    };
    const say = (r) => (r === 'radians' ? 'The angle was read in radians. Type sin(30°) with the degree sign.' : r === 'coarse' ? morePlaces(spec.ask) : null);
    if (spec.kind === 'number') {
      if (vals.length !== 1) return { ok: false, message: 'Type one value only.' };
      const r = judge(vals[0], spec.value);
      return r === 'ok' ? { ok: true } : { ok: false, value: vals[0].v, near: r === 'near', ...(say(r) ? { message: say(r) } : {}) };
    }
    const want = [...spec.values];
    if (vals.length !== want.length) return { ok: false, message: `There ${want.length === 1 ? 'is 1 solution' : `are ${want.length} solutions`}${vals.length < want.length ? '. Separate them with ;' : ''}.` };
    let right = 0, coarse = null;
    for (const [i, x] of vals.entries()) {
      const rs = spec.ordered ? [judge(x, want[i])] : want.map((w) => (w === null ? 'no' : judge(x, w)));
      const k = rs.indexOf('ok');
      if (k >= 0) { right++; if (!spec.ordered) want[k] = null; } else coarse ||= say(rs.find((r) => r === 'coarse' || r === 'radians'));
    }
    if (right === vals.length) return { ok: true };
    return { ok: false, right, of: vals.length, values: vals.map((x) => x.v), ...(coarse && right === vals.length - 1 ? { message: coarse } : {}) };
  } catch (e) {
    return { ok: false, message: unread(e) };
  }
}

/** The same function? Compared at random points; k: times this factor. */
export function sameFunction(ast, spec, vars = spec.vars?.length ? spec.vars : ['x'], k = 1) {
  let tested = 0;
  for (let i = 0; i < 60 && tested < 7; i++) {
    const pt = Object.fromEntries(vars.map((v) => [v, Math.round((Math.random() * 6 - 3) * 1000) / 1000 + 0.137]));
    const want = k * spec.fn(pt);
    if (!Number.isFinite(want) || Math.abs(want) > 1e8) continue;
    const got = evaluate(ast, pt);
    if (!Number.isFinite(got) || Math.abs(got - want) > 1e-6 * Math.max(1, Math.abs(want))) return false;
    tested++;
  }
  return tested >= 3;
}

/** Pretty number for display in solutions. */
export function fmt(v, { frac = false, decimals = null } = {}) {
  if (!Number.isFinite(v)) return '?';
  if (!v || (Math.abs(v) > 0.5 && Math.abs(v - Math.round(v)) < 1e-9)) return String(Math.round(v)); // 10⁻¹¹ is not 0
  if (frac) {
    const f = toFraction(v);
    if (f) return `${f[0] < 0 ? '-' : ''}\\frac{${Math.abs(f[0])}}{${f[1]}}`;
  }
  if (decimals != null) return String(roundTo(v, decimals));
  return String(Math.abs(v) >= 1e4 && Math.abs(v) < 1e12 ? roundTo(v, 2) : parseFloat(v.toPrecision(6))); // 24063.09, not 24063.1
}

export function toFraction(v, maxDen = 1000) {
  if (v && Math.abs(v) < 0.5 / maxDen) return null;
  let h1 = 1, h0 = 0, k1 = 0, k0 = 1, x = v;
  for (let i = 0; i < 25; i++) {
    const a = Math.floor(x);
    [h1, h0] = [a * h1 + h0, h1];
    [k1, k0] = [a * k1 + k0, k1];
    if (k1 > maxDen) return null;
    if (Math.abs(v - h1 / k1) < 1e-9) return [h1, k1];
    x = 1 / (x - a);
    if (!Number.isFinite(x)) break;
  }
  return Math.abs(v - h1 / k1) < 1e-9 && k1 <= maxDen ? [h1, k1] : null;
}
