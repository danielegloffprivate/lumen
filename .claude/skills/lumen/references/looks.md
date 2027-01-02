# Looks

A look changes drawing, colour and type of the whole app, nothing else. Night map (`night`) is built in, the default and the fallback for everything. The others: daylight, prism, timetable, lamplight, trail, connection. The choice is kept on the device (`core/look.js`).

## What a look consists of

| File | Holds |
|---|---|
| `lumen/css/looks.css` | the colour tokens of every look (always loaded, small) |
| `lumen/looks/<id>/look.css` | everything else, every rule under `html[data-look="<id>"]`; its `@font-face` rules at the top level of this file |
| `lumen/looks/<id>/look.js` | `export default { slotName(data) { … } }`: the parts it draws itself. `export const files = ['x.webp']`: pictures to fetch before switching on |
| `lumen/looks/<id>/fonts/` | woff2 files with their licence |

**A look builder touches only `lumen/looks/<id>/` and its own block in `css/looks.css`.** Need something in a shared file? Ask the owner of the shared files; don't build around it.

**Grounds.** Inside `.on-head` (a coloured header) and `.on-lit` (paper that stands out) all tokens change to colours that are readable there. In a slot, put the class on your element. For anything else (`.exam-ask`, `.up-card`, `#sidebar`) add your selector, with `html[data-look="<id>"]` in front, to the lists at the top of `css/looks.css`.

**Colours and fonts.** `--accent` only for filled buttons, with `--accent-ink` on it; words, lines and bars take `--accent-sign`. See-through layers: `rgb(var(--tint) / .1)`. Fonts: `--font-ui`, `--font-head`, `--font-read`; `@font-face` goes into `look.css` with the names from `css/looks.css`.

Use CSS first. Use a slot only when the drawing needs data or another arrangement.

## Slots

`slot(name, data)` returns `{ el, update(data) }`. A slot that is missing or throws is drawn by Night map, also when `update` throws.

- `el` is one real element (no fragment). Return the same `el` for its whole life; `update` changes it.
- `data` is always complete, in `update` too, and may be the same object as before: copy what you compare.
- `data.parts` holds **finished elements** with their texts, taps and names. Place every one of them once, in the order given in the table, and never copy or rebuild them. A forgotten part is put at the end of `el`, with the warning "This look forgot …".
- Hidden parts keep their `hidden`. Don't set or remove it, and don't let `display` override it.
- Give your drawings `aria-hidden="true"`: the parts already say everything.
- No fetching, no storage, no imports except `core/ui.js` (`h`) and `core/icons.js`. Don't start timers that outlive `el`. No text of your own.
- Create no `id`s that can appear twice (SVG gradients: put the look's name in front).

| Slot | Where | `parts`, in order | `update` comes |
|---|---|---|---|
| `homeTop` | all of Home | `menu, hello, where, button, today, small, whole, news, wins, add, safety` | when the numbers are there, and each time you come back to the app |
| `dayLine` | line and legs of the day: inside Home's `today`, Mega Story, Study plan | none | never, it is drawn new each time |
| `sceneHead` | head of a story, stays at the top | `close, progress, intro` | on every step inside a scene and at each new scene |
| `sceneTitle` | top of each scene's text | `kicker, heading` (heading can be null) | never |
| `examHead` | block, topic, trial and oral exam | `close, title, sub, right` (right can be null: count button or clock) | on every answer and question |
| `roundHead` | "2 of 8" in games, exercises, returning questions | `extra` (rare) | never |
| `maturaHead` | top of Matura | `bar` | once, when the data is there |
| `editHead` | top of Edit Mega Story | `bar, note` (note is a new element in every update: replace the old one; missing until `ready`) | when the data is there and after each change |

### Data

```js
homeTop: {
  state: 'next',            // see "States"
  step: {                   // null when there is nothing to play, and in all setup states
    kind: 'story',          // story, continue, practice, exam, secure, review, explain, oral, repair, fresh, round
    title: 'Die sieben SI-Basisgrössen und ihre Einheiten',
    subject: 'Physik', subjectId: 'physik',   // both can be ''
    detail: 'scene 3 of 10',                  // another kind: 'Block exam', 'Repetition', …
    scene: 3, scenes: 10,                     // only for stories: never draw scenes without them
    min: 6,                                   // 0 = unknown: draw no minutes
    started: true },
  day: { …as dayLine, without show } }       // null while loading, in setup states and on exam day

dayLine: {
  show: { line: true, legs: true },          // draw only what is true
  text: '1 h 15 min left today', side: 'Leg 2 of 3',   // the words to show; side can be ''
  total: 115, left: 75, share: 0.35,         // minutes of the whole day; share = done, 0 to 1
  over: false, mini: false,                  // mini = "Only 5 minutes today"
  legs: [{ n: 1, goal: 38, done: 38, finished: true, now: false }, { n: 2, goal: 39, done: 2, finished: false, now: true }, …],
  legsText: '1 of 3 legs done' }             // aria-label of the legs (role="img")

sceneHead: {
  phase: 'scene',  // intro, scene, practice, recall (questions on coming back), pause, round (last questions), done
  at: 2, part: 0.4,          // scene in view, from 0, and how much of it is done. In round and done, at = scenes
  scenes: 14, steps: 15,     // steps = scenes, plus one when there are last questions. at can be equal to steps (done)
  text: 'Scene 3 of 14', heading: 'Die Bodenfläche',   // heading is raw text and can hold **bold** or $formulas$
  title: 'Grössen, Einheiten und Dimensionen', lang: 'de', subject: { id: 'physik', name: 'Physik' } }   // null for own material

sceneTitle: { at: 2, scenes: 14, before: 'Das Velo-Tacho', lang: 'de', subject }   // before = heading of the last scene or ''

examHead: { kind: 'block', title: 'Block exam', subject,   // kind: block, topic, trial, oral
  states: ['ok', 'open', 'bad', …], at: 3 }   // at = -1: overview. states = []: no line (before the start, result, oral)

roundHead: { i: 1, n: 8, done: 1, unit: 'Question', text: '2 of 8' }   // done = i + 1 once it is answered. n can be over 30

maturaHead: { state: 'ready',                // loading, setup (nothing set up yet), ready
  next: { part: 1, iso: '2027-08-20', text: '20 Aug 2027', days: 238, over: false, assumed: false, line: 'Next exam in 238 days' },  // or null
  dates: [{ part: 1, …as next, without line }, { part: 2, … }],   // an entry can be null; both can be the same day
  soFar: '6 scenes, 1 story, 1 exam passed' }                     // or ''

editHead: { state: 'ready',                  // loading, no-plan, ready
  goal: 115, goalText: '1 h 55 min', leftText: '1 h 10 min left',  // leftText can be '' or 'Done for today'
  fixed: 58, vary: 57, fixedText: '58 min', varyText: '57 min' }
```

Notes
- **The main button may stand inside your drawing.** `parts.button` is the finished link (`.mega-btn`): put it into the sign, tile or panel you draw. Its inside changes by itself: `.mega-kicker`, `b` (title), and a last `span` with `.s-subject`, `.s-sep`, `.s-detail`, `.s-min`. Arrange these with CSS (hide `.s-sep`, make the `span` a grid or `display: contents`). In setup states that `span` holds plain text only. Don't put elements into it; use `::before` and `::after`.
- `parts.today` holds the `dayLine` slot and sometimes a sentence. It may stand above or below the button.
- `progress` in `sceneHead` is the live, accessible bar. Draw your own strip if you like: then give `progress` the class `sr-only` and keep it.
- `el` of `sceneHead` needs the class `topbar`, with `intro` as its direct child: the calculator button is put in front of it. The same for the first `.topbar` in `examHead`, where the calculator goes to the end. Keep the head low: it stays on the screen while reading.
- `examHead`: fallback classes `.topbar`, `.exam-title` around title and sub, `.exam-line` around the dots.
- `maturaHead`: when you write the next exam large, hide the same line in the panel below: `#panel-subjects > summary .small`.
- `editHead`: the words that belong to it are "Today", "Fixed: stories, exercises, exams" and "Varies: practice, repetition, questions", always with their minutes.

### Example

```js
import { h } from '../../js/core/ui.js';

export default {
  dayLine({ show, text, side, legs, legsText }) {
    const el = h('div', { class: 'tt-day' },
      show.line ? h('p', { class: 'today-line' }, h('b', { class: 'num' }, text), side ? h('span', { class: 'num' }, side) : null) : null,
      show.legs ? h('ol', { class: 'tt-legs', role: 'img', 'aria-label': legsText }, legs.map((l) => h('li', { class: l.finished ? 'done' : l.now ? 'now' : '' }))) : null);
    return { el, update() {} };
  },
  homeTop(data) {
    const { menu, hello, where, button, ...rest } = data.parts;
    const sun = h('i', { class: 'tt-sun', 'aria-hidden': 'true' });
    const el = h('div', { class: 'tt-home' }, h('div', { class: 'topbar' }, menu), hello, where, h('div', { class: 'tt-panel' }, sun, button), Object.values(rest));
    const update = ({ state, day }) => { el.dataset.state = state; el.style.setProperty('--share', day ? day.share : 0); };
    update(data);
    return { el, update };
  },
};
```

## What CSS can hold on to

| Selector | Meaning |
|---|---|
| `body[data-view]` | the screen: `home, mega, story, exam, trial, oral, play, matura, matura-setup, matura-mega, subject, topic, lb, plan, knowledge, add, settings, sync, …` |
| `.screen[data-state]` | Home's state, see below |
| `.screen[data-phase]` | in a story: the phases of `sceneHead` |
| `.mega-stage[data-moment]` | Mega Story between steps: `step, leg-end, break, done, rest, empty, offline, loading` |
| `[data-subject]` | the subject: on `.screen` (Home: the next step's), `.mega-btn`, `.next-step`, `.subject-row`, `.plan-subject`, `.up-card`, `.echo`. Values: `deutsch franzoesisch italienisch englisch spanisch russisch griechisch latein mathematik biologie chemie physik geschichte geographie bg musik bio-chemie physik-am am wr ppp philosophie pp`. Missing for own material: always have a colour without it |
| `.next-step`, `.btn-main` | the big button of the Mega Story, with `data-kind` |
| `.scene-title`, `.exam-ask` | heading of a scene, and kicker with question in an exam. For exams there is no slot: `.exam-ask` is CSS only |
| `.options > .option` with `.picked`, `.right`, `.wrong`, `:disabled` | answers, the same in stories, exams and games |
| `.exam-nav` with `.exam-back`, `.exam-all`, `.exam-next` | the buttons of an exam. `.primary` on the last one only when there is an answer |
| `.group[data-part]`, `.rows[data-part]` | first and second exam part in Matura |
| `.subject-row[data-state]` | `empty` (no blocks), `new`, `started`; with `--learned` and `--passed` from 0 to 1 |
| `#panel-coming` | "Coming up", on Matura and Edit Mega Story (`views/coming-up.js`): `.up-next` (what comes next; `.vary` = repetition) and `.up-active` (started blocks, in `--up`, the look's red), each a `.up-row` of `.up-card` to swipe |
| `.plan-block[data-state]` | `done, open, next, later`; `.on` = tapped |
| `#panel-subjects`, `-stats`, `-mistakes`, `-journeys`, `-coming`, `-mega-order`, `-mega-repeat` | the panels |
| `#sidebar`, `.side-head`, `.wordmark`, `.side-main a.active`, `.side-quick` | the menu |

## Try it

`node states.js <id> 390` (and 320) opens the real app in about 50 states with two browsers, takes pictures and reports errors, forgotten parts, anything too wide and text that sticks out of the main button; `only=home,exam` makes it shorter. During the first build it is in the lead's scratch folder, not in the repository. Needs `node tests/server.mjs lumen 5191`. Afterwards `npm run check:quick`.

## States

Each look has to show all of these well. `states.js` (see "Try it") makes them.

| `homeTop` state | What it is | step / day |
|---|---|---|
| `loading` | the first moment; grey `.skeleton` bars in button and today | – / – |
| `setup`, `setup-half` | first day; setup left halfway | – / – |
| `exam-day`, `dates-past`, `no-dates` | today is an exam; a new date is needed; none was entered | – / – |
| `no-blocks`, `offline` | blocks still have to load; no internet to load them. `today` holds a sentence instead of the day | – / day (don't show its numbers) |
| `next` | the normal case | yes / yes |
| `resumed` | a step was started | yes / yes |
| `round` | a round of questions left halfway: `kind: 'round'`, no subject, no minutes | yes / yes |
| `done` | done for today; button is quiet (`.done`), says "If you like" | yes or null / yes, `over` |
| `rest`, `all-done` | the rest waits until tomorrow; everything is done | – / yes |

In every state also: short day (`mini`, one leg, `whole` instead of `small`), one leg only (15 minutes), the line `news` (once: there are looks), the line `wins`, the line `safety` with two buttons (backup), a sentence in `today` when not everything fits.

Everywhere: titles up to 92 characters, never cut («Liberalismus, Konservatismus, Nationalismus: die politischen Strömungen des 19. Jahrhunderts»), headings with formulas, 25 scenes, more than 30 questions, options up to 133 characters, 320 px width, text size 125 %, landscape, 12 subjects with long names («Physik und Anwendungen der Mathematik»), subjects without blocks (quiet, no 0 % bar), reduced motion.

## What never changes

- Every word, and the order and place of the buttons. Menu top left on main pages; back or close top left elsewhere. "Restart block" last.
- Right and wrong always with their sign and words, not by colour alone. Feedback above the button. If red is the look's colour, mistakes need another one.
- The order of the subjects. The one main button per screen. "I don't know" and "Skip" stay as easy to find as now.
- **No invented data.** A leg has minutes only: no subject, no title, no list for later today, no clock time for when you are done.
- Class names (the calculator, the press effect and the tests need them), focus rings, texts for screen readers.
- Tap areas at least 44 px. Contrast 4.5 : 1 for text, 3 : 1 for large text and signs.
- Sharp corners. Tiles have a soft shadow and no outline, except where the look's design says otherwise. `clip-path` cuts off shadows: use `filter: drop-shadow` on a parent that stands still.
- Behind the phone's clock (`env(safe-area-inset-top)`) the ground is dark or strong: an installed iPhone app writes the time in white.
- No moving filters, blurs or shadows, no drawing in JS that takes over 5 ms. Motion only with `transform` and `opacity`, and none with `prefers-reduced-motion`.
- Colours only as tokens where the app has tokens; drawings, graphs and formulas follow them.
- No logo, name or sign of a company.

## A new look

1. Add it to `LOOKS` in `core/look.js` and to the copy in `boot.js`; add its colours, all tokens the others have, to `css/looks.css`.
2. Make `looks/<id>/look.css` and `look.js` (`export default {};` is enough), fonts with licence, and its still preview for Settings in `looks/previews/`.
3. Run the states at 390 and 320 px, then `npm run check`.
