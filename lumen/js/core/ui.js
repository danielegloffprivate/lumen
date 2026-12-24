// Small DOM helpers. No framework — keeps the app tiny and fully offline.
import { withMath } from '../math/render.js';
import { icon } from './icons.js';
import { holdButton } from './motion.js';
import { openLayer } from './layers.js';

// Lumen shows no emojis. Our own labels have none; topics and packs may still carry some in their text.
const EMOJI = /(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}(?=\uFE0F)|[\u{1F000}-\u{1FAFF}])[\uFE0F\u200D\p{Emoji_Presentation}\p{Emoji_Modifier}]*\s?/gu;
export const plain = (t) => String(t ?? '').replace(EMOJI, '');

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(plain(c)));
  }
  return el;
}

// Safe "rich text": **bold**, *italics* and LaTeX math ($…$, $$…$$). Never injects user HTML.
const textNode = (t) => document.createTextNode(plain(t));
export function rich(text) {
  const frag = document.createDocumentFragment();
  // Italics need a word right inside the asterisks and none right outside, so 2*x*3 stays as it is. Formulas come first: x^{*2} is no italics.
  String(text ?? '').split(/(\$\$[^$]+\$\$|\$[^$\n]+\$|\*\*[^*]+\*\*|(?<![\p{L}\p{N}*)])\*(?=[^\s*])[^*$\n]*[^\s*$]\*(?![\p{L}\p{N}*(]))/gu).forEach((part) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) frag.append(h('strong', null, withMath(part.slice(2, -2), textNode)));
    else if (/^\*[^*]+\*$/.test(part)) frag.append(h('em', null, textNode(part.slice(1, -1))));
    else if (part) {
      // The full stop after a short formula stays on its line: browsers may break there, and the stop would open the next line
      const formula = frag.lastChild, stop = part.match(/^[.,;:!?)»]+/)?.[0];
      if (stop && formula?.className === 'math-inline' && formula.dataset.short) {
        const keep = h('span', { class: 'nowrap' });
        formula.replaceWith(keep);
        keep.append(formula, textNode(stop));
        part = part.slice(stop.length);
      }
      if (part) frag.append(withMath(part, textNode));
      if (/^\$[^$]{1,30}\$$/.test(part) && frag.lastChild?.dataset) frag.lastChild.dataset.short = '1';
    }
  });
  return frag;
}

export function paragraphs(list, cls = 'prose') {
  return h('div', { class: cls }, (Array.isArray(list) ? list : String(list || '').split(/\n{2,}/)).map((p) => h('p', null, rich(p))));
}

/** Names the browser tab, the history and the page for screen readers. The router takes the screen's h1 when a view says nothing. */
let named = false;
export function setTitle(text) { named = true; document.title = text ? `${plain(text)} · Lumen` : 'Lumen'; }
/** Router only: was the title set since the last reset? titleWasSet(false) resets. */
export const titleWasSet = (reset) => { if (reset === false) named = false; return named; };

let ids = 0;
const newId = (what) => `${what}-${++ids}`;
/** Text only screen readers hear. */
export const srOnly = (text) => h('span', { class: 'sr-only' }, text);

/**
 * The head of a screen. The title is always shown in full: long ones get their own line under the buttons.
 * back: where "Back" leads when Lumen was opened right here; otherwise it goes to where you came from. null = a main page with the menu.
 * right: a chip (goes under the title) or a button. sub: a quiet line under the title.
 */
export function topbar(title, { back = '#/', right = null, sub = null } = {}) {
  const chip = right?.classList?.contains('chip') ? right : null;
  const long = String(title?.textContent ?? title ?? '').length > 22;
  return h('div', { class: `topbar ${long && back ? 'long' : ''}` },
    back ? h('a', { class: 'iconbtn', href: back, 'data-back': '', 'aria-label': 'Back' }, icon('back')) : menuButton(),
    h('div', { class: 'topbar-title' }, h('h1', null, title), chip, sub ? h('div', { class: 'small muted' }, sub) : null),
    chip ? null : right,
    back ? menuButton() : null);
}
/** X of a game, story or exam: closes to where you came from. */
export const closeButton = (fallback = '#/', label = 'Close') =>
  h('a', { class: 'iconbtn', href: fallback, 'data-back': '', 'aria-label': label }, icon('close'));

/** Opens the sidebar (see sidebar.js). Main pages show it where other pages have "Back"; those have it on the right. */
export const menuButton = () =>
  h('button', { class: 'iconbtn', 'aria-label': 'Open menu', 'aria-controls': 'sidebar', 'aria-expanded': 'false', 'data-menu': '' }, icon('menu'));

/** A label right above its field, tied together for screen readers. hint = a quiet line; field.error('…') shows an error that stays. */
export function field(label, input, { hint = null, error = null } = {}) {
  const box = input.matches?.('input, select, textarea') ? input : input.querySelector?.('input, select, textarea') || input;
  box.id ||= newId('field');
  const hintEl = hint ? h('div', { class: 'field-hint', id: newId('hint') }, hint) : null;
  const err = h('div', { class: 'field-error', id: newId('error'), role: 'alert' });
  const el = h('div', { class: 'field' }, h('label', { for: box.id }, label), hintEl, input, err);
  el.error = (text) => {
    err.replaceChildren(...(text ? [icon('alert', 18), h('span', null, text)] : []));
    if (text) box.setAttribute('aria-invalid', 'true'); else box.removeAttribute('aria-invalid');
    const about = [hintEl?.id, text ? err.id : null].filter(Boolean).join(' ');
    if (about) box.setAttribute('aria-describedby', about); else box.removeAttribute('aria-describedby');
    if (text && el.isConnected) box.focus();
  };
  el.error(error);
  return el;
}

/** An on/off switch in a row you can tap anywhere. onchange(checked, event) */
export function switchRow(label, { checked = false, hint = null, onchange, disabled = false } = {}) {
  const box = h('input', { class: 'switch', type: 'checkbox', role: 'switch', checked, disabled, id: newId('switch'), onchange: (e) => onchange?.(box.checked, e) });
  const note = hint ? h('span', { class: 'field-hint', id: newId('hint') }, hint) : null;
  if (note) box.setAttribute('aria-describedby', note.id);
  return h('label', { class: 'switch-row', for: box.id }, h('span', { class: 'grow' }, h('span', { class: 'switch-label' }, label), note), box);
}

/** A small fold-out: one line with an arrow. For whole sections use panel(). */
export function fold(title, { open = false } = {}, ...content) {
  return h('details', { class: 'fold', open }, h('summary', null, h('span', { class: 'grow' }, title), icon('down', 20)), h('div', { class: 'fold-body' }, content));
}

/** A field that folds open and shut, and remembers which. `summary` = a short line shown under the title. */
export function panel(id, title, { open = true, summary = null } = {}, ...content) {
  const key = `lumen-panel:${id}`;
  let saved = null;
  try { saved = localStorage.getItem(key); } catch { /* storage blocked */ }
  const el = h('details', { class: 'panel', id: `panel-${id}`, open: saved == null ? open : saved === '1' },
    h('summary', null, h('div', { class: 'grow' }, h('h2', null, title), summary ? h('div', { class: 'small muted' }, summary) : null), icon('down', 20)),
    h('div', { class: 'panel-body' }, content));
  // Only a tap is remembered, not a panel opened by a link.
  el.firstChild.addEventListener('click', () => { el.classList.add('used'); try { localStorage.setItem(key, el.open ? '0' : '1'); } catch { /* storage blocked */ } });
  return el;
}

/** Two-letter mark for a subject, like in the periodic table. */
const MARKS = { Geschichte: 'Gs', Geographie: 'Gg', 'Bildnerisches Gestalten': 'BG', 'Wirtschaft und Recht': 'WR', 'Biologie und Chemie': 'BC', 'Physik und Anwendungen der Mathematik': 'PA', 'Anwendungen der Mathematik': 'AM', 'Philosophie und Pädagogik/Psychologie': 'PP', 'Pädagogik/Psychologie': 'PP' };
export const mark = (subject) => h('span', { class: 'mark', 'aria-hidden': 'true' }, MARKS[subject.name] || subject.name.slice(0, 2));

export function bar(pct, cls = '') {
  const share = Math.round(Math.max(0, Math.min(1, pct || 0)) * 100);
  return h('div', { class: `bar ${cls}` }, h('i', { style: { width: `${share}%` } }));
}

/** Segments for the steps of a round. With many steps they become one bar, so nothing gets too thin to see. */
export function dots(total, done, current = -1) {
  const label = current >= 0 ? `Step ${Math.min(current + 1, total)} of ${total}` : `${done} of ${total} done`;
  if (total > 30) { const el = bar(done / total); el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); return el; }
  return h('div', { class: 'dots', role: 'img', 'aria-label': label }, Array.from({ length: total }, (_, i) =>
    h('i', { class: i === current ? 'cur' : i < done ? 'on' : '' })));
}

/**
 * "Where am I in this round", the same everywhere: segments and "2 of 8" on the right, under the title.
 * i counts from 0. done = finished steps if that is not i (i + 1 once this one is answered). extra = one more element, e.g. a clock.
 */
export function progressSteps(i, n, { done = i, unit = 'Question', extra = null } = {}) {
  const segments = dots(n, done, done > i ? -1 : i);
  segments.setAttribute('aria-hidden', 'true');
  return h('div', { class: 'progress-steps' }, segments, extra,
    h('span', { class: 'num' }, srOnly(`${unit} `), `${Math.min(i + 1, n)} of ${n}`));
}

/**
 * A short message at the bottom. Errors stay until they are closed, everything else as long as it takes to read.
 * action = { label, onclick } adds a button (e.g. "Undo") and keeps the message for 10 seconds.
 */
export function toast(msg, kind = '', action = null) {
  const box = document.getElementById('toasts');
  const bad = kind === 'bad', text = plain(msg);
  [...box.children].forEach((x) => { if (x.dataset.text === text || (!bad && !x.classList.contains('bad') && !x.querySelector('.toast-act'))) x.remove(); });
  const el = h('div', { class: `toast ${kind}`, role: bad ? 'alert' : null, 'data-text': text },
    bad ? icon('alert', 20) : kind === 'good' ? icon('check', 20) : null,
    h('span', { class: 'grow' }, text));
  const drop = () => el.remove();
  if (action) el.append(h('button', { class: 'toast-act', onclick: () => { drop(); action.onclick(); } }, action.label));
  if (bad) el.append(h('button', { class: 'toast-x', 'aria-label': 'Close message', onclick: drop }, icon('close', 18)));
  el.addEventListener('click', (e) => { if (!e.target.closest('button')) drop(); });
  box.append(el);
  if (bad) return el;
  // The time starts again when the message is touched, so it never leaves under your finger.
  const time = action ? 10000 : Math.min(9000, Math.max(4000, 1500 + text.length * 65));
  let timer = setTimeout(drop, time);
  const wait = () => { clearTimeout(timer); timer = setTimeout(drop, time); };
  el.addEventListener('pointerdown', wait);
  el.addEventListener('focusin', wait);
  return el;
}

// A background job failed: tell the learner once (not every retry), instead of only logging it.
const told = new Map();
export function notice(msg) {
  console.warn(msg);
  if (Date.now() - (told.get(msg) || 0) < 10 * 60 * 1000) return;
  told.set(msg, Date.now());
  toast(msg, 'bad');
}

/**
 * A sheet from the bottom; the phone's back, Escape, a tap beside it and close() shut it and give the focus back.
 *   const s = sheet(content, { title: 'Introduction', tall: true });  s.close(value);  const value = await s.closed;
 * title adds a head with an X. label = name for screen readers when there is no title. tall = a sheet to read in.
 */
export function sheet(content, { title = null, label = title, tall = false, role = null, cls = '' } = {}) {
  const opener = document.activeElement;
  let shut, done = false;
  const closed = new Promise((resolve) => { shut = resolve; });
  const el = h('dialog', { class: `sheet ${tall ? 'tall' : ''} ${cls}`, 'aria-label': label, role },
    title ? h('div', { class: 'sheet-head' }, h('h2', { class: 'grow' }, title),
      h('button', { class: 'iconbtn', 'aria-label': 'Close', onclick: () => close() }, icon('close', 20))) : null,
    title || tall ? h('div', { class: 'sheet-body' }, content) : content);
  function close(value) {
    if (done) return;
    done = true;
    release();
    el.close();
    el.remove();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    shut(value);
  }
  el.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  // Only a tap beside the sheet closes it, not one on its edge.
  el.addEventListener('pointerdown', (e) => {
    const r = el.getBoundingClientRect();
    if (e.target === el && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) {
      e.preventDefault();
      el.addEventListener('click', (c) => { c.stopPropagation(); close(); }, { once: true });
    }
  });
  document.body.append(el);
  el.showModal();
  const release = openLayer(() => close());
  return { el, close, closed };
}

/** Asks before something happens. "Title\n\nMore text". hold = the button must be held (for deleting). Resolves true or false. */
export function confirmDialog(message, { ok = 'Continue', cancel = 'Cancel', hold = false } = {}) {
  const [title, ...more] = message.split('\n\n');
  const s = sheet(h('div', { class: 'stack' }, h(title.length > 140 ? 'p' : 'h2', null, title), more.map((t) => h('p', { class: 'muted' }, t)),
    hold ? holdButton(ok, () => s.close(true)) : h('button', { class: 'btn primary block', onclick: () => s.close(true) }, ok),
    h('button', { class: 'btn ghost block', autofocus: '', onclick: () => s.close() }, cancel)), { label: title, role: 'alertdialog' });
  return s.closed.then((yes) => yes === true);
}

/** The "…" menu of a page. items = [{ label, icon, onclick, danger }]. Closes on a tap outside, Escape and "back". */
export function moreMenu(items, { label = 'More' } = {}) {
  let release = null;
  const list = h('div', { class: 'more-menu', hidden: true, role: 'menu' }, items.filter(Boolean).map((x) =>
    h('button', { class: `btn block ${x.danger ? 'danger' : ''}`, role: 'menuitem', onclick: () => { close(); x.onclick(); } }, x.icon ? icon(x.icon, 20) : null, x.label)));
  const btn = h('button', { class: 'iconbtn', 'aria-label': label, 'aria-haspopup': 'menu', 'aria-expanded': 'false', onclick: () => (release ? close() : open()) }, icon('more'));
  const el = h('div', { class: 'more' }, btn, list);
  const outside = (e) => { if (!el.contains(e.target)) close(); };
  function open() {
    list.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    release = openLayer(close);
    document.addEventListener('pointerdown', outside, true);
    list.querySelector('button')?.focus({ preventScroll: true });
  }
  function close() {
    if (!release) return;
    release(); release = null;
    list.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', outside, true);
  }
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && release) { close(); btn.focus(); }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const all = [...list.querySelectorAll('button')], i = all.indexOf(document.activeElement);
    e.preventDefault();
    all.at((i + (e.key === 'ArrowDown' ? 1 : -1)) % all.length)?.focus();
  });
  return el;
}

/** Copies text; the copy icon blurs over into a tick. */
export function copyButton(label, getText, done = null) {
  const pair = h('span', { class: 'swap', 'aria-hidden': 'true' }, icon('copy', 20), icon('check', 20));
  const text = h('span', null, label);
  let back = 0;
  return h('button', { class: 'btn block', onclick: async (e) => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(getText()); } catch { toast('Could not access the clipboard', 'bad'); return; }
    btn.classList.add('copied'); text.textContent = 'Copied'; clearTimeout(back);
    back = setTimeout(() => { btn.classList.remove('copied'); text.textContent = label; }, 2200);
    toast(done || 'Copied', 'good');
  } }, pair, text);
}

/** Puts text where a shimmering placeholder was: the shimmer sweeps across and leaves the text. */
export function handoff(el, text) {
  el.textContent = plain(text);
  if (el.classList.contains('skeleton')) { el.classList.remove('skeleton'); el.classList.add('revealed'); }
}

/** A result in per cent, rounded down: 79.6% must not look like a passed 80%. */
export const percent = (part) => `${Math.floor(part * 100 + 1e-9)}%`;

/** Result as a ring. Green from the pass mark on (pass = 0 to 1), otherwise neutral progress colour. */
export function scoreRing(score, max, { pass = 0.8 } = {}) {
  const pct = max ? score / max : 0;
  const r = 60, c = 2 * Math.PI * r;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 140 140');
  svg.setAttribute('aria-hidden', 'true');
  const circle = (stroke, dash) => {
    const el = document.createElementNS(ns, 'circle');
    el.style.stroke = stroke;
    const attrs = { cx: 70, cy: 70, r, fill: 'none', 'stroke-width': 10, 'stroke-linecap': 'butt', 'stroke-dasharray': dash };
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };
  svg.append(circle('var(--line)', `${c} ${c}`), circle(pct >= pass ? 'var(--good)' : 'var(--accent)', `${c * pct} ${c}`));
  return h('div', { class: 'score-ring' }, svg, h('b', null, percent(pct)));
}

/** The buttons at the end of a round, always in this order: the next step (primary), then others, then quiet ones. */
export function endActions(...buttons) {
  const rank = (b) => (b.classList.contains('primary') ? 0 : b.classList.contains('ghost') ? 2 : 1);
  const list = buttons.flat().filter(Boolean).sort((a, b) => rank(a) - rank(b));
  list.forEach((b) => b.classList.add('block'));
  return h('div', { class: 'end-actions' }, list);
}

/** One look for every result: ring (if there is a score), title, one sentence, then the buttons. */
export function resultScreen({ score = null, max = 0, pass = 0.8, title, text = null, actions = [] }, ...more) {
  return h('div', { class: 'result fade-in' },
    score != null && max ? scoreRing(score, max, { pass }) : null,
    h('h1', null, title),
    text ? h('p', { class: 'muted' }, text) : null,
    endActions(actions), more);
}

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const sample = (arr, n) => shuffle(arr).slice(0, n);
export const vibrate = (p) => { try { navigator.vibrate?.(p); } catch { /* unsupported */ } };
export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

// Shuffles a multiple-choice item's options and returns the new correct index.
export function shuffleOptions(options, answer) {
  const tagged = options.map((text, i) => ({ text, right: i === answer }));
  const s = shuffle(tagged);
  return { options: s.map((o) => o.text), answer: s.findIndex((o) => o.right) };
}

const NOTE = { good: 'check', bad: 'close', warn: 'alert', info: 'speak' };
/** A coloured box with an icon and a title. kind: good · bad · warn (time, risk) · info (neutral). */
export function note(kind, title, text = null, ...more) {
  return h('div', { class: `feedback ${kind} fade-in`, role: 'status' }, icon(NOTE[kind] || 'speak', 20),
    h('div', { class: 'grow' }, title ? h('b', null, title) : null, text && typeof text === 'string' ? h('div', null, rich(text)) : text, more));
}
export const feedback = (ok, title, explain) => note(ok ? 'good' : 'bad', title, explain);

/** Marks an answer after checking: colour and sign for the eye, words for screen readers. state: 'right' | 'wrong' */
export function markAnswer(btn, state, { yours = state === 'wrong' } = {}) {
  btn.classList.remove('picked');
  btn.classList.add(state);
  btn.querySelector('.answer-says')?.remove();
  const says = state === 'right' ? (yours ? 'your answer, right' : 'right answer') : 'your answer, wrong';
  btn.append(h('span', { class: 'sr-only answer-says' }, ` (${says})`));
}

export function empty(iconName, title, text, ...actions) {
  return h('div', { class: 'card center empty fade-in' }, icon(iconName, 32), h('h2', null, title), h('p', { class: 'muted' }, text),
    actions.flat().some(Boolean) ? h('div', { class: 'row wrap' }, actions) : null);
}

/** A page that does not exist (any more), with a way home. In a view: return missing(root, 'This block no longer exists'). */
export function missing(root, title = 'This page does not exist', text = 'It may have been deleted, or the link is not complete. Your progress is safe.') {
  root.replaceChildren(topbar('Page not found', { back: null }), empty('search', title, text, h('a', { class: 'btn primary', href: '#/' }, 'Go to Home')));
  setTitle(title);
}
