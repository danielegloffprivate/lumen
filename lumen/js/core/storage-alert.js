// Tells the learner when the phone can't save (see onStorageTrouble in db.js). It stays until it works again:
// nothing is worse than studying for an hour with nothing kept.
import { onStorageTrouble } from './db.js';
import { h } from './ui.js';

const reload = { label: 'Restart Lumen', run: () => location.reload() };
const TEXT = {
  lost: ({ writing }) => ({
    title: writing ? 'Your last answer could not be saved' : 'Lumen lost the connection to its storage',
    text: 'Everything before that is safe. A restart fixes it.', action: reload,
  }),
  full: () => ({
    title: 'Not saved: this device has no space left',
    text: 'Free some space, for example old videos, then go on. Everything before that is safe.',
  }),
  blocked: () => ({ title: 'Lumen is open in another tab', text: 'Close the other Lumen tab, then this one goes on by itself.' }),
  outdated: () => ({ title: 'There is a newer Lumen', text: 'It is already open in another tab. Restart this one to go on.', action: reload }),
};

let box = null, watching = false;
function show(trouble) {
  box?.remove(); box = null;
  if (!trouble) return;
  const { title, text, action } = TEXT[trouble.kind](trouble);
  box = h('div', { class: 'storage-alert', role: 'alert' },
    h('div', { class: 'grow' }, h('b', null, title), h('div', { class: 'small' }, text)),
    action ? h('button', { class: 'btn primary', type: 'button', onclick: action.run }, action.label)
      : h('button', { class: 'btn', type: 'button', onclick: () => show(null) }, 'OK'));
  document.body.append(box);
}
export function setupStorageAlert() {
  if (watching) return;
  watching = true;
  onStorageTrouble(show);
}
