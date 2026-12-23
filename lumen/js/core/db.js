// Tiny promise wrapper around IndexedDB. Everything the app knows lives here,
// so it all works offline once a topic has been generated or imported.
//
// Sync support: every local write to a synced record stamps it with _mtime (when it changed)
// and _dirty (not yet uploaded). Deleting a synced record leaves a tombstone, so the deletion
// reaches the other devices too. Writes made BY the sync engine pass { fromSync: true }.

const DB_NAME = 'lumen';
const VERSION = 5; // v2: + activity, trials · v3: + tombstones (sync) · v4: + media (figures from your material) · v5: + 'dirty' index (sync reads only unsent records)
export const STORES = ['topics', 'blocks', 'progress', 'sources', 'kv', 'activity', 'trials', 'tombstones', 'media'];

// What travels between devices. Settings (incl. the API key) and sync state never leave the device.
export const SYNCED_STORES = ['topics', 'blocks', 'progress', 'sources', 'kv', 'activity', 'trials', 'media'];
// Stores whose records carry a file (blob): synced through file storage, not the table.
export const BLOB_STORES = ['sources', 'media'];
const kvSynced = (key) => ['matura', 'stats', 'plan', 'mega', 'aiSources', 'journey'].includes(key) || /^(coverage|lzEstimates|mem|course|save):/.test(String(key));
// Ready-made packs (ids 'rm-…') are rebuilt on each device from the app's own files: only your progress on them syncs.
export const isReadyMade = (key) => String(key).startsWith('rm-');
export const isSynced = (store, key) => SYNCED_STORES.includes(store) && (store !== 'kv' || kvSynced(key)) && !((store === 'topics' || store === 'blocks') && isReadyMade(key));
export const keyOf = (store, rec) => (store === 'kv' ? rec.key : rec.id);

const listeners = new Set();
/** Called (debounced by the caller) after local changes to synced data. */
export const onLocalChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const notify = () => listeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });
// Called after EVERY write (local or from sync) — for caches of database contents.
const anyListeners = new Set();
export const onAnyChange = (fn) => { anyListeners.add(fn); return () => anyListeners.delete(fn); };
const changed = () => anyListeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });

let dbPromise;
function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      const d = req.result;
      for (const name of STORES) {
        const store = d.objectStoreNames.contains(name) ? req.transaction.objectStore(name) : d.createObjectStore(name, { keyPath: name === 'kv' ? 'key' : 'id' });
        if (name === 'blocks' && !store.indexNames.contains('topicId')) store.createIndex('topicId', 'topicId');
        if (SYNCED_STORES.includes(name) && !store.indexNames.contains('dirty')) store.createIndex('dirty', '_dirty');
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function run(storeNames, mode, fn) {
  const d = await open();
  return new Promise((resolve, reject) => {
    const t = d.transaction(storeNames, mode);
    fn(t); // must queue its requests synchronously
    t.oncomplete = () => resolve();
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tombId = (store, key) => `${store}|${key}`;

function stamp(store, value, opts) {
  if (opts?.fromSync || !isSynced(store, keyOf(store, value))) return value;
  return { ...value, _mtime: Date.now(), _dirty: 1 };
}

export const db = {
  async get(store, key) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).get(key));
  },
  async all(store) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).getAll());
  },
  /** Records not yet uploaded (via the 'dirty' index). */
  async dirty(store) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).index('dirty').getAll(1));
  },
  async byIndex(store, index, value) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).index(index).getAll(value));
  },
  put(store, value, opts) {
    return this.putMany(store, [value], opts);
  },
  async putMany(store, values, opts) {
    const stamped = values.map((v) => stamp(store, v, opts));
    const synced = !opts?.fromSync && stamped.some((v) => v._dirty);
    await run(synced ? [store, 'tombstones'] : [store], 'readwrite', (t) => {
      const s = t.objectStore(store);
      stamped.forEach((v) => {
        s.put(v);
        if (synced && v._dirty) t.objectStore('tombstones').delete(tombId(store, keyOf(store, v)));
      });
    });
    changed();
    if (synced) notify();
  },
  del(store, key, opts) {
    return this.delMany(store, [key], opts);
  },
  async delMany(store, keys, opts) {
    const synced = !opts?.fromSync && keys.some((k) => isSynced(store, k));
    await run(synced ? [store, 'tombstones'] : [store], 'readwrite', (t) => {
      const s = t.objectStore(store);
      keys.forEach((k) => {
        s.delete(k);
        if (synced && isSynced(store, k)) t.objectStore('tombstones').put({ id: tombId(store, k), store, key: k, _mtime: Date.now() });
      });
    });
    changed();
    if (synced) notify();
  },
  /** Local-only wipe (no tombstones): used by "Erase data on this device". */
  async clear(store) {
    await run([store], 'readwrite', (t) => { t.objectStore(store).clear(); });
    changed();
  },
};
