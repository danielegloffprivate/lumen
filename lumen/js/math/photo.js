// "Check my handwritten work": take a photo (iPad/iPhone camera or a file), Claude points out the first mistake.
import { checkHandwritten } from './ai.js';
import { getSettings } from '../core/store.js';

// Downscale big camera photos (Claude accepts up to ~5 MB; 1600 px is plenty for handwriting).
async function toJpeg(file, max = 1600) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const url = c.toDataURL('image/jpeg', 0.85);
  return { data: url.split(',')[1], mediaType: 'image/jpeg', url };
}

/** getContext() → { problem, solution } for the exercise currently on screen. */
export function photoCheckButton(ui, getContext) {
  const { h, rich, toast } = ui;
  const out = h('div');
  const file = h('input', { type: 'file', accept: 'image/*', capture: 'environment', class: 'hidden' });
  const btn = h('button', { class: 'btn ghost block', onclick: async () => {
    if (!(await getSettings()).apiKey) return toast('Photo check uses Claude — add your API key in Settings.', 'bad');
    if (!navigator.onLine) return toast('Photo check needs internet.', 'bad');
    file.click();
  } }, '📷 Check my handwritten work');
  file.addEventListener('change', async () => {
    const f = file.files[0];
    file.value = '';
    if (!f) return;
    btn.disabled = true;
    btn.replaceChildren(h('span', { class: 'spinner' }), ' Reading your work…');
    try {
      const img = await toJpeg(f);
      const r = await checkHandwritten({ ...getContext(), image: img });
      const title = !r.readable ? 'I can’t read that well — try a sharper photo in good light.'
        : r.verdict === 'correct' ? 'Correct! ✓' : r.verdict === 'partly' ? 'Partly right' : 'There’s a mistake';
      out.replaceChildren(h('div', { class: `feedback ${r.verdict === 'correct' && r.readable ? 'good' : 'bad'} fade-in` },
        h('b', null, title),
        r.firstMistake ? h('div', { style: { marginBottom: '.3rem' } }, '👉 ', rich(r.firstMistake)) : null,
        h('div', null, rich(r.feedback)),
        h('img', { src: img.url, alt: 'Your photo', style: { maxWidth: '100%', borderRadius: '8px', marginTop: '.6rem', opacity: '.85' } })));
    } catch (e) {
      toast(e.message, 'bad');
    }
    btn.disabled = false;
    btn.textContent = '📷 Check my handwritten work';
  });
  return h('div', { class: 'stack' }, btn, file, out);
}
