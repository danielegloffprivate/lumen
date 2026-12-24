// How long a block takes — estimated from what's in it, weighted by its difficulty,
// then corrected once a day by how fast YOU actually were on the blocks you finished.
//
// 1. Content: the words you read on the way through the story (intro, setting, scenes), its challenges,
//    the block exam (as many questions as exam.js asks) and, for maths blocks, the exercise trainer.
// 2. Difficulty 1–5 (course map or Claude's rating at upload): harder material is read and answered slower.
// 3. Revision: Mega Story spends about every third step on reviews, echoes and "Teach it back" — REVIEW
//    adds that time, so the plan's daily minimum is the time you really spend. The practice tasks inside a story
//    are repetition themselves, so they are not multiplied. Fewer reviews (rhythm.js) mean a smaller factor.
// 4. Your speed (once a day): your logged minutes on finished blocks ÷ their estimate, per subject,
//    pulled towards 1 while there are only a few blocks to judge.
// tools/found/estimate_course.py does steps 1–3 in Python for the course maps' per-Lernziel minutes.
import { db } from '../core/db.js';
import { blockDone, needsSecure, dayKey } from '../core/store.js';
import { DEFAULTS, reviewFactor } from './rhythm.js';

export const WORDS_PER_MIN = 120;
export const CHALLENGE_MIN = 0.6;   // per story challenge, on top of reading it
export const PRACTICE_MIN = 0.4;    // per practice task of a scene, and the question from earlier that follows them
export const QUESTION_MIN = 0.6;    // per multiple-choice / true-false / cloze question in the block exam
export const EXERCISE_MIN = 2.5;    // per generated exercise in the block exam (maths blocks get 4)
export const SECURE_MIN = 8;        // exercise trainer: 3 in a row
export const DIFFICULTY = { 1: 0.7, 2: 0.85, 3: 1, 4: 1.25, 5: 1.5 };
export const REVIEW = reviewFactor(); // 1.4

const words = (s) => (String(s || '').replace(/\$[^$]*\$/g, 'x').match(/\S+/g) || []).length;

/** The block's parts in minutes for an average learner, before revision: { story, practice (part of story), exam, secure, total }. */
export function blockParts(lb, perScene = DEFAULTS.practice) {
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
  const story = Math.max(3, w / WORDS_PER_MIN + challenges * CHALLENGE_MIN + practice * PRACTICE_MIN) * diff;
  const exam = Math.max(3, questions * QUESTION_MIN + (secure ? 4 * EXERCISE_MIN : 0)) * diff;
  const sec = secure ? SECURE_MIN * diff : 0;
  return { story, practice: practice * PRACTICE_MIN * diff, exam, secure: sec, total: story + exam + sec };
}

/** Minutes to plan for a whole block, revision included (before your personal speed). */
export const blockMinutes = (lb) => { const p = blockParts(lb); return (p.total - p.practice) * REVIEW + p.practice; };

// Activity that belongs to working through a block (not reviews, which aren't in blockParts).
const PATH = (a) => a.type === 'intro' || a.type === 'scene' || a.type === 'story' || a.type === 'exam' || (a.type === 'game' && a.game === 'drill');
const PRIOR_MIN = 60;          // until you've finished about an hour of blocks, trust the estimate more than the measurement
const CLAMP = [0.5, 2.5];
const clamp = (x, [lo, hi]) => Math.min(hi, Math.max(lo, x));

/**
 * Your speed per subject: { day, global, subjects: { slot: { factor, blocks, actual, est } } }.
 * factor 1.3 = you take 30 % longer than the estimate. Worked out once a day (first plan of the day),
 * so today's goal doesn't move while you play; kept on this device only (it follows from synced data).
 * @param bySubject [{ slot, blocks }]
 */
export async function getSpeed(bySubject, prog, activity) {
  const today = dayKey();
  const cached = (await db.get('kv', 'speed'))?.value;
  if (cached?.day === today) return cached;
  const ms = new Map();
  for (const a of activity) if (a.blockId && PATH(a)) ms.set(a.blockId, (ms.get(a.blockId) || 0) + a.ms);
  const subj = {};
  let A = 0, E = 0, N = 0;
  for (const { slot, blocks } of bySubject) {
    let act = 0, est = 0, n = 0;
    for (const b of blocks) {
      const p = prog.get(b.id);
      const spent = (ms.get(b.id) || 0) / 60000;
      if (!blockDone(p, b) || !spent) continue;
      const e = blockParts(b).total;
      if (spent < e * 0.2) continue; // finished mostly before time was logged (or elsewhere): says nothing
      act += Math.min(spent, e * 3); est += e; n++;
    }
    subj[slot] = { actual: act, est, blocks: n };
    A += act; E += est; N += n;
  }
  const global = clamp((A + PRIOR_MIN) / (E + PRIOR_MIN), CLAMP);
  for (const s of Object.values(subj)) s.factor = clamp((s.actual + PRIOR_MIN * global) / (s.est + PRIOR_MIN), CLAMP);
  const value = { day: today, global, blocks: N, subjects: subj };
  await db.put('kv', { key: 'speed', value });
  return value;
}
