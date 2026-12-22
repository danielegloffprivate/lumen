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

/** Up to three strongest and three weakest subjects. No subject is ever in both lists. */
export function ranking(rows) {
  const rated = rows.filter((r) => r.answers >= MIN_ANSWERS).sort((a, b) => b.accuracy - a.accuracy);
  if (rated.length < 2) return { strongest: [], weakest: [] };
  return { strongest: rated.slice(0, Math.min(3, Math.ceil(rated.length / 2))), weakest: rated.slice(-Math.min(3, Math.floor(rated.length / 2))).reverse() };
}
