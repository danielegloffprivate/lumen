// Sync engine: pull → merge → push. Works with any "remote" that implements:
//   user() → { id, email } | null
//   pull(since, limit) → rows [{ store, id, data, deleted, updated_at, client_updated }] ordered by updated_at
//   push(rows, userId)          upsert rows (server keeps the newer client_updated)
//   upload(path, blob) / download(path) → Blob / remove(path)
// The real one is Supabase (sync/supabase.js); tests can pass an in-memory fake.
import { db, SYNCED_STORES, BLOB_STORES, isSynced, keyOf } from '../core/db.js';
import { mergeRecord } from './merge.js';

const PAGE = 1000;           // rows per pull request
const MAX_BATCH_ROWS = 200;  // rows per push request
const MAX_BATCH_BYTES = 1.5e6;

const strip = (rec) => { const { _dirty, _mtime, blob, ...rest } = rec; return rest; };
const safe = (id) => String(id).replace(/[^a-zA-Z0-9_-]/g, '_');
// Source PDFs keep their original path (already uploaded ones stay valid); figures go into a sub-folder.
const filePath = (uid, id, store = 'sources') => (store === 'sources' ? `${uid}/${safe(id)}` : `${uid}/${store}/${safe(id)}`);
const hasBlob = (store) => BLOB_STORES.includes(store);

export async function getSyncState() {
  return { lastPull: null, lastSync: 0, ...((await db.get('kv', 'syncState'))?.value || {}) };
}
export const setSyncState = async (patch) => db.put('kv', { key: 'syncState', value: { ...(await getSyncState()), ...patch } });

/** Apply one remote row locally. Returns true if local data changed. */
async function applyRow(remote, row, uid) {
  const { store, id: key } = row;
  if (!isSynced(store, key)) return false;
  const local = await db.get(store, key);
  if (row.deleted) {
    if (!local) return false;
    if (local._dirty && (local._mtime || 0) > row.client_updated) return false; // edited here after the deletion: keep it
    await db.del(store, key, { fromSync: true });
    return true;
  }
  // Deleted here but not uploaded yet: the deletion wins over older versions from the server.
  const tomb = await db.get('tombstones', `${store}|${key}`);
  if (tomb && tomb._mtime >= row.client_updated) return false;
  const incoming = { ...row.data, _mtime: row.client_updated };
  if (store === 'kv') incoming.key = key; else incoming.id = key;

  let next;
  if (local?._dirty) {
    // Both sides changed: combine, keep it dirty so the combined version is uploaded.
    next = { ...mergeRecord(store, local, incoming), _dirty: 1, _mtime: Math.max(local._mtime || 0, row.client_updated) };
  } else {
    if (local && (local._mtime || 0) >= row.client_updated && (!hasBlob(store) || local.blob)) return false; // already have it
    next = { ...incoming, _dirty: 0 };
  }
  if (hasBlob(store)) {
    if (local?.blob && local.path === incoming.path && local.size === incoming.size) next.blob = local.blob;
    else if (incoming.path) {
      try { next.blob = await remote.download(incoming.path); } catch { return false; } // retry next time
    }
  }
  await db.put(store, next, { fromSync: true });
  return true;
}

const OVERLAP_MS = 2 * 60 * 1000;

async function pull(remote, uid, state) {
  // Re-read the last 2 minutes: an upload from another device that started earlier but finished
  // later would otherwise be skipped. Rows we already have are ignored (applyRow is idempotent).
  let since = state.lastPull ? new Date(Date.parse(state.lastPull) - OVERLAP_MS).toISOString() : null;
  let newest = state.lastPull;
  let changed = 0;
  for (;;) {
    let rows = await remote.pull(since, PAGE);
    const full = rows.length === PAGE;
    if (full) {
      // Don't split rows that share the last timestamp across pages.
      const lastTs = rows[rows.length - 1].updated_at;
      const trimmed = rows.filter((r) => r.updated_at !== lastTs);
      if (trimmed.length) rows = trimmed;
    }
    for (const row of rows) if (await applyRow(remote, row, uid)) changed++;
    if (rows.length) {
      since = rows[rows.length - 1].updated_at;
      if (!newest || Date.parse(since) > Date.parse(newest)) newest = since;
    }
    if (!full) break;
  }
  await setSyncState({ lastPull: newest });
  return changed;
}

async function push(remote, uid) {
  const rows = [];
  const done = []; // [store, key, _mtime] to mark clean afterwards
  for (const store of SYNCED_STORES) {
    for (const rec of await db.dirty(store)) { // only unsent records (index) — not the whole store
      const key = keyOf(store, rec);
      if (!rec._dirty || !isSynced(store, key)) continue;
      let data = strip(rec);
      if (hasBlob(store)) {
        if (!(rec.blob instanceof Blob)) continue; // e.g. a broken blob from an old backup: nothing to upload
        const path = filePath(uid, key, store);
        await remote.upload(path, rec.blob);
        data = { ...data, path, size: rec.blob.size };
        await db.put(store, { ...rec, path, size: rec.blob.size }, { fromSync: true });
      }
      rows.push({ store, id: String(key), data, deleted: false, client_updated: rec._mtime || Date.now() });
      done.push([store, key, rec._mtime]);
    }
  }
  const tombs = await db.all('tombstones');
  for (const t of tombs) {
    rows.push({ store: t.store, id: String(t.key), data: null, deleted: true, client_updated: t._mtime });
    if (hasBlob(t.store)) { try { await remote.remove(filePath(uid, t.key, t.store)); } catch { /* ignore */ } }
  }

  // Send in batches that stay well below request limits.
  let batch = [], bytes = 0;
  const flush = async () => { if (batch.length) await remote.push(batch, uid); batch = []; bytes = 0; };
  for (const r of rows) {
    const size = JSON.stringify(r.data || '').length;
    if (batch.length && (batch.length >= MAX_BATCH_ROWS || bytes + size > MAX_BATCH_BYTES)) await flush();
    batch.push(r); bytes += size;
  }
  await flush();

  // Mark uploaded — unless the record changed again while we were uploading.
  for (const [store, key, mtime] of done) {
    const cur = await db.get(store, key);
    if (cur && cur._mtime === mtime) await db.put(store, { ...cur, _dirty: 0 }, { fromSync: true });
  }
  if (tombs.length) await db.delMany('tombstones', tombs.map((t) => t.id), { fromSync: true });
  return rows.length;
}

let running = null;
/** One full sync. Returns { pulled, pushed }. Concurrent calls share the same run. */
export function syncWith(remote) {
  if (running) return running;
  running = (async () => {
    const user = await remote.user();
    if (!user) throw new Error('Not signed in.');
    const state = await getSyncState();
    if (state.userId && state.userId !== user.id) {
      // Another account on this device: start the pull from scratch.
      state.lastPull = null;
    }
    if (state.seededFor !== user.id) {
      // First sync with this account: everything already on this device gets uploaded once.
      for (const store of SYNCED_STORES) {
        const recs = (await db.all(store)).filter((r) => !r._dirty && isSynced(store, keyOf(store, r)));
        if (recs.length) await db.putMany(store, recs.map((r) => ({ ...r, _dirty: 1, _mtime: r._mtime || Date.now() })), { fromSync: true });
      }
    }
    await setSyncState({ userId: user.id, email: user.email, seededFor: user.id });
    const pulled = await pull(remote, user.id, state);
    const pushed = await push(remote, user.id);
    await setSyncState({ lastSync: Date.now(), lastError: null });
    return { pulled, pushed };
  })().finally(() => { running = null; });
  return running;
}
