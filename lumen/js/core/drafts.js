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
export const listDrafts = async (prefix = '') => (await db.all('kv')).filter((r) => String(r.key).startsWith(`draft:${prefix}`))
  .map((r) => ({ key: r.key.slice(6), at: r.at, value: r.value })).sort((a, b) => b.at - a.at);
