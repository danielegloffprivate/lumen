// Which step comes next. Small functions on plain data: nothing is read or saved here (mega.js does that).
//
// c = { plan, prog, mega, rhythm, now, mini, prefer, allowed(x) }
// An answer is { kind, x, block?, title, label, href, min, … } with x = the subject's entry in the plan.
import { dayKey, addDays, needsSecure } from '../core/store.js';
import { gamesFor, getGame, handsOnFor } from '../core/registry.js';
import { complete } from './model.js';
import { REPEAT_MAX, finalShare } from './rhythm.js';
import { QUESTION_MIN } from './estimate.js';

export const STORY_SCENES_PER_EPISODE = 2; // story scenes per step, each with its practice
const REVIEW_AFTER_DAYS = 3;  // first review of a finished block after 3 days; each good one doubles the gap
const REVIEW_MAX_DAYS = 30;
const MAX_IN_A_ROW = 40;      // minutes in one subject, then another one has its turn (a started story is finished first)
const WINDOW = 7;             // days: what a subject got lately is compared with what it needs
const HEAD_START = 10;        // minutes: so a subject you haven't seen for a week comes soon, but not all of them at once
const IDLE_DAYS = 8;           // after this long a subject counts twice, after two weeks four times
const STEPS = 0.08;           // of the days: for reviews, explaining and oral questions; the rest of REPEAT_MAX for single questions
const FLOOR = 0.25;           // a subject with little left still counts as this share of the average one

const DAY = 864e5;
const dayOf = (t) => dayKey(new Date(t));
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];

/** Is this the first step of the study day? It opens with learning, not with a repetition. */
export const isFirstToday = ({ mega, now }) => mega.current?.date !== dayOf(now) || !mega.current.steps;

/** Is today's learning done, and the rest of the day is for repetition (plan.today.path: minutes of learning today, see plan.js)? */
export function learnedToday(plan, now) {
  const { path } = plan.today || {};
  return path != null && (plan.log || []).reduce((sum, a) => sum + (a.kind === 'path' && a.day === dayOf(now) ? a.min : 0), 0) >= path;
}
/** The share of repetition now: more in the last weeks before an exam. */
const shareNow = (plan) => Math.max(REPEAT_MAX, ...(plan.parts || []).filter((p) => p.final).map((p) => finalShare(p.toExam)));

/**
 * Is there room for `min` more minutes of repetition? While there are blocks left to learn, it gets at most its share of
 * your last seven days (REPEAT_MAX in rhythm.js), so the plan's number holds; what doesn't fit waits. The share has two
 * purses, so neither eats up the other: steps of their own (review, explain, oral), and single questions together with
 * what must be (further exam tries, recall rounds of the stories). When today's learning is done, there is no limit.
 */
export function roomToRepeat(plan, now, min, questions = false) {
  if (!plan.subjects.some((x) => x.next) || learnedToday(plan, now)) return true;
  const from = addDays(dayOf(now), -WINDOW), mine = (a) => !!a.step !== questions;
  const max = shareNow(plan), steps = STEPS * (max / REPEAT_MAX), share = questions ? max - steps : steps;
  const fits = (since) => {
    let all = min, used = min;
    for (const a of plan.log || []) if (a.day > since && a.kind) { all += a.min; if (a.kind === 'again' && mine(a)) used += a.min; }
    return used <= share * all;
  };
  // Questions keep to their share every single day: else one day has a hundred of them and the next one none.
  return fits(from) && (!questions || fits(addDays(dayOf(now), -1)));
}
/** Time that is there for repetition: today's learning is done, or an exam is near. Then it needn't wait for its turn. */
export const timeToRepeat = (plan, now = Date.now()) => learnedToday(plan, now) || shareNow(plan) > REPEAT_MAX;
/** … for a round of n questions. */
export const roomToAsk = (plan, n) => roomToRepeat(plan, Date.now(), n * QUESTION_MIN, true);

/** Minutes per subject over the last week: Map slot → minutes. */
export function lately({ plan, now }) {
  const from = addDays(dayOf(now), -WINDOW), out = new Map();
  for (const a of plan.log || []) if (a.day > from && a.type !== 'echo' && a.slot) out.set(a.slot, (out.get(a.slot) || 0) + a.min);
  return out;
}

/** Days since each subject had its turn (at most since the log begins): (slot) => days. */
export function idleDays({ plan, now }) {
  const log = (plan.log || []).filter((a) => a.type !== 'echo' && a.slot), last = new Map();
  for (const a of log) last.set(a.slot, a.at);
  return (slot) => Math.max(0, (now - (last.get(slot) ?? log[0]?.at ?? now)) / DAY);
}

/** Today's last subject and for how many minutes in a row: { slot, min }. Questions in between don't interrupt it. */
export function inARow({ plan, now }) {
  const today = dayOf(now), log = plan.log || [];
  let slot = null, min = 0;
  for (let k = log.length - 1; k >= 0 && log[k].day === today; k--) {
    if (log[k].type === 'echo' || !log[k].slot) continue;
    slot ||= log[k].slot;
    if (log[k].slot !== slot) break;
    min += log[k].min;
  }
  return { slot, min };
}

/**
 * The subjects with something to learn, the best first. Each one should get the minutes per day it needs before its
 * exam: the one furthest behind on that is next. So the urgent ones come often, and the others come back as well.
 */
export function rankSubjects(c) {
  const { plan, prefer, mega } = c;
  const list = plan.subjects.filter((x) => x.next && c.allowed(x));
  const got = lately(c), idle = idleDays(c), row = inARow(c);
  const average = list.reduce((s, x) => s + x.urgency, 0) / (list.length || 1);
  const last = row.slot || mega.history?.at(-1);
  const score = (x) => {
    const slot = x.subject.slot, step = x.next;
    let days = ((got.get(slot) || 0) + HEAD_START) / Math.max(x.urgency, average * FLOOR, 0.01); // how many days' worth it already got
    days /= 1 + (idle(slot) / IDLE_DAYS) ** 2;                 // not seen for a week or two: its turn comes, even on small days
    if (step.retry) days *= 0.15;                              // a failed exam from another day: now is the time
    else if (step.kind !== 'story' || step.scene > 0) days *= 0.3; // what was started gets finished soon
    if (slot === prefer) days *= 0.01;                         // the subject of last night's teaser
    if (slot === last) days *= row.slot && row.min + step.min > MAX_IN_A_ROW ? 1000 : 4;
    return days;
  };
  // Several started stories (after an update from a version that began them anew each day): the one you are in goes on.
  const open = (x) => (x.next.open ? 1 + (x.subject.slot === row.slot) : 0);
  return list.map((x) => ({ x, score: score(x) })).sort((a, b) => open(b.x) - open(a.x) || a.score - b.score).map((e) => e.x);
}

/** Days after which a finished block is reviewed again. */
export const reviewGap = (mega, id) => Math.min(REVIEW_MAX_DAYS, REVIEW_AFTER_DAYS * 2 ** (mega.reviewed?.[id] || 0));

/** Every finished block with its waiting time: [{ x, block, stale, over }]; over ≥ 1: due. The most overdue first. */
export function finishedBlocks(c) {
  const out = [];
  for (const x of c.plan.subjects) {
    if (x.over || !c.allowed(x)) continue;
    for (const block of x.st.blocks) {
      const p = c.prog.get(block.id);
      if (!p || !complete(p, block)) continue;
      const stale = (c.now - (p.lastPlayed || 0)) / DAY;
      const over = stale / reviewGap(c.mega, block.id);
      out.push({ x, block, p, stale, over: over >= 1 && x.final ? over + 100 : over }); // the subjects of the next exam first
    }
  }
  return out.sort((a, b) => b.over - a.over);
}

// The game for repeating a block: one of its hands-on exercises, else any other game that asks something.
// The exercise trainer takes turns with them: it goes up to exam level.
function gameOf({ block, p }, seed) {
  const hands = handsOnFor(block, p)[0];
  if (needsSecure(block) && (p.plays?.drill || 0) <= (hands ? p.plays?.[hands.id] || 0 : 0) && getGame('drill')) return getGame('drill');
  if (hands) return hands;
  const games = gamesFor(block);
  return games.length ? pick(games, seed + block.title.length) : null;
}
function repeatStep(kind, entry, n) {
  const game = gameOf(entry, n);
  if (!game) return null;
  const days = Math.round(entry.stale);
  return {
    kind, x: entry.x, block: entry.block, title: entry.block.title,
    label: kind === 'fresh' ? `Keep it fresh: ${game.name}` : `Repetition: ${game.name}`,
    href: `#/play/${entry.block.id}/${game.id}?mega=1`, min: game.minutes || 2,
    extra: days > 0 && days < 9999 ? `${days} day${days === 1 ? '' : 's'} since you last practised it.` : '',
  };
}
const firstOf = (entries, make) => { for (const e of entries) { const s = make(e); if (s) return s; } return null; };

/** Repeat a finished block that is due, from another subject than the last one if possible. */
export function reviewStep(c, n) {
  const due = finishedBlocks(c).filter((e) => e.over >= 1);
  const last = c.mega.history?.at(-1);
  return firstOf([...due.filter((e) => e.x.subject.slot !== last), ...due.filter((e) => e.x.subject.slot === last)], (e) => repeatStep('review', e, n));
}

/** Explain a block in your own words: story done, not touched today, explained the fewest times. */
export function explainStep(c) {
  const last = c.mega.history?.at(-1), today = dayOf(c.now);
  const list = c.plan.subjects.filter((x) => !x.over && c.allowed(x)).flatMap((x) => x.st.blocks
    .map((block) => ({ x, block, p: c.prog.get(block.id) }))
    .filter(({ p }) => p?.storyDone && dayOf(p.lastPlayed || 0) !== today));
  list.sort((a, b) => (a.x.subject.slot === last) - (b.x.subject.slot === last) || (a.p.plays?.explain || 0) - (b.p.plays?.explain || 0));
  const e = list.find(({ block }) => gamesFor(block).some((g) => g.id === 'explain'));
  return e ? { kind: 'explain', x: e.x, block: e.block, title: e.block.title, label: 'Explain it back in 2 sentences', href: `#/play/${e.block.id}/explain?mega=1`, min: 3 } : null;
}

/** One oral exam question in a subject with an oral exam, once you have finished a story there.
    The subjects take turns, each at most once a study day. */
export function oralStep(c) {
  const last = c.mega.history?.at(-1), asked = new Map(), today = dayOf(c.now);
  for (const a of c.plan.log || []) if (a.type === 'oral') asked.set(a.slot, a.at);
  const at = (s) => asked.get(s.subject.slot) || 0;
  const [x] = c.plan.subjects.filter((s) => !s.over && c.allowed(s) && s.st.syllabus?.exam?.oral && s.subject.slot !== last
    && !(at(s) && dayOf(at(s)) === today) && s.st.blocks.some((b) => c.prog.get(b.id)?.storyDone))
    .sort((a, b) => !!b.final - !!a.final || at(a) - at(b) || b.urgency - a.urgency);
  return x ? { kind: 'oral', x, title: `${x.subject.name}: oral exam`, label: 'Oral exam: 1 question, speak 2–3 min', href: `#/oral/${x.subject.slot}?mega=1`, min: 7 } : null;
}

/** The next piece of a subject's path: story scenes, an exercise, the round on the mistakes, the exam, the trainer. */
export function learnStep(c, x) {
  const s = x.next;
  if (s.kind !== 'story') return { kind: s.kind, x, block: s.block, title: s.block.title, label: s.label, href: `${s.href}?mega=1`, min: s.min };
  const scenes = s.block.story.scenes, from = s.scene || 0, left = scenes.length - from;
  const per = Math.min(c.mini ? 1 : STORY_SCENES_PER_EPISODE, left);
  return {
    kind: from > 0 ? 'continue' : 'story', x, block: s.block, title: s.block.title,
    label: per === 1 ? 'Story: 1 scene' : `Story: ${per} scenes`, href: `${s.href}?mega=1&scenes=${per}`,
    min: Math.max(2, Math.round((s.min * per) / left)),
    left: s.open ? { scenes: left, min: s.min } : null, nextScene: scenes[from]?.heading || '',
  };
}

/** Everything is done: go back to the block you haven't seen for the longest time, by turns playing and explaining. */
export function freshStep(c, n) {
  const list = finishedBlocks(c);
  if (n % 3 === 0) { const e = explainStep(c); if (e) return { ...e, kind: 'fresh', label: 'Keep it fresh: explain it back' }; }
  return firstOf(list, (e) => repeatStep('fresh', e, n));
}

/** How often each repetition comes, counted in steps since the last one. The one that has waited the longest for its turn is
    next, and it also waits until there is room for it: else the long oral question would never come. */
function repetition(c, n) {
  const { mega, rhythm, mini } = c, soon = timeToRepeat(c.plan, c.now); // reviews that are due needn't wait for their turn then
  const kinds = [
    { every: rhythm.review && soon ? 1 : rhythm.review, last: mega.lastReview || 0, make: () => reviewStep(c, n) },
    ...(mini ? [] : [{ every: rhythm.explain, last: mega.lastExplain || 0, make: () => explainStep(c) },
      { every: rhythm.oral, last: mega.lastOral ?? 4 - rhythm.oral, make: () => oralStep(c) }]),
  ].filter((k) => k.every && n - k.last >= k.every).sort((a, b) => (n - b.last) / b.every - (n - a.last) / a.every);
  const step = firstOf(kinds, (k) => k.make());
  return step && roomToRepeat(c.plan, c.now, step.min) ? step : null;
}

/** The next step, or null when there is nothing at all to play. n: its number, it drives the rhythm. */
export function chooseStep(c, n) {
  const [best] = rankSubjects(c);
  if (best?.next.open) return learnStep(c, best);           // 1. a started story is finished first
  if (best && !isFirstToday(c)) {                           // 2. a repetition that is due
    const s = repetition(c, n);
    if (s) return s;
  }
  if (best && c.mini && ['exam', 'secure'].includes(best.next.kind)) { // 3. a short day has no long exam if something shorter is due
    const s = reviewStep(c, n) || explainStep(c);
    if (s) return s;
  }
  if (best) return learnStep(c, best);                      // 4. learn
  return repetition(c, n) || reviewStep(c, n) || freshStep(c, n);               // 5. all done, or the rest waits for tomorrow
}
