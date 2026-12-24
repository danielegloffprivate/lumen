// Offline support + updates.
//
// Every deploy gets its own VERSION (stamped by tools/stamp_sw.py in the GitHub workflow), so the
// browser sees a changed sw.js, installs the new version in the background, and the app shows
// "New version available". Tapping Update activates it and reloads — no half-old, half-new state.
// Topics and progress live in IndexedDB and are never touched by updates.
//
// The file list between <files> and </files> is generated: run `python tools/stamp_sw.py lumen`
// after adding or removing files (the deploy workflow does it automatically).

const VERSION = 'lumen-dev'; // <build>
const DEV = VERSION.endsWith('-dev');
const PACKS = 'packs'; // ready-made packs (see readymade.js) — not versioned, never cleared by an update

const SHELL = [
  // <files>
  './',
  './css/app.css',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon.svg',
  './icons/start-375x667.png',
  './icons/start-375x812.png',
  './icons/start-390x844.png',
  './icons/start-393x852.png',
  './icons/start-402x874.png',
  './icons/start-428x926.png',
  './icons/start-430x932.png',
  './icons/start-440x956.png',
  './index.html',
  './js/ai/claude.js',
  './js/ai/coach.js',
  './js/ai/figures.js',
  './js/ai/pipeline.js',
  './js/ai/prompts.js',
  './js/ai/verify.js',
  './js/app.js',
  './js/core/active-time.js',
  './js/core/autosave.js',
  './js/core/backup.js',
  './js/core/calculator.js',
  './js/core/db.js',
  './js/core/drafts.js',
  './js/core/icons.js',
  './js/core/layers.js',
  './js/core/mc.js',
  './js/core/memory.js',
  './js/core/motion.js',
  './js/core/registry.js',
  './js/core/router.js',
  './js/core/schema.js',
  './js/core/sidebar.js',
  './js/core/speech.js',
  './js/core/storage-alert.js',
  './js/core/store.js',
  './js/core/task.js',
  './js/core/text-size.js',
  './js/core/ui.js',
  './js/core/update.js',
  './js/core/usage.js',
  './js/data/course/biologie.json',
  './js/data/course/chemie.json',
  './js/data/course/deutsch.json',
  './js/data/course/ef-pp.json',
  './js/data/course/englisch.json',
  './js/data/course/franzoesisch.json',
  './js/data/course/geographie.json',
  './js/data/course/geschichte.json',
  './js/data/course/mathematik.json',
  './js/data/course/musik.json',
  './js/data/course/physik.json',
  './js/data/course/sf-physik-am.json',
  './js/data/demo-math.js',
  './js/data/demo.js',
  './js/data/exercises/biologie.json',
  './js/data/exercises/chemie.json',
  './js/data/exercises/deutsch.json',
  './js/data/exercises/ef-pp.json',
  './js/data/exercises/englisch.json',
  './js/data/exercises/franzoesisch.json',
  './js/data/exercises/geographie.json',
  './js/data/exercises/geschichte.json',
  './js/data/exercises/index.js',
  './js/data/exercises/maths/area.js',
  './js/data/exercises/maths/choose.js',
  './js/data/exercises/maths/curve.js',
  './js/data/exercises/maths/guess.js',
  './js/data/exercises/maths/index.js',
  './js/data/exercises/maths/line.js',
  './js/data/exercises/maths/mistake.js',
  './js/data/exercises/maths/proof.js',
  './js/data/exercises/maths/route.js',
  './js/data/exercises/maths/slope.js',
  './js/data/exercises/musik.json',
  './js/data/figures/biologie.json',
  './js/data/figures/chemie.json',
  './js/data/figures/deutsch.json',
  './js/data/figures/ef-pp.json',
  './js/data/figures/englisch.json',
  './js/data/figures/franzoesisch.json',
  './js/data/figures/geographie.json',
  './js/data/figures/geschichte.json',
  './js/data/figures/mathematik.json',
  './js/data/figures/musik.json',
  './js/data/figures/physik.json',
  './js/data/figures/sf-physik-am.json',
  './js/data/found-index.json',
  './js/data/lernziele/bg-sf.json',
  './js/data/lernziele/bg.json',
  './js/data/lernziele/biologie.json',
  './js/data/lernziele/chemie.json',
  './js/data/lernziele/deutsch.json',
  './js/data/lernziele/ef-am.json',
  './js/data/lernziele/ef-biologie.json',
  './js/data/lernziele/ef-chemie.json',
  './js/data/lernziele/ef-geographie.json',
  './js/data/lernziele/ef-geschichte.json',
  './js/data/lernziele/ef-philosophie.json',
  './js/data/lernziele/ef-physik.json',
  './js/data/lernziele/ef-pp.json',
  './js/data/lernziele/ef-wr.json',
  './js/data/lernziele/geographie.json',
  './js/data/lernziele/geschichte.json',
  './js/data/lernziele/griechisch.json',
  './js/data/lernziele/latein.json',
  './js/data/lernziele/mathematik.json',
  './js/data/lernziele/musik-sf.json',
  './js/data/lernziele/musik.json',
  './js/data/lernziele/physik.json',
  './js/data/lernziele/sf-bio-chemie.json',
  './js/data/lernziele/sf-physik-am.json',
  './js/data/lernziele/sf-ppp.json',
  './js/data/lernziele/sf-wr.json',
  './js/data/lernziele/zweitsprache.json',
  './js/data/matura.js',
  './js/games/cloze.js',
  './js/games/drill.js',
  './js/games/explain.js',
  './js/games/flashcards.js',
  './js/games/frame.js',
  './js/games/gaps.js',
  './js/games/hands/balance.js',
  './js/games/hands/build.js',
  './js/games/hands/chain.js',
  './js/games/hands/chart.js',
  './js/games/hands/clues.js',
  './js/games/hands/decide.js',
  './js/games/hands/gauge.js',
  './js/games/hands/genes.js',
  './js/games/hands/index.js',
  './js/games/hands/keys.js',
  './js/games/hands/kit.js',
  './js/games/hands/label.js',
  './js/games/hands/mark.js',
  './js/games/hands/sort.js',
  './js/games/hands/spot.js',
  './js/games/hands/swap.js',
  './js/games/hands/timeline.js',
  './js/games/index.js',
  './js/games/match.js',
  './js/games/maths/area.js',
  './js/games/maths/choose.js',
  './js/games/maths/curve.js',
  './js/games/maths/frame.js',
  './js/games/maths/guess.js',
  './js/games/maths/index.js',
  './js/games/maths/kit.js',
  './js/games/maths/line.js',
  './js/games/maths/mistake.js',
  './js/games/maths/proof.js',
  './js/games/maths/route.js',
  './js/games/maths/slope.js',
  './js/games/maths/speak.js',
  './js/games/order.js',
  './js/games/quiz.js',
  './js/games/truefalse.js',
  './js/games/worked.js',
  './js/math/ai.js',
  './js/math/ask.js',
  './js/math/decimals.js',
  './js/math/expr.js',
  './js/math/input.js',
  './js/math/photo.js',
  './js/math/render.js',
  './js/math/slips.js',
  './js/math/speak.js',
  './js/math/templates.js',
  './js/math/units.js',
  './js/matura/ai.js',
  './js/matura/autosource.js',
  './js/matura/choose.js',
  './js/matura/course.js',
  './js/matura/estimate.js',
  './js/matura/journeys.js',
  './js/matura/mega.js',
  './js/matura/model.js',
  './js/matura/performance.js',
  './js/matura/plan.js',
  './js/matura/preview.js',
  './js/matura/readymade.js',
  './js/matura/recut.js',
  './js/matura/repair.js',
  './js/matura/rhythm.js',
  './js/matura/saga.js',
  './js/matura/wins.js',
  './js/sources/index.js',
  './js/sync/engine.js',
  './js/sync/merge.js',
  './js/sync/notice.js',
  './js/sync/service.js',
  './js/sync/supabase.js',
  './js/views/add.js',
  './js/views/backup.js',
  './js/views/block.js',
  './js/views/common.js',
  './js/views/drawing.js',
  './js/views/echo.js',
  './js/views/exam-clock.js',
  './js/views/exam-core.js',
  './js/views/exam-parts.js',
  './js/views/exam-result.js',
  './js/views/exam.js',
  './js/views/examples.js',
  './js/views/figure.js',
  './js/views/form.js',
  './js/views/home.js',
  './js/views/journeys.js',
  './js/views/knowledge.js',
  './js/views/matura-setup.js',
  './js/views/matura.js',
  './js/views/mega-edit.js',
  './js/views/mega.js',
  './js/views/music-glyphs.js',
  './js/views/oral.js',
  './js/views/plan.js',
  './js/views/play.js',
  './js/views/profile.js',
  './js/views/settings.js',
  './js/views/setup-rules.js',
  './js/views/story-parts.js',
  './js/views/story-recall.js',
  './js/views/story.js',
  './js/views/subject.js',
  './js/views/sync.js',
  './js/views/topic.js',
  './js/views/trial.js',
  './manifest.webmanifest',
  './vendor/anthropic/LICENSE',
  './vendor/anthropic/sdk.mjs',
  './vendor/katex/LICENSE',
  './vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  './vendor/katex/katex.min.css',
  './vendor/katex/katex.mjs',
  './vendor/pdfjs/LICENSE',
  './vendor/pdfjs/pdf.min.mjs',
  './vendor/pdfjs/pdf.worker.min.mjs',
  './vendor/supabase/LICENSE',
  './vendor/supabase/supabase-js.mjs',
  // </files>
];

self.addEventListener('install', (e) => {
  // cache: 'reload' bypasses the HTTP cache, so a new version never picks up old files.
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))));
  // No skipWaiting here: the new version waits until the user taps "Update" (see js/core/update.js).
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
  if (e.data === 'version') e.ports[0]?.postMessage(VERSION);
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lumen-') && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'api.anthropic.com') return; // never cache API traffic
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin) return; // everything the app needs is stored with it (vendor/)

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

  e.respondWith(caches.open(VERSION).then(async (cache) => {
    const key = req.mode === 'navigate' ? './index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: sameOrigin });
    const network = () => fetch(req).then((res) => {
      if (res.ok && req.mode !== 'navigate') cache.put(req, res.clone());
      return res;
    });
    // Released versions: app files are fixed per VERSION, so cache-first is correct and instant.
    // Dev (local preview): serve cache, refresh in the background.
    if (cached && sameOrigin && !DEV) return cached;
    if (cached) { e.waitUntil(network().catch(() => {})); return cached; }
    return network().catch(() => (req.mode === 'navigate' ? cache.match('./index.html') : Response.error()));
  }));
});
