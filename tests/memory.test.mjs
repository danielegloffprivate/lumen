// Questions that come back: when, and which first.
import assert from 'node:assert/strict';
import test, { beforeEach, mock } from 'node:test';
import { app, db, emptyDevice } from './app.mjs';

const memory = await app('core/memory.js');
beforeEach(emptyDevice);
const DAY = 864e5, START = new Date(2027, 4, 11, 18).getTime();
const on = (day, hour = 0) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: START + day * DAY + hour * 36e5 }); };
test.after(() => mock.timers.reset());

const key = memory.keyFor('q', 'Was ist ein Reinstoff?');
const state = async () => (await memory.getMem('b1')).items[key];
const answer = (ok, sure = true) => memory.recordAnswer({ blockId: 'b1', key, ok, sure });
const daysUntilDue = async () => Math.round(((await state()).due - Date.now()) / DAY);

test('a wrong answer is due on the next study day', async () => {
  on(0);
  await answer(false);
  const { due } = await state();
  on(1, -6); // noon on the next day
  assert.ok(due <= Date.now());
});

test('right answers come back later and later; a mistake starts again', async () => {
  let day = 0, before = 0;
  on(day);
  await answer(true);
  for (let i = 0; i < 4; i++) {
    const gap = await daysUntilDue();
    assert.ok(gap > before, `${gap} days after ${before}`);
    before = gap;
    on(day += gap + 1);
    await answer(true);
  }
  await answer(false);
  assert.ok(await daysUntilDue() <= 1);
});

test('answering again early does not push the question away', async () => {
  on(0);
  await answer(true);
  const { due } = await state();
  await answer(true);
  await answer(true);
  assert.equal((await state()).due, due);
});

test('guessing brings a question back sooner than knowing', async () => {
  on(0);
  await answer(true, false);
  const guessed = await daysUntilDue();
  await emptyDevice();
  await answer(true, true);
  assert.ok(guessed < await daysUntilDue());
});

test('answers given at the same moment are all kept', async () => {
  on(0);
  const keys = ['a', 'b', 'c', 'd'].map((x) => memory.keyFor('q', x));
  await Promise.all(keys.map((k) => memory.recordAnswer({ blockId: 'b1', key: k, ok: false, sure: true })));
  assert.deepEqual(Object.keys((await memory.getMem('b1')).items).sort(), keys.sort());
});

test('a scene without practice asks its own question again; one with practice asks its tasks', async () => {
  const options = ['a', 'b', 'c'], scene = (prompt, practice) => ({ narration: ['Text'], challenge: { prompt, options, answer: 0 }, practice });
  const task = { type: 'choice', prompt: 'Task?', options, answer: 0 };
  await db.put('blocks', { id: 'b1', topicId: 't', story: { scenes: [scene('With?', [task]), scene('Without?', [])] } });
  await db.put('progress', { id: 'b1', storyDone: true });
  on(0);
  const keys = [memory.keyFor('s', 'With?'), memory.keyFor('s', 'Without?'), memory.keyFor('p', 'Task?')];
  await memory.recordAnswers(keys.map((k) => ({ blockId: 'b1', key: k, ok: false, sure: true })));
  on(2);
  const asked = (await memory.dueEchoes({ limit: 9 })).map((x) => x.item.key).sort();
  assert.deepEqual(asked, keys.slice(1).sort());
  assert.equal(await memory.countDue(), 2, 'only questions that are really asked are counted');
  await db.put('blocks', { ...await db.get('blocks', 'b1'), story: { scenes: [scene('With?', [task])] } });
  assert.equal(await memory.countDue(), 1, 'the block has changed');
});

test('more is due than there is time for: mistakes first, then the youngest, the well-known ones wait', async () => {
  on(0);
  const quiz = ['old', 'young', 'missed'].map((question) => ({ question, options: ['a', 'b'], answer: 0 }));
  await db.put('blocks', { id: 'b1', topicId: 't', order: 0, quiz });
  await db.put('progress', { id: 'b1', storyDone: true });
  const due = (days, box, wrong = 0) => ({ box, wrong, n: 3, last: 0, due: Date.now() - days * DAY });
  const items = { [memory.keyFor('q', 'old')]: due(80, 4), [memory.keyFor('q', 'young')]: due(1, 1), [memory.keyFor('q', 'missed')]: due(0, 0, 1) };
  await db.put('kv', { key: 'mem:b1', value: { items } });
  assert.deepEqual((await memory.dueEchoes({ limit: 3 })).map((d) => d.item.prompt), ['missed', 'young', 'old']);
});

test('"My answer means the same" takes the mistake back, also when it had been one before', async () => {
  const same = () => memory.recordAnswer({ blockId: 'b1', key, ok: true, sure: false, change: true });
  on(0);
  await answer(false);
  await same();
  assert.equal((await state()).wrong, 0);
  assert.ok(!memory.isMissed(await state()) && (await state()).due > Date.now());
  on(2);
  await answer(false);
  assert.ok(memory.isMissed(await state()));
  on(4);
  await answer(false);
  await same();
  assert.equal((await state()).wrong, 1, 'only the real mistake counts');
  assert.ok(!memory.isMissed(await state()));
});

test('without time only mistakes come; before an exam every block is asked once more, the weakest question first', async () => {
  on(0);
  const names = ['a', 'b', 'c'], quiz = names.map((question) => ({ question, options: ['1', '2'], answer: 0 }));
  for (const id of ['b1', 'b2']) {
    await db.put('blocks', { id, topicId: 't', order: 0, quiz });
    await db.put('progress', { id, storyDone: true });
  }
  const s = (box, last, due, wrong = 0) => ({ box, wrong, n: 1, last: Date.now() + last * DAY, due: due == null ? null : Date.now() + due * DAY });
  const put = (id, ...l) => db.put('kv', { key: `mem:${id}`, value: { items: Object.fromEntries(l.map((x, k) => [memory.keyFor('q', names[k]), x])) } });
  await put('b1', s(4, -30, 20), s(1, -30, 5), s(0, -1, 0, 1));
  await put('b2', s(3, -30, -1), s(0, -40, null), s(2, -2, 9));
  const ask = async (o) => (await memory.dueEchoes({ limit: 9, ...o })).map((d) => d.lb.id + d.item.prompt);
  assert.deepEqual(await ask({ mistakesOnly: true }), ['b1c']);
  assert.deepEqual(await ask({}), ['b1c', 'b2a']);
  const final = await Promise.all(['b1', 'b2'].map(async (id) => ({ lb: await db.get('blocks', id), since: Date.now() - 21 * DAY })));
  assert.deepEqual(await ask({ final }), ['b1c', 'b2b', 'b1b', 'b2a', 'b1a']);
  assert.deepEqual(await memory.countWaiting({ final }), { all: 5, last: 4 });
  assert.equal((await memory.countWaiting({ only: new Set() })).all, 0);
});
