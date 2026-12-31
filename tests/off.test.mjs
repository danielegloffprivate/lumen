// What a learner gets: only lessons from the books. The older ones are off and leave the device.
import assert from 'node:assert/strict';
import test from 'node:test';
import { app, context, db, emptyDevice, packs, readJson } from './app.mjs';

packs.asShipped = true;
const store = await app('core/store.js'), ready = await app('matura/readymade.js');
const { DEFAULT_CONFIG } = await app('data/matura.js');
const index = await readJson('js/data/found-index.json');

test('every lesson that is on names a page of a book in each block', async () => {
  let n = 0;
  for (const [option, list] of Object.entries(index.packs)) {
    for (const lz of Object.keys(list)) {
      const pack = await readJson(`js/data/found/${option}/${lz}.json`);
      for (const b of pack.groups.flatMap((g) => g.blocks)) {
        n++;
        assert.ok(b.sources.some((s) => /^Seite \d/.test(s.location) && pack.topic.sources[s.source - 1]), `${lz}: ${b.title}`);
      }
      assert.ok(!(lz in (index.off[option] || {})), lz);
    }
  }
  assert.ok(n > 500, `only ${n} blocks`);
});

test('an older lesson leaves the device, its progress and your own material stay', async () => {
  await emptyDevice();
  await store.setMatura({ ...structuredClone(DEFAULT_CONFIG), configured: true, dates: { part1: '2027-08-20', part2: '2028-01-20' } });
  const found = { slot: 'chemie', option: 'chemie', lz: 'chemie-01', via: 'bundled', hash: 'x' };
  await db.put('topics', { id: 'rm-chemie-chemie-01', title: 'Old', subjectId: 'chemie', groups: [{ id: 'g', blockIds: ['rm-chemie-chemie-01-1'] }], found });
  await db.put('blocks', { id: 'rm-chemie-chemie-01-1', topicId: 'rm-chemie-chemie-01', title: 'Old', order: 0 });
  await store.saveTopic({ id: 'mine', title: 'Mine', groups: [] }, [{ id: 'mine-1', topicId: 'mine', title: 'Mine', order: 0 }]);
  await store.updateProgress('rm-chemie-chemie-01-1', (p) => { p.storyDone = true; });
  await db.put('kv', { key: 'dayGoal', value: { asked: {} } });
  let told = 0;
  const stop = ready.onReady(() => { told++; });
  const res = await ready.ensureAllReady();
  stop();
  assert.equal(res.failed, 0);
  assert.ok(told, 'the screens hear about it');
  assert.equal(await db.get('kv', 'dayGoal'), undefined, 'the goal of the day is worked out anew');
  assert.deepEqual((await db.all('topics')).map((t) => t.id).sort(), ['mine']);
  assert.deepEqual((await db.all('blocks')).map((b) => b.id), ['mine-1']);
  assert.ok((await store.getProgress('rm-chemie-chemie-01-1')).storyDone);
});

test('the plan works when a subject has lessons for some or none of its Lernziele', async () => {
  const { subjects } = await context();
  for (const s of subjects) await store.setAiMaster(s.slot, true);
  await ready.ensureAllReady();
  const { plan } = await context();
  assert.ok(plan.ready && plan.today.target > 0 && plan.today.target <= 300);
  const topics = await db.all('topics');
  assert.ok(topics.some((t) => t.found?.option === 'geographie'));
  assert.ok(!topics.some((t) => t.found?.option === 'physik'));
});
