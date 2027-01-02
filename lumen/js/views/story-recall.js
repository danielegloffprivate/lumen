// Picks which questions a story asks again: wrong answers first, then what you haven't been asked for the longest time.
import { shuffle } from '../core/ui.js';
import { getBlock, getBlocks, getProgress } from '../core/store.js';
import { keyFor, getMem, practiceOf } from '../core/memory.js';

export async function recaller(lb, rhythm) {
  const mem = (await getMem(lb.id)).items;
  // Only tasks you meet in the scenes (all of them when the practice in the scenes is off).
  const shown = new Set((lb.story.scenes || []).flatMap((sc) => (sc.practice || []).slice(0, rhythm.practice || undefined).map((t) => keyFor('p', t.prompt))));
  const all = practiceOf(lb).filter((x) => shown.has(x.key)).map((x) => ({ ...x, blockId: lb.id, from: `From scene ${x.scene + 1}` }));
  const missed = new Set(all.filter((x) => mem[x.key]?.ok === false).map((x) => x.key));
  const last = new Map(all.map((x) => [x.key, mem[x.key]?.last || 0]));
  const asked = new Map(); // key → how often it was repeated in this sitting
  const order = (list) => shuffle(list).sort((a, b) => missed.has(b.key) - missed.has(a.key)
    || (asked.get(a.key) || 0) - (asked.get(b.key) || 0) || last.get(a.key) - last.get(b.key));
  const take = (x) => { if (x) asked.set(x.key, (asked.get(x.key) || 0) + 1); return x || null; };

  const known = (x) => asked.has(x.key) && !missed.has(x.key); // asked again and right: a third time would only test your memory of the numbers

  // The first scene has nothing earlier: ask about the block before it, if you have done its story.
  let before = null;
  const row = await getBlocks(lb.topicId);
  const prev = row[row.findIndex((b) => b.id === lb.id) - 1];
  if (prev && (await getProgress(prev.id)).storyDone) {
    const m = (await getMem(prev.id)).items;
    before = shuffle(practiceOf(prev)).sort((a, b) => (m[b.key]?.ok === false) - (m[a.key]?.ok === false)
      || (m[a.key]?.last || 0) - (m[b.key]?.last || 0))[0];
    if (before) before = { ...before, blockId: prev.id, from: `From “${prev.title}”` };
  }
  return {
    earlier: (scene) => (scene === 0 ? before : take(order(all.filter((x) => x.scene < scene && !known(x)))[0])),
    round: () => { const list = all.filter((x) => !known(x)); list.forEach(take); return order(list).slice(0, rhythm.round); },
    /** For coming back on another day: a few questions about the scenes you had finished. */
    opening: (scenes, n = 3) => order(all.filter((x) => x.scene < scenes)).slice(0, n),
    answered: (key, ok) => { if (ok) missed.delete(key); else missed.add(key); last.set(key, Date.now()); },
  };
}

/* A list of questions in a draft: only their keys are saved. */
export const packList = (list) => list.map(({ key, blockId, from }) => ({ key, blockId, from }));
export async function unpackList(rows, lb) {
  const out = [];
  for (const r of rows || []) {
    const x = practiceOf(r.blockId === lb.id ? lb : await getBlock(r.blockId)).find((t) => t.key === r.key);
    if (x) out.push({ ...x, blockId: r.blockId, from: r.from });
  }
  return out;
}
