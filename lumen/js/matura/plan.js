// Study plan: how much to do per day/week so that every learning block is complete
// `bufferDays` (default 10) before your exam — per Teilprüfung, since they have different dates.
//
// Workload in minutes (see estimate.js):
//   blocks — estimated from their content and difficulty, revision included, minus what you've done;
//   Lernziele without blocks — the course map's estimate (same method, from the ready-made pack),
//     else Claude's per-Lernziel estimate from your uploads;
//   both × your speed in that subject, measured once a day on the blocks you finished.
import { handsOnFor } from '../core/registry.js';
import { db } from '../core/db.js';
import { blockDone, needsSecure, dayKey, getTopics } from '../core/store.js';
import { subjectState } from './model.js';
import { orderBlocks, getCourses } from './course.js';
import { blockParts, REVIEW, getSpeed } from './estimate.js';
import { getRhythm, applyOrder, reviewFactor, DEFAULTS } from './rhythm.js';
import { courseFile } from './readymade.js';

export const MIN = { scene: 2, read: 3, exam: 8, secure: 10, newBlock: 25, addMaterial: 10 };
export const DEFAULT_PLAN = { bufferDays: 10, studyDays: 6 };

export async function getPlanSettings() { return { ...DEFAULT_PLAN, ...((await db.get('kv', 'plan'))?.value || {}) }; }
export const setPlanSettings = (v) => db.put('kv', { key: 'plan', value: v });

const day0 = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysBetween = (a, b) => Math.round((day0(b) - day0(a)) / 864e5);

export const DEFAULT_LZ_MIN = 20; // per Lernziel, only until Claude has estimated the subject

/** Scenes already replayed after a failed exam (null: no replay). An unfinished replay starts again the next day. */
export function replayStep(mega, id) {
  const step = mega?.replay?.[id];
  return step > 0 && mega.replayDay?.[id] !== dayKey() ? 0 : step ?? null;
}

/**
 * What's left in one block, and the next concrete step.
 * `again`: scenes already replayed, if you chose to replay the story before the next exam try (see mega.js).
 * `minutes` (for the plan) includes revision and your speed; a step's `min` is just that step at your speed.
 * `fixed`: the part of the minutes that is the story, exams and exercises; the rest is repetition (see rhythm.js).
 */
export function blockWork(lb, p = {}, speed = 1, again = null, rhythm = DEFAULTS) {
  if (blockDone(p, lb)) return null;
  const scenes = lb.story?.scenes?.length || 0;
  const replay = again != null && p.storyDone && !p.examPassed && again < scenes;
  const left = Math.max(0, scenes - (replay ? again : p.storyDone ? scenes : p.storyStep || 0));
  const secure = needsSecure(lb);
  const part = blockParts(lb, rhythm.practice);
  const storyMin = (scenes ? part.story * (left / scenes) : (p.storyDone ? 0 : part.story)) * speed;
  const examMin = part.exam * speed;
  const secureMin = part.secure * speed;
  const inScenes = scenes ? part.practice * (left / scenes) * speed : 0; // practice tasks: repetition already
  const fixed = Math.max(0, storyMin - inScenes) + (p.examPassed ? 0 : examMin) + (secure && !p.mathSecure ? secureMin : 0);
  const minutes = fixed * reviewFactor(rhythm) + inScenes;
  // Between story and exam: one of the maths exercises, once per block.
  const maths = p.examPassed ? [] : handsOnFor(lb, p);
  const practice = maths.length && !maths.some((g) => p.plays?.[g.id]) ? maths[0] : null;
  const practiceMin = practice ? practice.minutes * speed : 0;
  const r = (m) => Math.max(2, Math.round(m));
  let step; // open: started today and not finished — Mega Story finishes it before anything else
  if (!p.storyDone) step = { kind: 'story', open: p.storyStep > 0, label: p.storyStep ? `Continue the story (${left} scene${left === 1 ? '' : 's'} left)` : 'Start the story', href: `#/story/${lb.id}`, min: r(storyMin) };
  else if (replay) step = { kind: 'story', open: again > 0, scene: again, label: again ? `Continue the replay (${left} scene${left === 1 ? '' : 's'} left)` : 'Start the story again', href: `#/story/${lb.id}`, min: r(storyMin) };
  else if (practice) step = { kind: 'practice', label: `Exercise: ${practice.name}`, href: `#/play/${lb.id}/${practice.id}`, min: r(practiceMin) };
  else if (!p.examPassed) step = { kind: 'exam', label: 'Take the block exam', href: `#/exam/lb/${lb.id}`, min: r(examMin) };
  else step = { kind: 'secure', label: 'Exercise trainer: 3 in a row', href: `#/play/${lb.id}/drill`, min: r(secureMin) };
  return { minutes: minutes + practiceMin, fixed: fixed + practiceMin, step };
}

/** What's left in a subject's blocks (in learning order) and its next step. mega: the story's state (skipped blocks, replays). */
export function subjectWork(blocks, prog, pace, mega, rhythm, now = Date.now()) {
  let minutes = 0, fixed = 0, blocksLeft = 0, next = null, firstDeferred = null, open = null;
  for (const b of blocks) {
    const w = blockWork(b, prog.get(b.id), pace, replayStep(mega, b.id), rhythm);
    if (!w) continue;
    minutes += w.minutes; fixed += w.fixed; blocksLeft++;
    if (mega?.deferred?.[b.id] > now) { firstDeferred ||= { ...w.step, block: b }; continue; } // "Skip for now"
    if (!next) next = { ...w.step, block: b };
    if (w.step.open) open ||= { ...w.step, block: b };
  }
  // An open story first; when everything left is skipped, the skipped one after all.
  return { minutes, fixed, blocksLeft, next: open || next || firstDeferred };
}

/** Claude's per-Lernziel estimates, per subject: { slot: { lzId: { minutes, difficulty } } }. */
export async function getLzEstimates() {
  const out = {};
  (await db.all('kv')).filter((r) => String(r.key).startsWith('lzEstimates:')).forEach((r) => { out[r.key.slice(12)] = r.value || {}; });
  return out;
}
export async function mergeLzEstimates(slot, estimates) {
  if (!estimates || !Object.keys(estimates).length) return;
  const cur = (await db.get('kv', `lzEstimates:${slot}`))?.value || {};
  await db.put('kv', { key: `lzEstimates:${slot}`, value: { ...cur, ...estimates } });
}

/** The plan is about the Matura only: time spent on "More knowledge" topics doesn't count towards it. */
export async function maturaOnly(activity) {
  const other = new Set((await getTopics({ includeHidden: true })).filter((t) => !t.subjectId).map((t) => t.id));
  return activity.filter((a) => a.subject || !other.has(a.topicId));
}

/**
 * states: plan.states of an earlier call, to work the plan out again without reading all blocks.
 * @returns {
 *   ready, reason,                      ready = dates set and Matura configured
 *   parts: [{ part, examDate, deadline, daysLeft, studyDaysLeft, minutes, perDay }],
 *   subjects: [{ subject, st, part, minutes, blocksLeft, newBlocks, openLz, next, urgency, deadline }],
 *   total: { minutes, blocksLeft, newBlocks, perDay, perWeek, blocksPerWeek },
 *   today: { target, done, tasks: [{ subject, label, href, min, kind }] },
 *   pace: { avgPerDay, status, finishDate }
 * }
 */
export async function computePlan({ config, subjects, prog, activity, states: loaded = null }) {
  const settings = await getPlanSettings();
  if (!config.configured) return { ready: false, reason: 'setup', settings };
  const examDate = { 1: config.dates?.part1 || config.dates?.part2, 2: config.dates?.part2 || config.dates?.part1 };
  if (!examDate[1] && !examDate[2]) return { ready: false, reason: 'dates', settings };

  activity = await maturaOnly(activity);

  const today = day0();
  const studyShare = Math.min(7, Math.max(1, settings.studyDays)) / 7;
  const partInfo = {};
  for (const part of [1, 2]) {
    const exam = new Date(`${examDate[part]}T00:00:00`);
    const deadline = addDays(exam, -settings.bufferDays);
    const daysLeft = daysBetween(today, deadline); // today counts as a study day if > 0
    partInfo[part] = { part, examDate: exam, deadline, daysLeft, studyDaysLeft: Math.max(0, Math.round(daysLeft * studyShare)), minutes: 0 };
  }

  const [allEstimates, courses, mega, rhythm] = await Promise.all([getLzEstimates(), getCourses(), db.get('kv', 'mega'), getRhythm()]);

  const states = loaded || [];
  if (!loaded) for (const subject of subjects) {
    try { states.push({ subject, st: await subjectState(subject, prog) }); } catch { /* skip */ }
  }
  const speed = await getSpeed(states.map(({ subject, st }) => ({ slot: subject.slot, blocks: st.blocks })), prog, activity);

  const out = [];
  for (const { subject, st } of states) {
    const pace = speed.subjects[subject.slot]?.factor || speed.global || 1;
    // Work through material in the order you added it, blocks in their topic order.
    // Learning order: easiest first, but never before the blocks it builds on (see course.js).
    // Your own order (Edit Mega Story) wins.
    const usual = orderBlocks(st.blocks, st.topics, courses[subject.slot]);
    const blocks = applyOrder(usual, rhythm.order[subject.slot]);
    const work = subjectWork(blocks, prog, pace, mega?.value, rhythm);
    const { blocksLeft, next } = work;
    // Lernziele without (enough) material: the course map's estimate (content × difficulty × revision of the
    // ready-made pack), else Claude's from your uploads; fallbacks: the average of those, else a default.
    const openLz = st.missing + st.partial;
    const tagged = st.blocks.filter((b) => b.lernziele?.length);
    const lzPerBlock = tagged.length ? Math.max(1, tagged.reduce((s, b) => s + b.lernziele.length, 0) / tagged.length) : 3;
    const newBlocks = Math.ceil(openLz / lzPerBlock);
    // Each subject only learns from its OWN ratings — maths being hard says nothing about Geschichte.
    const est = { ...(allEstimates[subject.slot] || {}) };
    for (const [id, c] of Object.entries((await courseFile(subject.optionId).catch(() => null))?.lz || {})) if (c.minutes > 0) est[id] = c;
    const estVals = Object.values(est).filter((e) => e.minutes > 0);
    const fallback = estVals.length ? estVals.reduce((s, e) => s + e.minutes, 0) / estVals.length : DEFAULT_LZ_MIN;
    let openMinutes = 0, estimated = 0;
    for (const lz of st.items) {
      if (lz.status === 'covered') continue;
      const e = est[lz.id];
      if (e?.minutes) estimated++;
      openMinutes += (e?.minutes || fallback) * (lz.status === 'partial' ? 0.5 : 1) * pace;
    }
    openMinutes *= reviewFactor(rhythm) / REVIEW; // the estimates include the usual revision
    const minutes = work.minutes + openMinutes;
    const fixed = work.fixed + openMinutes / reviewFactor(rhythm);
    const pi = partInfo[subject.part];
    pi.minutes += minutes;
    out.push({ subject, st, part: subject.part, blocks, usual, minutes, fixed, openMinutes, pace, blocksLeft, newBlocks, openLz, estimated, next, deadline: pi.deadline, studyDays: Math.max(1, pi.studyDaysLeft), urgency: minutes / Math.max(1, pi.studyDaysLeft) });
  }

  // Per day: each Teilprüfung spreads its own remaining work over its own study days.
  const parts = [1, 2].map((p) => ({ ...partInfo[p], perDay: partInfo[p].studyDaysLeft > 0 ? partInfo[p].minutes / partInfo[p].studyDaysLeft : (partInfo[p].minutes ? Infinity : 0) }));
  const perDay = parts.reduce((s, p) => s + (p.daysLeft > 0 ? p.perDay : 0), 0);
  const total = {
    minutes: out.reduce((s, x) => s + x.minutes, 0),
    fixed: out.reduce((s, x) => s + x.fixed, 0), // story, exams, exercises; the rest of `minutes` is repetition
    blocksLeft: out.reduce((s, x) => s + x.blocksLeft, 0),
    newBlocks: out.reduce((s, x) => s + x.newBlocks, 0),
    openMinutes: out.reduce((s, x) => s + x.openMinutes, 0),
    openLz: out.reduce((s, x) => s + x.openLz, 0),
    estimatedLz: out.reduce((s, x) => s + x.estimated, 0),
    perDay,
    perWeek: perDay * settings.studyDays,
  };
  const workBlocks = total.blocksLeft + total.newBlocks;
  total.blocksPerWeek = total.minutes ? (workBlocks * total.perWeek) / total.minutes : 0;
  const overdue = parts.some((p) => p.daysLeft <= 0 && p.minutes > 0);

  // Today: studied minutes so far + a short list of concrete next steps, most urgent subject first.
  const done = activity.filter((a) => a.day === dayKey()).reduce((s, a) => s + a.ms, 0) / 60000;
  const target = Math.ceil(Math.min(perDay, 600));
  const tasks = [];
  let budget = Math.max(0, target - done);
  const order = out.filter((x) => x.next || x.openLz).sort((a, b) => b.urgency - a.urgency);
  let addedMaterialTask = false;
  for (const x of order) {
    if (tasks.length >= 4 || (budget <= 0 && tasks.length >= 1)) break;
    if (x.next) {
      tasks.push({ subject: x.subject, label: x.next.label, sub: x.next.block.title, href: x.next.href, min: x.next.min, kind: x.next.kind });
      budget -= x.next.min;
    } else if (!addedMaterialTask && x.openLz) {
      addedMaterialTask = true; // at most one "add material" task per day — keeps it light
      tasks.push({ subject: x.subject, label: `Add material (${x.openLz} Lernziele not covered)`, sub: 'Then Lumen builds the blocks', href: `#/add?subject=${x.subject.slot}`, min: MIN.addMaterial, kind: 'material' });
      budget -= MIN.addMaterial;
    }
  }

  // Pace: last 7 days vs. what's needed.
  const since = Date.now() - 7 * 864e5;
  const recent = activity.filter((a) => a.at >= since);
  const avgPerDay = recent.reduce((s, a) => s + a.ms, 0) / 60000 / 7;
  const activeDays = new Set(recent.map((a) => a.day)).size;
  // Judge the pace only once there are a few study days to judge — no "behind" on day one.
  const status = overdue ? 'overdue' : !total.minutes ? 'done' : activeDays < 3 ? 'start'
    : avgPerDay >= perDay * 0.9 ? 'on-track' : avgPerDay >= perDay * 0.6 ? 'slightly-behind' : 'behind';
  const finishDate = avgPerDay > 0 ? addDays(today, Math.ceil(total.minutes / (avgPerDay))) : null;

  return { ready: true, settings, parts, subjects: out, total, today: { target, done, tasks }, pace: { avgPerDay, status, finishDate }, speed, rhythm, states, overdue };
}

export const fmtMin = (m) => {
  if (!Number.isFinite(m)) return '—';
  m = Math.round(m);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`;
};
