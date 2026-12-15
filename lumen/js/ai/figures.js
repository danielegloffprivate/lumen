// Figures from your material: render the page ourselves (PDF.js / your photo), ask Claude where the
// figure is ON THAT IMAGE (pixel coordinates — reliable, unlike positions inside a PDF), cut it out.
import { generateJSON } from './claude.js';

const PDFJS_URL = new URL('../../vendor/pdfjs/pdf.min.mjs', import.meta.url).href;
const WORKER_URL = new URL('../../vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href;
let pdfjsP;
const pdfjs = () => (pdfjsP ||= import(PDFJS_URL).then((m) => { m.GlobalWorkerOptions.workerSrc = WORKER_URL; return m; }));

// The size Claude processes an image at without resizing it (current models: ≤ 2576 px edge, ≤ 4784 visual tokens).
// Sending exactly this size means the coordinates Claude returns match our pixels 1:1.
export function fitSize(width, height, maxEdge = 2576, maxTokens = 4784) {
  const fits = (w, h) => Math.ceil(w / 28) * 28 <= maxEdge && Math.ceil(h / 28) * 28 <= maxEdge && Math.ceil(w / 28) * Math.ceil(h / 28) <= maxTokens;
  if (fits(width, height)) return [width, height];
  if (height > width) { const [h, w] = fitSize(height, width, maxEdge, maxTokens); return [w, h]; }
  const aspect = width / height;
  let lo = 1, hi = width;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (fits(mid, Math.max(Math.round(mid / aspect), 1))) lo = mid; else hi = mid;
  }
  return [lo, Math.max(Math.round(lo / aspect), 1)];
}

const b64ToBytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const canvasTo = (canvas, q = 0.85) => new Promise((res) => canvas.toBlob(res, 'image/jpeg', q));
const blobToB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });

const docs = new Map();
async function pdfDoc(source) {
  if (!docs.has(source)) {
    docs.set(source, (async () => {
      const lib = await pdfjs();
      const data = source.pdfBase64 ? b64ToBytes(source.pdfBase64) : new Uint8Array(await source.blob.arrayBuffer());
      return lib.getDocument({ data, isEvalSupported: false }).promise;
    })());
  }
  return docs.get(source);
}

/** A page (PDF) or the photo itself, as a canvas at exactly Claude's processing size. */
async function pageCanvas(source, pageNo) {
  const canvas = document.createElement('canvas');
  if (source.pdfBase64 || source.kind === 'pdf') {
    const doc = await pdfDoc(source);
    if (pageNo < 1 || pageNo > doc.numPages) throw new Error(`page ${pageNo} does not exist`);
    const page = await doc.getPage(pageNo);
    const base = page.getViewport({ scale: 1 });
    const [w] = fitSize(Math.round(base.width * 4), Math.round(base.height * 4)); // largest size Claude takes as-is
    const viewport = page.getViewport({ scale: w / base.width });
    canvas.width = Math.round(viewport.width); canvas.height = Math.round(viewport.height);
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    return canvas;
  }
  const bmp = await createImageBitmap(source.blob);
  const [w, h] = fitSize(bmp.width, bmp.height);
  canvas.width = w; canvas.height = h;
  canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
  return canvas;
}

const str = { type: 'string' };
const num = { type: 'number' };
const LOCATE_SCHEMA = {
  type: 'object', additionalProperties: false, required: ['figures'],
  properties: { figures: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['index', 'found', 'x0', 'y0', 'x1', 'y1', 'note'], properties: { index: { type: 'integer' }, found: { type: 'boolean' }, x0: num, y0: num, x1: num, y1: num, note: str } } } },
};

async function locate(canvas, wanted, signal) {
  const jpeg = await canvasTo(canvas, 0.9);
  const { data } = await generateJSON({
    system: 'You locate figures (diagrams, charts, maps, photos, tables drawn as images, formulas set as graphics) on a page image and return tight pixel bounding boxes.',
    content: [
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: await blobToB64(jpeg) } },
      { type: 'text', text: `The image is ${canvas.width} × ${canvas.height} pixels (origin top-left). Find these figures:\n${wanted.map((f, i) => `${i}: ${f.description}`).join('\n')}\nFor each, return index, found, and the box in absolute pixels: x0,y0 (top-left) and x1,y1 (bottom-right). Include the whole figure with its labels/axes, but not the surrounding body text or the caption. found=false if it isn't on this page.` },
    ],
    schema: LOCATE_SCHEMA,
    effort: 'low',
    task: 'small', label: 'find figures',
    maxTokens: 4000,
    signal,
  });
  return data.figures;
}

function crop(canvas, f) {
  const pad = Math.round(Math.max(canvas.width, canvas.height) * 0.012);
  const x0 = Math.max(0, Math.floor(Math.min(f.x0, f.x1)) - pad), y0 = Math.max(0, Math.floor(Math.min(f.y0, f.y1)) - pad);
  const x1 = Math.min(canvas.width, Math.ceil(Math.max(f.x0, f.x1)) + pad), y1 = Math.min(canvas.height, Math.ceil(Math.max(f.y0, f.y1)) + pad);
  const w = x1 - x0, h = y1 - y0;
  if (w < canvas.width * 0.06 || h < canvas.height * 0.04) return null; // too small to be useful
  const out = document.createElement('canvas');
  const scale = Math.min(1, 1600 / w);
  out.width = Math.round(w * scale); out.height = Math.round(h * scale);
  out.getContext('2d').drawImage(canvas, x0, y0, w, h, 0, 0, out.width, out.height);
  return out;
}

/**
 * requests: [{ source (0-based), page, description, caption }] (from one block)
 * sources: the generation's sources (with pdfBase64 / blob)
 * returns: [{ index, blob, width, height }] for the figures that were found
 */
export async function extractFigures(requests, sources, { signal } = {}) {
  const groups = new Map();
  requests.forEach((r, index) => {
    const src = sources[r.source];
    if (!src || !(src.pdfBase64 || src.kind === 'pdf' || src.kind === 'image') || !src.blob && !src.pdfBase64) return;
    const key = `${r.source}|${src.kind === 'image' ? 1 : r.page}`;
    if (!groups.has(key)) groups.set(key, { src, page: src.kind === 'image' ? 1 : r.page, items: [] });
    groups.get(key).items.push({ ...r, index });
  });
  const out = [];
  for (const g of groups.values()) {
    try {
      const canvas = await pageCanvas(g.src, g.page);
      const boxes = await locate(canvas, g.items, signal);
      for (const b of boxes) {
        const item = g.items[b.index];
        if (!item || !b.found) continue;
        const c = crop(canvas, b);
        if (!c) continue;
        out.push({ index: item.index, blob: await canvasTo(c), width: c.width, height: c.height });
      }
    } catch (e) {
      if (signal?.aborted) throw e;
      console.warn('Figure extraction skipped:', e.message); // a missing figure never breaks a block
    }
  }
  return out;
}

/** Downscale a photo to Claude's size before sending it (saves tokens; coordinates then match). */
export async function imageForClaude(blob) {
  const bmp = await createImageBitmap(blob);
  const [w, h] = fitSize(bmp.width, bmp.height);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  c.getContext('2d').drawImage(bmp, 0, 0, w, h);
  const jpeg = await canvasTo(c, 0.88);
  return { data: await blobToB64(jpeg), mediaType: 'image/jpeg' };
}
