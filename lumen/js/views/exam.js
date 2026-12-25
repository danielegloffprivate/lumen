// Exams: one per learning block (unlocked after its story), and one for the whole topic (unlocked when every
// block is complete). No hints during the exam, everything explained after it.
// Every answer is saved at once (draft 'exam:<kind>:<id>'), so an exam goes on at the same question after a closed app.
// Handing in is saved too, before anything is shown: there is no way back into an exam whose result you have seen.
import { h, rich, toast, setTitle, percent } from '../core/ui.js';
import { getBlock, getBlocks, getTopic, getSettings, getProgress, logActivity } from '../core/store.js';
import { query } from '../core/router.js';
import { openStep } from '../matura/mega.js';
import { takeLead, leadEl, megaLink, gone, mistakesLink } from './common.js';
import { mathInput } from '../math/input.js';
import { activeTimer } from '../core/active-time.js';
import { autosave } from '../core/autosave.js';
import { loadDraft } from '../core/drafts.js';
import { loadResult } from '../core/results.js';
import { langOf, blockQuestions, topicQuestions, look, needed } from './exam-core.js';
import { examHead, overview, comeBack, toTop } from './exam-parts.js';
import { markBlock, subjectOfBlock } from './subject-mark.js';
import { examResult } from './exam-result.js';

export default async function examView(root, { kind, id }) {
  const isBlock = kind === 'lb', key = `exam:${kind}:${id}`;
  const [settings, block, before] = await Promise.all([getSettings(), isBlock ? getBlock(id) : null, getProgress(isBlock ? id : `topic:${id}`)]);
  const topic = isBlock && !block ? null : await getTopic(isBlock ? block.topicId : id);
  if (isBlock ? !block : !topic) return gone(isBlock ? 'block' : 'topic');
  const mega = query().get('mega') === '1'; // started from Mega Story: return there
  const back = isBlock ? `/lb/${id}` : `/topic/${id}`;
  const title = (block || topic).title, lang = langOf(topic), pass = settings.passMark;
  markBlock(root, block || topic);
  const subject = subjectOfBlock(id);
  setTitle(`${isBlock ? 'Block exam' : 'Topic exam'}: ${title}`);
  const draw = async () => (isBlock ? blockQuestions(block, lang) : topicQuestions(await getBlocks(id), lang));

  // What the draft holds. at = the question in view, or the number of questions for the overview; ms = time not yet in the study log.
  // path: the way through the block it belongs to; an exam begun before a restart is over (matura/again.js).
  const path = before.pathAt || 0;
  const fresh = async () => ({ questions: await draw(), answers: [], at: 0, ms: 0, handedIn: false, done: [], path });
  const draft = await loadDraft(key).catch(() => null);
  const kept = !!draft?.questions?.length && (draft.path || 0) === path;
  // The last result again: after a reload of it (?result=1), or from "Look at your mistakes" (?result=mistakes).
  const asked = query().get('result'), old = asked && !kept ? await loadResult(kind, id).catch(() => null) : null;
  let state = kept ? draft : await fresh();
  const total = () => state.questions.length;
  if (!total() && !old) {
    root.append(examHead({ kind: isBlock ? 'block' : 'topic', title: 'Exam', sub: title, back: mega ? '/' : back, subject }).el, h('div', { class: 'card stack' },
      h('p', null, 'This block has no exam questions yet.'),
      mega ? megaLink() : h('a', { class: 'btn', href: `#${back}` }, 'Back')));
    return;
  }

  let timer = null, saver = null, result = null;
  const count = h('button', { class: 'btn exam-count num', hidden: true, onclick: () => show(total()) });
  const alarm = h('div');
  const stage = h('div');
  const head = examHead({ kind: isBlock ? 'block' : 'topic', title: isBlock ? 'Block exam' : 'Topic exam', sub: h('span', { lang }, title), back: mega ? '/' : back, right: count, subject });
  root.append(head.el, alarm, stage);

  // The expedition's words for this exam, also after a reload.
  const step = mega ? await openStep().catch(() => null) : null;
  const here = isBlock && step?.blockId === id;
  const lead = mega ? takeLead() || (here && step.lead ? leadEl(step.lead) : null) : null;

  const mistakes = kept || old ? null : await mistakesLink(kind, id).catch(() => null);

  const facts = () => `${total()} questions · ${needed(pass, total())} right to pass · no clock, no hints`;
  const paper = () => (state.questions.some((q) => q.exercise) ? 'Get paper and a pen: some questions need a calculation.' : '');
  const answered = () => state.questions.filter((q, k) => !look(q, state.answers[k]).open).length;

  function begin() {
    timer = activeTimer(state.ms || 0);
    saver = autosave(key, () => ({ ...state, ms: timer.ms() }));
    alarm.replaceChildren(saver.note);
  }
  const running = () => { if (!timer) begin(); show(state.at); };

  function intro() {
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      lead,
      h('h1', null, 'Ready?'),
      h('p', { class: 'muted' }, `${facts()}. Take your time.`),
      // Also after a reload of the result: the last try was not lost.
      before.examAttempts ? h('p', { class: 'muted' }, `Best result so far: ${percent(before.examBest)}${before.examPassed ? ', passed' : ''}. It stays saved.`) : null,
      h('p', { class: 'muted' }, [paper(), 'Stuck on a question? Skip it and come back to it. Every answer is saved at once.'].filter(Boolean).join(' ')),
      h('button', { class: 'btn primary block', onclick: running }, 'Start exam'),
      mistakes,
      mega ? h('button', { class: 'btn ghost block', onclick: () => location.replace('#/mega') }, 'Back to the Mega Story') : null));
  }

  function resume() {
    const n = answered();
    stage.replaceChildren(comeBack({
      title: 'Your exam is waiting',
      where: state.at < total() ? `question ${state.at + 1} of ${total()}` : 'overview',
      note: `${n} of ${total()} questions answered, everything is saved. ${needed(pass, total())} right to pass, no clock.`,
      answered: n, onContinue: running,
      restart: 'Start over with new questions', warn: `Your ${n === 1 ? 'answer is' : `${n} answers are`} deleted.`,
      onRestart: async () => { state = { ...await fresh(), ms: state.ms }; running(); saver.now(); },
    }));
  }

  /* ---------------- one question ---------------- */
  const states = () => state.questions.map((q, k) => { const l = look(q, state.answers[k]); return l.open ? 'open' : l.notes.some(Boolean) ? 'bad' : 'ok'; });

  function show(at, fromOverview = false) {
    const firstLook = !state.answers.length && !state.at && !kept;
    if (at !== state.at) { state.at = at; saver.now(); }
    count.hidden = false;
    if (at >= total()) return showOverview();
    const q = state.questions[at];
    count.textContent = `${at + 1} / ${total()}`;
    count.setAttribute('aria-label', `Question ${at + 1} of ${total()}. Overview of all questions`);
    const paintLine = () => head.line(states(), at);
    paintLine();

    const onward = () => show(fromOverview ? total() : at + 1);
    const next = h('button', { class: 'btn exam-next', onclick: () => field.leave(onward) });
    const paint = (text) => {
      const open = look(q, state.answers[at]).open;
      next.textContent = open ? 'Skip for now' : text || 'Next';
      next.classList.toggle('primary', !open);
      paintLine();
    };
    // Enter in the last field does what the button does, but never skips an empty question.
    const submit = () => { if (!look(q, state.answers[at]).open) next.click(); };
    const field = q.exercise ? typed(q, at, paint, submit) : choices(q, at, paint);
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      firstLook && mega ? [lead, h('p', { class: 'small muted' }, [`${facts()}.`, paper()].filter(Boolean).join(' '))] : null,
      h('div', { class: 'stack exam-ask' }, h('h1', { class: 'section-title exam-kicker' }, [`Question ${at + 1}`, q.label].filter(Boolean).join(' · ')),
        q.exercise ? h('div', { class: 'card exam-task exam-focus', lang: q.lang, tabindex: '-1' }, rich(q.prompt)) : h('h2', { class: 'exam-focus', lang: q.lang, tabindex: '-1' }, rich(q.prompt))),
      field.el,
      h('div', { class: 'btn-row exam-nav' },
        at > 0 && !fromOverview ? h('button', { class: 'btn exam-back', onclick: () => show(at - 1) }, 'Back') : null,
        fromOverview ? h('button', { class: 'btn exam-all', onclick: () => show(total()) }, 'Overview') : null, next)));
    paint();
    toTop(stage);
  }

  function choices(q, at, paint) {
    const el = h('div', { class: 'options', role: 'group', 'aria-label': 'Answers' }, q.options.map((text, k) => h('button', {
      class: `option ${state.answers[at] === k ? 'picked' : ''}`, 'aria-pressed': String(state.answers[at] === k), lang: q.fixed ? null : q.lang,
      onclick: () => {
        state.answers[at] = k;
        el.childNodes.forEach((b, j) => { b.classList.toggle('picked', j === k); b.setAttribute('aria-pressed', String(j === k)); });
        saver.now(); paint();
      },
    }, rich(text))));
    return { el, leave: (go) => go() };
  }

  // Typed answers are only read here, never judged: marks come at the end, like in a real exam.
  function typed(q, at, paint, submit) {
    const cur = q.exercise.answers.map((_, k) => state.answers[at]?.[k] || '');
    let warned = false;
    const fields = q.exercise.answers.map((a, k) => {
      const last = k === q.exercise.answers.length - 1;
      const m = mathInput({ ...a, answer: a, rule: true, label: a.label ? (a.kind === 'set' ? `${a.label} ∈` : `${a.label} =`) : '', onSubmit: () => (last ? submit() : fields[k + 1].m.input.focus()) });
      const note = h('p', { class: 'small exam-note', id: `exam-note-${k}`, 'aria-live': 'polite' });
      m.input.setAttribute('aria-describedby', note.id);
      if (!a.label) m.input.setAttribute('aria-label', 'Your answer');
      m.input.value = cur[k];
      m.input.dispatchEvent(new Event('input'));
      m.input.addEventListener('input', () => {
        cur[k] = m.value(); note.textContent = ''; warned = false;
        state.answers[at] = cur.some((x) => x.trim()) ? [...cur] : null;
        saver.soon(); paint();
      });
      m.el.firstChild.after(note); // right under the field, above its keys
      m.el.classList.toggle('active', !k);
      m.el.addEventListener('focusin', () => fields.forEach((f) => f.m.el.classList.toggle('active', f.m === m)));
      return { m, note };
    });
    function leave(go) {
      const notes = look(q, state.answers[at]).notes;
      if (warned || !notes.some(Boolean)) return go();
      warned = true;
      fields.forEach((f, k) => { f.note.textContent = notes[k] || ''; });
      fields[notes.findIndex(Boolean)].m.input.focus();
      paint('Leave it like this');
    }
    return { el: h('div', { class: `stack ${fields.length > 1 ? 'several' : ''}` }, fields.map((f) => f.m.el)), leave };
  }

  function showOverview() {
    count.hidden = true;
    const now = states();
    head.line(now);
    stage.replaceChildren(overview(state.questions.map((q, k) => ({
      name: String(k + 1), text: q.prompt, lang: q.lang, state: now[k],
      note: look(q, state.answers[k]).notes.filter(Boolean)[0] || '',
    })), { onGo: (k) => show(k, true), onHandIn: handIn }));
    toTop(stage);
  }

  async function handIn() {
    if (state.handedIn) return; // a double tap must not count the exam twice
    state.handedIn = true;
    if (!await saver.now()) { state.handedIn = false; saver.note.scrollIntoView({ block: 'center' }); return; } // nothing is lost and nothing shown
    grade();
  }

  function grade() {
    count.hidden = true;
    head.line();
    if (!timer) begin();
    result = examResult(stage, { kind, id, block, topic, mega, pass, state, saver, timer, back });
  }

  if (old) result = examResult(stage, { kind, id, block, topic, mega, pass, old, timer: activeTimer(), back, unfold: asked === 'mistakes' });
  else if (kept && state.handedIn) grade(); // the app closed before the result was saved
  else if (kept && (state.at || answered())) resume();
  else if (mega && here) running(); // a step that is open: no extra screen, the facts stand above question 1
  else intro();

  return () => {
    if (result) return result.stop();
    if (!saver) return;
    // Closed halfway: the time so far goes into the study log now, the draft goes on from zero.
    const ms = timer.ms();
    if (ms > 20000) {
      logActivity({ type: 'exam-part', ms, blockId: isBlock ? id : null, topicId: topic?.id || block?.topicId }).catch(() => {});
      timer.reset();
    }
    if (answered()) toast('Your exam is saved');
    saver.now(); saver.stop(); timer.stop();
  };
}
