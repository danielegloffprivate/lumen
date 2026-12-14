// Domain-level storage: topics, learning blocks (LBs), progress, settings, study log.
import { db } from './db.js';
import { uid } from './ui.js';

/* ---------- settings ---------- */
export const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 — best quality' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 — faster, cheaper' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 — fastest, cheapest' },
];
const DEFAULT_SETTINGS = { apiKey: '', model: 'claude-opus-5-5', granularity: 'balanced', passMark: 0.8 };

export async function getSettings() {
  const r = await db.get('kv', 'settings');
  return { ...DEFAULT_SETTINGS, ...(r?.value || {}) };
}
export async function setSettings(patch) {
  const s = await getSettings();
  await db.put('kv', { key: 'settings', value: { ...s, ...patch } });
}

/* ---------- study log & streak ----------
   Every finished activity is logged: { id, at, day, type, ms, score, max, blockId, topicId, subject }
   type: 'scene' | 'story' | 'game' | 'exam' | 'topic-exam' | 'trial'. Statistics are computed from this log. */
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const MAX_MS = 45 * 60 * 1000; // an activity left open longer than this counts as 45 min

export async function logActivity(entry) {
  const at = Date.now();
  const ms = Math.max(0, Math.min(MAX_MS, entry.ms || 0));
  await db.put('activity', { id: uid(), at, day: dayKey(), ...entry, ms });
  const r = await db.get('kv', 'stats');
  const s = { streak: 0, lastDay: null, ...(r?.value || {}) };
  const today = dayKey();
  if (s.lastDay !== today) {
    s.streak = s.lastDay === dayKey(new Date(Date.now() - 864e5)) ? s.streak + 1 : 1;
    s.lastDay = today;
    await db.put('kv', { key: 'stats', value: { streak: s.streak, lastDay: s.lastDay } });
  }
}
export const getActivity = async () => (await db.all('activity')).sort((a, b) => a.at - b.at);

export async function getStats() {
  const r = await db.get('kv', 'stats');
  const s = { streak: 0, lastDay: null, ...(r?.value || {}) };
  const alive = s.lastDay === dayKey() || s.lastDay === dayKey(new Date(Date.now() - 864e5));
  return { streak: alive ? s.streak : 0, playedToday: s.lastDay === dayKey() };
}

/* ---------- Matura ---------- */
// config: { choices: { slotId: optionId }, levels: { slotId: 'normal'|'erweitert' }, dates: { part1, part2 } }
export async function getMatura() {
  const r = await db.get('kv', 'matura');
  return r?.value || null;
}
export const setMatura = (value) => db.put('kv', { key: 'matura', value });
// Coverage results per subject: { checkedAt, results: { lzId: { status, blocks, note } }, manual: { lzId: true } }
export async function getCoverage(slot) {
  const r = await db.get('kv', `coverage:${slot}`);
  return { checkedAt: 0, results: {}, manual: {}, ...(r?.value || {}) };
}
export const setCoverage = (slot, value) => db.put('kv', { key: `coverage:${slot}`, value });
// Trial exams: { id, subject, title, durationMinutes, questions: [...], attempts: [...], createdAt }
export const getTrials = async (slot) => (await db.all('trials')).filter((t) => t.subject === slot).sort((a, b) => a.createdAt - b.createdAt);
export const getTrial = (id) => db.get('trials', id);
export const saveTrial = (t) => db.put('trials', t);
export const deleteTrial = (id) => db.del('trials', id);

/* ---------- topics & blocks ---------- */
export const getTopics = async () => (await db.all('topics')).sort((a, b) => b.createdAt - a.createdAt);
export const getTopic = (id) => db.get('topics', id);
export const getBlock = (id) => db.get('blocks', id);
export async function getBlocks(topicId) {
  return (await db.byIndex('blocks', 'topicId', topicId)).sort((a, b) => a.order - b.order);
}
// files = [{ sourceId, blob, name, type }] — the original materials, kept for offline viewing.
export async function saveTopic(topic, blocks, files = []) {
  await db.putMany('blocks', blocks);
  if (files.length) await db.putMany('sources', files.map((f) => ({ id: `${topic.id}:${f.sourceId}`, blob: f.blob, name: f.name, type: f.type })));
  await db.put('topics', topic);
}
export async function deleteTopic(id) {
  const [blocks, topic] = await Promise.all([getBlocks(id), getTopic(id)]);
  await db.delMany('blocks', blocks.map((b) => b.id));
  const figureIds = blocks.flatMap((b) => (b.figures || []).map((f) => f.id)).filter(Boolean);
  if (figureIds.length) await db.delMany('media', figureIds);
  await db.delMany('progress', [...blocks.map((b) => b.id), `topic:${id}`]);
  await db.delMany('kv', blocks.map((b) => `mem:${b.id}`)); // memory echoes of these blocks
  await db.delMany('sources', [id, ...(topic?.sources || []).map((s) => `${id}:${s.id}`)]);
  await db.del('topics', id);
}
// Lumen only uses blocks made from YOUR material. Topics Claude wrote without material (a removed
// feature, Dec 2026) are deleted wherever they still exist; the deletion syncs to the other devices.
export const isClaudeWritten = (t) => !!t?.aiAuthored || (t?.sources || []).some((x) => x?.kind === 'claude');
export async function purgeClaudeWritten() {
  const bad = (await db.all('topics')).filter(isClaudeWritten);
  for (const t of bad) await deleteTopic(t.id);
  return bad.length;
}
export async function getSourceFile(topicId, sourceId) {
  // Topics saved before multi-source support stored their one file under the topic id.
  return (await db.get('sources', `${topicId}:${sourceId}`)) || (await db.get('sources', topicId));
}

/* ---------- progress ---------- */
const blank = (id) => ({ id, storyStep: 0, storyDone: false, plays: {}, best: {}, lastPlayed: 0, examBest: 0, examPassed: false, examAttempts: 0 });

export async function getProgress(id) {
  return { ...blank(id), ...((await db.get('progress', id)) || {}) };
}
export async function updateProgress(id, fn) {
  const p = await getProgress(id);
  fn(p);
  await db.put('progress', p);
  return p;
}
export async function progressMap() {
  const all = await db.all('progress');
  return new Map(all.map((p) => [p.id, { ...blank(p.id), ...p }]));
}

// Math blocks (with exercise templates) also need "secure": 3 generated exercises in a row in the trainer.
export const needsSecure = (lb) => (lb?.math?.templates?.length || 0) > 0;
export const blockDone = (p, lb) => !!p?.examPassed && (!needsSecure(lb) || !!p.mathSecure);

export function blockStatus(p, lb) {
  if (blockDone(p, lb)) return { key: 'complete', label: 'Complete', cls: 'good' };
  if (p.examPassed) return { key: 'secure', label: 'Exam ✓ · train to secure', cls: 'warn' };
  if (p.storyDone) return { key: 'exam', label: 'Exam ready', cls: 'warn' };
  if (p.storyStep > 0) return { key: 'learning', label: 'In progress', cls: 'accent' };
  return { key: 'new', label: 'New', cls: '' };
}
export function blockPct(p, lb) {
  const scenes = lb.story?.scenes?.length || 1;
  const story = p.storyDone ? 1 : Math.min(1, p.storyStep / scenes);
  if (!needsSecure(lb)) return story * 0.6 + (p.examPassed ? 0.4 : 0);
  return story * 0.5 + (p.examPassed ? 0.25 : 0) + (p.mathSecure ? 0.25 : 0);
}
