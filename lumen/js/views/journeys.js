// "Start new journey", "Load a save" and the way to "Edit Mega Story", for the Matura tab.
import { h, toast, confirmDialog, sheet, field } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { render } from '../core/router.js';
import { currentJourney, listSaves, startJourney, loadJourney, deleteSave, hasProgress } from '../matura/journeys.js';
import { act, messageLine } from './form.js';

const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const n = (x, one, many = `${one}s`) => `${x || 0} ${x === 1 ? one : many}`;
const contents = (sum = {}) => [sum.episodes ? n(sum.episodes, 'study day') : '', n(sum.stories, 'story', 'stories'), `${n(sum.exams, 'exam')} passed`].filter(Boolean).join(', ');
const FAILED = 'That did not work. Nothing was changed, you can try again.';

async function startSheet() {
  const cur = await currentJourney(), msg = messageLine();
  const name = h('input', { class: 'input', value: cur.name, maxlength: 40, autocomplete: 'off' });
  const s = sheet(h('div', { class: 'stack' },
    h('p', null, 'The Mega Story and the progress of every subject go back to zero.'),
    h('p', { class: 'muted' }, 'Your journey so far is saved, and you can go back to it at any time. Subjects, exam dates and settings stay.'),
    field('Save the journey so far as', name),
    h('button', { class: 'btn primary block', onclick: act(async () => {
      await startJourney(name.value);
      s.close(); toast('Saved. Your new journey starts from zero.', 'good'); render();
    }, (t) => msg.say(t && FAILED)) }, 'Save and start new'),
    msg,
    h('button', { class: 'btn ghost block', onclick: () => s.close() }, 'Cancel')), { title: 'Start new journey' });
}

async function loadSheet() {
  const [cur, saves] = await Promise.all([currentJourney(), listSaves()]);
  const msg = messageLine();
  const load = (x) => act(async () => { await loadJourney(x.id); s.close(); toast(`“${x.name}” loaded`, 'good'); render(); }, (t) => msg.say(t && FAILED));
  const cards = saves.map((x) => {
    const card = h('section', { class: 'save' },
      h('div', null, h('h3', null, x.name),
        h('div', { class: 'small' }, contents(x.sum)),
        h('div', { class: 'small muted' }, x.own ? `Safety copy of the journey you are playing, from ${day(x.savedAt)}. It has more in it than now.` : `Last played ${day(x.sum?.last || x.savedAt)}`)),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', 'aria-label': `Load ${x.name}`, onclick: load(x) }, 'Load'),
        h('button', { class: 'btn ghost danger', 'aria-label': `Delete ${x.name}`, onclick: async () => {
          if (!(await confirmDialog(`Delete “${x.name}”?\n\n${contents(x.sum)}. This save cannot be brought back.`, { ok: 'Delete', hold: true }))) return;
          await deleteSave(x.id); card.remove(); toast('Save deleted');
        } }, 'Delete')));
    return card;
  });
  const s = sheet(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, saves.length ? `You are playing “${cur.name}”. It is saved before another journey is loaded.` : 'No saves yet. When you start a new journey, the one you are playing now is kept here.'),
    msg, cards), { title: 'Load a save', tall: true });
}

/** The journey you are playing and what you can do with it. The buttons for saves only appear when there is something to save or load. */
export async function journeyBar() {
  const [cur, saves, progress] = await Promise.all([currentJourney(), listSaves(), hasProgress()]);
  const lost = !progress && saves.find((s) => s.own);
  return h('section', { class: 'journeys' },
    lost ? h('div', { class: 'feedback warn' }, h('div', { class: 'grow' }, h('b', null, `“${lost.name}” is saved`), h('div', null, `${contents(lost.sum)}. Nothing is lost; you can bring it back.`),
      h('button', { class: 'btn', onclick: act(async () => { await loadJourney(lost.id); toast(`“${lost.name}” is back`, 'good'); render(); }) }, 'Bring it back'))) : null,
    h('a', { class: 'btn block', href: '#/matura/mega' }, icon('sliders', 18), 'Edit Mega Story'),
    progress || saves.length ? [h('p', { class: 'small muted' }, `You are playing “${cur.name}”${cur.startedAt ? `, started ${day(cur.startedAt)}` : ''}.`),
      h('div', { class: 'btn-row' }, h('button', { class: 'btn', onclick: loadSheet }, 'Load a save'), h('button', { class: 'btn', onclick: startSheet }, 'Start new journey'))] : null);
}
