// Just enough of a browser for Lumen's modules to load in Node. Nothing is drawn; tests that need a screen are in smoke.mjs.
const quiet = () => {};
const target = { addEventListener: quiet, removeEventListener: quiet, dispatchEvent: () => true };
const storage = () => {
  const m = new Map();
  return { getItem: (k) => m.get(String(k)) ?? null, setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(String(k)); } };
};
const set = (name, value) => Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });

set('window', globalThis);
for (const [k, v] of Object.entries(target)) globalThis[k] ??= v;
set('location', { hash: '', href: 'http://localhost/', origin: 'http://localhost', pathname: '/', protocol: 'http:' });
set('history', { length: 1, state: null, back: quiet, pushState: quiet, replaceState: quiet });
set('navigator', { onLine: true, language: 'de-CH', userAgent: 'node' });
set('localStorage', storage());
set('sessionStorage', storage());
set('matchMedia', () => ({ matches: false, ...target }));
set('document', {
  ...target, visibilityState: 'visible', hidden: false, body: { classList: { contains: () => false } }, documentElement: {},
  querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
});
