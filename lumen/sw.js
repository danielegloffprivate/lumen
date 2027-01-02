// Offline support + updates.
//
// tools/stamp_sw.py writes two things into this file when the app is published: a new VERSION, and FILES, the content
// hash of every file. The changed sw.js makes the browser install the new version in the background, and the app shows
// "New version available" (js/core/update.js). Topics and progress live in IndexedDB and are never touched by updates.
//
// All files sit in one cache under "<path>?h=<hash>". A version only ever asks for its own hashes, and what the server
// sends is checked against them. So files that didn't change are kept instead of downloaded again, and two versions
// can't mix. In the repository FILES is empty: a local preview always takes the current files and keeps the last ones.

const VERSION = 'lumen-dev'; // <build>
const FILES = {
  // <files>
  // </files>
};
const DEV = VERSION.endsWith('-dev');
const CACHE = 'files';
const PACKS = 'packs'; // ready-made packs (see readymade.js): not versioned, never cleared by an update

// Big parts that not every learner needs. They are stored after the start, in the background or when first used.
// Of the looks these are the fonts and pictures; choosing a look in Settings fetches its own (js/core/look.js).
const LATER = /^\.\/(js\/data\/(figures\/|exercises\/.*\.json$|exercises\/maths\/)|js\/games\/maths\/|vendor\/(anthropic|pdfjs|supabase)\/|looks\/.*\.(woff2|webp|jpe?g|png|svg|txt)$)/;
const CODE = /\.(m?js|css|html)$/;

const keyOf = (path) => `${path}?h=${FILES[path]}`;
const toUrl = (key) => new URL(key, self.location).href;

async function sha(buffer) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buffer));
  return [...d.subarray(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Downloads a file in exactly this version. The browser's own copy will do if it is the right one (first visit). */
async function download(path) {
  for (const cache of ['default', 'reload']) {
    const res = await fetch(path, { cache });
    if (!res.ok) continue;
    const body = await res.arrayBuffer();
    if (await sha(body) === FILES[path]) {
      return new Response(body, { headers: { 'content-type': res.headers.get('content-type') || 'application/octet-stream' } });
    }
  }
  throw new Error(`${path} is not the version that was published`);
}

/** Stores the files that aren't there yet, a few at a time. What arrived stays, so a broken download goes on later. */
async function store(paths, atOnce) {
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const todo = paths.filter((p) => !have.has(toUrl(keyOf(p))));
  let failed = null;
  const next = async () => {
    for (let p; !failed && (p = todo.shift());) {
      try { await cache.put(keyOf(p), await download(p)); } catch (e) { failed = e; }
    }
  };
  await Promise.all(Array.from({ length: atOnce }, next));
  if (failed) throw failed;
}

self.addEventListener('install', (e) => {
  if (DEV) return;
  e.waitUntil((async () => {
    await store(Object.keys(FILES).filter((p) => !LATER.test(p)), 6);
    // Extras this device already has in an older version: bring them along, so nothing is missing offline after the update.
    // (Before FILES had hashes, each version kept its files in a cache of its own: 'lumen-…'.)
    const had = new Set();
    for (const k of await caches.keys()) if (k === CACHE || k.startsWith('lumen-')) for (const r of await (await caches.open(k)).keys()) had.add(r.url.split('?')[0]);
    // The maths exercises import each other, so with one of them come all, also files that are new.
    const maths = /\/maths\//, hadMaths = [...had].some((u) => maths.test(u));
    await store(Object.keys(FILES).filter((p) => LATER.test(p) && (had.has(toUrl(p)) || (hadMaths && maths.test(p)))), 2).catch(() => { /* fetched when needed */ });
  })());
  // No skipWaiting: the new version waits until the user taps "Update".
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
  if (e.data === 'version') e.ports[0]?.postMessage(VERSION);
  if (e.data === 'store the rest' && !DEV) e.waitUntil(store(Object.keys(FILES), 2).catch(() => { /* goes on at the next start */ }));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('lumen-')) await caches.delete(k); // caches of versions before FILES had hashes
    // An even newer version may be storing its files right now: then it tidies up when its turn comes.
    if (!DEV && !self.registration.installing && !self.registration.waiting) {
      const cache = await caches.open(CACHE), mine = new Set(Object.keys(FILES).map((p) => toUrl(keyOf(p))));
      for (const r of await cache.keys()) if (!mine.has(r.url)) await cache.delete(r);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Claude and sync: never stored. Everything else comes with the app (vendor/).

  // Ready-made packs: their own cache (filled by storeAllPacks in readymade.js), kept across updates.
  // The URL carries the pack's content hash (?v=…), so an exact match is always the right version.
  if (url.pathname.includes('/js/data/found/')) {
    e.respondWith(caches.open(PACKS).then(async (cache) => {
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && url.search) cache.put(req, res.clone());
      return res;
    }));
    return;
  }

  if (/\/signin(\.html)?$/.test(url.pathname)) return; // the way to the login page of a protected address: has to reach the server

  const path = req.mode === 'navigate' ? './index.html' : `.${url.pathname.slice(new URL('.', self.location).pathname.length - 1)}`;
  if (path === './sw.js') return; // js/boot.js asks for it to see whether there is a connection
  if (DEV) e.respondWith(preview(req, path));
  else if (FILES[path]) e.respondWith(serve(req, path));
});

/** iPhones keep scripts in memory and may take an old one after an update, without asking here. no-cache: always ask. */
const ask = (res) => { const headers = new Headers(res.headers); headers.set('cache-control', 'no-cache'); return new Response(res.body, { headers }); };

async function serve(req, path) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(keyOf(path));
  if (hit) return ask(hit);
  try {
    const res = await download(path);
    cache.put(keyOf(path), res.clone()).catch(() => { /* storage full: still works online */ });
    return ask(res);
  } catch (err) {
    // A newer version was published in the meantime. Code must not mix, so the page asks again after the update; data may.
    self.registration.update().catch(() => {});
    return CODE.test(path) || err instanceof TypeError ? Response.error() : fetch(req);
  }
}

/** Local preview: the server's current file; the last one seen when the server is off. */
async function preview(req, path) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) await cache.put(path, res.clone());
    return res;
  } catch {
    return await cache.match(path) || Response.error();
  }
}
