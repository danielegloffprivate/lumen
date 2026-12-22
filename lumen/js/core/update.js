// Keeps every device on the newest version.
// The app checks for a new version on start, when it comes back to the foreground, when it
// goes online again, and every 30 minutes. A new version installs in the background; then a
// banner offers "Update" — tapping it activates the new version and reloads. Your data stays.
import { icon } from './icons.js';
import { h } from './ui.js';

let banner = null;
let requested = false; // the user tapped "Update"

function showBanner(worker) {
  if (banner) return;
  banner = h('div', { class: 'update-banner fade-in', role: 'status' },
    h('span', { class: 'grow' }, 'New version available'),
    h('button', { class: 'btn', onclick: () => {
      banner.querySelector('button').textContent = 'Updating…';
      requested = true;
      worker.postMessage('skipWaiting');
    } }, 'Update'),
    h('button', { class: 'iconbtn', 'aria-label': 'Later', onclick: () => { banner.remove(); banner = null; } }, icon('close', 20)));
  document.body.append(banner);
}

export function setupUpdates() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  let reloading = false;
  // The very first install takes control of the page too (clients.claim) — that is not an update, don't reload.
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading || !(hadController || requested)) return;
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
    const watch = (w) => w?.addEventListener('statechange', () => {
      if (w.state === 'installed' && navigator.serviceWorker.controller) showBanner(w);
    });
    if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    const check = () => { if (navigator.onLine) reg.update().catch(() => {}); };
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    window.addEventListener('online', check);
    setInterval(check, 30 * 60 * 1000);
  }).catch((e) => console.warn('Service worker not registered:', e));
}

/** The running version, e.g. "lumen-20261214-a1b2c3d" (or "lumen-dev" locally). */
export function currentVersion() {
  const ctrl = navigator.serviceWorker?.controller;
  if (!ctrl) return Promise.resolve('not installed');
  return new Promise((resolve) => {
    const ch = new MessageChannel();
    ch.port1.onmessage = (e) => resolve(e.data);
    ctrl.postMessage('version', [ch.port2]);
    setTimeout(() => resolve('unknown'), 1500);
  });
}
