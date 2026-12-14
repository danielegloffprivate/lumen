// A figure from your material (stored offline in the "media" store). Tap to enlarge.
import { h, rich } from '../core/ui.js';
import { db } from '../core/db.js';

const urls = new Map(); // media id → object URL (kept for the session; images are small)

async function urlFor(id) {
  if (!urls.has(id)) {
    const rec = await db.get('media', id);
    urls.set(id, rec?.blob ? URL.createObjectURL(rec.blob) : null);
  }
  return urls.get(id);
}

function lightbox(src, caption) {
  const box = h('div', { class: 'lightbox fade-in', role: 'dialog', 'aria-label': caption || 'Figure', onclick: () => box.remove() },
    h('img', { src, alt: caption || '' }),
    caption ? h('div', { class: 'small', style: { marginTop: '.6rem', color: '#ddd' } }, rich(caption)) : null);
  document.body.append(box);
}

/** fig = { id, caption, alt }. Renders nothing if the image isn't on this device (yet). */
export function figureEl(fig, { compact = false } = {}) {
  const el = h('figure', { class: `figure ${compact ? 'compact' : ''}` });
  urlFor(fig.id).then((src) => {
    if (!src) { el.remove(); return; }
    el.append(
      h('img', { src, alt: fig.alt || fig.caption || 'Figure from your material', loading: 'lazy', onclick: () => lightbox(src, fig.caption) }),
      fig.caption ? h('figcaption', null, rich(fig.caption)) : null);
  });
  return el;
}
