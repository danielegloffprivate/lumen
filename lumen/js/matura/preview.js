// Looks ahead: the next episodes of the Mega Story, step by step, with the same rules that pick the real steps
// (nextStep). It assumes that every exam is passed at the first try and that you always take the highlighted choice. Nothing is saved.
import { dayKey, addDays, getSettings } from '../core/store.js';
import { getCourses } from './course.js';
import { nextStep, getMega, episodeToday, nextReviewLevel, MIN_EPISODE, STORY_SCENES_PER_EPISODE } from './mega.js';
import { roomToRepeat, timeToRepeat, afterStep } from './choose.js';
import { strengthOf } from './weak.js';
import { REPETITION } from './structure.js';
import { subjectWork, opener, easyShare } from './plan.js';
import { QUESTION_MIN } from './estimate.js';

const VARIABLE = new Set(['review', 'explain', 'oral', 'repair', 'fresh']);
const STEP = new Set(['review', 'explain', 'oral']);
const breathe = () => new Promise((r) => setTimeout(r)); // working days out takes a while: let taps and drawing through

/**
 * @returns [{ day: 0 | 1 | …, goal, done, steps: [{ kind, fixed, subject, title, label, min, block, tasks }] }]
 * Steps of the same story in a row are one entry. fixed: a step of the path (story, exercise, exam, trainer); otherwise repetition. tasks: practice tasks inside a story step.
 */
export async function previewEpisodes(ctx, plan, days = 2) {
  const mega = structuredClone(await getMega());
  const prog = new Map(ctx.prog);
  const strength = await strengthOf(plan, ctx);
  const p2 = { ...plan, strength: { ...strength, weak: [...strength.weak] }, subjects: plan.subjects.map((x) => ({ ...x })), log: [...(plan.log || [])], failed: new Map(plan.failed) };
  const c2 = { ...ctx, prog, settings: ctx.settings || await getSettings(), courses: ctx.courses || await getCourses() }; // read once, not per step
  const today = await episodeToday(plan);
  const rhythm = plan.rhythm;
  let now = Date.now();
  let finished = [...prog.values()].some((p) => p.storyDone);
  const out = [];
  for (let day = 0; day < days; day++) {
    const first = day === 0;
    const goal = first ? today.goal : Math.max(MIN_EPISODE, Math.ceil(plan.today.restart ? plan.total.perDay * easyShare(plan.today.restart, day) : plan.today.target));
    let done = first ? today.progress : 0;
    const ep = { day, goal, done, complete: first && today.state === 'complete', steps: [] };
    out.push(ep);
    if (!first) newDay();
    let k = first ? today.steps : 0;
    while (!ep.complete && ep.steps.length < 80) {
      if (ep.steps.length % 4 === 0) await breathe();
      mega.current = { ...(mega.current || {}), date: dayKey(new Date(now)), steps: k++ };
      const { episode: s } = await nextStep(c2, { plan: p2, mega, now, auto: true });
      if (!s) return out;
      if (done >= goal) break;
      const step = { kind: s.kind, fixed: !VARIABLE.has(s.kind), subject: s.subject, title: s.title, label: s.label, min: s.min, block: s.block, tasks: 0 };
      // The questions before a new block take their time too.
      const min = finished && (s.isNew || s.kind === 'fresh') ? rhythm.echoes * QUESTION_MIN : 0;
      for (let k = 0; min && k < (timeToRepeat(p2, now) ? REPETITION.roundsFree : REPETITION.rounds) && roomToRepeat(p2, now, min, true); k++) {
        p2.log.push({ at: now, day: dayKey(new Date(now)), min, slot: s.subject.slot, type: 'echo', kind: 'again', round: true, blockId: null });
        done += min; now += min * 60000;
      }
      play(s, step);
      const last = ep.steps.at(-1);
      if (step.to && last?.to === step.from && last.block.id === step.block.id) Object.assign(last, { to: step.to, min: last.min + step.min, tasks: last.tasks + step.tasks, recall: step.recall });
      else ep.steps.push(step);
      done += s.min;
      now += s.min * 60000;
      finished ||= [...prog.values()].some((p) => p.storyDone);
    }
    now = new Date(`${addDays(dayKey(new Date(now)), 1)}T08:00:00`).getTime();
  }
  return out;

  // What failed the day before may be tried again: work out every subject's next step once more.
  function newDay() {
    for (const [id, f] of p2.failed) p2.failed.set(id, { ...f, today: dayKey(new Date(now)) < f.until });
    for (const x of p2.subjects) if (!x.over) refresh(x);
  }
  function refresh(x) {
    const w = subjectWork(x.blocks, prog, x.pace, mega, rhythm, now, p2.failed, opener(plan.waits, prog, rhythm.order?.[x.subject.slot]));
    Object.assign(x, { next: w.next, begun: w.begun, ready: w.ready, waiting: w.waiting });
    x.urgency = (w.minutes + (x.comingMinutes || 0)) / x.studyDays;
  }

  function play(s, step) {
    Object.assign(mega, afterStep(mega, s, now));
    p2.log.push({ at: now, day: dayKey(new Date(now)), min: s.min, slot: s.subject.slot, type: s.kind, kind: VARIABLE.has(s.kind) ? 'again' : 'path', step: STEP.has(s.kind), blockId: s.block?.id || null });
    if (!s.block) return;
    const id = s.block.id;
    const p = { ...(prog.get(id) || { id, storyStep: 0 }), lastPlayed: now };
    p.plays = { ...(p.plays || {}) };
    if (s.restart) { // it begins again (again.js)
      Object.assign(p, { storyStep: 0, storyDone: false, plays: {}, examPassed: false, mathSecure: false, restartedAt: now });
      p2.strength.weak = p2.strength.weak.filter((w) => w.id !== id);
      if (mega.replay) { mega.replay = { ...mega.replay }; delete mega.replay[id]; }
      p2.failed.delete(id);
    }
    prog.set(id, p);
    const game = /#\/play\/[^/]+\/(\w+)/.exec(s.href)?.[1];
    if (game) p.plays[game] = (p.plays[game] || 0) + 1;
    if (s.kind === 'review') mega.reviewed = { ...(mega.reviewed || {}), [id]: nextReviewLevel(mega.reviewed?.[id] || 0, 1) };
    if (s.kind === 'repair') p2.failed.set(id, { today: false, missed: 0 });
    if (s.kind === 'exam') p.examPassed = true;
    if (s.kind === 'secure') p.mathSecure = true;
    if (s.kind === 'story' || s.kind === 'continue') {
      p.storyAt = now;
      const scenes = s.block.story?.scenes || [];
      const replay = p.storyDone;
      const from = replay ? mega.replay?.[id] || 0 : p.storyStep || 0;
      const to = Math.min(scenes.length, from + STORY_SCENES_PER_EPISODE);
      step.tasks = scenes.slice(from, to).reduce((k, sc) => k + Math.min(rhythm.practice, sc.practice?.length || 0), 0);
      step.recall = to >= scenes.length ? rhythm.round : 0;
      Object.assign(step, { from, to, scenes: scenes.length, replay });
      if (replay) {
        mega.replay = { ...(mega.replay || {}) };
        if (to >= scenes.length) delete mega.replay[id]; else mega.replay[id] = to;
      } else { p.storyStep = to; p.storyDone = to >= scenes.length; }
    }
    for (const y of p2.subjects) if (y.subject.slot === s.subject.slot || (p.storyDone && y.waiting.length)) refresh(y);
  }
}
