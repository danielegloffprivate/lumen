// The look of the whole app: Night map (built in) or one of six others in looks/<id>/. The choice is made in Settings and
// kept on this device, like the text size: no sync, no backup. boot.js reads it before the first paint.
//
// A look is colours in css/looks.css, plus looks/<id>/look.css, and look.js for the few parts it draws itself:
//   export default { homeTop(data) { return { el, update(data) {} }; }, … };   any slot may be missing
//   export const files = ['map.webp'];                                         pictures to fetch before it is switched on
// Which slots there are and what they are given: .claude/skills/lumen/references/looks.md
import { noteError } from './errors.js';

const KEY = 'lumen-look';
const NIGHT = 'night';
/** bar: the colour behind the phone's clock. Always dark or strong: an installed iPhone app writes the time in white. boot.js holds a copy. */
export const LOOKS = [
  { id: NIGHT, name: 'Night map', text: 'Dark, with one yellow light', bar: '#152527' },
  { id: 'daylight', name: 'Daylight', text: 'Light sky, a sun for your day', bar: '#24568f' },
  { id: 'prism', name: 'Prism', text: 'White, a colour for each subject', bar: '#000000' },
  { id: 'timetable', name: 'Timetable', text: 'Blue and white, one clear line', bar: '#2230c9' },
  { id: 'lamplight', name: 'Lamplight', text: 'Warm paper in a dark room', bar: '#3a2434' },
  { id: 'trail', name: 'Trail', text: 'A hiking map with yellow signs', bar: '#143d30' },
  { id: 'connection', name: 'Connection', text: 'Red and white, like a journey', bar: '#eb0000' },
];
const known = (id) => LOOKS.some((l) => l.id === id);
const folder = (id) => new URL(`../../looks/${id}/`, import.meta.url).href;

let parts = null; // what the look that is on draws itself; null: Night map
const loading = new Map();

/** The look that is on now. */
export const currentLook = () => { const id = document.documentElement.dataset.look; return known(id) ? id : NIGHT; };
/** The look's own parts, or null. */
export const look = () => parts;

/** Fetches everything a look needs. Rejects when something is missing, for example offline. Changes nothing on the screen. */
export function loadLook(id) {
  if (id === NIGHT) return Promise.resolve(null);
  if (!known(id)) return Promise.reject(new Error(`No look "${id}"`));
  if (!loading.has(id)) loading.set(id, fetchLook(id).catch((e) => { loading.delete(id); throw e; }));
  return loading.get(id);
}
async function fetchLook(id) {
  const [sheet, module] = await Promise.all([styles(id), import(`../../looks/${id}/look.js`)]);
  return { parts: module.default ?? module, extras: () => extras(id, sheet, module.files ?? []) };
}
/** Fonts and pictures. They follow after the start, but a look is only switched on once they are here. */
async function extras(id, sheet, files) {
  // Only fonts that are files: the "… Fallback" ones are the device's own and may be missing on some.
  const faces = (css) => [...css.cssRules].flatMap((r) => (r.styleSheet ? faces(r.styleSheet) : r.cssText.startsWith('@font-face') && /url\(/.test(r.cssText) ? [r] : []));
  const families = new Set(faces(sheet).map((r) => plain(r.style.getPropertyValue('font-family'))));
  await Promise.all([
    ...[...document.fonts].filter((f) => families.has(plain(f.family))).map((f) => f.load()),
    ...files.map(async (f) => { const res = await fetch(folder(id) + f); if (!res.ok) throw new Error(`${f}: ${res.status}`); await res.arrayBuffer(); }),
  ]);
}
const plain = (family) => family.replace(/["']/g, '').trim();

function styles(id) {
  const there = document.querySelector(`link[data-look-css="${id}"]`);
  if (there?.sheet) return Promise.resolve(there.sheet);
  there?.remove(); // boot.js asked for it, but it did not arrive
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${folder(id)}look.css`;
    link.dataset.lookCss = id;
    link.onload = () => resolve(link.sheet);
    link.onerror = () => { link.remove(); reject(new Error(`The look "${id}" could not be loaded`)); };
    document.querySelector('link[href$="css/looks.css"]').after(link);
  });
}

function show(id, loaded) {
  parts = loaded?.parts ?? null;
  document.documentElement.dataset.look = id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', LOOKS.find((l) => l.id === id).bar);
  window.dispatchEvent(new Event('lumen-look'));
}

let last = 0;
/** Loads a look, then switches to it and remembers it. When something is missing it rejects, and the old look stays on. */
export async function setLook(id) {
  const turn = ++last;
  const loaded = await loadLook(id);
  try { await loaded?.extras(); } catch (e) {
    // A font that failed stays failed as long as its stylesheet is there: the next tap has to begin again.
    loading.delete(id);
    if (id !== currentLook()) document.querySelector(`link[data-look-css="${id}"]`)?.remove();
    throw e;
  }
  if (turn !== last) return; // another look was tapped in the meantime
  show(id, loaded);
  try { localStorage.setItem(KEY, id); } catch { /* storage blocked: until the app is closed */ }
}

/** app.js, before the first screen: the look boot.js has already switched on. Night map if it can't be loaded. */
export async function startLook() {
  const id = currentLook();
  if (id === NIGHT) return;
  try {
    // A look that takes very long must not keep the app from starting (boot.js would show its repair screen).
    const loaded = await Promise.race([loadLook(id), new Promise((_, no) => setTimeout(() => no(new Error(`The look "${id}" took too long`)), 4000))]);
    parts = loaded.parts;
    await Promise.race([loaded.extras().catch(() => { /* other fonts until then */ }), new Promise((r) => setTimeout(r, 500))]);
  } catch (e) {
    noteError(e, { quiet: true });
    show(NIGHT, null); // the choice is kept: next time it may work
  }
}

const whole = (part) => (part instanceof Node ? { el: part, update() {} } : { el: part.el, update: (d) => part.update?.(d) });
/**
 * A part of a screen that a look may draw itself. fallback(data) is the Night map's; both give { el, update(data) }.
 * When a look's part breaks, the fallback takes its place, also later in update().
 */
export function slot(name, data, fallback) {
  let part = null;
  try { const own = parts?.[name]?.(data); if (own) part = whole(own); } catch (e) { noteError(e, { quiet: true }); }
  if (!part?.el) return whole(fallback(data));
  let own = true;
  return {
    get el() { return part.el; },
    update(d) {
      if (!own) return part.update(d);
      try { return part.update(d); } catch (e) {
        noteError(e, { quiet: true });
        const old = part.el;
        own = false;
        part = whole(fallback(d));
        old.replaceWith(part.el);
        return undefined;
      }
    },
  };
}
