// Domain-level storage: topics, learning blocks (LBs), progress, settings, study log.
import { db } from './db.js';
import { uid } from './ui.js';
import { subjectsFor } from '../data/matura.js';

/* ---------- settings ---------- */
export const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5, best quality' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5, faster and cheaper' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5, fastest and cheapest' },
];
// smallModel: model for short checks and grading ('' = same as model).
// genVia: how "Generate with Claude" runs: 'chat' = copy a prompt into claude.ai (no API cost), 'api' = API key.
export const MIN_PASS = 0.8;
export const PASS_MARKS = [MIN_PASS, 0.9]; // the only choices: exams never get easier than 80 %
const DEFAULT_SETTINGS = { apiKey: '', model: 'claude-opus-5-5', smallModel: '', genVia: 'chat', granularity: 'balanced', passMark: 0.8 };

/** Changes one kv value in a single step: fn(value or null) returns the new value (undefined = leave it). */
const updateKv = async (key, fn) => (await db.update('kv', key, (r) => {
  const value = fn(r?.value ?? null);
  return value === undefined ? undefined : { key, value };
}))?.value;

const withDefaults = (value) => {
  const s = { ...DEFAULT_SETTINGS, ...(value || {}) };
  s.passMark = s.passMark > 0.85 ? 0.9 : MIN_PASS; // older versions also offered 60 and 70 %
  return s;
};
export const getSettings = async () => withDefaults((await db.get('kv', 'settings'))?.value);
export const setSettings = (patch) => updateKv('settings', (v) => withDefaults({ ...v, ...patch }));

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
  const today = dayKey();
  const record = { id: uid(), at: Date.now(), day: today, ...entry, ms: Math.max(0, Math.min(MAX_MS, entry.ms || 0)) };
  await db.atomic(['activity', 'kv'], async (t) => {
    t.put('activity', record);
    const s = { streak: 0, lastDay: null, ...((await t.get('kv', 'stats'))?.value || {}) };
    if (s.lastDay === today) return;
    const streak = s.lastDay === addDays(today, -1) ? s.streak + 1 : 1;
    t.put('kv', { key: 'stats', value: { streak, lastDay: today } });
  });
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
  let prev = null;
  await updateKv('aiSources', (cfg) => {
    prev = cfg?.[slot] ? structuredClone(cfg[slot]) : null;
    return { ...cfg, [slot]: { all: on, at: Date.now(), lz: {}, lzAt: {} } };
  });
  return prev;
}
export async function restoreAiSlot(slot, prev) {
  const now = Date.now();
  await updateKv('aiSources', (cfg) => {
    const next = { ...cfg };
    if (prev) next[slot] = { ...prev, at: now, lzAt: Object.fromEntries(Object.keys(prev.lz || {}).map((id) => [id, now])) };
    else delete next[slot];
    return next;
  });
}
/** One Lernziel's own switch (wins over the master switch). */
export async function setAiLz(slot, lzId, on) {
  await updateKv('aiSources', (cfg) => {
    const c = { all: false, at: 0, ...cfg?.[slot] };
    return { ...cfg, [slot]: { ...c, lz: { ...c.lz, [lzId]: on }, lzAt: { ...c.lzAt, [lzId]: Date.now() } } };
  });
}
export const aiOn = (cfg, slot, lzId) => {
  const c = cfg?.[slot];
  if (!c) return false;
  return lzId in (c.lz || {}) ? !!c.lz[lzId] : !!c.all;
};
export const isFound = (t) => !!t?.found;
/* Hidden: found for a Lernziel whose switch is off, or for a subject you no longer take. A topic belongs to the subject
   it was found for (found.option), not to the slot: after Physik/Mathematik → Wirtschaft und Recht the old blocks leave
   every list. Nothing is deleted; choosing the old subject again brings them back. */
const hiddenBy = ([cfg, matura]) => {
  const chosen = new Map(matura?.configured ? subjectsFor(matura).map((x) => [x.slot, x.optionId]) : []);
  return (t) => {
    if (!isFound(t)) return false;
    const { slot, lz, option } = t.found;
    return (!!option && chosen.has(slot) && option !== chosen.get(slot)) || !aiOn(cfg, slot, lz);
  };
};
const hiddenRule = async () => hiddenBy(await Promise.all([getAiSources(), getMatura()]));
/** Ids of all hidden topics and their blocks (from the topic records, no block reads). */
export async function hiddenIds() {
  const [topics, isHidden] = await Promise.all([db.all('topics'), hiddenRule()]);
  const hidden = topics.filter(isHidden);
  return { topics: new Set(hidden.map((t) => t.id)), blocks: new Set(hidden.flatMap((t) => (t.groups || []).flatMap((g) => g.blockIds || []))) };
}

/* ---------- topics & blocks ---------- */
/** Your topics, newest first. Hidden ones (see above) are left out unless asked for. */
export async function getTopics({ includeHidden = false } = {}) {
  const [all, isHidden] = await Promise.all([db.all('topics'), includeHidden ? null : hiddenRule()]);
  return (includeHidden ? all : all.filter((t) => !isHidden(t))).sort((a, b) => b.createdAt - a.createdAt);
}
export const getTopic = (id) => db.get('topics', id);
export const getBlock = (id) => db.get('blocks', id);
export async function getBlocks(topicId) {
  return (await db.byIndex('blocks', 'topicId', topicId)).sort((a, b) => a.order - b.order);
}
// files = [{ sourceId, blob, name, type }] — the original materials, kept for offline viewing.
export async function saveTopic(topic, blocks, files = []) {
  await db.atomic(['topics', 'blocks', 'sources'], (t) => {
    blocks.forEach((b) => { t.put('blocks', b); });
    files.forEach((f) => { t.put('sources', { id: `${topic.id}:${f.sourceId}`, blob: f.blob, name: f.name, type: f.type }); });
    t.put('topics', topic);
  });
}
export async function deleteTopic(id) {
  const [blocks, topic] = await Promise.all([getBlocks(id), getTopic(id)]);
  const ids = blocks.map((b) => b.id);
  const figures = blocks.flatMap((b) => (b.figures || []).map((f) => f.id)).filter(Boolean);
  await db.atomic(['topics', 'blocks', 'progress', 'kv', 'sources', 'media'], (t) => {
    const del = (store, keys) => keys.forEach((k) => { t.del(store, k); });
    del('blocks', ids);
    del('media', figures);
    del('progress', [...ids, `topic:${id}`]);
    del('kv', ids.map((b) => `mem:${b}`)); // questions of these blocks that would come back
    del('sources', [id, ...(topic?.sources || []).map((x) => `${id}:${x.id}`)]);
    del('topics', [id]);
  });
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
/** Changes the progress of one block: fn(p) edits it in place. One step, so two savings at the same moment both count. */
export function updateProgress(id, fn) {
  return db.atomic(['progress', 'kv'], async (t) => {
    const [saved, journey] = await Promise.all([t.get('progress', id), t.get('kv', 'journey')]);
    const p = freshProgress({ ...blank(id), ...(saved || {}) });
    fn(p);
    delete p.recall;
    if (!saved && journey?.value?.epoch) p.epoch = journey.value.epoch; // which journey it belongs to (sync/merge.js)
    t.put('progress', p);
    return p;
  });
}
export async function progressMap() {
  const all = await db.all('progress');
  return new Map(all.map((p) => [p.id, freshProgress({ ...blank(p.id), ...p })]));
}

// Math blocks (with exercise templates) also need "secure": 3 generated exercises in a row in the trainer.
export const needsSecure = (lb) => (lb?.math?.templates?.length || 0) > 0;
/** What an imported block lacks counts as done, otherwise the Mega Story would wait for it forever. */
const nothingIn = (list) => Array.isArray(list) && !list.length;
const noExam = (lb) => nothingIn(lb?.exam) && nothingIn(lb?.quiz) && nothingIn(lb?.facts) && !needsSecure(lb);
const examDone = (p, lb) => !!p?.examPassed || (noExam(lb) && (!!p?.storyDone || nothingIn(lb?.story?.scenes)));
export const blockDone = (p, lb) => examDone(p, lb) && (!needsSecure(lb) || !!p?.mathSecure);

export function blockStatus(p, lb) {
  if (blockDone(p, lb)) return { key: 'complete', label: 'Complete', cls: 'good' };
  if (p.examPassed) return { key: 'secure', label: 'Exam passed, trainer open', cls: 'warn' };
  if (p.storyDone || nothingIn(lb?.story?.scenes)) return { key: 'exam', label: 'Exam ready', cls: 'warn' };
  if (p.storyStep > 0) return { key: 'learning', label: 'In progress', cls: 'accent' };
  return { key: 'new', label: 'New', cls: '' };
}
export function blockPct(p, lb) {
  const scenes = lb.story?.scenes?.length || 1;
  const story = p.storyDone ? 1 : Math.min(1, p.storyStep / scenes);
  if (!needsSecure(lb)) return story * 0.6 + (p.examPassed ? 0.4 : 0);
  return story * 0.5 + (p.examPassed ? 0.25 : 0) + (p.mathSecure ? 0.25 : 0);
}
