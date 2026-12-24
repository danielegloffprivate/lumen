// How you're doing per subject, computed from the study log: time, share of correct answers, exam grades.
import { swissGrade } from './model.js';

export const MIN_ANSWERS = 10; // fewer answers say nothing about a subject yet
const ANSWERS = new Set(['scene', 'game', 'exam', 'topic-exam', 'echo']); // trials and oral exams are graded, not counted

/** @returns [{ subject, st, ms, right, answers, accuracy|null, grade|null, oral|null }] in subject order */
export function performance({ states, activity, topics, trials = [], since = 0 }) {
  const bySubject = new Map(topics.map((t) => [t.id, t.subjectId]));
  const rows = new Map(states.map((st) => [st.subject.slot, { subject: st.subject, st, ms: 0, recentMs: 0, right: 0, answers: 0, oral: null }]));
  for (const a of activity) {
    const r = rows.get(a.subject || bySubject.get(a.topicId));
    if (!r) continue;
    r.ms += a.ms || 0;
    if (a.at >= since) r.recentMs += a.ms || 0;
    if (ANSWERS.has(a.type) && a.max > 0) { r.right += a.score; r.answers += a.max; }
    if (a.type === 'oral') r.oral = a.score;
  }
  return [...rows.values()].map((r) => {
    const tries = trials.filter((t) => t.subject === r.subject.slot).flatMap((t) => t.attempts || []).sort((x, y) => (x.at || 0) - (y.at || 0));
    const last = tries.at(-1);
    return { ...r, accuracy: r.answers ? r.right / r.answers : null, grade: last?.max ? swissGrade(last.score / last.max) : null };
  });
}

const GAP = 0.1; // closer together than this, "strongest" and "weakest" would say nothing
/** Up to three strongest and three weakest subjects, or { even: true } when all are about the same. No subject is in both lists. */
export function ranking(rows) {
  const rated = rows.filter((r) => r.answers >= MIN_ANSWERS).sort((a, b) => b.accuracy - a.accuracy);
  if (rated.length < 2) return { strongest: [], weakest: [] };
  const [best, worst] = [rated[0].accuracy, rated.at(-1).accuracy];
  if (best - worst < GAP) return { strongest: [], weakest: [], even: true };
  return {
    strongest: rated.slice(0, Math.min(3, Math.ceil(rated.length / 2))).filter((r) => r.accuracy - worst >= GAP),
    weakest: rated.slice(-Math.min(3, Math.floor(rated.length / 2))).reverse().filter((r) => best - r.accuracy >= GAP),
  };
}
