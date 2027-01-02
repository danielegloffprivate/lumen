// What you struggle with. Nothing extra is asked or saved: it follows from the answers Lumen remembers anyway.
//
//   block    of its questions that came back on a LATER day than its exam, which share did you still know? (An answer on the
//            same day says little.) A repetition game counts as three answers (the
//            trainer doesn't: you try there until it works). Or: its exam was failed again and again.
//   Lernziel the same over all its blocks.
//   subject  the share of all its questions you know now, for "weakest subjects first".
//
// The limits are in structure.js (WEAK). Everything here is plain data in, plain data out, except strengthOf().
import { dayKey } from '../core/store.js';
import { memoryOf } from '../core/memory.js';
import { complete, hasStory } from './model.js';
import { WEAK } from './structure.js';

const GAME = 3;                          // a repetition game counts as this many answers
const USUAL = 0.75, PRIOR = 15;          // a subject with few answers counts as an average one
const dayOf = (t) => dayKey(new Date(t));

/** How well one question is known by its last answer: 0 wrong, ½ guessed, 1 known (also when it was wrong before). */
export const known = (s) => (!s.ok ? 0 : s.guess ? 0.5 : 1);

/** What the study log says about each block since it last began: Map id → { passed: day, fails, failedOn, game: { day, share } }. */
export function examLog(activity) {
  const out = new Map();
  for (const a of activity) {
    if (!a.blockId) continue;
    if (a.type === 'restart') { out.delete(a.blockId); continue; }
    if (a.type !== 'exam' && !(a.type === 'game' && a.max > 0)) continue;
    const e = out.get(a.blockId) || { passed: null, fails: 0, failedOn: null, game: null };
    out.set(a.blockId, e);
    if (a.type === 'game') { if (e.passed && a.day > e.passed && !['explain', 'repair', 'drill'].includes(a.game)) e.game = { day: a.day, share: a.score / a.max }; }
    else if (a.passed) e.passed ||= a.day;
    else if (!e.passed) { e.fails++; e.failedOn = a.day; }
  }
  return out;
}

/** The later answers of a finished block: { n, sum }, sum = how many of them were known. */
export function recalled(items, log, since = '') {
  const passed = log?.passed || since;
  let n = 0, sum = 0;
  for (const s of Object.values(items || {})) if (passed && s.last && dayOf(s.last) > passed) { n++; sum += known(s); }
  if (log?.game) { n += GAME; sum += GAME * log.game.share; }
  return { n, sum };
}

/**
 * subjects: [{ subject, st: { blocks } }], memory: Map block id → its remembered questions, history: kv mega.weak.
 * @returns { weak: [{ id, slot, share, n, why: 'memory' | 'lernziel' | 'exam' }], the weakest first, subjects: Map slot → 0 … 1, blocks: Map id → { n, sum } }
 */
export function findWeak({ subjects, prog, activity, memory, history = {}, now = Date.now(), rule = WEAK }) {
  const logs = examLog(activity), today = dayOf(now), weak = [], bySubject = new Map(), blocks = new Map();
  const may = (id) => { const h = history[id]; return !h || (h.n < rule.times && now - h.at >= rule.restDays * 864e5); };
  for (const { subject, st } of subjects) {
    let n = 0, sum = 0;
    const goals = new Map();
    for (const b of st.blocks) {
      const items = memory.get(b.id), p = prog.get(b.id), log = logs.get(b.id);
      for (const s of Object.values(items || {})) if (s.last) { n++; sum += known(s); }
      if (!p || !hasStory(b)) continue;
      if (!complete(p, b)) {
        if (log?.fails >= rule.fails && log.failedOn < today && p.storyDone && may(b.id)) weak.push({ id: b.id, slot: subject.slot, share: 0, n: log.fails, why: 'exam' });
        continue;
      }
      const r = recalled(items, log, p.storyAt ? dayOf(p.storyAt) : '');
      blocks.set(b.id, r);
      if (!goals.has(b.topicId)) goals.set(b.topicId, { n: 0, sum: 0, list: [] });
      const g = goals.get(b.topicId);
      g.n += r.n; g.sum += r.sum; g.list.push({ id: b.id, ...r });
    }
    for (const g of goals.values()) {
      const low = g.n >= rule.lzAnswers && g.sum / g.n < rule.share;
      for (const { id, n: k, sum: right } of g.list) {
        const share = k ? right / k : 1, own = k >= rule.answers && share < rule.share;
        if ((own || (low && k && share < rule.lzShare)) && may(id)) weak.push({ id, slot: subject.slot, share, n: k, why: own ? 'memory' : 'lernziel' });
      }
    }
    bySubject.set(subject.slot, (sum + USUAL * PRIOR) / (n + PRIOR));
  }
  return { weak: weak.sort((a, b) => a.share - b.share || b.n - a.n), subjects: bySubject, blocks };
}

const done = new WeakMap(); // once per plan: the plan is a new one after every answer
/** findWeak() for a plan from computePlan(), read from the device. */
export function strengthOf(plan, { prog, activity }) {
  if (!done.has(plan)) {
    const subjects = plan.subjects.filter((x) => !x.over);
    const work = memoryOf(subjects.flatMap((x) => x.st.blocks.map((b) => b.id)).filter((id) => prog.has(id)))
      .then((memory) => findWeak({ subjects, prog, activity, memory, history: plan.mega?.weak }));
    done.set(plan, work);
    work.catch(() => done.delete(plan));
  }
  return done.get(plan);
}
/** 0 (all known) … 1 (nothing known) per subject slot; an unknown subject counts as an average one. */
export const weakness = (strength, slot) => 1 - (strength?.subjects.get(slot) ?? USUAL);
