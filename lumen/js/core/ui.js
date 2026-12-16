// Small DOM helpers. No framework — keeps the app tiny and fully offline.
import { withMath } from '../math/render.js';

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
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

// Safe "rich text": **bold** and LaTeX math ($…$, $$…$$). Never injects user HTML.
const textNode = (t) => document.createTextNode(t);
export function rich(text) {
  const frag = document.createDocumentFragment();
  String(text ?? '').split(/(\*\*[^*]+\*\*)/g).forEach((part) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) frag.append(h('strong', null, withMath(part.slice(2, -2), textNode)));
    else if (part) frag.append(withMath(part, textNode));
  });
  return frag;
}

export function paragraphs(list, cls = 'prose') {
  return h('div', { class: cls }, (Array.isArray(list) ? list : String(list || '').split(/\n{2,}/)).map((p) => h('p', null, rich(p))));
}

export function topbar(title, { back = '#/', right } = {}) {
  return h('div', { class: 'topbar' },
    back ? h('a', { class: 'iconbtn', href: back, 'aria-label': 'Back' }, '←') : null,
    h('h1', null, title),
    right || null);
}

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
  toast(`⚠️ ${msg}`, 'bad');
}

export function confirmDialog(message) {
  return Promise.resolve(window.confirm(message));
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
    Object.entries({ cx: 70, cy: 70, r, fill: 'none', stroke, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': dash }).forEach(([k, v]) => ci.setAttribute(k, v));
    return ci;
  };
  svg.append(mk('#262836', `${c} ${c}`), mk(pct >= 0.8 ? '#5fd3a0' : '#9d8cff', `${c * pct} ${c}`));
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

export function empty(icon, title, text, ...actions) {
  return h('div', { class: 'card center fade-in', style: { padding: '2.5rem 1.25rem' } },
    h('div', { style: { fontSize: '2.2rem', marginBottom: '.5rem' } }, icon),
    h('h2', null, title),
    h('p', { class: 'muted', style: { marginTop: '.5rem' } }, text),
    actions.length ? h('div', { class: 'row wrap', style: { justifyContent: 'center', marginTop: '1rem' } }, actions) : null);
}
