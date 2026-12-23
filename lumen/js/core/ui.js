// Small DOM helpers. No framework — keeps the app tiny and fully offline.
import { withMath } from '../math/render.js';
import { icon } from './icons.js';
import { holdButton } from './motion.js';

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
    else if (part) frag.append(withMath(part, textNode));
  });
  return frag;
}

export function paragraphs(list, cls = 'prose') {
  return h('div', { class: cls }, (Array.isArray(list) ? list : String(list || '').split(/\n{2,}/)).map((p) => h('p', null, rich(p))));
}

export function topbar(title, { back = '#/', right } = {}) {
  return h('div', { class: 'topbar' },
    back ? h('a', { class: 'iconbtn', href: back, 'aria-label': 'Back' }, icon('back')) : menuButton(),
    h('h1', null, title),
    right || null);
}

/** Opens the sidebar (see sidebar.js). Top-level screens show it where other screens have "Back". */
export const menuButton = () => h('button', { class: 'iconbtn', 'aria-label': 'Open menu', 'aria-controls': 'sidebar', 'aria-expanded': 'false', 'data-menu': '' }, icon('menu'));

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
  return h('div', { class: `bar ${cls}` }, h('i', { style: { width: `${Math.round(Math.max(0, Math.min(1, pct)) * 100)}%` } }));
}

export function dots(total, done, current = -1) {
  return h('div', { class: 'dots' }, Array.from({ length: total }, (_, i) =>
    h('i', { class: i === current ? 'cur' : i < done ? 'on' : '' })));
}

/** A short message. action = { label, onclick } adds a button (e.g. "Undo") and keeps the toast up a bit longer. */
export function toast(msg, kind = '', action = null) {
  const el = h('div', { class: `toast ${kind}` }, msg);
  if (action) {
    el.style.pointerEvents = 'auto';
    el.append(' ', h('button', { class: 'btn ghost', style: { minHeight: '30px', padding: '.15rem .7rem', marginLeft: '.4rem' }, onclick: () => { el.remove(); action.onclick(); } }, action.label));
  }
  document.getElementById('toasts').append(el);
  setTimeout(() => el.remove(), action ? 6000 : 2800);
}

// A background job failed: tell the learner once (not every retry), instead of only logging it.
const told = new Map();
export function notice(msg) {
  console.warn(msg);
  if (Date.now() - (told.get(msg) || 0) < 10 * 60 * 1000) return;
  told.set(msg, Date.now());
  toast(msg, 'bad');
}

/** Asks before something happens, in a sheet from the bottom. hold = the button must be held (for deleting). */
export function confirmDialog(message, { ok = 'Continue', hold = false } = {}) {
  return new Promise((resolve) => {
    const opener = document.activeElement;
    const [title, ...more] = message.split('\n\n');
    const close = (yes) => {
      if (!el.isConnected) return;
      window.removeEventListener('hashchange', away);
      el.close(); el.remove(); opener?.focus?.({ preventScroll: true }); resolve(yes);
    };
    const away = () => close(false);
    const el = h('dialog', { class: 'sheet', 'aria-label': 'Please confirm' },
      h('div', { class: 'stack' }, h(title.length > 140 ? 'p' : 'h2', null, title), more.map((t) => h('p', { class: 'muted' }, t)),
        hold ? holdButton(ok, () => close(true)) : h('button', { class: 'btn primary block', onclick: () => close(true) }, ok),
        h('button', { class: 'btn ghost block', autofocus: '', onclick: away }, 'Cancel')));
    el.addEventListener('cancel', (e) => { e.preventDefault(); away(); });
    el.addEventListener('click', (e) => { if (e.target === el) away(); });
    window.addEventListener('hashchange', away);
    document.body.append(el);
    el.showModal();
  });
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

export function scoreRing(score, max) {
  const pct = max ? score / max : 0;
  const r = 60, c = 2 * Math.PI * r;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 140 140');
  svg.setAttribute('width', '140'); svg.setAttribute('height', '140');
  const mk = (stroke, dash) => {
    const ci = document.createElementNS(ns, 'circle');
    ci.style.stroke = stroke;
    Object.entries({ cx: 70, cy: 70, r, fill: 'none', 'stroke-width': 10, 'stroke-linecap': 'butt', 'stroke-dasharray': dash }).forEach(([k, v]) => ci.setAttribute(k, v));
    return ci;
  };
  svg.append(mk('var(--line)', `${c} ${c}`), mk(pct >= 0.8 ? 'var(--good)' : 'var(--accent)', `${c * pct} ${c}`));
  return h('div', { class: 'score-ring' }, svg, h('b', null, `${Math.round(pct * 100)}%`));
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

export function feedback(ok, title, explain) {
  return h('div', { class: `feedback ${ok ? 'good' : 'bad'} fade-in` }, h('b', null, title), explain ? rich(explain) : null);
}

export function empty(iconName, title, text, ...actions) {
  return h('div', { class: 'card center fade-in', style: { padding: '2.5rem 1.25rem' } },
    h('div', { class: 'faint', style: { marginBottom: '.6rem' } }, icon(iconName, 32)),
    h('h2', null, title),
    h('p', { class: 'muted', style: { marginTop: '.5rem' } }, text),
    actions.length ? h('div', { class: 'row wrap', style: { justifyContent: 'center', marginTop: '1rem' } }, actions) : null);
}
