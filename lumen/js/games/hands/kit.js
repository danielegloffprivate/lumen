// Shared base of the hands-on exercises for the subjects without calculations (sort the cards, timeline, label the drawing, …).
// One exercise = one file here: play(stage, task, ctx) and verify(task). The tasks are data: js/data/exercises/<subject>.json,
// described in tools/exercises/FORMAT.md. index.js there says which block has which exercise, so nothing big loads at the start.
import { h, rich, vibrate, shuffle, empty } from '../../core/ui.js';
import { R, C } from '../maths/kit.js';
import { runTask, playRounds, feedbackBox, bring, focusOn, guard, fitMath, langFor, nameOf, spoken } from '../frame.js';
import has from '../../data/exercises/index.js';

export { h, rich, vibrate, shuffle, R, C, runTask, feedbackBox, bring, focusOn, guard, fitMath, spoken, langFor };

const OPTIONS = ['biologie', 'chemie', 'deutsch', 'ef-pp', 'englisch', 'franzoesisch', 'geographie', 'geschichte', 'musik'];
const files = new Map();
const load = (o) => {
  if (!files.has(o)) {
    files.set(o, fetch(`js/data/exercises/${o}.json`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch((e) => { files.delete(o); throw e; }));
  }
  return files.get(o);
};
const keyOf = (lb) => { const id = String(lb?.id || ''), o = OPTIONS.find((x) => id.startsWith(`rm-${x}-`)); return o ? [o, id.slice(3)] : [null, '']; };
/** language of the task texts */
export const langOf = (ctx) => langFor(ctx.option);

/**
 * Turns an exercise into a minigame. def: id, name, icon, blurb, play, verify
 *   play(stage, task, ctx)  draws one task. ctx.say / slip / done: see runTask in frame.js; done exactly once ·
 *                           ctx.option = subject · ctx.block = block id without "rm-"
 *   verify(task) => ['what is wrong', …]
 */
export function exercise({ play, rounds = 3, ...def }) {
  return {
    minutes: 3, hands: true, ...def, play,
    available: (lb) => { const [, key] = keyOf(lb); return !!key && (has[key] || '').split(' ').includes(def.id); },
    mount(root, { lb, finish }) {
      const [o, key] = keyOf(lb);
      let gone = false;
      const start = () => {
        root.replaceChildren(h('p', { class: 'small muted fade-in ex-wait', role: 'status' }, 'Getting the exercise …'));
        load(o).then((all) => {
          const tasks = all[key]?.[def.id] || [];
          if (gone) return;
          if (!tasks.length) throw new Error('no tasks');
          root.replaceChildren();
          playRounds(root, tasks.map((t) => () => structuredClone(t)), {
            play: (stage, t, ctx) => play(stage, t, { ...ctx, option: o, block: key }), rounds: Math.min(rounds, tasks.length), finish, lang: langFor(o) });
        }).catch((e) => {
          if (gone) return;
          console.warn(`${def.id}: ${e.message}`);
          root.replaceChildren(empty('offline', 'This exercise could not be loaded', 'Check your connection and try again.',
            h('button', { class: 'btn', onclick: start }, 'Try again')));
        });
      };
      start();
      return () => { gone = true; };
    },
  };
}
/** Tappable list of answers. list = texts, `right` = index of the right one; shuffled. onPick(ok, index, button) */
export function options(list, right, onPick, lang = null) {
  return h('div', { class: 'options', lang }, shuffle(list.map((t, i) => [t, i])).map(([t, i]) => h('button', {
    class: 'option', 'aria-label': nameOf(t), onclick: (e) => onPick(i === right, i, e.currentTarget) }, rich(t))));
}
/** Marks a picked option and switches it off (all of them once the right one is found). */
export function markOption(el, button, ok) {
  button.classList.add(ok ? 'right' : 'wrong'); button.disabled = true;
  const said = ok ? 'right answer' : 'not this one';
  if (button.hasAttribute('aria-label')) button.setAttribute('aria-label', `${button.getAttribute('aria-label')}, ${said}`);
  else button.append(h('span', { class: 'sr-only', lang: 'en' }, `, ${said}`));
  if (ok) el.querySelectorAll('.option').forEach((b) => { b.disabled = true; });
}
/** The quiet way out at the left or under everything: shows (a part of) the answer, which then counts as not right. */
export const wayOut = (text, onclick) => h('button', { class: 'btn ghost block', onclick }, text);
