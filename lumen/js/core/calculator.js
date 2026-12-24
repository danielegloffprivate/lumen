// The built-in calculator: docked at the bottom, so the exercise above it stays visible and usable.
// Own keys (the phone's keyboard stays away), degrees or radians, Ans, a history, and "Use" puts the result into the answer field.
// It opens from a small button: beside every field for a number, in the top bar where a block works with formulas, and in the menu.
import { h, vibrate } from './ui.js';
import { icon } from './icons.js';
import { openLayer } from './layers.js';
import { getBlock, getBlocks, getTrial } from './store.js';
import { parse, evaluate } from '../math/expr.js';

const HISTORY = 'lumen-calc', MODE = 'lumen-calc-rad';
const TRIG = { sin: 1, cos: 1, tan: 1 }, ARC = { asin: 1, acos: 1, atan: 1 };
// key: [shown on the key, shown in the line, typed text, spoken name]
const K = {
  sin: ['sin', 'sin(', 'sin('], cos: ['cos', 'cos(', 'cos('], tan: ['tan', 'tan(', 'tan('], ln: ['ln', 'ln(', 'ln('], log: ['log', 'log(', 'lg('],
  asin: ['sin⁻¹', 'sin⁻¹(', 'asin(', 'inverse sine'], acos: ['cos⁻¹', 'cos⁻¹(', 'acos(', 'inverse cosine'], atan: ['tan⁻¹', 'tan⁻¹(', 'atan(', 'inverse tangent'], exp: ['eˣ', 'e^(', 'e^(', 'e to the power'], ten: ['10ˣ', '10^(', '10^(', 'ten to the power'],
  sq: ['x²', '²', '^2', 'squared'], pow: ['xʸ', '^', '^', 'to the power'], cube: ['x³', '³', '^3', 'cubed'], sqrt: ['√', '√(', 'sqrt(', 'square root'], open: ['(', '(', '('], close: [')', ')', ')'],
  pi: ['π', 'π', ' pi ', 'pi'], e: ['e', 'e', ' e '], fact: ['n!', '!', '!', 'factorial'], ee: ['×10ˣ', '×10^', 'E', 'times ten to the power'],
  div: ['÷', ' ÷ ', '/', 'divided by'], mul: ['×', ' × ', '*', 'times'], sub: ['−', ' − ', '-', 'minus'], add: ['+', ' + ', '+', 'plus'], dot: [',', ',', '.', 'decimal comma'], ans: ['Ans', 'Ans', ' ans ', 'last result'],
};
for (let d = 0; d <= 9; d++) K[d] = [String(d), String(d), String(d)];
const SECOND = { sin: 'asin', cos: 'acos', tan: 'atan', ln: 'exp', log: 'ten', sq: 'cube', pi: 'e' };
const FUNCTIONS = ['2nd', 'sin', 'cos', 'tan', 'ln', 'log', 'sq', 'pow', 'sqrt', 'pi', 'left', 'right']; // folded away on low screens
const DIGITS = ['7', '8', '9', 'div', 'del', 'clear', '4', '5', '6', 'mul', 'open', 'close', '1', '2', '3', 'sub', 'ee', 'fact', '0', 'dot', 'ans', 'add', '='];
const AFTER_RESULT = new Set(['div', 'mul', 'sub', 'add', 'sq', 'cube', 'pow', 'fact', 'ee']); // these go on with the last result

/* ---------------- calculating ---------------- */
/** Value of a line of typed text. Degrees unless rad. Throws when it can't be read. */
export function compute(src, { ans = 0, rad = false } = {}) {
  let s = src.replace(/(\d+\.?\d*|\.\d+)E(-?\d+)/g, '($1*10^($2))'); // 6.63×10^-34 is one number, also after ÷
  s = s.replace(/\b(ans|pi|e)\s*E(-?\d+)/g, '($1*10^($2))').replace(/([)!]\s*)E(-?\d+)/g, '$1*10^($2)'); // Ans×10^3, (2)×10^3
  if (/E/.test(s)) throw new Error('incomplete');
  s += ')'.repeat(Math.max(0, (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length)); // brackets left open are closed at the end
  const value = (n) => {
    const kid = (x) => ({ t: 'num', v: value(x) });
    if (n.t === 'fn') {
      const [a] = n.args.map(value);
      if (TRIG[n.n]) {
        const x = rad ? a : ((a % 360) * Math.PI) / 180, tiny = 4e-16 * Math.max(1, Math.abs(x)); // what the computer can't tell from 0
        if (n.n === 'tan' && Math.abs(Math.cos(x)) < tiny) return NaN;
        const v = Math[n.n](x);
        return Math.abs(v) < tiny && Math.abs(x) > 0.1 ? 0 : v;
      }
      const v = evaluate({ ...n, args: n.args.map(kid) });
      return !rad && ARC[n.n] ? (v * 180) / Math.PI : v;
    }
    if (n.t === 'bin') return evaluate({ ...n, a: kid(n.a), b: kid(n.b) });
    if (n.t === 'neg' || n.t === 'fact') return evaluate({ ...n, a: kid(n.a) });
    return evaluate(n, { ans });
  };
  return value(parse(s, { decimalComma: false, names: new Set(['ans']) }));
}
const UP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
/** A result for reading: 0,30000000000000004 → 0,3 · 6.63e-34 → 6,63·10⁻³⁴ */
export function pretty(v) {
  if (!Number.isFinite(v)) return 'not possible';
  if (v === 0) return '0';
  const a = Math.abs(v), minus = (s) => s.replace('-', '−').replace('.', ',');
  if (a >= 1e10 || a < 1e-4) { const [m, e] = v.toExponential(9).split('e'); return `${minus(String(+m))}·10${[...String(+e)].map((c) => UP[c]).join('')}`; }
  const [i, d] = String(+v.toPrecision(11)).split('.');
  return minus(i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) + (d ? `,${d}` : '');
}
/** The same result for an answer field: 6.63*10^-34 */
const typed = (v, point) => { const a = Math.abs(v), [m, e] = v.toExponential(9).split('e'); const s = v !== 0 && (a >= 1e10 || a < 1e-4) ? `${+m}*10^${+e}` : String(+v.toPrecision(11)); return point ? s : s.replace('.', ','); };
/** 0,75 → "3/4" when it is a simple fraction, else '' */
export function asFraction(v) {
  v = +v.toPrecision(13);
  if (Number.isInteger(v) || Math.abs(v) > 1e5 || Math.abs(v) < 1e-3) return '';
  for (let d = 2; d <= 500; d++) { const n = v * d; if (Math.abs(n - Math.round(n)) < 1e-10 * Math.max(1, Math.abs(n))) return `${String(Math.round(n)).replace('-', '−')}/${d}`; }
  return '';
}

/* ---------------- the panel ---------------- */
let panel = null, field = null, back = null, release = null;
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
const fits = (el) => el?.isConnected && !el.disabled && !el.readOnly;

function build() {
  let line = [], at = 0, second = false, rad = read(MODE, false), past = read(HISTORY, []).filter((x) => Number.isFinite(x?.v) && Array.isArray(x.k) && x.k.every((k) => K[k])), ans = past.at(-1)?.v ?? 0, result = null, fresh = false;
  const list = h('div', { class: 'calc-past' }), now = h('div', { class: 'calc-line' }), out = h('div', { class: 'calc-out', 'aria-live': 'polite' });
  const screen = h('div', { class: 'calc-screen' }, list, now, out);
  const mode = h('button', { class: 'calc-small', onclick: () => { rad = !rad; write(MODE, rad); paint(); } });
  const use = h('button', { class: 'calc-small calc-use', onclick: insert }, 'Use result');
  const more = h('button', { class: 'calc-small calc-more', 'aria-pressed': 'false', 'aria-label': 'More keys: sin, cos, tan, ln, roots and powers', onclick: () => {
    const on = el.classList.toggle('all-keys');
    more.setAttribute('aria-pressed', String(on));
    fit();
  } }, 'sin √ π');
  const text = () => line.map((k) => K[k][2]).join('');
  const show = (ks) => ks.map((k, i) => (k === 'sub' && (!i || /^(open|div|mul|sub|add|pow|ee|sin|cos|tan|ln|log|a?sqrt|asin|acos|atan|exp|ten)$/.test(ks[i - 1])) ? '−' : K[k][1])).join(''); // a sign sits close to its number

  function paint() {
    mode.textContent = rad ? 'RAD' : 'DEG'; mode.setAttribute('aria-label', rad ? 'Angles in radians. Switch to degrees' : 'Angles in degrees. Switch to radians');
    now.replaceChildren(show(line.slice(0, at)), h('i', { class: 'calc-cursor' }), show(line.slice(at)));
    try { const v = line.length ? compute(text(), { ans, rad }) : null; result = Number.isFinite(v) ? v : null; } catch { result = null; }
    out.textContent = !line.length ? '' : result == null ? ' ' : `${fresh || line.length > 1 ? '= ' : ''}${pretty(result)}${asFraction(result) ? `  =  ${asFraction(result)}` : ''}`;
    out.classList.toggle('final', fresh);
    use.hidden = !fits(field);
    use.disabled = result == null && !past.length;
    pad.querySelectorAll('[data-k]').forEach((b) => { const k = second && SECOND[b.dataset.k] || b.dataset.k; if (K[k]) { b.textContent = K[k][0]; b.setAttribute('aria-label', K[k][3] || K[k][0]); } });
    pad.querySelector('[data-k="2nd"]').setAttribute('aria-pressed', second);
    const c = now.querySelector('.calc-cursor'); now.scrollLeft = Math.max(0, c.offsetLeft - now.clientWidth + 40);
  }
  function history() {
    list.replaceChildren(...past.map((p) => h('button', { class: 'calc-old', 'aria-label': `Use again: ${p.s} = ${pretty(p.v)}`, onclick: () => { line = [...p.k]; at = line.length; fresh = false; paint(); screen.scrollTop = screen.scrollHeight; } }, h('span', null, p.s), h('b', null, pretty(p.v)))));
    screen.scrollTop = screen.scrollHeight;
  }
  function press(k) {
    vibrate(6);
    if (k === '2nd') { second = !second; return paint(); }
    if (second && SECOND[k]) k = SECOND[k];
    if (k === '=') {
      if (!line.length || fresh) return;
      if (result == null) { let v; try { v = compute(text(), { ans, rad }); } catch { v = null; } 
        out.textContent = v == null ? 'Something is missing here' : Math.abs(v) === Infinity && !line.includes('div') ? 'Too large for the calculator' : 'Not possible (for example ÷ 0)';
        return;
      }
      ans = result; past = [...past, { s: show(line), k: line, v: result }].slice(-20);
      write(HISTORY, past); fresh = true; paint();
      return;
    }
    if (fresh && k !== 'left' && k !== 'right' && k !== 'del') { history(); line = AFTER_RESULT.has(k) ? ['ans'] : []; at = line.length; }
    fresh = false;
    if (k === 'clear') { line = []; at = 0; } else if (k === 'del') { if (at) line.splice(--at, 1); } else if (k === 'left') at = Math.max(0, at - 1); else if (k === 'right') at = Math.min(line.length, at + 1);
    else if (line.length < 120) { line.splice(at++, 0, k); if (second) second = false; }
    paint();
    screen.scrollTop = screen.scrollHeight;
  }
  function insert() {
    if (!fits(field)) return;
    const v = result ?? past.at(-1)?.v; if (v == null) return;
    const s = typed(v, field.type === 'number'), n = field.value.length;
    if (field.type === 'number') field.value = s;
    else { const a = field.selectionStart ?? n, b = field.selectionEnd ?? n; field.value = field.value.slice(0, a) + s + field.value.slice(b); try { field.setSelectionRange(a + s.length, a + s.length); } catch { /* not a text field */ } }
    field.dispatchEvent(new Event('input', { bubbles: true }));
    close();
    field.scrollIntoView({ block: 'center' });
  }
  const LABEL = { del: ['⌫', 'Delete'], clear: ['C', 'Clear'], left: ['◂', 'Cursor left'], right: ['▸', 'Cursor right'], '=': ['=', 'equals'], '2nd': ['2nd', 'Second functions'] };
  const key = (k) => h('button', { type: 'button', 'data-k': k, class: `calc-key ${/^\d$|^dot$/.test(k) ? 'digit' : ''} ${k === '=' ? 'equals' : ''}`, 'aria-label': LABEL[k]?.[1] || null, onpointerdown: (e) => e.preventDefault(), onclick: () => press(k) }, LABEL[k]?.[0] || K[k][0]);
  const pad = h('div', { class: 'calc-keys' }, h('div', { class: 'calc-pad calc-fn' }, FUNCTIONS.map(key)), h('div', { class: 'calc-pad' }, DIGITS.map(key)));
  const el = h('section', { class: 'calc', id: 'calculator', role: 'region', 'aria-label': 'Calculator', tabindex: '-1' },
    h('div', { class: 'calc-head' }, mode, more, use, h('span', { class: 'grow' }), h('button', { class: 'iconbtn', 'aria-label': 'Close calculator', onclick: () => close() }, icon('close'))), screen, pad);
  const KEYS = { '*': 'mul', '/': 'div', '-': 'sub', '+': 'add', ',': 'dot', '.': 'dot', '^': 'pow', '(': 'open', ')': 'close', '!': 'fact', Enter: '=', '=': '=', Backspace: 'del', Delete: 'clear', ArrowLeft: 'left', ArrowRight: 'right' };
  addEventListener('keydown', (e) => {
    // A focused button, link or key does its own work with Enter.
    if (e.key === 'Enter' && e.target.closest?.('button, a, summary, [role=button]')) return;
    if (el.hidden || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'Escape') return close();
    const k = /^\d$/.test(e.key) ? e.key : KEYS[e.key];
    if (k) { e.preventDefault(); press(k); }
  });
  return { el, start() { history(); paint(); screen.scrollTop = screen.scrollHeight; }, paint };
}

const buttons = () => document.querySelectorAll('[data-calc]');
const coarse = () => matchMedia('(pointer: coarse)').matches;
const isOpen = () => !!panel && !panel.el.hidden;

/** Tells the page how high the panel is and moves the answer field just above it, with its question over it. */
function fit() {
  if (!isOpen()) return;
  document.body.style.setProperty('--calc-h', `${panel.el.offsetHeight}px`);
  if (!fits(field)) return;
  const row = (field.closest('.math-row') || field).getBoundingClientRect(), top = innerHeight - panel.el.offsetHeight;
  // What is given stays pinned at the top; it must not cover the field and its question.
  const card = document.querySelector('.given.pinned'), pinned = card && getComputedStyle(card).position === 'sticky' ? Math.max(0, card.getBoundingClientRect().bottom) : 0;
  if (row.bottom > top - 12 || row.top < 8 + pinned) window.scrollBy(0, row.bottom - (top - 12));
}
export function open() {
  if (isOpen()) return;
  panel ||= build();
  back = document.activeElement;
  if (/^(INPUT|TEXTAREA)$/.test(back?.tagName)) back.blur(); // the phone's keyboard makes room
  if (!panel.el.isConnected) document.body.append(panel.el);
  if (!fits(field)) field = [...document.querySelectorAll('#app .math-input input')].find((x) => fits(x) && !x.value) || field; // opened from the top bar
  panel.el.hidden = false; document.body.classList.add('calc-open');
  release = openLayer(() => close()); // the phone's "back" closes it, and so does leaving the screen
  panel.start();
  buttons().forEach((b) => b.setAttribute('aria-expanded', 'true'));
  panel.el.focus({ preventScroll: true });
  fit();
}
export function close() {
  if (!isOpen()) return;
  const inside = panel.el.contains(document.activeElement);
  panel.el.hidden = true; document.body.classList.remove('calc-open');
  buttons().forEach((b) => b.setAttribute('aria-expanded', 'false'));
  release?.(); release = null;
  // Back to where you were, but don't let the phone's keyboard jump up.
  if (inside && back?.isConnected && !(coarse() && /^(INPUT|TEXTAREA)$/.test(back.tagName))) back.focus({ preventScroll: true });
}

/* ---------------- the button in the top bar ---------------- */
// Games that only ask for words and facts need no calculator, also in a maths block.
const NO_SUMS = /^(flashcards|match|order|cloze|truefalse|explain)$/;
/** Is something calculated on this screen? A field for a number brings its own button, so this is about blocks with formulas. */
async function calculates(hash) {
  const [, view, a, b] = hash.split('?')[0].split('/');
  if (view === 'trial') return (await getTrial(a))?.questions?.some((q) => /\$|berechne|rechne|\bbestimme/i.test(JSON.stringify(q)));
  const works = ({ math } = {}) => !!(math && (math.formulas?.length || math.templates?.length || math.workedExamples?.length));
  if (view === 'exam' && a === 'topic') return (await getBlocks(decodeURIComponent(b))).some(works);
  const id = view === 'exam' ? b : view === 'story' || (view === 'play' && !NO_SUMS.test(b)) ? a : null;
  return works(id && await getBlock(decodeURIComponent(id)) || {});
}
export function setupCalculator() {
  let wanted = false, planned = 0;
  const btn = h('button', { class: 'iconbtn calc-top', type: 'button', 'data-calc': '', 'aria-label': 'Calculator', 'aria-controls': 'calculator', 'aria-expanded': 'false', onpointerdown: (e) => e.preventDefault() }, icon('calculator', 20));
  const place = () => {
    planned = 0;
    const bar = wanted && document.querySelector('#app .topbar');
    if (!bar) return btn.remove();
    if (btn.parentNode !== bar) bar.insertBefore(btn, bar.querySelector('.intro-btn'));
  };
  const soon = () => { planned ||= requestAnimationFrame(place); };
  const check = async () => {
    const hash = location.hash;
    wanted = false; soon();
    const yes = await calculates(hash).catch(() => false);
    if (location.hash === hash) { wanted = yes; soon(); }
  };
  new MutationObserver(soon).observe(document.getElementById('app'), { childList: true, subtree: true });
  addEventListener('hashchange', check); check();
  addEventListener('resize', fit);
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-calc]');
    if (!b) return;
    if (isOpen()) return close();
    field = b.closest('.math-input')?.querySelector('input') || field;
    open();
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.matches?.('#app input:not([type]), #app input[type=text], #app input[type=number], #app textarea')) return;
    field = e.target;
    panel?.paint();
    if (isOpen() && coarse()) close(); // the keyboard needs the room
  });
}
export { open as openCalculator };
