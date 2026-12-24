// "Start new journey" and "Load saves" on the Matura tab.
import { h, toast, confirmDialog } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { render } from '../core/router.js';
import { currentJourney, listSaves, startJourney, loadJourney, deleteSave } from '../matura/journeys.js';

const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const n = (x, one) => `${x} ${one}${x === 1 ? '' : 's'}`;

function sheet(title, ...content) {
  const close = () => { window.removeEventListener('hashchange', close); el.close(); el.remove(); };
  const el = h('dialog', { class: 'sheet tall', 'aria-label': title },
    h('div', { class: 'sheet-head' }, h('h2', { class: 'grow' }, title), h('button', { class: 'iconbtn', 'aria-label': 'Close', onclick: () => close() }, icon('close', 20))),
    h('div', { class: 'stack sheet-body' }, content));
  el.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  el.addEventListener('click', (e) => { if (e.target === el) close(); });
  window.addEventListener('hashchange', close);
  document.body.append(el);
  el.showModal();
  return { el, close };
}
// One tap only, and an error leaves the button usable.
const once = (fn) => async (e) => {
  const b = e.currentTarget;
  b.disabled = true;
  try { await fn(); } catch (err) { toast(err.message, 'bad'); b.disabled = false; }
};

async function startSheet() {
  const cur = await currentJourney();
  const name = h('input', { class: 'input', value: cur.name, maxlength: 40, id: 'journey-name', autocomplete: 'off' });
  const s = sheet('Start new journey',
    h('p', { style: { margin: 0 } }, 'The Mega Story and the progress of every subject go back to zero.'),
    h('p', { class: 'muted', style: { margin: 0 } }, 'Your journey so far is saved. You find it under “Load saves” and can go back to it at any time. Subjects, exam dates and settings stay.'),
    h('div', { class: 'field' }, h('label', { for: 'journey-name' }, 'Save the journey so far as'), name),
    h('button', { class: 'btn primary block', onclick: once(async () => {
      await startJourney(name.value);
      s.close(); toast('Saved. Your new journey starts from zero.', 'good'); render();
    }) }, 'Save and start new'),
    h('button', { class: 'btn ghost block', onclick: () => s.close() }, 'Cancel'));
}

async function loadSheet() {
  const [cur, saves] = await Promise.all([currentJourney(), listSaves()]);
  const s = sheet('Load saves',
    h('p', { class: 'muted', style: { margin: 0 } }, saves.length ? `You are playing “${cur.name}”. It is saved before another journey is loaded.` : 'No saves yet. When you start a new journey, the one you are playing now is kept here.'),
    saves.map((x) => {
      const sum = x.sum || {};
      const card = h('div', { class: 'card stack' },
        h('div', null, h('h3', null, x.name),
          h('div', { class: 'small muted' }, [n(sum.episodes || 0, 'episode'), `${sum.stories || 0} ${sum.stories === 1 ? 'story' : 'stories'}`, `${n(sum.exams || 0, 'exam')} passed`].join(' · ')),
          h('div', { class: 'small faint' }, `Last played ${day(sum.last || x.savedAt)}`)),
        h('div', { class: 'btn-row' },
          h('button', { class: 'btn primary', 'aria-label': `Load ${x.name}`, onclick: once(async () => { await loadJourney(x.id); s.close(); toast(`“${x.name}” loaded`, 'good'); render(); }) }, 'Load'),
          h('button', { class: 'btn ghost danger', 'aria-label': `Delete ${x.name}`, onclick: async () => {
            if (!(await confirmDialog(`Delete “${x.name}”?\n\nThis save cannot be brought back.`, { ok: 'Delete', hold: true }))) return;
            await deleteSave(x.id); card.remove(); toast('Save deleted');
          } }, 'Delete')));
      return card;
    }));
}

export async function journeyBar() {
  const cur = await currentJourney();
  return h('section', { class: 'journeys', style: { marginBottom: '1rem' } },
    h('div', { class: 'small muted', style: { marginBottom: '.5rem' } }, `${cur.name}${cur.startedAt ? `, started ${day(cur.startedAt)}` : ''}`),
    h('div', { class: 'btn-row' }, h('button', { class: 'btn', onclick: loadSheet }, 'Load saves'), h('button', { class: 'btn', onclick: startSheet }, 'Start new journey')),
    h('a', { class: 'btn block', style: { marginTop: '.6rem' }, href: '#/matura/mega' }, icon('sliders', 18), 'Edit Mega Story'));
}
