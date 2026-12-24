// A block whose long scenes were split: you go on at the same place, and nothing unread is skipped.
// Fixture: one real block before and after "Shorter story scenes".
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { newStep, moveStep, moveScenes } from '../lumen/js/matura/recut.js';

const { old, next } = JSON.parse(readFileSync(new URL('./fixtures/recut.json', import.meta.url)));
const plain = (scenes) => scenes.flatMap((s) => s.narration).join(' ').replace(/\*\*/g, '').replace(/\s+/g, ' ');
const sentences = (scenes) => plain(scenes).split(/(?<=[.!?:])\s+/).filter((s) => s.length > 25);

test('the new place is where the old one was: nothing unread skipped, nothing finished repeated', () => {
  assert.ok(next.length > old.length);
  for (let step = 1; step < old.length; step++) {
    const to = newStep(old, next, step), done = plain(old.slice(0, step));
    assert.ok(to >= step);
    for (const s of sentences(old.slice(step))) assert.ok(done.includes(s) || !plain(next.slice(0, to)).includes(s), `step ${step} skips: ${s}`);
    assert.ok(!done.includes(sentences([next[to]])[0]), `step ${step} repeats a finished scene`);
  }
  assert.equal(newStep(old, next, 0), 0);
  assert.equal(newStep(old, next, old.length), next.length);
});

test('a scene that is gone: only what surely was finished counts', () => {
  const other = { heading: 'Ganz anders', narration: ['Hier steht etwas völlig Neues.'], challenge: null };
  assert.equal(newStep(old, [old[0], other, ...old.slice(3)], 2), 1);
});

test('finished stories stay finished, and no place is moved twice', () => {
  const done = { id: 'b', storyDone: true, storyStep: 3 };
  assert.equal(moveStep(done, old, next), done);
  const moved = moveStep({ id: 'b', storyStep: old.length - 1 }, old, next);
  assert.ok(moved.storyStep > old.length - 1);
  assert.equal(moveStep(moved, old, next), moved);
});

test('saved journeys, the replay and the draft of a scene follow', async () => {
  const at = old.length - 1, to = newStep(old, next, at);
  const stores = {
    progress: new Map([['b', { id: 'b', storyStep: at }]]),
    kv: new Map([
      ['mega', { key: 'mega', value: { replay: { b: at } } }], ['draft:story:b', { key: 'draft:story:b', value: { i: at } }],
      ['save:1', { key: 'save:1', value: { data: { progress: [{ id: 'b', storyStep: at }, { id: 'c', storyStep: 2 }], kv: [{ key: 'mega', value: { replay: { b: at } } }] } } }],
    ]),
  };
  const t = {
    get: async (s, k) => stores[s].get(k), put: async (s, v) => { stores[s].set(v.key || v.id, v); }, del: async (s, k) => { stores[s].delete(k); },
    prefix: async (s, p) => [...stores[s].values()].filter((r) => r.key.startsWith(p)),
  };
  await moveScenes(t, [{ before: { id: 'b', story: { scenes: old } }, after: { id: 'b', story: { scenes: next } } }]);
  assert.equal(stores.progress.get('b').storyStep, to);
  assert.equal(stores.kv.get('mega').value.replay.b, to);
  assert.ok(!stores.kv.has('draft:story:b'));
  const { data } = stores.kv.get('save:1').value;
  assert.deepEqual([data.progress[0].storyStep, data.progress[1].storyStep, data.kv[0].value.replay.b], [to, 2, to]);
});
