// The last result of each exam with what went wrong in it, so "Look at your mistakes" still works after a reload or a
// closed app. (What comes back the next day is in core/memory.js and, for calculations, in core/drafts.js.)
// kv 'result:<lb|topic>:<id>' = { at, score, max, need, passed, pct, missed: [{ q, a, parts }] }. Synced, one per exam:
// the next try replaces it.
import { db } from './db.js';
import { dayKey } from './store.js';
import { loadDraft } from './drafts.js';

const KEEP = 8; // exams; one result can be 30 kB
const PREFIX = 'result:';
const isToday = (r) => dayKey(new Date(r.at)) === dayKey();
/** Until the end of the study day; after a failed exam until it is taken again. */
const useful = (r) => !!r && (!r.passed || isToday(r));

export const saveResult = (kind, id, value) => db.atomic(['kv'], async (t) => {
  const key = `${PREFIX}${kind}:${id}`;
  const [rows, journey] = await Promise.all([t.prefix('kv', PREFIX), t.get('kv', 'journey')]);
  const epoch = journey?.value?.epoch; // which journey it belongs to (sync/merge.js)
  t.put('kv', { key, value, ...(epoch ? { epoch } : null) });
  rows.filter((r) => r.key !== key).sort((a, b) => b.value.at - a.value.at)
    .forEach((r, i) => { if (i >= KEEP - 1 || !useful(r.value)) t.del('kv', r.key); });
});

export async function loadResult(kind, id) {
  const r = (await db.get('kv', `${PREFIX}${kind}:${id}`))?.value;
  if (!useful(r)) return null;
  const restarted = kind === 'lb' && (await db.get('progress', id))?.restartedAt; // mistakes from before a restart: it is all taught again first
  return restarted > r.at ? null : r;
}
/** How many mistakes there are to look at; none while a new try is open. */
export async function mistakesToSee(kind, id) {
  const [r, open] = await Promise.all([loadResult(kind, id), loadDraft(`exam:${kind}:${id}`)]);
  return open ? 0 : r?.missed.length || 0;
}
