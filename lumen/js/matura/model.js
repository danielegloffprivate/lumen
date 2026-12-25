// Matura logic: which Lernziele are covered by your blocks, which are mastered,
// and whether a subject's trial exam is unlocked.
//
// A Lernziel is
//   covered  — a block teaches it (tagged when the block was generated, or found by the coverage check),
//              or you marked it as covered yourself;
//   partial  — the coverage check found it only partly in your material;
//   missing  — nothing in your material teaches it yet.
// It is mastered when it is covered and every block that covers it is complete (block exam passed).
// The trial exam unlocks when ALL Lernziele of the subject are mastered.
import { getMatura, getTopics, progressMap, getCoverage, blockDone, needsSecure } from '../core/store.js';
import { getGame } from '../core/registry.js';
import { db, onAnyChange } from '../core/db.js';
import { s, arr } from '../core/schema.js';
import { subjectsFor, lernzieleFor, DEFAULT_CONFIG } from '../data/matura.js';

export async function loadMatura() {
  const config = { ...DEFAULT_CONFIG, ...((await getMatura()) || {}) };
  return { config, subjects: subjectsFor(config) };
}

/* ---- What a block can offer ----
   An imported pack can bring a block without scenes or without exam questions. What isn't there counts as done,
   so it never stops the Mega Story. */
export const hasStory = (lb) => (lb?.story?.scenes?.length || 0) > 0;
export const hasExam = (lb) => ['exam', 'quiz', 'facts'].some((k) => lb?.[k]?.length) || needsSecure(lb);
export const isEmpty = (lb) => !hasStory(lb) && !hasExam(lb);
const drills = new WeakMap(); // asking the exercise trainer is slow: it builds a set of exercises to find out
export function canDrill(lb) {
  if (!needsSecure(lb)) return false;
  if (!drills.has(lb)) { const g = getGame('drill'); drills.set(lb, !g || g.available(lb)); }
  return drills.get(lb);
}
/** Is the block complete? As blockDone, but parts the block doesn't have count as done. */
export function complete(p, lb) {
  if (blockDone(p, lb)) return true;
  if (!p || isEmpty(lb)) return false;
  const exam = p.examPassed || (!hasExam(lb) && p.storyDone);
  return exam && (!needsSecure(lb) || !!p.mathSecure || !canDrill(lb));
}
/** Started and not complete. A block you restarted stays started. reading: scene 1 is open (that is only in a draft). */
export const started = (p, lb, reading = false) => !isEmpty(lb) && !complete(p, lb)
  && !!(reading || p?.storyStep || p?.storyDone || p?.examPassed || p?.mathSecure || p?.examAttempts || p?.restartedAt);

/* ---- All visible topics and their blocks, read once and shared by all 12 subjects and screens ----
   Kept until topics, blocks or the switches change (locally or by sync). db.js tells what was
   written; an answer or a log entry then costs nothing. Without that it is dropped after every write. */
let topicsP = null;
let lists = new Map(); // topic id → promise of its blocks, sorted
export const invalidateSnapshot = () => { topicsP = null; lists = new Map(); };
const topicOfReady = (id) => String(id).replace(/-\d+$/, ''); // rm-physik-physik-01-1 → rm-physik-physik-01
// changes = [{ store, key }], key null = the whole store.
function forgetChanged(changes) {
  if (!Array.isArray(changes)) return invalidateSnapshot();
  for (const { store, key } of changes) {
    if (store === 'topics' || (store === 'kv' && (key == null || key === 'aiSources' || key === 'matura'))) topicsP = null;
    if (store !== 'blocks') continue;
    if (String(key).startsWith('rm-')) lists.delete(topicOfReady(key)); else lists = new Map();
  }
  return undefined;
}
onAnyChange(forgetChanged);
const remember = (p, forget) => { p.catch(forget); return p; };
function visibleTopics() {
  if (!topicsP) { const p = topicsP = getTopics(); remember(p, () => { if (topicsP === p) topicsP = null; }); }
  return topicsP;
}
function blocksOf(topicId) {
  if (!lists.has(topicId)) {
    const p = db.byIndex('blocks', 'topicId', topicId).then((l) => l.sort((a, b) => a.order - b.order));
    lists.set(topicId, p);
    remember(p, () => { if (lists.get(topicId) === p) lists.delete(topicId); });
  }
  return lists.get(topicId);
}
/** Blocks of one topic (sorted), or null if the topic isn't visible. */
export async function topicBlocks(topicId) {
  return (await visibleTopics()).some((t) => t.id === topicId) ? blocksOf(topicId) : null;
}

/** Made for another choice of this subject (you switched, say, from Physik to Wirtschaft): kept, but not shown until you switch back. */
export const otherChoice = (t, optionId) => !!optionId && !!t.found?.option && t.found.option !== optionId;

/** The visible topics of a subject slot and their blocks; with `optionId` only what belongs to that choice. */
export async function subjectBlocks(slot, optionId = null) {
  const topics = (await visibleTopics()).filter((t) => t.subjectId === slot && !otherChoice(t, optionId));
  const blocks = (await Promise.all(topics.map((t) => blocksOf(t.id)))).flat();
  return { topics, blocks };
}

/** Full state of one subject. `prog` (progress map) can be passed in to avoid re-reading it. */
export async function subjectState(subject, prog) {
  const [syllabus, { topics, blocks }, coverage, progress] = await Promise.all([
    lernzieleFor(subject), subjectBlocks(subject.slot, subject.optionId), getCoverage(subject.slot), prog || progressMap(),
  ]);
  const blockIds = new Set(blocks.map((b) => b.id));
  const byId = new Map(blocks.map((b) => [b.id, b]));
  const done = (id) => complete(progress.get(id), byId.get(id));
  const byLz = new Map(); // Lernziel → the blocks tagged with it; an empty block teaches nothing
  for (const b of blocks) if (!isEmpty(b)) for (const lz of b.lernziele || []) byLz.set(lz, [...(byLz.get(lz) || []), b.id]);
  // What you marked yourself belongs to the choice it was marked for (languages share their Lernziele).
  const manualMarks = coverage.option && coverage.option !== subject.optionId ? {} : coverage.manual;

  const items = syllabus.lernziele.map((lz) => {
    const tagged = byLz.get(lz.id) || [];
    const checked = coverage.results[lz.id];
    const checkedBlocks = (checked?.blocks || []).filter((id) => blockIds.has(id));
    const manual = !!manualMarks[lz.id];
    let status = 'missing';
    let covering = [];
    if (tagged.length || (checked?.status === 'covered' && checkedBlocks.length)) {
      status = 'covered';
      covering = [...new Set([...tagged, ...(checked?.status === 'covered' ? checkedBlocks : [])])];
    } else if (manual) {
      status = 'covered';
    } else if (checked?.status === 'partial' && checkedBlocks.length) {
      status = 'partial';
      covering = checkedBlocks;
    }
    const mastered = status === 'covered' && (manual && !covering.length ? true : covering.length > 0 && covering.every(done));
    return { ...lz, status, covering, manual, mastered, note: checked?.note || '' };
  });

  const count = (fn) => items.filter(fn).length;
  const total = items.length;
  const covered = count((x) => x.status === 'covered');
  const mastered = count((x) => x.mastered);
  return {
    subject, syllabus, topics, blocks, coverage, items,
    total, covered, partial: count((x) => x.status === 'partial'), missing: count((x) => x.status === 'missing'), mastered,
    coveredPct: total ? covered / total : 0,
    masteredPct: total ? mastered / total : 0,
    blocksDone: blocks.filter((b) => done(b.id)).length,
    trialUnlocked: total > 0 && mastered === total,
  };
}

/** Clean up a trial exam from Claude or a pasted JSON. */
export function normalizeTrial(raw, subject, knownIds = new Set()) {
  const qs = arr(raw?.questions).map((q, i) => {
    const options = arr(q?.options).map((o) => s(o)).filter(Boolean);
    const mc = q?.type === 'mc' && options.length >= 2;
    const answer = Number.isInteger(q?.answer) && q.answer >= 0 && q.answer < options.length ? q.answer : -1;
    return {
      id: `q${i + 1}`,
      number: s(q?.number) || String(i + 1),
      prompt: s(q?.prompt),
      context: s(q?.context),
      points: Number(q?.points) > 0 ? Number(q.points) : 1,
      type: mc ? 'mc' : 'open',
      options: mc ? options : [],
      answer: mc ? answer : -1,
      solution: s(q?.solution),
      page: Number.isInteger(q?.page) ? q.page : 0,
      lernziele: (Array.isArray(q?.lernziele) ? q.lernziele : []).map(s).filter((x) => !knownIds.size || knownIds.has(x)),
    };
  }).filter((q) => q.prompt);
  if (!qs.length) throw new Error('No questions found in this exam.');
  return {
    subject: subject.slot,
    title: s(raw?.title) || `${subject.name} Probeprüfung`,
    session: s(raw?.session),
    durationMinutes: Number.isInteger(raw?.durationMinutes) && raw.durationMinutes > 0 ? raw.durationMinutes : 0,
    questions: qs,
  };
}

/** Swiss grade (1–6, rounded to halves) from a score share — the usual linear scale. */
export const swissGrade = (pct) => Math.round((1 + 5 * Math.max(0, Math.min(1, pct))) * 2) / 2;
