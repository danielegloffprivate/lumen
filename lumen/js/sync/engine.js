// Sync engine: pull → merge → push. Works with any "remote" that implements:
//   user() → { id, email } | null
//   pull(since, limit) → rows [{ store, id, data, deleted, updated_at, client_updated }] ordered by updated_at
//   push(rows, userId)          upsert rows (server keeps the newer client_updated)
//   upload(path, blob) / download(path) → Blob / remove(path)
// The real one is Supabase (sync/supabase.js); tests can pass an in-memory fake.
//
// One broken record or file never holds up the rest: it is remembered in kv 'syncState' and tried again later,
//   missing: { 'store|id': { row, tries, next } }          files that could not be downloaded yet
//   stuck:   { 'store|id': { name, error, tries, next } }  records or files that could not be uploaded yet
import { db, SYNCED_STORES, BLOB_STORES, isSynced, keyOf } from '../core/db.js';
import { mergeRecord, mergeFirst } from './merge.js';

const PAGE = 1000;           // rows per pull request
const MAX_BATCH_ROWS = 200;  // rows per push request
const MAX_BATCH_BYTES = 1.5e6;
const MAX_FILE = 50 * 1024 * 1024; // limit of the storage bucket (supabase/schema.sql)
const MIN = 60 * 1000;

const strip = (rec) => { const { _dirty, _mtime, _base, blob, ...rest } = rec; return rest; };
const safe = (id) => String(id).replace(/[^a-zA-Z0-9_-]/g, '_');
// Source PDFs keep their original path (already uploaded ones stay valid); figures go into a sub-folder.
const filePath = (uid, id, store = 'sources') => (store === 'sources' ? `${uid}/${safe(id)}` : `${uid}/${store}/${safe(id)}`);
const hasBlob = (store) => BLOB_STORES.includes(store);
const idOf = (store, key) => `${store}|${key}`;
const without = (map, key) => { const { [key]: _, ...rest } = map; return rest; };
/** Errors that stop the whole run (no connection, not signed in, table missing) carry `stop`; see supabase.js. */
const stops = (e) => !!e?.stop || !navigator.onLine;
// 2 min, 4, 8 … at most a day: a file that keeps failing must not eat the phone's data volume.
const later = (tries) => Date.now() + Math.min(24 * 60, 2 ** tries) * MIN;

const DEFAULT_STATE = { lastPull: null, lastSync: 0, missing: {}, stuck: {} };
export const getSyncState = async () => ({ ...DEFAULT_STATE, ...((await db.get('kv', 'syncState'))?.value || {}) });
export const setSyncState = async (patch) => (await db.update('kv', 'syncState', (r) => {
  const now = { ...DEFAULT_STATE, ...(r?.value || {}) };
  return { key: 'syncState', value: { ...now, ...(typeof patch === 'function' ? patch(now) : patch) } };
})).value;

/* ---------- pull ---------- */
const same = (a, b) => {
  const sorted = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sorted(x[k])])) : x);
  return JSON.stringify(sorted(strip(a))) === JSON.stringify(sorted(strip(b)));
};

/** What one remote row does to the local record: null = nothing, { del } or { put }. */
function decide(row, local, tomb, first) {
  const { store, id: key } = row;
  if (row.deleted) {
    if (!local || (local._dirty && (local._mtime || 0) > row.client_updated)) return null; // edited here after the deletion: keep it
    return { del: true };
  }
  if (tomb && tomb._mtime >= row.client_updated) return null; // deleted here, not uploaded yet: that wins over older versions
  if (!row.data || typeof row.data !== 'object') return null;
  const incoming = { ...row.data, _mtime: row.client_updated };
  if (store === 'kv') incoming.key = key; else incoming.id = key;
  if (local?._dirty) {
    // What this device uploaded itself comes back with the next pull. Combining with it would undo what was cleared since.
    if (!first && row.client_updated <= (local._base || 0)) return null;
    // Both sides changed: combine. If something of this device is in it, it stays dirty and is uploaded.
    const merged = first ? mergeFirst(store, local, incoming) : mergeRecord(store, local, incoming);
    const unchanged = first && same(merged, incoming);
    return { put: { ...merged, _dirty: unchanged ? 0 : 1, _base: row.client_updated, _mtime: unchanged ? row.client_updated : Math.max(local._mtime || 0, row.client_updated + 1) } };
  }
  if (local && (local._mtime || 0) >= row.client_updated && (!hasBlob(store) || local.blob)) return null; // already have it
  return { put: { ...incoming, _dirty: 0 } };
}

/** Applies a page of remote rows in one step. Returns how many local records changed. */
async function applyRows(remote, rows, first) {
  const todo = rows.filter((r) => isSynced(r.store, r.id));
  if (!todo.length) return 0;
  // Files first: they can't be fetched inside the transaction.
  const files = new Map(), failed = [];
  for (const row of todo.filter((r) => hasBlob(r.store) && !r.deleted && r.data?.path)) {
    const local = await db.get(row.store, row.id);
    if (local?.blob && local.path === row.data.path && local.size === row.data.size) continue;
    if (local?.blob && (local._mtime || 0) >= row.client_updated) continue;
    try { files.set(row, await remote.download(row.data.path)); } catch (e) {
      if (stops(e)) throw e;
      failed.push(row);
    }
  }
  const skip = new Set(failed);
  let n = 0;
  await db.atomic([...new Set(todo.map((r) => r.store)), 'tombstones'], async (t) => {
    n = 0;
    await Promise.all(todo.map(async (row) => {
      if (skip.has(row)) return;
      const [local, tomb] = await Promise.all([t.get(row.store, row.id), t.get('tombstones', idOf(row.store, row.id))]);
      let step = null;
      try { step = decide(row, local, tomb, first); } catch (e) { console.warn('sync: record skipped', row.store, row.id, e); }
      if (!step) return;
      if (step.del) t.del(row.store, row.id);
      else {
        const blob = files.get(row) || local?.blob;
        t.put(row.store, blob ? { ...step.put, blob } : step.put);
        if (tomb) t.del('tombstones', tomb.id); // the newer version wins: its file must not be deleted by push()
      }
      n++;
    }));
  }, { fromSync: true });
  await setSyncState((s) => {
    let { missing } = s;
    for (const row of todo) {
      const key = idOf(row.store, row.id), old = missing[key];
      if (!skip.has(row)) { if (old) missing = without(missing, key); continue; }
      const tries = (old?.tries || 0) + 1;
      missing = { ...missing, [key]: { row, tries, next: later(tries) } };
    }
    return { missing };
  });
  return n;
}

const OVERLAP_MS = 2 * 60 * 1000;

async function pull(remote, state, first, force) {
  // Files that failed earlier: their rows won't come again by themselves.
  const again = Object.values(state.missing).filter((m) => force || m.next <= Date.now()).map((m) => m.row);
  let changed = await applyRows(remote, again, false);
  // Re-read the last 2 minutes: an upload from another device that started earlier but finished
  // later would otherwise be skipped. Rows we already have are ignored (applyRows is idempotent).
  let since = state.lastPull ? new Date(Date.parse(state.lastPull) - OVERLAP_MS).toISOString() : null;
  let newest = state.lastPull;
  for (;;) {
    let rows = await remote.pull(since, PAGE);
    const full = rows.length === PAGE;
    if (full) {
      // Don't split rows that share the last timestamp across pages.
      const lastTs = rows[rows.length - 1].updated_at;
      const trimmed = rows.filter((r) => r.updated_at !== lastTs);
      if (trimmed.length) rows = trimmed;
    }
    changed += await applyRows(remote, rows, first);
    if (rows.length) {
      since = rows[rows.length - 1].updated_at;
      if (!newest || Date.parse(since) > Date.parse(newest)) newest = since;
    }
    if (!first) await setSyncState({ lastPull: newest }); // the first sync counts only as a whole
    if (!full) break;
  }
  await setSyncState({ lastPull: newest });
  return changed;
}

/* ---------- push ---------- */
/** Text the database refuses (a zero character, sometimes in texts from PDFs) is cleaned, not left behind. */
const NUL = String.fromCharCode(0);
const cleanText = (data) => (JSON.stringify(data ?? null).includes('\\u0000')
  ? JSON.parse(JSON.stringify(data, (_, v) => (typeof v === 'string' ? v.split(NUL).join('') : v))) : data);

const nameOf = (store, rec) => rec?.name || rec?.title || rec?.caption || { sources: 'a source file', media: 'a picture' }[store] || 'a record';

async function push(remote, uid, state, force) {
  let sent = 0;
  const stuck = { ...state.stuck };
  const waits = (key) => !force && stuck[key]?.next > Date.now();
  const stick = (key, name, error) => {
    const tries = (stuck[key]?.tries || 0) + 1;
    stuck[key] = { name, error, tries, next: later(tries) };
  };
  /** Marks records as uploaded, unless they changed again in the meantime. */
  const settle = async (items) => {
    const recs = items.filter((x) => !x.row.deleted);
    if (recs.length) {
      await db.atomic(recs.map((x) => x.store), (t) => Promise.all(recs.map(async (x) => {
        const cur = await t.get(x.store, x.key);
        if (cur && cur._mtime === x.mtime) t.put(x.store, { ...cur, ...x.extra, _dirty: 0 });
        else if (cur?._dirty) t.put(x.store, { ...cur, _base: x.mtime }); // changed again during the upload
      })), { fromSync: true });
    }
    const tombs = items.filter((x) => x.row.deleted);
    if (tombs.length) {
      await db.atomic(['tombstones'], (t) => Promise.all(tombs.map(async (x) => {
        const id = idOf(x.store, x.key), cur = await t.get('tombstones', id);
        if (cur && cur._mtime === x.mtime) t.del('tombstones', id);
      })), { fromSync: true });
    }
    items.forEach((x) => { delete stuck[idOf(x.store, x.key)]; });
    sent += items.length;
  };
  /** Sends some records. If the server refuses the content, halves find the one that is to blame. */
  const send = async (items) => {
    if (!items.length) return;
    try { await remote.push(items.map((x) => x.row), uid); } catch (e) {
      if (stops(e) || !e.badData) throw e;
      if (items.length === 1) { stick(idOf(items[0].store, items[0].key), items[0].name, e.message); return; }
      const half = items.length >> 1;
      await send(items.slice(0, half));
      await send(items.slice(half));
      return;
    }
    await settle(items);
  };

  // 1. Everything that is only text, in batches that stay well below request limits: progress never waits for a file.
  let batch = [], bytes = 0;
  const add = async (item) => {
    const size = JSON.stringify(item.row.data || '').length;
    if (batch.length && (batch.length >= MAX_BATCH_ROWS || bytes + size > MAX_BATCH_BYTES)) { await send(batch); batch = []; bytes = 0; }
    batch.push(item); bytes += size;
  };
  const files = [];
  for (const store of ['progress', 'activity', ...SYNCED_STORES.filter((s) => s !== 'progress' && s !== 'activity')]) {
    for (const rec of await db.dirty(store)) { // only unsent records (index), not the whole store
      const key = keyOf(store, rec);
      if (!isSynced(store, key) || waits(idOf(store, key))) continue;
      const item = { store, key, mtime: rec._mtime, name: nameOf(store, rec) };
      if (hasBlob(store)) { files.push({ ...item, rec }); continue; }
      item.row = { store, id: String(key), data: cleanText(strip(rec)), deleted: false, client_updated: rec._mtime || Date.now() };
      await add(item);
    }
  }
  const tombs = await db.all('tombstones');
  for (const x of tombs) {
    await add({ store: x.store, key: x.key, mtime: x._mtime, row: { store: x.store, id: String(x.key), data: null, deleted: true, client_updated: x._mtime } });
  }
  await send(batch);
  for (const x of tombs) if (hasBlob(x.store)) { try { await remote.remove(filePath(uid, x.key, x.store)); } catch { /* only a leftover file */ } }

  // 2. Files, one by one. One that fails stays unsent and is named in the sync status.
  for (const { rec, ...item } of files) {
    const { store, key } = item;
    if (!(rec.blob instanceof Blob)) { // a broken file from an old backup: there is nothing to upload
      await settle([{ ...item, row: {} }]);
      sent--;
      continue;
    }
    if (rec.blob.size > MAX_FILE) { stick(idOf(store, key), item.name, 'larger than 50 MB'); continue; }
    const path = filePath(uid, key, store), extra = { path, size: rec.blob.size };
    try { await remote.upload(path, rec.blob); } catch (e) {
      if (stops(e)) throw e;
      stick(idOf(store, key), item.name, e.message);
      continue;
    }
    await send([{ ...item, extra, row: { store, id: String(key), data: cleanText({ ...strip(rec), ...extra }), deleted: false, client_updated: rec._mtime || Date.now() } }]);
  }
  // Forget records that are gone or were sent in another way.
  for (const key of Object.keys(stuck)) {
    const at = key.indexOf('|');
    if (!(await db.get(key.slice(0, at), key.slice(at + 1)))?._dirty) delete stuck[key];
  }
  await setSyncState({ stuck });
  return sent;
}

/** How many changes of this device are not on the server yet. */
export async function countUnsent() {
  const lists = await Promise.all([...SYNCED_STORES.map((s) => db.dirty(s).then((l) => l.filter((r) => isSynced(s, keyOf(s, r))))), db.all('tombstones')]);
  return lists.reduce((n, l) => n + l.length, 0);
}

let running = null;
/** Resolves when no sync is running any more. */
export const syncIdle = () => Promise.resolve(running).catch(() => {});
/** One full sync. Returns { pulled, pushed, stuck, missing } (the last two: names of files that wait for the next try).
    Concurrent calls share the same run. force: also try what failed recently. */
export function syncWith(remote, { force = false } = {}) {
  if (running) return running;
  running = (async () => {
    const user = await remote.user();
    if (!user) throw new Error('Not signed in.');
    let state = await getSyncState();
    // This device meets the account for the first time (or for the first time after another account).
    const first = state.userId !== user.id || state.firstPending === true;
    if (state.userId && state.userId !== user.id) state = { ...state, lastPull: null, missing: {}, stuck: {} };
    if (state.seededFor !== user.id) {
      // Everything already on this device gets uploaded once.
      await markUnsent((r) => !r._dirty, (r) => r._mtime || Date.now());
    } else {
      // Kinds of records that were not synced in older versions (kv 'megaPlan'): theirs is older than anything from now on.
      await markUnsent((r) => !r._dirty && !r._mtime, () => 1, ['kv']);
    }
    await setSyncState({ userId: user.id, email: user.email, seededFor: user.id, firstPending: first, lastPull: state.lastPull, missing: state.missing, stuck: state.stuck });
    const pulled = await pull(remote, first ? { ...state, lastPull: null } : state, first, force);
    if (first) await setSyncState({ firstPending: false });
    const pushed = await push(remote, user.id, state, force);
    const end = await setSyncState({ lastSync: Date.now(), lastError: null });
    return { pulled, pushed, stuck: Object.values(end.stuck).map((x) => x.name), missing: Object.keys(end.missing) };
  })().finally(() => { running = null; });
  return running;
}

async function markUnsent(which, mtime, stores = SYNCED_STORES) {
  for (const store of stores) {
    const wanted = (r) => isSynced(store, keyOf(store, r)) && which(r);
    const keys = (await db.all(store)).filter(wanted).map((r) => keyOf(store, r));
    if (!keys.length) continue;
    await db.atomic([store], (t) => Promise.all(keys.map(async (k) => {
      const r = await t.get(store, k); // as it is now, not as it was read above
      if (r && wanted(r)) t.put(store, { ...r, _dirty: 1, _base: 0, _mtime: mtime(r) });
    })), { fromSync: true });
  }
}
