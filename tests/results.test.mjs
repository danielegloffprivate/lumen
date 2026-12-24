// The last result of an exam: its mistakes stay to be looked at, also after a reload or a closed app.
import assert from 'node:assert/strict';
import test, { beforeEach, mock } from 'node:test';
import { app, db, emptyDevice, student } from './app.mjs';

const store = await app('core/store.js'), results = await app('core/results.js'), journeys = await app('matura/journeys.js');
const drafts = await app('core/drafts.js'), { mergeRecord } = await app('sync/merge.js');
const { blockQuestions, partsOf } = await app('views/exam-core.js'), { resultOf } = await app('views/exam-result.js');
const NOW = new Date(2026, 10, 10, 18).getTime(), DAY = 864e5;
const at = (ms) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: ms }); };
beforeEach(async () => { at(NOW); await emptyDevice(); });
test.after(() => mock.timers.reset());

const exercise = (n) => ({ q: { prompt: `Rechne ${n}`, blockId: 'b1', exercise: { templateId: 't' } }, a: ['1'], parts: [false] });
const word = { q: { prompt: 'Was?', key: 'x:1', options: ['a', 'b'], answer: 0 }, a: 1, parts: [false] };
const result = (more) => ({ at: Date.now(), score: 1, max: 4, need: 4, passed: false, pct: 0.25, missed: [exercise(1), exercise(2), word], ...more });

test('the mistakes stay until the exam is taken again, those of a passed exam until the day ends', async () => {
  await results.saveResult('lb', 'b1', result());
  await results.saveResult('lb', 'b2', result({ passed: true }));
  assert.equal(await results.mistakesToSee('lb', 'b1'), 3);
  assert.equal(await results.mistakesToSee('lb', 'b2'), 3);
  at(NOW + DAY);
  assert.equal(await results.mistakesToSee('lb', 'b1'), 3);
  assert.equal(await results.mistakesToSee('lb', 'b2'), 0);
  await drafts.saveDraft('exam:lb:b1', { at: 2 });
  assert.equal(await results.mistakesToSee('lb', 'b1'), 0, 'not during the next try');
  await drafts.clearDraft('exam:lb:b1');
  await results.saveResult('lb', 'b1', result({ passed: true, missed: [word] }));
  assert.deepEqual((await results.loadResult('lb', 'b1')).missed, [word]);
  assert.deepEqual((await db.prefix('kv', 'result:')).map((r) => r.key), ['result:lb:b1'], 'yesterday’s passed one is gone');
});

test('only a few results are kept, the newest', async () => {
  for (let i = 0; i < 12; i++) { at(NOW + i * 6e4); await results.saveResult('lb', `b${i}`, result()); }
  assert.deepEqual((await db.prefix('kv', 'result:')).map((r) => +r.key.slice(11)).sort((a, b) => a - b), [4, 5, 6, 7, 8, 9, 10, 11]);
});

test('each journey has its own results', async () => {
  await store.updateProgress('b1', (p) => { p.storyDone = true; });
  await results.saveResult('lb', 'b1', result());
  await journeys.startJourney('One');
  assert.equal(await results.loadResult('lb', 'b1'), null);
  await journeys.loadJourney((await journeys.listSaves())[0].id);
  assert.equal(await results.mistakesToSee('lb', 'b1'), 3);
});

test('two devices: the later try wins, whichever was written last', () => {
  const row = (value, _mtime) => ({ key: 'result:lb:b1', value, _mtime }), later = result({ at: NOW + 5, missed: [word] });
  assert.deepEqual(mergeRecord('kv', row(result(), 99), row(later, 1)).value, later);
});

test('a real exam: only what went wrong is kept, and after the way through a sync it reads the same', async () => {
  await student(['mathematik']);
  const lb = (await db.all('blocks')).find((b) => b.math?.templates?.length && b.exam?.length), questions = blockQuestions(lb, 'de');
  const { result: r } = resultOf({ questions, answers: questions.map((q) => (q.exercise ? ['1234567'] : q.answer)) }, 1);
  assert.ok(r.missed.length && r.missed.every((m) => m.q.exercise) && r.score + r.missed.length === r.max);
  for (const m of JSON.parse(JSON.stringify(r.missed))) assert.deepEqual(partsOf(m.q, m.a), m.parts);
});
