// A small IndexedDB in memory, with what js/core/db.js uses. It behaves like the real one where it matters: a transaction
// ends by itself once nothing is asked of it any more, writing transactions wait for each other, and an abort takes
// everything back. Not here: cursors, compound keys, version conflicts between tabs.
const clone = (v) => (v === undefined ? undefined : structuredClone(v));
const later = (fn) => setImmediate(fn); // after all promise callbacks, like a browser task

class Range {
  constructor(lower, upper, lowerOpen = false, upperOpen = false) { Object.assign(this, { lower, upper, lowerOpen, upperOpen }); }
  static bound(a, b, ao, bo) { return new Range(a, b, ao, bo); }
  static only(a) { return new Range(a, a); }
  static lowerBound(a, open) { return new Range(a, undefined, open); }
  static upperBound(b, open) { return new Range(undefined, b, false, open); }
  includes(k) {
    return (this.lower === undefined || (this.lowerOpen ? k > this.lower : k >= this.lower))
      && (this.upper === undefined || (this.upperOpen ? k < this.upper : k <= this.upper));
  }
}
const matcher = (q) => (q === undefined || q === null ? () => true : q instanceof Range ? (k) => q.includes(k) : (k) => k === q);
const nameList = (names) => Object.assign([...names], { contains: (n) => names.includes(n) });
const fail = (name, message) => new DOMException(message, name);

class Transaction {
  constructor(db, names, mode) {
    this.db = db; this.mode = mode; this.names = names; this.queue = []; this.active = true; this.error = null;
    db.line.push(this);
  }
  objectStore(name) {
    if (!this.db.data.has(name)) throw fail('NotFoundError', `No store ${name}`);
    return new Store(this, name);
  }
  ask(work) {
    if (!this.active) throw fail('TransactionInactiveError', 'The transaction has finished.');
    const r = { result: undefined, error: null, onsuccess: null, onerror: null };
    this.queue.push({ r, work });
    return r;
  }
  start() { this.before = this.mode === 'readonly' ? null : new Map([...this.db.data].map(([k, s]) => [k, new Map(s.rows)])); later(() => this.step()); }
  step() {
    if (!this.active) return;
    const job = this.queue.shift();
    if (!job) { this.active = false; this.done(); this.oncomplete?.({ target: this }); return; }
    try {
      job.r.result = job.work();
      job.r.onsuccess?.({ target: job.r });
    } catch (e) {
      job.r.error = e;
      job.r.onerror?.({ target: job.r, preventDefault() {}, stopPropagation() {} });
      this.error = e;
      this.abort();
      return;
    }
    later(() => this.step());
  }
  abort() {
    if (!this.active) throw fail('InvalidStateError', 'The transaction has finished.');
    this.active = false;
    if (this.before) for (const [k, rows] of this.before) if (this.db.data.has(k)) this.db.data.get(k).rows = rows;
    this.done();
    later(() => this.onabort?.({ target: this }));
  }
  done() { this.db.line.shift(); this.db.line[0]?.start(); }
}

class Store {
  constructor(tx, name) { this.tx = tx; this.name = name; this.store = tx.db.data.get(name); this.keyPath = this.store.keyPath; }
  get indexNames() { return nameList([...this.store.indexes.keys()]); }
  createIndex(name, path) { this.store.indexes.set(name, path); }
  write(work) {
    if (this.tx.mode === 'readonly') throw fail('ReadOnlyError', 'The transaction is read-only.');
    return this.tx.ask(work);
  }
  rows(q, value = (v, k) => k) {
    const ok = matcher(q);
    return [...this.store.rows].filter(([k, v]) => { const x = value(v, k); return x !== undefined && ok(x); }).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([, v]) => clone(v));
  }
  get(key) { return this.tx.ask(() => clone(this.store.rows.get(key))); }
  getAll(q) { return this.tx.ask(() => this.rows(q)); }
  getAllKeys(q) { return this.tx.ask(() => this.rows(q).map((v) => v[this.keyPath])); }
  count(q) { return this.tx.ask(() => this.rows(q).length); }
  put(value) {
    const v = clone(value), key = v?.[this.keyPath];
    if (typeof key !== 'string' && typeof key !== 'number') throw fail('DataError', `No valid key in ${this.name}`);
    return this.write(() => { this.store.rows.set(key, v); return key; });
  }
  delete(q) { return this.write(() => { const ok = matcher(q); for (const k of [...this.store.rows.keys()]) if (ok(k)) this.store.rows.delete(k); }); }
  clear() { return this.write(() => { this.store.rows.clear(); }); }
  index(name) {
    const path = this.store.indexes.get(name);
    if (!path) throw fail('NotFoundError', `No index ${name}`);
    const value = (v) => v[path];
    return {
      get: (q) => this.tx.ask(() => this.rows(q, value)[0]),
      getAll: (q) => this.tx.ask(() => this.rows(q, value)),
      count: (q) => this.tx.ask(() => this.rows(q, value).length),
    };
  }
}

class Connection {
  constructor(db) { this.db = db; this.closed = false; }
  get objectStoreNames() { return nameList([...this.db.data.keys()]); }
  createObjectStore(name, { keyPath } = {}) { this.db.data.set(name, { rows: new Map(), indexes: new Map(), keyPath }); return new Store(this.upgrade, name); }
  transaction(names, mode = 'readonly') {
    if (this.closed) throw fail('InvalidStateError', 'The database connection is closing.');
    const t = new Transaction(this.db, [].concat(names), mode);
    if (this.db.line.length === 1) t.start();
    return t;
  }
  close() { this.closed = true; }
}

export function installIndexedDB(target = globalThis) {
  const all = new Map(); // name → { version, data, line }
  target.IDBKeyRange = Range;
  target.indexedDB = {
    open(name, version = 1) {
      const r = { onsuccess: null, onupgradeneeded: null, onerror: null, onblocked: null };
      later(() => {
        if (!all.has(name)) all.set(name, { version: 0, data: new Map(), line: [] });
        const db = all.get(name);
        const conn = r.result = new Connection(db);
        const ready = () => { r.transaction = null; r.onsuccess?.({ target: r }); };
        if (version <= db.version) return ready();
        db.version = version;
        const t = conn.upgrade = r.transaction = new Transaction(db, [], 'versionchange');
        t.oncomplete = ready;
        r.onupgradeneeded?.({ target: r });
        t.start();
      });
      return r;
    },
  };
}
