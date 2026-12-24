// German texts write decimals with a comma: 2,5 — and $2{,}5$ inside formulas (LaTeX would add a space after a bare
// comma). Exercises are computed with points, so their numbers are turned around just before they are shown.
const NUMBER = /(?<![\d.])(\d+)\.(\d+)(?!\d|\.\d)/g;
const MATH = /(\$\$[\s\S]+?\$\$|(?<!\\)\$[^$\n]+?(?<!\\)\$)/;

/** Decimal points → commas. allMath: the whole string is LaTeX (no $ around it). */
export function localDecimals(text, allMath = false) {
  const s = String(text ?? '');
  if (allMath) return s.replace(NUMBER, '$1{,}$2');
  return s.split(MATH).map((part, i) => part.replace(NUMBER, i % 2 ? '$1{,}$2' : '$1,$2')).join('');
}

/** The language of a piece of lesson text, for the lang attribute (reading aloud, hyphenation). German unless it clearly isn't. */
export const langOf = (text) => {
  const s = String(text || '').replace(MATH, ' ');
  if (isGerman(s)) return 'de';
  const count = (re) => (s.match(re) || []).length;
  const fr = count(/\b(le|la|les|des|une?|est|et|dans|que|qui|du|au|il|elle|nous|vous|ne|pas)\b|[éèêçà]/gi);
  const en = count(/\b(the|is|are|of|and|to|in|what|which|you|it|with|was|for|that)\b/gi);
  return Math.max(fr, en) < 2 ? 'de' : fr > en ? 'fr' : 'en';
};

/** Is this learning text German? (Your own material can be in any language.) */
export const isGerman = (text) => /[äöü]|\b(und|ist|der|das|den|dem|eine?|auf|im|um|zu|bei|mit|wie|für|von|gilt|also|sind|[Ww]elche[rsn]?|[Rr]echne|[Bb]erechne|[Bb]estimme|[Gg]ib|[Ss]chreibe?|[Ww]andle)\b/.test(String(text || ''));
