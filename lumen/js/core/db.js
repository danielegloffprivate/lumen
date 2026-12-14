// Tiny promise wrapper around IndexedDB. Everything the app knows lives here,
// so it all works offline once a topic has been generated or imported.

const DB_NAME = 'lumen';
const VERSION = 2; // v2: + activity (study log), trials (Matura trial exams)
export const STORES = ['topics', 'blocks', 'progress', 'sources', 'kv', 'activity', 'trials'];

let dbPromise;
function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION);
    req.onupgradeneeded = () => {
      const d = req.result;
      for (const name of STORES) {
        if (!d.objectStoreNames.contains(name)) {
          const store = d.createObjectStore(name, { keyPath: name === 'kv' ? 'key' : 'id' });
          if (name === 'blocks') store.createIndex('topicId', 'topicId');
        }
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

export const db = {
  async get(store, key) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).get(key));
  },
  async all(store) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).getAll());
  },
  async byIndex(store, index, value) {
    const d = await open();
    return req(d.transaction(store).objectStore(store).index(index).getAll(value));
  },
  put(store, value) {
    return run([store], 'readwrite', (t) => { t.objectStore(store).put(value); });
  },
  putMany(store, values) {
    return run([store], 'readwrite', (t) => { const s = t.objectStore(store); values.forEach((v) => s.put(v)); });
  },
  del(store, key) {
    return run([store], 'readwrite', (t) => { t.objectStore(store).delete(key); });
  },
  delMany(store, keys) {
    return run([store], 'readwrite', (t) => { const s = t.objectStore(store); keys.forEach((k) => s.delete(k)); });
  },
  clear(store) {
    return run([store], 'readwrite', (t) => { t.objectStore(store).clear(); });
  },
};
