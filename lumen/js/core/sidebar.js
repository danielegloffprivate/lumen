// The sidebar: slides in from the left, closes on a tap outside, Escape, "back", a swipe left, or when you go somewhere.
import { h } from './ui.js';
import { icon } from './icons.js';
import { openCalculator } from './calculator.js';
import { openLayer } from './layers.js';

// path, icon, label, the screens it stands for (first part of the address). Matura topics and blocks belong to "Matura".
const MAIN = [
  ['/', 'home', 'Home', ['']],
  ['/matura', 'matura', 'Matura', ['matura', 'subject', 'stats', 'topic', 'lb']],
  ['/knowledge', 'knowledge', 'More knowledge', ['knowledge']],
  ['/settings', 'sliders', 'Settings', ['settings', 'profile', 'sync']],
];
const QUICK = [
  ['/plan', 'calendar', 'Study plan', ['plan']],
];
let bar, scrim, opener = null, release = null;

const isOpen = () => document.body.classList.contains('menu-open');
function set(open) {
  if (open === isOpen()) return;
  document.body.classList.toggle('menu-open', open);
  bar.inert = !open;
  document.getElementById('app').inert = open;
  document.querySelectorAll('[data-menu]').forEach((b) => b.setAttribute('aria-expanded', String(open)));
  if (open) {
    opener = document.activeElement;
    release = openLayer(() => set(false));
    bar.querySelector('.active, a')?.focus({ preventScroll: true });
  } else {
    release?.(); release = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }
}

/** Marks the current section. knowledge = a topic or block that does not belong to the Matura. */
export function markSection(base, { knowledge = false } = {}) {
  const here = knowledge ? 'knowledge' : base;
  bar?.querySelectorAll('nav a').forEach((a) => {
    const on = a.dataset.bases.split(',').includes(here);
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

const link = ([path, ic, label, bases]) =>
  h('a', { href: `#${path}`, 'data-top': '', 'data-bases': bases.join(','), onclick: () => set(false) }, icon(ic), h('span', null, label));

export function setupSidebar() {
  scrim = h('div', { class: 'scrim', onclick: () => set(false) });
  bar = h('aside', { id: 'sidebar', 'aria-label': 'Menu' },
    h('div', { class: 'row spread side-head' }, h('span', { class: 'wordmark' }, 'Lumen'),
      h('button', { class: 'iconbtn', 'aria-label': 'Close menu', onclick: () => set(false) }, icon('close', 20))),
    h('nav', { 'aria-label': 'Main', class: 'side-main' }, MAIN.map(link)),
    h('nav', { 'aria-label': 'Quick links', class: 'side-quick' }, QUICK.map(link),
      h('button', { onclick: () => { set(false); openCalculator(); } }, icon('calculator'), h('span', null, 'Calculator'))));
  bar.inert = true;
  document.body.append(scrim, bar);

  document.addEventListener('click', (e) => { if (e.target.closest?.('[data-menu]')) set(true); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  window.addEventListener('hashchange', () => set(false));

  // A swipe inside something that moves sideways itself (a row of cards, a long formula) is meant for that, also at its end.
  const scrollsSideways = (el) => {
    for (; el instanceof Element && el !== document.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
    }
    return false;
  };
  // Swipe: right to open (not from the very edge — that is the system's "back"), left to close.
  let from = null;
  document.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    const busy = document.body.classList.contains('immersive')
      || e.target.closest?.('.seg, .math-display, .math-preview, .calc, input, textarea, select, .lightbox, dialog, #panel-coming') || scrollsSideways(e.target);
    from = e.touches.length === 1 && (isOpen() || (!busy && t.clientX > 24)) ? { x: t.clientX, y: t.clientY } : null;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!from) return;
    const t = e.changedTouches[0], dx = t.clientX - from.x, dy = Math.abs(t.clientY - from.y);
    from = null;
    if (dy > 50) return;
    if (isOpen() ? dx < -50 : dx > 80 && document.querySelector('[data-menu]')) set(!isOpen());
  }, { passive: true });
}
