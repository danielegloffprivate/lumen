// Renders text with LaTeX math: $…$ inline, $$…$$ display (also \( \) and \[ \]). Uses the bundled KaTeX.
import katex from '../../vendor/katex/katex.mjs';

const MATH = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$[^$\n]+?(?<!\\)\$)/g;

export const hasMath = (text) => MATH.test(String(text ?? '')) && !(MATH.lastIndex = 0);

// Repairs for LaTeX that KaTeX can't parse as written (seen in real packs):
//   control characters from JSON escapes (\vec saved as "\v" + "ec", \times as a tab + "imes", …),
//   a superscript on a space (50\,^\circ C → 50\,{}^\circ C), "·" inside \text{}, and a cloze gap ___ inside
//   a formula (shown as an empty box).
const CTRL = { '\v': '\\v', '\t': '\\t', '\f': '\\f', '\b': '\\b', '\r': '\\r' };
export function fixTex(src) {
  return String(src ?? '')
    .replace(/[\v\t\f\b\r]/g, (c) => CTRL[c])
    .replace(/___+/g, '\\boxed{\\,?\\,}')
    .replace(/(\\[,;:! ]|\\q?quad)\s*(?=[\^_])/g, '$1{}')
    .replace(/\\text\{([^{}]*)\}/g, (m, t) => (t.includes('·') ? `\\text{${t.replace(/·/g, '}\\cdot\\text{')}}` : m));
}

export function tex(src, display = false) {
  const span = document.createElement(display ? 'div' : 'span');
  span.className = display ? 'math-display' : 'math-inline';
  // htmlAndMathml: visual HTML plus hidden MathML, so screen readers can read formulas.
  const opts = { throwOnError: true, displayMode: display, strict: 'ignore', output: 'htmlAndMathml' };
  try { span.innerHTML = katex.renderToString(fixTex(src), opts); }
  catch {
    // Still not valid LaTeX: show it as plain, readable text instead of KaTeX's red error.
    span.textContent = String(src ?? '').replace(/\\,|\\;|\\!/g, ' ').replace(/\\(?:mathrm|text|operatorname)\{([^{}]*)\}/g, '$1').replace(/[{}]/g, '');
  }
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
