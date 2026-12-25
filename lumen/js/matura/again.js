// "Restart block": a block begins again at its introduction, with everything on its path open again (story, exercise,
// exam, trainer). What you did stays: study time, best result, the memory of single questions.
//
// Two marks in the progress of the block:
//   restartedAt  the last restart. Until the block is complete it counts as started, so the Mega Story goes on with it.
//                Questions answered before it start again at a short gap (core/memory.js).
//   pathAt       the last restart or its undo. When two devices differ, the later path wins as a whole (sync/merge.js);
//                otherwise the further one would always bring the old place back.
// The study log gets an entry `restart`: what comes after it is a first way through again, and a failed exam before it
// no longer holds the block back (estimate.js, plan.js).
import { db } from '../core/db.js';
import { blankProgress, dayKey } from '../core/store.js';
import { uid } from '../core/ui.js';

const without = (map, id) => { const { [id]: _, ...rest } = map; return rest; };

/** The half-done round of questions without those of this block; null when nothing is left of it. */
function roundWithout(d, id) {
  const list = d.list.filter((x) => x.blockId !== id);
  return list.length ? { ...d, list, i: d.list.slice(0, d.i).filter((x) => x.blockId !== id).length } : null;
}

/** Resolves to a function that takes the restart back. */
export async function restartBlock(id) {
  const log = uid(), drafts = ['story', 'exam:lb', 'drill', 'explain'].map((k) => `draft:${k}:${id}`), round = 'draft:round';
  let was; // everything as it was before (set again when the step has to run twice)
  await db.atomic(['progress', 'kv', 'activity', 'blocks'], async (t) => {
    const [saved, mega, journey, lb, ...rows] = await Promise.all([t.get('progress', id), t.get('kv', 'mega'), t.get('kv', 'journey'),
      t.get('blocks', id), ...[...drafts, round].map((k) => t.get('kv', k))]);
    const p = { ...blankProgress(id), ...saved }, now = Math.max(Date.now(), (p.pathAt || 0) + 1);
    was = { p, mega: mega?.value || null, rows: rows.filter(Boolean) };
    const { storyOf, storyAt, recalledOn, mathSecureAt, ...kept } = p;
    t.put('progress', { ...kept, storyStep: 0, storyDone: false, plays: {}, examPassed: false, mathSecure: false, restartedAt: now, pathAt: now,
      ...(!saved && journey?.value?.epoch ? { epoch: journey.value.epoch } : null) });
    if (mega) {
      const m = mega.value, open = m.open?.blockId === id && !['story', 'continue'].includes(m.open.kind) ? null : m.open;
      t.put('kv', { ...mega, value: { ...m, open: open || null,
        ...Object.fromEntries(['replay', 'replayDay', 'deferred'].filter((key) => m[key]).map((key) => [key, without(m[key], id)])),
        ...(m.reviewed?.[id] ? { reviewed: { ...m.reviewed, [id]: 0 } } : null) } });
    }
    for (const r of was.rows) {
      const left = r.key === round ? roundWithout(r.value, id) : r.key === `draft:drill:${id}` && r.value.missed?.length ? { missed: r.value.missed } : null;
      if (left) t.put('kv', { ...r, value: left }); else t.del('kv', r.key);
    }
    t.put('activity', { id: log, type: 'restart', at: now, day: dayKey(), ms: 0, blockId: id, topicId: lb?.topicId || null });
  });

  return () => db.atomic(['progress', 'kv', 'activity'], async (t) => {
    const [now, mega] = await Promise.all([t.get('progress', id), t.get('kv', 'mega')]);
    const pathAt = Math.max(Date.now(), (now?.pathAt || 0) + 1);
    t.put('progress', { ...was.p, pathAt, examBest: Math.max(was.p.examBest || 0, now?.examBest || 0) });
    if (mega && was.mega) {
      const m = { ...mega.value };
      for (const key of ['replay', 'replayDay', 'deferred', 'reviewed']) if (was.mega[key] && id in was.mega[key]) m[key] = { ...m[key], [id]: was.mega[key][id] };
      if (was.mega.open?.blockId === id) m.open = was.mega.open;
      t.put('kv', { ...mega, value: m });
    }
    // The story's draft belongs to one path (views/story.js): it moves along.
    for (const r of was.rows) t.put('kv', r.key === `draft:story:${id}` ? { ...r, value: { ...r.value, path: pathAt } } : r);
    t.del('activity', log);
  });
}
