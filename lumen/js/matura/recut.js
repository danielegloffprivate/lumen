// An updated ready-made pack may tell the same story in other scenes: a long one became two to four shorter ones.
// Whoever stopped in the middle goes on at the same place in the text, and never past anything unread.
// Scene numbers are stored in: progress.storyStep, the Mega Story's `replay`, both again inside every saved journey, and
// the draft of an open scene (this device only). Everything else about a story is remembered by question text (memory.js).

const wordsOf = (sc) => new Set([sc?.heading, ...[sc?.narration].flat()].join(' ').replace(/\*\*/g, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
const SURE = 0.6; // this share of a new scene's words must be in the old one

/** For every new scene the old one it was made from, in reading order: [{ from, sure }]. */
export function origins(old, next) {
  const was = old.map(wordsOf);
  const like = next.map((sc) => {
    const now = wordsOf(sc);
    return old.map((o, k) => {
      const share = now.size ? [...now].filter((w) => was[k].has(w)).length / now.size : 0;
      return share + (sc.challenge?.prompt && sc.challenge.prompt === o.challenge?.prompt ? 0.5 : 0);
    });
  });
  // The best way through both stories without ever going back: best[j][k] = scenes 0…j, the last one from old scene k.
  const best = [], prev = [];
  next.forEach((_, j) => {
    best[j] = []; prev[j] = [];
    let top = j ? -1 : 0, at = 0;
    old.forEach((__, k) => {
      if (j && best[j - 1][k] > top) { top = best[j - 1][k]; at = k; }
      best[j][k] = top + like[j][k]; prev[j][k] = at;
    });
  });
  const out = [];
  let k = next.length ? best.at(-1).indexOf(Math.max(...best.at(-1))) : 0;
  for (let j = next.length - 1; j >= 0; j--) { out[j] = { from: k, sure: like[j][k] >= SURE }; k = prev[j][k]; }
  return out;
}

/** Finished scenes of the old story → finished scenes of the new one. */
export function newStep(old, next, step) {
  if (!(step > 0) || !old?.length || !next?.length) return 0;
  const from = origins(old, next);
  let to = step >= old.length ? next.length : from.findIndex((o) => o.sure && o.from === step);
  if (to < 0) { // that scene is gone: only what surely comes from finished ones counts
    to = from.findIndex((o) => !o.sure || o.from >= step);
    return to < 0 ? next.length : to;
  }
  while (to > 0 && !from[to - 1].sure) to--; // new text just before it: read that first
  return to;
}

/**
 * One progress record for the new scenes; the same object if nothing changes. Finished stories stay finished.
 * storyOf: how many scenes the story had that storyStep counts in. A step that another device has already worked out
 * for this version arrives by sync, and must not be moved a second time.
 */
export function moveStep(p, old, next) {
  if (!p || p.storyDone || !(p.storyStep > 0)) return p;
  if (old.length !== next.length && p.storyOf === next.length) return p;
  const storyStep = newStep(old, next, p.storyStep);
  return storyStep === p.storyStep && old.length === next.length ? p : { ...p, storyStep, storyOf: next.length };
}
function moveReplay(mega, id, old, next) {
  const at = mega?.replay?.[id];
  const to = at > 0 ? newStep(old, next, at) : at;
  return to === at ? mega : { ...mega, replay: { ...mega.replay, [id]: to } };
}

/** Do the two versions have different scenes? (New words in the same scene don't move your place.) */
const moved = (old, next) => old.length !== next.length || origins(old, next).some((o, j) => o.from !== j || !o.sure);

/**
 * Moves your place in the stories of updated blocks. pairs: [{ before, after }], both the whole block.
 * t: the running transaction that also saves the new blocks (stores progress and kv).
 */
export async function moveScenes(t, pairs) {
  const list = pairs.map(({ before, after }) => ({ id: after.id, old: before.story?.scenes || [], next: after.story?.scenes || [] }))
    .filter(({ old, next }) => old.length && next.length && moved(old, next));
  if (!list.length) return;
  const byId = new Map(list.map((x) => [x.id, x]));
  const step = (p) => { const x = byId.get(p?.id); return x ? moveStep(p, x.old, x.next) : p; };
  const replay = (mega) => list.reduce((m, x) => moveReplay(m, x.id, x.old, x.next), mega);
  for (const { id } of list) {
    const p = await t.get('progress', id), q = step(p);
    if (q !== p) await t.put('progress', q);
    if (await t.get('kv', `draft:story:${id}`)) await t.del('kv', `draft:story:${id}`); // a place inside a scene that may be gone
  }
  const row = await t.get('kv', 'mega'), mega = replay(row?.value);
  if (mega !== row?.value) await t.put('kv', { ...row, value: mega });
  for (const save of await t.prefix('kv', 'save:')) {
    const data = save.value?.data;
    if (!data) continue;
    const progress = (data.progress || []).map(step);
    const kv = (data.kv || []).map((r) => { const v = r.key === 'mega' ? replay(r.value) : r.value; return v === r.value ? r : { ...r, value: v }; });
    if (progress.some((p, i) => p !== data.progress[i]) || kv.some((r, i) => r !== data.kv[i])) {
      await t.put('kv', { ...save, value: { ...save.value, data: { ...data, progress, kv } } });
    }
  }
}
