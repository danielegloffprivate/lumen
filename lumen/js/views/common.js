import { h, toast } from '../core/ui.js';
import { getSourceFile } from '../core/store.js';

const ICONS = { pdf: '📕', url: '🔗', text: '📝', import: '📄', claude: '🤖' };

/** The label on everything Claude wrote from the Lernziele alone (not from the learner's material). */
export const aiBadge = () => h('span', { class: 'chip ai', title: 'Written by Claude from the official Lernziele — not from your material' }, '🤖 Written by Claude');
export function aiNotice() {
  return h('div', { class: 'ai-notice small' },
    h('b', null, '🤖 Written by Claude — not from your material. '),
    'Claude wrote this from established textbook knowledge for the official Lernziele. It can make mistakes: if a fact surprises you, check it in your textbook or ask your teacher.');
}

/** A card that opens one original source (works offline for stored files). */
export function sourceButton(topic, src, location) {
  src = src || {};
  const label = h('div', { class: 'grow', style: { minWidth: 0 } },
    h('div', { style: { fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' } }, src.name || 'Source material'),
    location ? h('div', { class: 'small muted' }, location) : null);
  const icon = h('div', { class: 'emoji', style: { fontSize: '1.2rem' } }, ICONS[src.kind] || '📄');
  const row = (arrow) => h('div', { class: 'row' }, icon, label, arrow ? h('span', { class: 'faint' }, '↗') : null);

  if (src.url) {
    return h('a', { class: 'card link', href: src.url, target: '_blank', rel: 'noopener' }, row(true));
  }
  if (src.hasFile) {
    return h('button', {
      class: 'card link', style: { width: '100%', textAlign: 'left' },
      onclick: async () => {
        const f = await getSourceFile(topic.id, src.id);
        if (!f) return toast('The source file is no longer stored.', 'bad');
        const url = URL.createObjectURL(f.blob);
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

export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'topic';
