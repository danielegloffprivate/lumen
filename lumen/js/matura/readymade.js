// Ready-made packs shipped with the app: js/data/found/<option>/<lz>.json, listed with a content hash in
// js/data/found-index.json. Made the same way as "Generate with Claude" (best web sources per Lernziel), so
// switching a Lernziel on costs nothing and is instant.
//
// • Fixed ids: the topic of a pack is `rm-<option>-<lz>`, its blocks `rm-<option>-<lz>-1…`. So the same pack can
//   never be imported twice, and every device builds identical ids — your progress on them syncs, the packs
//   themselves don't (they are rebuilt from the app's files on each device, see isSynced in db.js).
// • Updates: when a pack's hash changes in a new app version, it is imported again under the same ids, so your
//   progress carries over.
// • One queue (run): a few packs at a time are fetched together and saved in one go. The first pack of every subject
//   comes first, in learning order, so the first story can open while the rest loads in the background.
// • Only packs written from the learner's books are on. The older ones stand under "off" in the index: they are not
//   offered any more, and dropTurnedOff() takes them off the device.
// • The pack files aren't part of the offline download: offline, imports wait and retry when you're online.
import { db, isReadyMade } from '../core/db.js';
import { packToTopic } from '../core/schema.js';
import { carryMemory } from '../core/memory.js';
import { getTopics, getAiSources, aiOn, deleteTopic } from '../core/store.js';
import { invalidateSnapshot, loadMatura, subjectState } from './model.js';
import { orderBlocks } from './course.js';
import { moveScenes } from './recut.js';
import { notice } from '../core/ui.js';

export const rmTopicId = (optionId, lzId) => `rm-${optionId}-${lzId}`;

// Index: v2 = { v: 2, packs: { option: { lzId: hash } } }; v1 (older app files) = { option: [lzId] }.
let indexP = null;
let bookPages = {}; // pages of the learner's own books, added to a lesson that was written from a free source
const normIndex = (d) => {
  if (d?.v === 2) { bookPages = d.books || {}; return d.packs || {}; }
  const out = {};
  for (const [o, ids] of Object.entries(d || {})) if (Array.isArray(ids)) out[o] = Object.fromEntries(ids.map((i) => [i, '']));
  return out;
};
export const readyIndex = () => (indexP ||= fetch('js/data/found-index.json').then((r) => (r.ok ? r.json() : {})).then(normIndex).catch(() => { indexP = null; return {}; }));
/** Lernziel ids of this subject that have a ready-made pack. */
export async function readyFor(subject) { return new Set(Object.keys((await readyIndex())[subject.optionId] || {})); }

// Progress for the screen while packs are loading: per subject { total, done, offline }, and one for everything.
const state = new Map();
let overall = { total: 0, done: 0, failed: 0, running: false, offline: false };
/** Everything that is loading right now, over all subjects: { total, done, failed, running, offline } in packs. */
export const readyProgress = () => overall;
const listeners = new Set();
export const onReady = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const readyState = (slot) => state.get(slot) || null;
const emit = () => listeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });

// Learning order for the ready-made packs of one option (js/data/course/<option>.json, shipped with
// the app, made like the course map Claude writes with an API key): per Lernziel { level, after, minutes }.
const courseFiles = new Map();
export function courseFile(option) {
  if (!courseFiles.has(option)) {
    const load = async () => { // only options with packs have a course file
      const r = option in (await readyIndex()) ? await fetch(`js/data/course/${option}.json`) : null;
      return r?.ok ? r.json() : null;
    };
    courseFiles.set(option, load().catch(() => { courseFiles.delete(option); return null; }));
  }
  return courseFiles.get(option);
}

/**
 * Course map entries for the ready-made blocks on this device, per subject slot — in the same shape as the course
 * maps in course.js ({ blocks: { blockId: { level, after } } }), so the learning order
 * works without an API key. Prerequisites between Lernziele become: first block after
 * the last block of each prerequisite; inside a pack each block after the one before. `needs`: Lernziele of another
 * subject that teach what this one uses (derivatives for the Schwerpunktfach): its blocks wait for them (waitsFor in course.js).
 */
export async function readyCourses() {
  const topics = (await db.all('topics')).filter((t) => String(t.id).startsWith('rm-') && t.found?.option);
  const byId = new Map(topics.map((t) => [t.id, t]));
  const out = {};
  for (const t of topics) {
    const c = await courseFile(t.found.option);
    const e = c?.lz?.[t.found.lz];
    if (!e) continue;
    const slot = t.subjectId;
    const course = out[slot] ||= { blocks: {} };
    const ids = (t.groups || []).flatMap((g) => g.blockIds || []);
    const lastOf = (lzId, option = t.found.option) => {
      const pt = byId.get(rmTopicId(option, lzId));
      return pt ? (pt.groups || []).flatMap((g) => g.blockIds || []).at(-1) : null;
    };
    ids.forEach((id, i) => {
      course.blocks[id] = {
        level: Math.min(5, Math.max(1, +e.level || 3)),
        after: i ? [ids[i - 1]] : (e.after || []).map((lz) => lastOf(lz)).filter(Boolean),
        ...(!i && e.needs ? { needs: e.needs.map((lz) => lastOf(lz, lz.replace(/-\d+$/, ''))).filter(Boolean) } : {}),
      };
    });
  }
  return out;
}

/** A pack file: from the offline cache, else from the server (and then kept for offline use, so it is fetched only once). */
async function packFile(option, lzId, hash) {
  const url = packUrl(option, lzId, hash);
  const cache = hash && 'caches' in globalThis ? await caches.open(PACK_CACHE).catch(() => null) : null;
  const hit = await cache?.match(url).catch(() => null);
  if (hit) return hit.json();
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  if (cache) cache.put(url, r.clone()).catch(() => {}); // no room left: it still works, just not offline
  return r.json();
}

/** Adds the pages of a book to the blocks of a pack: refs = { "1": [["Seite 64, Title – Section", "https://…"], …] }, by block number. */
export function withBookPages(pack, refs) {
  if (!refs) return pack;
  const sources = [...(pack.topic.sources || [])];
  let n = 0;
  const groups = pack.groups.map((g) => ({ ...g, blocks: g.blocks.map((b) => {
    const mine = (refs[++n] || []).map(([location, url = '']) => {
      let at = sources.findIndex((s) => s.name === location);
      if (at < 0) at = sources.push({ kind: 'url', name: location, url }) - 1;
      return { source: at + 1, location };
    });
    return mine.length ? { ...b, sources: [...mine, ...(b.sources || [])] } : b;
  }) }));
  return { ...pack, topic: { ...pack.topic, sources }, groups };
}

/** Fetch a pack and turn it into a topic and blocks with their fixed ids. Nothing is saved yet. */
async function buildPack(subject, lz, hash) {
  const tid = rmTopicId(subject.optionId, lz.id);
  const { topic, blocks } = packToTopic(withBookPages(await packFile(subject.optionId, lz.id, hash), bookPages[lz.id]));
  const old = await db.get('topics', tid);
  const ids = new Map(blocks.map((b, i) => [b.id, `${tid}-${i + 1}`]));
  const gids = new Map(topic.groups.map((g, i) => [g.id, `${tid}-g${i + 1}`]));
  // Time and difficulty for the study plan, from the shipped course map (no API needed).
  const ce = (await courseFile(subject.optionId))?.lz?.[lz.id];
  const effort = ce?.minutes ? { difficulty: Math.min(5, Math.max(1, +ce.level || 3)), minutes: Math.max(10, Math.round(ce.minutes / blocks.length)) } : null;
  blocks.forEach((b) => {
    b.id = ids.get(b.id); b.topicId = tid; b.groupId = gids.get(b.groupId) || b.groupId; b.lernziele = [lz.id];
    if (effort && !b.effort?.minutes) b.effort = effort;
    b.sources?.forEach((r) => { const url = topic.sources[r.source]?.url; if (url) r.url = url; }); // the source line links there
  });
  topic.groups.forEach((g) => { g.id = gids.get(g.id); g.blockIds = g.blockIds.map((id) => ids.get(id)); });
  // Blocks added later to fill a knowledge gap sit at the end of the pack (so ids — and your progress — stay
  // where they were); the course map lists them under "prep" (1-based pack positions) and they move to the front.
  const prep = (ce?.prep || []).map((n) => `${tid}-${n}`).filter((id) => blocks.some((b) => b.id === id));
  if (prep.length && topic.groups.length) {
    topic.groups.forEach((g) => { g.blockIds = g.blockIds.filter((id) => !prep.includes(id)); });
    topic.groups[0].blockIds.unshift(...prep);
    topic.groups = topic.groups.filter((g) => g.blockIds.length);
    const order = topic.groups.flatMap((g) => g.blockIds);
    blocks.forEach((b) => { b.order = order.indexOf(b.id); if (prep.includes(b.id)) b.groupId = topic.groups[0].id; });
  }
  Object.assign(topic, {
    id: tid, subjectId: subject.slot, createdAt: old?.createdAt || topic.createdAt,
    found: { slot: subject.slot, lz: lz.id, option: subject.optionId, at: Date.now(), why: [], via: 'bundled', hash },
  });
  topic.sources.forEach((x) => { if (x.url) x.kind = 'url'; });
  return { topic, blocks, had: !!old };
}

/**
 * Save built packs in one step: few writes, so the screens don't re-read their blocks after each pack, and an update
 * never leaves new scenes with an old place in the story.
 */
async function savePacks(packs) {
  const rows = await Promise.all(packs.filter((p) => p.had).map((p) => db.byIndex('blocks', 'topicId', p.topic.id)));
  const before = new Map(rows.flat().map((b) => [b.id, b]));
  await db.atomic(['blocks', 'topics', 'progress', 'kv'], async (t) => {
    const pairs = [];
    for (const { topic, blocks } of packs) {
      // Two tabs may update at the same time. Your place in a story must not be moved twice.
      const now = (await t.get('topics', topic.id))?.found?.hash;
      if (now && now === topic.found.hash) continue;
      for (const after of blocks) {
        if (before.has(after.id)) pairs.push({ before: before.get(after.id), after });
        t.put('blocks', after);
      }
      const keep = new Set(blocks.map((b) => b.id));
      for (const b of before.values()) if (b.topicId === topic.id && !keep.has(b.id)) t.del('blocks', b.id);
      t.put('topics', topic);
    }
    // What you remember of each question moves to its new wording, your place in a story to its new scenes.
    for (const { before: old, after } of pairs) await carryMemory(old, after, t);
    await moveScenes(t, pairs);
  });
}

/* ---- The queue ---- */
const AT_ONCE = 6;
let waiting = []; // jobs: { tid, subject, lz, hash, res, done }
let active = null; // the promise of the run that is going
const isOffline = (e) => !navigator.onLine || e instanceof TypeError; // fetch rejects with a TypeError without a connection

function count(job, patch) {
  const st = state.get(job.subject.slot);
  if (st) st.done++;
  if (st && st.done >= st.total && !st.offline) state.delete(job.subject.slot);
  overall = { ...overall, done: overall.done + 1, ...patch };
  job.finish();
}

async function run() {
  let first = true, lost = 0;
  while (waiting.length) {
    const batch = waiting.splice(0, first ? 2 : AT_ONCE); // two to begin with: the first story opens sooner
    first = false;
    const built = await Promise.allSettled(batch.map(async (job) => {
      const t = await db.get('topics', job.tid); // an earlier job may have brought it already
      return t && t.found?.hash === job.hash ? null : buildPack(job.subject, job.lz, job.hash);
    }));
    const packs = built.map((r) => (r.status === 'fulfilled' ? r.value : null));
    let problem = null;
    try { if (packs.some(Boolean)) await savePacks(packs.filter(Boolean)); } catch (e) { problem = e; }
    batch.forEach((job, i) => {
      const error = built[i].status === 'rejected' ? built[i].reason : packs[i] ? problem : null;
      if (!error) { if (packs[i]) job.res[packs[i].had ? 'updated' : 'added']++; lost = 0; return count(job); }
      console.warn('ready-made pack', job.lz.id, error);
      job.res.failed++;
      const off = isOffline(error);
      if (off) { lost++; job.res.offline = true; const st = state.get(job.subject.slot); if (st) st.offline = true; }
      return count(job, { failed: overall.failed + 1, offline: overall.offline || off });
    });
    if (lost >= AT_ONCE) { // no connection: don't try the other hundreds; retryOffline() goes on later
      for (const job of waiting.splice(0)) {
        const st = state.get(job.subject.slot);
        if (st) st.offline = true;
        job.res.failed++; job.res.offline = true;
        count(job, { failed: overall.failed + 1, offline: true });
      }
    }
    emit();
  }
}

/** Put jobs into the queue (soon: before the others). Resolves when all of them are through. */
function enqueue(jobs, { soon = false } = {}) {
  if (!jobs.length) return Promise.resolve();
  const all = jobs.map((job) => new Promise((resolve) => { job.finish = resolve; }));
  for (const { subject } of jobs) {
    const st = state.get(subject.slot);
    if (!st || st.offline) state.set(subject.slot, { total: 1, done: 0, offline: false }); else st.total++;
  }
  overall = overall.running ? { ...overall, total: overall.total + jobs.length } : { total: jobs.length, done: 0, failed: 0, running: true, offline: false };
  waiting = soon ? [...jobs, ...waiting] : [...waiting, ...jobs];
  emit();
  active ||= run().finally(() => { active = null; overall = { ...overall, running: false }; emit(); });
  return Promise.all(all);
}

const result = () => ({ added: 0, updated: 0, failed: 0, offline: false });
/** The packs of these Lernziele that are missing or outdated on this device, as jobs. */
async function missing(subject, lernziele, res) {
  const packs = (await readyIndex())[subject.optionId] || {};
  const have = await Promise.all(lernziele.map((lz) => (lz.id in packs ? db.get('topics', rmTopicId(subject.optionId, lz.id)) : null)));
  return lernziele.filter((lz, i) => lz.id in packs && (!have[i] || (packs[lz.id] && have[i].found?.hash !== packs[lz.id])))
    .map((lz) => ({ tid: rmTopicId(subject.optionId, lz.id), subject, lz, hash: packs[lz.id], res }));
}

/**
 * Make sure these Lernziele of a subject have their ready-made pack, in its current version. They come before
 * whatever else is loading. Returns { added, updated, failed, offline }.
 */
export async function ensureReady(subject, lernziele) {
  const res = result();
  await enqueue(await missing(subject, lernziele, res), { soon: true });
  return res;
}

/**
 * Before a story opens: its pack in the version that belongs to this app, ahead of everything else that is loading.
 * Resolves to false if that isn't possible now (offline, slow): then the scenes are older than the app's drawings.
 */
export async function freshPack(blockId, wait = 6000) {
  const tid = String(blockId).replace(/-\d+$/, '');
  const found = isReadyMade(blockId) ? (await db.get('topics', tid))?.found : null;
  const hash = found && (await readyIndex())[found.option]?.[found.lz];
  if (!hash || found.hash === hash) return true;
  const subject = navigator.onLine ? (await loadMatura()).subjects.find((s) => s.optionId === found.option) : null;
  if (!subject) return false;
  await Promise.race([ensureReady(subject, [{ id: found.lz }]), new Promise((r) => { setTimeout(r, wait); })]);
  return (await db.get('topics', tid))?.found?.hash === hash;
}

/** Lernziele in learning order (the shipped course map), so what loads first can also be played first. */
async function inLearningOrder(subject, lernziele) {
  const map = (await courseFile(subject.optionId))?.lz || {};
  const entries = lernziele.map((lz, i) => ({ id: lz.id, topicId: lz.id, order: i, lz }));
  return orderBlocks(entries, [], { blocks: map }).map((e) => e.lz);
}

/** Lernziele of a subject whose ready-made pack should be there: switched on and not covered by your own material. */
export function wantedLernziele(subject, st, cfg) {
  const slot = subject.slot;
  const own = new Set(st.blocks.filter((b) => !st.topics.find((t) => t.id === b.topicId)?.found).map((b) => b.id));
  return st.items.filter((lz) => aiOn(cfg, slot, lz.id)
    && (cfg[slot]?.lz?.[lz.id] === true || !(lz.manual || lz.covering.some((id) => own.has(id)))));
}

/**
 * Packs imported by older app versions (random ids, synced): move them to fixed ids. Progress and memory echoes
 * move with them (block by block, in order); the old copies are deleted, and the deletion syncs to the other devices.
 */
export async function migrateReadyMade(subjects) {
  const old = (await getTopics({ includeHidden: true })).filter((t) => t.found?.via === 'bundled' && !String(t.id).startsWith('rm-'));
  if (!old.length) return 0;
  const bySlot = new Map(subjects.map((s) => [s.slot, s]));
  const moved = new Map();
  for (const t of old) {
    const subject = bySlot.get(t.found.slot);
    const tid = subject && rmTopicId(subject.optionId, t.found.lz);
    try {
      if (subject && !(await db.get('topics', tid))) await savePacks([await buildPack(subject, { id: t.found.lz }, ((await readyIndex())[subject.optionId] || {})[t.found.lz] || '')]);
      if (subject) {
        const oldBlocks = (await db.byIndex('blocks', 'topicId', t.id)).sort((a, b) => a.order - b.order);
        const newBlocks = (await db.byIndex('blocks', 'topicId', tid)).sort((a, b) => a.order - b.order);
        for (let i = 0; i < oldBlocks.length && i < newBlocks.length; i++) {
          const [p, m, q] = await Promise.all([db.get('progress', oldBlocks[i].id), db.get('kv', `mem:${oldBlocks[i].id}`), db.get('progress', newBlocks[i].id)]);
          if (p && !q) { const { _dirty, _mtime, ...rest } = p; await db.put('progress', { ...rest, id: newBlocks[i].id }); }
          if (m) { const { _dirty, _mtime, ...rest } = m; await db.put('kv', { ...rest, key: `mem:${newBlocks[i].id}` }); }
          moved.set(oldBlocks[i].id, newBlocks[i].id);
        }
      }
      await deleteTopic(t.id);
    } catch (e) { console.warn('ready-made migration', t.id, e); } // offline: try again next start
  }
  if (moved.size) {
    const map = (l) => (l || []).map((id) => moved.get(id) || id);
    await db.update('kv', 'mega', (r) => (r?.value ? { key: 'mega', value: { ...r.value, blocks: map(r.value.blocks), told: map(r.value.told) } } : undefined));
  }
  invalidateSnapshot();
  return old.length;
}

/** Packs that are no longer offered leave the device. What you did in them stays (it belongs to your journey).
    The goal of the day was made for more blocks and may only change slowly, so it is worked out anew. */
async function dropTurnedOff() {
  const index = await readyIndex();
  if (!Object.keys(index).length) return; // the list could not be read: say nothing about what is off
  const gone = (await db.all('topics')).filter((t) => isReadyMade(t.id) && t.found?.via === 'bundled' && !(t.found.lz in (index[t.found.option] || {})));
  if (!gone.length) return;
  const rows = await Promise.all(gone.map((t) => db.byIndex('blocks', 'topicId', t.id)));
  await db.atomic(['topics', 'blocks', 'kv'], (t) => {
    t.del('kv', 'dayGoal');
    rows.flat().forEach((b) => { t.del('blocks', b.id); });
    gone.forEach((x) => { t.del('topics', x.id); });
  });
  invalidateSnapshot();
  emit(); // the home screen may still offer one of them
}

/**
 * All subjects: migrate old copies, then bring in / update every pack that is switched on. First the first pack of each
 * subject, then subject by subject. Calling it again while it loads adds what is new (a subject just switched on).
 * To open the first story early, listen with onReady and look for the first block. Returns { added, updated, failed, offline }.
 */
export async function ensureAllReady() {
  const res = result();
  try {
    const { config, subjects } = await loadMatura();
    if (!config.configured) return res;
    await migrateReadyMade(subjects);
    await dropTurnedOff();
    const cfg = await getAiSources();
    const queued = new Set(waiting.map((j) => j.tid));
    const lists = await Promise.all(subjects.filter((s) => cfg[s.slot]).map(async (subject) => {
      const want = wantedLernziele(subject, await subjectState(subject), cfg);
      const jobs = await missing(subject, want, res);
      if (!jobs.length) return [];
      const byId = new Map(jobs.map((j) => [j.lz.id, j]));
      return (await inLearningOrder(subject, want)).map((lz) => byId.get(lz.id)).filter((j) => j && !queued.has(j.tid));
    }));
    const some = lists.filter((l) => l.length);
    await enqueue([...some.map((l) => l[0]), ...some.flatMap((l) => l.slice(1))]);
    await active; // also what an earlier call brought in
  } catch (e) { notice(`The ready-made blocks could not be loaded. Lumen tries again next time. (${e.message})`); }
  return res;
}
/** Back online (app.js): forget the failed tries, then call ensureAllReady() again. */
export function retryOffline() {
  for (const [slot, st] of state) if (st.offline) state.delete(slot);
  overall = { ...overall, offline: false };
  emit();
}

// ---- Everything on the device ----
// Every ready-made pack (all subjects, switched on or not) is kept in its own cache, PACK_CACHE, so you
// can switch any Lernziel on without a connection. sw.js serves js/data/found/… from it; app updates
// don't clear it (only packs whose content changed are fetched again, old copies are removed).
export const PACK_CACHE = 'packs';
const packUrl = (o, lz, hash) => new URL(`js/data/found/${o}/${lz}.json${hash ? `?v=${hash}` : ''}`, location.href).href;
let storeRun = null;
const storeListeners = new Set();
let storeInfo = { total: 0, stored: 0, running: false };
export const packStore = () => storeInfo;
export const onPackStore = (fn) => { storeListeners.add(fn); return () => storeListeners.delete(fn); };
const storeEmit = (patch) => { storeInfo = { ...storeInfo, ...patch }; storeListeners.forEach((fn) => { try { fn(storeInfo); } catch { /* ignore */ } }); };
const STORE_AT_ONCE = 2; // gently: the learner's own taps come first
const net = () => navigator.connection || {}; // iPhones don't tell
const savesData = () => !!net().saveData || /2g/.test(net().effectiveType || '');

/** Every pack with its address, the chosen subjects first: [{ url, mine }]. */
async function packList() {
  const { config, subjects } = await loadMatura();
  const chosen = new Set(config.configured ? subjects.map((s) => s.optionId) : []);
  return Object.entries(await readyIndex())
    .flatMap(([o, lzs]) => Object.entries(lzs).map(([lz, hash]) => ({ url: packUrl(o, lz, hash), mine: chosen.has(o) })))
    .sort((a, b) => b.mine - a.mine);
}

/**
 * Keep the packs of all subjects on the device. On a connection that saves data or is very slow only those of the
 * chosen subjects, unless `force` (the button in Settings).
 */
export function storeAllPacks({ force = false } = {}) {
  if (storeRun || !('caches' in globalThis)) return storeRun;
  storeRun = (async () => {
    // Ask the browser not to clear Lumen's storage when space runs low (IndexedDB + caches).
    try { await navigator.storage?.persist?.(); } catch { /* ignore */ }
    const list = await packList();
    if (!list.length) return;
    const urls = new Set(list.map((p) => p.url));
    const cache = await caches.open(PACK_CACHE);
    const have = new Set((await cache.keys()).map((r) => r.url));
    for (const url of have) if (!urls.has(url)) await cache.delete(url); // outdated versions
    const todo = list.filter((p) => !have.has(p.url) && (force || p.mine || !savesData())).map((p) => p.url);
    storeEmit({ total: list.length, stored: list.length - list.filter((p) => !have.has(p.url)).length, running: todo.length > 0 });
    let failed = 0;
    const next = async () => {
      for (let url; (url = todo.shift());) {
        await active; // first the blocks somebody is waiting for
        try {
          if (!await cache.match(url)) {
            const r = await fetch(url, { cache: 'no-store' });
            if (!r.ok) throw new Error(r.status);
            await cache.put(url, r);
          }
          storeEmit({ stored: storeInfo.stored + 1 });
        } catch {
          failed++;
          if (!navigator.onLine) { failed += todo.length; todo.length = 0; }
        }
      }
    };
    await Promise.all(Array.from({ length: STORE_AT_ONCE }, next));
    storeEmit({ running: false, failed });
  })().catch(() => storeEmit({ running: false })).finally(() => { storeRun = null; });
  return storeRun;
}
