// Study plan: how much to do per day/week so that every learning block is complete
// `bufferDays` (default 10) before your exam — per Teilprüfung, since they have different dates.
//
// Workload is estimated in minutes from what is actually left in each block:
//   story scenes still to play, the block exam (if not passed), the exercise trainer (math, if not secure).
// Lernziele that no block covers yet need material you haven't added: those are estimated as
// extra blocks (based on how many Lernziele your existing blocks of that subject cover on average).
import { db } from '../core/db.js';
import { blockDone, needsSecure, dayKey } from '../core/store.js';
import { subjectState } from './model.js';

export const MIN = { scene: 2, read: 3, exam: 8, secure: 10, newBlock: 25, addMaterial: 10 };
export const DEFAULT_PLAN = { bufferDays: 10, studyDays: 6 };

export async function getPlanSettings() { return { ...DEFAULT_PLAN, ...((await db.get('kv', 'plan'))?.value || {}) }; }
export const setPlanSettings = (v) => db.put('kv', { key: 'plan', value: v });

const day0 = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysBetween = (a, b) => Math.round((day0(b) - day0(a)) / 864e5);

/** What's left in one block, and the next concrete step. */
export function blockWork(lb, p = {}) {
  if (blockDone(p, lb)) return null;
  const scenes = lb.story?.scenes?.length || 0;
  const left = Math.max(0, scenes - (p.storyDone ? scenes : p.storyStep || 0));
  const minutes = (p.storyStep ? 0 : MIN.read) + left * MIN.scene + (p.examPassed ? 0 : MIN.exam) + (needsSecure(lb) && !p.mathSecure ? MIN.secure : 0);
  let step;
  if (!p.storyDone) step = { kind: 'story', label: p.storyStep ? `Continue the story (${left} scene${left === 1 ? '' : 's'} left)` : 'Start the story', href: `#/story/${lb.id}`, min: (p.storyStep ? 0 : MIN.read) + left * MIN.scene };
  else if (!p.examPassed) step = { kind: 'exam', label: 'Take the block exam', href: `#/exam/lb/${lb.id}`, min: MIN.exam };
  else step = { kind: 'secure', label: 'Exercise trainer: 3 in a row', href: `#/play/${lb.id}/drill`, min: MIN.secure };
  return { minutes, step };
}

/**
 * @returns {
 *   ready, reason,                      ready = dates set and Matura configured
 *   parts: [{ part, examDate, deadline, daysLeft, studyDaysLeft, minutes, perDay }],
 *   subjects: [{ subject, st, part, minutes, blocksLeft, newBlocks, openLz, next, urgency, deadline }],
 *   total: { minutes, blocksLeft, newBlocks, perDay, perWeek, blocksPerWeek },
 *   today: { target, done, tasks: [{ subject, label, href, min, kind }] },
 *   pace: { avgPerDay, status, finishDate }
 * }
 */
export async function computePlan({ config, subjects, prog, activity }) {
  const settings = await getPlanSettings();
  if (!config.configured) return { ready: false, reason: 'setup', settings };
  const examDate = { 1: config.dates?.part1 || config.dates?.part2, 2: config.dates?.part2 || config.dates?.part1 };
  if (!examDate[1] && !examDate[2]) return { ready: false, reason: 'dates', settings };

  const today = day0();
  const studyShare = Math.min(7, Math.max(1, settings.studyDays)) / 7;
  const partInfo = {};
  for (const part of [1, 2]) {
    const exam = new Date(`${examDate[part]}T00:00:00`);
    const deadline = addDays(exam, -settings.bufferDays);
    const daysLeft = daysBetween(today, deadline); // today counts as a study day if > 0
    partInfo[part] = { part, examDate: exam, deadline, daysLeft, studyDaysLeft: Math.max(0, Math.round(daysLeft * studyShare)), minutes: 0 };
  }

  const out = [];
  for (const subject of subjects) {
    let st;
    try { st = await subjectState(subject, prog); } catch { continue; }
    // Work through material in the order you added it, blocks in their topic order.
    const blocks = [...st.blocks].sort((a, b) => {
      const ta = st.topics.find((t) => t.id === a.topicId)?.createdAt || 0;
      const tb = st.topics.find((t) => t.id === b.topicId)?.createdAt || 0;
      return ta - tb || a.order - b.order;
    });
    let minutes = 0, blocksLeft = 0, next = null;
    for (const b of blocks) {
      const w = blockWork(b, prog.get(b.id));
      if (!w) continue;
      minutes += w.minutes; blocksLeft++;
      if (!next) next = { ...w.step, block: b };
    }
    // Lernziele without material: estimate the blocks still to be created.
    const openLz = st.missing + st.partial;
    const tagged = st.blocks.filter((b) => b.lernziele?.length);
    const lzPerBlock = tagged.length ? Math.max(1, tagged.reduce((s, b) => s + b.lernziele.length, 0) / tagged.length) : 3;
    const newBlocks = Math.ceil(openLz / lzPerBlock);
    minutes += newBlocks * MIN.newBlock;
    const pi = partInfo[subject.part];
    pi.minutes += minutes;
    out.push({ subject, st, part: subject.part, minutes, blocksLeft, newBlocks, openLz, next, deadline: pi.deadline, urgency: minutes / Math.max(1, pi.studyDaysLeft) });
  }

  // Per day: each Teilprüfung spreads its own remaining work over its own study days.
  const parts = [1, 2].map((p) => ({ ...partInfo[p], perDay: partInfo[p].studyDaysLeft > 0 ? partInfo[p].minutes / partInfo[p].studyDaysLeft : (partInfo[p].minutes ? Infinity : 0) }));
  const perDay = parts.reduce((s, p) => s + (p.daysLeft > 0 ? p.perDay : 0), 0);
  const total = {
    minutes: out.reduce((s, x) => s + x.minutes, 0),
    blocksLeft: out.reduce((s, x) => s + x.blocksLeft, 0),
    newBlocks: out.reduce((s, x) => s + x.newBlocks, 0),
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

  return { ready: true, settings, parts, subjects: out, total, today: { target, done, tasks }, pace: { avgPerDay, status, finishDate }, overdue };
}

export const fmtMin = (m) => {
  if (!Number.isFinite(m)) return '—';
  m = Math.round(m);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`;
};
