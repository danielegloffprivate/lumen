// Source plugins: each one renders an input UI and reports a ready-to-read source.
// Add a new kind of input (e.g. YouTube, EPUB) by registering another one here.
import { registerSource } from '../core/registry.js';
import { h, toast } from '../core/ui.js';

const MAX_PDF = 30 * 1024 * 1024;
const TEXT_EXT = /\.(txt|md|markdown|csv|srt|vtt|html?|json|rtf)$/i;

const toBase64 = (file) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(String(r.result).split(',')[1]);
  r.onerror = () => rej(r.error);
  r.readAsDataURL(file);
});

function htmlToText(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,noscript').forEach((n) => n.remove());
  return (doc.body?.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
}

registerSource({
  id: 'file',
  label: 'File',
  render(root, onReady) {
    const input = h('input', { type: 'file', accept: '.pdf,.txt,.md,.markdown,.srt,.vtt,.html,.htm,.csv,.json,image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp', class: 'hidden' });
    const label = h('div', null, h('div', { style: { fontSize: '1.8rem' } }, '⇪'), h('div', null, 'Drop a file or tap to choose'), h('div', { class: 'small faint' }, 'PDF (books, slides, papers) · photo of a page (JPG/PNG) · TXT · Markdown · SRT/VTT transcripts · HTML'));
    const drop = h('div', { class: 'drop', onclick: () => input.click() }, label);
    const handle = async (file) => {
      if (!file) return;
      try {
        let source;
        if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
          if (file.size > MAX_PDF) throw new Error('PDF is larger than 30 MB. Split it into parts first.');
          source = { kind: 'pdf', name: file.name, pdfBase64: await toBase64(file), blob: file };
        } else if (/^image\/(jpeg|png|webp)$/.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name)) {
          // A photo or scan of a page: Claude reads it, and figures on it can be cut out for the stories.
          if (file.size > 25 * 1024 * 1024) throw new Error('That image is larger than 25 MB.');
          source = { kind: 'image', name: file.name, blob: file };
        } else if (TEXT_EXT.test(file.name) || file.type.startsWith('text/')) {
          let text = await file.text();
          if (/\.html?$/i.test(file.name)) text = htmlToText(text);
          if (text.trim().length < 200) throw new Error('That file has almost no text in it.');
          source = { kind: 'text', name: file.name, text, blob: file };
        } else {
          throw new Error('Unsupported file. Export it as PDF or plain text first (Word/EPUB → “Save as PDF”).');
        }
        label.replaceChildren(h('div', { style: { fontSize: '1.6rem' } }, '✓'), h('div', null, file.name), h('div', { class: 'small faint' }, `${(file.size / 1024 / 1024).toFixed(1)} MB · tap to change`));
        onReady(source);
      } catch (e) { toast(e.message, 'bad'); onReady(null); }
    };
    input.addEventListener('change', () => handle(input.files[0]));
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); handle(e.dataTransfer.files[0]); });
    root.append(drop, input);
  },
});

registerSource({
  id: 'url',
  label: 'Link',
  render(root, onReady) {
    const input = h('input', { class: 'input', type: 'url', placeholder: 'https://… article, blog post, transcript page', inputmode: 'url' });
    input.addEventListener('input', () => {
      let ok = false;
      try { ok = /^https?:$/.test(new URL(input.value.trim()).protocol); } catch { /* invalid */ }
      onReady(ok ? { kind: 'url', name: input.value.trim(), url: input.value.trim(), needsFetch: true } : null);
    });
    root.append(h('div', { class: 'field' }, h('label', null, 'Web address'), input,
      h('div', { class: 'small faint' }, 'Paywalled or login-only pages can’t be read — paste their text instead.')));
  },
});

registerSource({
  id: 'text',
  label: 'Paste text',
  render(root, onReady) {
    const title = h('input', { class: 'input', placeholder: 'Title (optional) — e.g. “Documentary: The Silk Road”' });
    const area = h('textarea', { class: 'input', placeholder: 'Paste notes, a transcript, an article…', style: { minHeight: '220px' } });
    const count = h('div', { class: 'small faint' }, '0 words');
    const update = () => {
      const text = area.value.trim();
      const words = text ? text.split(/\s+/).length : 0;
      count.textContent = `${words.toLocaleString()} words`;
      onReady(text.length >= 200 ? { kind: 'text', name: title.value.trim() || 'Pasted text', text } : null);
    };
    area.addEventListener('input', update);
    title.addEventListener('input', update);
    root.append(h('div', { class: 'stack' }, title, area, count));
  },
});
