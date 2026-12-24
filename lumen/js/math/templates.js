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
import { calc, holds, fmt, parse, evaluate, toFraction, roundTo, numTex, groupTex, numbersMatch } from './expr.js';
import { detailsOf, exactOf, splitParts, stepsOfParts, unrounded } from './ask.js';
import { formOf } from './form.js';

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

/** better(body, scope): a closer value for a number that would be shown too coarsely (see closer), else null. */
export function fill(text, scope, better = null) {
  const str = String(text || '');
  return str.replace(/\{(=)?([^{}:]+?)(?::([+a-z.0-9]+))?\}/g, (whole, isExpr, body, spec, at) => {
    // \text{ m} is the unit metre, also when a parameter is called m.
    if (!isExpr && !spec && /\\(?:text|mathrm|operatorname)$/.test(str.slice(0, at))) return whole;
    const name = body.trim();
    let out;
    // Very small or large numbers: 3.4 \cdot 10^{-7} inside a formula, 3.4·10⁻⁷ in a sentence.
    const inMath = (str.slice(0, at).match(/(?<!\\)\$/g) || []).length % 2 === 1;
    if (isExpr) { try { out = format(calc(name, scope), spec); } catch { return whole; } }
    else if (!(name in scope)) return whole; // ordinary LaTeX braces like \frac{1}{2}
    else out = format(scope[name], spec);
    const more = /^(\.\d)?$/.test(spec || '') && better?.(name, parseFloat(out));
    if (more) out = fmt(more);
    if (/\de[+-]?\d/.test(out)) out = inMath ? numTex(out) : numTex(out).replace(/ \\cdot 10\^\{(-?\d+)\}/, (_, e) => `·10${[...e].map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('')}`);
    // In \frac{b}{T}, x^{n} or \sqrt{q} the braces are also LaTeX's: keep them, or
    // \frac{b}10500 would show as b/1 followed by 0500.
    return /(?:[}^_]|\\[a-zA-Z]+)$/.test(str.slice(0, at)) ? `{${out}}` : out;
  });
}

/** The explanation follows the rounding rule of the answer field: 0.89 for 0.89185 becomes 0.892, or the app would refuse its own result. */
const closer = (answers, derived, scope) => {
  const own = answers.filter((a) => a.kind === 'number' && !a.ask && a.value).map((a) => a.value);
  return !own.length ? null : (body, shown) => {
    const expr = derived.find((d) => d.name === body)?.expr || body, raw = unrounded(expr), exact = calc(raw ? raw.expr : body, scope);
    const v = own.find((x) => Math.abs(x - exact) <= 1e-9 * Math.abs(x));
    return v && !numbersMatch(String(shown), shown, v) ? +v.toPrecision(3) : null;
  };
};

const keyOf = (label) => /^([a-e])\)/.exec(label || '')?.[1] || '';

/**
 * Make one concrete exercise. Returns null if the template can't produce a valid one.
 * given: the numbers (scope) of an exercise that was open before; it comes back exactly as it was.
 * The exercise also carries its parts: { lead, parts: [{ key, text, answers: [index], steps }], rule } (see ask.js).
 */
export function instantiate(t, given = null) {
  const de = isGerman([t.text, t.hint, ...(t.steps || [])].join(' '));
  const show = (s) => { const g = String(s ?? '').replace(/(?<!\\)\$[^$\n]+?(?<!\\)\$/g, groupTex); return de ? localDecimals(g) : g; };
  for (let attempt = 0; attempt < (given ? 1 : 3000); attempt++) {
    try {
      const scope = {};
      for (const p of t.params || []) {
        const step = p.step > 0 ? p.step : 1;
        let v, guard = 0;
        do { v = r(p.min, p.max, step); } while ((p.exclude || []).some((x) => Math.abs(x - v) < 1e-9) && guard++ < 50);
        scope[p.name] = given && Number.isFinite(given[p.name]) ? given[p.name] : v;
      }
      for (const d of t.derived || []) scope[d.name] = calc(d.expr, scope);
      if (Object.values(scope).some((v) => !Number.isFinite(v))) continue;
      if (!(t.constraints || []).every((c) => holds(c, scope))) continue;
      const text = fill(t.text, scope), keys = [...new Set((t.answers || []).map((a) => keyOf(a.label)))];
      const split = keys[0] ? splitParts(text, keys) : null;
      const wordsFor = (a) => (split ? { text: split.parts.find((p) => p.key === keyOf(a.label)).text, rule: `${split.lead} ${split.rule}` } : { text });
      const answers = (t.answers || []).map((a) => {
        if (a.kind === 'expression') {
          const ast = parse(a.exprs[0], { decimalComma: false, names: new Set([...Object.keys(scope), ...(a.vars || [])]) });
          const vars = a.vars?.length ? a.vars : ['x'], words = wordsFor(a);
          return { label: fill(a.label, scope), kind: 'expression', vars, fn: (pt) => evaluate(ast, { ...scope, ...pt }), display: fill(a.display || '', scope), de, form: formOf(`${a.label} ${words.text}`, ast, vars, scope), ...detailsOf({ kind: 'expression', label: a.label, ...words }) };
        }
        const values = a.exprs.map((e) => calc(e, scope));
        if (values.some((v) => !Number.isFinite(v))) throw new Error('bad answer');
        const label = fill(a.label, scope); // labels may use the numbers too, e.g. f'({x0})
        const src = (t.derived || []).find((d) => d.name === a.exprs[0].trim())?.expr || a.exprs[0], raw = unrounded(src);
        const more = detailsOf({ label, display: a.display || '', ...wordsFor(a), ...(raw ? exactOf(raw, scope, text) : {}) });
        return a.kind === 'set' ? { label, kind: 'set', values, ordered: a.ordered || inOrder(label, text), de, ...more } : { label, kind: 'number', value: values[0], de, ...more };
      });
      if (!answers.length) return null;
      const better = closer(answers, t.derived || [], scope);
      const steps = (t.steps || []).map((s) => show(fill(s, scope, better)));
      return {
        templateId: t.id,
        title: t.title,
        text: show(text),
        ...partsOf(split, keys, answers, steps, show),
        hint: show(fill(t.hint, scope)),
        steps,
        answers,
        scope,
      };
    } catch { /* try new numbers */ }
  }
  return null;
}

/** Values that belong to a first and a second place ("C₁ und C₂"): then the order counts. */
const inOrder = (label, text) => /[₁1]\S*\s*(?:und|,|;)\s*\S*[₂2]/.test(label) && !/Lösung|Nullstelle/i.test(label)
  || /\bwelche\w* \S+ in der ersten\b.*\bin der zweiten\b/i.test(text) || /Gib \$?C_?\{?[₁1]\}?\$? und \$?C_?\{?[₂2]\}?\$? an/.test(text);

function partsOf(split, keys, answers, steps, show) {
  const results = keys.map((k) => answers.filter((a) => keyOf(a.label) === k).flatMap((a) => (a.kind === 'expression' ? [] : a.values || [a.value])
    .flatMap((v) => [v, roundTo(v, 2), roundTo(v, 3), roundTo(v, 1), roundTo(v, 4), roundTo(v, 0)])));
  const owner = keys.length > 1 ? stepsOfParts(steps, keys, results) : steps.map(() => 0);
  return {
    lead: split ? show(split.lead) : null,
    rule: split ? show(split.rule) : '',
    // Without letters in the text: one part with every field.
    parts: (split || keys.length > 1 ? keys : ['']).map((key, k) => ({
      key, text: split ? show(split.parts[k].text) : '',
      answers: answers.map((a, i) => (keys.length < 2 || keyOf(a.label) === key ? i : -1)).filter((i) => i >= 0),
      steps: owner ? steps.filter((_, i) => owner[i] === k) : [],
    })),
  };
}

// Trying out every template of a block costs time, and the answer never changes.
const usable = new WeakMap();
export function usableTemplates(lb) {
  const list = lb?.math?.templates;
  if (!list) return [];
  if (!usable.has(list)) usable.set(list, list.filter((t) => instantiate(t)));
  return usable.get(list);
}

/** How to show the correct answer. */
export const answerText = (a) => { const s = groupTex(answerTex(a)); return a.de ? localDecimals(s, true) : s; };
// Labels are formulas ("x_1", "f'(x)") or words, often with the part in front ("b) Zeit in s"): words stay text.
function labelTex(label) {
  const [, part, name] = /^([a-z]\)\s*)?(.*)$/s.exec(label);
  const words = !/\\/.test(name) && /[a-zäöü]{3,}|\s\S*[a-zäöü]|[A-Z]{2}|[A-Z][a-z]?\d/i.test(name.replace(/\b(sin|cos|tan|log|lim)\b/g, ''));
  return (part ? `\\text{${part.trim()} }` : '') + (words ? wordsTex(name) : name);
}
// Words with a unit such as "p in 10^-30 C·m" or "I in kg·m²".
const UNIT_TEX = { '·': '\\cdot ', '°': '^\\circ ', '^': '\\wedge ' };
const wordsTex = (s) => (s.replace(/⁻?[⁰¹²³⁴-⁹]+(?![⁰¹²³⁴-⁹⁺⁻])/g, (m) => `^${[...m].map((c) => (c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join('')}`).match(/\^-?\w+|[·°^]|[^·°^\s]*\s+|[^·°^\s]+/g) || []).map((w) => (/^\^./.test(w) ? `^{${w.slice(1)}}` : UNIT_TEX[w]
  || `\\text{${w.replace(/[_{}$%#&]/g, '\\$&')}}${/\s$/.test(w) ? '\\allowbreak ' : ''}`)).join(''); // a long label may break between words
// A simple fraction stays exact (with its decimal value), everything else is a decimal number.
function valueTex(v, ask) {
  const short = numTex(fmt(v)), exact = Math.abs(parseFloat(fmt(v)) - v) <= 1e-9 * Math.max(Math.abs(v), 1e-300);
  if (Math.abs(v) >= 1e4 && exact && !/\\/.test(short)) return ['=', short];
  const f = Math.abs(v - Math.round(v)) < 1e-9 ? null : toFraction(v, 100);
  const p = ask?.places;
  // The rounding the task asks for is shown, not six figures.
  if (p > 0 && !exact && roundTo(v, p)) return ['\\approx', roundTo(v, p).toFixed(p)];
  if (!f) return [exact ? '=' : '\\approx', short];
  return ['=', `${fmt(v, { frac: true })}${exact && short.length < 7 ? ` = ${short}` : ` \\approx ${fmt(v, { decimals: 4 })}`}`];
}
function answerTex(a) {
  if (a.kind === 'number') { const [sign, v] = valueTex(a.value, a.ask); return a.label ? `${labelTex(a.label)} ${/[≥≤<>]\s*$/.test(a.label) && sign === '=' ? '' : sign} ${v}` : `${sign === '=' ? '' : `${sign} `}${v}`; }
  if (a.kind === 'set') return `${a.label ? `${labelTex(a.label)} \\in ` : ''}\\{${a.values.map((v) => (toFraction(v, 100) ? fmt(v, { frac: true }) : a.ask?.places > 0 ? roundTo(v, a.ask.places).toFixed(a.ask.places) : numTex(fmt(v)))).join(';\\ ')}\\}`;
  const part = /^[a-z]\)/.exec(a.label || '')?.[0], display = (a.display || '').replace(/^\$|\$$/g, '');
  return `${part && !display.startsWith(part) ? `\\text{${part} }` : ''}${display}`;
}
