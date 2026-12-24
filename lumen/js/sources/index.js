// Source plugins: each one renders an input UI and reports a ready-to-read source.
// Add a new kind of input (e.g. YouTube, EPUB) by registering another one here.
//   render(root, onReady, { value, onInput })
//   onReady(source | null)  the source as soon as it can be used
//   onInput(value)          what was typed so far, so it can be kept as a draft; `value` brings it back
import { registerSource } from '../core/registry.js';
import { h, field } from '../core/ui.js';
import { icon } from '../core/icons.js';

const MB = 1024 * 1024;
const MAX_PDF = 30 * MB, MAX_IMAGE = 25 * MB;
const MIN_TEXT = 200; // characters: less is no material to learn from
const TEXT_EXT = /\.(txt|md|markdown|csv|srt|vtt|html?|json|rtf)$/i;
const ACCEPT = '.pdf,.txt,.md,.markdown,.srt,.vtt,.html,.htm,.csv,.json,image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp';

const toBase64 = (file) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(String(r.result).split(',')[1]);
  r.onerror = () => rej(r.error);
  r.readAsDataURL(file);
});
/** PDFs are only turned into text for sending when they are needed; until then the file itself is enough. */
export async function withFileData(source) {
  return source?.kind === 'pdf' && !source.pdfBase64 && source.blob ? { ...source, pdfBase64: await toBase64(source.blob) } : source;
}

/** The JSON in a pasted Claude reply, also with text or a code fence around it. Throws words the learner can use. */
export function readReply(text) {
  const from = String(text).indexOf('{'), to = String(text).lastIndexOf('}');
  if (!String(text).trim()) throw new Error('Paste Claude’s reply first.');
  if (from < 0 || to <= from) throw new Error('There is no code block in this text. Copy Claude’s whole reply.');
  try { return JSON.parse(text.slice(from, to + 1)); } catch {
    throw new Error('The reply is not complete. Copy the whole code block. If Claude stopped halfway, write “continue” in the chat first.');
  }
}

function htmlToText(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,noscript').forEach((n) => n.remove());
  return (doc.body?.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
}

async function readFile(file) {
  if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
    if (file.size > MAX_PDF) throw new Error('This PDF is larger than 30 MB. Split it into parts first.');
    return { kind: 'pdf', name: file.name, blob: file };
  }
  if (/^image\/(jpeg|png|webp)$/.test(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name)) {
    // A photo or scan of a page: Claude reads it, and figures on it can be cut out for the stories.
    if (file.size > MAX_IMAGE) throw new Error('This picture is larger than 25 MB. Take it in a smaller size.');
    return { kind: 'image', name: file.name, blob: file };
  }
  if (TEXT_EXT.test(file.name) || file.type.startsWith('text/')) {
    let text = await file.text();
    if (/\.html?$/i.test(file.name)) text = htmlToText(text);
    if (text.trim().length < MIN_TEXT) throw new Error('There is almost no text in this file.');
    return { kind: 'text', name: file.name, text, blob: file };
  }
  throw new Error('Lumen cannot read this kind of file. Save it as a PDF first (Word: “Save as PDF”).');
}

registerSource({
  id: 'file',
  label: 'File',
  render(root, onReady, { value = null } = {}) {
    const input = h('input', { type: 'file', accept: ACCEPT, class: 'hidden', 'aria-label': 'File' });
    const error = h('p', { class: 'say-error', role: 'alert' });
    const drop = h('button', { class: 'drop', type: 'button', onclick: () => input.click() });
    const show = (source) => drop.replaceChildren(...(source
      ? [icon('check', 28), h('b', null, source.name), h('span', { class: 'small muted' }, `${source.blob.size < MB ? `${Math.max(1, Math.round(source.blob.size / 1024))} KB` : `${(source.blob.size / MB).toFixed(1)} MB`}. Tap to choose another file.`)]
      : [icon('file', 28), h('b', null, 'Choose a file'), h('span', { class: 'small muted' }, 'PDF, photo of a page, or text')]));
    const handle = async (file) => {
      if (!file) return;
      error.textContent = '';
      try {
        const source = await readFile(file);
        show(source);
        onReady(source);
      } catch (e) {
        error.textContent = e instanceof DOMException ? 'This file could not be opened. Choose it again.' : e.message;
        show(null);
        onReady(null);
      }
    };
    input.addEventListener('change', () => handle(input.files[0]));
    drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); handle(e.dataTransfer.files[0]); });
    show(value?.blob ? value : null);
    root.append(drop, error, input);
    if (value?.blob) onReady(value);
  },
});

registerSource({
  id: 'url',
  label: 'Link',
  render(root, onReady, { value = '', onInput = () => {} } = {}) {
    const input = h('input', { class: 'input', type: 'url', placeholder: 'https://…', inputmode: 'url', value: value || '', autocomplete: 'off' });
    const read = () => {
      const url = input.value.trim();
      let ok = false;
      try { ok = /^https?:$/.test(new URL(url).protocol); } catch { /* not finished yet */ }
      onReady(ok ? { kind: 'url', name: url, url, needsFetch: true } : null);
      return ok;
    };
    const box = field('Web address', input, { hint: 'An article or a transcript. Pages behind a login cannot be read: paste their text instead.' });
    input.addEventListener('input', () => { onInput(input.value); if (read()) box.error(''); });
    input.addEventListener('change', () => { box.error(!input.value.trim() || read() ? '' : 'This is not a complete address. It starts with https://'); });
    root.append(box);
    if (value) read();
  },
});

registerSource({
  id: 'text',
  label: 'Paste text',
  render(root, onReady, { value = null, onInput = () => {} } = {}) {
    const title = h('input', { class: 'input', value: value?.title || '', autocomplete: 'off' });
    const area = h('textarea', { class: 'input tall-text' });
    area.value = value?.text || '';
    const count = h('div', { class: 'small muted' });
    const update = () => {
      const text = area.value.trim();
      const words = text ? text.split(/\s+/).length : 0;
      const enough = text.length >= MIN_TEXT;
      count.textContent = !words ? 'A few paragraphs at least.' : `${words.toLocaleString('en-GB')} word${words === 1 ? '' : 's'}${enough ? '' : '. A little more is needed to make a block.'}`;
      onReady(enough ? { kind: 'text', name: title.value.trim() || 'Pasted text', text } : null);
    };
    const typed = () => { onInput({ title: title.value, text: area.value }); update(); };
    area.addEventListener('input', typed);
    title.addEventListener('input', typed);
    root.append(field('Your text', area), count, field('Title (optional)', title));
    update();
  },
});
