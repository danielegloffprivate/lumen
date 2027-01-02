// Study plan: how much to do per day/week so that every learning block is complete
// `bufferDays` (default 10) before your exam — per Teilprüfung, since they have different dates.
//
// Workload in minutes (see estimate.js):
//   blocks — estimated from their content and difficulty, minus what you've done, plus the share of the day that
//     repetition really takes (rhythm.js; measured on your last weeks);
//   Lernziele without blocks — the course map's estimate (same method, from the ready-made pack),
//     else Claude's per-Lernziel estimate from your uploads;
//   both × your speed in that subject, measured once a day on the blocks you finished.
//
// What the day asks for (dayGoal): only work the Mega Story can give, spread over the study days left, plus a small
// reserve, and never more than MAX_DAY. It is worked out once a day and moves by at most 10 % from one day to the next;
// after a longer break it grows back over a few days, and after a Teilprüfung it follows at once. When the blocks don't fit
// before the exam even with full days, the plan says so (total.short) and the most important ones come first (coreFirst). Lernziele without material are listed
// apart (gap…), they never make the day longer.
// When less is left to learn than on the first day (blocks finished early, the last weeks, after the first Teilprüfung), the
// day keeps the length it began with as long as repetition is waiting (withRepeat): questions and blocks that are due, and in
// the last FINAL_DAYS before an exam its subjects' blocks once more. When nothing waits, the day is as short as it needs.
// A Teilprüfung that is over drops out of the plan; in the last days before it, its open work is spread up to the exam.
import { handsOnFor } from '../core/registry.js';
import { db, onAnyChange } from '../core/db.js';
import { needsSecure, dayKey, addDays, dateKey, DAY_STARTS, getTopics, getAiSources, progressMap, getActivity } from '../core/store.js';
import { getMem, isMissed, countWaiting } from '../core/memory.js';
import { missedKinds } from '../core/drafts.js';
import { subjectState, loadMatura, complete, hasStory, hasExam, isEmpty } from './model.js';
import { orderBlocks, coreFirst, waitsFor, neededBlocks, getCourses } from './course.js';
import { finishedBlocks } from './choose.js';
import { blockParts, MAP_REVISION, QUESTION_MIN, getSpeed, pathOrAgain } from './estimate.js';
import { getRhythm, applyOrder, repeatShare, repeatFactor, DEFAULTS, FINAL_DAYS } from './rhythm.js';
import { RETRY_DAYS } from './structure.js';
import { courseFile, readyIndex, wantedLernziele } from './readymade.js';

export const DEFAULT_PLAN = { bufferDays: 10, studyDays: 6 };
export const RESERVE = 1.1;   // "enough for the day, and a bit more"
export const MAX_DAY = 300;   // minutes; more than this is no plan
const MAX_CHANGE = 0.1;       // from one study day to the next
const BREAK_DAYS = 4;         // this long without studying, and the first days back are smaller
const RAMP = [0.5, 0.6, 0.7, 0.8, 0.9]; // the first study days back
const MISSED_MIN = 0.6;       // per question in the round on the missed ones
const REVIEW_MIN = 3;         // per block that is due for a review

export async function getPlanSettings() { return { ...DEFAULT_PLAN, ...((await db.get('kv', 'plan'))?.value || {}) }; }
export const setPlanSettings = (v) => db.put('kv', { key: 'plan', value: v });

const daysBetween = (a, b) => Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 864e5);
const dateOf = (key) => new Date(`${key}T00:00:00`);

export const DEFAULT_LZ_MIN = 20; // per Lernziel, only until Claude has estimated the subject

/** Scenes already replayed after a failed exam (null: no replay). Like any story it goes on where you stopped. */
export const replayStep = (mega, id) => mega?.replay?.[id] ?? null;

/**
 * What's left in one block, and the next concrete step.
 * `again`: scenes already replayed, if you chose to replay the story before the next exam try (see mega.js).
 * `failed`: { until, today, missed } after a failed exam: no second try before the study day `until` (today: it isn't here yet), then first a round on what you missed.
 * `minutes` (for the plan) includes repetition and your speed; a step's `min` is just that step at your speed.
 * `fixed`: the part of the minutes that is the story, exams and exercises; the rest is repetition (see rhythm.js).
 */
export function blockWork(lb, p = {}, speed = 1, again = null, rhythm = DEFAULTS, failed = null) {
  if (isEmpty(lb) || complete(p, lb)) return null;
  const scenes = lb.story?.scenes?.length || 0;
  const told = p.storyDone || !hasStory(lb);
  const passed = p.examPassed || !hasExam(lb);
  const replay = again != null && p.storyDone && !p.examPassed && again < scenes;
  const left = Math.max(0, scenes - (replay ? again : told ? scenes : p.storyStep || 0));
  const secure = needsSecure(lb) && !p.mathSecure;
  const part = blockParts(lb, rhythm.practice);
  const storyMin = scenes ? part.story * (left / scenes) * speed : 0;
  const examMin = part.exam * speed;
  const secureMin = part.secure * speed;
  const inScenes = scenes ? part.practice * (left / scenes) * speed : 0; // practice tasks: repetition already
  const fixed = Math.max(0, storyMin - inScenes) + (passed ? 0 : examMin) + (secure ? secureMin : 0);
  // Between story and exam: one of the hands-on exercises, once per block.
  const hands = p.examPassed ? [] : handsOnFor(lb, p);
  const practice = hands.length && !hands.some((g) => p.plays?.[g.id]) ? hands[0] : null;
  const practiceMin = practice ? practice.minutes * speed : 0;
  const minutes = (fixed + inScenes + practiceMin) * repeatFactor(rhythm);
  const r = (m) => Math.max(2, Math.round(m));
  const more = `${left} scene${left === 1 ? '' : 's'} left`;
  // open: a story you started: the Mega Story finishes it before anything else. rest: not again today.
  let step;
  if (!told) {
    const from = p.storyStep || 0;
    step = { kind: 'story', open: from > 0 || !!p.restartedAt, scene: from, label: from ? `Continue the story (${more})` : p.restartedAt ? 'Start the story again' : 'Start the story', href: `#/story/${lb.id}`, min: r(storyMin) };
  } else if (replay) {
    step = { kind: 'story', open: again > 0, scene: again, label: again ? `Continue the story again (${more})` : 'Play the story again', href: `#/story/${lb.id}`, min: r(storyMin) };
  } else if (practice) step = { kind: 'practice', label: `Exercise: ${practice.name}`, href: `#/play/${lb.id}/${practice.id}`, min: r(practiceMin) };
  else if (!passed && failed?.missed) {
    const n = Math.min(10, failed.missed);
    step = { kind: 'repair', label: `Your ${n === 1 ? 'mistake' : `${n} mistakes`} from the last try`, href: `#/play/${lb.id}/repair`, min: r(n * MISSED_MIN) };
  } else if (!passed) step = { kind: 'exam', label: 'Take the block exam', href: `#/exam/lb/${lb.id}`, min: r(examMin) };
  else step = { kind: 'secure', label: 'Exercise trainer: 3 in a row', href: `#/play/${lb.id}/drill`, min: r(secureMin) };
  if (failed?.today) step.rest = true;
  if (failed && !failed.today) step.retry = true;
  return { minutes, fixed: fixed + practiceMin, step };
}

/**
 * What's left in a subject's blocks (in learning order).
 * mega: the story's state (skipped blocks, replays). failed: Map block id → see blockWork.
 * begun: the next steps of the blocks you started, the latest first; ready: those of the untouched ones, in order.
 * A block that waits for its next exam try or was skipped is in neither. isOpen: see opener; waiting: untouched blocks that
 * aren't open yet. next: what the subject goes on with.
 */
export function subjectWork(blocks, prog, pace, mega, rhythm, now = Date.now(), failed = null, isOpen = null) {
  let minutes = 0, fixed = 0, blocksLeft = 0, skipped = null;
  const begun = [], ready = [], waiting = [];
  for (const b of blocks) {
    const p = prog.get(b.id);
    const w = blockWork(b, p, pace, replayStep(mega, b.id), rhythm, failed?.get(b.id));
    if (!w) continue;
    minutes += w.minutes; fixed += w.fixed; blocksLeft++;
    if (w.step.rest) continue; // its exam was failed lately: another day is soon enough
    const step = { ...w.step, block: b };
    if (mega?.deferred?.[b.id] > now) { skipped ||= step; continue; } // "Skip for now"
    if (step.open || p?.storyDone || p?.examAttempts) begun.push({ ...step, at: Math.max(p?.storyAt || 0, p?.lastPlayed || 0, p?.restartedAt || 0) });
    else (!isOpen || isOpen(b.id) ? ready : waiting).push(step);
  }
  begun.sort((a, b) => b.at - a.at);
  // When everything left is skipped or waits, that one after all.
  return { minutes, fixed, blocksLeft, begun, ready, waiting, next: begun[0] || ready[0] || skipped || waiting[0] };
}
/** (block id) => did the other subjects teach what it needs? null: nothing to ask, e.g. because your own order wins. waits: see waitsFor. */
export const opener = (waits, prog, ownOrder) => (ownOrder?.length || !waits.size ? null : (id) => [...waits.get(id) || []].every((n) => prog.get(n)?.storyDone));

/** Claude's estimates per Lernziel: { slot: { lzId: { minutes, difficulty } } }. */
export async function getLzEstimates(slots) {
  const rows = await Promise.all(slots.map((slot) => db.get('kv', `lzEstimates:${slot}`)));
  return Object.fromEntries(slots.map((slot, i) => [slot, rows[i]?.value || {}]));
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

/** Both Teilprüfungen on `today` (a calendar date): how many days there are to spread their work over. */
export function examParts(config, settings, today = dateKey()) {
  const { part1, part2 } = config.dates || {};
  const share = Math.min(7, Math.max(1, settings.studyDays)) / 7;
  return [part1 || part2, part2 || part1].map((exam, i) => {
    const deadline = addDays(exam, -settings.bufferDays);
    const toExam = daysBetween(today, exam), toDeadline = daysBetween(today, deadline);
    // Just before the deadline, and after it, the open work may run into the days kept free before the exam.
    const daysLeft = Math.max(0, toDeadline, Math.min(toExam, settings.bufferDays));
    const over = toExam <= 0;
    return {
      part: i + 1, exam, examDate: dateOf(exam), deadline: dateOf(deadline), over, inBuffer: !over && toDeadline <= 0,
      daysLeft, toExam, final: !over && toExam <= FINAL_DAYS, finalFrom: new Date(`${addDays(exam, -FINAL_DAYS)}T00:00:00`).setHours(DAY_STARTS),
      studyDaysLeft: over ? 0 : Math.max(1, Math.round(daysLeft * share)), minutes: 0, perDay: 0,
    };
  });
}

/** The last failed exam of each block: Map block id → { at, day, n, repaired } (n: failed tries in a row, repaired: you did the round on the missed ones). */
export function failedExams(activity, prog) {
  const out = new Map();
  for (const a of activity) {
    if (!a.blockId) continue;
    if (a.type === 'restart') out.delete(a.blockId);
    if (a.type === 'exam') { if (a.passed === false && !prog.get(a.blockId)?.examPassed) out.set(a.blockId, { at: a.at, day: a.day, n: (out.get(a.blockId)?.n || 0) + 1, repaired: false }); else out.delete(a.blockId); }
    if (a.type === 'game' && a.game === 'repair' && out.has(a.blockId)) out.get(a.blockId).repaired = true;
  }
  // Restarted, and its story isn't done yet: a try handed in since then was begun before the restart.
  for (const id of [...out.keys()]) { const p = prog.get(id); if (p?.restartedAt && !p.storyDone) out.delete(id); }
  return out;
}
async function openFails(activity, prog) {
  const today = dayKey(), out = new Map();
  await Promise.all([...failedExams(activity, prog)].map(async ([id, f]) => {
    const missed = f.repaired ? 0 : Object.entries((await getMem(id)).items).filter(([k, s]) => !k.startsWith('s:') && isMissed(s)).length + (await missedKinds(id)).length;
    const until = addDays(f.day, RETRY_DAYS[Math.min(f.n, RETRY_DAYS.length) - 1]);
    out.set(id, { until, today: today < until, missed });
  }));
  return out;
}

/** On the first study days after a break (see restart) the day grows back: 0.5 … 0.9, then 1. ahead: study days from today. */
export const easyShare = (back, ahead = 0) => (back && RAMP[back.day - 1 + ahead]) || 1;

/** The last longer break: { away: days off, day: 1 on the first study day back, since } or null. days: study days, sorted. */
export function restart(days, today) {
  const list = [...days.filter((d) => d < today), today];
  for (let k = list.length - 1; k > 0 && k >= list.length - 7; k--) {
    const away = daysBetween(list[k - 1], list[k]) - 1;
    if (away >= BREAK_DAYS) return { away, day: list.length - k, since: list[k] };
  }
  return null;
}

/**
 * How long the day has to be. learn: minutes for the blocks left (their usual share of repetition included); base: the
 * length the days began with; waiting: minutes of repetition that wait; last: those a day needs before the next exam.
 */
export const withRepeat = ({ learn, base, waiting, last = 0 }) => Math.min(MAX_DAY,
  learn < base ? Math.max(learn, Math.min(base, learn + waiting)) : learn + last);

/** The blocks to repeat once more before the next exam: [{ lb, since }] (see core/memory.js). */
export const finalBlocks = (subjects) => subjects.filter((x) => x.final).flatMap((x) => x.st.blocks.map((lb) => ({ lb, since: x.finalFrom })));

// Minutes of repetition that wait now: { all, last }, last = only the last round before an exam.
async function waitingFor(subjects, { prog, mega, rhythm }) {
  const open = subjects.filter((x) => !x.over), only = new Set(open.flatMap((x) => x.st.blocks.map((b) => b.id))), final = finalBlocks(open);
  const { all, last } = rhythm.echoes ? await countWaiting({ only, final }) : { all: 0, last: 0 };
  const due = rhythm.review ? finishedBlocks({ plan: { subjects: open }, prog, mega: mega || {}, now: Date.now(), allowed: () => true }).filter((e) => e.over >= 1).length : 0;
  return { all: all * QUESTION_MIN + due * REVIEW_MIN, last: last * QUESTION_MIN };
}

/**
 * The minutes the plan asks for today. raw: the exact share of the open work; stored: what was saved last time
 * ({ day, sig, goal }); sig: dates, subjects and settings: when those change, the goal follows at once.
 */
export function dayGoal({ raw, stored, sig, today }) {
  const known = stored?.sig === sig ? stored : null;
  if (known?.day === today) return known;
  const asked = Object.entries({ ...(stored?.asked || {}) }).filter(([d]) => d >= addDays(today, -14));
  const before = known?.goal || 0;
  const goal = Math.min(MAX_DAY, before ? Math.min(before * (1 + MAX_CHANGE), Math.max(before * (1 - MAX_CHANGE), raw)) : raw);
  return { day: today, sig, goal, before: before || null, raw, asked: Object.fromEntries(asked) };
}

/**
 * How it goes, judged only by days that are over (today can only help), by what the plan asked for on them, and with
 * your days off. Days before a longer break don't count any more.
 */
export function paceOf({ perDay, asked = {}, target, studyDays, today, back = null }) {
  const since = back?.since || '';
  const from = [...perDay.keys()].filter((d) => d >= addDays(today, -7) && d >= since).sort()[0] || today;
  const min = (a, b) => [...perDay].filter(([d]) => d >= a && d < b).reduce((s, [, m]) => s + m, 0);
  const avgPerDay = min(addDays(today, -6), addDays(today, 1)) / 7;
  const active = [...perDay].filter(([d, m]) => d >= from && d <= today && m > 0).length;
  if (active < 3) return { avgPerDay, status: back ? 'restart' : 'start' };
  const past = Math.max(1, Math.floor((daysBetween(from, today) * studyDays) / 7));
  const wanted = Object.entries(asked).filter(([d]) => d >= from && d < today).map(([, m]) => m);
  const each = (wanted.length ? wanted.reduce((s, m) => s + m, 0) / wanted.length : target) / RESERVE;
  const did = min(from, today), now = perDay.get(today) || 0;
  const ratio = each ? Math.max(did / (each * past), (did + now) / (each * (past + 1))) : 1;
  return { avgPerDay, status: ratio >= 0.85 ? 'on-track' : ratio >= 0.6 ? 'slightly-behind' : 'behind' };
}

// Minutes for the Lernziele without blocks: `coming`: a ready-made pack is switched on and loads by itself;
// `gap`: nothing to play until there is material. Estimates: the shipped course map, else Claude's from your uploads,
// else the average of those. Each subject only learns from its own ratings.
async function openWork({ subject, st }, { estimates, packs, aiCfg, pace, rhythm }) {
  const est = { ...(estimates[subject.slot] || {}) };
  for (const [id, c] of Object.entries((await courseFile(subject.optionId).catch(() => null))?.lz || {})) if (c.minutes > 0) est[id] = c;
  const known = Object.values(est).filter((e) => e.minutes > 0);
  const fallback = known.length ? known.reduce((s, e) => s + e.minutes, 0) / known.length : DEFAULT_LZ_MIN;
  const ready = packs[subject.optionId] || {};
  const loads = new Set(wantedLernziele(subject, st, aiCfg).filter((lz) => lz.id in ready).map((lz) => lz.id));
  const out = { coming: 0, comingLz: 0, gap: 0, gapLz: 0, readyLz: 0, estimated: 0 };
  for (const lz of st.items) {
    if (lz.status === 'covered') continue;
    if (est[lz.id]?.minutes) out.estimated++;
    // The estimates have some revision in them; what counts here is the share it really takes.
    const min = ((est[lz.id]?.minutes || fallback) * (lz.status === 'partial' ? 0.5 : 1) * pace * repeatFactor(rhythm)) / MAP_REVISION;
    if (loads.has(lz.id)) { out.coming += min; out.comingLz++; } else { out.gap += min; out.gapLz++; if (lz.id in ready) out.readyLz++; }
  }
  return out;
}

async function planSubject(state, cx) {
  const { subject, st } = state;
  const { speed, rhythm, prog, mega, failed, courses, parts, waits, needed } = cx;
  const part = parts[subject.part - 1];
  const pace = speed.subjects[subject.slot]?.factor || speed.global || 1;
  // Learning order: easiest first, but never before the blocks it builds on (course.js). Your own order wins.
  // What another subject waits for comes before the rest, and what opens the most of it first.
  const byLevel = orderBlocks(st.blocks, st.topics, courses[subject.slot]), first = neededBlocks(st.blocks, courses[subject.slot], needed);
  const usual = first.size ? [...coreFirst(byLevel.filter((b) => first.has(b.id)), courses[subject.slot], () => 'new', [...waits.values()]), ...byLevel.filter((b) => !first.has(b.id))] : byLevel;
  const blocks = applyOrder(usual, rhythm.order[subject.slot]);
  const base = { subject, st, part: subject.part, over: part.over, final: part.final, finalFrom: part.finalFrom, blocks, usual, needed: first, pace, deadline: part.deadline, studyDays: Math.max(1, part.studyDaysLeft) };
  if (part.over) {
    return { ...base, minutes: 0, playMinutes: 0, fixed: 0, openMinutes: 0, comingMinutes: 0, gapMinutes: 0, blocksLeft: 0, newBlocks: 0, openLz: 0, gapLz: 0, readyLz: 0, estimated: 0, next: null, begun: [], ready: [], waiting: [], urgency: 0 };
  }
  const work = subjectWork(blocks, prog, pace, mega, rhythm, Date.now(), failed, opener(waits, prog, rhythm.order[subject.slot]));
  const open = await openWork(state, { ...cx, pace });
  const openLz = st.missing + st.partial, openMinutes = open.coming + open.gap;
  const tagged = st.blocks.filter((b) => b.lernziele?.length);
  const lzPerBlock = tagged.length ? Math.max(1, tagged.reduce((s, b) => s + b.lernziele.length, 0) / tagged.length) : 3;
  const playMinutes = work.minutes + open.coming;
  return {
    ...base,
    minutes: work.minutes + openMinutes, playMinutes, openMinutes, comingMinutes: open.coming, gapMinutes: open.gap,
    fixed: work.fixed + open.coming / repeatFactor(rhythm),
    blocksLeft: work.blocksLeft, newBlocks: Math.ceil(openLz / lzPerBlock), openLz, gapLz: open.gapLz, readyLz: open.readyLz, estimated: open.estimated,
    next: work.next, begun: work.begun, ready: work.ready, waiting: work.waiting, urgency: playMinutes / base.studyDays,
  };
}

/**
 * states: plan.states of an earlier call, to work the plan out again without reading all blocks.
 * @returns {
 *   waits        Map block id → blocks of other subjects that teach what it needs (course.js)
 *   ready, reason        'setup' | 'dates' | 'past' (both exams are over)
 *   parts: [{ part, examDate, deadline, over, inBuffer, daysLeft, studyDaysLeft, minutes, perDay }],
 *   subjects: [{ subject, st, part, over, blocks, blocksLeft, next, begun, ready, waiting, needed (ids other subjects wait for), urgency, pace, …
 *       minutes                      all open work; of it
 *       playMinutes                  what the Mega Story can give (blocks here, and packs that are loading: comingMinutes)
 *       gapMinutes, gapLz            Lernziele without material; readyLz of them only need their switch }],
 *   total: the same sums, perDay (what a day asks for, reserve included), needPerDay (the exact share, also when it is more than MAX_DAY), perWeek, blocksPerWeek,
 *          short (minutes that don't fit before the exam even with full days; 0 = all fits),
 *   today: { target, done, path (minutes of learning, when the rest of the day is for repetition; else null), change: { from, to, why } | null, restart: { away, day } | null },
 *   pace: { avgPerDay, status, finishDate, catchUp }     status: done, start, restart, on-track, slightly-behind, behind
 *   allDone: every block you have is complete · log: what you studied lately, for choosing the next step
 * }
 */
export async function computePlan({ config, subjects, prog, activity, states: loaded = null }) {
  const settings = await getPlanSettings();
  if (!config.configured) return { ready: false, reason: 'setup', settings };
  if (!config.dates?.part1 && !config.dates?.part2) return { ready: false, reason: 'dates', settings };
  const parts = examParts(config, settings);
  if (parts.every((p) => p.over)) return { ready: false, reason: 'past', settings, parts };

  const today = dayKey();
  const slots = subjects.map((s) => s.slot);
  const [mine, estimates, courses, megaRow, rhythm, packs, aiCfg, storedDay] = await Promise.all([
    maturaOnly(activity), getLzEstimates(slots), getCourses(slots), db.get('kv', 'mega'), getRhythm(), readyIndex(), getAiSources(), db.get('kv', 'dayGoal'),
  ]);
  const states = loaded || (await Promise.all(subjects.map(async (subject) => {
    try { return { subject, st: await subjectState(subject, prog) }; } catch { return null; } // Lernziele not on this device yet
  }))).filter(Boolean);
  const [speed, failed] = await Promise.all([
    getSpeed(states.map(({ subject, st }) => ({ slot: subject.slot, blocks: st.blocks })), prog, mine, repeatShare(rhythm)), openFails(mine, prog),
  ]);
  rhythm.share = repeatShare(rhythm) + (speed.repeat || 0); // of the day; what the plan counts with
  const waits = waitsFor(states.filter(({ subject }) => !parts[subject.part - 1].over).map(({ subject, st }) => ({ slot: subject.slot, blocks: st.blocks })), courses);
  const needed = new Set([...waits.values()].flatMap((ids) => [...ids]));
  const cx = { speed, rhythm, prog, mega: megaRow?.value, failed, courses, parts, estimates, packs, aiCfg, waits, needed };
  const out = await Promise.all(states.map((s) => planSubject(s, cx)));

  const sum = (key) => out.reduce((s, x) => s + x[key], 0);
  const perDay = new Map(); // study day → minutes
  for (const a of mine) if (a.type !== 'restart') perDay.set(a.day, (perDay.get(a.day) || 0) + a.ms / 60000);
  const done = perDay.get(today) || 0;
  const playMinutes = sum('playMinutes');
  // Each Teilprüfung spreads its own work over its own study days. What you did today already belongs to today.
  let need = 0;
  for (const p of parts) {
    p.minutes = out.filter((x) => x.part === p.part).reduce((s, x) => s + x.playMinutes, 0);
    p.perDay = p.studyDaysLeft ? p.minutes / p.studyDaysLeft : 0;
    if (playMinutes && p.studyDaysLeft) need += (p.minutes + (done * p.minutes) / playMinutes) / p.studyDaysLeft;
  }
  const short = shortOf(parts, settings, playMinutes ? 1 + done / playMinutes : 1);
  if (short) {
    const waiting = out.flatMap((x) => x.waiting.map((s) => waits.get(s.block.id)));
    for (const x of out) {
      if (x.over || rhythm.order[x.subject.slot]?.length) continue; // your own order wins
      const state = (b) => { const p = prog.get(b.id); return complete(p || {}, b) ? 'done' : p?.storyStep || p?.storyDone ? 'begun' : 'new'; };
      x.blocks = x.usual = coreFirst(x.usual, courses[x.subject.slot], state, waiting);
      const w = subjectWork(x.blocks, prog, x.pace, cx.mega, rhythm, Date.now(), failed, opener(waits, prog));
      Object.assign(x, { next: w.next, begun: w.begun, ready: w.ready, waiting: w.waiting });
    }
  }
  const on = states.map(({ subject: s }) => [s.optionId, s.extended ? 1 : 0, +!!aiCfg[s.slot]?.all, Object.values(aiCfg[s.slot]?.lz || {}).filter(Boolean).length]);
  const own = states.reduce((n, { st }) => n + st.blocks.filter((b) => !String(b.id).startsWith('rm-')).length, 0);
  const sig = JSON.stringify([config.dates.part1, config.dates.part2, parts.map((x) => x.over), settings.bufferDays, settings.studyDays, on, own, repeatShare(rhythm).toFixed(3), rhythm.practice]);
  const steady = JSON.stringify([config.dates.part1, config.dates.part2, settings.bufferDays, settings.studyDays, on, own]);
  const day = await goalToday();
  // How long the days began: kept while dates, subjects and study days stay the same.
  async function goalToday() {
    const old = storedDay?.value, learn = Math.min(MAX_DAY, need * RESERVE);
    if (old?.sig === sig && old.day === today && old.learn != null) return old;
    const base = old?.steady === steady ? old.base : old && !old.steady && old.sig === sig ? Math.min(MAX_DAY, Math.max(old.goal, learn)) : learn;
    const near = parts.filter((p) => p.final), week = Math.min(7, Math.max(1, settings.studyDays)) / 7;
    const waiting = learn < base || near.length ? await waitingFor(out, cx) : { all: 0, last: 0 };
    const last = near.length ? waiting.last / Math.max(1, Math.round(near[0].toExam * week)) : 0;
    const raw = withRepeat({ learn, base, waiting: waiting.all, last });
    return { ...dayGoal({ raw, stored: old, sig, today }), learn, base, steady };
  }
  const back = restart([...perDay.keys()].sort(), today);
  const easy = easyShare(back) < 1;
  const full = easy ? Math.max(20, day.goal * easyShare(back)) : day.goal;
  // Never more than what is left to do.
  const toLearn = done + playMinutes * RESERVE;
  const waiting = full > toLearn ? (await waitingFor(out, cx)).all : 0;
  const target = playMinutes || waiting ? Math.ceil(Math.min(full, toLearn + waiting)) : 0;
  const held = day.learn < day.base && day.goal > day.learn + 1; // part of the day is for repetition
  if (day !== storedDay?.value && target) {
    await db.put('kv', { key: 'dayGoal', value: { ...day, speed: speed.global, speedWas: storedDay?.value?.speed ?? null, asked: { ...day.asked, [today]: Math.ceil(full) } } });
  }

  const total = {
    minutes: sum('minutes'), playMinutes, fixed: sum('fixed'), // fixed: story, exams, exercises; the rest is repetition
    blocksLeft: sum('blocksLeft'), newBlocks: sum('newBlocks'),
    openMinutes: sum('openMinutes'), openLz: sum('openLz'), estimatedLz: sum('estimated'),
    gapMinutes: sum('gapMinutes'), gapLz: sum('gapLz'), readyLz: sum('readyLz'),
    perDay: day.goal, needPerDay: need * RESERVE, short,
    learnShare: held ? day.learn / day.goal : 1, // of the day; the rest is for repetition that waits
    perWeek: (held ? day.learn : day.goal) * settings.studyDays, // for the blocks
  };
  total.blocksPerWeek = playMinutes ? (total.blocksLeft * total.perWeek) / playMinutes : 0;
  const allDone = out.every((x) => !x.blocksLeft) && out.some((x) => !x.over && x.st.blocks.length);

  const pace = playMinutes ? paceOf({ perDay, asked: day.asked, target: day.goal, studyDays: settings.studyDays, today, back })
    : { avgPerDay: 0, status: 'done' };
  pace.finishDate = pace.avgPerDay > 0 ? dateOf(addDays(today, Math.min(3650, Math.ceil(playMinutes / pace.avgPerDay)))) : null;
  pace.catchUp = Math.max(0, Math.round(day.raw - day.goal)); // minutes a day still to come, because the goal grows slowly

  return {
    ready: true, settings, parts, waits, subjects: out, total, allDone, pace, speed, rhythm, states, failed, mega: cx.mega,
    today: { target, done, path: held ? day.learn * (1 - rhythm.share) * easyShare(back) : null, change: changeOf(day.speedWas === undefined ? { ...day, speedWas: storedDay?.value?.speed } : day, speed.global), restart: easy ? back : null },
    log: recentLog(mine, states),
  };
}

/** Minutes that don't fit before the exams even if every study day until then is as long as a day may be. */
export function shortOf(parts, settings, today = 1) {
  const week = Math.min(7, Math.max(1, settings.studyDays)) / 7;
  let sum = 0, short = 0;
  for (const p of parts.filter((x) => !x.over).sort((a, b) => a.examDate - b.examDate)) {
    sum += p.minutes * today;
    const days = Math.max(1, Math.round(daysBetween(dateKey(), p.exam) * week));
    short = Math.max(short, sum - days * MAX_DAY);
  }
  return Math.round(short);
}

// The goal moved by more than a few minutes since the last study day. why: 'pace' (your speed), 'more' or 'less' (to do per day).
function changeOf(day, speed) {
  if (!day.before || Math.abs(day.goal / day.before - 1) < 0.05) return null;
  const by = day.speedWas ? speed - day.speedWas : 0;
  const up = day.goal > day.before;
  return { from: Math.round(day.before), to: Math.round(day.goal), why: Math.abs(by) > 0.02 && by > 0 === up ? 'pace' : up ? 'more' : 'less' };
}

/** What you did in the last five weeks, by subject: [{ at, day, min, slot, type, kind, blockId }], oldest first. kind: see pathOrAgain;
    step: a repetition as a step of its own; round: questions between two blocks. */
function recentLog(activity, states) {
  const slotOf = new Map(states.flatMap(({ subject, st }) => st.topics.map((t) => [t.id, subject.slot])));
  const from = addDays(dayKey(), -35);
  const kinds = pathOrAgain(activity);
  return activity.map((a, k) => ({ a, kind: kinds[k] })).filter(({ a }) => a.day >= from && a.type !== 'restart')
    .map(({ a, kind }) => ({ kind, at: a.at, day: a.day, min: a.ms / 60000, slot: a.subject || slotOf.get(a.topicId) || null, type: a.type, blockId: a.blockId || null, round: !!a.round,
      step: kind === 'again' && (a.type.startsWith('oral') || (a.type.startsWith('game') && a.game !== 'repair')) }));
}

/* One plan for all screens: worked out again only after something was saved, or on a new study day. */
let shared = null;
const isOwnNote = (c) => c.store === 'kv' && ['speed', 'dayGoal'].includes(c.key); // these don't make it outdated
onAnyChange((changes) => { if (!changes?.every(isOwnNote)) shared = null; });
/** { config, subjects, prog, activity, plan }: Home and the Mega Story ask for it one after the other and pay only once. */
export function loadPlan() {
  const day = dayKey();
  if (shared?.day === day) return shared.promise;
  const promise = (async () => {
    const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
    return { config, subjects, prog, activity, plan: await computePlan({ config, subjects, prog, activity }) };
  })();
  const mine = shared = { day, promise };
  promise.catch(() => { if (shared === mine) shared = null; });
  return promise;
}

export const fmtMin = (m) => {
  if (!Number.isFinite(m)) return '—';
  m = Math.round(m);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`;
};
