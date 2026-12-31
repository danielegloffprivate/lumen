// Mega Story: one campaign through all Matura subjects. You never choose — Lumen does.
//
// One EPISODE per study day: it lasts until today's goal from the study plan is reached (plan.js, dayGoal). The day is
// shown in LEGS of about 30 to 45 minutes. An episode is a chain of short STEPS (choose.js picks them):
//  • a story you started is finished first, also the next day (it keeps its scenes and opens with a few questions),
//  • otherwise the subject that is furthest behind on the time it needs; the last one steps back, after about
//    40 minutes in a row for sure, and every subject with material keeps coming back,
//  • now and then a repetition: a finished block (after 3 days, then 6, 12, 24, 30; a bad result brings it back sooner),
//    "Teach it back" or an oral exam question. Never inside a story, never as the first step of a day; rhythm.js: how often,
//    and a good third of the day (more with time left over or shortly before an exam; mistakes always come back),
//  • a failed exam comes back on the next study day, after a round on the questions you missed (repair.js) and, if you
//    chose that, after the story. A block you are stuck on can be skipped for DEFER_DAYS days,
//  • when everything is done, short days keep it fresh.
// Between the steps come single questions that are due (core/memory.js). "5 minutes today" shrinks the day.
//
// Inside a subject, blocks come in learning order (course.js).
import { db } from '../core/db.js';
import { dayKey, addDays, getActivity, DAY_STARTS } from '../core/store.js';
import { computePlan, maturaOnly, replayStep, finalBlocks } from './plan.js';
import { getRhythm } from './rhythm.js';
import { chooseStep, learnStep, finishedBlocks, reviewGap, roomToAsk } from './choose.js';
import { dueEchoes } from '../core/memory.js';
import './repair.js';

export { STORY_SCENES_PER_EPISODE, roomToRepeat, roomToAsk, timeToRepeat } from './choose.js';
export const DEFER_DAYS = 2;   // "Skip for now": the block comes back after this
export const EXTRA = 1;        // (the plan's daily goal already includes its reserve, see plan.js)
export const MIN_EPISODE = 10; // minutes
export const MINI_EPISODE = 5; // "5 minutes today": one scene or something as short
const FRESH_EPISODE = 15;      // everything is done: a short day to keep it fresh
const LEG_MIN = 38;            // a leg of the day: about 30 to 45 minutes

// State (kv `mega`): { episode: count of daily episodes, legs: count of steps, history: recent subjects,
//          current: { date, n, goal, startDone, steps, bonus, mini, miniAt, echoAt },
//          cliff: { date, n, slot, of } — what the end of an episode announced, so the next one starts with that subject }
const blankMega = () => ({ episode: 0, legs: 0, history: [], current: null, cliff: null });
export async function getMega() {
  return { ...blankMega(), ...((await db.get('kv', 'mega'))?.value || {}) };
}
/** Change the state in one step, so nothing from another tab or the sync gets lost: fn gets the current one and returns
    the new one (or nothing, to leave it). Resolves to the new state. */
const updateMega = async (fn) => ({ ...blankMega(), ...(await db.update('kv', 'mega', (r) => {
  const value = fn({ ...blankMega(), ...r?.value });
  return value ? { key: 'mega', value } : undefined;
}))?.value });
const isToday = (m) => m.current?.date === dayKey();
const doneToday = async () => (await maturaOnly(await getActivity())).filter((a) => a.day === dayKey()).reduce((s, a) => s + (a.ms || 0), 0) / 60000;

/** The day in legs of about 30 to 45 minutes; what you studied today fills them one after the other. */
export function legsOf(total, done) {
  const n = Math.max(1, Math.round(total / LEG_MIN));
  let from = 0;
  const legs = Array.from({ length: n }, (_, k) => {
    const to = Math.round((total * (k + 1)) / n);
    const goal = to - from;
    const leg = { goal, done: Math.max(0, Math.min(goal, done - from)) };
    from = to;
    return leg;
  });
  const at = legs.findIndex((l) => l.done < l.goal);
  const cur = legs[at < 0 ? n - 1 : at];
  return { legs, leg: { n: (at < 0 ? n - 1 : at) + 1, of: n, goal: cur.goal, done: cur.done, left: Math.max(0, cur.goal - cur.done) } };
}

/**
 * Today's episode. Minutes throughout:
 *   state 'new' | 'running' | 'complete', n, steps, mini, echoAt
 *   goal, progress — since the episode began
 *   total, left    — the whole study day (also what you did before the episode) and what is left of it
 *   full, fullLeft — the normal day and what is left of it, also while the short one (mini) is on
 *   legs: [{ goal, done }], leg: { n, of, goal, done, left } — the leg you are in
 *   fresh          — everything is done: a short day to keep it fresh
 */
export async function episodeToday(plan) {
  const m = await getMega();
  const done = plan.today.done;
  const cur = isToday(m) ? m.current : null;
  const fresh = !!plan.allDone && !(plan.today.target > FRESH_EPISODE); // (more: repetition is waiting before an exam)
  const target = fresh ? FRESH_EPISODE : plan.today.target * EXTRA;
  const start = cur ? cur.startDone || 0 : done;
  if (!cur && done > 0 && done >= target) { // today's share is done outside the story: nothing left, more if you like
    const total = Math.ceil(done);
    return {
      state: 'complete', n: m.episode + 1, goal: total, bonus: false, fresh, progress: done, steps: 0, mini: false, echoAt: 0,
      total, full: total, left: 0, fullLeft: 0, ...legsOf(total, total),
    };
  }
  const bonus = !!cur?.bonus; // (older versions began an extra episode then)
  const mini = !!cur?.mini;
  const progress = Math.max(0, done - start);
  // A normal episode follows the plan as it is now, so it always matches the home screen.
  const normal = bonus ? cur.goal : Math.max(MIN_EPISODE, Math.ceil(target - start));
  const goal = mini ? Math.ceil((cur.miniAt ?? start) - start) + MINI_EPISODE : normal;
  const out = {
    state: !cur ? 'new' : progress >= goal ? 'complete' : 'running',
    n: cur ? cur.n : m.episode + 1, goal, bonus, fresh, progress, steps: cur?.steps || 0, mini, echoAt: cur?.echoAt || 0,
    total: Math.ceil(start + goal), full: Math.ceil(start + normal), left: Math.max(0, goal - progress),
    fullLeft: Math.max(0, normal - progress),
  };
  // The short day and a bonus stand on their own: one leg, counted from where they began.
  if (mini) return { ...out, ...legsOf(MINI_EPISODE, Math.max(0, done - (cur.miniAt ?? start))) };
  if (bonus) return { ...out, ...legsOf(goal, progress) };
  return { ...out, ...legsOf(out.total, done) };
}

/** Start today's episode (counts it). mini: "5 minutes today". */
export async function beginEpisode(ep, plan, { mini = false } = {}) {
  const startDone = plan.today.done;
  await updateMega((m) => ({
    ...m, episode: m.episode + 1,
    current: { date: dayKey(), n: m.episode + 1, goal: ep.goal, startDone, steps: 0, bonus: ep.bonus, mini, echoAt: 0, ...(mini ? { miniAt: startDone } : {}) },
  }));
}

/** "5 minutes today": five more minutes from now, then the day is complete. Needs a running episode (else: beginEpisode). */
export async function shrinkEpisode() {
  const miniAt = await doneToday();
  await updateMega((m) => (isToday(m) ? { ...m, current: { ...m.current, mini: true, miniAt } } : null));
}
/** Back to the normal day; everything you did so far counts. */
export async function growEpisode() {
  await updateMega((m) => {
    if (!isToday(m)) return null;
    const { miniAt, ...current } = m.current;
    return { ...m, current: { ...current, mini: false } };
  });
}

/** Small changes to today's episode (e.g. echoAt: the step after which the last questions were asked). */
export async function patchEpisode(patch) {
  await updateMega((m) => (isToday(m) ? { ...m, current: { ...m.current, ...patch } } : null));
}

/** Remember what comes next, so tomorrow starts with that subject. The same next step is saved only once a day. */
export async function saveNext({ subject, kind, block, n }) {
  const of = `${kind}|${block?.id || ''}`;
  await updateMega((x) => {
    const c = x.cliff;
    if (c?.date === dayKey() && c.n === n && c.of === of) return null;
    return { ...x, cliff: { slot: subject.slot, n, of, date: dayKey() } };
  });
}

/** The questions to ask between two steps, at most `limit`: mistakes always, anything else as long as there is room for it. */
export const questionsNow = (plan, limit = plan.rhythm.echoes) => dueEchoes({
  limit, only: new Set(plan.subjects.filter((x) => !x.over).flatMap((x) => x.st.blocks.map((b) => b.id))),
  final: finalBlocks(plan.subjects), mistakesOnly: !roomToAsk(plan, plan.rhythm.echoes),
});

/** Start one step: remembers the subject (for variety) and counts the step. */
export async function startStep(step) {
  await updateMega((m) => {
    const n = (m.legs || 0) + 1;
    const id = step.block?.id || null;
    const last = { review: 'lastReview', explain: 'lastExplain', oral: 'lastOral' }[step.kind];
    return {
      ...m, legs: n,
      open: { date: dayKey(), at: Date.now(), kind: step.kind, href: step.href, blockId: id },
      history: [...m.history, step.subject.slot].slice(-12),
      blocks: id ? [...(m.blocks || []).filter((x) => x !== id), id].slice(-12) : m.blocks || [],
      current: isToday(m) ? { ...m.current, steps: (m.current.steps || 0) + 1 } : m.current,
      ...(last ? { [last]: n } : {}),
    };
  });
}

/** "Go on" with a block you picked yourself: its next step becomes the one of the Mega Story. Resolves to its address.
    x: the subject in the plan, next: { ...the step from blockWork(), block }. */
export async function goOnWith(plan, x, next) {
  const step = learnStep({}, { ...x, next }), ep = await episodeToday(plan);
  if (ep.state === 'new') await beginEpisode(ep, plan);
  await startStep({ ...step, subject: x.subject });
  await patchEpisode({ shownAt: Date.now() });
  return step.href;
}

// A finished review moves the block's next one: 80 % and more doubles the gap, 50 to 79 % keeps it, less starts again at 3 days.
export const nextReviewLevel = (level, share) => (share >= 0.8 ? level + 1 : share >= 0.5 ? level : 0);

/**
 * A step was finished (or given up): the next tap on Mega Story brings a new one instead of reopening it.
 * result: { score, max } of the game. A review counts only now and by its result: opened and left again, it changes nothing.
 */
export async function stepDone(result = null) {
  await updateMega((m) => {
    const { open } = m;
    if (!open) return null;
    const counts = open.kind === 'review' && result?.max > 0 && (!result.blockId || result.blockId === open.blockId);
    if (!counts) return { ...m, open: null };
    const level = nextReviewLevel(m.reviewed?.[open.blockId] || 0, result.score / result.max);
    return { ...m, open: null, reviewed: { ...(m.reviewed || {}), [open.blockId]: level } };
  });
}
/** The step you left halfway today, if it can still be opened. */
export async function openStep() {
  const { open } = await getMega();
  if (open?.date !== dayKey()) return null;
  return !open.blockId || await db.get('blocks', open.blockId) ? open : null;
}

/** "Skip for now": leave this block out for DEFER_DAYS study days (the subject goes on with its next block). */
export async function deferBlock(blockId) {
  const now = Date.now();
  const back = new Date(`${addDays(dayKey(), DEFER_DAYS)}T00:00:00`).setHours(DAY_STARTS);
  await updateMega((m) => {
    const deferred = Object.fromEntries(Object.entries(m.deferred || {}).filter(([, until]) => until > now));
    return { ...m, deferred: { ...deferred, [blockId]: back } };
  });
}
/** Take "Skip for now" back. */
export async function undoDefer(blockId) {
  await updateMega((m) => {
    if (!m.deferred?.[blockId]) return null;
    const { [blockId]: _, ...deferred } = m.deferred;
    return { ...m, deferred };
  });
}

/** After a failed exam: play the block's story again before the next try ({ replay: { blockId: scenes replayed } }). */
export async function setReplay(blockId, step) {
  await updateMega((m) => {
    const replay = { ...(m.replay || {}) };
    if (step == null) { if (!(blockId in replay)) return null; delete replay[blockId]; } else replay[blockId] = step;
    return { ...m, replay, replayDay: { ...(m.replayDay || {}), [blockId]: dayKey() } };
  });
}
export const getReplay = async (blockId) => replayStep(await getMega(), blockId);

/** When the next finished block comes back (a study day), or null. */
export function nextReview(c) {
  const days = finishedBlocks(c).map((e) => Math.ceil(reviewGap(c.mega, e.block.id) - e.stale));
  return days.length ? addDays(dayKey(new Date(c.now)), Math.max(0, Math.min(...days))) : null;
}

/**
 * The next step. ctx = { config, subjects, prog, activity }. skip = subject slots to leave out this time.
 * prefer: the subject of last night's teaser, so it comes true. mini: a short day.
 * mega, now: another state and time than the saved one, to look ahead (preview.js).
 * Returns { plan, episode } — episode: the step, null when nothing can be played. Then reason says why:
 *   'plan' (no plan yet), 'loading' (ready-made packs are on their way), 'rest' (what is left waits for tomorrow), 'empty'.
 */
export async function nextStep(ctx, { skip = [], plan: given, mini = false, prefer = null, mega: state = null, now = Date.now() } = {}) {
  const plan = given || await computePlan(ctx);
  if (!plan.ready) return { plan, episode: null, reason: 'plan' };
  const [mega, rhythm] = await Promise.all([state || getMega(), plan.rhythm || getRhythm()]);
  const c = {
    plan, prog: ctx.prog, mega, rhythm, now, mini, prefer,
    allowed: (x) => !skip.includes(x.subject.slot),
  };
  const n = (mega.legs || 0) + 1;
  const step = chooseStep(c, n);
  if (!step) {
    const reason = plan.subjects.some((x) => x.blocksLeft) ? 'rest' : plan.subjects.some((x) => x.comingMinutes) ? 'loading' : 'empty';
    return { plan, episode: null, reason };
  }
  return {
    plan,
    episode: {
      n, kind: step.kind, subject: step.x.subject, title: step.title, label: step.label, href: step.href, min: step.min,
      block: step.block || null, left: step.left || null, nextScene: step.nextScene || '',
      ...(step.kind === 'fresh' ? { nextReview: nextReview(c) } : {}),
    },
  };
}
