// The course map of a subject: in which ORDER to learn its blocks.
//
// Order: easier blocks first, but never before the blocks they build on (prerequisites) — e.g. in maths,
// derivatives before integrals. Claude reads all blocks of a subject once (titles, key points, difficulty)
// and returns a level 1–5 and the direct prerequisites of each block; stored in kv `course:<slot>` (synced).
// Without that map (no API key yet) the order falls back to each block's own difficulty rating and
// the order inside its topic (material usually builds up chapter by chapter).
import { db } from '../core/db.js';
import { generateJSON } from '../ai/claude.js';
import { getSettings } from '../core/store.js';
import { notice } from '../core/ui.js';
import { SLOTS } from '../data/matura.js';
import { readyCourses } from './readymade.js';

const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const COURSE_SCHEMA = obj({
  blocks: { type: 'array', items: obj({ k: { type: 'integer' }, level: { type: 'integer' }, after: { type: 'array', items: { type: 'integer' } } }) },
});

const key = (slot) => `course:${slot}`;
export async function getCourse(slot) { return (await db.get('kv', key(slot)))?.value || null; }
export async function getCourses(slots = SLOTS.map((s) => s.id)) {
  const [own, ready] = await Promise.all([Promise.all(slots.map((slot) => getCourse(slot))), readyCourses()]);
  const out = {};
  slots.forEach((slot, i) => {
    // Ready-made packs bring their own course map (shipped with the app); a map Claude made for your blocks wins.
    const mine = own[i], c = ready[slot];
    if (mine || c) out[slot] = { ...(mine || {}), blocks: { ...(c?.blocks || {}), ...(mine?.blocks || {}) } };
  });
  return out;
}
/** True if the subject has blocks the map doesn't know yet. */
export const courseStale = (course, blocks) => blocks.length > 0 && (!course || blocks.some((b) => !course.blocks?.[b.id]));

const topicInfo = (topics) => new Map(topics.map((t) => [t.id, t]));
const levelOf = (b, course) => course?.blocks?.[b.id]?.level || b.effort?.difficulty || 3;

/**
 * Learning order of a subject's blocks: a topological order (prerequisites first) that always takes
 * the easiest available block next; ties keep the order of your material.
 */
export function orderBlocks(blocks, topics, course) {
  const tInfo = topicInfo(topics), preds = buildsOn(blocks, course);
  const tie = (a, b) => levelOf(a, course) - levelOf(b, course)
    || (tInfo.get(a.topicId)?.createdAt || 0) - (tInfo.get(b.topicId)?.createdAt || 0)
    || a.order - b.order;
  const placed = new Set();
  const out = [];
  const rest = [...blocks];
  while (rest.length) {
    let ready = rest.filter((b) => preds(b).every((id) => placed.has(id)));
    if (!ready.length) ready = rest; // a cycle in the map: fall back to the easiest
    ready.sort(tie);
    const next = ready[0];
    out.push(next); placed.add(next.id);
    rest.splice(rest.indexOf(next), 1);
  }
  return out;
}

// (block) => ids of the blocks it builds on directly.
function buildsOn(blocks, course) {
  const ids = new Set(blocks.map((b) => b.id));
  const byTopic = new Map();
  blocks.forEach((b) => { if (!byTopic.has(b.topicId)) byTopic.set(b.topicId, []); byTopic.get(b.topicId).push(b); });
  byTopic.forEach((l) => l.sort((a, b) => a.order - b.order));
  return (b) => {
    const known = course?.blocks?.[b.id];
    if (known) return (known.after || []).filter((id) => ids.has(id) && id !== b.id);
    // No map: within a topic each block builds on the one before it.
    const list = byTopic.get(b.topicId);
    const k = list.indexOf(b);
    return k > 0 ? [list[k - 1].id] : [];
  };
}

/**
 * When not everything fits before the exam: the same blocks, the most important first. What you began comes first, then
 * the topics take turns (the one with the smallest finished share is next: a bit of everything before all of one thing);
 * inside a topic the blocks that the most others build on. Never before a block it builds on itself.
 * blocks: in learning order. state(block) => 'done' | 'begun' | 'new'.
 */
export function coreFirst(blocks, course, state) {
  const preds = buildsOn(blocks, course), byId = new Map(blocks.map((b) => [b.id, b]));
  const under = new Map(blocks.map((b) => [b.id, 0])); // how many open blocks build on it, also indirectly
  for (const b of blocks) {
    if (state(b) === 'done') continue;
    const seen = new Set([b.id]), todo = [...preds(b)];
    while (todo.length) {
      const id = todo.pop();
      if (seen.has(id)) continue;
      seen.add(id); under.set(id, under.get(id) + 1); todo.push(...preds(byId.get(id)));
    }
  }
  const size = new Map(), got = new Map(), placed = new Set(), out = [];
  const put = (b) => { out.push(b); placed.add(b.id); got.set(b.topicId, (got.get(b.topicId) || 0) + 1); };
  for (const b of blocks) size.set(b.topicId, (size.get(b.topicId) || 0) + 1);
  for (const what of ['done', 'begun']) blocks.filter((b) => state(b) === what).forEach(put);
  const rest = blocks.filter((b) => !placed.has(b.id));
  const share = (b) => (got.get(b.topicId) || 0) / size.get(b.topicId);
  while (rest.length) {
    const ready = rest.filter((b) => preds(b).every((id) => placed.has(id)));
    const next = (ready.length ? ready : rest).reduce((a, b) => (share(b) - share(a) || under.get(a.id) - under.get(b.id)) < 0 ? b : a);
    put(next);
    rest.splice(rest.indexOf(next), 1);
  }
  return out;
}

const digest = (blocks, topics) => {
  const tInfo = topicInfo(topics);
  return blocks.map((b, k) => [
    `[${k}] ${b.title}  (topic: ${tInfo.get(b.topicId)?.title || '?'}, block ${b.order + 1} of that topic${b.effort?.difficulty ? `, difficulty ${b.effort.difficulty}/5` : ''})`,
    b.keyPoints?.length ? `   key points: ${b.keyPoints.slice(0, 4).join(' | ')}` : '',
    b.story?.setting ? `   its story begins: ${b.story.setting}` : '',
  ].filter(Boolean).join('\n')).join('\n');
};

/** Ask Claude for the subject's course map; saves it. Needs an API key. */
export async function buildCourse({ subject, topics, blocks, signal }) {
  if (!blocks.length) return null;
  const { data } = await generateJSON({
    system: `You are a curriculum designer for the Swiss Matura.`,
    content: [{ type: 'text', text: `Subject: ${subject.name}.
These are ALL learning blocks the learner has for this subject (made from the learner's own material), numbered in brackets:
${digest(blocks, topics)}

For every block return:
- k: its number.
- level: difficulty 1 (easiest, an entry point) to 5 (hardest) relative to the other blocks of this subject.
- after: the numbers of the blocks it DIRECTLY builds on — knowledge that must be learned first to understand it (e.g. in maths: derivative rules before curve sketching, equations before applications). Only real dependencies, no cycles. Inside one topic the material's own order usually already builds up: respect it where a block needs the one before. Leave it empty for entry points.` }],
    schema: COURSE_SCHEMA,
    effort: 'medium',
    task: 'small', label: 'course map',
    maxTokens: 16000,
    signal,
  });
  const map = {};
  for (const x of data.blocks || []) {
    const b = blocks[x.k];
    if (!b) continue;
    map[b.id] = {
      level: Math.min(5, Math.max(1, parseInt(x.level, 10) || 3)),
      after: [...new Set((x.after || []).map((k) => blocks[k]?.id).filter((id) => id && id !== b.id))],
    };
  }
  const course = { at: Date.now(), blocks: map };
  await db.put('kv', { key: key(subject.slot), value: course });
  return course;
}

let charting = null;
/**
 * Chart every subject whose map is missing or out of date (one Claude call per subject), quietly in the
 * background. entries = [{ subject, topics, blocks }]. Resolves to the number of subjects updated.
 */
export function chartStale(entries, courses) {
  if (charting) return charting;
  charting = (async () => {
    const { apiKey } = await getSettings();
    if (!apiKey || !navigator.onLine) return 0;
    let n = 0;
    for (const all of entries) {
      const e = { ...all, blocks: all.blocks.filter((b) => !b.madeBy) }; // notes on a book stay away from Claude
      if (!courseStale(courses[e.subject.slot], e.blocks)) continue;
      try { await buildCourse(e); n++; } catch (err) { if (err?.name !== 'AbortError') notice(`Couldn’t plan the order of ${e.subject.name} (${err?.message || 'error'}) — Lumen tries again next time.`); }
    }
    return n;
  })().finally(() => { charting = null; });
  return charting;
}
