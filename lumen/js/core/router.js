// Hash router: works from file servers, GitHub Pages, and offline.
// Every page knows its place in the history (history.state.i), so "back" behaves like the phone's own back,
// lists open where you left them, and moving on inside a game, story or exam does not pile up old pages.
import { h, missing, setTitle, titleWasSet } from './ui.js';
import { markSection } from './sidebar.js';
import { afterLayers, layersOpen } from './layers.js';
import { pressLeft } from './motion.js';

const routes = [];
let cleanup = null;

export function route(pattern, handler, { immersive = false } = {}) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/?]+)'; }) + '(?:\\?.*)?$');
  routes.push({ re, keys, handler, immersive });
}

export const query = () => new URLSearchParams(location.hash.split('?')[1] || '');
export { setTitle };

/* ---------------- where we are ---------------- */
const pathOf = (hash = location.hash) => hash.replace(/^#/, '') || '/';
const base = (path) => path.split('?')[0];
const isImmersive = (path) => !!routes.find((r) => r.re.test(path))?.immersive;

// trail[i] = { path, y }: the pages behind (and ahead of) this one, with their scroll position. Survives a reload.
const KEY = 'lumen-trail';
let trail = [];
try { trail = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { /* storage blocked */ }
const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(trail)); } catch { /* storage blocked */ } };
let at = (history.state?.i ?? 0) - (history.state?.layer || 0);
let length = history.length, native = window.navigation?.currentEntry?.index;
let way = null; // how our own code just moved: 'push' or 'replace'

/** Gives the page we are on its number. Also understands links and location.replace() that did not go through here. */
function stamp() {
  const path = pathOf(), index = window.navigation?.currentEntry?.index;
  if (history.state?.i != null) at = history.state.i - (history.state.layer || 0);
  else {
    const known = trail[at];
    const pushed = way ? way === 'push' : index != null ? index > native : history.length !== length;
    if (known && pushed) { trail.length = at + 1; at += Math.max(1, index != null ? index - native : 1); }
    trail[at] = { path, y: 0 };
    history.replaceState({ ...history.state, i: at }, '');
  }
  if (trail[at]?.path !== path) trail[at] = { path, y: 0 };
  way = null; length = history.length; native = index;
  keep();
}
const below = (test) => { for (let i = at - 1; i >= 0; i--) if (trail[i] && test(trail[i].path)) return i; return -1; };

/* ---------------- moving ---------------- */
let leaving = 0; // a step back is on its way: a second tap must not go back twice
const travel = (to) => { leaving = setTimeout(() => { leaving = 0; }, 700); history.go(to - at); };
const move = (path, replace) => {
  way = replace ? 'replace' : 'push';
  if (replace) location.replace(`#${path}`); else location.hash = path;
};

/**
 * Goes to a page. To the page you just came from it goes back, so the history never fills up with the same pages.
 * What follows inside a game, story or exam takes the place of the page before (one session = one step in the history).
 * top = true: from the menu; a page that is already behind you is not opened a second time.
 */
export function go(path, { replace = false, top = false } = {}) {
  if (leaving) return;
  afterLayers(() => {
    const here = pathOf();
    if (path === here) { render(); return; }
    const session = isImmersive(here);
    const back = below((p) => p === path);
    // Straight back, or (menu, end of a session) to the page further behind.
    if (back >= 0 && (top || (session && !isImmersive(path)) || back === below(() => true))) return void travel(back);
    // A screen that sends you on by itself leaves no trace; tabs and filters of one page neither.
    const passing = rendering && !tapped;
    move(path, replace || passing || session || base(path) === base(here));
  });
}

/** Leaves a screen the way the phone's "back" does; `fallback` when Lumen was opened right here (a link, a reload). */
export function goBack(fallback = '/') {
  if (leaving) return;
  afterLayers(() => {
    const here = pathOf();
    const to = below((p) => base(p) !== base(here) && !isImmersive(p));
    if (to >= 0) travel(to); else if (fallback === here) render(); else move(fallback, true);
  });
}

document.addEventListener('click', () => { tapped = true; }, true);
// Links: the press may be seen for a moment, then the same rules as go(). data-back = "Back" and X.
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const path = pathOf(a.getAttribute('href')), from = location.hash;
  const follow = () => {
    if (location.hash !== from) return;
    if (a.matches('[data-back]')) goBack(path); else go(path, { top: a.matches('[data-top]') });
  };
  const wait = pressLeft(a);
  if (wait > 0) setTimeout(follow, wait); else follow();
});

/* ---------------- drawing ---------------- */
// Each render builds its screen in its own container. When a newer render has started meanwhile (a fast tap,
// a sync refresh), the older one is thrown away instead of mixing into the new screen.
let seq = 0, rendering = false, tapped = false, shown = null;

/** Scrolls to y; while the screen is still growing (lists that load), it tries again until you touch the screen. */
let stopSettling = () => {};
function settleAt(y) {
  stopSettling();
  const set = () => { window.scrollTo(0, y); return Math.abs(window.scrollY - y) < 2; };
  if (set() || !y) return;
  const app = document.getElementById('app');
  const watch = new ResizeObserver(() => { if (set()) stopSettling(); });
  const touch = ['pointerdown', 'wheel', 'keydown'];
  const timer = setTimeout(() => stopSettling(), 2500);
  stopSettling = () => {
    watch.disconnect(); clearTimeout(timer); stopSettling = () => {};
    touch.forEach((t) => window.removeEventListener(t, stop));
  };
  const stop = () => stopSettling();
  touch.forEach((t) => window.addEventListener(t, stop, { passive: true }));
  watch.observe(app);
}

/** A screen that is only drawn again gives the focus back to the same button (tabs, filters, switches). */
function rememberFocus(app) {
  const el = document.activeElement;
  if (!el || !app.contains(el)) return () => {};
  const says = (x) => `${x.textContent}|${x.getAttribute('aria-label')}`, me = says(el);
  const twins = () => [...app.querySelectorAll(el.tagName)].filter((x) => says(x) === me);
  const nth = twins().indexOf(el);
  return () => { if (document.activeElement === document.body) twins()[nth]?.focus({ preventScroll: true }); };
}

/** Screen readers and keyboards start at the heading of the new screen. */
function focusHeading(root) {
  if (root.contains(document.activeElement) || layersOpen()) return;
  const el = root.querySelector('h1') || root;
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
const FALLBACK = { '': '', play: 'Practice', exam: 'Exam', trial: 'Trial exam', story: 'Story', oral: 'Oral exam', mega: 'Mega Story' };
function nameScreen(root, path) {
  if (titleWasSet()) return;
  const copy = root.querySelector('h1')?.cloneNode(true);
  copy?.querySelectorAll('.katex-mathml').forEach((x) => x.remove());
  const first = base(path).split('/')[1];
  setTitle(first === '' ? '' : copy?.textContent.trim() || FALLBACK[first] || '');
}

function brokenScreen(root, e) {
  root.replaceChildren(h('div', { class: 'card stack' },
    h('h1', { class: 'as-h2' }, 'This screen could not be opened'),
    h('p', { class: 'muted' }, 'Your progress is saved. Trying again usually helps.'),
    h('div', { class: 'btn-row' },
      h('a', { class: 'btn', href: '#/' }, 'Home'),
      h('button', { class: 'btn primary', onclick: () => location.reload() }, 'Try again')),
    h('details', { class: 'fold' }, h('summary', null, 'Technical details'), h('p', { class: 'small muted' }, String(e?.message || e)))));
}

export async function render() {
  const path = pathOf();
  const app = document.getElementById('app');
  const my = ++seq;
  stamp();
  const same = !!shown && shown.at === at && base(shown.path) === base(path);
  const first = !shown;
  let r = null, params = {};
  for (const x of routes) {
    const m = path.match(x.re);
    if (!m) continue;
    try { params = Object.fromEntries(x.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])); r = x; } catch { /* damaged link */ }
    break;
  }
  // A refresh, a tab or a filter keeps its place. Going back restores it. A new page, exam or game starts at the top.
  const immersive = !!r?.immersive, anew = /[?&][rt]=\d/.test(path);
  const y = same ? (immersive || anew ? 0 : window.scrollY) : trail[at]?.y || 0;
  shown = { at, path };
  if (typeof cleanup === 'function') { try { cleanup(); } catch { /* ignore */ } }
  cleanup = null;
  if (same && y) app.style.minHeight = `${app.offsetHeight}px`; // the page does not collapse while it is drawn again
  const refocus = same ? rememberFocus(app) : null;
  const root = h('div', { class: 'screen' });
  app.replaceChildren(root);
  document.body.classList.toggle('immersive', immersive);
  document.body.dataset.view = base(path).split('/').slice(1, path.startsWith('/matura/') ? 3 : 2).join('-') || 'home'; // for the css of a look
  if (!y) settleAt(0);
  const section = base(path).split('/')[1] || '';
  // A topic reached through "More knowledge" is marked there, one of a subject under "Matura".
  const from = below((p) => /^\/(knowledge|matura|subject)/.test(p));
  markSection(section, { knowledge: ['topic', 'lb'].includes(section) && from >= 0 && trail[from].path.startsWith('/knowledge') });
  titleWasSet(false);
  rendering = true; tapped = false;
  let fn = null;
  try {
    if (r) fn = await r.handler(root, params); else missing(root);
  } catch (e) {
    console.error(e);
    if (my === seq) brokenScreen(root, e);
  }
  if (my !== seq) { root.remove(); if (typeof fn === 'function') { try { fn(); } catch { /* ignore */ } } return; }
  rendering = false;
  app.style.minHeight = '';
  cleanup = fn;
  if (y) settleAt(y);
  nameScreen(root, path);
  if (refocus) refocus(); else if (!first) focusHeading(root);
}

/** New data arrived: draws the screen again, but not under someone's hands (typing, a sheet, a game). True when it did. */
export function refresh() {
  const busy = document.activeElement?.matches?.('input, textarea, select');
  if (busy || layersOpen() || rendering || isImmersive(pathOf())) return false;
  render();
  return true;
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', () => {
  clearTimeout(leaving); leaving = 0;
  // Still the old page on the screen: remember how far it was scrolled.
  if (shown && trail[shown.at]) trail[shown.at].y = Math.round(window.scrollY);
  // The browser may have given a new entry a copy of nothing: stamp() inside render() numbers it.
  render();
});
window.addEventListener('pagehide', () => { if (trail[at]) trail[at].y = Math.round(window.scrollY); keep(); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && trail[at]) { trail[at].y = Math.round(window.scrollY); keep(); }
});
// Only short messages are announced, not every new screen as a whole.
document.getElementById('app')?.removeAttribute('aria-live');
document.getElementById('toasts')?.setAttribute('role', 'status');
