// Exercise templates → endless concrete exercises with known answers (fully offline).
//
// A template (written once by Claude per math block) looks like:
// {
//   id, title, skill, difficulty: 1..3,
//   text:  "Löse $ {a:c}x^2 {b:c+}x {c:+} = 0 $.",      ← placeholders, LaTeX in $…$
//   params: [{ name: "r1", min: -6, max: 6, step: 1, exclude: [0] }, …],
//   derived: [{ name: "b", expr: "-a*(r1+r2)" }, …],        ← computed in order
//   constraints: ["r1 < r2", "a != 0"],                     ← resampled until all hold
//   answers: [{ label: "x", kind: "set", exprs: ["r1", "r2"], vars: [] }],
//            kind: number (1 expr) | set (several) | expression (1 expr in vars, e.g. a derivative)
//   hint: "…", steps: ["…{D}…", …]                         ← worked solution, placeholders allowed
// }
// Placeholders: {name} value · {name:+} "+ 3"/"- 3" · {name:c} coefficient (1→"", -1→"-") ·
// {name:c+} signed coefficient ("+ ", "- 3") · {name:frac} fraction · {name:.2} 2 decimals · {=expr} computed.
import { localDecimals, isGerman } from './decimals.js';
import { calc, holds, fmt, parse, evaluate, toFraction } from './expr.js';

const r = (min, max, step) => {
  const n = Math.floor((max - min) / step + 1e-9) + 1;
  return Math.round((min + step * Math.floor(Math.random() * n)) * 1e9) / 1e9;
};

function format(v, spec) {
  if (!Number.isFinite(v)) return '?';
  const abs = Math.abs(v);
  const isOne = Math.abs(abs - 1) < 1e-9;
  switch (spec) {
    case '+': return v < 0 ? `- ${fmt(abs)}` : `+ ${fmt(v)}`;
    case 'c': return isOne ? (v < 0 ? '-' : '') : fmt(v);
    case 'c+': return `${v < 0 ? '-' : '+'} ${isOne ? '' : fmt(abs)}`;
    case 'frac': return fmt(v, { frac: true });
    case 'abs': return fmt(abs);
    default:
      if (spec && /^\.\d$/.test(spec)) return fmt(v, { decimals: +spec[1] });
      return fmt(v);
  }
}

export function fill(text, scope) {
  const str = String(text || '');
  return str.replace(/\{(=)?([^{}:]+?)(?::([+a-z.0-9]+))?\}/g, (whole, isExpr, body, spec, at) => {
    // \text{ m} is the unit metre, also when a parameter is called m.
    if (!isExpr && !spec && /\\(?:text|mathrm|operatorname)$/.test(str.slice(0, at))) return whole;
    const name = body.trim();
    let out;
    if (isExpr) { try { out = format(calc(name, scope), spec); } catch { return whole; } }
    else if (!(name in scope)) return whole; // ordinary LaTeX braces like \frac{1}{2}
    else out = format(scope[name], spec);
    // In \frac{b}{T}, x^{n} or \sqrt{q} the braces are also LaTeX's: keep them, or
    // \frac{b}10500 would show as b/1 followed by 0500.
    return /(?:[}^_]|\\[a-zA-Z]+)$/.test(str.slice(0, at)) ? `{${out}}` : out;
  });
}

/** Make one concrete exercise. Returns null if the template can't produce a valid one. */
export function instantiate(t) {
  const de = isGerman([t.text, t.hint, ...(t.steps || [])].join(' '));
  const show = (s) => (de ? localDecimals(s) : s);
  for (let attempt = 0; attempt < 400; attempt++) {
    try {
      const scope = {};
      for (const p of t.params || []) {
        const step = p.step > 0 ? p.step : 1;
        let v, guard = 0;
        do { v = r(p.min, p.max, step); } while ((p.exclude || []).some((x) => Math.abs(x - v) < 1e-9) && guard++ < 50);
        scope[p.name] = v;
      }
      for (const d of t.derived || []) scope[d.name] = calc(d.expr, scope);
      if (Object.values(scope).some((v) => !Number.isFinite(v))) continue;
      if (!(t.constraints || []).every((c) => holds(c, scope))) continue;
      const answers = (t.answers || []).map((a) => {
        if (a.kind === 'expression') {
          const ast = parse(a.exprs[0], { decimalComma: false, names: new Set([...Object.keys(scope), ...(a.vars || [])]) });
          return { label: fill(a.label, scope), kind: 'expression', vars: a.vars?.length ? a.vars : ['x'], fn: (pt) => evaluate(ast, { ...scope, ...pt }), display: fill(a.display || '', scope), de };
        }
        const values = a.exprs.map((e) => calc(e, scope));
        if (values.some((v) => !Number.isFinite(v))) throw new Error('bad answer');
        const label = fill(a.label, scope); // labels may use the numbers too, e.g. f'({x0})
        return a.kind === 'set' ? { label, kind: 'set', values, de } : { label, kind: 'number', value: values[0], de };
      });
      if (!answers.length) return null;
      return {
        templateId: t.id,
        title: t.title,
        text: show(fill(t.text, scope)),
        hint: show(fill(t.hint, scope)),
        steps: (t.steps || []).map((s) => show(fill(s, scope))),
        answers,
        scope,
      };
    } catch { /* try new numbers */ }
  }
  return null;
}

export const usableTemplates = (lb) => (lb?.math?.templates || []).filter((t) => instantiate(t));

/** How to show the correct answer. */
export const answerText = (a) => (a.de ? localDecimals(answerTex(a), true) : answerTex(a));
// Labels are formulas ("x_1", "f'(x)") or words, often with the part in front ("b) Zeit in s"): words stay text.
function labelTex(label) {
  const [, part, name] = /^([a-z]\)\s*)?(.*)$/s.exec(label);
  const words = !/\\/.test(name) && /[a-zäöü]{3,}|\s\S*[a-zäöü]|[A-Z]{2}|[A-Z][a-z]?\d/i.test(name.replace(/\b(sin|cos|tan|log|lim)\b/g, ''));
  return (part ? `\\text{${part.trim()} }` : '') + (words ? wordsTex(name) : name);
}
// Words with a unit such as "p in 10^-30 C·m" or "I in kg·m²".
const UNIT_TEX = { '·': '\\cdot ', '°': '^\\circ ', '^': '\\wedge ' };
const wordsTex = (s) => (s.replace(/[²³]+/g, (m) => `^${[...m].map((c) => (c === '²' ? 2 : 3)).join('')}`).match(/\^-?\w+|[·°^]|[^·°^\s]*\s+|[^·°^\s]+/g) || []).map((w) => (/^\^./.test(w) ? `^{${w.slice(1)}}` : UNIT_TEX[w]
  || `\\text{${w.replace(/[_{}$%#&]/g, '\\$&')}}${/\s$/.test(w) ? '\\allowbreak ' : ''}`)).join(''); // a long label may break between words
// A simple fraction stays exact (with its decimal value), everything else is a decimal number.
function valueTex(v) {
  const short = fmt(v), exact = Math.abs(parseFloat(short) - v) <= 1e-9 * Math.max(1, Math.abs(v));
  const f = Math.abs(v - Math.round(v)) < 1e-9 ? null : toFraction(v, 100);
  if (!f) return [exact ? '=' : '\\approx', short];
  return ['=', `${fmt(v, { frac: true })}${exact && short.length < 7 ? ` = ${short}` : ` \\approx ${fmt(v, { decimals: 4 })}`}`];
}
function answerTex(a) {
  if (a.kind === 'number') { const [sign, v] = valueTex(a.value); return a.label ? `${labelTex(a.label)} ${/[≥≤<>]\s*$/.test(a.label) && sign === '=' ? '' : sign} ${v}` : `${sign === '=' ? '' : `${sign} `}${v}`; }
  if (a.kind === 'set') return `${a.label ? `${labelTex(a.label)} \\in ` : ''}\\{${a.values.map((v) => (toFraction(v, 100) ? fmt(v, { frac: true }) : fmt(v))).join(';\\ ')}\\}`;
  const part = /^[a-z]\)/.exec(a.label || '')?.[0], display = (a.display || '').replace(/^\$|\$$/g, '');
  return `${part && !display.startsWith(part) ? `\\text{${part} }` : ''}${display}`;
}
