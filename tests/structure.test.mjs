// The fixed structure of the Mega Story: started block, weak block, choice, repetition, new block (matura/structure.js).
import assert from 'node:assert/strict';
import test, { before, mock } from 'node:test';
import { app, context, db, emptyDevice, student } from './app.mjs';

await app('games/index.js');
const store = await app('core/store.js'), mega = await app('matura/mega.js'), memory = await app('core/memory.js');
const { findWeak, recalled } = await app('matura/weak.js'), { WEAK } = await app('matura/structure.js');
const { afterStep, tightPart } = await app('matura/choose.js'), { orderBlocks, getCourses, waitsOn } = await app('matura/course.js');
const DAY = 864e5, NOW = new Date(2026, 10, 10, 9).getTime(), DATES = { part1: '2027-08-20', part2: '2027-08-20' };
const at = (ms) => { mock.timers.reset(); mock.timers.enable({ apis: ['Date'], now: ms }); };
before(async () => { at(NOW); await emptyDevice(); await student(['chemie', 'biologie'], DATES); });
test.after(() => mock.timers.reset());

const next = async (opts = {}) => { const ctx = await context(); return (await mega.nextStep(ctx, { plan: ctx.plan, ...opts })).episode; };
async function begin(step) { const { plan } = await context(), ep = await mega.episodeToday(plan); if (ep.state === 'new') await mega.beginEpisode(ep, plan); return mega.startStep(step); }
/** Completes a block as if its exam was passed now. */
async function finish(id) {
  const lb = await db.get('blocks', id);
  await store.logActivity({ type: 'exam', ms: 6e5, score: 9, max: 10, passed: true, blockId: id, topicId: lb.topicId });
  await store.updateProgress(id, (p) => Object.assign(p, { storyStep: 99, storyDone: true, examPassed: true, mathSecure: true, storyAt: Date.now(), lastPlayed: Date.now() }));
  await memory.recordAnswers(memory.itemsOf(lb).filter((x) => /^[px]:/.test(x.key)).slice(0, 6).map((x) => ({ blockId: id, key: x.key, ok: true, sure: true })));
  await mega.stepDone();
  return lb;
}
const forget = (lb, n = 6) => memory.recordAnswers(memory.itemsOf(lb).filter((x) => /^[px]:/.test(x.key)).slice(0, n).map((x) => ({ blockId: lb.id, key: x.key, ok: false, sure: true })));

test('the loop: first block, its exam, the choice, the new block of the chosen subject; a new day goes on in the middle', async () => {
  const first = await next();
  assert.equal(first.kind, 'story');
  await begin(first);
  await mega.stepDone();
  assert.equal((await next()).block.id, first.block.id, 'left in scene 1: still the same block');
  await store.updateProgress(first.block.id, (p) => { p.storyStep = 1; p.storyAt = p.lastPlayed = Date.now(); });
  at(NOW + DAY);
  assert.equal((await next()).block.id, first.block.id, 'the next day begins with the block from yesterday');
  await finish(first.block.id);
  const c = await next();
  assert.equal(c.kind, 'choice');
  assert.equal(c.stay.x.subject.slot, first.subject.slot);
  assert.notEqual(c.change.x.subject.slot, first.subject.slot);
  assert.ok([c.stay, c.change].includes(c.best));
  assert.notEqual((await next({ auto: true })).kind, 'choice');
  await mega.pickSubject(c.change.x.subject.slot);
  const s = await next();
  assert.deepEqual([s.kind, s.subject.slot], ['story', c.change.x.subject.slot]);
  await begin(s);
  await finish(s.block.id);
  assert.equal((await next()).kind, 'choice', 'asked again before the next block');
});

test('repetition comes after the choice and before the new block', async () => {
  at(NOW + 9 * DAY);
  const c = await next();
  assert.equal(c.kind, 'choice');
  await mega.pickSubject(c.best.x.subject.slot);
  const kinds = [];
  for (let k = 0; k < 8; k++) {
    const s = await next();
    kinds.push(s.kind);
    if (s.kind === 'questions') { await mega.roundDone(); continue; }
    if (s.isNew) break;
    await begin(s);
    await mega.stepDone();
  }
  assert.equal(kinds[0], 'questions', kinds.join());
  assert.equal(kinds.at(-1), 'story');
  assert.ok(kinds.length <= 4, 'it doesn’t hold up the new block: ' + kinds.join());
});

test('a block you forgot begins again by itself, after the started one and once a day; "Not now" lets it rest', async () => {
  await emptyDevice(); at(NOW); await student(['chemie', 'biologie'], DATES);
  const a = await finish('rm-chemie-chemie-01-1'), b = await finish('rm-biologie-biologie-01-1');
  await forget(a); await forget(b);
  assert.notEqual((await next()).restart?.id, a.id, 'mistakes on the same day say little');
  at(NOW + 2 * DAY);
  await forget(a); await forget(b);
  await store.updateProgress('rm-chemie-chemie-02-1', (p) => { p.storyStep = 1; p.storyAt = p.lastPlayed = Date.now(); });
  assert.equal((await next()).block.id, 'rm-chemie-chemie-02-1', 'first the one you started');
  await finish('rm-chemie-chemie-02-1');
  const s = await next();
  assert.ok(s.restart && [a.id, b.id].includes(s.block.id));
  const undo = await begin(s);
  assert.equal((await store.getProgress(s.block.id)).storyDone, false);
  assert.ok(!(await next()).restart, 'it goes on with this one');
  await undo(); await mega.undoWeak(s.block.id);
  assert.equal((await store.getProgress(s.block.id)).storyDone, true);
  assert.ok(!(await next()).restart, 'only one a day');
  at(NOW + 3 * DAY);
  const t = await next();
  assert.ok(t.restart && t.block.id !== s.block.id, 'the next day the other one; the first rests');
});

test('an exam that was failed twice: the story again instead of a third try', async () => {
  await emptyDevice(); at(NOW); await student(['chemie', 'biologie'], DATES);
  const id = 'rm-chemie-chemie-01-1';
  await store.updateProgress(id, (p) => Object.assign(p, { storyStep: 99, storyDone: true, examAttempts: 2, lastPlayed: Date.now() }));
  for (let k = 0; k < 2; k++) await store.logActivity({ type: 'exam', ms: 6e5, score: 4, max: 10, passed: false, blockId: id });
  at(NOW + DAY);
  const s = await next();
  assert.deepEqual([s.block.id, s.restart?.why, s.kind], [id, 'exam', 'story']);
});

test('an exam that fails again and again leaves room for other blocks: the next try waits longer each time', async () => {
  const { failedExams } = await app('matura/plan.js'), { RETRY_DAYS } = await app('matura/structure.js');
  await emptyDevice(); at(NOW); await student(['chemie', 'biologie'], DATES);
  const id = 'rm-chemie-chemie-01-1', fail = () => store.logActivity({ type: 'exam', ms: 6e5, score: 4, max: 10, passed: false, blockId: id });
  await store.updateProgress(id, (p) => Object.assign(p, { storyStep: 99, storyDone: true, examAttempts: 3, lastPlayed: Date.now() }));
  await db.put('kv', { key: 'mega', value: { weak: { [id]: { at: NOW, n: WEAK.times } } } }); // it began again often enough
  for (let k = 0; k < 3; k++) await fail();
  assert.equal(failedExams(await store.getActivity(), await store.progressMap()).get(id).n, 3);
  for (let d = 0; d <= RETRY_DAYS[2]; d++) { at(NOW + d * DAY); assert.equal((await next({ auto: true })).block?.id === id, d === RETRY_DAYS[2], `day ${d}`); }
});

test('what counts as weak: answers on a later day, enough of them; also a whole Lernziel; not again too soon or too often', () => {
  const blk = (id, topicId = 't') => ({ id, topicId, story: { scenes: [{}] }, exam: [{}] });
  const prog = new Map(['a', 'b', 'c'].map((id) => [id, { id, storyDone: true, examPassed: true }]));
  const activity = ['a', 'b', 'c'].map((blockId) => ({ type: 'exam', passed: true, day: store.dayKey(new Date(NOW - 5 * DAY)), blockId }));
  const items = (right, wrong, when = NOW - DAY) => Object.fromEntries([...Array(right).fill(1), ...Array(wrong).fill(0)]
    .map((ok, k) => [`p:${k}`, { ok: !!ok, box: ok ? 2 : 0, wrong: ok ? 0 : 1, due: NOW, last: when }]));
  const find = (memory, history = {}) => findWeak({ subjects: [{ subject: { slot: 's' }, st: { blocks: [blk('a'), blk('b'), blk('c', 'u')] } }], prog, activity, memory: new Map(Object.entries(memory)), history, now: NOW });
  assert.deepEqual(find({ a: items(1, 3), c: items(3, 1) }).weak.map((w) => w.id), ['a']);
  assert.deepEqual(find({ a: items(1, 2) }).weak, [], 'too few answers');
  assert.deepEqual(find({ a: items(0, 6, NOW - 5 * DAY) }).weak, [], 'the day of the exam doesn’t count');
  assert.deepEqual(find({ a: items(0, 6), b: items(2, 1) }).weak.map((w) => [w.id, w.why]), [['a', 'memory'], ['b', 'lernziel']]);
  assert.deepEqual(find({ a: items(1, 3) }, { a: { at: NOW - 3 * DAY, n: 1 } }).weak, []);
  assert.deepEqual(find({ a: items(1, 3) }, { a: { at: NOW - 30 * DAY, n: WEAK.times } }).weak, []);
  assert.ok(find({ a: items(1, 30) }).subjects.get('s') < find({ a: items(30, 1) }).subjects.get('s'));
  assert.deepEqual(recalled({}, { passed: '2026-01-01', game: { share: 0.2 } }), { n: 3, sum: 3 * 0.2 });
});

test('the order of the blocks is fixed: one Lernziel after the other, nothing before what it builds on, whatever you did', async () => {
  const { plan } = await context(), courses = await getCourses();
  for (const x of plan.subjects.filter((y) => y.st.blocks.length)) {
    const order = orderBlocks(x.st.blocks, x.st.topics, courses[x.subject.slot]), seen = new Set(), topics = [];
    for (const b of order) {
      const before = seen.size && order.find((y) => y.topicId === b.topicId && y.order === b.order - 1);
      assert.ok(!before || seen.has(before.id), `${b.id} comes before the block it follows`);
      for (const id of courses[x.subject.slot].blocks[b.id]?.after || []) assert.ok(seen.has(id) || !order.some((y) => y.id === id), `${b.id} before ${id}`);
      seen.add(b.id);
      if (topics.at(-1) !== b.topicId) topics.push(b.topicId);
    }
    assert.equal(seen.size, x.st.blocks.length);
    assert.equal(new Set(topics).size, topics.length, `${x.subject.slot}: a Lernziel is cut apart`);
    assert.deepEqual(orderBlocks([...x.st.blocks].reverse(), x.st.topics, courses[x.subject.slot]).map((b) => b.id), order.map((b) => b.id));
  }
});

test('a block waits until the other subject has taught what it needs; nothing waits for a subject you do not take', async () => {
  const SF = 'sf-physik-am', load = async (subjects) => { at(NOW); await emptyDevice(); await student(subjects, DATES, { schwerpunkt: SF }); return (await context()).plan; };
  const alone = await load([SF]);
  assert.equal(alone.subjects[0].waiting.length, 0);
  let plan = await load(['mathematik', SF]);
  const of = (id) => plan.subjects.find((x) => x.subject.optionId === id), names = (list) => list.map((s) => s.block.id);
  const lz = (o, n) => of(o).blocks.filter((b) => b.topicId === `rm-${o}-${o}-${n}`).map((b) => b.id);
  const [euler] = lz(SF, '31'), derive = lz('mathematik', '36');
  assert.ok(names(of(SF).waiting).includes(euler) && !names(of(SF).ready).includes(euler));
  assert.ok(plan.waits.get(euler).has(derive.at(-1)), 'Euler’s method waits for the derivatives');
  const maths = of('mathematik').blocks.map((b) => b.id), need = of('mathematik').needed;
  assert.ok(need.size < maths.length && maths.slice(0, need.size).every((id) => need.has(id)), 'what others wait for comes first');
  // Everything of the Schwerpunktfach that is open is done: only mathematics is left to choose, and the screen says why.
  for (const s of of(SF).ready) await finish(s.block.id);
  for (let i = 0; i < 3; i++) { ({ plan } = await context()); for (const s of of(SF).ready) await finish(s.block.id); }
  ({ plan } = await context());
  assert.equal(of(SF).ready.length, 0);
  assert.equal(waitsOn(plan, of(SF), new Map()).subject.optionId, 'mathematik');
  const wanted = of(SF).waiting[0].block.id, ids = [...plan.waits.get(wanted)];
  for (const id of ids) await finish(id);
  ({ plan } = await context());
  assert.equal(of(SF).ready[0].block.id, wanted, 'now it opens');
  await mega.pickSubject(of(SF).subject.slot);
  for (let i = 0, s; i < 20; i++) { s = await next(); if (s.kind === 'questions') { await mega.roundDone(); continue; } if (s.isNew) { assert.equal(s.block.id, wanted); return; } await mega.startStep(s); if (s.block) await finish(s.block.id); await mega.pickSubject(of(SF).subject.slot); }
  assert.fail('the block never came');
});

test('too little time: only the next exam counts, but never when the other one is before it or days later', () => {
  const part = (n, toExam) => ({ part: n, toExam, studyDaysLeft: toExam, minutes: 1e5 }), plan = (a, b) => ({ parts: [part(1, a), part(2, b)], total: { perDay: 300 } });
  assert.equal(tightPart(plan(60, 240))?.part, 1);
  assert.equal(tightPart(plan(64, 60)), undefined);
  assert.equal(tightPart({ ...plan(0, 60), parts: [{ ...part(1, 0), over: true }, part(2, 60)] })?.part, 2);
});

test('a skipped round stays skipped when everything is done; your own order wins over the Lernziel', async () => {
  await emptyDevice(); at(NOW); await student(['chemie'], DATES);
  const ids = (await context()).plan.subjects.find((x) => x.subject.slot === 'chemie').blocks.map((b) => b.id);
  const { setRhythm } = await app('matura/rhythm.js'), own = ['rm-chemie-chemie-01-1', 'rm-chemie-chemie-04-1', 'rm-chemie-chemie-01-2'];
  await setRhythm({ order: { chemie: [...own, ...ids.filter((id) => !own.includes(id))] } });
  await begin(await next());
  await finish(own[0]);
  assert.equal((await next({ auto: true })).block.id, own[1]);
  for (const id of ids) await finish(id);
  at(NOW + 4 * DAY);
  assert.equal((await next()).kind, 'questions');
  await mega.roundDone(true);
  assert.notEqual((await next()).kind, 'questions');
});

test('progress from before the new structure still works', () => {
  const m = afterStep({ legs: 4, history: ['a'], cliff: { slot: 'a' } }, { kind: 'review', subject: { slot: 'b' }, block: { id: 'x', topicId: 't' } }, NOW);
  assert.deepEqual([m.legs, m.history, m.lastReview, m.turn.reps], [5, ['a', 'b'], 5, 1]);
});
