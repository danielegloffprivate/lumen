// After handing in: the result with the next step on top, then saving, then the mistakes (folded) and a short round on them.
import { icon } from '../core/icons.js';
import { h, rich, scoreRing } from '../core/ui.js';
import { getBlock, getBlocks, updateProgress, logActivity, needsSecure, progressMap, blockDone } from '../core/store.js';
import { goBack } from '../core/router.js';
import { stepDone, setReplay, getReplay } from '../matura/mega.js';
import { recordAnswers, recordAnswer } from '../core/memory.js';
import { mcCard } from '../core/mc.js';
import { instantiate, answerText } from '../math/templates.js';
import { checkAnswer } from '../math/expr.js';
import { mathInput } from '../math/input.js';
import { tex } from '../math/render.js';
import { skipButton } from './mega.js';
import { mark, look, lookAt } from './exam-core.js';
import { pips, toTop } from './exam-parts.js';
import { dayLeft } from './exam-day.js';

const REPLAY_BELOW = 0.6; // with fewer right answers, playing the story again helps more than another try

/** Shows and saves the result. Returns { stop } for leaving the screen. */
export function examResult(stage, { kind, id, block, topic, mega, pass, state, saver, timer, back, lang }) {
  const isBlock = kind === 'lb';
  const { questions, answers } = state;
  const m = mark(questions, answers, pass);
  const missed = questions.map((q, k) => ({ q, a: answers[k], parts: m.parts[k] })).filter((_, k) => !m.right[k]);
  const ms = state.examMs ??= timer.ms(); // kept in the draft until it is in the study log
  timer.reset();
  let train = m.passed && isBlock && needsSecure(block); // until the saved progress says otherwise
  let practised = false, practice = null, next = null, saved = false;

  /* ---------------- saving: each part once, also when it takes several tries ---------------- */
  const parts = {
    memory: () => recordAnswers(questions.map((q, k) => (q.key ? { blockId: q.blockId, key: q.key, ok: m.right[k], sure: null } : null)).filter(Boolean)),
    progress: () => updateProgress(isBlock ? id : `topic:${id}`, (p) => {
      p.examAttempts = (p.examAttempts || 0) + 1;
      p.examBest = Math.max(p.examBest || 0, m.pct);
      p.examPassed = p.examPassed || m.passed;
      p.lastPlayed = Date.now();
    }),
    log: () => logActivity({ type: isBlock ? 'exam' : 'topic-exam', ms, score: m.score, max: m.max, passed: m.passed, blockId: isBlock ? id : null, topicId: isBlock ? block.topicId : id }),
    replay: async () => {
      if (!isBlock) return;
      if (m.passed) await setReplay(id, null);
      else if (mega && m.pct < REPLAY_BELOW && await getReplay(id) == null) await setReplay(id, 0);
    },
    step: () => (mega ? stepDone() : null),
  };
  const alarm = h('div', { class: 'save-note', role: 'alert', hidden: true },
    h('p', null, 'Your result is not saved on this device yet. Keep Lumen open and try again.'),
    h('button', { class: 'btn', onclick: () => save() }, 'Try again'));
  async function save() {
    try {
      for (const [name, run] of Object.entries(parts)) {
        if (state.done.includes(name)) continue;
        await run();
        state.done.push(name);
        await saver.now();
      }
      await saver.clear();
      saved = true;
      alarm.hidden = true;
    } catch (e) { console.error(e); alarm.hidden = false; }
    await whatNext().catch(() => {});
    if (!practice) paint();
  }

  // What comes after this block: its exercise trainer, or the next block of the topic.
  async function whatNext() {
    if (!m.passed || !isBlock) return;
    const prog = await progressMap();
    train = needsSecure(block) && !prog.get(id)?.mathSecure;
    if (train || mega) return;
    const list = await getBlocks(block.topicId), at = list.findIndex((b) => b.id === id);
    next = [...list.slice(at + 1), ...list.slice(0, Math.max(0, at))].find((b) => !blockDone(prog.get(b.id), b)) || null;
  }

  /* ---------------- the result ---------------- */
  const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
  function message() {
    if (m.passed) {
      return `${m.score} of ${m.max} right. ${!isBlock ? 'You know the whole topic.' : train ? 'The block is complete once you get 3 exercises in a row right.' : 'This block is complete.'}`;
    }
    return `${m.score} of ${m.max} right, ${m.need - m.score} more to pass.`;
  }
  const advice = () => (m.passed ? null : h('p', { class: 'center muted' }, practised
    ? 'You have gone through your mistakes. Sleep on it and take the exam again tomorrow.'
    : `That is normal, and useful: now you know what is missing. Go through ${missed.length === 1 ? 'the mistake' : `the ${missed.length} mistakes`} today, take the exam again tomorrow.`));

  function paint() {
    const mistakes = missed.length ? count(missed.length, 'mistake') : '';
    const round = (main) => (missed.length && !practised ? h('button', { class: `btn block ${main ? 'primary' : ''}`, onclick: startRound }, `Go through the ${mistakes}`) : null);
    const done = (main) => h('button', { class: `btn block ${main ? 'primary' : ''}`, onclick: () => goBack(back) }, 'Done');
    const steps = mega ? [h('button', { class: 'btn primary block', onclick: () => location.replace('#/mega') }, 'Continue Mega Story'), round(false)]
      : !m.passed ? [round(true), done(practised)]
        : [train ? h('a', { class: 'btn primary block', href: `#/play/${id}/drill` }, 'Exercise trainer: 3 in a row')
          : next ? h('a', { class: 'btn primary block', href: `#/lb/${next.id}` }, h('span', { class: 'ellipsis', lang }, `Next block: ${next.title}`)) : null,
        round(false), done(!train && !next)];
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      scoreRing(m.score, m.max, pass),
      h('h1', { class: 'center exam-focus', tabindex: '-1' }, m.passed ? 'Passed' : 'Not yet'),
      h('p', { class: 'center' }, message()),
      advice(),
      alarm,
      mega ? dayLeft(saved) : null,
      steps,
      mega && !m.passed && isBlock ? nextTime() : null,
      missed.length ? h('details', { class: 'panel exam-review' },
        h('summary', null, h('span', { class: 'grow' }, h('b', null, `Look at the ${mistakes}`), h('span', { class: 'small muted' }, 'Your answer, the right answer and why')), icon('down', 20)),
        h('div', { class: 'panel-body' }, missed.map(({ q, a, parts: ok }) => mistake(q, a, ok, kind === 'topic')))) : null,
      !m.passed ? h('button', { class: 'btn ghost block', onclick: () => location.replace(`#/exam/${kind}/${id}?r=${Date.now()}${mega ? '&mega=1' : ''}`) }, 'Take it again now, with new questions') : null,
      mega && !m.passed && isBlock ? skipButton(block) : null));
  }

  // Failed in the Mega Story: what comes first the next time this block is up.
  function nextTime() {
    const el = h('div', { class: 'options', role: 'group', 'aria-label': 'Next time for this block' });
    const choice = (label, step) => h('button', { class: 'option', 'aria-pressed': 'false', onclick: async (e) => {
      const me = e.currentTarget;
      await setReplay(id, step);
      press(me);
    } }, label);
    const press = (me) => el.childNodes.forEach((b) => { b.classList.toggle('picked', b === me); b.setAttribute('aria-pressed', String(b === me)); });
    el.append(choice('Take the exam again', null), choice('Play the story again first, then the exam', 0));
    getReplay(id).then((r) => press(el.childNodes[r == null ? 0 : 1])).catch(() => {});
    return h('div', null, h('h2', { class: 'section-title' }, 'Next time for this block'), el);
  }

  /* ---------------- a short round on the mistakes, one at a time ---------------- */
  function startRound() {
    let i = 0, score = 0;
    const end = () => {
      practice = null; practised = true;
      logRound(score, missed.length);
      paint(); toTop(stage);
    };
    const show = () => {
      if (i >= missed.length) return end();
      const { q, a, parts: ok } = missed[i];
      const opts = {
        nextLabel: i + 1 < missed.length ? 'Next' : 'Done',
        onAnswer: (r) => { if (r.ok) score++; if (q.key) recordAnswer({ blockId: q.blockId, key: q.key, ok: r.ok, sure: null }).catch(() => {}); },
        onNext: () => { i++; show(); },
      };
      stage.replaceChildren(h('div', { class: 'stack' },
        h('div', { class: 'row spread' }, h('h2', { class: 'section-title exam-focus', tabindex: '-1' }, `Mistake ${i + 1} of ${missed.length}`),
          h('button', { class: 'btn ghost', onclick: () => { practice = null; logRound(score, i); paint(); toTop(stage); } }, 'Stop')),
        pips(missed.map((_, k) => (k < i ? 'ok' : 'open')), i),
        q.exercise ? again(q, a, ok, opts) : mcCard(q, { confidence: false, ...opts })));
      toTop(stage);
    };
    practice = () => logRound(score, i);
    show();
  }
  function logRound(score, n) {
    const spent = timer.ms();
    timer.reset();
    if (n) logActivity({ type: 'echo', ms: spent, score, max: n, blockId: isBlock ? id : null, topicId: isBlock ? block.topicId : topic.id }).catch(() => {});
  }

  /** A missed exercise: first the solution, then the same kind with new numbers. */
  function again(q, a, ok, { onAnswer, onNext, nextLabel }) {
    const box = h('div', { class: 'stack' }, mistake(q, a, ok, false, true));
    const skip = h('button', { class: 'btn block', onclick: onNext }, nextLabel);
    const go = h('button', { class: 'btn primary block', onclick: async () => {
      const lb = q.blockId === block?.id ? block : await getBlock(q.blockId);
      const t = (lb?.math?.templates || []).find((x) => x.id === q.exercise.templateId);
      const ex = t && instantiate(t);
      if (!ex) return onNext();
      const fields = ex.answers.map((s) => mathInput({ ...s, label: s.label ? (s.kind === 'set' ? `${s.label} ∈` : `${s.label} =`) : '', onSubmit: () => check.click() }));
      const note = h('p', { class: 'small exam-note', role: 'status' });
      const check = h('button', { class: 'btn primary block', onclick: () => {
        const typed = fields.map((f) => f.value());
        const bad = lookAt(ex.answers, typed);
        if (bad.open || bad.notes.some(Boolean)) { note.textContent = bad.notes.find(Boolean) || 'Type your result first.'; return; }
        const right = ex.answers.map((s, k) => checkAnswer(typed[k], s).ok), all = right.every(Boolean);
        fields.forEach((f, k) => { f.mark(right[k]); f.disable(); });
        note.remove(); quit.remove();
        check.replaceWith(h('div', { class: `feedback ${all ? 'good' : 'bad'}`, role: 'status' }, h('b', null, all ? 'Right!' : 'Not quite'), all ? null : solution(ex)),
          h('button', { class: 'btn primary block', onclick: onNext }, nextLabel));
        onAnswer({ ok: all });
      } }, 'Check');
      const quit = h('button', { class: 'btn ghost block', onclick: onNext }, 'Leave this one');
      box.replaceChildren(h('p', { class: 'small muted' }, 'The same kind of exercise with new numbers.'),
        h('div', { class: 'card exam-task', lang: q.lang }, rich(ex.text)), ...fields.map((f) => f.el), note, check, quit);
      toTop(stage);
    } }, 'Try one like it');
    box.append(go, skip);
    return box;
  }

  // Saving takes a moment only; should it hang, the result is shown anyway.
  const slow = setTimeout(paint, 500);
  save().then(() => { clearTimeout(slow); toTop(stage); });
  return { stop: () => { practice?.(); timer.stop(); saver.stop(); } };
}

/* ---------------- one mistake ---------------- */
const solution = (ex) => h('div', { class: 'stack' }, h('div', null, tex(ex.answers.map(answerText).join(',\\quad '))),
  ex.steps.length ? h('ol', { class: 'steps small' }, ex.steps.map((s) => h('li', null, rich(s)))) : null);

/** Your answer, the right answer, why. */
function mistake(q, a, ok, withBlock, open = false) {
  const row = (good, label, ...content) => h('div', { class: `exam-answer ${good ? 'good' : 'bad'}` }, icon(good ? 'check' : 'close', 18), h('div', { class: 'grow' }, h('span', { class: 'small muted' }, label), ...content));
  const { open: blank, notes } = look(q, a);
  const many = q.exercise?.answers.length > 1;
  const mine = blank ? 'Left open'
    : !q.exercise ? h('span', { lang: q.fixed ? null : q.lang }, rich(q.options[a]))
      : q.exercise.answers.map((s, k) => h('div', { class: 'exam-part' }, many ? icon(ok[k] ? 'check' : 'close', 16) : null,
        h('span', null, `${many ? `${/^[a-z]\)/.exec(s.label || '')?.[0] || `${k + 1}.`} ` : ''}${String(a[k] || '').trim() || 'left open'}`),
        notes[k] && String(a[k] || '').trim() ? h('span', { class: 'small muted' }, ' (could not be read)') : null));
  return h('div', { class: `exam-mistake ${open ? 'card' : ''}` },
    withBlock ? h('div', { class: 'small muted', lang: q.lang }, q.from) : null,
    q.label && !q.exercise ? h('div', { class: 'small muted' }, q.label) : null,
    h('div', { class: 'exam-asked', lang: q.lang }, rich(q.prompt)),
    row(false, many && !blank ? `Your answer, ${ok.filter(Boolean).length} of ${ok.length} parts right` : 'Your answer', h('div', null, mine)),
    row(true, 'Right answer', h('div', { lang: q.fixed ? null : q.lang }, q.exercise ? tex(q.exercise.answers.map(answerText).join(',\\quad ')) : rich(q.options[q.answer]))),
    q.exercise?.steps.length ? h('ol', { class: 'steps small', lang: q.lang }, q.exercise.steps.map((s) => h('li', null, rich(s)))) : null,
    q.explain ? h('p', { class: 'small', lang: q.lang }, rich(q.explain)) : null);
}
