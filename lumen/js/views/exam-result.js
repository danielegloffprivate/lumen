// After handing in: the result with the next step on top, then saving, then the mistakes (folded) and a short round on them.
import { icon } from '../core/icons.js';
import { h, rich, scoreRing } from '../core/ui.js';
import { getBlock, updateProgress, logActivity, needsSecure, getProgress, dayKey } from '../core/store.js';
import { goBack } from '../core/router.js';
import { stepDone, setReplay, getReplay } from '../matura/mega.js';
import { recordAnswers, recordAnswer } from '../core/memory.js';
import { mcCard } from '../core/mc.js';
import { answerText } from '../math/templates.js';
import { checkAnswer } from '../math/expr.js';
import { slipOf } from '../math/slips.js';
import { alike } from '../math/alike.js';
import { rememberKinds } from '../core/drafts.js';
import { saveResult } from '../core/results.js';
import { tex } from '../math/render.js';
import { megaLink, wayOn, stepButton, dayLine, megaDay, skipButton } from './common.js';
import { mark, look, specsOf } from './exam-core.js';
import { pips, toTop } from './exam-parts.js';

const REPLAY_BELOW = 0.6; // with fewer right answers, playing the story again helps more than another try

/** What is left of an exam: the score and the questions that went wrong (core/results.js). */
export function resultOf({ questions, answers }, pass) {
  const { parts, right, score, need, max, passed, pct } = mark(questions, answers, pass);
  const missed = questions.map((q, k) => ({ q, a: answers[k] ?? null, parts: parts[k] })).filter((_, k) => !right[k]);
  return { right, result: { at: Date.now(), score, max, need, passed, pct, missed } };
}

/**
 * Shows and saves the result. Returns { stop } for leaving the screen.
 * old: a result saved earlier, shown again (then there is no state and no saver). unfold: with the mistakes open.
 */
export function examResult(stage, { kind, id, block, topic, mega, pass, state, saver, timer, back, old = null, unfold = false }) {
  const isBlock = kind === 'lb';
  const { right, result: m } = old ? { result: old } : resultOf(state, pass);
  const { missed } = m;
  const ms = old ? 0 : state.examMs ??= timer.ms(); // kept in the draft until it is in the study log
  timer.reset();
  let train = m.passed && isBlock && needsSecure(block); // until the saved progress says otherwise
  let practised = false, practice = null, next = null, saved = !!old;

  /* ---------------- saving: each part once, also when it takes several tries ---------------- */
  const parts = {
    memory: () => recordAnswers(state.questions.map((q, k) => (q.key ? { blockId: q.blockId, key: q.key, ok: right[k], sure: null } : null)).filter(Boolean)),
    result: () => saveResult(kind, id, m),
    progress: () => updateProgress(isBlock ? id : `topic:${id}`, (p) => {
      p.examAttempts = (p.examAttempts || 0) + 1;
      p.examBest = Math.max(p.examBest || 0, m.pct);
      // An exam still open somewhere when the block was restarted counts as a result, but it doesn't finish the new way through.
      if (m.passed && (!isBlock || (state.path || 0) === (p.pathAt || 0))) p.examPassed = true;
      p.lastPlayed = Date.now();
    }),
    log: () => logActivity({ type: isBlock ? 'exam' : 'topic-exam', ms, score: m.score, max: m.max, passed: m.passed, blockId: isBlock ? id : null, topicId: isBlock ? block.topicId : id }),
    replay: async () => {
      if (!isBlock) return;
      if (m.passed) await setReplay(id, null);
      else if (mega && m.pct < REPLAY_BELOW && await getReplay(id) == null) await setReplay(id, 0);
    },
    kinds: async () => { // wrong calculations come back too, with new numbers
      const wrong = missed.filter(({ q }) => q.exercise);
      for (const b of new Set(wrong.map(({ q }) => q.blockId))) await rememberKinds(b, wrong.filter(({ q }) => q.blockId === b).map(({ q }) => q.exercise.templateId));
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
      // A reload opens this result again, not a new exam.
      const here = `#/exam/${kind}/${id}`;
      if (location.hash.split('?')[0] === here) history.replaceState(history.state, '', `${here}?result=1${mega ? '&mega=1' : ''}`);
      alarm.hidden = true;
    } catch (e) { console.error(e); alarm.hidden = false; }
    await whatNext().catch(() => {});
    if (!practice) paint();
  }

  // What comes after this block: its exercise trainer, or the next open block.
  async function whatNext() {
    if (!m.passed || !isBlock) return;
    train = needsSecure(block) && !(await getProgress(id)).mathSecure;
    if (!mega) next = await wayOn(block);
  }

  /* ---------------- the result ---------------- */
  function message() {
    if (m.passed) {
      return `${m.score} of ${m.max} right. ${!isBlock ? 'You know the whole topic.' : train ? 'The block is complete once you get 3 exercises in a row right.' : 'This block is complete.'}`;
    }
    return `${m.score} of ${m.max} right, ${m.need - m.score} more to pass.`;
  }
  const advice = () => (m.passed ? null : h('p', { class: 'center muted' }, practised
    ? 'You have gone through your mistakes. Sleep on it. The exam comes back by itself on another day.'
    : dayKey(new Date(m.at)) !== dayKey() ? 'Go through your mistakes first, then take the exam again.'
      : `${m.need - m.score <= 2 ? 'So close. Only a little is missing.' : m.score >= m.max / 2 ? 'More than half is there already.' : 'This one needs another look, and that is fine.'} Go through ${missed.length === 1 ? 'the mistake' : `the ${missed.length} mistakes`} today, the exam comes back by itself on another day.`));

  function paint() {
    const mistakes = missed.length === 1 ? 'mistake' : `${missed.length} mistakes`;
    const round = (main) => (missed.length && !practised ? h('button', { class: `btn block ${main ? 'primary' : ''}`, onclick: startRound }, `Go through the ${mistakes}`) : null);
    const done = (main) => h('button', { class: `btn block ${main ? 'primary' : ''}`, onclick: () => goBack(back) }, 'Done');
    const steps = mega ? (!m.passed && missed.length && !practised ? [round(true), megaLink('Later, go on', false)] : [megaLink(), round(false)])
      : !m.passed ? [round(true), done(practised)]
        : [next ? stepButton(next) : done(true), round(false), next ? done(false) : null];
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      scoreRing(m.score, m.max, { pass }),
      h('h1', { class: 'center exam-focus', tabindex: '-1' }, m.passed ? 'Passed' : 'Not yet'),
      h('p', { class: 'center' }, message()),
      advice(),
      alarm,
      mega ? dayLine(saved ? megaDay() : null) : null,
      steps,
      mega && !m.passed && isBlock ? nextTime() : null,
      missed.length ? h('details', { class: 'panel exam-review', open: unfold },
        h('summary', null, h('span', { class: 'grow' }, h('b', null, `Look at the ${mistakes}`), h('span', { class: 'small muted' }, 'Your answer, the right answer and why')), icon('down', 20)),
        h('div', { class: 'panel-body' }, missed.map(({ q, a, parts: ok }) => mistake(q, a, ok, kind === 'topic')))) : null,
      !m.passed ? h('button', { class: 'btn ghost block', onclick: () => location.replace(`#/exam/${kind}/${id}?r=${Date.now()}${mega ? '&mega=1' : ''}`) }, 'Try again now, new questions') : null,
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
        onAnswer: (r) => { if (r.ok) score++; if (q.key) recordAnswer({ blockId: q.blockId, key: q.key, ok: r.ok, sure: null, change: r.change }).catch(() => {}); },
        onNext: () => { i++; show(); },
      };
      stage.replaceChildren(h('div', { class: 'stack' },
        h('div', { class: 'row spread' }, h('h1', { class: 'section-title exam-focus', tabindex: '-1' }, `Mistake ${i + 1} of ${missed.length}`),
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
      const el = alike(lb, q.exercise.templateId, { onAnswer, onNext, nextLabel, lang: q.lang });
      if (!el) return onNext();
      box.replaceChildren(el);
      toTop(stage);
    } }, 'Try one like it');
    box.append(go, skip);
    return box;
  }

  // Saving takes a moment only; should it hang, the result is shown anyway.
  if (old) {
    whatNext().catch(() => {}).then(() => {
      paint(); toTop(stage);
      if (unfold) stage.querySelector('.exam-review')?.scrollIntoView();
    });
    return { stop: () => { practice?.(); timer.stop(); } };
  }
  const slow = setTimeout(paint, 500);
  save().then(() => { clearTimeout(slow); toTop(stage); });
  return { stop: () => { practice?.(); timer.stop(); saver.stop(); } };
}

/* ---------------- one mistake ---------------- */
/** Your answer, the right answer, why. */
function mistake(q, a, ok, withBlock, open = false) {
  const row = (good, label, ...content) => h('div', { class: `exam-answer ${good ? 'good' : 'bad'}` }, icon(good ? 'check' : 'close', 18), h('div', { class: 'grow' }, h('span', { class: 'small muted' }, label), ...content));
  const { open: blank, notes } = look(q, a);
  const many = q.exercise?.answers.length > 1;
  // A result rounded too much, or an angle read in radians: say so, it isn't the calculation that was wrong.
  const specs = q.exercise && !blank ? specsOf(q.exercise) : [];
  // Otherwise the likely slip behind a wrong number: a wrong sign is something else than not knowing how.
  const why = (k) => { if (ok[k] || notes[k] || !specs[k]) return ''; const r = checkAnswer(a[k], specs[k]); return r.message || slipOf(r, specs[k]) || ''; };
  const mine = blank ? 'Left open'
    : !q.exercise ? h('span', { lang: q.fixed ? null : q.lang }, rich(q.options[a]))
      : q.exercise.answers.map((s, k) => [h('div', { class: 'exam-part' }, many ? icon(ok[k] ? 'check' : 'close', 16) : null,
        h('span', null, `${many ? `${/^[a-z]\)/.exec(s.label || '')?.[0] || `${k + 1}.`} ` : ''}${String(a[k] || '').trim() || 'left open'}`),
        notes[k] && String(a[k] || '').trim() ? h('span', { class: 'small muted' }, ' (could not be read)') : null),
      why(k) ? h('div', { class: 'small muted' }, why(k)) : null]);
  return h('div', { class: `exam-mistake ${open ? 'card' : ''}` },
    withBlock ? h('div', { class: 'small muted', lang: q.lang }, q.from) : null,
    q.label && !q.exercise ? h('div', { class: 'small muted' }, q.label) : null,
    h('div', { class: 'exam-asked', lang: q.lang }, rich(q.prompt)),
    row(false, many && !blank ? `Your answer, ${ok.filter(Boolean).length} of ${ok.length} parts right` : 'Your answer', h('div', null, mine)),
    row(true, 'Right answer', h('div', { lang: q.fixed ? null : q.lang }, q.exercise ? tex(q.exercise.answers.map(answerText).join(',\\quad ')) : rich(q.options[q.answer]))),
    q.exercise?.steps.length ? h('ol', { class: 'steps small', lang: q.lang }, q.exercise.steps.map((s) => h('li', null, rich(s)))) : null,
    q.explain ? h('p', { class: 'small', lang: q.lang }, rich(q.explain)) : null);
}
