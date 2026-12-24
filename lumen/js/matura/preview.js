// Looks ahead: the next episodes of the Mega Story, step by step, with the same rules that pick the real steps
// (nextStep). It assumes that every exam is passed at the first try. Nothing is saved.
import { dayKey, getSettings } from '../core/store.js';
import { getCourses } from './course.js';
import { nextStep, getMega, episodeToday, EXTRA, MIN_EPISODE, STORY_SCENES_PER_EPISODE } from './mega.js';
import { subjectWork } from './plan.js';

const VARIABLE = new Set(['review', 'explain', 'oral']);

/**
 * @returns [{ day: 0 | 1 | …, goal, done, warmup, steps: [{ kind, fixed, subject, title, label, min, block, tasks }] }]
 * Steps of the same story in a row are one entry. fixed: a step of the path (story, exercise, exam, trainer); otherwise repetition. tasks: practice tasks inside a story step.
 */
export async function previewEpisodes(ctx, plan, days = 2) {
  const mega = structuredClone(await getMega());
  const prog = new Map(ctx.prog);
  const p2 = { ...plan, subjects: plan.subjects.map((x) => ({ ...x })) };
  const c2 = { ...ctx, prog, settings: ctx.settings || await getSettings(), courses: ctx.courses || await getCourses() }; // read once, not per step
  const today = await episodeToday(plan);
  const rhythm = plan.rhythm;
  let now = Date.now();
  let finished = [...prog.values()].some((p) => p.storyDone);
  const out = [];
  let prefer = today.state === 'new' && mega.cliff && mega.cliff.date !== dayKey() ? mega.cliff.slot : null;
  for (let day = 0; day < days; day++) {
    const first = day === 0;
    const goal = first ? today.goal : Math.max(MIN_EPISODE, Math.ceil(plan.today.target * EXTRA));
    let done = first ? today.progress : 0;
    const ep = { day, goal, done, complete: first && today.state === 'complete', warmup: finished && (!first || today.steps < 1) ? rhythm.echoes : 0, steps: [] };
    out.push(ep);
    while (!ep.complete && ep.steps.length < 80) {
      const { episode: s } = await nextStep(c2, { plan: p2, mega, now, prefer, material: false });
      if (!s) return out;
      prefer = null;
      if (done >= goal && !s.left) { prefer = s.subject.slot; break; } // an open story is finished first
      const step = { kind: s.kind, fixed: !VARIABLE.has(s.kind), subject: s.subject, title: s.title, label: s.label, min: s.min, block: s.block, tasks: 0 };
      play(s, step);
      const last = ep.steps.at(-1);
      if (step.to && last?.to === step.from && last.block.id === step.block.id) Object.assign(last, { to: step.to, min: last.min + step.min, tasks: last.tasks + step.tasks, recall: step.recall });
      else ep.steps.push(step);
      done += s.min;
      now += s.min * 60000;
      finished ||= [...prog.values()].some((p) => p.storyDone);
    }
    now = new Date(now).setHours(24, 0, 0, 0) + 8 * 36e5; // the next morning
  }
  return out;

  function play(s, step) {
    const n = (mega.legs || 0) + 1;
    mega.legs = n;
    mega.history = [...(mega.history || []), s.subject.slot].slice(-12);
    const mark = { review: 'lastReview', explain: 'lastExplain', oral: 'lastOral' }[s.kind];
    if (mark) mega[mark] = n;
    if (!s.block) return;
    const id = s.block.id;
    const p = { ...(prog.get(id) || { id, storyStep: 0 }), lastPlayed: now };
    p.plays = { ...(p.plays || {}) };
    prog.set(id, p);
    const game = /#\/play\/[^/]+\/(\w+)/.exec(s.href)?.[1];
    if (game) p.plays[game] = (p.plays[game] || 0) + 1;
    if (s.kind === 'review') mega.reviewed = { ...(mega.reviewed || {}), [id]: (mega.reviewed?.[id] || 0) + 1 };
    if (s.kind === 'exam') p.examPassed = true;
    if (s.kind === 'secure') p.mathSecure = true;
    if (s.kind === 'story' || s.kind === 'continue') {
      const scenes = s.block.story?.scenes || [];
      const replay = p.storyDone;
      const from = replay ? mega.replay?.[id] || 0 : p.storyStep || 0;
      const to = Math.min(scenes.length, from + STORY_SCENES_PER_EPISODE);
      step.tasks = scenes.slice(from, to).reduce((k, sc) => k + Math.min(rhythm.practice, sc.practice?.length || 0), 0);
      step.recall = to >= scenes.length ? rhythm.round : 0;
      Object.assign(step, { from, to, scenes: scenes.length, replay });
      if (replay) {
        mega.replay = { ...(mega.replay || {}) };
        mega.replayDay = { ...(mega.replayDay || {}), [id]: dayKey() };
        if (to >= scenes.length) delete mega.replay[id]; else mega.replay[id] = to;
      } else { p.storyStep = to; p.storyDone = to >= scenes.length; }
    }
    // The subject's next step and how urgent it is now.
    const x = p2.subjects.find((y) => y.subject.slot === s.subject.slot);
    const w = subjectWork(x.blocks, prog, x.pace, mega, rhythm, now);
    x.next = w.next;
    x.urgency = (w.minutes + x.openMinutes) / x.studyDays;
  }
}
