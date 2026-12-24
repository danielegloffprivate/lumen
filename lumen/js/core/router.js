// Hash router: works from file servers, GitHub Pages, and offline.
import { h } from './ui.js';
import { markSection } from './sidebar.js';

const routes = [];
let cleanup = null;

export function route(pattern, handler, { immersive = false } = {}) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/?]+)'; }) + '(?:\\?.*)?$');
  routes.push({ re, keys, handler, immersive });
}

export const go = (path) => { location.hash = path; };
/** Leaves a screen the way the phone's "back" does; `fallback` when Lumen was opened right here (a link, a reload). */
export const goBack = (fallback = '/') => { if (history.length > 1) history.back(); else location.replace(`#${fallback}`); };
export const query = () => new URLSearchParams(location.hash.split('?')[1] || '');

// Each render builds its screen in its own container. When a newer render has started meanwhile (a fast tap,
// a sync refresh), the older one is thrown away instead of mixing into the new screen.
let seq = 0;
export async function render() {
  const path = location.hash.slice(1) || '/';
  const app = document.getElementById('app');
  const my = ++seq;
  for (const r of routes) {
    const m = path.match(r.re);
    if (!m) continue;
    const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    if (typeof cleanup === 'function') { try { cleanup(); } catch { /* ignore */ } }
    cleanup = null;
    const root = h('div', { class: 'screen' });
    app.replaceChildren(root);
    document.body.classList.toggle('immersive', r.immersive);
    window.scrollTo(0, 0);
    markSection((path.split('/')[1] || '').split('?')[0]);
    let fn = null;
    try {
      fn = await r.handler(root, params);
    } catch (e) {
      console.error(e);
      if (my === seq) root.replaceChildren(h('div', { class: 'card' }, h('h2', null, 'Something went wrong'), h('p', { class: 'muted' }, e.message), h('a', { class: 'btn', href: '#/' }, 'Back home')));
    }
    if (my !== seq) { root.remove(); if (typeof fn === 'function') { try { fn(); } catch { /* ignore */ } } return; }
    cleanup = fn;
    return;
  }
  go('/');
}

window.addEventListener('hashchange', render);
