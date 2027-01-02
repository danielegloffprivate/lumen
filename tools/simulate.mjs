// Plays the Mega Story for months with an imagined learner and the app's own rules: is every block done before the exam?
//
//   node tools/simulate.mjs [--subjects chemie,physik] [--start 2027-01-04] [--part1 2027-09-01] [--part2 2027-09-01]
//                           [--choice plan|stay|change|random] [--level 0.85] [--weak chemie:0.6] [--days 400] [--log]
// --level: the share of questions the learner gets right just after the lesson; --weak: another level for some subjects.
// What was learned fades until it is asked again, in a weak subject faster. Prints one line a month and a summary.
import { mock } from 'node:test';
import { parseArgs } from 'node:util';
import { app, context, db, emptyDevice, student } from '../tests/app.mjs';

const { values: o } = parseArgs({ options: { subjects: { type: 'string' }, start: { type: 'string', default: '2027-01-04' }, part1: { type: 'string', default: '2027-09-01' },
  part2: { type: 'string', default: '2027-09-01' }, choice: { type: 'string', default: 'plan' }, level: { type: 'string', default: '0.85' }, weak: { type: 'string', default: '' },
  days: { type: 'string', default: '400' }, log: { type: 'boolean', default: false } } });
const ALL = ['mathematik', 'physik', 'chemie', 'biologie', 'geschichte', 'geographie', 'deutsch', 'franzoesisch', 'englisch', 'sf-physik-am', 'musik', 'ef-pp'];
const levels = Object.fromEntries(o.weak.split(',').filter(Boolean).map((x) => x.split(':')));
let seed = 7;
const random = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

// The lessons are never changed here: copying them at every read would take most of the time.
const copy = globalThis.structuredClone;
globalThis.structuredClone = (v) => (v?.story && v.id ? v : copy(v));

let now = new Date(`${o.start}T09:00:00`).getTime();
const clock = (ms) => { now = ms; mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now }); };
clock(now);
const [store, mega, memory, { MAX_DAY }] = await Promise.all(['core/store.js', 'matura/mega.js', 'core/memory.js', 'matura/plan.js'].map(app));
await app('games/index.js');
await emptyDevice();
await student(o.subjects ? o.subjects.split(',') : ALL, { part1: o.part1, part2: o.part2 }, { kunst: 'musik', schwerpunkt: 'sf-physik-am', ergaenzung: 'ef-pp' });

const tries = new Map();
const strength = new Map(); // block → how well it sits: { at, s: days until it fades }
const optionOf = (id) => id.replace(/^rm-/, '').match(/^(sf-physik-am|ef-pp|[a-z]+)/)[1];
const level = (id) => Number(levels[optionOf(id)] ?? levels[id.split('-')[1]] ?? o.level);
/** Does the learner know a question of this block now? */
function knows(id) {
  const m = strength.get(id), l = level(id);
  if (!m) return random() < l;
  return random() < l * Math.exp(-(now - m.at) / 864e5 / m.s) + (1 - l) * 0.1;
}
const learn = (id, more = 1.6) => { const m = strength.get(id); strength.set(id, { at: now, s: Math.min(200, (m?.s || 30 * level(id) ** 4) * more) }); };
const log = (entry, min) => store.logActivity({ ms: min * 6e4, ...entry });
const pass = async (min) => clock(now + min * 6e4);

async function play(step, x) {
  const id = step.block?.id, topicId = step.block?.topicId, lb = step.block, min = step.min;
  const undo = await mega.startStep(step);
  if (undo) count.again.push(`${store.dayKey()} ${id} ${step.restart.why} ${step.restart.share.toFixed(2)}`);
  await pass(min);
  if (step.kind === 'story' || step.kind === 'continue') {
    const p = await store.getProgress(id), scenes = lb.story.scenes, from = p.storyStep || 0, to = Math.min(scenes.length, from + mega.STORY_SCENES_PER_EPISODE);
    learn(id, from ? 1 : 1.6);
    const answers = memory.practiceOf(lb).filter((t) => t.scene >= from && t.scene < to).map((t) => ({ blockId: id, key: t.key, ok: knows(id), sure: random() < 0.85 }));
    await memory.recordAnswers(answers);
    await log({ type: 'scene', blockId: id, topicId, score: answers.filter((a) => a.ok).length, max: answers.length }, min);
    await store.updateProgress(id, (q) => { q.storyStep = to; q.storyAt = q.lastPlayed = now; q.storyDone = to >= scenes.length; });
    await mega.stepDone();
  } else if (step.kind === 'exam') {
    const n = 15;
    let right = 0;
    for (let k = 0; k < n; k++) if (random() < level(id) + 0.07 + Math.min(0.15, 0.04 * (tries.get(id) || 0))) right++;
    const passed = right / n >= 0.8;
    tries.set(id, (tries.get(id) || 0) + 1); // each try and what follows it helps a little
    if (!passed) await memory.recordAnswers((lb.exam || []).slice(0, n - right).map((q) => ({ blockId: id, key: memory.keyFor('x', q.question), ok: false, sure: null })));
    await log({ type: 'exam', blockId: id, topicId, score: right, max: n, passed }, min);
    count.exams++; if (!passed) count.failed++;
    await store.updateProgress(id, (q) => { q.examAttempts = (q.examAttempts || 0) + 1; if (passed) q.examPassed = true; q.lastPlayed = now; });
    await mega.stepDone();
  } else if (step.kind === 'oral') { await log({ type: 'oral', subject: x.slot, score: 3, max: 5 }, min); await mega.stepDone(); } else {
    const game = step.kind === 'repair' ? 'repair' : /#\/play\/[^/]+\/([\w-]+)/.exec(step.href)?.[1];
    const score = Array.from({ length: 5 }, () => knows(id)).filter(Boolean).length;
    learn(id, 1.3);
    await store.updateProgress(id, (q) => { q.plays = { ...q.plays, [game]: (q.plays?.[game] || 0) + 1 }; q.lastPlayed = now; if (step.kind === 'secure') q.mathSecure = true; });
    await log({ type: 'game', game, blockId: id, topicId, score, max: 5 }, min);
    await mega.stepDone({ blockId: id, game, score, max: 5 });
  }
}

const count = { exams: 0, failed: 0, again: [], minutes: {}, kinds: {}, days: 0, questions: 0, right: 0, choices: 0, subjectsADay: [] };
const exam = Math.max(...[o.part1, o.part2].map((d) => new Date(`${d}T09:00:00`).getTime()));
let finished = null, left = 0, total = 0, last = null, broken = 0, early = 0;
for (let day = 0; day < Number(o.days) && now < exam; day++) {
  const key = store.dayKey();
  let steps = 0, seen = new Set(), line = [];
  if (new Date(now).getDay() !== 0) for (; steps < 120; steps++) { // Sundays off
    const ctx = await context(), { plan } = ctx;
    if (!plan.ready) break;
    const ep = await mega.episodeToday(plan);
    left = plan.total.blocksLeft; total = plan.subjects.reduce((s, x) => s + x.st.blocks.length, 0);
    if (!left && !finished) finished = key;
    if (ep.state === 'complete') break;
    const { episode: step } = await mega.nextStep(ctx, { plan });
    if (!step) break;
    // The block left halfway yesterday has to be the first one today.
    if (!steps && last?.block && step.block?.id !== last.block) broken++;
    if (ep.state === 'new') await mega.beginEpisode(ep, plan);
    const min = (k, m) => { count.minutes[k] = (count.minutes[k] || 0) + m; };
    if (step.kind === 'choice') {
      const { stay, change, others, best } = step, list = [stay, change, ...others].filter(Boolean);
      count.choices++;
      const pick = o.choice === 'stay' ? stay || change : o.choice === 'change' ? change || stay : o.choice === 'random' ? list[Math.floor(random() * list.length)] : best;
      await mega.pickSubject(pick.x.subject.slot);
      continue;
    }
    line.push(step.kind === 'questions' ? `?${step.items.length}` : `${step.subject.optionId.slice(0, 5)}:${step.kind}${step.restart ? '!' : ''}`);
    count.kinds[step.kind] = (count.kinds[step.kind] || 0) + 1;
    if (step.kind === 'questions') {
      const answers = step.items.map(({ item, lb }) => ({ blockId: lb.id, key: item.key, ok: knows(lb.id), sure: random() < 0.85 }));
      answers.forEach((a) => learn(a.blockId, a.ok ? 1.15 : 1.05));
      await pass(step.min);
      await memory.recordAnswers(answers);
      const score = answers.filter((a) => a.ok).length;
      await log({ type: 'echo', round: true, blockId: answers[0].blockId, topicId: step.items[0].lb.topicId, score, max: answers.length }, step.min);
      await mega.roundDone();
      count.questions += answers.length; count.right += score; min('questions', step.min);
      continue;
    }
    if (step.isNew && [...plan.waits.get(step.block.id) || []].some((id) => !ctx.prog.get(id)?.storyDone)) early++; // what it needs wasn't taught yet
    seen.add(step.subject.optionId); min(step.subject.optionId, step.min);
    await play(step, step.subject);
  }
  const ctx = await context(), { plan } = ctx;
  if (!plan.ready) break;
  const open = plan.subjects.flatMap((x) => x.begun).filter((b) => !plan.failed.has(b.block.id)).sort((a, b) => b.at - a.at)[0]; // (a failed exam has its own days)
  if (steps) { count.days++; count.subjectsADay.push(seen.size); last = { block: open?.block.id || null }; }
  if (o.log && steps) console.log(key, Math.round(plan.today.done), 'min', line.join(' '));
  else if (key.endsWith('-01') || !day) console.log(key, `goal ${Math.round(plan.total.perDay)} min, ${left} of ${total} blocks left${plan.total.short ? `, ${plan.total.short} min too much` : ''}`);
  clock(new Date(`${store.addDays(key, 1)}T09:00:00`).getTime());
}
const sum = (list) => list.reduce((a, b) => a + b, 0);
console.log(JSON.stringify({ choice: o.choice, level: o.level, weak: o.weak, finished, left, total, maxDay: MAX_DAY, hoursADay: +(sum(Object.values(count.minutes)) / 60 / count.days).toFixed(2),
  exams: count.exams, failed: count.failed, startedAgain: count.again.length, questionsADay: Math.round(count.questions / count.days), knownShare: +(count.right / count.questions).toFixed(2),
  subjectsADay: +(sum(count.subjectsADay) / count.days).toFixed(1), choicesADay: +(count.choices / count.days).toFixed(1), notContinued: broken, tooEarly: early, hours: Object.fromEntries(Object.entries(count.minutes).map(([k, m]) => [k, Math.round(m / 60)])), kinds: count.kinds }));
if (o.log) console.log(count.again.join('\n'));
await db.close?.();
process.exit(0);
