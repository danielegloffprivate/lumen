// A figure from your material (stored offline in the "media" store). Tap to enlarge.
import { h, rich } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { openLayer } from '../core/layers.js';
import { db } from '../core/db.js';

const urls = new Map(); // media id → object URL (kept for the session; images are small)

async function urlFor(id) {
  if (!urls.has(id)) {
    const rec = await db.get('media', id);
    urls.set(id, rec?.blob ? URL.createObjectURL(rec.blob) : null);
  }
  return urls.get(id);
}

function lightbox(src, fig) {
  const opener = document.activeElement;
  let release = () => {};
  const close = () => {
    if (!box.isConnected) return;
    box.close(); box.remove(); release(); opener?.focus?.({ preventScroll: true });
  };
  const box = h('dialog', { class: 'lightbox', 'aria-label': fig.caption || 'Figure', onclick: close },
    h('button', { class: 'iconbtn lightbox-close', 'aria-label': 'Close picture', autofocus: '' }, icon('close', 20)),
    h('img', { src, alt: fig.alt || fig.caption || 'Figure from your material' }),
    fig.caption ? h('div', { class: 'small lightbox-caption' }, rich(fig.caption)) : null);
  box.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  document.body.append(box);
  box.showModal();
  release = openLayer(close);
}

/** fig = { id, caption, alt }. Renders nothing if the image isn't on this device (yet). */
export function figureEl(fig, { compact = false } = {}) {
  const el = h('figure', { class: `figure ${compact ? 'compact' : ''}` });
  urlFor(fig.id).then((src) => {
    if (!src) { el.remove(); return; }
    el.append(
      h('button', { class: 'figure-open', 'aria-label': `Enlarge picture: ${fig.caption || fig.alt || 'figure from your material'}`, onclick: () => lightbox(src, fig) },
        h('img', { src, alt: '', loading: 'lazy' })),
      fig.caption ? h('figcaption', null, rich(fig.caption)) : null);
  });
  return el;
}
