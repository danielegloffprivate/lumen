// Domain-level storage: topics, learning blocks (LBs), progress, settings, study log.
import { db } from './db.js';
import { uid } from './ui.js';

/* ---------- settings ---------- */
export const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 — best quality' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 — faster, cheaper' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 — fastest, cheapest' },
];
// smallModel: model for short checks and grading ('' = same as model).
// genVia: how "Generate with Claude" runs: 'chat' = copy a prompt into claude.ai (no API cost), 'api' = API key.
export const MIN_PASS = 0.8;
const DEFAULT_SETTINGS = { apiKey: '', model: 'claude-opus-5-5', smallModel: '', genVia: 'chat', granularity: 'balanced', passMark: 0.8 };

export async function getSettings() {
  const r = await db.get('kv', 'settings');
  const s = { ...DEFAULT_SETTINGS, ...(r?.value || {}) };
  s.passMark = Math.max(MIN_PASS, s.passMark || 0); // exams never get easier than this
  return s;
}
export async function setSettings(patch) {
  const s = await getSettings();
  await db.put('kv', { key: 'settings', value: { ...s, ...patch } });
}

/* ---------- study log & streak ----------
   Every finished activity is logged: { id, at, day, type, ms, score, max, blockId, topicId, subject }
   type: 'scene' | 'story' | 'game' | 'exam' | 'topic-exam' | 'trial'. Statistics are computed from this log. */
export const DAY_STARTS = 4; // a study day ends at 4 in the morning, so midnight never cuts through a session
/** The date on the calendar, for exam dates and the like. */
export const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** The study day a moment belongs to (03:59 still belongs to the day before). Works on clock changes too. */
export const dayKey = (d = new Date()) => dateKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getHours() < DAY_STARTS ? 1 : 0), 12));
/** A study day n days before or after another one: addDays('2027-03-29', -1). */
export const addDays = (key, n) => { const [y, m, d] = key.split('-').map(Number); return dateKey(new Date(y, m - 1, d + n, 12)); };
const MAX_MS = 45 * 60 * 1000; // an activity left open longer than this counts as 45 min

export async function logActivity(entry) {
  const at = Date.now();
  const ms = Math.max(0, Math.min(MAX_MS, entry.ms || 0));
  await db.put('activity', { id: uid(), at, day: dayKey(), ...entry, ms });
  const r = await db.get('kv', 'stats');
  const s = { streak: 0, lastDay: null, ...(r?.value || {}) };
  const today = dayKey();
  if (s.lastDay !== today) {
    s.streak = s.lastDay === addDays(today, -1) ? s.streak + 1 : 1;
    s.lastDay = today;
    await db.put('kv', { key: 'stats', value: { streak: s.streak, lastDay: s.lastDay } });
  }
}
export const getActivity = async () => (await db.all('activity')).sort((a, b) => a.at - b.at);

export async function getStats() {
  const r = await db.get('kv', 'stats');
  const s = { streak: 0, lastDay: null, ...(r?.value || {}) };
  const alive = s.lastDay === dayKey() || s.lastDay === addDays(dayKey(), -1);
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

/* ---------- "Generate with Claude" per Lernziel ----------
   kv 'aiSources' = { [slot]: { all: bool, lz: { [lernzielId]: bool } } } — a Lernziel's own switch wins over
   the subject's master switch. Topics made from sources Claude found carry topic.found = { slot, lz, at }.
   While a topic's switch is off, the topic and its blocks are hidden everywhere (lists, Mega Story, plan,
   coverage, memory echoes) — kept on the device, so switching on again costs nothing. */
export async function getAiSources() { return (await db.get('kv', 'aiSources'))?.value || {}; }
export const setAiSources = (value) => db.put('kv', { key: 'aiSources', value });
/** Master switch of a subject (clears the Lernziel switches). Returns the previous state, for "Undo". */
export async function setAiMaster(slot, on) {
  const cfg = await getAiSources();
  const prev = cfg[slot] ? JSON.parse(JSON.stringify(cfg[slot])) : null;
  cfg[slot] = { all: on, at: Date.now(), lz: {}, lzAt: {} };
  await setAiSources(cfg);
  return prev;
}
export async function restoreAiSlot(slot, prev) {
  const cfg = await getAiSources();
  if (prev) cfg[slot] = { ...prev, at: Date.now(), lzAt: Object.fromEntries(Object.keys(prev.lz || {}).map((id) => [id, Date.now()])) };
  else delete cfg[slot];
  await setAiSources(cfg);
}
/** One Lernziel's own switch (wins over the master switch). */
export async function setAiLz(slot, lzId, on) {
  const cfg = await getAiSources();
  const c = cfg[slot] ||= { all: false, at: 0, lz: {}, lzAt: {} };
  c.lz = { ...(c.lz || {}), [lzId]: on };
  c.lzAt = { ...(c.lzAt || {}), [lzId]: Date.now() };
  await setAiSources(cfg);
}
export const aiOn = (cfg, slot, lzId) => {
  const c = cfg?.[slot];
  if (!c) return false;
  return lzId in (c.lz || {}) ? !!c.lz[lzId] : !!c.all;
};
export const isFound = (t) => !!t?.found;
const hiddenBy = (cfg) => (t) => isFound(t) && !aiOn(cfg, t.found.slot, t.found.lz);
/** Ids of all hidden topics and their blocks (from the topic records — no block reads). */
export async function hiddenIds() {
  const [topics, cfg] = await Promise.all([db.all('topics'), getAiSources()]);
  const hidden = topics.filter(hiddenBy(cfg));
  return { topics: new Set(hidden.map((t) => t.id)), blocks: new Set(hidden.flatMap((t) => (t.groups || []).flatMap((g) => g.blockIds || []))) };
}

/* ---------- topics & blocks ---------- */
/** Your topics, newest first. Topics whose "Generate with Claude" switch is off are left out unless asked for. */
export async function getTopics({ includeHidden = false } = {}) {
  const [all, cfg] = await Promise.all([db.all('topics'), includeHidden ? null : getAiSources()]);
  return (includeHidden ? all : all.filter((t) => !hiddenBy(cfg)(t))).sort((a, b) => b.createdAt - a.createdAt);
}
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

/** A story left unfinished on an earlier day keeps its finished scenes. `recall` is then true: it opens with a few
    questions on those scenes before it goes on (views/story.js). storyAt: when you last finished a scene. */
export function freshProgress(p) {
  const { recall, ...rest } = p; // worked out on every read, never stored
  if (p.storyDone || !p.storyStep || p.recalledOn === dayKey() || dayKey(new Date(p.storyAt || p.lastPlayed || 0)) === dayKey()) return rest;
  return { ...rest, recall: true };
}

export async function getProgress(id) {
  return freshProgress({ ...blank(id), ...((await db.get('progress', id)) || {}) });
}
export async function updateProgress(id, fn) {
  const p = await getProgress(id);
  fn(p);
  delete p.recall;
  await db.put('progress', p);
  return p;
}
export async function progressMap() {
  const all = await db.all('progress');
  return new Map(all.map((p) => [p.id, freshProgress({ ...blank(p.id), ...p })]));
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
