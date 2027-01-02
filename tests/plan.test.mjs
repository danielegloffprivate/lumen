// The day's plan and the Mega Story, with the real ready-made blocks of one subject.
import assert from 'node:assert/strict';
import test, { before, mock } from 'node:test';
import { app, context, db, emptyDevice, student } from './app.mjs';

await app('games/index.js');
const store = await app('core/store.js');
const mega = await app('matura/mega.js');
const choose = await app('matura/choose.js');
const NOW = new Date(2026, 10, 10, 18).getTime();
// Exams soon enough that one subject alone gives a day well above the shortest one (10 minutes).
const SOON = { part1: '2027-04-20', part2: '2027-09-20' };
const at = (ms) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: ms }); };
before(async () => { at(NOW); await emptyDevice(); await student(['chemie'], SOON); });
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

test('an oral question needs a passed block, the subjects take turns, each once a day', () => {
  const now = Date.now(), day = store.dayKey(new Date(now));
  const subject = (slot, urgency) => ({ subject: { slot, name: slot }, urgency, st: { covered: 5, blocks: [{ id: `${slot}-1` }], syllabus: { exam: { oral: 'x' } } } });
  const asked = (slot, days) => ({ slot, type: 'oral-self', at: now - days * 864e5, day, min: 7 });
  const pick = (log, done) => choose.oralStep({
    now, allowed: () => true, mega: { history: [] }, prog: new Map(done.map((s) => [`${s}-1`, { storyDone: true, examPassed: true }])), plan: { log, subjects: [subject('a', 9), subject('b', 1)] },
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
  await emptyDevice(); await student(['chemie'], SOON);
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
  await emptyDevice(); await student(['chemie'], SOON);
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

test('the time left between the steps is the one Home shows, also right after something was saved', async () => {
  const { megaDay } = await app('views/common.js');
  for (const min of [0, 12, 7]) {
    if (min) await study(min);
    const { ep } = await today(), day = await megaDay();
    assert.equal(day.left, Math.round(ep.fullLeft));
    assert.deepEqual(day.ep, ep);
  }
});

/* ---- the numbers of the plan ---- */
test('no day is longer than five hours; what does not fit is said, and the order takes the important blocks first', async (t) => {
  t.after(() => at(NOW));
  await emptyDevice(); await student(['chemie'], SOON);
  const cfg = await store.getMatura(), { MAX_DAY } = await app('matura/plan.js'), { coreFirst } = await app('matura/course.js');
  assert.equal((await context()).plan.total.short, 0);
  await store.setMatura({ ...cfg, dates: { part1: '2026-11-15', part2: '2026-11-15' } });
  const { plan } = await context(), x = plan.subjects.find((s) => s.subject.optionId === 'chemie');
  assert.equal(plan.total.perDay, MAX_DAY);
  assert.ok(plan.today.target <= MAX_DAY && plan.total.short > 0);
  assert.deepEqual(new Set(x.blocks.map((b) => b.id)), new Set(x.st.blocks.map((b) => b.id)), 'nothing is dropped');
  const b = (id, topicId) => ({ id, topicId, order: 0 });
  const course = { blocks: { a1: {}, a2: { after: ['a1'] }, a3: { after: ['a2'] }, b1: {}, b2: {}, b3: { after: ['b2'] }, c1: { after: ['a2'] } } };
  const list = [b('a1', 'a'), b('a2', 'a'), b('a3', 'a'), b('b1', 'b'), b('b2', 'b'), b('b3', 'b'), b('c1', 'c')];
  assert.deepEqual(coreFirst(list, course, () => 'new').map((y) => y.id), ['a1', 'a2', 'a3', 'b2', 'b1', 'b3', 'c1']);
  assert.equal(coreFirst(list, course, (y) => (y.id === 'b1' ? 'begun' : 'new'))[0].id, 'b1');
});

test('after a break the day grows back in small steps', async () => {
  const { restart, easyShare } = await app('matura/plan.js');
  const days = ['2026-10-01', '2026-10-20', '2026-10-21', '2026-10-22', '2026-10-23', '2026-10-24', '2026-10-25'];
  const share = days.slice(1).map((d, k) => easyShare(restart(days.slice(0, k + 1), d)));
  assert.deepEqual(share, [0.5, 0.6, 0.7, 0.8, 0.9, 1]);
});

test('repetition keeps to its share, and the plan counts with the share you really had', async () => {
  const { roomToRepeat } = choose, { measureRepeat, pathOrAgain } = await app('matura/estimate.js');
  const { repeatShare, repeatFactor, REPEAT_MAX } = await app('matura/rhythm.js');
  assert.equal(repeatShare(), REPEAT_MAX);
  assert.ok(repeatShare({ echoes: 3, review: 5, explain: 10, oral: 0 }) < REPEAT_MAX);
  assert.equal(repeatFactor({ share: 0.5 }), 2);
  const now = Date.now(), day = store.dayKey(), log = (kind, min, step = false) => ({ day, at: now, kind, min, step, round: kind === 'again' && !step });
  const plan = (...l) => ({ subjects: [{ next: {} }], log: l });
  assert.ok(roomToRepeat(plan(log('path', 40)), now, 3, true));
  assert.ok(!roomToRepeat(plan(log('path', 40), log('again', 14)), now, 3, true), 'enough questions for now');
  assert.ok(roomToRepeat(plan(log('path', 80), log('again', 30)), now, 3), 'a review has its own part');
  assert.ok(roomToRepeat({ subjects: [{ next: null }], log: [log('again', 90)] }, now, 3), 'no limit when everything is learned');
  const a = (type, d, min, game) => ({ type, game, day: d, ms: min * 6e4, blockId: 'x' });
  const acts = [a('scene', '2026-11-01', 10), a('game', '2026-11-01', 3, 'sort'), a('game', '2026-11-01', 3, 'sort'), a('exam-part', '2026-11-01', 2),
    a('exam', '2026-11-01', 8), a('exam-part', '2026-11-02', 2), a('exam', '2026-11-02', 8), a('echo', '2026-11-02', 900), a('trial', '2026-11-02', 90)];
  assert.deepEqual(pathOrAgain(acts), ['path', 'path', 'again', 'path', 'path', 'again', 'again', 'again', null]);
  assert.equal(measureRepeat(acts, 0.35, 0, '2026-11-03'), 0.01, 'it moves slowly');
});

test('an exam you left before the end belongs to the first way through the block', async () => {
  const { firstPass } = await app('matura/estimate.js');
  const a = (type, min) => ({ type, blockId: 'x', ms: min * 6e4 });
  assert.equal(firstPass([a('scene', 10), a('exam-part', 3), a('exam', 6), a('exam-part', 4), a('exam', 9)]).get('x'), 19);
});

test('a day keeps the length it began with while repetition waits, and never gets longer than it needs to be', async () => {
  const { withRepeat, MAX_DAY } = await app('matura/plan.js');
  assert.equal(withRepeat({ learn: 50, base: 190, waiting: 500 }), 190);
  assert.equal(withRepeat({ learn: 50, base: 190, waiting: 20 }), 70, 'no artificial work');
  assert.equal(withRepeat({ learn: 50, base: 190, waiting: 0 }), 50);
  assert.equal(withRepeat({ learn: 200, base: 190, waiting: 500 }), 200, 'the usual repetition is in it already');
  assert.equal(withRepeat({ learn: 200, base: 190, waiting: 500, last: 30 }), 230);
  assert.equal(withRepeat({ learn: 290, base: 190, waiting: 500, last: 30 }), MAX_DAY);
});

test('today\'s learning is done: the rest of the day is for repetition; near an exam repetition gets the bigger share', async () => {
  const now = Date.now(), day = store.dayKey(), log = [{ day, at: now, kind: 'path', min: 40 }, { day, at: now, kind: 'again', min: 60, round: true }];
  const plan = (path, parts = []) => ({ subjects: [{ next: {} }], log, today: { path }, parts });
  assert.ok(!choose.roomToRepeat(plan(null), now, 3, true));
  assert.ok(!choose.roomToRepeat(plan(41), now, 3, true), 'first the learning');
  assert.ok(choose.roomToRepeat(plan(40), now, 3, true));
  assert.ok(choose.roomToRepeat(plan(null, [{ final: true, toExam: 5 }]), now, 3, true));
});

test('all blocks are done early: the day stays as long as questions wait, then it is short', async (t) => {
  t.after(() => at(NOW));
  await emptyDevice(); await student(['chemie'], SOON);
  const blocks = (await db.all('blocks')), { recordAnswers, itemsOf } = await app('core/memory.js');
  const first = (await context()).plan.total.perDay;
  for (const b of blocks) await store.updateProgress(b.id, (p) => Object.assign(p, { storyDone: true, storyStep: 99, examPassed: true, mathSecure: true, lastPlayed: Date.now() }));
  const answers = blocks.flatMap((b) => itemsOf(b).filter((x) => /^[px]:/.test(x.key)).slice(0, 8).map((x) => ({ blockId: b.id, key: x.key, ok: true, sure: true })));
  await recordAnswers(answers);
  at(NOW + 864e5);
  const quiet = (await context()).plan;
  assert.ok(quiet.allDone && quiet.today.target <= 15, 'nothing is due yet');
  at(NOW + 10 * 864e5);
  const { plan } = await context();
  assert.ok(plan.total.perDay > quiet.total.perDay && plan.total.perDay <= first + 1);
  assert.ok(Number.isFinite(plan.total.perWeek));
  const ep = await mega.episodeToday(plan);
  assert.ok(!ep.fresh && ep.fullLeft > 15);
  assert.ok((await mega.questionsNow(plan)).length > 0);
});

test('the second part may begin a few days before the first, but not a session before', async () => {
  const { dateProblem, datesClash } = await app('views/setup-rules.js'), at = (part1, part2) => [dateProblem(2, part2, { part1 }, '2027-01-02'), datesClash({ dates: { part1, part2 } })];
  assert.deepEqual(at('2027-08-16', '2027-08-12'), ['', false]);
  assert.match(at('2027-08-16', '2027-02-12')[0], /before your first part/);
  assert.equal(at('2027-08-16', '2027-02-12')[1], true);
});

test('at most RETRIES older open blocks come between two new ones', async () => {
  const { RETRIES } = await app('matura/structure.js');
  const open = (id) => ({ block: { id }, kind: 'exam', at: 1, min: 5, label: '', href: '' });
  const x = { subject: { slot: 'a', name: 'A' }, begun: ['o1', 'o2', 'o3', 'o4'].map(open), ready: [open('new')], waiting: [], st: { blocks: [] } };
  const c = { plan: { subjects: [x] }, mega: { turn: { last: { slot: 'a' }, block: 'gone', at: 1 } }, strength: { weak: [] }, allowed: () => true, now: Date.now(), prog: new Map() };
  const seen = [];
  for (let s; (s = choose.unfinished(c, 1)) && seen.length < 9;) {
    seen.push(s.block.id);
    c.mega = choose.afterStep(c.mega, { ...s, subject: x.subject }, c.now);
    x.begun = x.begun.filter((b) => b.block.id !== s.block.id);
  }
  assert.equal(seen.length, RETRIES);
  x.ready = [];
  assert.ok(choose.unfinished(c, 1), 'without new blocks all of them come');
});
