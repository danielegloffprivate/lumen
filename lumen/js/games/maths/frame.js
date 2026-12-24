// The frame around every exercise (maths and hands-on): the round, the feedback, and where the eyes and the focus go next.
import { h, rich, dots, feedback, vibrate, shuffle } from '../../core/ui.js';
import { calm } from '../../core/motion.js';
import { watch } from './speak.js';

/** Brings something into view; jumps instead of gliding when the phone asks for less motion. */
export const reveal = (el, block = 'nearest') => el?.isConnected && el.scrollIntoView({ block, behavior: calm() ? 'auto' : 'smooth' });

/** Plays `rounds` tasks one after the other; gens = functions that make a task. */
export function playRounds(root, gens, { play, rounds, finish }) {
  let queue = [],
    round = 0,
    score = 0;
  const bar = h('div', { 'aria-hidden': 'true' }),
    count = h('div', { class: 'small muted' }),
    stage = h('div');
  root.append(h('div', { class: 'ex-round' }, bar, count), stage);
  const next = () => {
    if (round >= rounds) return finish({ score, max: rounds });
    if (!queue.length) queue = shuffle(gens);
    const task = queue.pop()();
    round++;
    bar.replaceChildren(dots(rounds, round - 1, round - 1));
    count.textContent = `${round} of ${rounds}`;
    runTask(stage, task, play, (right) => {
      if (right) score++;
      bar.replaceChildren(dots(rounds, round));
      const btn = h('button', { class: 'btn primary block', onclick: next }, round < rounds ? 'Next one' : 'See result');
      stage.firstChild.append(btn);
      btn.focus({ preventScroll: true });
      reveal(btn);
    });
    window.scrollTo(0, 0);
    if (round > 1) start(stage);
  };
  next();
}

/** The focus goes to the task text: a screen reader starts there, and Tab goes on from there. */
function start(stage) {
  const goal = stage.querySelector('.ex-goal, .ex-do, h2') || stage.firstChild;
  goal.tabIndex = -1;
  goal.focus({ preventScroll: true });
}

/** Redrawing removes the button that was just pressed. The focus then goes to its successor, or back to the task text. */
function keepFocus(stage) {
  let pressed = null;
  const buttons = () => [...stage.querySelectorAll('button')];
  const name = (b) => b.getAttribute('aria-label') || b.textContent;
  const lost = () => {
    const el = document.activeElement;
    return !el || el === document.body || el.disabled;
  };
  stage.firstChild.addEventListener('click', (e) => {
    const b = e.target.closest?.('button');
    pressed = b && { name: name(b), at: buttons().indexOf(b) };
  }, true); // prettier-ignore
  stage.firstChild.addEventListener('click', () => {
    const was = pressed;
    if (!was) return;
    setTimeout(() => {
      if (!lost() || !stage.isConnected) return;
      const all = buttons(),
        twin = all[was.at] && name(all[was.at]) === was.name ? all[was.at] : all.find((b) => name(b) === was.name);
      // A wrong answer is switched off: go on with the next one below it.
      const go = twin?.disabled ? all.slice(was.at).find((b) => !b.disabled) : twin;
      if (go) go.focus({ preventScroll: true });
      else start(stage);
    });
  });
}

let ids = 0;
/**
 * Plays one task in `stage`; calls onDone(right) once. Also used by the checker. The exercise gets these:
 *   ctx.say(ok, text, o)    feedback: ok = true (right), false (wrong), null (neutral); without text it disappears
 *   ctx.slip(text, o)       notes a mistake and says why; ctx.done() then counts as not right
 *   ctx.done(right, text, o)   ends the task, exactly once. right = false: the solution was shown, or missed with o.missed
 *                           ctx.slip() without a text = help was used
 *   o.at      the feedback appears right under this element (e.g. the line that was tapped) instead of at the end
 *   o.field   { el, input }: the message belongs to this answer field (or these: input may be a list) and is tied to it
 *   o.title   instead of "Correct" or "Not quite"
 */
export function runTask(stage, task, play, onDone) {
  let slips = 0,
    helped = false,
    over = false,
    marked = [];
  const body = h('div', { class: 'stack' }),
    fb = h('div', { class: 'ex-fb', id: `ex-fb-${++ids}`, 'aria-live': 'polite' }),
    frame = h('div', { class: 'stack fade-in' }, body, fb);
  stage.replaceChildren(frame);
  keepFocus(stage);

  const free = () => {
    for (const input of marked) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
    marked = [];
  };
  const show = (box, { at, field } = {}) => {
    free();
    fb.replaceChildren(box || '');
    const place = at || field?.el;
    if (place && body.contains(place)) {
      if (place.nextSibling !== fb) place.after(fb);
    } else if (fb.parentNode !== frame) body.after(fb);
    if (field && box) {
      marked = [field.input].flat();
      for (const input of marked) {
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', fb.id);
        input.addEventListener('input', () => input.removeAttribute('aria-invalid'), { once: true });
      }
    }
    // Not before the exercise has finished drawing. A message at a field pushes the buttons down: keep them in view, too.
    if (box)
      requestAnimationFrame(() => {
        if (over) return;
        reveal((field && fb.parentNode.querySelector('.btn-row')) || fb);
        const { top } = fb.getBoundingClientRect();
        if (top < 0) reveal(fb, 'start');
      });
  };
  const note = (title, text) => h('div', { class: 'feedback note fade-in' }, title ? h('b', null, title) : null, text ? rich(text) : null);
  const say = (ok, text, o = {}) =>
    show(text ? (ok == null ? note(o.title, text) : feedback(ok, o.title || (ok ? 'Correct' : 'Not quite'), text)) : null, o);

  play(body, task, {
    say,
    slip(text, o) {
      slips++;
      vibrate([25, 30, 25]);
      if (text) say(false, text, o);
      else helped = true;
    },
    done(right = true, text, { missed } = {}) {
      if (over) return;
      over = true;
      if (right) vibrate(15);
      const title = helped ? 'Done, with help' : slips ? 'Solved, but not at the first go' : 'Correct';
      show(right ? feedback(true, title, text) : missed ? feedback(false, 'Not quite', text) : note('The solution', text));
      onDone(right && !slips);
    },
  });
  watch(stage.firstChild);
}
