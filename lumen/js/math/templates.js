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
import { calc, holds, fmt, parse, evaluate } from './expr.js';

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
  return String(text || '').replace(/\{(=)?([^{}:]+?)(?::([+a-z.0-9]+))?\}/g, (whole, isExpr, body, spec) => {
    const name = body.trim();
    if (isExpr) { try { return format(calc(name, scope), spec); } catch { return whole; } }
    if (!(name in scope)) return whole; // ordinary LaTeX braces like \frac{1}{2}
    return format(scope[name], spec);
  });
}

/** Make one concrete exercise. Returns null if the template can't produce a valid one. */
export function instantiate(t) {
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
          return { label: a.label, kind: 'expression', vars: a.vars?.length ? a.vars : ['x'], fn: (pt) => evaluate(ast, { ...scope, ...pt }), display: fill(a.display || '', scope) };
        }
        const values = a.exprs.map((e) => calc(e, scope));
        if (values.some((v) => !Number.isFinite(v))) throw new Error('bad answer');
        return a.kind === 'set' ? { label: a.label, kind: 'set', values } : { label: a.label, kind: 'number', value: values[0] };
      });
      if (!answers.length) return null;
      return {
        templateId: t.id,
        title: t.title,
        text: fill(t.text, scope),
        hint: fill(t.hint, scope),
        steps: (t.steps || []).map((s) => fill(s, scope)),
        answers,
        scope,
      };
    } catch { /* try new numbers */ }
  }
  return null;
}

export const usableTemplates = (lb) => (lb?.math?.templates || []).filter((t) => instantiate(t));

/** How to show the correct answer. */
export function answerText(a) {
  if (a.kind === 'number') return `${a.label ? `${a.label} = ` : ''}${fmt(a.value, { frac: true })}`;
  if (a.kind === 'set') return `${a.label ? `${a.label} \\in ` : ''}\\{${a.values.map((v) => fmt(v, { frac: true })).join(';\\ ')}\\}`;
  return a.display || '';
}
