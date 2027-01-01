// Tiny promise wrapper around IndexedDB. Everything the app knows lives here,
// so it all works offline once a topic has been generated or imported.
//
// Sync support: every local write to a synced record stamps it with _mtime (when it changed)
// and _dirty (not yet uploaded). _base is the _mtime of the last version the server has seen. Deleting a synced record leaves a tombstone, so the deletion
// reaches the other devices too. Writes made BY the sync engine pass { fromSync: true }.
//
// Read, change and write again? Use db.update() (one record) or db.atomic() (several): both happen in ONE
// transaction, so two answers at the same moment can't overwrite each other and a closed app leaves nothing half done.

const DB_NAME = 'lumen';
const VERSION = 5; // v2: + activity, trials · v3: + tombstones (sync) · v4: + media (figures from your material) · v5: + 'dirty' index (sync reads only unsent records)
export const STORES = ['topics', 'blocks', 'progress', 'sources', 'kv', 'activity', 'trials', 'tombstones', 'media'];

// What travels between devices. Settings (incl. the API key) and sync state never leave the device.
export const SYNCED_STORES = ['topics', 'blocks', 'progress', 'sources', 'kv', 'activity', 'trials', 'media'];
// Stores whose records carry a file (blob): synced through file storage, not the table.
export const BLOB_STORES = ['sources', 'media'];

/* Every kind of record in `kv`, in one place. A name ending in ':' stands for all keys that start with it.
     sync    → travels to your other devices
     backup  → is part of a backup file
     move    → is in a backup file too, but only a new device takes it from there: an old file must not bring back finished work
     journey → belongs to one journey: saved, cleared and loaded with it (matura/journeys.js)
     park    → stays on this device, but is put aside and brought back with its journey
     reset   → only cleared with it */
export const KV_KINDS = {
  matura: { sync: true, backup: true },         // subjects, levels, exam dates (core/store.js)
  aiSources: { sync: true, backup: true },      // which Lernziele use ready-made / found blocks (core/store.js)
  plan: { sync: true, backup: true },           // study days, buffer (matura/plan.js)
  megaPlan: { sync: true, backup: true },       // "Edit Mega Story" (matura/rhythm.js)
  'coverage:': { sync: true, backup: true },    // which Lernziele your material covers
  'lzEstimates:': { sync: true, backup: true },
  'course:': { sync: true, backup: true },      // learning order (matura/course.js)
  journey: { sync: true, backup: true },        // the journey you are playing
  'save:': { sync: true, backup: true },        // the other journeys
  mega: { sync: true, backup: true, journey: true },   // the state of the Mega Story (matura/mega.js)
  stats: { sync: true, backup: true, journey: true },
  'mem:': { sync: true, backup: true, journey: true }, // questions that come back (core/memory.js)
  'result:': { sync: true, backup: true, journey: true }, // the last exam results with their mistakes (core/results.js)
  'flag:': { sync: true, backup: true },        // "Something is wrong here" (core/flags.js)
  'draft:': { park: true, move: true },         // half-finished exams, stories and rounds (core/drafts.js)
  'parked:': { move: true },                    // those of a saved journey, until it is loaded again
  'draft:add': {}, 'draft:add:': {}, 'draft:add-files:': {}, 'draft:chat:': {}, 'draft:matura-setup': {}, 'draft:book:': {}, // half-filled forms
  speed: { reset: true, move: true }, dayGoal: { reset: true, move: true }, // worked out again from the progress; gone when that is cleared
  settings: {}, syncConfig: {}, syncState: {}, usage: {}, backupState: {}, // this device only
};
const KV_PREFIXES = Object.keys(KV_KINDS).filter((k) => k.endsWith(':')).sort((a, b) => b.length - a.length); // the longest name wins
/** What a kv key is: { sync, backup, journey }. Unknown keys stay on the device, but are kept in backups. */
export function kvKind(key) {
  const k = String(key);
  if (Object.hasOwn(KV_KINDS, k)) return KV_KINDS[k];
  const prefix = KV_PREFIXES.find((p) => k.startsWith(p));
  return prefix ? KV_KINDS[prefix] : { backup: true };
}

// Ready-made packs (ids 'rm-…') are rebuilt on each device from the app's own files: only your progress on them syncs.
export const isReadyMade = (key) => String(key).startsWith('rm-');
export const isSynced = (store, key) => SYNCED_STORES.includes(store) && (store !== 'kv' || !!kvKind(key).sync)
  && !((store === 'topics' || store === 'blocks') && isReadyMade(key));
export const keyOf = (store, rec) => (store === 'kv' ? rec.key : rec.id);

/* ---------- who wants to know ---------- */
const listeners = new Set();
/** Called (debounced by the caller) after local changes to synced data. */
export const onLocalChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const notify = () => listeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });
// Called after EVERY write (local or from sync), for caches of database contents. fn(changes): changes = [{ store, key }],
// key null = the whole store. So a cache of blocks can ignore a saved answer.
const anyListeners = new Set();
export const onAnyChange = (fn) => { anyListeners.add(fn); return () => anyListeners.delete(fn); };
const changed = (changes) => anyListeners.forEach((fn) => { try { fn(changes); } catch { /* ignore */ } });

/* Trouble with the storage itself. kind:
     'lost'     the browser dropped the connection and opening it again didn't help: only a restart does
     'full'     no space left on the device
     'blocked'  another tab with an older version keeps the database from opening
     'outdated' another tab has already brought in a newer version
     null       it works again
   core/storage-alert.js shows it. */
const troubleListeners = new Set();
let trouble = null;
export const onStorageTrouble = (fn) => { troubleListeners.add(fn); if (trouble) fn(trouble); return () => troubleListeners.delete(fn); };
const setTrouble = (kind, writing = false) => {
  if (!kind && !trouble) return;
  trouble = kind ? { kind, writing } : null;
  troubleListeners.forEach((fn) => { try { fn(trouble); } catch { /* ignore */ } });
};

/* ---------- connection ---------- */
let dbPromise = null;
function open() {
  if (dbPromise) return dbPromise;
  const mine = new Promise((resolve, reject) => {
    const r = indexedDB.open(DB_NAME, VERSION);
    r.onupgradeneeded = () => {
      const d = r.result;
      for (const name of STORES) {
        const store = d.objectStoreNames.contains(name) ? r.transaction.objectStore(name) : d.createObjectStore(name, { keyPath: name === 'kv' ? 'key' : 'id' });
        if (name === 'blocks' && !store.indexNames.contains('topicId')) store.createIndex('topicId', 'topicId');
        if (SYNCED_STORES.includes(name) && !store.indexNames.contains('dirty')) store.createIndex('dirty', '_dirty');
      }
    };
    r.onblocked = () => setTrouble('blocked');
    r.onsuccess = () => {
      const d = r.result;
      const forget = () => { if (dbPromise === mine) dbPromise = null; };
      d.onclose = forget; // iPhones drop the connection of an app in the background: the next call opens a new one
      d.onversionchange = () => { d.close(); forget(); }; // never keep a newer version in another tab waiting
      if (trouble?.kind === 'blocked') setTrouble(null);
      resolve(d);
    };
    r.onerror = () => reject(r.error);
  });
  dbPromise = mine;
  mine.catch(() => { if (dbPromise === mine) dbPromise = null; }); // a failed start is not remembered
  return mine;
}

const isLost = (e) => ['InvalidStateError', 'UnknownError', 'AbortError'].includes(e?.name)
  || /connection.*(lost|clos)|(lost|clos).*connection/i.test(e?.message || '');

function once(d, stores, mode, work) {
  return new Promise((resolve, reject) => {
    const t = d.transaction(stores, mode); // throws when the connection is gone
    let own = null; // an error of `work` itself
    const result = new Promise((res) => { res(work(t)); });
    result.catch((e) => { own = e; try { t.abort(); } catch { /* already over */ } });
    t.oncomplete = () => result.then(resolve, reject);
    t.onabort = () => reject(own || t.error || new DOMException('The storage stopped in the middle.', 'AbortError'));
  });
}

/** One transaction. If the connection turns out to be dead, it is opened again and everything runs once more. */
async function transact(stores, mode, work) {
  for (let again = false; ; again = true) {
    let d = null;
    try {
      d = await open();
      const out = await once(d, stores, mode, work);
      if (trouble && (trouble.kind !== 'full' || mode === 'readwrite')) setTrouble(null);
      return out;
    } catch (e) {
      if (isLost(e) && !again) {
        dbPromise = null;
        try { d?.close(); } catch { /* already closed */ }
        continue;
      }
      if (e?.name === 'QuotaExceededError') setTrouble('full', true);
      else if (e?.name === 'VersionError') setTrouble('outdated');
      else if (isLost(e)) setTrouble('lost', mode === 'readwrite');
      throw e;
    }
  }
}

const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const read = (store, fn) => transact([store], 'readonly', (t) => req(fn(t.objectStore(store))));
const tombId = (store, key) => `${store}|${key}`;

/** The record as it is stored after a change on this device (prev = what was there before). */
function stamp(prev, value) {
  const next = { ...value, _dirty: 1 };
  // Always later than the version before, also when another device's clock runs ahead: otherwise the server would ignore it.
  next._mtime = Math.max(Date.now(), (prev?._mtime || 0) + 1);
  // The server's copy this change is based on: the sync must not combine the change with its own old version again.
  next._base = (prev?._dirty ? prev._base : prev?._mtime) || 0;
  if (prev?.epoch && next.epoch == null) next.epoch = prev.epoch; // which journey it belongs to (sync/merge.js)
  return next;
}

export const db = {
  get: (store, key) => read(store, (s) => s.get(key)),
  all: (store) => read(store, (s) => s.getAll()),
  /** Records whose key starts with `prefix` (db.prefix('kv', 'mem:')), without reading the rest of the store. */
  prefix: (store, prefix) => read(store, (s) => s.getAll(IDBKeyRange.bound(prefix, `${prefix}\uffff`))),
  /** Records not yet uploaded (via the 'dirty' index). */
  dirty: (store) => read(store, (s) => s.index('dirty').getAll(1)),
  byIndex: (store, index, value) => read(store, (s) => s.index(index).getAll(value)),

  put(store, value, opts) { return this.putMany(store, [value], opts); },
  putMany(store, values, opts) {
    return this.atomic([store], (t) => { values.forEach((v) => t.put(store, v)); }, opts);
  },
  del(store, key, opts) { return this.delMany(store, [key], opts); },
  delMany(store, keys, opts) {
    return this.atomic([store], (t) => { keys.forEach((k) => t.del(store, k)); }, opts);
  },

  /**
   * Read, change and write one record in a single step. fn(record or undefined) returns the new record,
   * or undefined to leave it as it is. fn must not be async (it may run twice after a lost connection).
   * Resolves with the record as it is now. Example: db.update('kv', 'plan', (r) => ({ key: 'plan', value: { ...r?.value, days: 5 } }))
   */
  update(store, key, fn, opts) {
    return this.atomic([store], async (t) => {
      const cur = await t.get(store, key);
      const next = fn(cur);
      if (next === undefined) return cur;
      await t.put(store, next);
      return next;
    }, opts);
  },

  /**
   * Several steps that happen completely or not at all, over one or more stores.
   *   db.atomic(['progress', 'kv'], async (t) => { const p = await t.get('progress', id); t.put('kv', …); })
   * t: get, all, prefix (promises) · put, del, clear. Inside, wait ONLY for t's own promises: waiting for anything
   * else (fetch, a timer, another db call) ends the transaction.
   * To read what you have just written, wait for the put first.
   */
  async atomic(stores, work, opts) {
    const fromSync = !!opts?.fromSync;
    const names = [...new Set(fromSync ? stores : [...stores, 'tombstones'])];
    let changes, local;
    const out = await transact(names, 'readwrite', async (tx) => {
      changes = []; local = false; // (a second try starts from nothing)
      const writes = [];
      const s = (name) => tx.objectStore(name);
      // A write that fails takes the whole transaction back, also when the caller doesn't wait for it.
      const write = (store, key, fn) => {
        changes.push({ store, key });
        const p = fn();
        p.catch(() => {});
        writes.push(p);
        return p;
      };
      const track = (store, key) => {
        const on = !fromSync && isSynced(store, key);
        if (on) local = true;
        return on;
      };
      const result = await work({
        get: (store, key) => req(s(store).get(key)),
        all: (store) => req(s(store).getAll()),
        prefix: (store, prefix) => req(s(store).getAll(IDBKeyRange.bound(prefix, `${prefix}\uffff`))),
        put: (store, value) => write(store, keyOf(store, value), async () => {
          const key = keyOf(store, value);
          if (!track(store, key)) return req(s(store).put(value));
          const prev = await req(s(store).get(key));
          s('tombstones').delete(tombId(store, key));
          return req(s(store).put(stamp(prev, value)));
        }),
        del: (store, key) => write(store, key, async () => {
          if (!track(store, key)) return req(s(store).delete(key));
          const prev = await req(s(store).get(key));
          s('tombstones').put({ id: tombId(store, key), store, key, _mtime: Math.max(Date.now(), (prev?._mtime || 0) + 1) });
          return req(s(store).delete(key));
        }),
        /** Empties a store on this device only (no tombstones). */
        clear: (store) => write(store, null, () => req(s(store).clear())),
      });
      await Promise.all(writes);
      return result;
    });
    if (changes.length) changed(changes);
    if (local) notify();
    return out;
  },

  /** Local-only wipe (no tombstones): used by "Erase data on this device". */
  clear(store) { return this.atomic([store], (t) => { t.clear(store); }, { fromSync: true }); },
};
