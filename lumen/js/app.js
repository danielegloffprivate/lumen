// Entry point: register plugins, define routes, start.
// Only the first screen is loaded with the app. Every other screen comes with its own import(), so the first visit is
// quick; the service worker stores all of them in the background, so they also open offline.
import './core/text-size.js';
import { startLook } from './core/look.js';
import './games/index.js';
import { route, render, refresh } from './core/router.js';
import { setupUpdates, isBusy, savesData } from './core/update.js';
import { setupErrors, noteError } from './core/errors.js';
import { setupSidebar } from './core/sidebar.js';
import { setupMotion } from './core/motion.js';
import { setupCalculator } from './core/calculator.js';
import { h, toast } from './core/ui.js';
import { purgeClaudeWritten } from './core/store.js';
import { mathReady } from './math/render.js';
import { startAutoSync, onSyncedData } from './sync/service.js';
import * as ready from './matura/readymade.js';
import home from './views/home.js';

setupErrors();
setupSidebar();
setupMotion();
setupCalculator();

// The browser offers the installation once, early. views/settings.js listens for it, but may be loaded much later:
// keep the offer and hand it over then.
let installOffer = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installOffer = e; }, { once: true });
const profile = (name) => () => import('./views/profile.js').then((m) => {
  const offer = installOffer;
  installOffer = null;
  if (offer) window.dispatchEvent(offer);
  return m[name];
});

/* ---------------- screens ---------------- */
const formulas = () => mathReady(); // KaTeX
const views = {
  book: () => import('./views/book.js').then((m) => m.default),
  add: () => Promise.all([import('./views/add.js'), import('./sources/index.js')]).then(([m]) => m.default),
  block: () => import('./views/block.js').then((m) => m.default),
  exam: () => import('./views/exam.js').then((m) => m.default),
  knowledge: () => import('./views/knowledge.js').then((m) => m.default),
  matura: () => import('./views/matura.js').then((m) => m.default),
  maturaSetup: () => import('./views/matura-setup.js').then((m) => m.default),
  mega: () => import('./views/mega.js').then((m) => m.default),
  megaEdit: () => import('./views/mega-edit.js').then((m) => m.default),
  oral: () => import('./views/oral.js').then((m) => m.default),
  plan: () => import('./views/plan.js').then((m) => m.default),
  play: () => import('./views/play.js').then((m) => m.default),
  profile: profile('default'),
  settings: profile('settingsView'),
  story: () => import('./views/story.js').then((m) => m.default),
  subject: () => Promise.all([import('./views/subject.js'), import('./sources/index.js')]).then(([m]) => m.default),
  sync: profile('syncView'),
  topic: () => import('./views/topic.js').then((m) => m.default),
  trial: () => import('./views/trial.js').then((m) => m.default),
};

/** A screen that is loaded when it is opened. withMath: it shows formulas, so KaTeX comes along. */
const lazy = (load, { withMath = false } = {}) => async (root, params) => {
  // Something to look at when the file takes a moment (first visit on a slow connection).
  const wait = h('div', { class: 'boot', role: 'status', 'aria-label': 'Loading' }, h('i', { class: 't' }), h('i', { class: 'b' }), h('i', { class: 'b' }));
  const timer = setTimeout(() => root.append(wait), 200);
  let view;
  try {
    [view] = await Promise.all([load(), withMath ? Promise.resolve(formulas()).catch(() => null) : null]);
  } catch (e) {
    noteError(e, { quiet: true });
    clearTimeout(timer);
    root.replaceChildren(h('div', { class: 'card stack' }, h('h1', null, 'This screen could not be loaded'),
      h('p', { class: 'muted' }, navigator.onLine ? 'Your progress is safe. Please try again.' : 'You are offline, and this screen is not stored on your device yet. It opens as soon as you are online again.'),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn primary', onclick: () => location.reload() }, 'Try again'),
        h('a', { class: 'btn', href: '#/' }, 'Home'))));
    return null;
  }
  clearTimeout(timer);
  wait.remove();
  return view(root, params);
};
const withMath = { withMath: true };

route('/', home);
route('/profile', lazy(views.profile));
route('/matura', lazy(views.matura));
route('/knowledge', lazy(views.knowledge));
route('/matura/setup', lazy(views.maturaSetup));
route('/matura/mega', lazy(views.megaEdit));
route('/subject/:slot', lazy(views.subject, withMath));
route('/trial/:id', lazy(views.trial, withMath), { immersive: true });
route('/stats', lazy(views.matura)); // old address
route('/topic/:id', lazy(views.topic, withMath));
route('/lb/:id', lazy(views.block, withMath));
route('/story/:id', lazy(views.story, withMath), { immersive: true });
route('/play/:id/:game', lazy(views.play, withMath), { immersive: true });
route('/exam/:kind/:id', lazy(views.exam, withMath), { immersive: true });
route('/book/:lz', lazy(views.book, withMath));
route('/add', lazy(views.add));
route('/settings', lazy(views.settings));
route('/sync', lazy(views.sync));
route('/plan', lazy(views.plan));
route('/mega', lazy(views.mega, withMath), { immersive: true });
route('/oral/:slot', lazy(views.oral, withMath), { immersive: true });

// Coming back from the "confirm your email" link: the account is confirmed; continue on the sync screen.
if (/access_token=|type=signup|error_description=/.test(location.hash)) {
  history.replaceState(null, '', `${location.pathname}#/sync`);
  setTimeout(() => toast('Email confirmed. Now sign in here.', 'good'), 600);
}

/* ---------------- no zoom ---------------- */
// Safari ignores the viewport's user-scalable=no in a tab. Only for fingers: on a computer zooming stays.
if (matchMedia('(pointer: coarse)').matches) addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });

/* ---------------- start ---------------- */
// An installed app that begins below the phone's clock: iOS still counts the clock in 100lvh, so Home would be too tall.
if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) {
  const root = document.documentElement;
  const measure = () => {
    if (parseFloat(getComputedStyle(root).getPropertyValue('--safe-t'))) root.style.removeProperty('--screen');
    else root.style.setProperty('--screen', `${root.clientHeight}px`);
  };
  measure();
  addEventListener('resize', measure);
}

const idle = (fn, timeout = 4000) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout }) : setTimeout(fn, 300));
const loaded = new Promise((r) => { if (document.readyState === 'complete') r(); else window.addEventListener('load', r, { once: true }); });

Promise.all([purgeClaudeWritten().catch(() => 0), startLook()]).then(() => {
  render();
  window.lumenStarted?.(); // boot.js: no repair screen needed
}).then(() => loaded).then(() => idle(() => {
  // One after the other, so the line is free for what the learner taps: the next screens, the app for offline use, the rest.
  Promise.all([views.mega(), views.story(), formulas()]).catch(() => { /* loaded again when opened */ }).finally(setupUpdates);
}));

/* ---------------- ready-made packs ---------------- */
// Packs that are switched on: add missing ones, update outdated ones, move old copies to fixed ids. Then store the packs of
// all subjects for offline use, when nothing else needs the line and the connection isn't one that saves data.
let readyTimer = null;
const syncReady = () => { clearTimeout(readyTimer); readyTimer = setTimeout(() => { ready.ensureAllReady().then(storePacks); }, 1500); };
let packsDue = false;
function storePacks() {
  packsDue = isBusy();
  if (!packsDue && !savesData()) idle(() => ready.storeAllPacks());
}
window.addEventListener('hashchange', () => setTimeout(() => { if (packsDue && !isBusy()) storePacks(); }, 1000));
window.addEventListener('online', () => { ready.retryOffline(); syncReady(); });
syncReady();

/* ---------------- sync ---------------- */
startAutoSync();
// New data from another device: draw the screen again (refresh() leaves it when you type, a sheet is open or a game runs).
onSyncedData(async () => {
  syncReady(); // switches may have changed on another device
  const gone = await purgeClaudeWritten().catch(() => 0);
  if (gone && !isBusy()) return render();
  const setup = location.hash.startsWith('#/matura/setup') || /^#\/(add|book)/.test(location.hash); // forms, also between two fields
  if (setup || !refresh()) toast('Synced new data from another device');
});
// Ask the browser not to evict our offline data.
navigator.storage?.persist?.();
