// Blocks from a book page and the learner's own notes: made by fixed rules (js/book).
import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import { app, context, db, emptyDevice } from './app.mjs';

await app('games/index.js');
const { buildPack, pagesOf, problems, tidy } = await app('book/rules.js');
const { BOOKS } = await app('book/books.js');
const { saveBookBlock, savedNotes, tasksFor } = await app('book/save.js');
const { packToTopic } = await app('core/schema.js'), { gamesFor } = await app('core/registry.js');
const { blockQuestions, partsOf } = await app('views/exam-core.js'), { instantiate } = await app('math/templates.js');
const { keyFor } = await app('core/memory.js');
const { checkWord } = await app('core/task.js');
const store = await app('core/store.js'), { DEFAULT_CONFIG, lernzieleFor } = await app('data/matura.js');

const NOTES = {
  book: 'Natura 9–12', pages: '40-43', chapter: 'Zellteilung',
  terms: [['Mitose', 'Teilung des Zellkerns in zwei Kerne mit gleicher Erbinformation'], ['Interphase', 'Zeit zwischen zwei Teilungen, in der die Zelle wächst'],
    ['Chromatide', 'eine der beiden Hälften eines verdoppelten Chromosoms'], ['Centromer', 'Stelle, an der die zwei Hälften zusammenhängen'], ['Spindelapparat', 'Fasern, die die Chromosomen bewegen']].map(([term, meaning]) => ({ term, meaning })),
  steps: { title: 'Ablauf der Mitose', items: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'] },
};
const lz = { id: 'biologie-09', text: 'Phasen und Verlauf beschreiben' };
const make = (notes, tasks = null, entry = BOOKS['biologie-09']) => packToTopic(buildPack({ lz, ...entry }, notes, tasks)).blocks[0];
const subjectOf = async (id) => (await context()).subjects.find((s) => s.optionId === id);
beforeEach(async () => { await emptyDevice(); await store.setMatura({ ...structuredClone(DEFAULT_CONFIG), configured: true, dates: { part1: '2030-08-20', part2: '2031-01-20' } }); });

test('pages are read as people type them', () => {
  assert.deepEqual(['132', '132-135', ' 132 – 135 ', '0', '135-132', 'S. 12', ''].map(pagesOf), ['132', '132–135', '132–135', null, null, null, null]);
});

test('what is missing is said, and nothing else', () => {
  assert.deepEqual(problems(NOTES), {});
  const bad = (patch) => Object.keys(problems({ ...NOTES, ...patch }));
  assert.deepEqual(bad({ pages: '' }), ['pages']);
  assert.deepEqual(bad({ terms: NOTES.terms.slice(0, 3) }), ['terms']);
  assert.deepEqual(bad({ terms: [...NOTES.terms, { term: 'die Mitose', meaning: 'x' }] }), ['terms']);
  assert.deepEqual(bad({ terms: [...NOTES.terms, { term: 'Zelle', meaning: '' }] }), ['terms']);
  assert.deepEqual(bad({ link: 'javascript:alert(1)' }), ['link']);
  assert.deepEqual(bad({ steps: { title: '', items: ['a', 'b'] } }), ['steps']);
  assert.deepEqual(problems({ book: 'B', pages: '3', terms: [{ term: '', meaning: '' }] }, { tasks: {} }), {});
});

for (const n of [4, 5, 7, 12]) {
  test(`${n} terms: every question is right, no answer is given away`, () => {
    const terms = Array.from({ length: n }, (_, i) => NOTES.terms[i] || { term: `Begriff${i}`, meaning: `Bedeutung Nummer ${i}` });
    const lb = make({ ...NOTES, terms }), means = new Map(terms.map((t) => [t.term, t.meaning]));
    const qs = [...lb.quiz, ...lb.exam];
    assert.equal(lb.quiz.length, n);
    for (const q of qs) assert.equal(new Set(q.options).size, q.options.length, q.question);
    for (const q of lb.quiz) { assert.equal(`Welcher Begriff ist gemeint? «${means.get(q.options[q.answer])}»`, q.question); assert.ok(!q.question.includes(q.options[q.answer])); }
    for (const q of lb.exam.slice(0, n)) assert.equal(means.get(q.question.match(/«(.+?)»/)[1]), q.options[q.answer]);
    for (const f of lb.facts) { const [t, ...m] = f.statement.split(': '); assert.equal(f.isTrue, means.get(t) === m.join(': '), f.statement); }
    for (const sc of lb.story.scenes.slice(0, -1)) {
      assert.ok(sc.challenge && sc.practice.length === 2);
      const gap = sc.practice[1];
      assert.equal(means.get(gap.answers[0]), gap.prompt.split('___: ')[1]);
      assert.equal(checkWord(gap.answers[0], gap.answers), 'right');
    }
    const told = lb.story.scenes.map((sc) => sc.narration.join(' ')).join(' ');
    for (const [t, m] of means) { assert.ok(told.includes(`**${t}**`), 'every term is in the story'); assert.ok(!told.includes(m), 'the answer is not above the question'); }
  });
}

test('the steps are asked in their order', () => {
  const lb = make(NOTES), { items } = NOTES.steps;
  for (const q of lb.exam.filter((x) => x.question.includes('direkt nach'))) {
    const from = q.question.match(/nach «(.+?)»/)[1];
    assert.equal(q.options[q.answer], items[items.indexOf(from) + 1]);
    assert.ok(!q.options.includes(from));
  }
  assert.deepEqual(lb.sequences[0].items, items);
});

test('the block has a source line, games and an exam', () => {
  const lb = make(NOTES);
  assert.equal(lb.sources[0].location, 'Seiten 40–43, Natura 9–12 – Zellteilung');
  const games = gamesFor({ ...lb, id: 'book-biologie-09-1' }).map((g) => g.id);
  for (const g of ['flashcards', 'quiz', 'match', 'cloze', 'truefalse', 'order']) assert.ok(games.includes(g), g);
  assert.ok(blockQuestions(lb, 'de').length >= 12);
});

test('number tasks: every result is right when it is put back into the equation', async () => {
  const tasks = await tasksFor('mathematik-02');
  const num = (s) => (s === '' || s === '+' ? 1 : s === '-' ? -1 : Number(s));
  for (const t of tasks.templates) {
    for (let k = 0; k < 400; k++) {
      const ex = instantiate(t), flat = ex.text.replace(/\s/g, '');
      const m = /\$([-\d]*)x\^2([+-]\d*)x([+-]\d+)?=(-?\d+)\$/.exec(flat);
      assert.ok(m, ex.text);
      const a = num(m[1]), b = num(m[2]), c = Number(m[3] || 0) - Number(m[4]), D = b * b - 4 * a * c, got = ex.answers[0];
      if (t.id === 't1') assert.equal(got.value, D, ex.text);
      else if (t.id === 't2') assert.equal(got.value, D > 0 ? 2 : 0, ex.text);
      else {
        const roots = (got.values || [got.value]).slice().sort((x, y) => x - y);
        const want = [...new Set([(-b - Math.sqrt(D)) / 2 / a, (-b + Math.sqrt(D)) / 2 / a])].sort((x, y) => x - y);
        assert.equal(roots.length, want.length, ex.text);
        roots.forEach((r, i) => assert.ok(Math.abs(r - want[i]) < 1e-9, ex.text));
      }
      assert.ok(!/\{=|NaN|undefined/.test([ex.text, ex.hint, ...ex.steps].join()));
    }
  }
});

test('a maths block needs only a page; its exam has enough tasks, and right answers pass', async () => {
  const tasks = await tasksFor('mathematik-02');
  for (let k = 0; k < 30; k++) {
    const lb = make({ book: 'B', pages: '12' }, tasks, BOOKS['mathematik-02']);
    assert.equal(lb.story.scenes.length, 3);
    for (const sc of lb.story.scenes) assert.ok(sc.challenge?.exercise && sc.practice.length >= 1);
    const qs = blockQuestions(lb, 'de');
    assert.equal(qs.length, 10);
    for (const q of qs) assert.ok(partsOf(q, q.exercise.answers.map((a) => String(a.values ? a.values.join('; ') : a.value))).every(Boolean), q.prompt);
  }
});

test('saving, changing and syncing: same block, progress stays', async () => {
  const subject = await subjectOf('biologie'), real = (await lernzieleFor(subject)).lernziele.find((x) => x.id === 'biologie-09');
  const { id } = await saveBookBlock(subject, real, NOTES);
  const { isSynced } = await app('core/db.js');
  assert.ok(isSynced('blocks', id) && isSynced('topics', 'book-biologie-09'));
  await store.updateProgress(id, (p) => { p.storyDone = true; p.examPassed = true; });
  await db.put('kv', { key: `mem:${id}`, value: { items: { [keyFor('t', 'Mitose')]: { due: 5, last: 1 }, [keyFor('t', 'Interphase')]: { due: 6, last: 1 } } } });
  await db.put('kv', { key: `draft:story:${id}`, value: { a: 1 } });
  const before = await db.get('blocks', id);
  assert.deepEqual(await saveBookBlock(subject, real, { ...NOTES, pages: '44' }), { id, again: false });
  assert.deepEqual((await db.get('blocks', id)).story, before.story);
  assert.ok(await db.get('kv', `draft:story:${id}`), 'a new page leaves a half-finished story alone');
  const lb = await db.get('blocks', id);
  assert.match(lb.sources[0].location, /^Seite 44, /);
  assert.equal(lb.madeBy, 'notes');
  assert.ok((await store.getProgress(id)).examPassed);
  assert.deepEqual((await savedNotes('biologie-09')).notes, tidy({ ...NOTES, pages: '44' }));
  assert.equal((await db.all('blocks')).length, 1);
  // Another term in the same place: nothing remembered about the old one moves to it.
  await saveBookBlock(subject, real, { ...NOTES, terms: [...NOTES.terms.slice(1), { term: 'Zygote', meaning: 'befruchtete Eizelle' }] });
  const { items } = (await db.get('kv', `mem:${id}`)).value;
  assert.deepEqual([items[keyFor('t', 'Mitose')].due, items[keyFor('t', 'Interphase')].due, items[keyFor('t', 'Zygote')]], [null, 6, undefined]);
  assert.ok((await store.getProgress(id)).examPassed);
  const st = await (await app('matura/model.js')).subjectState(subject);
  assert.equal(st.items.find((x) => x.id === 'biologie-09').status, 'covered');
});

test('notes that would give an answer away are sent back or cleaned', () => {
  const bad = (term, meaning) => problems({ ...NOTES, terms: [...NOTES.terms.slice(0, 4), { term, meaning }] }).terms;
  assert.ok(bad('DNA (Desoxyribonukleinsäure)', 'DNA ist der Träger der Erbinformation'));
  assert.ok(bad('das Gen', 'ein Gen ist ein Abschnitt'));
  assert.ok(bad('Chromosom', 'zwei Chromosomen sind ein Paar'));
  assert.ok(!bad('D', 'der Ausdruck unter der Wurzel, den man zuerst berechnet'));
  assert.ok(!bad('G1', 'die erste Phase'));
  assert.deepEqual(tidy({ steps: { items: ['1. Prophase', '2) Metaphase', '- Anaphase'] } }).steps.items, ['Prophase', 'Metaphase', 'Anaphase']);
  assert.deepEqual(tidy({ steps: { items: ['1. Weltkrieg', 'Krise', '2. Weltkrieg'] } }).steps.items, ['1. Weltkrieg', 'Krise', '2. Weltkrieg']);
});

test('short and long name both count; a formula is picked, not typed', () => {
  const terms = [['Mitose', 'a'], ['Meiose', 'b'], ['Zygote', 'c'], ['DNA (Desoxyribonukleinsäure)', 'Erbinformation']].map(([term, meaning]) => ({ term, meaning }));
  const gap = make({ ...NOTES, terms }).story.scenes.flatMap((x) => x.practice).find((x) => x.type === 'gap');
  for (const typed of ['DNA', 'Desoxyribonukleinsäure', 'DNA (Desoxyribonukleinsäure)']) assert.equal(checkWord(typed, gap.answers), 'right', typed);
  terms[3].term = '$\\Delta$';
  assert.ok(!make({ ...NOTES, terms }).story.scenes.flatMap((x) => x.practice).some((x) => x.type === 'gap'));
});

test('a shared pack still says that it holds notes', () => {
  const block = { ...make(NOTES), madeBy: 'notes' };
  assert.equal(packToTopic({ topic: { title: 'x' }, groups: [{ title: 'x', blocks: [block] }] }).blocks[0].madeBy, 'notes');
});
