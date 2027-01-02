# Tools

Everything the app ships that isn't written by hand in `lumen/js` comes from here. Run all commands from the root of the repository. The first lines of each file say more.

| Command | What it does |
|---|---|
| `npm run check` | all checks before publishing (see `tests/check.mjs`) |
| `node tools/games.mjs` | writes `js/games/list.js` after a change to a game's name, text, minutes or blocks |
| `node tools/simulate.mjs` | plays the Mega Story for months with an imagined learner: is every block done before the exam? |
| `python3 tools/stamp_sw.py` | version and offline file list; only the deploy workflow runs it, on its own copy |
| **Exercises** | formats in [exercises/FORMAT.md](exercises/FORMAT.md) |
| `node tools/exercises/validate.js <file …>` | checks the tasks of the hands-on exercises |
| `python3 tools/exercises/merge.py <folder>` | puts new tasks into the app and writes the index |
| `node tools/exercises/maths-index.mjs` | writes the index of the maths exercises |
| `node tools/exercises/check.js <id\|all>` | maths exercises: checks many fresh tasks and plays them in a browser |
| `node tools/exercises/play.js <id\|all>` | plays every hands-on task in a browser |
| **Lessons** | rules in [found/AGENT_BRIEF.md](found/AGENT_BRIEF.md) |
| `python3 tools/found/write.py <text.txt>` | turns a short text into a lesson (rules: [books/BRIEF.md](books/BRIEF.md)); `write.py add <name.add.txt>` adds single blocks to one |
| `python3 tools/books/merge.py <option> <figures.json> <NN …>` | puts finished lessons into the app |
| `python3 tools/found/check_pack.py <file …>` | checks lessons |
| `python3 tools/found/coverage.py` | does each story teach everything its exam asks? |
| `python3 tools/found/scenes.py` | length of the scenes, key words, missing questions |
| `python3 tools/found/practice.py` | the two extra tasks of each scene |
| `node tools/found/hard.mjs` | exam-level calculations |
| `python3 tools/found/estimate_course.py` | minutes per Lernziel; run it before `build_index.py` |
| `python3 tools/found/build_index.py` | writes the index of the lessons; devices load changed ones again. Only lessons from books and free textbooks are on, the older ones are listed as off |
| **Drawings** | format in [figures/FORMAT.md](figures/FORMAT.md) |
| `node tools/figures/check.js <file> <folder>` | draws every illustration as a picture |
| `python3 tools/figures/geo.py` | map outlines as drawing items (needs downloaded map data) |

## Publishing from a private project

GitHub Pages needs a public project on a free account. The workflow therefore also puts the last version that passed
every check on the branch `live` (only the app, already stamped). Cloudflare Pages publishes that branch:

1. Connect the repository: production branch `live`, no build command, output folder `/`, no preview deployments.
2. Put Cloudflare Access in front of the production address, not only the previews; login by e-mail code, session one month.
3. Move the progress over (sync, or "Keep a copy" and load it at the new address), then make the project private.
   The job `deploy` (GitHub Pages) skips itself from then on.

When the login expires the app goes on offline and offers `signin.html`, the one page that always asks the server
(`sw.js`, `js/core/update.js`, tested in `tests/login.mjs`).
