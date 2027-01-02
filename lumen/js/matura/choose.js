// Which step comes next: one small function per rule; their order and numbers are in structure.js. Plain data only:
// nothing is read or saved here (mega.js does that).
//
// c = { plan, prog, mega, rhythm, now, mini, strength, questions, allowed(x) }
//   strength: what you struggle with (weak.js); questions: the ones that are due now, only needed in the repetition.
// mega.turn: where the loop is: { last: { slot, topicId } the Lernziel of the last new block, block: its id, at: when it was opened, pick: the subject you chose for
//   the next one, rounds: rounds of questions and reps: repetition steps since then, tries: older open blocks since then, skip: the step after which you skipped a round }.
// An answer is { kind, x, block?, title, label, href, min, … } with x = the subject's entry in the plan. Two kinds are
// no screen of their own: 'choice' (stay, change, others: see choiceStep) and 'questions' (items).
import { dayKey, addDays, needsSecure } from '../core/store.js';
import { gamesFor, getGame, handsOnFor } from '../core/registry.js';
import { complete } from './model.js';
import { waitsOn } from './course.js';
import { REPEAT_MAX, finalShare } from './rhythm.js';
import { QUESTION_MIN, blockParts } from './estimate.js';
import { ORDER, WEAK, RETRIES, REPETITION, SAME_SUBJECT_MIN, SAME_SESSION_DAYS, TIGHT } from './structure.js';
import { weakness } from './weak.js';

export const STORY_SCENES_PER_EPISODE = 2; // story scenes per step, each with its practice
const REVIEW_AFTER_DAYS = 3;  // first review of a finished block after 3 days; each good one doubles the gap
const REVIEW_MAX_DAYS = 30;
const WINDOW = 7;             // days: what a subject got lately is compared with what it needs
const HEAD_START = 10;        // minutes: so a subject you haven't seen for a week comes soon, but not all of them at once
const IDLE_DAYS = 8;           // after this long a subject counts twice, after two weeks four times
const STEPS = 0.08;           // of the days: for reviews, explaining and oral questions; the rest of REPEAT_MAX for single questions
const FLOOR = 0.25;           // a subject with little left still counts as this share of the average one

const FIRST_ROUND = 3;        // minutes of questions that every day has room for

const DAY = 864e5;
const dayOf = (t) => dayKey(new Date(t));
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];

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
  const today = dayOf(now), asked = (plan.log || []).some((a) => a.round && a.day === today);
  const fits = (since) => {
    let all = min, used = min;
    for (const a of plan.log || []) if (a.day > since && a.kind) { all += a.min; if (a.kind === 'again' && mine(a)) used += a.min; }
    return used <= share * all;
  };
  // Questions keep to their share every single day, else one day has a hundred of them and the next one none. One short
  // round fits into every day, also when failed exams took the time.
  return (questions && !asked && min <= FIRST_ROUND) || (fits(from) && (!questions || fits(addDays(today, -1))));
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

/** Today's last subject and for how many minutes in a row: { slot, min }. Questions and repetitions in between don't interrupt it. */
export function inARow({ plan, now }) {
  const today = dayOf(now), log = plan.log || [];
  let slot = null, min = 0;
  for (let k = log.length - 1; k >= 0 && log[k].day === today; k--) {
    if (log[k].type === 'echo' || log[k].step || !log[k].slot) continue;
    slot ||= log[k].slot;
    if (log[k].slot !== slot) break;
    min += log[k].min;
  }
  return { slot, min };
}

/**
 * The subjects with something to learn, the most urgent first. Each one should get the minutes per day it needs before
 * its exam: the one furthest behind on that is next. So the urgent ones come often, and the others come back as well.
 */
export function rankSubjects(c) {
  const list = c.plan.subjects.filter((x) => x.next && c.allowed(x));
  const got = lately(c), idle = idleDays(c);
  const average = list.reduce((s, x) => s + x.urgency, 0) / (list.length || 1);
  const score = (x) => {
    const slot = x.subject.slot;
    const days = ((got.get(slot) || 0) + HEAD_START) / Math.max(x.urgency, average * FLOOR, 0.01); // how many days' worth it already got
    return days / (1 + (idle(slot) / IDLE_DAYS) ** 2); // not seen for a week or two: its turn comes, even on small days
  };
  return list.map((x) => ({ x, score: score(x) })).sort((a, b) => a.score - b.score).map((e) => e.x);
}

/** Days after which a finished block is reviewed again. */
export const reviewGap = (mega, id) => Math.min(REVIEW_MAX_DAYS, REVIEW_AFTER_DAYS * 2 ** (mega.reviewed?.[id] || 0));

/** Every finished block with its waiting time: [{ x, block, stale, over }]; over ≥ 1: due. The most overdue first, weak subjects before others. */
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
  const first = (e) => e.over * (0.5 + weakness(c.strength, e.x.subject.slot)); // weak subjects first
  return out.sort((a, b) => first(b) - first(a));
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
  return {
    kind, x: entry.x, block: entry.block, title: entry.block.title,
    label: kind === 'fresh' ? `Keep it fresh: ${game.name}` : `Repetition: ${game.name}`,
    href: `#/play/${entry.block.id}/${game.id}?mega=1`, min: game.minutes || 2,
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
  const weak = (e) => weakness(c.strength, e.x.subject.slot);
  const list = c.plan.subjects.filter((x) => !x.over && c.allowed(x)).flatMap((x) => x.st.blocks
    .map((block) => ({ x, block, p: c.prog.get(block.id) }))
    .filter(({ p }) => p?.storyDone && dayOf(p.lastPlayed || 0) !== today));
  list.sort((a, b) => (a.x.subject.slot === last) - (b.x.subject.slot === last) || (a.p.plays?.explain || 0) - (b.p.plays?.explain || 0) || weak(b) - weak(a));
  const e = list.find(({ block }) => gamesFor(block).some((g) => g.id === 'explain'));
  return e ? { kind: 'explain', x: e.x, block: e.block, title: e.block.title, label: 'Explain it back in 2 sentences', href: `#/play/${e.block.id}/explain?mega=1`, min: 3 } : null;
}

/** One oral exam question in a subject with an oral exam, once you have passed a block exam there.
    The subjects take turns, each at most once a study day. */
export function oralStep(c) {
  const last = c.mega.history?.at(-1), asked = new Map(), today = dayOf(c.now);
  for (const a of c.plan.log || []) if (a.type.startsWith('oral')) asked.set(a.slot, a.at);
  const at = (s) => asked.get(s.subject.slot) || 0;
  const [x] = c.plan.subjects.filter((s) => !s.over && c.allowed(s) && s.st.syllabus?.exam?.oral && s.subject.slot !== last
    && !(at(s) && dayOf(at(s)) === today) && s.st.blocks.some((b) => c.prog.get(b.id)?.examPassed))
    .sort((a, b) => !!b.final - !!a.final || at(a) - at(b) || b.urgency - a.urgency);
  return x ? { kind: 'oral', x, title: `${x.subject.name}: oral exam`, label: 'Oral exam: 1 question, speak 2–3 min', href: `#/oral/${x.subject.slot}?mega=1`, min: 7 } : null;
}

/** The next piece of a subject's path: story scenes, an exercise, the round on the mistakes, the exam, the trainer. */
export function learnStep(c, x, s = x.next) {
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

/* ---- The rules: each gives a step, or null when it has nothing now ---- */

const turnOf = (c) => c.mega.turn || {};
const againToday = (c) => Object.values(c.mega.weak || {}).filter((h) => dayOf(h.at) === dayOf(c.now)).length;
// The blocks that rule 2 starts again today. The other weak ones are not held back: their exam comes on its day.
const isWeak = (c) => new Set((c.strength?.weak || []).slice(0, Math.max(0, WEAK.perDay - againToday(c))).map((w) => w.id));
const subjectsLeft = (c) => c.plan.subjects.filter((x) => c.allowed(x) && x.ready.length);

/** 1. The block you started, the latest one first: story, exercise, exam, trainer, until it is complete. Then at most
    RETRIES older ones, as long as there are new blocks. */
export function unfinished(c, n) {
  const weak = isWeak(c); // its exam failed again and again: rule 2 starts it again instead
  const { block: opened, tries = [] } = turnOf(c); // opened: also when you left it in its first scene
  const full = tries.length >= RETRIES && subjectsLeft(c).length;
  const [s] = c.plan.subjects.filter(c.allowed).flatMap((x) => [...[...x.ready, ...x.waiting].filter((b) => b.block.id === opened).map((b) => ({ x, b, at: turnOf(c).at || 0 })),
    ...x.begun.filter((b) => !weak.has(b.block.id) && (!full || tries.includes(b.block.id))).map((b) => ({ x, b, at: b.at }))]).sort((a, b) => b.at - a.at);
  if (!s) return null;
  // A short day has no long exam if something shorter is due.
  const short = c.mini && ['exam', 'secure'].includes(s.b.kind) ? reviewStep(c, n) || explainStep(c) : null;
  return short || learnStep(c, s.x, s.b);
}

/** 2. The weakest block begins again at its introduction; with new blocks left to learn only WEAK.perDay a day. */
function weak(c) {
  if (c.mini || turnOf(c).pick || (againToday(c) >= WEAK.perDay && subjectsLeft(c).length)) return null;
  for (const w of c.strength?.weak || []) {
    const x = c.plan.subjects.find((y) => y.subject.slot === w.slot), block = x?.st.blocks.find((b) => b.id === w.id);
    if (!block || !c.allowed(x) || c.mega.deferred?.[w.id] > c.now) continue;
    const part = blockParts(block, c.rhythm.practice);
    return { ...learnStep(c, x, { kind: 'story', scene: 0, block, href: `#/story/${w.id}`, min: part.story * x.pace }), restart: w };
  }
  return null;
}

/** 3. Go on with this Lernziel or change the subject: asked before every new block, never on the first one. */
function choice(c) {
  const turn = turnOf(c), left = subjectsLeft(c);
  if (!turn.last || left.some((x) => x.subject.slot === turn.pick?.slot)) return null;
  const now = left.find((x) => x.subject.slot === turn.last.slot);
  const fits = offered(c);
  const rank = rankSubjects(c).filter((x) => x !== now && fits.includes(x));
  const option = (x) => { const s = readyIn(c, x); return { x, min: blockParts(s.block, c.rhythm.practice).total * x.pace, step: learnStep(c, x, s), goal: titleOf(x, s.block), same: s.block.topicId === turn.last.topicId }; };
  const stay = now && fits.includes(now) ? option(now) : null, [change, ...others] = rank.map(option);
  if (!stay && !change) return null;
  // Highlighted: a begun Lernziel is finished, but not for hours on end; else the subject that needs it most.
  const row = inARow(c), long = row.slot === turn.last.slot && row.min + (stay?.step.min || 0) > SAME_SUBJECT_MIN;
  const keep = stay && (!change || (!long && (stay.same || rankSubjects(c).filter((x) => fits.includes(x))[0] === now)));
  const best = keep ? stay : change;
  if (!(stay && change) && !others.length) return null; // nothing to choose
  return { kind: 'choice', x: best.x, block: best.step.block, title: 'Go on or change the subject', label: `Suggested: ${best.goal || best.step.title}`, href: '#/mega?go=1', min: 0, stay, change, others, best,
    waiting: c.plan.subjects.filter(c.allowed).map((x) => ({ x, on: waitsOn(c.plan, x, c.prog) })).filter((w) => w.on) };
}
// The subjects a new block can come from: when the next exam needs all the time that is left, only its own.
function offered(c) {
  const left = subjectsLeft(c), tight = tightPart(c.plan), its = tight ? left.filter((x) => x.part === tight.part) : [];
  // … and those that teach next what its blocks wait for.
  if (tight && c.plan.subjects.some((x) => x.part === tight.part && x.waiting.length)) its.push(...left.filter((x) => x.part !== tight.part && x.needed.has(x.ready[0].block.id)));
  return its.length ? its : left;
}
// The next new block of a subject: of the Lernziel you are in, else the first one in the fixed order. Your own order wins.
const readyIn = (c, x) => { const { last } = turnOf(c), { ready } = x; return (!c.rhythm.order?.[x.subject.slot]?.length && last?.slot === x.subject.slot && ready.find((s) => s.block.topicId === last.topicId)) || ready[0]; };
const titleOf = (x, block) => x.st.topics.find((t) => t.id === block.topicId)?.title || '';

/** The exam whose subjects need (almost) all the time left before it, or undefined. Not when the other exam is before it or
    soon after: nothing would be left for that one. Then the time is shared out by what each subject still needs. */
export const tightPart = (plan) => (plan.parts || []).find((p) => !p.over && !plan.parts.some((o) => o !== p && !o.over && o.toExam - p.toExam < SAME_SESSION_DAYS) && p.studyDaysLeft && p.minutes >= TIGHT * p.studyDaysLeft * (plan.total?.perDay || Infinity));

/** 4. Questions that are due, then a repetition step, weak subjects first. Not before the very first block. */
function repeat(c, n) {
  const { rounds = 0, reps = 0, skip, last } = turnOf(c), none = !subjectsLeft(c).length;
  if (!last && !none) return null;
  const free = timeToRepeat(c.plan, c.now);
  if (c.questions?.length && skip !== (c.mega.legs || 0) && (none || rounds < (free ? REPETITION.roundsFree : REPETITION.rounds))) {
    return { kind: 'questions', x: null, title: 'Questions that come back', label: '', href: '#/mega?go=1', min: Math.ceil(c.questions.length * QUESTION_MIN), items: c.questions };
  }
  return none || reps < REPETITION.steps ? repetition(c, n) : null;
}

/** 5. The new block of the subject you chose. */
function newBlock(c) {
  const left = offered(c), { pick } = turnOf(c);
  const x = left.find((y) => y.subject.slot === pick?.slot) || rankSubjects(c).find((y) => left.includes(y));
  return x ? { ...learnStep(c, x, readyIn(c, x)), isNew: true } : null;
}

const RULES = { unfinished, weak, choice, repetition: repeat, newBlock };

/** The next step, or null when there is nothing at all to play. n: its number, it drives the rhythm of the repetitions. */
export function chooseStep(c, n) {
  for (const rule of ORDER) { const s = RULES[rule](c, n); if (s) return s; }
  const isWaiting = (x) => x.waiting.includes(x.next);           // only what you skipped is left, or waits for that
  const rest = rankSubjects(c).sort((a, b) => isWaiting(a) - isWaiting(b))[0];
  return rest ? { ...learnStep(c, rest), isNew: isWaiting(rest) } : reviewStep(c, n) || freshStep(c, n); // all done, or the rest waits for tomorrow
}

/** Does the loop need to know which questions are due? Only between two blocks: looking them up takes time. */
export const inRepetition = (c) => !['unfinished', 'weak', 'choice'].some((rule) => RULES[rule](c, 0));

/** The story's state after a step was opened (or a round of questions was asked). The preview uses the same. */
export function afterStep(mega, step, now) {
  const turn = mega.turn || {};
  if (step.kind === 'questions') return { ...mega, turn: { ...turn, rounds: (turn.rounds || 0) + 1 } };
  const n = (mega.legs || 0) + 1, id = step.block?.id || null, slot = step.subject.slot;
  const mark = { review: 'lastReview', explain: 'lastExplain', oral: 'lastOral' }[step.kind];
  const next = {
    ...mega, legs: n, history: [...(mega.history || []), slot].slice(-12),
    ...(mark ? { [mark]: n, turn: { ...turn, reps: (turn.reps || 0) + 1 } } : {}),
  };
  if (step.restart) next.weak = { ...mega.weak, [id]: { at: now, n: (mega.weak?.[id]?.n || 0) + 1 } };
  else if (step.isNew) next.turn = { last: { slot, topicId: step.block.topicId }, block: id, at: now }; // a new turn of the loop begins
  else if (!mark && id && id !== turn.block && !(turn.tries || []).includes(id)) next.turn = { ...turn, tries: [...(turn.tries || []), id] };
  return next;
}
