// Two devices and the server between them. The server is a small stand-in that keeps the newer version, like supabase/schema.sql.
import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import { app, db, emptyDevice } from './app.mjs';

const { syncWith } = await app('sync/engine.js'), { mergeRecord } = await app('sync/merge.js');
const store = await app('core/store.js'), memory = await app('core/memory.js'), mega = await app('matura/mega.js'), journeys = await app('matura/journeys.js');
beforeEach(emptyDevice);

function server() {
  const rows = new Map(), removed = [];
  let clock = Date.now();
  return {
    rows, removed, user: async () => ({ id: 'me', email: '' }), upload: async () => {}, download: async () => new Blob(['x']), remove: async (path) => { removed.push(path); },
    pull: async (since) => structuredClone([...rows.values()].filter((r) => !since || r.updated_at > since)),
    push: async (list) => {
      const updated_at = new Date(clock += 1000).toISOString();
      for (const r of list) if (!(rows.get(`${r.store}|${r.id}`)?.client_updated > r.client_updated)) rows.set(`${r.store}|${r.id}`, { ...structuredClone(r), updated_at });
    },
  };
}
const setDates = (part1, part2) => store.setMatura({ configured: true, dates: { part1, part2 } });
const part2 = async () => (await store.getMatura()).dates.part2;

test('a date you clear stays cleared: the sync does not bring back what this device uploaded itself', async () => {
  const s = server();
  await setDates('2027-08-20', '2028-01-20');
  await syncWith(s);
  await setDates('2027-08-20', '');
  assert.equal((await syncWith(s)).pulled, 0, 'nothing new from another device');
  assert.equal(await part2(), '');
  assert.equal(s.rows.get('kv|matura').data.value.dates.part2, '');
});

test('the same when it was changed again during the upload', async () => {
  const s = server(), { push } = s;
  await syncWith(s);
  await setDates('2027-08-20', '2028-01-20');
  s.push = async (list) => { await push(list); s.push = push; await setDates('2027-08-20', ''); };
  await syncWith(s);
  await syncWith(s);
  assert.equal(await part2(), '');
});

test('a change from another device is still combined with yours', async () => {
  const s = server();
  await setDates('2027-08-20', '');
  await syncWith(s);
  const row = s.rows.get('kv|matura');
  await s.push([{ ...row, client_updated: row.client_updated + 1, data: { key: 'matura', value: { configured: true, dates: { part1: '2027-08-20', part2: '2028-01-20' } } } }]);
  await setDates('2027-08-21', '');
  await syncWith(s);
  assert.deepEqual((await store.getMatura()).dates, { part1: '2027-08-21', part2: '2028-01-20' });
});

test('a file deleted here but changed later on another device keeps its file', async () => {
  const s = server();
  await db.put('sources', { id: 'f', name: 'old', blob: new Blob(['x']) });
  await syncWith(s);
  await db.del('sources', 'f');
  const row = s.rows.get('sources|f');
  await s.push([{ ...row, client_updated: Date.now() + 5000, data: { ...row.data, name: 'new' } }]);
  await syncWith(s);
  assert.equal((await db.get('sources', 'f')).name, 'new');
  assert.deepEqual(s.removed, []);
});

test('answers and Mega Story changes survive a write from another tab at the same moment', async () => {
  const tab = (key, change) => db.update('kv', key, (r) => ({ key, value: change(r?.value) }));
  for (let i = 0; i < 6; i++) {
    await emptyDevice();
    const mine = [memory.recordAnswer({ blockId: 'b', key: 'q:mine', ok: true }), mega.setReplay('b', 1)];
    for (let k = 0; k < i; k++) await new Promise((r) => { setImmediate(r); });
    await Promise.all([...mine, tab('mem:b', (v) => ({ items: { ...v?.items, 'q:tab': { box: 0 } } })), tab('mega', (v) => ({ ...v, told: ['x'] }))]);
    assert.deepEqual(Object.keys((await memory.getMem('b')).items).sort(), ['q:mine', 'q:tab']);
    const m = await mega.getMega();
    assert.deepEqual([m.replay, m.told], [{ b: 1 }, ['x']]);
  }
});

test('answers of a new journey win over those of an earlier one', async () => {
  await db.put('activity', { id: 'a', at: 1, ms: 1 });
  await journeys.startJourney();
  await memory.recordAnswer({ blockId: 'b', key: 'q:new', ok: true });
  const earlier = { key: 'mem:b', epoch: 5, _mtime: 5, value: { items: { 'q:old': { box: 3, last: 5 } } } };
  assert.deepEqual(Object.keys(mergeRecord('kv', await db.get('kv', 'mem:b'), earlier).value.items), ['q:new']);
});
