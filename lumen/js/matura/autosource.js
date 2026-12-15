// "Generate with Claude" for a Lernziel: Claude searches the web for the best teaching sources on it,
// reads them, and Lumen turns exactly those sources into learning blocks (same pipeline as your own
// material, including the calculation check). The topic is marked topic.found = { slot, lz, at } so it
// can be hidden completely whenever the Lernziel's switch is off (see store.js).
// Jobs run one at a time in the background while the app is open; they survive navigation, not a reload.
import { findSources } from '../ai/claude.js';
import { buildTopic } from '../ai/pipeline.js';
import { saveTopic, getTopics, getAiSources, aiOn } from '../core/store.js';
import { db } from '../core/db.js';
import { uid } from '../core/ui.js';
import { packToTopic } from '../core/schema.js';

const MAX_BLOCKS_PER_LZ = 3;
const jobs = new Map(); // `${slot}|${lzId}` -> { slot, lz, subject, state: 'queued'|'search'|'write'|'error', msg, ctrl }
const listeners = new Set();
export const onJobs = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const emit = () => listeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });
const keyOf = (slot, lzId) => `${slot}|${lzId}`;
export const jobOf = (slot, lzId) => jobs.get(keyOf(slot, lzId)) || null;
export const activeJobs = (slot) => [...jobs.values()].filter((j) => j.slot === slot && j.state !== 'error');

export const subjectLanguage = (id = '') => (/englisch/.test(id) ? 'English' : /franzoesisch/.test(id) ? 'French' : /italienisch/.test(id) ? 'Italian' : /spanisch/.test(id) ? 'Spanish' : 'German');

/** Topics made from sources Claude found for this subject: Map lzId -> [topic]. */
export async function foundBySubject(slot) {
  const out = new Map();
  for (const t of await getTopics({ includeHidden: true })) {
    if (t.found?.slot !== slot) continue;
    if (!out.has(t.found.lz)) out.set(t.found.lz, []);
    out.get(t.found.lz).push(t);
  }
  return out;
}

/** Queue Lernziele (objects with id, text, area) of a subject for source search + block writing. */
export function queueLernziele(subject, lernziele) {
  for (const lz of lernziele) {
    const k = keyOf(subject.slot, lz.id);
    const j = jobs.get(k);
    if (j && j.state !== 'error') continue;
    jobs.set(k, { slot: subject.slot, lz, subject, state: 'queued', msg: 'Waiting…', ctrl: new AbortController() });
  }
  emit();
  run();
}

/** Stop a queued or running job (e.g. the switch was turned off again). */
export function cancelJob(slot, lzId) {
  const j = jobs.get(keyOf(slot, lzId));
  if (!j) return;
  j.ctrl.abort();
  jobs.delete(keyOf(slot, lzId));
  emit();
}
export const clearError = (slot, lzId) => { const j = jobOf(slot, lzId); if (j?.state === 'error') { jobs.delete(keyOf(slot, lzId)); emit(); } };

let running = false;
async function run() {
  if (running) return;
  running = true;
  try {
    for (;;) {
      const j = [...jobs.values()].find((x) => x.state === 'queued');
      if (!j) break;
      // Switched off while waiting? Then don't spend anything on it.
      if (!aiOn(await getAiSources(), j.slot, j.lz.id)) { jobs.delete(keyOf(j.slot, j.lz.id)); emit(); continue; }
      try {
        await runOne(j);
        jobs.delete(keyOf(j.slot, j.lz.id));
      } catch (e) {
        if (j.ctrl.signal.aborted) jobs.delete(keyOf(j.slot, j.lz.id));
        else Object.assign(j, { state: 'error', msg: e.message });
      }
      emit();
    }
  } finally { running = false; }
}

const b64ToBlob = (b64, type) => {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type });
};

async function runOne(j) {
  const { subject, lz, ctrl } = j;
  const step = (state, msg) => { Object.assign(j, { state, msg }); emit(); };
  step('search', 'Searching the web for the best sources…');
  const pages = await findSources({
    subjectName: subject.name, lernziel: lz, language: subjectLanguage(subject.optionId),
    signal: ctrl.signal, onStep: (m) => step('search', m),
  });
  const sources = pages.map((p) => ({ id: uid(), kind: 'url', name: p.title || p.url, url: p.url, text: p.text, pdfBase64: p.pdfBase64 }));
  step('write', `Found ${sources.length} source${sources.length > 1 ? 's' : ''} — writing blocks…`);
  const { topic, blocks, media } = await buildTopic(sources, {
    granularity: 'balanced',
    // Only this Lernziel: the blocks are tagged with it and nothing else.
    subject: { ...subject, lernziele: [lz] },
    focus: `Only what this Lernziel requires, at Matura level: ${lz.text}. Plan 1–${MAX_BLOCKS_PER_LZ} blocks in one group; skip everything else in the sources.`,
    maxBlocks: MAX_BLOCKS_PER_LZ,
    signal: ctrl.signal,
    onStep: (m) => { if (!m.startsWith('  ↳')) step('write', m); },
  });
  topic.found = { slot: subject.slot, lz: lz.id, at: Date.now(), why: pages.map((p) => p.why || '') };
  // Keep found PDFs on the device so they open offline; web pages open via their link.
  const files = sources.filter((s) => s.pdfBase64).map((s) => ({ sourceId: s.id, blob: b64ToBlob(s.pdfBase64, 'application/pdf'), name: s.name, type: 'application/pdf' }));
  topic.sources.forEach((ts) => { ts.hasFile = files.some((f) => f.sourceId === ts.id); });
  if (ctrl.signal.aborted) return;
  if (media.length) await db.putMany('media', media);
  await saveTopic(topic, blocks, files);
}

/** The free route: the user pasted the reply of a claude.ai chat (see chatSourcesPrompt). */
export async function importChatPack(subject, lz, raw) {
  const txt = String(raw || '');
  const a = txt.indexOf('{'), b = txt.lastIndexOf('}');
  if (a < 0 || b <= a) throw new Error('No JSON found — copy Claude’s whole reply (or its code block).');
  let pack;
  try { pack = JSON.parse(txt.slice(a, b + 1)); } catch { throw new Error('The JSON is incomplete or broken — copy the whole code block. If Claude’s reply was cut off, ask it to “continue”.'); }
  return importPack(subject, lz, pack, 'chat');
}

async function importPack(subject, lz, pack, via) {
  const { topic, blocks } = packToTopic(pack);
  if (!topic.sources.some((x) => /^https?:\/\//.test(x.url || ''))) throw new Error('The reply lists no web sources with links. Ask Claude to add the URLs of the sources it used, then paste again.');
  topic.subjectId = subject.slot;
  topic.sources.forEach((x) => { if (x.url) x.kind = 'url'; });
  blocks.forEach((x) => { x.lernziele = [lz.id]; });
  topic.found = { slot: subject.slot, lz: lz.id, at: Date.now(), why: [], via };
  await saveTopic(topic, blocks);
  return topic;
}

/* Ready-made packs shipped with the app (js/data/found/<option>/<lz>.json, listed in js/data/found-index.json):
   made the same way — best web sources per Lernziel — so switching a Lernziel on costs nothing and is instant.
   They are fetched only when used (not part of the offline download); once imported they live on the device. */
let indexP = null;
const bundledIndex = () => (indexP ||= fetch('js/data/found-index.json').then((r) => (r.ok ? r.json() : {})).catch(() => { indexP = null; return {}; }));
export async function bundledFor(subject) { return new Set((await bundledIndex())[subject.optionId] || []); }

const importing = new Set();
/** Import the ready-made packs of these Lernziele (skips ones already imported or in progress). Returns how many were added. */
export async function importBundled(subject, lernziele) {
  const have = await bundledFor(subject);
  const found = await foundBySubject(subject.slot);
  let n = 0;
  for (const lz of lernziele) {
    const k = keyOf(subject.slot, lz.id);
    if (!have.has(lz.id) || found.has(lz.id) || importing.has(k)) continue;
    importing.add(k);
    try {
      const r = await fetch(`js/data/found/${subject.optionId}/${lz.id}.json`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      await importPack(subject, lz, await r.json(), 'bundled');
      n++;
    } catch (e) { console.warn('ready-made pack', lz.id, e); } finally { importing.delete(k); }
  }
  return n;
}
