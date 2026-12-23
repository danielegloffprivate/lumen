// Exams: one per learning block (unlocked after its story), and one for the whole topic
// (unlocked when every block is complete). No hints during the exam; full review after.
import { icon } from '../core/icons.js';
import { h, dots, rich, scoreRing, shuffle, sample, shuffleOptions, toast } from '../core/ui.js';
import { getBlock, getBlocks, getTopic, getSettings, getProgress, updateProgress, logActivity } from '../core/store.js';
import { go, query } from '../core/router.js';
import { stepDone, setReplay, getReplay } from '../matura/mega.js';
import { takeLead } from './common.js';
import { skipButton } from './mega.js';
import { instantiate, usableTemplates, answerText } from '../math/templates.js';
import { checkAnswer } from '../math/expr.js';
import { mathInput } from '../math/input.js';
import { tex } from '../math/render.js';
import { recordAnswers, keyFor } from '../core/memory.js';

// Turn every kind of block material into uniform questions: multiple choice, or (math) a fresh exercise to solve.
function questionsFrom(lb, { exam = Infinity, quiz = 0, facts = 0, cloze = 0, gen = 0 } = {}) {
  const out = [];
  const tag = (q) => ({ ...q, from: lb.title, blockId: lb.id });
  const templates = usableTemplates(lb);
  for (let k = 0; k < gen && templates.length; k++) {
    const ex = instantiate(templates[k % templates.length]);
    if (ex) out.push(tag({ prompt: ex.text, exercise: ex, fixed: true, explain: ex.steps.join(' ') }));
  }
  sample(lb.exam, exam).forEach((q) => out.push(tag({ prompt: q.question, options: q.options, answer: q.answer, explain: q.explain, key: keyFor('x', q.question) })));
  sample(lb.quiz, quiz).forEach((q) => out.push(tag({ prompt: q.question, options: q.options, answer: q.answer, explain: q.explain, key: keyFor('q', q.question) })));
  sample(lb.facts, facts).forEach((f) => out.push(tag({ prompt: `True or false: ${f.statement}`, options: ['True', 'False'], answer: f.isTrue ? 0 : 1, explain: f.explain, fixed: true, key: keyFor('f', f.statement) })));
  const pool = [...new Set([...lb.cloze.map((c) => c.answer), ...lb.terms.map((t) => t.term)])];
  sample(lb.cloze, cloze).forEach((c) => {
    const distract = sample(pool.filter((x) => x.toLowerCase() !== c.answer.toLowerCase()), 3);
    if (distract.length < 2) return;
    out.push(tag({ prompt: `Fill the gap: ${c.sentence}`, options: [c.answer, ...distract], answer: 0, explain: c.hint, key: keyFor('c', c.sentence) }));
  });
  return out;
}

export default async function examView(root, { kind, id }) {
  const settings = await getSettings();
  const pass = settings.passMark || 0.8;
  let title, questions, progressId, back, topicId;
  let startedAt = Date.now();

  if (kind === 'lb') {
    const lb = await getBlock(id);
    if (!lb) return go('/');
    title = `${lb.title}`;
    questions = shuffle(questionsFrom(lb, { exam: 10, quiz: 2, facts: 2, cloze: 2, gen: 4 }));
    progressId = id; back = `#/lb/${id}`; topicId = lb.topicId;
  } else {
    const topic = await getTopic(id);
    if (!topic) return go('/');
    const blocks = await getBlocks(id);
    const per = Math.max(2, Math.ceil(30 / blocks.length));
    title = `${topic.title}`;
    questions = shuffle(blocks.flatMap((b) => questionsFrom(b, { exam: per - 1, facts: 1, gen: 1 }))).slice(0, 40);
    progressId = `topic:${id}`; back = `#/topic/${id}`; topicId = id;
  }
  if (!questions.length) {
    root.append(h('div', { class: 'card' }, h('p', null, 'This block has no exam questions.'), h('a', { class: 'btn', href: back }, 'Back')));
    return;
  }
  const mega = query().get('mega') === '1'; // started from Mega Story: return there
  questions = questions.map((q) => (q.fixed ? q : { ...q, ...shuffleOptions(q.options, q.answer) }));
  const answers = new Array(questions.length).fill(null);
  let i = 0;

  const head = h('div', { class: 'topbar' },
    h('a', { class: 'iconbtn', href: mega ? '#/' : back, 'aria-label': 'Quit exam' }, icon('close', 20)),
    h('div', { class: 'grow' }, h('div', { style: { fontWeight: 650 } }, 'Exam'), h('div', { class: 'small muted' }, title)));
  const progressDots = h('div', { style: { marginBottom: '1.25rem' } });
  const stage = h('div');
  root.append(head, progressDots, (mega && takeLead()) || '', stage);

  function intro() {
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('h1', null, 'Ready?'),
      h('p', { class: 'muted' }, `${questions.length} questions · ${Math.round(pass * 100)}% to pass · no hints until the end. Take your time — there's no clock.`),
      h('button', { class: 'btn primary block', onclick: () => { startedAt = Date.now(); show(); } }, 'Start exam')));
  }

  function show() {
    const q = questions[i];
    progressDots.replaceChildren(dots(questions.length, i, i));
    const next = h('button', { class: 'btn primary block', disabled: answers[i] == null, onclick: () => { if (++i < questions.length) show(); else grade(); } }, i + 1 < questions.length ? 'Next' : 'Finish & grade');
    if (q.exercise) {
      // Exercise: type the answer(s). Checked only at the end, like a real exam.
      const cur = answers[i] || q.exercise.answers.map(() => '');
      const fields = q.exercise.answers.map((a, k) => {
        const m = mathInput({ kind: a.kind, vars: a.vars, label: a.label ? (a.kind === 'set' ? `${a.label} ∈` : `${a.label} =`) : '' });
        m.input.value = cur[k];
        m.input.dispatchEvent(new Event('input'));
        m.input.addEventListener('input', () => { cur[k] = m.value(); answers[i] = cur.some((x) => x.trim()) ? [...cur] : null; next.disabled = answers[i] == null; });
        return m;
      });
      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'section-title' }, `Question ${i + 1} of ${questions.length} · exercise`),
        h('div', { class: 'card', style: { fontSize: '1.05rem', lineHeight: 1.6 } }, rich(q.prompt)),
        ...fields.map((f) => f.el),
        h('div', { class: 'btn-row' }, i > 0 ? h('button', { class: 'btn', onclick: () => { i--; show(); } }, 'Back') : null, next)));
      fields[0]?.focus();
      return;
    }
    const opts = h('div', { class: 'options' }, q.options.map((text, k) => h('button', {
      class: `option ${answers[i] === k ? 'picked' : ''}`,
      onclick: (e) => {
        answers[i] = k;
        opts.querySelectorAll('.option').forEach((b) => b.classList.remove('picked'));
        e.currentTarget.classList.add('picked');
        next.disabled = false;
      },
    }, rich(text))));
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('div', { class: 'section-title' }, `Question ${i + 1} of ${questions.length}`),
      h('h2', { style: { lineHeight: 1.4 } }, rich(q.prompt)),
      opts,
      h('div', { class: 'btn-row' }, i > 0 ? h('button', { class: 'btn', onclick: () => { i--; show(); } }, 'Back') : null, next)));
  }

  async function grade() {
    progressDots.replaceChildren();
    const correct = (q, a) => (q.exercise ? !!a && q.exercise.answers.every((spec, k) => checkAnswer(a[k] || '', spec).ok) : a === q.answer);
    const score = questions.reduce((s, q, k) => s + (correct(q, answers[k]) ? 1 : 0), 0);
    const pct = score / questions.length;
    const passed = pct >= pass;
    await recordAnswers(questions.map((q, k) => (q.key ? { blockId: q.blockId, key: q.key, ok: correct(q, answers[k]), sure: null } : null)).filter(Boolean));
    const before = await getProgress(progressId);
    await updateProgress(progressId, (p) => {
      p.examAttempts = (p.examAttempts || 0) + 1;
      p.examBest = Math.max(p.examBest || 0, pct);
      p.examPassed = p.examPassed || passed;
      p.lastPlayed = Date.now();
    });
    await logActivity({ type: kind === 'lb' ? 'exam' : 'topic-exam', ms: Date.now() - startedAt, score, max: questions.length, passed, blockId: kind === 'lb' ? id : null, topicId });
    if (passed && !before.examPassed) {
      const lbNow = kind === 'lb' ? await getBlock(id) : null;
      const mustTrain = lbNow && usableTemplates(lbNow).length && !before.mathSecure;
      toast(kind === 'lb' ? (mustTrain ? 'Exam passed ✓ — now get secure in the exercise trainer' : 'Block complete') : 'Topic mastered', 'good');
    }

    if (mega) await stepDone();
    if (passed && kind === 'lb') await setReplay(id, null);

    // Failed in the Mega Story: choose what comes first the next time this block is up.
    const choice = (label, step, on) => h('button', { class: `option ${on ? 'picked' : ''}`, 'aria-pressed': String(on), onclick: async (e) => {
      const me = e.currentTarget;
      me.parentNode.querySelectorAll('.option').forEach((b) => { b.classList.toggle('picked', b === me); b.setAttribute('aria-pressed', String(b === me)); });
      await setReplay(id, step);
    } }, label);
    const replaying = (await getReplay(id)) != null;
    const nextTime = mega && !passed && kind === 'lb' ? h('div', { class: 'stack' },
      h('div', { class: 'section-title', style: { margin: 0 } }, 'Next time for this block'),
      h('div', { class: 'options' }, choice('Take the exam again', null, !replaying), choice('Replay the block first, then the exam', 0, replaying))) : null;

    const wrong = questions.map((q, k) => ({ q, a: answers[k] })).filter(({ q, a }) => !correct(q, a));
    const review = ({ q, a }) => (q.exercise
      ? h('div', { class: 'card' },
        kind === 'topic' ? h('div', { class: 'small faint' }, q.from) : null,
        h('b', null, rich(q.prompt)),
        h('div', { class: 'small', style: { color: 'var(--bad)', marginTop: '.4rem' } }, '✗ ', a ? a.filter(Boolean).join(' · ') : '—'),
        h('div', { class: 'small', style: { color: 'var(--good)', marginTop: '.2rem' } }, '✓ ', tex(q.exercise.answers.map(answerText).join(',\\quad '))),
        q.exercise.steps.length ? h('ol', { class: 'steps small', style: { marginTop: '.6rem' } }, q.exercise.steps.map((s) => h('li', null, rich(s)))) : null)
      : h('div', { class: 'card' },
        kind === 'topic' ? h('div', { class: 'small faint' }, q.from) : null,
        h('b', null, rich(q.prompt)),
        a != null ? h('div', { class: 'small', style: { color: 'var(--bad)', marginTop: '.4rem' } }, '✗ ', rich(q.options[a])) : null,
        h('div', { class: 'small', style: { color: 'var(--good)', marginTop: '.2rem' } }, '✓ ', rich(q.options[q.answer])),
        q.explain ? h('div', { class: 'small muted', style: { marginTop: '.4rem' } }, rich(q.explain)) : null));
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      scoreRing(score, questions.length),
      h('h1', { class: 'center' }, passed ? 'Passed!' : 'Not yet'),
      h('p', { class: 'center muted' }, passed
        ? `${score} of ${questions.length} correct`
        : `${score} of ${questions.length} — you need ${Math.ceil(pass * questions.length)}. Review below, play a minigame, then retry.`),
      nextTime,
      wrong.length ? h('div', { class: 'section-title', style: { marginTop: '1.5rem' } }, `Review (${wrong.length})`) : null,
      ...wrong.map(review),
      h('button', { class: 'btn block', onclick: () => go(`/exam/${kind}/${id}?r=${Date.now()}${mega ? '&mega=1' : ''}`) }, 'Retry with new questions'),
      h('a', { class: `btn block ${passed || mega ? 'primary' : ''}`, href: mega ? '#/mega' : back }, mega ? 'Continue Mega Story' : 'Done'),
      mega && !passed && kind === 'lb' ? skipButton(await getBlock(id)) : null));
  }

  if (mega) show(); else intro();
}
