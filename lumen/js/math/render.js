// Renders text with LaTeX math: $…$ inline, $$…$$ display (also \( \) and \[ \]). Uses the bundled KaTeX.
import { speakTex } from './speak.js';

// KaTeX (77 KB) is loaded with the first formula, not with the app. mathReady() → loaded.
let katex = null, katexP = null;
export const mathReady = () => (katexP ||= import('../../vendor/katex/katex.mjs').then((m) => { katex = m.default; }).catch((e) => { katexP = null; throw e; }));

const MATH = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$[^$\n]+?(?<!\\)\$)/g;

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

/** Readable text for LaTeX that can't be drawn (not valid, or KaTeX isn't there yet). */
const plainTex = (src) => String(src ?? '').replace(/\\,|\\;|\\!/g, ' ').replace(/\\(?:mathrm|text|operatorname)\{([^{}]*)\}/g, '$1')
  .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\cdot\b/g, '·').replace(/\\approx\b/g, '≈').replace(/\\(?:left|right)\b/g, '').replace(/[{}]/g, '');

function draw(span, src, display) {
  // htmlAndMathml: visual HTML plus hidden MathML, so screen readers can read formulas.
  const opts = { throwOnError: true, displayMode: display, strict: 'ignore', trust: false, output: 'htmlAndMathml' };
  try { span.innerHTML = katex.renderToString(fixTex(src), opts); } catch { span.textContent = plainTex(src); return; }
  // A short equation stays on one line instead of breaking after "+" or "=".
  if (!display && (span.querySelector?.('.katex-html')?.textContent.length || 99) <= 18) span.classList.add('short');
}

// Formulas that were asked for before KaTeX was there. They are drawn in the same place as soon as it is, also after a failed try.
let waiting = [];
function drawWaiting() {
  const list = waiting;
  waiting = [];
  list.forEach(([span, src, display]) => draw(span, src, display));
  if (list.length) window.dispatchEvent(new Event('mathdrawn')); // sizes have changed
}
function later(...job) {
  waiting.push(job);
  if (waiting.length === 1) load();
}
const load = () => mathReady().then(drawWaiting, () => { if (typeof window !== 'undefined') setTimeout(load, 3000); });
if (typeof window !== 'undefined') window.addEventListener?.('online', () => { if (waiting.length) load(); });

export function tex(src, display = false) {
  const span = document.createElement(display ? 'div' : 'span');
  span.className = display ? 'math-display' : 'math-inline';
  // A button that is only a formula has no name of its own: the browser leaves MathML out. css/app.css reads this one instead.
  if (span.dataset) span.dataset.say = speakTex(src);
  if (katex) draw(span, src, display);
  else { span.textContent = plainTex(src); later(span, src, display); }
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
