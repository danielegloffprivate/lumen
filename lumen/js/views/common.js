import { icon } from '../core/icons.js';
import { h, toast, rich } from '../core/ui.js';
import { getSourceFile } from '../core/store.js';

const ICONS = { pdf: 'file', url: 'link', text: 'text', import: 'file' };

/** A card that opens one original source (works offline for stored files). */
export function sourceButton(topic, src, location) {
  src = src || {};
  const label = h('div', { class: 'grow', style: { minWidth: 0 } },
    h('div', { style: { fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' } }, src.name || 'Source material'),
    location ? h('div', { class: 'small muted' }, location) : null);
  const kind = h('div', { class: 'emoji' }, icon(ICONS[src.kind] || 'file'));
  const row = (arrow) => h('div', { class: 'row' }, kind, label, arrow ? h('span', { class: 'faint' }, icon('external', 18)) : null);

  if (src.url && /^https?:\/\//i.test(src.url)) {
    return h('a', { class: 'card link', href: src.url, target: '_blank', rel: 'noopener' }, row(true));
  }
  if (src.hasFile) {
    return h('button', {
      class: 'card link', style: { width: '100%', textAlign: 'left' },
      onclick: async () => {
        const f = await getSourceFile(topic.id, src.id);
        if (!f) return toast('The source file is no longer stored.', 'bad');
        // Only PDFs and images open as themselves. Anything else (e.g. a saved .html page) opens as plain text,
        // so scripts in it can never run with Lumen's rights.
        const type = f.type || f.blob?.type || '';
        const safeType = /^(application\/pdf|image\/(jpeg|png|webp|gif))$/.test(type);
        const url = URL.createObjectURL(new Blob([f.blob], { type: safeType ? type : 'text/plain;charset=utf-8' }));
        const pageMatch = /p(?:age|\.)?\s*(\d+)/i.exec(location || '');
        window.open(f.type === 'application/pdf' && pageMatch ? `${url}#page=${pageMatch[1]}` : url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
      },
    }, row(true));
  }
  return h('div', { class: 'card' }, row(false));
}

/** Cards for a list of sources: [{ src, location }]. */
export function sourceList(topic, refs) {
  return h('div', null, refs.map(({ src, location }) => sourceButton(topic, src, location)));
}

export function download(filename, data) {
  const blob = new Blob([typeof data === 'string' ? data : JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = h('a', { href: URL.createObjectURL(blob), download: filename });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}

/** The expedition's words for this step, handed over by the Mega Story. Shown once, above the first thing you do. */
export function takeLead() {
  let text = '';
  try { text = sessionStorage.getItem('lumen-lead') || ''; sessionStorage.removeItem('lumen-lead'); } catch { /* storage blocked */ }
  return text ? h('p', { class: 'narration lead' }, rich(text)) : null;
}

export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'topic';
