// Keeps every device on the newest version.
// The app checks for a new version on start, when it comes back to the foreground, when it goes online again, and
// every 30 minutes. A new version installs in the background; then a banner offers "Update": tapping it activates
// the new version and reloads. Your data stays.
// An update never interrupts: the banner stays away from stories, games and exams, and "Update" waits until no other
// tab has one open. Every busy tab holds a shared lock; the update asks for the same lock exclusively.
import { icon } from './icons.js';
import { h } from './ui.js';

const LOCK = 'lumen-busy';
let waiting = null; // the installed new version
let banner = null, later = false; // "Later": quiet until the next start
let asked = false; // the user tapped "Update"
let reloadDue = false; // another tab switched to the new version while this one was busy

/** Something is open that a reload would interrupt: a full-screen step (router.js marks those), a dialog, a text being typed. */
export const isBusy = () => document.body.classList.contains('immersive') || !!document.querySelector('dialog[open]')
  || [...document.querySelectorAll('#app textarea')].some((t) => t.value.trim() && t.value !== t.defaultValue);

/** The browser asks to save data, or the connection is slow (where browsers tell; iPhones don't). */
export const savesData = () => { const c = navigator.connection; return !!c && (c.saveData === true || /2g|3g/.test(c.effectiveType || '')); };

/* ---------------- the lock of a busy tab ---------------- */
let release = null;
function holdLock() {
  if (!navigator.locks) return;
  if (isBusy() && !release) {
    const free = new Promise((r) => { release = r; });
    navigator.locks.request(LOCK, { mode: 'shared' }, () => free).catch(() => { release = null; });
  } else if (!isBusy() && release) { release(); release = null; }
}

/* ---------------- banner ---------------- */
export function paint(text, button, onTap) {
  banner?.remove();
  banner = h('div', { class: 'update-banner fade-in', role: 'status' },
    h('span', { class: 'grow' }, text),
    h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: onTap }, button),
      h('button', { class: 'iconbtn', 'aria-label': 'Later', onclick: () => { later = true; asked = false; hide(); } }, icon('close', 20))));
  document.body.append(banner);
}
function hide() { banner?.remove(); banner = null; }
function refresh() {
  holdLock();
  if (reloadDue && !isBusy()) return location.reload();
  if (!waiting && !later && !isBusy() && banner?.dataset.kind === 'login') return undefined;
  if (!waiting || later || isBusy()) return hide();
  if (banner?.dataset.kind === 'login') hide();
  if (asked) return apply();
  if (!banner) paint('New version available', 'Update', () => { asked = true; apply(); });
}

const activate = () => { const b = banner?.querySelector('.btn'); if (b) { b.textContent = 'Updating…'; b.disabled = true; } waiting.postMessage('skipWaiting'); };
let applying = false;
async function apply() {
  if (applying) return;
  if (!navigator.locks) return activate();
  applying = true;
  const held = (await navigator.locks.query()).held?.some((l) => l.name === LOCK);
  if (held) paint('Waiting until your other tab is done', 'Update now', activate);
  await navigator.locks.request(LOCK, () => { if (asked && !isBusy()) activate(); });
  applying = false; // busy again meanwhile: refresh() tries when this tab is free
}

export function setupUpdates() {
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('hashchange', () => setTimeout(refresh, 0));
  document.addEventListener('visibilitychange', refresh);
  holdLock();
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  let reloading = false;
  // The very first install takes control of the page too (clients.claim): that is not an update, don't reload.
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) { hadController = true; return; }
    if (reloading) return;
    if (isBusy()) { reloadDue = true; return; }
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
    const ready = (w) => { waiting = w; later = false; refresh(); };
    const watch = (w) => w?.addEventListener('statechange', () => {
      if (w.state === 'installed' && navigator.serviceWorker.controller) ready(w);
    });
    if (reg.waiting && navigator.serviceWorker.controller) ready(reg.waiting);
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    const check = () => { if (navigator.onLine) reg.update().catch(signInAgain); };
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    window.addEventListener('online', () => { check(); storeRest(); });
    setInterval(check, 30 * 60 * 1000);
    storeRest();
    signInAgain();
  }).catch((e) => { console.warn('Service worker not registered:', e); signInAgain(); });
}

/** At an address with a login, an expired login sends every request to the login page: then nothing new arrives. */
export async function loginExpired() {
  const res = await fetch(new URL('sw.js', document.baseURI), { cache: 'no-store', redirect: 'manual' }).catch(() => null);
  return res?.type === 'opaqueredirect';
}
async function signInAgain() {
  if (later || banner || isBusy() || !await loginExpired() || banner || isBusy()) return;
  paint('Sign in again to get updates. Studying works without it', 'Sign in', () => { location.href = './signin.html'; });
  banner.dataset.kind = 'login';
}

// The app itself is stored when it installs. The big extras (drawings, exercises, PDF reader) follow in the background,
// but not on a connection that saves data: there each one is stored when it is first used.
async function storeRest() {
  const reg = await navigator.serviceWorker.ready;
  if (!savesData()) reg.active?.postMessage('store the rest');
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
