// "Restart block": it begins again, nothing brings the old place back, and it can be undone.
import assert from 'node:assert/strict';
import test, { before, beforeEach, mock } from 'node:test';
import { app, context, db, emptyDevice, student } from './app.mjs';

await app('games/index.js');
const store = await app('core/store.js'), mega = await app('matura/mega.js'), memory = await app('core/memory.js');
const { restartBlock } = await app('matura/again.js'), { mergeRecord } = await app('sync/merge.js');
const drafts = await app('core/drafts.js'), results = await app('core/results.js'), journeys = await app('matura/journeys.js');
const estimate = await app('matura/estimate.js'), { countWins } = await app('matura/wins.js'), { started, complete } = await app('matura/model.js');
const NOW = new Date(2026, 10, 10, 18).getTime(), DAY = 864e5, id = 'rm-chemie-chemie-01-1', other = 'rm-chemie-chemie-02-1';
const at = (ms) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: ms }); };
let blocks, topics, matura;
before(async () => { at(NOW); await emptyDevice(); await student(['chemie']); [blocks, topics, matura] = [await db.all('blocks'), await db.all('topics'), await db.all('kv')]; });
beforeEach(async () => { at(NOW); await emptyDevice(); await db.putMany('blocks', blocks); await db.putMany('topics', topics); await db.putMany('kv', matura); });
test.after(() => mock.timers.reset());
const finished = (more) => store.updateProgress(id, (p) => Object.assign(p, { storyDone: true, storyStep: 9, storyAt: NOW - DAY, plays: { quiz: 2 }, examAttempts: 2, examBest: 0.9, examPassed: true, mathSecure: true, mathSecureAt: 5, lastPlayed: NOW - DAY }, more));
const chemie = async () => (await context()).plan.subjects.find((s) => s.subject.optionId === 'chemie');
const plain = ({ _mtime, pathAt, _dirty, ...r }) => r;

test('everything on the path is open again, the best result stays, and undo brings it all back', async () => {
  await finished();
  await db.put('kv', { key: 'mega', value: { ...await mega.getMega(), open: { kind: 'review', blockId: id, date: '2026-11-10' }, replay: { [id]: 2, x: 1 }, deferred: { [id]: NOW + DAY }, reviewed: { [id]: 3 } } });
  await drafts.saveDraft(`story:${id}`, { i: 4, intro: true });
  await drafts.saveDraft(`exam:lb:${id}`, { at: 3 });
  await drafts.saveDraft(`drill:${id}`, { day: '2026-11-10', secure: true, streak: 3, missed: [{ id: 'k' }] });
  await drafts.saveDraft('round', { i: 2, score: 1, list: [{ blockId: id, key: 'a' }, { blockId: other, key: 'b' }, { blockId: other, key: 'c' }] });
  const was = await db.get('progress', id), wasMega = (await db.get('kv', 'mega')).value, log = (await store.getActivity()).length;
  const undo = await restartBlock(id), p = await store.getProgress(id), m = await mega.getMega();
  assert.deepEqual([p.storyStep, p.storyDone, p.examPassed, p.mathSecure, p.plays, p.storyAt, p.mathSecureAt], [0, false, false, false, {}, undefined, undefined]);
  assert.deepEqual([p.examBest, p.examAttempts, p.restartedAt], [0.9, 2, NOW]);
  assert.deepEqual([m.open, m.replay, m.deferred, m.reviewed], [null, { x: 1 }, {}, { [id]: 0 }]);
  assert.equal(await drafts.loadDraft(`story:${id}`), null);
  assert.equal(await drafts.loadDraft(`exam:lb:${id}`), null);
  assert.deepEqual(await drafts.loadDraft(`drill:${id}`), { missed: [{ id: 'k' }] }, 'the trainer can be finished again on the same day');
  const round = await drafts.loadDraft('round');
  assert.deepEqual([round.i, round.list.map((x) => x.key)], [1, ['b', 'c']]);
  await undo();
  const back = await db.get('progress', id);
  assert.deepEqual(plain(back), plain(was));
  assert.deepEqual((await db.get('kv', 'mega')).value, wasMega);
  assert.equal((await drafts.loadDraft(`exam:lb:${id}`)).path, back.pathAt);
  assert.equal((await drafts.loadDraft(`story:${id}`)).path, back.pathAt, 'the draft belongs to the path that is valid now');
  assert.equal((await drafts.loadDraft('round')).list.length, 3);
  assert.equal((await store.getActivity()).length, log);
});

test('the Mega Story goes on with a restarted block, and it counts as active', async () => {
  await finished();
  await store.updateProgress(other, (p) => { p.storyStep = 3; p.storyAt = NOW - 1000; });
  assert.equal((await chemie()).next.block.id, other);
  await restartBlock(id);
  const x = await chemie(), lb = await db.get('blocks', id), p = await store.getProgress(id);
  assert.deepEqual([x.next.block.id, x.next.kind, x.next.scene, x.next.open], [id, 'story', 0, true]);
  assert.ok(started(p, lb) && !complete(p, lb));
  assert.ok(!started(await store.getProgress('rm-chemie-chemie-03-1'), lb), 'a new one is not');
});

test('"Go on" in the list makes the block the open step of the Mega Story', async () => {
  await store.updateProgress(id, (p) => { p.storyStep = 3; p.storyAt = NOW; });
  const { plan } = await context(), x = plan.subjects.find((s) => s.subject.optionId === 'chemie');
  const href = await mega.goOnWith(plan, x, x.next), m = await mega.getMega();
  assert.match(href, new RegExp(`^#/story/${id}\\?mega=1&scenes=\\d$`));
  assert.deepEqual([m.open.blockId, m.open.href, m.current.steps, m.episode], [id, href, 1, 1]);
});

test('two devices: the restart wins over the further place, the undo over the restart; without one the further place counts', async () => {
  await finished();
  const old = await db.get('progress', id), undo = await restartBlock(id), fresh = await db.get('progress', id);
  for (const m of [mergeRecord('progress', { ...old, _mtime: NOW + 9e6 }, fresh), mergeRecord('progress', fresh, { ...old, _mtime: NOW + 9e6 })]) {
    assert.deepEqual([m.storyStep, m.storyDone, m.examPassed, m.mathSecure, m.examBest], [0, false, false, false, 0.9]);
    assert.ok(!('storyAt' in m));
  }
  await undo();
  const back = await db.get('progress', id);
  assert.ok(mergeRecord('progress', fresh, back).examPassed && !mergeRecord('progress', fresh, back).restartedAt);
  assert.equal(mergeRecord('progress', { ...fresh, storyStep: 2 }, { ...fresh, storyStep: 5 }).storyStep, 5);
});

test('a failed exam from before does not hold it back, and its mistakes are not shown', async () => {
  await store.updateProgress(id, (p) => Object.assign(p, { storyDone: true, storyStep: 99, examAttempts: 1, examBest: 0.4 }));
  await store.logActivity({ type: 'exam', ms: 6e5, score: 4, max: 10, passed: false, blockId: id });
  await results.saveResult('lb', id, { at: NOW, passed: false, missed: [1] });
  assert.notEqual((await chemie()).next.block.id, id);
  at(NOW + 1000);
  const undo = await restartBlock(id);
  assert.equal((await chemie()).next.block.id, id);
  assert.equal(await results.loadResult('lb', id), null);
  await store.logActivity({ id: 'late', type: 'exam', ms: 6e5, score: 4, max: 10, passed: false, blockId: id });
  assert.equal((await chemie()).next.block.id, id, 'also when an exam from before is handed in only now');
  await db.del('activity', 'late');
  await undo();
  assert.notEqual((await chemie()).next.block.id, id);
  assert.ok(await results.loadResult('lb', id));
});

test('its questions wait until the story is done again, then start at a short gap', async () => {
  await finished();
  const lb = await db.get('blocks', id), keys = memory.itemsOf(lb).map((x) => x.key).filter((k) => !k.startsWith('s:')).slice(0, 3);
  const item = (more) => ({ box: 4, n: 5, wrong: 1, last: NOW - 40 * DAY, ok: true, due: NOW - DAY, ...more });
  await db.put('kv', { key: `mem:${id}`, value: { items: { [keys[0]]: item(), [keys[1]]: item({ due: NOW + 20 * DAY }), [keys[2]]: item({ box: 0 }) } } });
  assert.ok(await memory.countDue());
  await restartBlock(id);
  assert.equal(await memory.countDue(), 0);
  at(NOW + 1000);
  await memory.recordAnswers([{ blockId: id, key: keys[0], ok: true, sure: true }, { blockId: id, key: keys[1], ok: true, sure: true }, { blockId: id, key: keys[2], ok: false, sure: true }]);
  const { items } = await memory.getMem(id), days = (k) => Math.round((items[k].due - NOW) / DAY);
  assert.deepEqual([items[keys[0]].box, items[keys[1]].box, items[keys[2]].box], [1, 1, 0]);
  assert.ok(days(keys[0]) <= 3 && days(keys[1]) <= 3 && days(keys[2]) <= 1);
  await store.updateProgress(id, (p) => { p.storyDone = true; });
  at(NOW + 4 * DAY);
  assert.equal(await memory.countDue(), 3);
});

test('a second start is not slowness, and nothing you achieved disappears', () => {
  const a = (type, min = 0, more = {}) => ({ type, blockId: 'x', ms: min * 6e4, day: '2026-11-10', ...more });
  assert.equal(estimate.firstPass([a('scene', 10), a('restart'), a('scene', 8), a('exam', 5)]).get('x'), 13);
  assert.equal(estimate.firstPass([a('scene', 10), a('exam', 5), a('restart'), a('scene', 8)]).get('x'), 15);
  assert.deepEqual(estimate.pathOrAgain([a('exam'), a('scene'), a('restart'), a('scene'), a('exam')]), ['path', 'again', null, 'path', 'path']);
  const prog = new Map([['x', { id: 'x', storyDone: false }], ['y', { id: 'y', storyDone: true, storyAt: NOW }]]);
  assert.equal(countWins({ activity: [a('story'), a('restart')], prog, items: [], today: '2026-11-10' }).total.stories, 2);
});

test('a saved journey is not saved twice because of a restart', async () => {
  await finished();
  await store.logActivity({ type: 'story', ms: 1, blockId: id });
  const saves = async () => (await db.prefix('kv', 'save:')).length;
  await journeys.startJourney('A');
  const [save] = await db.prefix('kv', 'save:');
  await journeys.loadJourney(save.value.id);
  const n = await saves();
  await restartBlock(id);
  await journeys.startJourney('A');
  assert.equal(await saves(), n);
});
