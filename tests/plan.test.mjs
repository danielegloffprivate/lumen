// The day's plan and the Mega Story, with the real ready-made blocks of one subject.
import assert from 'node:assert/strict';
import test, { before, mock } from 'node:test';
import { app, context, db, emptyDevice, student } from './app.mjs';

await app('games/index.js');
const store = await app('core/store.js');
const mega = await app('matura/mega.js');
const choose = await app('matura/choose.js');
const NOW = new Date(2026, 10, 10, 18).getTime();
const at = (ms) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: ms }); };
before(async () => { at(NOW); await emptyDevice(); await student(['chemie']); });
test.after(() => mock.timers.reset());
const study = (min) => store.logActivity({ type: 'game', ms: min * 6e4, blockId: 'rm-chemie-chemie-01-1', topicId: 'rm-chemie-chemie-01' });
const today = async () => { const ctx = await context(); return { ctx, ep: await mega.episodeToday(ctx.plan) }; };

test('there is a plan: minutes for today and a concrete next step', async () => {
  const { ctx, ep } = await today();
  assert.ok(ctx.plan.ready);
  assert.ok(ctx.plan.today.target > 0 && ctx.plan.today.target <= 600);
  assert.equal(ep.state, 'new');
  const r = await mega.nextStep(ctx, { plan: ctx.plan, material: false }), step = r.step || r.episode;
  assert.equal(step.kind, 'story');
  assert.match(step.href, /^#\/story\/rm-chemie-/);
});

test('the total of the day stays visible and only shrinks by studying', async () => {
  const a = (await today()).ep;
  assert.ok(a.total >= a.left && a.left > 0);
  await study(5); // (the last stretch of a day is never under 10 minutes, so not too much here)
  const b = (await today()).ep;
  assert.equal(b.total, a.total);
  assert.ok(Math.abs(a.left - b.left - 5) < 1.5, `${a.left} → ${b.left}`);
});

test('the legs add up to the day', async () => {
  const { ep } = await today();
  assert.ok(Math.abs(ep.legs.reduce((s, l) => s + l.goal, 0) - ep.total) < 1);
  assert.equal(ep.leg.of, ep.legs.length);
  assert.ok(ep.leg.n >= 1 && ep.leg.n <= ep.leg.of && ep.leg.left <= ep.leg.goal);
  for (const l of ep.legs) assert.ok(l.done <= l.goal && (ep.total < 45 || (l.goal >= 20 && l.goal <= 50)), JSON.stringify(l));
});

test('"5 minutes today" makes the day short, and it can be taken back', async () => {
  const { ctx, ep } = await today();
  await mega.beginEpisode(ep, ctx.plan);
  await mega.shrinkEpisode();
  let e = (await today()).ep;
  assert.equal(e.mini, true);
  assert.ok(e.left <= 6, `${e.left} min left`);
  const normal = e.full;
  await study(8); // longer than the 5 minutes: the whole day shrinks by all of it
  e = (await today()).ep;
  assert.equal(e.state, 'complete');
  assert.ok(Math.abs(e.fullLeft - (normal - ctx.plan.today.done - 8)) < 1.5, `${e.fullLeft} of ${normal}`);
  await mega.growEpisode();
  e = (await today()).ep;
  assert.equal(e.mini, false);
  assert.equal(e.state, 'running');
  assert.equal(e.left, e.fullLeft);
});

test('an oral question needs a finished story, the subjects take turns, each once a day', () => {
  const now = Date.now(), day = store.dayKey(new Date(now));
  const subject = (slot, urgency) => ({ subject: { slot, name: slot }, urgency, st: { covered: 5, blocks: [{ id: `${slot}-1` }], syllabus: { exam: { oral: 'x' } } } });
  const asked = (slot, days) => ({ slot, type: 'oral', at: now - days * 864e5, day, min: 7 });
  const pick = (log, done) => choose.oralStep({
    now, allowed: () => true, mega: { history: [] }, prog: new Map(done.map((s) => [`${s}-1`, { storyDone: true }])), plan: { log, subjects: [subject('a', 9), subject('b', 1)] },
  })?.x.subject.slot;
  assert.equal(pick([], []), undefined);
  assert.equal(pick([], ['b']), 'b');
  assert.equal(pick([asked('b', 5), asked('a', 2)], ['a', 'b']), 'b');
  assert.equal(pick([asked('a', 0)], ['a']), undefined);
});

test('"Skip for now" leaves a block out, and it can be taken back', async () => {
  const next = async () => { const { ctx } = await today(); const r = await mega.nextStep(ctx, { plan: ctx.plan, material: false }); return (r.step || r.episode).block.id; };
  const first = await next();
  await mega.deferBlock(first);
  assert.notEqual(await next(), first);
  await mega.undoDefer(first);
  assert.equal(await next(), first);
});

test('the block exam comes after the story, and passing it leads on', async () => {
  const id = 'rm-chemie-chemie-01-1', planned = async () => (await context()).plan.subjects.find((s) => s.subject.optionId === 'chemie').next;
  await store.updateProgress(id, (p) => { p.storyDone = true; p.storyStep = 99; p.lastPlayed = Date.now(); });
  assert.equal((await planned()).block.id, id);
  assert.notEqual((await planned()).kind, 'story');
  await store.updateProgress(id, (p) => { p.examPassed = true; p.mathSecure = true; });
  const lb = await db.get('blocks', id);
  assert.ok(store.blockDone(await store.getProgress(id), lb));
});

test('a failed exam rests for today; the next day come the mistakes, then the exam, or first the story if you chose that', async (t) => {
  t.after(() => at(NOW));
  await emptyDevice(); await student(['chemie']);
  const { recordAnswers, keyFor } = await app('core/memory.js');
  const id = 'rm-chemie-chemie-01-1', lb = await db.get('blocks', id);
  const step = async () => (await context()).plan.subjects.find((s) => s.subject.optionId === 'chemie').next;
  const plays = Object.fromEntries((await app('core/registry.js')).gamesFor(lb).map((g) => [g.id, 1]));
  await store.updateProgress(id, (p) => Object.assign(p, { storyDone: true, storyStep: 99, plays, examAttempts: 1, examBest: 0.4, lastPlayed: Date.now() }));
  await recordAnswers(lb.exam.slice(0, 3).map((q) => ({ blockId: id, key: keyFor('x', q.question), ok: false, sure: null })));
  await store.logActivity({ type: 'exam', ms: 6e5, score: 4, max: 10, passed: false, blockId: id });
  assert.notEqual((await step()).block.id, id, 'not twice on one day');
  at(NOW + 864e5);
  assert.deepEqual([(await step()).block.id, (await step()).kind], [id, 'repair']);
  await store.logActivity({ type: 'game', game: 'repair', ms: 6e4, blockId: id });
  assert.equal((await step()).kind, 'exam');
  await mega.setReplay(id, 0);
  assert.equal((await step()).kind, 'story');
});

test('after the first exam part, its work leaves the day at once', async () => {
  const goalOn = async (date) => { at(new Date(`${date}T10:00:00`).getTime()); return (await context()).plan; };
  const cfg = await store.getMatura(), kept = await db.get('kv', 'dayGoal');
  await store.setMatura({ ...cfg, dates: { part1: '2026-12-01', part2: '2027-08-20' } });
  assert.ok((await goalOn('2026-11-30')).total.perDay > 100);
  const after = await goalOn('2026-12-01');
  assert.equal(after.total.perDay, after.total.needPerDay);
  await store.setMatura(cfg);
  if (kept) await db.put('kv', kept);
  at(NOW);
});

test('a wrong calculation in a failed exam is asked again the next day, before the next try', async (t) => {
  t.after(() => at(NOW));
  await emptyDevice(); await student(['chemie']);
  const drafts = await app('core/drafts.js'), id = 'rm-chemie-chemie-01-1';
  const planned = async () => (await context()).plan.subjects.find((s) => s.subject.optionId === 'chemie').next;
  const { handsOnFor } = await app('core/registry.js');
  const plays = Object.fromEntries(handsOnFor(await db.get('blocks', id), await store.getProgress(id)).map((g) => [g.id, 1]));
  await store.updateProgress(id, (p) => { p.storyDone = true; p.storyStep = 99; p.plays = plays; p.examPassed = false; p.lastPlayed = Date.now(); });
  await store.logActivity({ type: 'exam', ms: 6e5, score: 9, max: 19, passed: false, blockId: id, topicId: 'rm-chemie-chemie-01' });
  await drafts.rememberKinds(id, ['t1', 't2']);
  await drafts.rememberKinds(id, ['t2']);
  assert.deepEqual(await drafts.missedKinds(id), ['t1', 't2']);
  assert.notEqual((await planned()).block.id, id, 'not again on the same day');
  at(NOW + 864e5);
  assert.equal((await planned()).kind, 'repair');
  await drafts.forgetKind(id, 't1');
  await drafts.forgetKind(id, 't2');
  assert.equal((await planned()).kind, 'exam');
});

test('with several started stories, the one you are in goes on', async () => {
  const { rankSubjects } = await app('matura/choose.js');
  const now = Date.now(), day = store.dayKey(new Date(now));
  const subject = (slot, urgency) => ({ subject: { slot }, urgency, next: { kind: 'story', open: true, scene: 3, min: 10 } });
  const plan = { subjects: [subject('chemie', 9), subject('physik', 1)], log: [{ slot: 'physik', at: now, day, min: 20, type: 'scene' }] };
  const [first] = rankSubjects({ plan, mega: { history: ['physik'] }, prefer: null, now, allowed: () => true });
  assert.equal(first.subject.slot, 'physik');
});

test('the time left between the steps is the one Home shows, also right after something was saved', async () => {
  const { megaDay } = await app('views/common.js');
  for (const min of [0, 12, 7]) {
    if (min) await study(min);
    const { ep } = await today(), day = await megaDay();
    assert.equal(day.left, Math.round(ep.fullLeft));
    assert.deepEqual(day.ep, ep);
  }
});
