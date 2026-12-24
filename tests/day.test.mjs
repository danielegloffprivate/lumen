// The study day ends at 4 in the morning.
import assert from 'node:assert/strict';
import test, { beforeEach, mock } from 'node:test';
import { app, db, emptyDevice } from './app.mjs';

const store = await app('core/store.js');
beforeEach(emptyDevice);
const at = (text) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: new Date(text) }); };

test('03:59 belongs to the day before, 04:00 to the new one', () => {
  assert.equal(store.dayKey(new Date(2027, 4, 12, 3, 59)), '2027-05-11');
  assert.equal(store.dayKey(new Date(2027, 4, 12, 4, 0)), '2027-05-12');
  assert.equal(store.dateKey(new Date(2027, 4, 12, 0, 30)), '2027-05-12');
  assert.equal(store.dayKey(new Date(2027, 0, 1, 1)), '2026-12-31');
});

test('days are counted across months, years and clock changes', () => {
  assert.equal(store.addDays('2027-03-27', 2), '2027-03-29'); // clocks change on the 28th
  assert.equal(store.addDays('2027-01-01', -1), '2026-12-31');
  assert.equal(store.addDays('2028-02-28', 1), '2028-02-29');
});

test('studying past midnight is one day, and the streak goes on', async (t) => {
  t.after(() => mock.timers.reset());
  for (const when of ['2027-05-11T23:50:00', '2027-05-12T00:20:00', '2027-05-12T18:00:00']) {
    at(when);
    await store.logActivity({ type: 'game', ms: 60e3 });
  }
  const log = await store.getActivity();
  assert.deepEqual(log.map((a) => a.day), ['2027-05-11', '2027-05-11', '2027-05-12']);
  const s = (await db.get('kv', 'stats')).value;
  assert.equal(s.streak, 2);
});

test('an unfinished story keeps its finished scenes; the next day it asks for a recall first', async (t) => {
  t.after(() => mock.timers.reset());
  at('2027-05-11T20:00:00');
  await store.updateProgress('b1', (p) => { p.storyStep = 3; p.storyAt = p.lastPlayed = Date.now(); });
  assert.ok(!(await store.getProgress('b1')).recall, 'not on the same day');
  at('2027-05-12T01:00:00');
  assert.ok(!(await store.getProgress('b1')).recall, 'not after midnight');
  at('2027-05-12T17:00:00');
  const p = await store.getProgress('b1');
  assert.equal(p.recall, true);
  assert.equal(p.storyStep, 3);
  await store.updateProgress('b1', (x) => { x.recalledOn = store.dayKey(); });
  assert.ok(!(await store.getProgress('b1')).recall, 'only once a day');
  assert.ok(!('recall' in await db.get('progress', 'b1')), 'worked out, never stored');
});

test('the pass mark is never below 80 %', async () => {
  await db.put('kv', { key: 'settings', value: { passMark: 0.6 } });
  assert.equal((await store.getSettings()).passMark, 0.8);
  await store.setSettings({ passMark: 0.9 });
  assert.equal((await store.getSettings()).passMark, 0.9);
});
