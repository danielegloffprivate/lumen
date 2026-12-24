// A small, safe math expression engine (no eval): parse → evaluate → LaTeX, plus answer checking.
// Understands what students type: 2x^2-3x+1, 3(x+1), sqrt(2)/2, √2, π, 0,5 (decimal comma), x², |x|, 5!, sin(x), ln(x)…

/** Rounding as in school: a half goes away from zero (-2.875 → -2.88), also when the computer stores 1.575 as 1.57499…. */
export const roundTo = (x, d = 0) => { const y = Math.abs(x) * 10 ** d; return (Math.sign(x) * Math.round(y + 1e-9 * Math.max(1, y / 1e4))) / 10 ** d || 0; };

const FUNCS = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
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
const CONSTS = { pi: Math.PI, e: Math.E };
const FUNC_NAMES = Object.keys(FUNCS).sort((a, b) => b.length - a.length);

function fact(n) {
  if (n < 0 || Math.abs(n - Math.round(n)) > 1e-9 || n > 170) return NaN;
  let r = 1; for (let i = 2; i <= Math.round(n); i++) r *= i; return r;
}

/* ---------------- tokenizer ---------------- */
function normalise(src) {
  return String(src)
    .replace(/[−–—]/g, '-').replace(/[·×∙⋅]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\*\*/g, '^')
    .replace(/[  ]/g, ' ');
}

// names: known multi-character variable names (template parameters like r1, sD). Without it,
// letter runs are split into single-letter variables, the way students write ("2xy" = 2·x·y).
function tokenize(src, { decimalComma = true, names = null } = {}) {
  const s = normalise(src);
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
      // Split letter runs into known functions/constants and single-letter variables: "2xsin" → x, sin
      while (word) {
        const lower = word.toLowerCase();
        const f = FUNC_NAMES.find((n) => lower.startsWith(n));
        if (f) { out.push({ t: 'fn', v: f }); word = word.slice(f.length); continue; }
        if (lower.startsWith('pi')) { out.push({ t: 'const', v: 'pi' }); word = word.slice(2); continue; }
        out.push(word[0] === 'e' ? { t: 'const', v: 'e' } : { t: 'var', v: word[0] });
        word = word.slice(1);
      }
      i = j; continue;
    }
    if ('+-*/^()!|,'.includes(c)) { out.push({ t: 'op', v: c }); i++; continue; }
    if (c === '[' || c === '{') { out.push({ t: 'op', v: '(' }); i++; continue; }
    if (c === ']' || c === '}') { out.push({ t: 'op', v: ')' }); i++; continue; }
    throw new Error(`Unexpected “${c}”`);
  }
  return out;
}

/* ---------------- parser ---------------- */
export function parse(src, opts = {}) {
  const toks = tokenize(src, opts);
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
    while (isOp('!')) { p++; a = { t: 'fact', a }; }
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
      if (isOp('(')) {
        p++; const args = [sum()];
        while (isOp(',')) { p++; args.push(sum()); }
        expect(')');
        return { t: 'fn', n: t.v, args };
      }
      // sqrt2, sin x  → apply to the next power-level operand
      return { t: 'fn', n: t.v, args: [power()] };
    }
    if (isOp('(')) { p++; const a = sum(); expect(')'); return a; }
    if (isOp('|')) { p++; absDepth++; const a = sum(); absDepth--; expect('|'); return { t: 'fn', n: 'abs', args: [a] }; }
    throw new Error(`Unexpected “${t.v}”`);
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
    case 'fn': return FUNCS[ast.n](...ast.args.map((x) => evaluate(x, scope)));
    case 'bin': {
      const a = evaluate(ast.a, scope), b = evaluate(ast.b, scope);
      switch (ast.op) {
        case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return a / b;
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
    case 'num': return String(ast.v);
    case 'const': return ast.n === 'pi' ? '\\pi' : 'e';
    case 'var': return ast.n.replace(/^([a-zA-Z])(\w+)$/, '$1_{$2}');
    case 'neg': return `-${wrap(ast.a, 2)}`;
    case 'fact': return `${wrap(ast.a, 5)}!`;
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

/* ---------------- answer checking ---------------- */
// Split a typed answer into parts: "x1 = -1; x2 = 3", "L = {-1, 3}", "-1 und 3".
export function splitAnswer(src) {
  let s = normalise(src).trim().replace(/^[lL]\s*=\s*/, '').replace(/^\{(.*)\}$/, '$1');
  s = s.replace(/\s+(und|oder|and|or|et|ou)\s+/gi, ';');
  // a comma counts as a separator unless it sits between two digits (decimal comma)
  s = s.replace(/,(?!\d)|(?<!\d),/g, ';').replace(/(\d),\s+(?=[-\d])/g, '$1;');
  return s.split(';').map((x) => x.trim().replace(/^[a-zA-Z]\w*\s*=\s*/, '')).filter(Boolean);
}

const decimalsOf = (src) => { const m = /[.,](\d+)\s*$/.exec(String(src).trim()); return m ? m[1].length : 0; };

/** Is the typed number close enough? Accepts exact forms (sqrt(2)/2) and sensibly rounded decimals. */
export function numbersMatch(userSrc, userVal, expected) {
  if (!Number.isFinite(userVal) || !Number.isFinite(expected)) return false;
  const diff = Math.abs(userVal - expected);
  const mag = Math.abs(expected);
  // Relative tolerance, also for tiny answers (10^-12 mol/l must not accept 0).
  if (diff <= (mag ? 1e-9 * mag : 1e-12)) return true;
  const d = decimalsOf(userSrc);
  // 37 for 37.00 and 0.2 for 0.20: the zeros at the end may be left out.
  if (d < 2 && userVal !== 0 && /^\s*-?\d+([.,]\d)?\s*$/.test(String(userSrc)) && Math.abs(roundTo(expected, 2) - userVal) < 1e-9) return true;
  if (d > 0 && /^\s*-?\d+[.,]\d+\s*$/.test(String(userSrc))) {
    const rounded = roundTo(expected, d);
    // Correctly rounded counts — but 1 decimal only if that's still within 1 % (0.3 for 1/3 is not enough),
    // and never when rounding wipes the answer out (0.00 for 0.0004).
    if (Math.abs(rounded - userVal) < 10 ** -(d + 3) && (rounded !== 0 || !mag) && (d >= 2 || diff <= 0.01 * mag)) return true;
    // Tolerate last-digit rounding.
    if (d >= 2 && (mag >= 1 ? diff <= 0.0011 * mag : diff <= 1.1 * 10 ** -d && diff <= 0.01 * mag)) return true;
  }
  return false;
}

/**
 * Check a typed answer against an expected answer.
 * spec: { kind: 'number', value } | { kind: 'set', values: [] } | { kind: 'expression', fn: (vars)=>number, vars: ['x'] }
 * returns { ok, message }
 */
export function checkAnswer(userSrc, spec) {
  try {
    if (spec.kind === 'expression') {
      const ast = parse(String(userSrc).replace(/^\s*[a-zA-Z]('?)\s*(\([a-z]\))?\s*=\s*/, ''));
      const vars = spec.vars?.length ? spec.vars : ['x'];
      const stray = [...freeVars(ast)].filter((v) => !vars.includes(v));
      if (stray.length) return { ok: false, message: `Unknown variable: ${stray.join(', ')}` };
      let tested = 0;
      for (let k = 0; k < 40 && tested < 7; k++) {
        const pt = Object.fromEntries(vars.map((v) => [v, Math.round((Math.random() * 6 - 3) * 1000) / 1000 + 0.137]));
        const want = spec.fn(pt);
        if (!Number.isFinite(want) || Math.abs(want) > 1e8) continue;
        const got = evaluate(ast, pt);
        if (!Number.isFinite(got)) return { ok: false };
        if (Math.abs(got - want) > 1e-6 * Math.max(1, Math.abs(want))) return { ok: false };
        tested++;
      }
      return { ok: tested >= 3 };
    }
    const parts = splitAnswer(userSrc);
    const vals = parts.map((x) => ({ src: x, v: evaluate(parse(x)) }));
    if (vals.some((x) => !Number.isFinite(x.v))) return { ok: false, message: 'That is not a number.' };
    if (spec.kind === 'number') {
      if (vals.length !== 1) return { ok: false, message: 'Enter one value.' };
      return { ok: numbersMatch(vals[0].src, vals[0].v, spec.value) };
    }
    if (spec.kind === 'set') {
      const want = [...spec.values];
      if (vals.length !== want.length) return { ok: false, message: `There ${want.length === 1 ? 'is 1 solution' : `are ${want.length} solutions`}${vals.length < want.length ? ' — separate them with ;' : ''}.` };
      for (const x of vals) {
        const k = want.findIndex((w) => numbersMatch(x.src, x.v, w));
        if (k < 0) return { ok: false };
        want.splice(k, 1);
      }
      return { ok: true };
    }
  } catch (e) {
    return { ok: false, message: `Can’t read that: ${e.message}` };
  }
  return { ok: false };
}

/** Pretty number for display in solutions. */
export function fmt(v, { frac = false, decimals = null } = {}) {
  if (!Number.isFinite(v)) return '?';
  if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
  if (frac) {
    const f = toFraction(v);
    if (f) return `${f[0] < 0 ? '-' : ''}\\frac{${Math.abs(f[0])}}{${f[1]}}`;
  }
  if (decimals != null) return String(roundTo(v, decimals));
  return String(parseFloat(v.toPrecision(6)));
}

export function toFraction(v, maxDen = 1000) {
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
