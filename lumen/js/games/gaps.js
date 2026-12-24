// The choices of a gap question. No imports, so that the game, the exams and the memory questions can all use it.
// Wrong options come from the other gaps and terms of the block. A term list often holds the answer once more in another
// dress ("Joule (J)", "Geschwindigkeit $v$", "Aldosen" for "Aldose"): such a twin is never offered as a wrong option.

const ARTICLE = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|the|an?|le|la|les|une?|du|des)\s+(?=\S)/;
const ENDING = new Set(['', 'e', 'en', 'n', 'er', 'ern', 'em', 'es', 's', 'nen', 'se', 'sen', 'ses', 'ne']);
const texOf = (s) => s.replace(/\\(?:mathrm|text|operatorname|mathbf|left|right|displaystyle)(?![a-z])|\\[,;!:]|\\q?quad/g, '').replace(/[{}\s$]/g, '');

/** One way of writing: capitals, umlaut spellings, ss/ß, hyphens, digit groups and a leading article don't matter. */
export const fold = (s) => String(s ?? '').toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
  .replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/^l['’]/, '').replace(/(?<=\d)[\s'’\u00a0\u202f](?=\d{3}(?!\d))/g, '').replace(/(?<=\d),(?=\d)/g, '.')
  .replace(/[−–‑]/g, '-').replace(/(?<=[^\s-])-|-(?!\d)/g, ' ').replace(/['’](?!\()|[«»„“”"*,;:!?]/g, '').replace(/\.(?!\d)/g, '').replace(/\s+/g, ' ').trim().replace(ARTICLE, '');

/** Every name a text goes by: without formulas and brackets, what stands in brackets, and the formulas themselves. */
function namesOf(text) {
  const s = String(text ?? ''), out = new Set();
  const inside = [...s.matchAll(/[([]([^()[\]]+)[)\]]/g)].map((m) => m[1]), math = [...s.matchAll(/\$([^$]+)\$/g)].map((m) => texOf(m[1]));
  const bare = s.replace(/\$[^$]*\$/g, ' ');
  // "f(x)" is one name, "Joule (J)" are two
  const main = /\s[([]/.test(bare) ? bare.replace(/\s[([][^()[\]]*[)\]]/g, ' ') : bare;
  [main, ...(/\s[([]/.test(bare) ? inside.filter((x) => !x.includes('$')) : []), ...main.split(/\s+(?:\/|=|oder|or|ou|bzw\.)\s+/)].forEach((x) => out.add(fold(x)));
  math.forEach((x) => out.add(`$${x}`));
  if (/^[\w.,+\-−^=/ ]{1,12}$/.test(s) && !/[a-z]{4}/i.test(s)) out.add(`$${texOf(s)}`); // "v" and "$v$"
  out.delete(''); out.delete('$');
  return out;
}

/** "Aldose" and "Aldosen", "reelle Zahl" and "reellen Zahlen": the same word with another ending. */
function sameStem(a, b) {
  const x = a.split(' '), y = b.split(' ');
  return x.length === y.length && x.every((w, i) => {
    const v = y[i];
    if (w === v) return true;
    if (/[\d$]/.test(w + v)) return false;
    const p = w.replace(/([aou])e/g, '$1'), q = v.replace(/([aou])e/g, '$1'); // Satz, Sätze
    let n = 0;
    while (n < p.length && p[n] === q[n]) n++;
    return n >= 4 && ENDING.has(p.slice(n)) && ENDING.has(q.slice(n));
  });
}
/** "Faraday" and "Michael Faraday", "Energie" and "kinetische Energie": both could stand in the gap. */
function partOf(a, b) {
  const [x, y] = [a.split(' '), b.split(' ')].sort((p, q) => p.length - q.length);
  return x.length < y.length && x.join('').length >= 4 && x.every((w) => y.some((v) => sameStem(w, v)));
}

/** Could both texts be right in the same gap, because they mean the same? */
export function sameMeaning(a, b) {
  const A = namesOf(a), B = namesOf(b);
  for (const x of A) for (const y of B) if (x === y || (!/^\$/.test(x + y) && (sameStem(x, y) || partOf(x, y)))) return true;
  return false;
}

const kind = (s) => (/^[\s\d.,'’%−+-]+$/.test(s.replace(/\$/g, '')) ? 'number' : /^\$[^$]+\$$/.test(s.trim()) ? 'formula' : 'word');
const mix = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

/**
 * Wrong options for one gap of a block: at most `n`, none of them the same as the answer or as each other.
 * Options of the same kind (number, formula, word) come first, so that the answer doesn't stand out.
 */
export function wrongOptions(lb, answer, n = 3) {
  const pool = [...(lb.cloze || []).map((c) => c.answer), ...(lb.terms || []).map((t) => t.term)], k = kind(answer), out = [];
  const list = mix([...new Set(pool)]);
  for (const x of [...list.filter((y) => kind(y) === k), ...list.filter((y) => kind(y) !== k)]) {
    if (out.length >= n) break;
    if (![answer, ...out].some((y) => sameMeaning(x, y))) out.push(x);
  }
  return out;
}
