// Half-finished work (exam answers, typed texts, pasted material) that must survive a closed app, a reload or "back".
// Kept on this device only (kv 'draft:<key>', not synced). Exams: key 'exam:<kind>:<id>', trial exams 'trial:<id>'.
import { db } from './db.js';
import { dayKey } from './store.js';

export const saveDraft = (key, value) => db.put('kv', { key: `draft:${key}`, value, at: Date.now() });
/** The saved value or null. sameDay: only if it was saved on the current study day. */
export async function loadDraft(key, { sameDay = false } = {}) {
  const r = await db.get('kv', `draft:${key}`);
  if (!r || (sameDay && dayKey(new Date(r.at)) !== dayKey())) return null;
  return r.value;
}
export const clearDraft = (key) => db.del('kv', `draft:${key}`);
/** { key, at, value } of every draft whose key starts with `prefix`, newest first. */
export const listDrafts = async (prefix = '') => (await db.prefix('kv', `draft:${prefix}`))
  .map((r) => ({ key: r.key.slice(6), at: r.at, value: r.value })).sort((a, b) => b.at - a.at);

/* ---------- kinds of exercises that went wrong: in the draft of the exercise trainer (games/drill.js), which starts with them ---------- */
const drillKey = (blockId) => `drill:${blockId}`;
const KINDS_KEPT = 12, KINDS_ASKED = 2; // calculations take longer than questions
/** Remembers kinds that went wrong in an exam. ids: template ids. */
export async function rememberKinds(blockId, ids) {
  const d = (await loadDraft(drillKey(blockId))) || {};
  const before = (d.missed || []).filter((m) => m.hard || !ids.includes(m.id));
  await saveDraft(drillKey(blockId), { ...d, missed: [...before, ...[...new Set(ids)].map((id) => ({ id, hard: false, wait: 0 }))].slice(-KINDS_KEPT) });
}
/** Right on a later day: this kind need not come back. */
export async function forgetKind(blockId, id) {
  const d = await loadDraft(drillKey(blockId));
  if (d?.missed) await saveDraft(drillKey(blockId), { ...d, missed: d.missed.filter((m) => m.hard || m.id !== id) });
}
/** The kinds to ask before the next exam, as template ids. */
export const missedKinds = async (blockId) => ((await loadDraft(drillKey(blockId)))?.missed || []).filter((m) => !m.hard).map((m) => m.id).slice(-KINDS_ASKED);
