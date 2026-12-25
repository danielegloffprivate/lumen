// How long a block takes — estimated from what's in it, weighted by its difficulty,
// then corrected once a day by how fast YOU actually were on the blocks you finished.
//
// 1. Content: the words you read on the way through the story (intro, setting, scenes), its challenges,
//    the block exam (as many questions as exam.js asks) and, for maths blocks, the exercise trainer.
// 2. Difficulty 1–5 (course map or Claude's rating at upload): harder material is read and answered slower.
// 3. Repetition: reviews, questions that come back, "Teach it back", further exam tries. The plan adds the share of the
//    day they really take (rhythm.js: at most a good third), corrected once a day by your own last weeks (measureRepeat).
// 4. Your speed (once a day): your logged minutes on finished blocks ÷ their estimate, per subject,
//    pulled towards 1 while there are only a few blocks to judge. Only the first way through a block counts:
//    replays, further exam tries and later exercises are practice, not slowness. It moves slowly (SPEED_STEP).
// tools/found/estimate_course.py does steps 1 and 2 in Python for the course maps' per-Lernziel minutes, with some
// revision on top (MAP_REVISION).
import { db } from '../core/db.js';
import { blockDone, needsSecure, dayKey, addDays } from '../core/store.js';
import { DEFAULTS, repeatShare } from './rhythm.js';

export const WORDS_PER_MIN = 120;
export const CHALLENGE_MIN = 0.6;   // per story challenge, on top of reading it
export const PRACTICE_MIN = 0.4;    // per practice task of a scene, and the question from earlier that follows them
export const QUESTION_MIN = 0.6;    // per multiple-choice / true-false / cloze question in the block exam
export const EXERCISE_MIN = 2.5;    // per generated exercise in the block exam (maths blocks get 4)
export const SECURE_MIN = 8;        // exercise trainer: 3 in a row
export const DIFFICULTY = { 1: 0.7, 2: 0.85, 3: 1, 4: 1.25, 5: 1.5 };
export const MAP_REVISION = 1.17;   // the course maps' minutes per minute of path (hands-on exercises included)

const words = (s) => (String(s || '').replace(/\$[^$]*\$/g, 'x').match(/\S+/g) || []).length;

// Counting the words of every block takes time and the content rarely changes: remembered per block object.
const partsCache = new WeakMap();
/** The block's parts in minutes for an average learner, before revision: { story, practice (part of story), exam, secure, total }. */
export function blockParts(lb, perScene = DEFAULTS.practice) {
  let known = partsCache.get(lb);
  if (!known) partsCache.set(lb, known = {});
  return (known[perScene] ||= countParts(lb, perScene));
}
function countParts(lb, perScene) {
  const intro = lb.intro || {};
  const st = lb.story || {};
  let w = words(intro.hook || lb.overview?.[0]) + words(intro.why)
    + (intro.goals?.length ? intro.goals : (lb.keyPoints || []).slice(0, 3)).reduce((s, g) => s + words(g), 0)
    + words(lb.examples?.[0]?.example) + words(st.setting);
  let challenges = 0, practice = 0;
  for (const sc of st.scenes || []) {
    w += (sc.narration || []).reduce((s, n) => s + words(n), 0);
    if (sc.practice?.length) practice += perScene ? Math.min(perScene, sc.practice.length) + 1 : 0;
    if (sc.challenge) { challenges++; w += words(sc.challenge.prompt) + (sc.challenge.options || []).reduce((s, o) => s + words(o), 0); }
  }
  const secure = needsSecure(lb);
  const questions = Math.min(10, lb.exam?.length || 0) + Math.min(2, lb.quiz?.length || 0) + Math.min(2, lb.facts?.length || 0) + Math.min(2, lb.cloze?.length || 0);
  const diff = DIFFICULTY[Math.round(lb.effort?.difficulty || 3)] || 1;
  const story = !st.scenes?.length ? 0 : Math.max(3, w / WORDS_PER_MIN + challenges * CHALLENGE_MIN + practice * PRACTICE_MIN) * diff;
  const exam = !questions && !secure ? 0 : Math.max(3, questions * QUESTION_MIN + (secure ? 4 * EXERCISE_MIN : 0)) * diff;
  const sec = secure ? SECURE_MIN * diff : 0;
  return { story, practice: practice * PRACTICE_MIN * diff, exam, secure: sec, total: story + exam + sec };
}

const PRIOR_MIN = 120;         // until you've finished about two hours of blocks, trust the estimate more than the measurement
const CLAMP = [0.6, 2];
const SPEED_STEP = 0.04;       // the factor moves at most this much from one study day to the next
const VERSION = 2;             // factors measured the old way (with retakes) are not carried on
const clamp = (x, [lo, hi]) => Math.min(hi, Math.max(lo, x));
const towards = (x, from) => (from ? clamp(x, [from - SPEED_STEP, from + SPEED_STEP]) : clamp(x, [1 - SPEED_STEP, 1 + SPEED_STEP]));

/** Minutes of the first way through each block: Map blockId → minutes. activity in the order it happened. */
export function firstPass(activity) {
  const out = new Map(), seen = new Map();
  for (const a of activity) {
    if (!a.blockId) continue;
    // Restarted (again.js) before the first exam: the way through begins now, or a second start would look like slowness.
    if (a.type === 'restart') { if (!seen.get(a.blockId)?.exam) { out.delete(a.blockId); seen.delete(a.blockId); } continue; }
    const s = seen.get(a.blockId) || { exam: false, drill: false };
    seen.set(a.blockId, s);
    const drill = (a.type === 'game' || a.type === 'game-part') && a.game === 'drill'; // the trainer goes on where you left it
    const story = a.type === 'intro' || a.type === 'scene' || a.type === 'story';
    const exam = a.type === 'exam' || a.type === 'exam-part'; // a try you left belongs to the first one
    if (!(story && !s.exam) && !(exam && !s.exam) && !(drill && !s.drill)) continue;
    if (a.type === 'exam') s.exam = true;
    if (drill && a.type === 'game') s.drill = true;
    out.set(a.blockId, (out.get(a.blockId) || 0) + a.ms / 60000);
  }
  return out;
}

/** What each entry of the log was: 'path' (the first way through a block), 'again' (repetition) or null (trial exams, …). */
export function pathOrAgain(activity) {
  const seen = new Map();
  return activity.map((a) => {
    if (['echo', 'oral', 'oral-self'].includes(a.type)) return 'again';
    if (!a.blockId) return null;
    if (a.type === 'restart') { seen.delete(a.blockId); return null; } // a first way through again
    const s = seen.get(a.blockId) || {};
    seen.set(a.blockId, s);
    const first = (what) => { const is = !s[what]; s[what] = true; return is ? 'path' : 'again'; };
    if (['intro', 'scene', 'story'].includes(a.type)) return s.exam ? 'again' : 'path';
    if (a.type === 'exam-part') return s.exam ? 'again' : 'path'; // left before the end: it goes on later
    if (a.type === 'game-part' && a.game === 'drill') return s.drill ? 'again' : 'path';
    if (a.type === 'game-part') return s.exam || s.game || ['explain', 'repair'].includes(a.game) ? 'again' : 'path';
    if (a.type === 'exam') return first('exam');
    if (a.type !== 'game') return null;
    if (a.game === 'drill') return first('drill');
    return s.exam || ['explain', 'repair'].includes(a.game) ? 'again' : first('game'); // one exercise before the exam
  });
}

const SHARE_DAYS = 28, SHARE_PRIOR = 600; // the last four weeks, pulled towards the usual share by ten hours of it
const SHARE_STEP = 0.01, SHARE_OFF = [-0.1, 0.02]; // per study day, and at most: more than that was time left over for repetition
/** How far the share of your repetition is from the usual one (`usual`, see repeatShare), once a day. */
export function measureRepeat(activity, usual, before = 0, today = dayKey()) {
  const kind = pathOrAgain(activity), from = addDays(today, -SHARE_DAYS);
  let path = 0, again = 0;
  activity.forEach((a, k) => {
    if (a.day < from || a.day >= today) return;
    if (kind[k] === 'path') path += a.ms / 60000; else if (kind[k]) again += a.ms / 60000;
  });
  const off = (again + usual * SHARE_PRIOR) / (path + again + SHARE_PRIOR) - usual;
  return clamp(clamp(off, [before - SHARE_STEP, before + SHARE_STEP]), SHARE_OFF);
}

/**
 * Your speed per subject: { day, global, repeat, subjects: { slot: { factor, blocks, actual, est } } }.
 * repeat: see measureRepeat; usual: the share of repetition your settings give.
 * factor 1.3 = you take 30 % longer than the estimate. Worked out once a day (first plan of the day),
 * so today's goal doesn't move while you play; kept on this device only (it follows from synced data).
 * @param bySubject [{ slot, blocks }]
 */
export async function getSpeed(bySubject, prog, activity, usual = repeatShare()) {
  const today = dayKey();
  const stored = (await db.get('kv', 'speed'))?.value;
  const cached = stored?.v === VERSION ? stored : null;
  if (cached?.day === today) return cached;
  const minutes = firstPass(activity);
  const subj = {};
  let A = 0, E = 0, N = 0;
  for (const { slot, blocks } of bySubject) {
    let act = 0, est = 0, n = 0;
    for (const b of blocks) {
      const spent = minutes.get(b.id) || 0;
      if (!spent || !blockDone(prog.get(b.id), b)) continue;
      const e = blockParts(b).total;
      if (spent < e * 0.2) continue; // finished mostly before time was logged (or elsewhere): says nothing
      act += Math.min(spent, e * 2.5); est += e; n++;
    }
    subj[slot] = { actual: act, est, blocks: n };
    A += act; E += est; N += n;
  }
  const global = towards(clamp((A + PRIOR_MIN) / (E + PRIOR_MIN), CLAMP), cached?.global);
  for (const [slot, s] of Object.entries(subj)) {
    s.factor = towards(clamp((s.actual + PRIOR_MIN * global) / (s.est + PRIOR_MIN), CLAMP), cached?.subjects?.[slot]?.factor);
  }
  const value = { v: VERSION, day: today, global, blocks: N, subjects: subj, repeat: measureRepeat(activity, usual, cached?.repeat, today) };
  await db.put('kv', { key: 'speed', value });
  return value;
}
