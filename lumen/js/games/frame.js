// The frame every game and exercise shares: where you are in the round, one look for feedback, the main button at the
// same place, scrolling that respects "reduce motion", and the language of the lesson texts.
import * as ui from '../core/ui.js';
import { icon } from '../core/icons.js';
import { calm } from '../core/motion.js';

const { h, rich, dots, vibrate, shuffle } = ui;

/* ---------------- language ---------------- */
/** Language of a subject's lesson texts, so that they are hyphenated and read out correctly. Takes "englisch" or "rm-englisch-…". */
export const langFor = (subject) => {
  const s = String(subject || '').replace(/^rm-/, '');
  return s.startsWith('englisch') ? 'en' : s.startsWith('franzoesisch') ? 'fr' : 'de';
};

const SPOKEN = [[/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1) / ($2)'], [/\\sqrt\{([^{}]*)\}/g, '√($1)'], [/\\(?:cdot|times)\b/g, '·'],
  [/\\(?:left|right|displaystyle|,|;|!|:|quad|qquad)(?![a-z])/g, ' '], [/\\(?:mathrm|text|operatorname|vec|mathbf|bar|tilde|hat)\s*/g, ''],
  [/\\(?:to|rightarrow|longrightarrow)\b/g, '→'], [/\\([a-zA-Z]+)/g, '$1'], [/[{}\\]/g, '']];
/** A text with formulas as plain words, for the name of a button (a drawn formula gives it none). */
export const spoken = (text) => String(text ?? '').replace(/\*\*?/g, '').replace(/\$([^$]+)\$/g, (_, f) => {
  let s = f; // twice, for a fraction inside a root and the other way round
  for (let i = 0; i < 2; i++) SPOKEN.slice(0, 2).forEach(([a, b]) => { s = s.replace(a, b); });
  SPOKEN.forEach(([a, b]) => { s = s.replace(a, b); });
  return s;
}).replace(/\s+/g, ' ').trim();
/** aria-label for a button with this text; null when the text speaks for itself */
export const nameOf = (text) => (/\$/.test(text) ? spoken(text) : null);

/* ---------------- moving about ---------------- */
/** Scrolls something new into view, without the glide when "reduce motion" is on. */
export function bring(el, block = 'nearest') {
  if (el?.isConnected) el.scrollIntoView({ block, behavior: calm() ? 'auto' : 'smooth' });
}
/** Puts screen reader and keyboard on something new, without scrolling. */
export function focusOn(el) {
  if (!el) return;
  if (!/^(BUTTON|INPUT|A)$/.test(el.tagName)) el.tabIndex = -1;
  el.classList.add('quiet-focus');
  el.focus({ preventScroll: true });
}
/** Ignores taps for a moment, so that a double tap doesn't hit what has just appeared under the finger. */
export const guard = (ms = 250) => { const t = performance.now(); return (f) => (e) => { if (performance.now() - t > ms) f(e); }; };
/** Formulas that are wider than their tile get smaller, and scroll inside it if that isn't enough. */
export function fitMath(root) {
  root.querySelectorAll('.math-inline').forEach((m) => {
    const katex = m.querySelector('.katex-html'), room = m.parentElement.clientWidth || m.closest('button, div')?.clientWidth;
    if (!katex || !room) return;
    const need = Math.max(...[...katex.children].map((x) => x.getBoundingClientRect().width));
    if (need <= room) return;
    m.style.fontSize = `${Math.max(0.72, room / need).toFixed(3)}em`;
    m.classList.add('wide-math');
  });
}

/* ---------------- the round ---------------- */
/** "Where am I in this round": the segments and "2 of 8". set(i, extra) with i from 0; extra = a short word below. */
export function roundHead(total) {
  const el = h('div', { class: 'round-head' });
  const steps = ui.progressSteps || ((i, n) => h('div', { class: 'progress-steps' }, h('div', { class: 'grow', 'aria-hidden': 'true' }, dots(n, i, i)),
    h('span', { class: 'num small muted' }, `${Math.min(i + 1, n)} of ${n}`)));
  return { el, set(i, extra = '') { el.replaceChildren(steps(i, total, { unit: 'Task' }), extra ? h('div', { class: 'small muted' }, extra) : ''); } };
}

/**
 * Feedback, always the same: icon, a short title, the explanation. ok: true, false, or null for a neutral note.
 * text = our own (English) words, lesson = words from the lesson, in its language.
 */
export function feedbackBox(ok, title, text, lesson, lang = 'de') {
  return h('div', { class: `feedback fade-in ${ok == null ? 'neutral' : ok ? 'good' : 'bad'}` },
    title || ok != null ? h('b', { class: 'fb-title' }, icon(ok == null ? 'alert' : ok ? 'check' : 'close', 18), title || (ok ? 'Correct' : 'Not quite')) : null,
    text ? h('div', null, rich(text)) : null,
    lesson ? h('div', { lang }, rich(lesson)) : null);
}

/** The main button of a screen: always full width and last. After a double tap nothing is skipped. */
export function nextButton(label, onclick) {
  return h('button', { class: 'btn primary block next-btn', onclick: guard(250)(onclick) }, label);
}

/** A last look at what went wrong, before the result. list = [{ head, text }] */
export function recap(stage, list, lang, onNext) {
  const top = h('h2', null, 'Look at these once more');
  stage.replaceChildren(h('div', { class: 'stack fade-in' }, top,
    h('div', { class: 'card recap', lang }, list.map((x) => h('div', null, h('b', null, rich(x.head)), h('div', { class: 'muted' }, rich(x.text))))),
    nextButton('See result', onNext)));
  window.scrollTo(0, 0);
  focusOn(top);
}

/** Plays `rounds` tasks one after the other; gens = functions that make a task. */
export function playRounds(root, gens, { play, rounds, finish, lang }) {
  let queue = [], round = 0, score = 0;
  const head = roundHead(rounds), stage = h('div');
  root.append(head.el, stage);
  const next = () => {
    if (round >= rounds) return finish({ score, max: rounds });
    if (!queue.length) queue = shuffle(gens);
    const task = queue.pop()();
    head.set(round++);
    runTask(stage, task, play, (right) => {
      if (right) score++;
      const btn = nextButton(round < rounds ? 'Next' : 'See result', next);
      stage.firstChild.append(btn);
      focusOn(btn);
      bring(btn);
      setTimeout(() => bring(btn), 450); // an exercise that is still opening its solution pushes the button down again
    }, { lang });
    window.scrollTo(0, 0);
    if (round > 1) focusOn(stage.querySelector('.ex-goal') || stage.firstChild);
  };
  next();
}

/**
 * Plays one task in `stage`; calls onDone(right) once. Also used by the checker. The exercise gets:
 *   ctx.say(ok, text, o)   feedback: ok = true, false or null (neutral); without text it disappears
 *   ctx.slip(text, o)      notes a mistake; ctx.done() then counts as not right
 *   ctx.done(true, end)    ends the task, exactly once. `end` is the explanation from the lesson.
 *   o.title instead of "Correct" / "Not quite" · o.lesson = words from the lesson, in its language
 */
export function runTask(stage, task, play, onDone, { lang = 'de' } = {}) {
  let slips = 0, over = false;
  const body = h('div', { class: 'stack' }), fb = h('div', { class: 'ex-fb', 'aria-live': 'polite' });
  stage.replaceChildren(h('div', { class: 'stack fade-in' }, body, fb));
  const say = (ok, text, { title, lesson } = {}) => {
    const box = text || lesson ? feedbackBox(ok, title, text, lesson, lang) : null;
    fb.replaceChildren(box || '');
    if (box) requestAnimationFrame(() => over || bring(fb)); // not before the exercise has finished drawing
  };
  play(body, task, {
    say,
    slip(text, o) { slips++; vibrate([25, 30, 25]); if (text || o?.lesson) say(false, text, o); },
    done(right = true, end) {
      if (over) return;
      over = true;
      if (right) vibrate(15);
      say(right || null, '', { lesson: end, title: !right ? 'The solution' : slips ? 'Solved, but not at the first go' : 'Correct' });
      onDone(right && !slips);
    },
  });
}
