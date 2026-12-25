// Settings, "Look": seven still pictures of Home. One tap switches the whole app, and Settings stays open.
import { h } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { LOOKS, currentLook, setLook } from '../core/look.js';
import { seenLookNews } from './look-news.js';
import { messageLine } from './form.js';

const nameOf = (id) => LOOKS.find((l) => l.id === id).name;

/** The line under the panel's title: the look that is on. Goes along when another one is chosen. */
export function lookLine() {
  const el = h('span', null, nameOf(currentLook()));
  const show = () => { if (el.isConnected) el.textContent = nameOf(currentLook()); else window.removeEventListener('lumen-look', show); };
  window.addEventListener('lumen-look', show);
  return el;
}

export async function lookPanel(root) {
  const msg = messageLine(), heard = h('p', { class: 'sr-only', role: 'status' }), radios = new Map();
  let turn = 0;
  const choose = async (id) => {
    const mine = ++turn, tile = radios.get(id).closest('label');
    // Files that are already here take a moment too: say something only when it lasts.
    const wait = setTimeout(() => { if (mine === turn) msg.say(`Loading ${nameOf(id)}…`, ''); }, 300);
    tile.setAttribute('aria-busy', 'true');
    try {
      await setLook(id);
      if (mine === turn) { msg.say(''); heard.textContent = `${nameOf(id)} is on.`; } // seen anyway
    } catch {
      if (mine !== turn) return;
      radios.get(currentLook()).checked = true;
      msg.say(navigator.onLine ? `${nameOf(id)} could not be loaded. ${nameOf(currentLook())} stays on. Please try again.`
        : `You are offline, and ${nameOf(id)} is not stored on this device yet. ${nameOf(currentLook())} stays on. Tap it again when you are online.`);
    } finally {
      clearTimeout(wait);
      tile.removeAttribute('aria-busy');
    }
  };
  const tiles = LOOKS.map(({ id, name, text }) => {
    const radio = h('input', { type: 'radio', name: 'look', value: id, checked: id === currentLook(), 'aria-describedby': `look-${id}`, onchange: () => choose(id) });
    radios.set(id, radio);
    const picture = h('img', { src: `looks/previews/${id}.webp`, alt: '', width: 330, height: 462, loading: 'lazy', decoding: 'async', onerror: () => picture.remove() });
    return h('label', { class: 'look-tile' }, radio, h('span', { class: 'look-picture' }, picture),
      h('span', { class: 'look-name' }, h('b', null, name), icon('check', 20)), h('span', { class: 'small muted', id: `look-${id}` }, text));
  });
  root.append(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, 'The words and buttons stay where they are. The choice is kept on this device.'),
    h('div', { class: 'looks', role: 'radiogroup', 'aria-label': 'Look' }, tiles), msg, heard));
  msg.classList.add('look-say');
  root.closest('details')?.addEventListener('toggle', seenLookNews, { once: true });
}
