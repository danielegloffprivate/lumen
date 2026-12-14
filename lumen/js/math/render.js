// Renders text with LaTeX math: $…$ inline, $$…$$ display (also \( \) and \[ \]). Uses the bundled KaTeX.
import katex from '../../vendor/katex/katex.mjs';

const MATH = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$[^$\n]+?(?<!\\)\$)/g;

export const hasMath = (text) => MATH.test(String(text ?? '')) && !(MATH.lastIndex = 0);

export function tex(src, display = false) {
  const span = document.createElement(display ? 'div' : 'span');
  span.className = display ? 'math-display' : 'math-inline';
  // htmlAndMathml: visual HTML plus hidden MathML, so screen readers can read formulas.
  span.innerHTML = katex.renderToString(src, { throwOnError: false, displayMode: display, strict: 'ignore', output: 'htmlAndMathml' });
  return span;
}

/** Split text into math and plain parts; plain parts go through `plain(text)` (e.g. **bold** handling). */
export function withMath(text, plain) {
  const frag = document.createDocumentFragment();
  const s = String(text ?? '');
  let last = 0;
  for (const m of s.matchAll(MATH)) {
    if (m.index > last) frag.append(plain(s.slice(last, m.index).replace(/\\\$/g, '$')));
    const raw = m[0];
    if (raw.startsWith('$$')) frag.append(tex(raw.slice(2, -2), true));
    else if (raw.startsWith('\\[')) frag.append(tex(raw.slice(2, -2), true));
    else if (raw.startsWith('\\(')) frag.append(tex(raw.slice(2, -2)));
    else frag.append(tex(raw.slice(1, -1)));
    last = m.index + raw.length;
  }
  if (last < s.length) frag.append(plain(s.slice(last).replace(/\\\$/g, '$')));
  return frag;
}
