// The learner's data: what is imported, merged, saved, backed up. Helpers: app.mjs.
import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import { app, db, emptyDevice } from './app.mjs';

const { normalizeBlock, packToTopic } = await app('core/schema.js');
const { mergeRecord, mergeFirst } = await app('sync/merge.js');
const { assertPublicKey } = await app('sync/supabase.js');
const store = await app('core/store.js'), journeys = await app('matura/journeys.js');
beforeEach(emptyDevice);

test('"Guess first" of a scene survives the import, for choices and typed answers', () => {
  const scene = (challenge) => ({ heading: 'A', narration: ['Text'], challenge });
  const choice = { prompt: 'Q?', options: ['a', 'b'], answer: 0, explain: '' };
  const typed = { prompt: 'Q?', exercise: { kind: 'number', exprs: ['3'], vars: [] } };
  const lb = normalizeBlock({ title: 'B', story: { scenes: [{ ...choice, guess: true }, { ...typed, guess: true }, choice, { ...choice, guess: 'yes' }].map(scene) } });
  assert.deepEqual(lb.story.scenes.map((s) => s.challenge.guess), [true, true, undefined, undefined]);
  assert.ok(lb.story.scenes[1].challenge.exercise);
  assert.ok(!('guess' in lb.story.scenes[2].challenge));
});

test('a block with nothing to learn is left out of a pack', () => {
  const block = (title, more) => ({ title, ...more });
  const quiz = [{ question: 'Q', options: ['a', 'b'], answer: 1 }];
  const { blocks, skipped } = packToTopic({ topic: { title: 'T' }, groups: [{ title: 'G', blocks: [block('Full', { quiz }), block('Empty')] }] });
  assert.deepEqual([blocks.map((b) => b.title), skipped], [['Full'], ['Empty']]);
});

test('a new device never takes the Mega Story or the exam dates back', () => {
  const cloud = { key: 'mega', value: { episode: 42, legs: 200, told: ['a'] }, _mtime: 10 };
  const phone = { key: 'mega', value: { episode: 1, legs: 1, told: ['b'] }, _mtime: 99 };
  for (const m of [mergeRecord('kv', cloud, phone), mergeRecord('kv', phone, cloud), mergeFirst('kv', phone, cloud)]) {
    assert.equal(m.value.episode, 42);
    assert.deepEqual([...m.value.told].sort(), ['a', 'b']);
  }
  const setup = (dates, choices, _mtime) => ({ key: 'matura', value: { configured: true, dates, choices }, _mtime });
  const old = setup({ part1: '2027-08-20', part2: '' }, { sprache3: 'italienisch' }, 10), fresh = setup({ part1: '', part2: '2028-01-20' }, { sprache3: 'englisch' }, 99);
  assert.deepEqual(mergeRecord('kv', fresh, old).value, { configured: true, dates: { part1: '2027-08-20', part2: '2028-01-20' }, choices: { sprache3: 'englisch' } });
  assert.equal(mergeFirst('kv', fresh, old).value.choices.sprache3, 'italienisch');
});

test('streaks of two devices are put together when they touch', () => {
  const s = (lastDay, streak, _mtime) => ({ key: 'stats', value: { lastDay, streak }, _mtime });
  assert.equal(mergeRecord('kv', s('2027-03-29', 1, 9), s('2027-03-28', 20, 1)).value.streak, 21);
  assert.equal(mergeRecord('kv', s('2027-03-29', 1, 9), s('2027-03-20', 20, 1)).value.streak, 1);
});

test('only the two public kinds of Supabase keys are accepted', () => {
  const jwt = (role) => ['{"alg":"HS256"}', JSON.stringify({ role }), 'x'].map((x) => btoa(x).replace(/=/g, '')).join('.');
  assert.equal(assertPublicKey(` ${jwt('anon')}\n`), jwt('anon'));
  assert.equal(assertPublicKey('sb_publishable_abcdefghij'), 'sb_publishable_abcdefghij');
  for (const bad of [jwt('service_role'), `Bearer ${jwt('service_role')}`, jwt('postgres'), 'sb_secret_abcdefghijklmnop', '"sb_secret_abc"', 'something else', '']) assert.throws(() => assertPublicKey(bad));
});

test('a save is never replaced by one with less in it', async () => {
  await store.updateProgress('b1', (p) => { p.storyDone = true; });
  await journeys.startJourney('Long');
  const [long] = await journeys.listSaves();
  await journeys.loadJourney(long.id);
  await journeys.clearProgress();
  assert.ok((await journeys.listSaves())[0].own); // the safety copy shows up again
  await store.updateProgress('b2', (p) => { p.storyDone = true; });
  await journeys.startJourney();
  assert.deepEqual((await journeys.listSaves()).map((s) => s.data.progress.map((p) => p.id).join()).sort(), ['b1', 'b2']);
});

test('a half-finished exam waits until its journey is loaded again', async () => {
  const drafts = await app('core/drafts.js');
  await store.updateProgress('b1', (p) => { p.storyDone = true; });
  await drafts.saveDraft('exam:lb:b1', { i: 3 });
  await drafts.saveDraft('add:topic', 'my text');
  await journeys.startJourney('One');
  assert.equal(await drafts.loadDraft('exam:lb:b1'), null);
  assert.equal(await drafts.loadDraft('add:topic'), 'my text');
  const [save] = await journeys.listSaves();
  assert.ok(!JSON.stringify(save).includes('draft:')); // never leaves the device
  await journeys.loadJourney(save.id);
  assert.deepEqual(await drafts.loadDraft('exam:lb:b1'), { i: 3 });
});

test('savings at the same moment all count', async () => {
  await Promise.all([1, 2, 3].map(() => store.updateProgress('b1', (p) => { p.examAttempts++; })));
  assert.equal((await store.getProgress('b1')).examAttempts, 3);
  await assert.rejects(db.atomic(['kv'], (t) => { t.put('kv', { key: 'x' }); throw new Error('stop'); }), /stop/);
});

test('a backup brings everything back to an emptied device, and nothing is wound back by restoring it again', async () => {
  const backup = await app('core/backup.js'), memory = await app('core/memory.js');
  await store.setMatura({ configured: true, dates: { part1: '2027-08-20', part2: '2028-01-20' }, choices: { sprache3: 'englisch' } });
  await store.updateProgress('b1', (p) => { p.storyDone = true; p.examPassed = true; });
  await store.logActivity({ type: 'story', ms: 60000, blockId: 'b1', topicId: 't1' });
  await memory.recordAnswer({ blockId: 'b1', key: 'q:1', ok: false, sure: true });
  await store.saveTopic({ id: 't1', title: 'Own topic' }, [{ id: 'b1', topicId: 't1', title: 'Own block', order: 0 }]);
  const seen = async () => {
    const plain = ({ _dirty, _mtime, _base, epoch, ...r }) => r;
    const kv = (await db.all('kv')).filter((r) => ['matura', 'mem:b1'].includes(r.key));
    return JSON.stringify([await db.all('topics'), await db.all('blocks'), await db.all('progress'), await db.all('activity'), kv].map((l) => l.map(plain)), (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
  };
  const before = await seen();
  const { blob } = await backup.makeBackup();
  await emptyDevice();
  const data = await backup.readBackup(await blob.text());
  assert.equal((await backup.restore(data)).broken, 0);
  assert.equal(await seen(), before);
  await store.updateProgress('b2', (p) => { p.storyDone = true; });
  await backup.restore(data);
  assert.ok((await store.getProgress('b1')).examPassed && (await store.getProgress('b2')).storyDone);
  await assert.rejects(backup.readBackup('{"something":1}'), /not a Lumen backup/);
});

test('a half-finished exam moves to a new device, but an old backup never brings a finished one back', async () => {
  const backup = await app('core/backup.js'), drafts = await app('core/drafts.js');
  await emptyDevice();
  await store.updateProgress('b1', (p) => { p.storyDone = true; p.examPassed = true; });
  await drafts.saveDraft('exam:lb:b2', { at: 3 });
  await drafts.saveDraft('chat:s1', 'only here');
  const data = await backup.readBackup(await (await backup.makeBackup()).blob.text());
  await drafts.clearDraft('exam:lb:b2'); // handed in since then
  await backup.restore(data);
  assert.ok(!await db.get('kv', 'draft:exam:lb:b2'));
  await emptyDevice();
  await backup.restore(data);
  assert.deepEqual((await db.get('kv', 'draft:exam:lb:b2')).value, { at: 3 });
  assert.ok(!await db.get('kv', 'draft:chat:s1'));
});
