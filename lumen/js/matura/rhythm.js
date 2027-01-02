// What you changed about the Mega Story ("Edit Mega Story" in the Matura tab): how often things are repeated
// and the order of the blocks. Kept apart from the story's state (kv `mega`), so a new journey keeps your choices.
// kv `megaPlan` = { order: { slot: [block ids] }, practice, round, echoes, review, explain, oral }
import { db } from '../core/db.js';

export const DEFAULTS = {
  practice: 2, // practice tasks after each scene (0–2)
  round: 5,    // recall round at the end of a story: questions (0 = off)
  echoes: 10,  // questions per round in the repetition between two blocks: at most this many (0 = off)
  review: 3,   // a finished block comes back every … steps (0 = off)
  explain: 5,  // "Teach it back" every … steps (0 = off)
  oral: 8,     // oral exam question every … steps (0 = off)
};

export async function getRhythm() { return { order: {}, ...DEFAULTS, ...((await db.get('kv', 'megaPlan'))?.value || {}) }; }
export async function setRhythm(patch) {
  const { share, ...value } = { ...((await db.get('kv', 'megaPlan'))?.value || {}), ...patch }; // share is measured, not chosen
  await db.put('kv', { key: 'megaPlan', value });
  return { order: {}, ...DEFAULTS, ...value };
}

/** Repetition gets at most this share of a day while there are blocks left to learn: what is due would fill half of it,
    and the blocks would never be finished in time. Mistakes and the youngest questions come first (core/memory.js). */
export const REPEAT_MAX = 0.35;
/** The last weeks before an exam: its subjects' blocks are repeated once more, and repetition gets the bigger share. */
export const FINAL_DAYS = 21;
export const finalShare = (toExam) => (toExam <= 10 ? 0.8 : 0.65);

/** The share of the day your settings give to repetition, before it is measured (estimate.js). The weights are measured in
    simulated weeks: minutes of repetition per minute of path. Questions inside the stories belong to the path. */
export function repeatShare(r = DEFAULTS) {
  const extra = r.echoes * 0.08 + (r.review ? 0.57 / r.review : 0) + (r.explain ? 0.73 / r.explain : 0) + (r.oral ? 1 / r.oral : 0);
  return Math.min(REPEAT_MAX, extra / (1 + extra));
}
/** Minutes of a whole day per minute of path. r.share: the measured share, if there is one. */
export const repeatFactor = (r = DEFAULTS) => 1 / (1 - (r.share ?? repeatShare(r)));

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
