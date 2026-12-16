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
import { getMatura, getTopics, progressMap, getCoverage, blockDone } from '../core/store.js';
import { db, onAnyChange } from '../core/db.js';
import { s, arr } from '../core/schema.js';
import { subjectsFor, lernzieleFor, DEFAULT_CONFIG } from '../data/matura.js';

export async function loadMatura() {
  const config = { ...DEFAULT_CONFIG, ...((await getMatura()) || {}) };
  return { config, subjects: subjectsFor(config) };
}

// All visible topics and their blocks, read once and shared by all 12 subjects and screens.
// Kept until anything in the database changes (locally or by sync).
let snap = null;
export const invalidateSnapshot = () => { snap = null; };
onAnyChange(invalidateSnapshot);
async function snapshot() {
  if (snap) return snap;
  const data = (async () => {
    const topics = await getTopics();
    const lists = await Promise.all(topics.map((t) => db.byIndex('blocks', 'topicId', t.id))); // hidden topics' blocks aren't read
    const byTopic = new Map(topics.map((t, i) => [t.id, lists[i].sort((a, b) => a.order - b.order)]));
    return { topics, byTopic };
  })();
  snap = data;
  data.catch(() => { if (snap === data) snap = null; });
  return data;
}
/** Blocks of one topic from the shared snapshot (sorted), or null if the topic isn't visible. */
export async function topicBlocks(topicId) { return (await snapshot()).byTopic.get(topicId) || null; }

export async function subjectBlocks(slot) {
  const { topics: all, byTopic } = await snapshot();
  const topics = all.filter((t) => t.subjectId === slot);
  const blocks = topics.flatMap((t) => byTopic.get(t.id) || []);
  return { topics, blocks };
}

/** Full state of one subject. `prog` (progress map) can be passed in to avoid re-reading it. */
export async function subjectState(subject, prog) {
  const [syllabus, { topics, blocks }, coverage, progress] = await Promise.all([
    lernzieleFor(subject), subjectBlocks(subject.slot), getCoverage(subject.slot), prog || progressMap(),
  ]);
  const blockIds = new Set(blocks.map((b) => b.id));
  const byId = new Map(blocks.map((b) => [b.id, b]));
  const done = (id) => blockDone(progress.get(id), byId.get(id));

  const items = syllabus.lernziele.map((lz) => {
    const tagged = blocks.filter((b) => (b.lernziele || []).includes(lz.id)).map((b) => b.id);
    const checked = coverage.results[lz.id];
    const checkedBlocks = (checked?.blocks || []).filter((id) => blockIds.has(id));
    const manual = !!coverage.manual[lz.id];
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
