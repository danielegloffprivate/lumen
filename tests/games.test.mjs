// The light list of games says the same as the games themselves.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { app, readJson } from './app.mjs';
import { allPacks } from './server.mjs';

await app('games/index.js');
const { listGames, handsOnFor } = await app('core/registry.js');
const { normalizeBlock } = await app('core/schema.js');
const modules = [...(await app('games/maths/index.js')).default, ...(await app('games/hands/index.js')).default];
for (const id of ['drill', 'worked', 'flashcards', 'quiz', 'truefalse', 'match', 'cloze', 'order', 'explain']) modules.push((await app(`games/${id}.js`)).default);

test('every game is registered, with its own name and minutes', () => {
  const facts = ({ id, name, icon, blurb, minutes, hands = false }) => ({ id, name, icon, blurb, minutes, hands });
  assert.deepEqual(listGames().map(facts), modules.map(facts));
});

test('each block gets the same games as the code would say', async () => {
  const { packs } = JSON.parse(allPacks(JSON.stringify(await readJson('js/data/found-index.json')))), wrong = [];
  let blocks = 0;
  for (const [option, list] of Object.entries(packs)) {
    for (const lz of Object.keys(list)) {
      let i = 0;
      for (const raw of (await readJson(`js/data/found/${option}/${lz}.json`)).groups.flatMap((g) => g.blocks)) {
        const lb = { ...normalizeBlock(raw), id: `rm-${option}-${lz}-${++i}` };
        blocks++;
        const light = listGames().filter((g) => g.available(lb)).map((g) => g.id).join(' ');
        const real = modules.filter((g) => g.available(lb)).map((g) => g.id).join(' ');
        if (light !== real) wrong.push(`${lb.id}: ${light} / ${real}`);
      }
    }
  }
  assert.ok(blocks > 700);
  assert.deepEqual(wrong.slice(0, 5), []);
});

test('least played exercises come first', () => {
  // (any block with several exercises: lessons come and go)
  const block = (id) => ({ id: `rm-${id}`, terms: [], quiz: [], facts: [], cloze: [], sequences: [], keyPoints: [] });
  const lb = ['musik', 'biologie', 'chemie', 'geschichte'].flatMap((o) => Object.keys(JSON.parse(fs.readFileSync(new URL(`../lumen/js/data/exercises/${o}.json`, import.meta.url))))).map(block)
    .find((b) => handsOnFor(b, { plays: {} }).length > 2);
  const [first, ...rest] = handsOnFor(lb, { plays: {} });
  assert.ok(rest.length >= 2);
  assert.equal(handsOnFor(lb, { plays: { [first.id]: 1 } }).at(-1).id, first.id);
});

test('every exercise belongs to a block that exists', async () => {
  const { default: maths } = await app('data/exercises/maths/index.js'), { packs } = await readJson('js/data/found-index.json');
  const blocks = async (option, lz) => (await readJson(`js/data/found/${option}/${lz}.json`)).groups.flatMap((g) => g.blocks).length;
  const gone = [];
  for (const [id, courses] of Object.entries(maths)) for (const option of ['mathematik', 'physik', 'sf-physik-am']) for (const key of (courses[option] || '').split(' ').filter(Boolean)) {
    const [nr, n] = key.split('-'), lz = `${option}-${nr}`;
    if (!packs[option]?.[lz] || +n > await blocks(option, lz)) gone.push(`${id} ${lz}-${n}`);
  }
  assert.deepEqual(gone, []);
});
