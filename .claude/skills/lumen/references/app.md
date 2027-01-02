# Facts about Lumen

Checked 2026-12-25 against the `main` branch and the user's earlier instructions for this app. If the code or the user says otherwise, they are right: correct this file.

This file is in a public repository. Keep personal details about the user out of it.

## Where it is

- **Source:** GitHub repository `danielegloffprivate/lumen`, public. The app itself is the `lumen/` folder.
- **Live app:** https://danielegloffprivate.github.io/lumen/
- **Publishing:** every push to `main` runs all checks and then goes live for every device. Other branches are only checked. So merging to `main` *is* publishing.
- **Read first:** `README.md`, then `lumen/README.md` (the map of the code) and `tools/README.md`. The first lines of each file say what it is for.

## Goal

Get the learner through the Schweizerische Maturitätsprüfung in all subjects. One long story leads through the material with a new episode every day: short lessons, exercises, exams, and questions that come back when they are due.

What follows from that:
- The Mega Story covers only Matura material. One tap starts it. There is no quick play. Its structure is fixed (`matura/structure.js`): finish the started block, a weak block begins again, choose this Lernziel or another subject, repetition with the weakest subjects first, new block.
- Teach before testing. Never ask for something no earlier block or episode has shown.
- Never make an exam easier to fix a gap. Expand the lessons instead.
- Material must stick: enough practice in each scene, and questions that return.
- The learner can see the total study time left for the day.
- Progress is precious. No change may lose or wind back progress, saves ("journeys") or half-finished work.

## How it is built

Plain JavaScript modules, no framework, no build step, no outside servers for code. Installable, works offline, stores data on the device (IndexedDB).

| Folder in `lumen/js` | Holds |
|---|---|
| `core/` | storage, progress, returning questions, backup, updates |
| `matura/` | daily plan, Mega Story, ready-made lessons, journeys |
| `games/` | minigames; `maths/` and `hands/` hold the bigger exercises |
| `math/` | reading and checking typed answers, exercise templates |
| `views/` | the screens |
| `ai/`, `sync/`, `sources/` | Claude features, device sync, ways to add material |
| `data/` | subjects, `lernziele/` (exam goals), `found/` (lessons), `course/` (order), `exercises/`, `figures/` |

Easy to break:
- Block ids are fixed (`rm-<subject>-<lernziel>-1`, `-2` and so on). Progress hangs on them.
- If a lesson's scenes are cut differently, `matura/recut.js` has to find the learner's place again.
- Some files are generated, such as `data/found-index.json` and `games/list.js`. Run the tool that writes them; do not edit them by hand.
- Never run `tools/stamp_sw.py` in the repository. Only the publishing workflow does.

## Checks

Once: `npm ci && npx playwright install chromium`. Needs Node 22.21 or newer and Python 3.

| When | Run |
|---|---|
| While working | `npm run check:quick` |
| Before merging | `npm run check` (adds the browser, offline use and updates) |
| Exercises changed | `npm run check:exercises` (about 20 minutes in one go: run the exercise folders or ids side by side) |
| Lesson changed | `estimate_course.py`, then `build_index.py`, then `check_pack.py` on the changed files, all in `tools/found/`; also `coverage.py show <lernziel>`, which lists what the story teaches next to every exam question: does the story teach everything its exam asks? |
| A game's name, text or minutes changed | `node tools/games.mjs` |
| The order of the Mega Story changed | `node tools/simulate.mjs` (about 2 s per simulated day with all subjects; `--subjects` makes it quick) |
| Try it by hand | `npm start`, then http://localhost:5174 |

Passing checks do not prove that a lesson is right. That is the accuracy agents' job.

## Accuracy sources

- Exam goals: `lumen/js/data/lernziele/`.
- Rules for lessons and their sources: `tools/found/AGENT_BRIEF.md`. Lessons are built only from real, named sources, in our own words. Only lessons from the learner's books or from free textbooks (Serlo, Grund-Wissen, Wikibooks, Wikipedia) are on (rules: `tools/books/BRIEF.md`): every block names its page and licence. Klett, hep/Orell Füssli, Edubase and Compendio books are not read or used for new lessons without the publisher's written permission; once it is there, `tools/books/refs/<option>.json` adds their pages to the lessons. The older ones from web sources stand under `off` in `found-index.json` and are not shown; the tests still use them. What the books lack is in `tools/books/gaps.json`.
- What a lesson teaches beyond its source is named in its text (`BEYOND …` in `tools/books/texts/`, field `beyond`) and shown below the lesson. Never let the source line claim more than is true.
- English and French share their Lernziele, so their texts are called `englisch--zweitsprache-05.txt`. Typed answers there are exact (`exact: true`, `checkForm` in `core/task.js`): accents, endings and articles count.
- Correcting a lesson that has exercises: `tools/books/merge.py … --keep-exercises`, otherwise its exercises are deleted. If its blocks change, match the exercises anew.
- Exercise formats: `tools/exercises/FORMAT.md`. Drawings: `tools/figures/FORMAT.md`.

## Look and language

- Phone first. Check at 390 and 320 px wide. It is mostly used as an installed app on an iPhone, where Safari can differ from Chromium, so say when something was not tried on a real iPhone.
- Sharp corners. Tiles have a soft shadow, no outline, and react smoothly when pressed. No emojis.
- Sidebar, not a bottom bar.
- Drawings belong especially in the introductions of blocks.
- No frame story around the lessons (no Mira, Pim or regions): the user had it removed. Steps open directly.
- App texts in English. Lessons in German with Swiss spelling (`ss`, «...»), language subjects in their own language.

## Working rules

- Speed matters more than saving tokens: work in parallel, up to 50 agents in total.
- Merge to `main` only after the user says yes to that merge.
- Open a pull request only if asked.
- The repository is public: no personal details about the learner in code, comments, commits or lessons, and none in web searches.
