// What a question asks for: how to round, in which unit, and its parts a), b), c).
import { calc, parse } from './expr.js';
import { formOf } from './form.js';
import { askedUnit } from './units.js';

/* ---------------- rounding ---------------- */
const NUM = { eine: 1, einer: 1, ein: 1, one: 1, une: 1, zwei: 2, two: 2, deux: 2, drei: 3, three: 3, trois: 3, vier: 4, four: 4, quatre: 4, 'fünf': 5, five: 5, cinq: 5, sechs: 6, six: 6 };
const N = `(\\d|${Object.keys(NUM).join('|')})`, num = (s) => NUM[s.toLowerCase()] ?? +s;
const SIG = new RegExp(`\\b${N} (?:signifikante\\w*|geltende\\w*|significant|chiffres significatifs)`, 'i');
const PLACES = new RegExp(`\\b${N} (?:Dezimal|Nachkomma|Kommastelle|Stellen? nach dem Komma|decimal|décimale)`, 'i');
const STELLEN = new RegExp(`\\b(?:auf|to) ${N} Stellen?\\b|[(,]\\s*${N} Stellen?\\)`, 'i');
const WHOLE = /\b(?:auf|to|à)\s+(?:(?:eine|die|the|a|l')\s*)?(?:nächste\s+|nearest\s+)?(?:ganze[nrs]?\b|Ganze\b|whole\b|entier|unité)|\b(?:ganze Zahl|whole number)\b[^.?!]*\brund|\brund\w*[^.?!]*\bganze[nr]? Zahl/i;

/** "Runde auf zwei Dezimalen" → { places: 2 }; "auf 3 signifikante Stellen" → { sig: 3 }; null when the text says nothing. */
export function askOf(text) {
  const s = String(text || '').replace(/\$\s*(\d)\s*\$/g, '$1');
  let m = SIG.exec(s);
  if (m) return { sig: num(m[1]) };
  m = PLACES.exec(s) || STELLEN.exec(s);
  if (m) return { places: num(m[1] || m[2]) };
  if (/\bauf (?:ganze )?Rappen\b|\bauf Hundertstel/i.test(s)) return { places: 2 };
  if (/\bauf Zehntel/i.test(s)) return { places: 1 };
  if (/\bauf Tausendstel/i.test(s)) return { places: 3 };
  return WHOLE.test(s) ? { places: 0 } : null;
}

/** The rule in words, for the line under an answer field. */
export function askText(ask) {
  if (ask?.fixed && ask.places == null) return '';
  if (ask?.sig) return `${ask.sig} significant figures`;
  if (ask?.places != null) return ask.places === 0 ? 'Round to a whole number' : `Round to ${ask.places} ${ask.places === 1 ? 'decimal' : 'decimals'}`;
  return `If you round: at least ${ask?.factor ? 4 : 3} significant figures`; // of a factor such as 1.035, the part behind the 1 counts
}

/** The stored result is `round(E, k)`: E is the exact one. null when nothing is rounded. */
export function unrounded(expr) {
  const m = /^\s*round\((.*)\)\s*$/.exec(expr);
  if (!m) return null;
  let depth = 0, cut = -1;
  for (let i = 0; i < m[1].length; i++) {
    if (m[1][i] === '(') depth++; else if (m[1][i] === ')') { if (--depth < 0) return null; } else if (m[1][i] === ',' && !depth) cut = i;
  }
  return cut < 0 ? { expr: m[1], places: '0' } : { expr: m[1].slice(0, cut), places: m[1].slice(cut + 1) };
}

/** "Zerlege $x^2 - 1$", "Berechne $(…) : (…)$": the expressions of the question. The same function, but not a result. */
function askedForms(text) {
  const math = [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1].split('=').at(-1));
  return math.filter((s) => /\) *: *\(/.test(s) || /\b(?:Zerlege|Faktorisiere|Vereinfache|Klammere|Multipliziere|factori[sz]e|simplify|expand)\b/i.test(text))
    .map((s) => s.replace(/\\(?:left|right|[,;! ])/g, '').replace(/\\cdot/g, '*').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\([a-z]+)/g, '$1'));
}

/** Everything the checker needs to know from the words of a question. */
export function detailsOf({ kind = 'number', label = '', display = '', text = '', rule = '', exact = null, places = null }) {
  if (kind === 'expression') return { asked: askedForms(text), plusC: /\bF\b|\\int/.test(label) || /Stammfunktion|unbestimmte|antiderivative|primitive/i.test(text) };
  let ask = askOf(label) || askOf(text) || askOf(rule);
  if (places != null) ask = { ...(ask || {}), places: ask?.sig ? undefined : places, fixed: true };
  if (exact != null) ask = { ...(ask || {}), exact };
  if (/faktor|factor/i.test(`${label} ${text}`)) ask = { ...(ask || {}), factor: true };
  if (/genau|exakt|Bruch|falls nötig|wenn nötig|mindestens/i.test(`${text} ${rule}`) && ask) ask.loose = true;
  const words = `${label} ${text}`;
  return { ask, unit: askedUnit({ label, display, text }), words, degrees: /\bGrad\b|°(?! ?C)|\\circ(?!\s*\}?\s*(?:\\text\{|\\mathrm\{)?\s*C)/.test(words) };
}

/** A stored task { kind, exprs, vars } with its question → something checkAnswer can check. */
export function specFrom(t, prompt = t.prompt || '') {
  if (t.kind === 'expression') {
    const vars = t.vars?.length ? t.vars : ['x'];
    return { kind: 'expression', vars: t.vars, fn: (pt) => calc(t.exprs[0], pt), form: formOf(prompt, parse(t.exprs[0], { decimalComma: false, names: new Set(vars) }), vars), ...detailsOf({ kind: 'expression', text: prompt }) };
  }
  const raw = t.kind === 'number' ? unrounded(t.exprs[0]) : null;
  const more = detailsOf({ text: prompt, ...(raw ? exactOf(raw, {}, prompt) : {}) });
  return t.kind === 'set' ? { kind: 'set', values: t.exprs.map((e) => calc(e)), ordered: !!t.ordered, ...more } : { kind: 'number', value: calc(t.exprs[0]), ...more };
}

const shown = (v, text) => new RegExp(`(?<![\\d.,])${String(Math.abs(v)).replace('.', '(?:[.,]|\\{,\\})')}(?![\\d]|[.,]\\d)`).test(text);
/** { places, exact }: exact is left out when rounding that very number is the task ("Runde 3,456 auf 2 Dezimalen"). */
export function exactOf(raw, scope, text) {
  try {
    const exact = calc(raw.expr, scope), places = calc(raw.places, scope);
    const lesson = shown(exact, text) || /sinnvolle\w* Genauigkeit|signifikant/i.test(text);
    return { places, exact: lesson || !Number.isFinite(exact) ? null : exact };
  } catch { return {}; }
}

/* ---------------- parts ---------------- */
const RULE = /\brund(?:e|en)\b|Dezimal|Nachkomma|signifikant|ungerundet|Resultate|Ergebnisse|round|decimals/i;
/**
 * Splits "Gegeben … a) … b) … Runde auf 2 Dezimalen." into { lead, parts: [{ key, text }], rule }. keys: the letters the answers carry.
 * null when the letters can't be found in the text; then it is shown as it is.
 */
export function splitParts(text, keys) {
  if (!keys.length || keys.some((k) => !k)) return null;
  const at = [];
  let from = 0;
  for (const k of keys) {
    // Not "aus a) und b)": a part starts the text, a sentence or a list entry. The first may follow a verb: "Bestimme a) …".
    const re = new RegExp(at.length ? `(?:[.?!:;,)$—–]\\s+|\\n|\\s)(?:(?:und|and|sowie)\\s+|(?<=[^\\p{L}\\s]\\s*))(?=${k}\\) )`
      : `(?:^|(?<!\\b(?:aus|in|von|bei|zu|nach|Teil|wie|Runde|und|[Gg]ib))\\s+)(?=${k}\\) )`, 'gu');
    re.lastIndex = at.length ? from + 1 : 0;
    const m = re.exec(text);
    if (!m) return null;
    at.push(m.index + m[0].length);
    from = m.index + m[0].length + 2;
  }
  // "… Bestimme a) die Masse, b) die Dichte": the verb goes with every part.
  const [, lead, verb] = /^((?:[\s\S]*[.?!:)])?)\s*([^.?!]*)$/.exec(text.slice(0, at[0]).trim()) || [];
  const parts = keys.map((key, i) => ({ key, text: `${verb && !/\$/.test(verb) ? `${verb} ` : ''}${text.slice(at[i] + 3, at[i + 1] ?? text.length).trim()}` }));
  // The rounding rule at the very end belongs to all parts.
  const last = parts.at(-1), rule = [];
  const cut = last.text.split(/(?<=[.?!)])\s+(?=\(?[A-ZÄÖÜ])/);
  const named = new RegExp(`\\b([${keys.join('')}])\\)`, 'g'), own = [];
  while (cut.length > 1 && RULE.test(cut.at(-1)) && !/\?/.test(cut.at(-1))) (new RegExp(named.source).test(cut.at(-1)) ? own : rule).unshift(cut.pop());
  last.text = cut.join(' ');
  // "Berechne a) x, b) y und c) z.": without the comma that led on to the next part
  parts.slice(0, -1).forEach((p) => { p.text = p.text.replace(/,?\s*(?:und|and)?$|[;,]$/, ''); });
  // "Gib c) und d) auf 2 Dezimalen an" belongs to c) and d).
  for (const s of own) {
    // "Runde a) und c) auf ganze Ohm, b) auf 2 Dezimalen": every part gets its own half.
    const halves = s.split(new RegExp(`[,;]\\s+(?=(?:und )?[${keys.join('')}]\\))`));
    // "a) bis c)" means b) too; "Alle Ergebnisse auf 2 Dezimalen, c) auf 3": the first half is for the parts without their own.
    const all = halves.map((x) => x.replace(/([a-e])\) bis ([a-e])\)/g, (_, a, z) => keys.filter((k) => k >= a && k <= z).map((k) => `${k})`).join(' ')));
    const whole = (x) => (/^\([^()]*$/.test(x) ? x.slice(1) : /^[^(]*\w\w\)$/.test(x) ? x.slice(0, -1) : x).replace(/(?<=\w)$/, '.'); // a half of "(… , …)"
    const common = all.length > 1 && !/[a-e]\)/.test(all[0]) ? halves.slice(0, 1) : [];
    parts.forEach((p) => { const mine = halves.filter((_, i) => all[i].includes(`${p.key})`)); const add = mine.length ? mine : common; if (add.length) p.text += ` ${whole(add.join(', '))}`; });
  }
  return { lead: verb && /\$/.test(verb) ? `${lead} ${verb}`.trim() : lead, parts, rule: rule.join(' ') };
}

/** Which solution steps belong to which part: by their letters, else by where a part's result turns up. → index of the part for every step */
export function stepsOfParts(steps, keys, results) {
  const out = steps.map(() => -1), marked = steps.map((s) => keys.indexOf(/^\W*(?:Zu |Bei )?([a-e])\)/.exec(s)?.[1]));
  if (marked.some((k) => k >= 0)) {
    let cur = 0;
    steps.forEach((_, i) => { if (marked[i] >= 0) cur = marked[i]; out[i] = cur; });
    // Every part that has a result needs its own mark, otherwise a step could give away a later one.
    if (keys.every((_, k) => out.includes(k))) return out;
  }
  let from = 0;
  for (let k = 0; k < keys.length; k++) {
    const end = steps.findIndex((s, i) => i >= from && results[k].some((r) => shown(r, s.replace(/\\,|\\ /g, ''))));
    if (end < 0) return null;
    for (let i = from; i <= end; i++) out[i] = k;
    from = end + 1;
  }
  for (let i = from; i < steps.length; i++) out[i] = keys.length - 1;
  return out;
}
