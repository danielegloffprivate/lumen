// What you changed about the Mega Story ("Edit Mega Story" in the Matura tab): how often things are repeated
// and the order of the blocks. Kept apart from the story's state (kv `mega`), so a new journey keeps your choices.
// kv `megaPlan` = { order: { slot: [block ids] }, practice, round, echoes, review, explain, oral }
import { db } from '../core/db.js';

export const DEFAULTS = {
  practice: 2, // practice tasks after each scene (0–2)
  round: 5,    // recall round at the end of a story: questions (0 = off)
  echoes: 5,   // memory questions between the steps, and the warm-up: at most this many (0 = off)
  review: 3,   // a finished block comes back every … steps (0 = off)
  explain: 5,  // "Teach it back" every … steps (0 = off)
  oral: 8,     // oral exam question every … steps (0 = off)
};

export async function getRhythm() { return { order: {}, ...DEFAULTS, ...((await db.get('kv', 'megaPlan'))?.value || {}) }; }
export async function setRhythm(patch) {
  const value = { ...((await db.get('kv', 'megaPlan'))?.value || {}), ...patch };
  await db.put('kv', { key: 'megaPlan', value });
  return { order: {}, ...DEFAULTS, ...value };
}

/** Time for revision on top of the learning steps: 1.4 with the usual settings (practice in the scenes is counted apart). */
export const reviewFactor = (r = DEFAULTS) => 1 + (r.review ? 0.6 / r.review : 0) + r.echoes * 0.02 + (r.explain ? 0.25 / r.explain : 0) + (r.oral ? 0.4 / r.oral : 0);

/** Your own order. Blocks that came later (new material) follow the block they would normally follow. */
export function applyOrder(blocks, ids) {
  if (!ids?.length) return blocks;
  const byId = new Map(blocks.map((b) => [b.id, b]));
  const out = ids.filter((id) => byId.has(id)).map((id) => byId.get(id));
  const placed = new Set(out.map((b) => b.id));
  blocks.forEach((b, k) => {
    if (placed.has(b.id)) return;
    out.splice(k ? out.indexOf(blocks[k - 1]) + 1 : 0, 0, b);
    placed.add(b.id);
  });
  return out;
}
