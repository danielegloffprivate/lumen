// Journeys (saves), merging of two devices, and drafts of half-finished work: nothing may get lost.
import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import { app, db, emptyDevice } from './app.mjs';

const store = await app('core/store.js');
const journeys = await app('matura/journeys.js');
const drafts = await app('core/drafts.js');
const { mergeRecord } = await app('sync/merge.js');
beforeEach(emptyDevice);

async function playSomething() {
  await store.updateProgress('b1', (p) => { p.storyDone = p.examPassed = true; p.examBest = 0.93; });
  await store.logActivity({ type: 'exam', ms: 6e5, blockId: 'b1', score: 14, max: 15 });
  await db.put('kv', { key: 'mega', value: { episode: 7, legs: 21, history: [], current: null, cliff: null } });
  await db.put('trials', { id: 't1', subject: 'chemie', title: 'Probe', questions: [], attempts: [{ at: 1, pct: 0.8 }], createdAt: 1 });
}

test('a new journey starts from zero, and the old one comes back complete', async () => {
  await playSomething();
  await journeys.startJourney('Before summer');
  assert.equal((await db.all('progress')).length, 0);
  assert.equal((await db.all('activity')).length, 0);
  assert.ok(!(await db.get('kv', 'mega'))?.value.episode, 'the Mega Story starts at episode 1 again');
  assert.deepEqual((await db.get('trials', 't1')).attempts, []);

  await store.updateProgress('b2', (p) => { p.storyStep = 2; });
  const [save] = await journeys.listSaves();
  assert.equal(save.name, 'Before summer');
  await journeys.loadJourney(save.id);
  assert.equal((await journeys.currentJourney()).id, save.id);
  const p = await store.getProgress('b1');
  assert.ok(p.examPassed);
  assert.equal(p.examBest, 0.93);
  assert.equal((await db.get('kv', 'mega')).value.episode, 7);
  assert.equal((await db.get('trials', 't1')).attempts.length, 1);
  assert.equal((await store.getProgress('b2')).storyStep, 0);
  // … and the journey you left is a save now
  assert.ok((await journeys.listSaves()).some((s) => s.data.progress.some((x) => x.id === 'b2')));
});

test('two devices: the best of both, whichever is newer', () => {
  const phone = { id: 'b1', storyStep: 5, storyDone: true, plays: { quiz: 1 }, best: { quiz: 0.6 }, examPassed: false, examBest: 0.5, lastPlayed: 200, _mtime: 200 };
  const laptop = { id: 'b1', storyStep: 2, storyDone: false, plays: { quiz: 3 }, best: { quiz: 0.9 }, examPassed: true, examBest: 0.87, lastPlayed: 100, _mtime: 100 };
  for (const m of [mergeRecord('progress', phone, laptop), mergeRecord('progress', laptop, phone)]) {
    assert.ok(m.storyDone && m.examPassed);
    assert.equal(m.examBest, 0.87);
    assert.equal(m.best.quiz, 0.9);
    assert.equal(m.lastPlayed, 200);
  }
});

test('two devices: every remembered question is kept, the newer answer wins', () => {
  const mem = (items, _mtime) => ({ key: 'mem:b1', value: { items }, _mtime });
  const m = mergeRecord('kv', mem({ a: { box: 1, last: 10 }, b: { box: 3, last: 50 } }, 50), mem({ a: { box: 2, last: 20 }, c: { box: 0, last: 5 } }, 20));
  assert.deepEqual(Object.keys(m.value.items).sort(), ['a', 'b', 'c']);
  assert.equal(m.value.items.a.box, 2);
});

test('drafts: kept, found by kind, gone when cleared', async () => {
  await drafts.saveDraft('exam:b1', { answers: { 0: 2 }, i: 3 });
  await drafts.saveDraft('trial:t1', { text: 'Die Antwort …' });
  assert.deepEqual((await drafts.loadDraft('exam:b1')).answers, { 0: 2 });
  assert.equal((await drafts.listDrafts('exam:')).length, 1);
  await drafts.clearDraft('exam:b1');
  assert.ok(!await drafts.loadDraft('exam:b1'));
});
