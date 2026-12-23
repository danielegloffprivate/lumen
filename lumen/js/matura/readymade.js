// Ready-made packs shipped with the app: js/data/found/<option>/<lz>.json, listed with a content hash in
// js/data/found-index.json. Made the same way as "Generate with Claude" (best web sources per Lernziel), so
// switching a Lernziel on costs nothing and is instant.
//
// • Fixed ids: the topic of a pack is `rm-<option>-<lz>`, its blocks `rm-<option>-<lz>-1…`. So the same pack can
//   never be imported twice, and every device builds identical ids — your progress on them syncs, the packs
//   themselves don't (they are rebuilt from the app's files on each device, see isSynced in db.js).
// • Updates: when a pack's hash changes in a new app version, it is imported again under the same ids, so your
//   progress carries over.
// • One queue: imports run one at a time, and each one re-checks the database first.
// • The pack files aren't part of the offline download: offline, imports wait and retry when you're online.
import { db } from '../core/db.js';
import { packToTopic } from '../core/schema.js';
import { carryMemory } from '../core/memory.js';
import { getTopics, getAiSources, aiOn, deleteTopic } from '../core/store.js';
import { invalidateSnapshot } from './model.js';
import { notice } from '../core/ui.js';

export const rmTopicId = (optionId, lzId) => `rm-${optionId}-${lzId}`;

// Index: v2 = { v: 2, packs: { option: { lzId: hash } } }; v1 (older app files) = { option: [lzId] }.
let indexP = null;
const normIndex = (d) => {
  if (d?.v === 2) return d.packs || {};
  const out = {};
  for (const [o, ids] of Object.entries(d || {})) if (Array.isArray(ids)) out[o] = Object.fromEntries(ids.map((i) => [i, '']));
  return out;
};
export const readyIndex = () => (indexP ||= fetch('js/data/found-index.json').then((r) => (r.ok ? r.json() : {})).then(normIndex).catch(() => { indexP = null; return {}; }));
/** Lernziel ids of this subject that have a ready-made pack. */
export async function readyFor(subject) { return new Set(Object.keys((await readyIndex())[subject.optionId] || {})); }

// Progress per subject, for the screen: { total, done, offline } while a run is going.
const state = new Map();
const listeners = new Set();
export const onReady = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const readyState = (slot) => state.get(slot) || null;
const emit = () => listeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });

// Learning order + frame story for the ready-made packs of one option (js/data/course/<option>.json, shipped with
// the app, made like the course map Claude writes with an API key): per Lernziel { level, after, minutes, intro, outro }.
const courseFiles = new Map();
export function courseFile(option) {
  if (!courseFiles.has(option)) {
    courseFiles.set(option, fetch(`js/data/course/${option}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => { courseFiles.delete(option); return null; }));
  }
  return courseFiles.get(option);
}

/**
 * Course map entries for the ready-made blocks on this device, per subject slot — in the same shape as the course
 * maps in course.js ({ opening, blocks: { blockId: { level, after, intro, outro } } }), so the learning order and
 * the Mega Story frame story work without an API key. Prerequisites between Lernziele become: first block after
 * the last block of each prerequisite; inside a pack each block after the one before.
 */
export async function readyCourses() {
  const topics = (await db.all('topics')).filter((t) => String(t.id).startsWith('rm-') && t.found?.option);
  const out = {};
  for (const t of topics) {
    const c = await courseFile(t.found.option);
    const e = c?.lz?.[t.found.lz];
    if (!e) continue;
    const slot = t.subjectId;
    const course = out[slot] ||= { opening: c.opening || '', blocks: {} };
    const ids = (t.groups || []).flatMap((g) => g.blockIds || []);
    const lastOf = (lzId) => {
      const pt = topics.find((x) => x.id === rmTopicId(t.found.option, lzId));
      return pt ? (pt.groups || []).flatMap((g) => g.blockIds || []).at(-1) : null;
    };
    ids.forEach((id, i) => {
      course.blocks[id] = {
        level: Math.min(5, Math.max(1, +e.level || 3)),
        after: i ? [ids[i - 1]] : (e.after || []).map(lastOf).filter(Boolean),
        intro: i ? '' : String(e.intro || ''),
        outro: i === ids.length - 1 ? String(e.outro || '') : '',
      };
    });
  }
  return out;
}

async function importOne(subject, lz, hash) {
  const tid = rmTopicId(subject.optionId, lz.id);
  const r = await fetch(`js/data/found/${subject.optionId}/${lz.id}.json${hash ? `?v=${hash}` : ''}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const { topic, blocks } = packToTopic(await r.json());
  const old = await db.get('topics', tid);
  const ids = new Map(blocks.map((b, i) => [b.id, `${tid}-${i + 1}`]));
  const gids = new Map(topic.groups.map((g, i) => [g.id, `${tid}-g${i + 1}`]));
  // Time and difficulty for the study plan, from the shipped course map (no API needed).
  const ce = (await courseFile(subject.optionId))?.lz?.[lz.id];
  const effort = ce?.minutes ? { difficulty: Math.min(5, Math.max(1, +ce.level || 3)), minutes: Math.max(10, Math.round(ce.minutes / blocks.length)) } : null;
  blocks.forEach((b) => {
    b.id = ids.get(b.id); b.topicId = tid; b.groupId = gids.get(b.groupId) || b.groupId; b.lernziele = [lz.id];
    if (effort && !b.effort?.minutes) b.effort = effort;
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
  const keep = new Set(blocks.map((b) => b.id));
  const before = await db.byIndex('blocks', 'topicId', tid);
  // Before the old wording is overwritten: what you remember of each question moves to its new wording.
  for (const b of before) await carryMemory(b, blocks.find((x) => x.id === b.id));
  const gone = before.map((b) => b.id).filter((id) => !keep.has(id));
  if (gone.length) await db.delMany('blocks', gone);
  await db.putMany('blocks', blocks);
  await db.put('topics', topic);
  return topic;
}

let queue = Promise.resolve();
/**
 * Make sure these Lernziele of a subject have their ready-made pack, in its current version.
 * Runs after any earlier call (one queue). Returns { added, updated, failed, offline }.
 */
export function ensureReady(subject, lernziele) {
  const run = queue.then(async () => {
    const packs = (await readyIndex())[subject.optionId] || {};
    const todo = [];
    for (const lz of lernziele) {
      if (!(lz.id in packs)) continue;
      const t = await db.get('topics', rmTopicId(subject.optionId, lz.id));
      if (!t || (packs[lz.id] && t.found?.hash !== packs[lz.id])) todo.push([lz, !!t]);
    }
    const res = { added: 0, updated: 0, failed: 0, offline: false };
    if (!todo.length) return res;
    const st = { total: todo.length, done: 0, offline: false };
    state.set(subject.slot, st); emit();
    for (const [lz, had] of todo) {
      try {
        await importOne(subject, lz, packs[lz.id]);
        res[had ? 'updated' : 'added']++;
      } catch (e) {
        res.failed++;
        if (!navigator.onLine || e instanceof TypeError) res.offline = st.offline = true;
        console.warn('ready-made pack', lz.id, e);
      }
      st.done++; emit();
    }
    invalidateSnapshot();
    if (res.offline) {
      st.done = st.total; // stop the spinner; the online listener retries
    } else state.delete(subject.slot);
    emit();
    return res;
  });
  queue = run.catch(() => {});
  return run;
}
export const clearReadyState = (slot) => { if (state.delete(slot)) emit(); };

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
  const mega = (await db.get('kv', 'mega'))?.value;
  const moved = new Map();
  for (const t of old) {
    const subject = bySlot.get(t.found.slot);
    const tid = subject && rmTopicId(subject.optionId, t.found.lz);
    try {
      if (subject && !(await db.get('topics', tid))) await importOne(subject, { id: t.found.lz }, ((await readyIndex())[subject.optionId] || {})[t.found.lz] || '');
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
  if (mega && moved.size) {
    const map = (l) => (l || []).map((id) => moved.get(id) || id);
    await db.put('kv', { key: 'mega', value: { ...mega, blocks: map(mega.blocks), told: map(mega.told) } });
  }
  invalidateSnapshot();
  return old.length;
}

/** All subjects: migrate old copies, then bring in / update every pack that is switched on. */
let running = null;
export function ensureAllReady() {
  if (running) return running;
  running = (async () => {
    const { loadMatura, subjectState } = await import('./model.js');
    const { config, subjects } = await loadMatura();
    if (!config.configured) return;
    await migrateReadyMade(subjects);
    const cfg = await getAiSources();
    for (const subject of subjects) {
      if (!cfg[subject.slot]) continue;
      const st = await subjectState(subject);
      const want = wantedLernziele(subject, st, cfg);
      if (want.length) await ensureReady(subject, want);
    }
  })().catch((e) => notice(`Ready-made blocks: ${e.message}`)).finally(() => { running = null; });
  return running;
}
// Offline earlier? Retry as soon as the connection is back.
window.addEventListener('online', () => { state.clear(); emit(); ensureAllReady(); storeAllPacks(); });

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

export function storeAllPacks() {
  if (storeRun || !('caches' in window)) return storeRun;
  storeRun = (async () => {
    // Ask the browser not to clear Lumen's storage when space runs low (IndexedDB + caches).
    try { await navigator.storage?.persist?.(); } catch { /* ignore */ }
    const idx = await readyIndex();
    const want = new Map();
    for (const [o, lzs] of Object.entries(idx)) for (const [lz, hash] of Object.entries(lzs)) want.set(packUrl(o, lz, hash), true);
    if (!want.size) return;
    const cache = await caches.open(PACK_CACHE);
    const have = new Set((await cache.keys()).map((r) => r.url));
    for (const url of have) if (!want.has(url)) await cache.delete(url); // outdated versions
    const missing = [...want.keys()].filter((u) => !have.has(u));
    storeEmit({ total: want.size, stored: want.size - missing.length, running: missing.length > 0 });
    let failed = 0;
    const next = async () => {
      for (let url; (url = missing.shift());) {
        try {
          const r = await fetch(url, { cache: 'no-store' });
          if (!r.ok) throw new Error(r.status);
          await cache.put(url, r);
          storeEmit({ stored: storeInfo.stored + 1 });
        } catch { failed++; }
      }
    };
    await Promise.all(Array.from({ length: 6 }, next));
    storeEmit({ running: false, failed });
  })().catch(() => storeEmit({ running: false })).finally(() => { storeRun = null; });
  return storeRun;
}

