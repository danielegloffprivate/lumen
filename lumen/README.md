# How Lumen is built

Plain JavaScript modules, no framework, no build step, no CDN. How to run, check and publish it: [README in the repository root](../README.md). The first lines of every file say what it is for; this page is the map.

## Where things are
```
index.html          security policy, skeleton, start pictures
sw.js               offline copy and updates
css/                app.css (Night map and everything shared), looks.css (colours and fonts of the other looks)
looks/              one folder per look: look.css, look.js (parts it draws itself), fonts; previews/ for Settings
js/
  boot.js           the chosen look before the first paint; repair screen, if the app doesn't start
  app.js            start and routes; every screen but Home is loaded when it is opened
  core/             db (IndexedDB), store (topics, progress, settings), schema (format of a block), registry (plugins), router, layers
                    (what the phone's "back" closes), ui, memory (questions that come back), drafts (half-finished work), backup, update, errors,
                    look (the looks: switching, parts a look may draw)
  matura/           model (what is covered and mastered), plan (minutes per day), structure + mega + choose (Mega Story), weak (what you struggle with), rhythm (your changes to it),
                    readymade + recut (ready-made lessons), course (order of learning), estimate, performance, journeys, repair, autosource, ai
  games/            minigames; maths/ and hands/ hold the bigger exercises; frame.js is the round they share
  math/             reading and checking typed answers (expr, ask, units, slips), exercise templates, formulas
  ai/               everything that talks to Claude; all prompt text is in prompts.js
  sync/             sync with your own Supabase project
  sources/          ways to add material
  views/            the screens
  data/             matura.js (subjects), lernziele/, found/ (lessons), course/, exercises/, figures/
vendor/             bundled libraries, see vendor/README.md
```

## Your data
Everything is stored on the device: topics, blocks, files and progress in IndexedDB, the app in the cache `files`, the ready-made lessons in the cache `packs`. Only Claude and sync need a connection, and both are optional.

- **Backup**: one file with everything you did and added, without the API key and without the ready-made lessons. Restoring never winds anything back: each record is combined with the one on the device, as in sync.
- **Sync** (`sync/engine.js`): pull, merge, push. `sync/merge.js` decides how two versions are combined; for progress the best of both counts.
- **Journeys** (`matura/journeys.js`): several states of your progress side by side. Starting again keeps the old journey.

## Start, offline use and updates
- `index.html` shows a skeleton at once. If the app doesn't start, `boot.js` offers "Try again" and "Reload without the cache"; neither touches your progress. `boot.js` depends on nothing else and must stay readable for old browsers.
- KaTeX, the games and all screens except Home come when they are needed; right after the start the next likely ones are loaded.
- The deploy workflow runs `tools/stamp_sw.py` on its copy: it writes the content hash of every file and a new version into `sw.js`. A device downloads only files whose hash changed, and checks each one. A new version is used only when it is complete, so versions never mix. In the repository the list is empty and the version is `lumen-dev`: then the network comes first.
- Drawings, exercises and the PDF reader are stored after the app itself; on a slow or data-saving connection, when they are first used.
- "Update" waits until no story, game or exam is open, also in other tabs (`core/update.js`).
- The security policy in `index.html` allows the app's own files, Claude's API and Supabase. Nothing else can be loaded: a new outside address has to be added there.

## Mega Story and plan
- `matura/plan.js` turns the time until the exams into minutes per day, with a reserve. Minutes come from what is in a block (`estimate.js`) and from your own speed.
- The structure of the story is fixed (`matura/structure.js`): 1. finish the block you started, 2. a weak block begins again, 3. you choose: this Lernziel or another subject, 4. repetition, weakest subjects first, 5. the new block, and again from 1 until the day's goal (with its 10 % on top) is reached. A new day goes on where the last one stopped. To change the order or a number, change that file; no saved data depends on it.
- `choose.js` has one small function per rule, `mega.js` runs the day and saves where the loop is, `preview.js` looks ahead with the same rules. How much is repeated is set in "Edit Mega Story" (`rhythm.js`).
- `weak.js` finds what you struggle with from the answers Lumen remembers anyway: a finished block of whose questions you knew less than 60 % on a later day, a Lernziel with the same, or an exam failed twice. Such a block begins again by itself, at most one a day while there are new ones, and rests a week after it.
- `node tools/simulate.mjs` plays the whole story with an imagined learner, to see after a change whether everything is done before the exam.
- Inside a subject, one Lernziel comes after the other, the easiest first but never before the ones it builds on (`course.js`; maps in `data/course/`). A block that uses what another subject teaches (derivatives in the Schwerpunktfach) waits for it: `needs` in those maps. Your own order wins.
- Every answered question comes back: wrong → on the next study day, guessed → soon, right and sure → after 3, 7, 14, 30, 60 days (`core/memory.js`).
- A block is complete when its exam is passed and, if it has calculations, when its exercises are secure (3 right in a row). A Lernziel is **covered** when a block teaches it and **mastered** when every block covering it is complete. The mock exam of a subject opens when all its Lernziele are mastered.

## Ready-made lessons
- One file per Lernziel: `data/found/<subject>/<lernziel>.json`, listed with a content hash in `data/found-index.json`. `matura/readymade.js` puts those into the database whose Lernziel is switched on.
- Topics and blocks have fixed ids (`rm-<subject>-<lernziel>`, `…-1`). They stay on the device; only progress, remembered questions and the switches are synced.
- A changed lesson is loaded again under the same ids. If its story was cut into other scenes, `recut.js` finds the place where you were.
- After editing: `python3 tools/found/build_index.py`. More tools: [tools/README.md](../tools/README.md).

## Generate with Claude
- For a Lernziel without a ready-made lesson, Claude searches one to three good sources and makes blocks only from them: through a prompt you copy into a Claude chat (no extra cost), or automatically with your API key (`matura/autosource.js`).
- Your own material works the same way: material → outline → blocks (`ai/pipeline.js`). Blocks with calculations are recomputed in a second pass (`ai/verify.js`), and exercise templates that can't produce valid numbers are dropped.
- Lumen shows only blocks made from real sources. Topics written without any are deleted (`purgeClaudeWritten`).
- `core/usage.js` adds up tokens and an estimated price per month.

## Add a minigame
1. Copy `js/games/quiz.js` to `js/games/mygame.js` and change `id`, `name`, `icon`, `blurb`, `minutes`, `available(lb)` and `mount(root, { lb, finish, ui })`.
2. Add the file to the list in `tools/games.mjs`, and say in `NEEDS` in `js/games/index.js` when a block has enough for it.
3. Run `node tools/games.mjs`, then `npm run check`.

New kinds of data need a field in `BLOCK_SCHEMA` and `normalizeBlock` (`core/schema.js`) and a description in `ai/prompts.js`.

## Add an input type (YouTube, EPUB, …)
Call `registerSource({ id, label, render(root, onReady) })` in `js/sources/index.js`. The source you pass to `onReady` needs `text` or `pdfBase64`, plus a `name`.
