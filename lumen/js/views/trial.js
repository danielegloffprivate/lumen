// A trial exam (Probeprüfung, made from a past Matura paper): write the answers, hand in, then compare with the model
// answers and give yourself points, or let Claude grade (online). Everything but Claude's grading works offline.
// Answers, points and the clock are saved while you type (draft 'trial:<id>'), also during the correction.
import { h, rich, toast, setTitle } from '../core/ui.js';
import { getTrial, saveTrial, getSettings, logActivity, dayKey } from '../core/store.js';
import { db } from '../core/db.js';
import { loadMatura, subjectState, swissGrade } from '../matura/model.js';
import { gradeAnswer } from '../matura/ai.js';
import { goBack } from '../core/router.js';
import { activeTimer } from '../core/active-time.js';
import { autosave } from '../core/autosave.js';
import { loadDraft } from '../core/drafts.js';
import { langOf } from './exam-core.js';
import { gone } from './common.js';
import { examHead, pips, overview, comeBack, toTop } from './exam-parts.js';
import { examClock } from './exam-clock.js';

const points = (n) => `${n} ${n === 1 ? 'point' : 'points'}`;
// Answers Claude is grading: 'draft key:task' → promise of the grade. They go on when you leave, and the grade goes into the draft.
const running = new Map();
const LOG_MAX = 45 * 60000; // the study log takes at most 45 minutes per entry

export default async function trialView(root, { id }) {
  const trial = await getTrial(id);
  if (!trial) return gone('trial exam');
  const { subjects } = await loadMatura();
  const subject = subjects.find((s) => s.slot === trial.subject);
  const back = `/subject/${trial.subject}?tab=trial`, key = `trial:${id}`;
  const draft = await loadDraft(key).catch(() => null);
  if (!subject || !(draft || (await subjectState(subject)).trialUnlocked)) {
    toast('This trial exam is still locked.', 'bad');
    return location.replace(`#${back}`);
  }

  const qs = trial.questions, lang = langOf({ subjectId: subject.optionId });
  const maxPts = qs.reduce((s, q) => s + q.points, 0);
  const limit = trial.durationMinutes || 0;
  const guide = (q) => Math.max(1, Math.round((q.points / maxPts) * limit)); // minutes a task deserves by its points

  // used = exam time on the clock, ms = study time not yet in the log, at = task in view (qs.length = overview).
  const fresh = () => ({ answers: qs.map(() => ''), grades: qs.map(() => null), at: 0, phase: 'write', used: 0, timed: !!limit, told: [], ms: 0, seen: Date.now(), done: [] });
  const kept = draft?.answers?.length === qs.length;
  let state = kept ? draft : fresh();
  let timer = null, saver = null, clock = null, leaving = null;

  const clockSlot = h('div');
  const line = h('div', { class: 'exam-line' }), alarm = h('div'), stage = h('div');
  setTitle(`Trial exam: ${trial.title}`);
  root.append(examHead('Trial exam', h('span', { lang }, trial.title), back, clockSlot), line, alarm, stage);

  function begin() {
    if (saver) return;
    timer = activeTimer(state.ms);
    saver = autosave(key, () => ({ ...state, ms: timer.ms(), used: clock ? clock.used() : state.used, seen: Date.now() }));
    alarm.replaceChildren(saver.note);
  }
  const blank = (k) => !String(state.answers[k]).trim();
  const answered = () => qs.filter((_, k) => !blank(k)).length;

  const openPdf = async (page) => {
    const f = await db.get('sources', `trial:${trial.id}`);
    if (!f) return toast('The original PDF is not stored.', 'bad');
    const url = URL.createObjectURL(new Blob([f.blob], { type: 'application/pdf' })); // trial exams are PDFs: always open as one
    window.open(page ? `${url}#page=${page}` : url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  /* ---------------- before the start, or coming back ---------------- */
  function intro() {
    const timed = h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: state.timed, onchange: (e) => { state.timed = e.target.checked; } });
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('h1', { lang }, trial.title),
      h('p', { class: 'muted' }, `${qs.length} tasks · ${points(maxPts)}${limit ? ` · ${limit} minutes` : ''}`),
      h('p', { class: 'muted' }, 'A Probeprüfung is made from a real past exam. Answer on screen, or on paper with the key points here. After handing in, you compare your answers with model answers.'),
      h('p', { class: 'muted' }, `Everything you write is saved at once.${limit ? ' The clock runs on when you leave, like in the real exam.' : ''}`),
      limit ? h('label', { class: 'exam-switch' }, h('span', { class: 'grow' }, `Exam clock, ${limit} minutes`), timed) : null,
      trial.hasFile ? h('button', { class: 'btn block', onclick: () => openPdf(0) }, 'Open the original paper (for figures)') : null,
      h('button', { class: 'btn primary block', onclick: () => { begin(); write(); saver.now(); } }, 'Start')));
  }

  function resume() {
    // The clock ran on while Lumen was closed. After a night it would say nothing any more, so then it stood still.
    const sameDay = dayKey(new Date(state.seen)) === dayKey();
    if (sameDay) state.used += Date.now() - state.seen;
    const left = limit - Math.floor(state.used / 60000);
    const time = !state.timed ? '' : left > 0 ? ` ${left} minutes left${sameDay ? ', the clock ran on' : ''}.` : ' The time is over, but you can still finish.';
    stage.replaceChildren(comeBack({
      title: 'Your trial exam is waiting', where: state.at < qs.length ? `task ${qs[state.at].number}` : 'overview',
      note: `${answered()} of ${qs.length} tasks answered, everything is saved.${time}`,
      answered: answered(), onContinue: () => { begin(); write(); },
      restart: 'Start over', warn: `Your ${answered()} answers are deleted.`,
      onRestart: () => { state = { ...fresh(), ms: state.ms }; intro(); },
    }));
  }

  /* ---------------- writing ---------------- */
  function write() {
    clock = examClock({ used: state.used, limit: state.timed ? limit : 0, told: state.told, where: () => `You are at task ${Math.min(state.at + 1, qs.length)} of ${qs.length}.` });
    clockSlot.replaceChildren(clock.el);
    alarm.append(clock.note);
    show(state.at);
  }

  // Thinking and writing on paper leave the screen untouched: up to the guide time of a task counts as study time all the same.
  function watchTask(q) {
    const from = Date.now(), active = timer.ms();
    return () => {
      const extra = Math.min(Date.now() - from, (limit ? guide(q) : 5) * 60000) - (timer.ms() - active);
      if (extra > 0) { const sum = timer.ms() + extra; timer.stop(); timer = activeTimer(sum); }
      leaving = null;
    };
  }

  const states = () => qs.map((_, k) => (blank(k) ? 'open' : 'ok'));
  function show(at, fromOverview = false) {
    leaving?.();
    if (at !== state.at) { state.at = at; saver.now(); }
    if (at >= qs.length) return showOverview();
    clock.quiet();
    const q = qs[at];
    leaving = watchTask(q);
    const paintLine = () => line.replaceChildren(pips(states(), at));
    paintLine();
    const next = h('button', { class: 'btn', onclick: () => show(fromOverview ? qs.length : at + 1) });
    const paint = () => { next.textContent = blank(at) ? 'Skip for now' : 'Next'; next.classList.toggle('primary', !blank(at)); paintLine(); };
    const options = q.type === 'mc' && h('div', { class: 'options', role: 'group', 'aria-label': 'Answers', lang }, q.options.map((o, k) => h('button', {
      class: `option ${state.answers[at] === String(k) ? 'picked' : ''}`, 'aria-pressed': String(state.answers[at] === String(k)),
      onclick: () => {
        state.answers[at] = String(k);
        options.childNodes.forEach((b, j) => { b.classList.toggle('picked', j === k); b.setAttribute('aria-pressed', String(j === k)); });
        saver.now(); paint();
      },
    }, rich(o))));
    const field = options || h('textarea', { class: 'input exam-text', 'aria-label': `Your answer to task ${q.number}`, placeholder: 'Your answer', lang,
      oninput: (e) => { state.answers[at] = e.target.value; saver.soon(); paint(); } }, state.answers[at]);
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('div', { class: 'row spread' },
        h('h1', { class: 'section-title exam-kicker exam-focus', tabindex: '-1' }, `Task ${q.number}`, h('span', { class: 'sr-only' }, `, ${at + 1} of ${qs.length}`)),
        h('span', { class: 'small muted' }, points(q.points), limit ? ` · about ${guide(q)} min` : '')),
      q.context ? h('div', { class: 'card exam-original', lang }, rich(q.context)) : null,
      h('div', { class: 'exam-original exam-task', lang }, rich(q.prompt)),
      trial.hasFile && q.page ? h('button', { class: 'btn ghost', onclick: () => openPdf(q.page) }, `Original paper, page ${q.page}`) : null,
      field,
      h('div', { class: 'btn-row' },
        at > 0 && !fromOverview ? h('button', { class: 'btn', onclick: () => show(at - 1) }, 'Back') : null,
        h('button', { class: 'btn', onclick: () => show(qs.length) }, 'Overview'), next)));
    paint();
    toTop(stage);
  }

  function showOverview() {
    const now = states();
    line.replaceChildren(pips(now));
    stage.replaceChildren(overview(qs.map((q, k) => ({ name: q.number, text: q.prompt, lang, state: now[k] })), {
      word: 'task', openNote: 'If you solved it on paper, note the key points here first.', onGo: (k) => show(k, true), onHandIn: handIn,
    }));
    toTop(stage);
  }

  async function handIn() {
    if (state.phase !== 'write') return; // a double tap: already handed in
    leaving?.();
    state.used = clock.used();
    state.phase = 'correct';
    if (!await saver.now()) { state.phase = 'write'; saver.note.scrollIntoView({ block: 'center' }); return; }
    correct();
  }

  /* ---------------- the correction ---------------- */
  async function correct() {
    clock?.stop(); clock = null;
    clockSlot.replaceChildren();
    line.replaceChildren();
    alarm.replaceChildren(saver.note);
    const { grades } = state;
    let grading = 0, saving = false;
    const settings = await getSettings();
    qs.forEach((q, k) => { if (q.type === 'mc' && q.answer >= 0) grades[k] ||= { points: state.answers[k] === String(q.answer) ? q.points : 0, feedback: '' }; });
    const sum = () => grades.reduce((s, g) => s + (g?.points || 0), 0);
    const missing = () => grades.filter((g) => !g).length;
    const changed = () => { saver.now(); paintTotal(); };

    const total = h('div', { class: 'card hero center exam-total', role: 'status' });
    const saveBtn = h('button', { class: 'btn primary block', onclick: () => finish() }, 'Save the result');
    const zero = h('button', { class: 'btn block', onclick: () => {
      grades.forEach((g, k) => { if (!g && blank(k)) grades[k] = { points: 0, feedback: '' }; });
      cards.forEach((c) => c.paint()); changed();
    } });
    const paintTotal = () => {
      const open = missing(), blanks = grades.filter((g, k) => !g && blank(k)).length;
      total.replaceChildren(h('b', { class: 'exam-sum' }, `${sum()} of ${points(maxPts)}`),
        h('div', { class: 'small muted' }, open ? `${qs.length - open} of ${qs.length} tasks graded` : `${Math.round((sum() / maxPts) * 100)}% · grade ≈ ${swissGrade(sum() / maxPts)}`));
      saveBtn.disabled = open > 0 || grading > 0 || saving;
      saveBtn.textContent = grading ? 'Claude is still grading…' : open ? `${open} ${open === 1 ? 'task' : 'tasks'} still to grade` : 'Save the result';
      zero.hidden = !blanks;
      zero.textContent = blanks === 1 ? 'Give the blank task 0 points' : `Give the ${blanks} blank tasks 0 points`;
    };

    /** The grade goes straight into the draft: it is kept even when this screen is gone by then. */
    async function grade(k) {
      const answer = state.answers[k], g = await gradeAnswer(subject.name, qs[k], answer);
      await db.update('kv', `draft:${key}`, (r) => {
        if (r?.value.phase !== 'correct' || r.value.answers[k] !== answer) return undefined;
        return { ...r, value: { ...r.value, grades: r.value.grades.map((x, n) => (n === k ? g : x)) } };
      }).catch((e) => console.warn('Grade:', e));
      return g;
    }
    /** Asks Claude for one task (or waits for the answer already on its way). Returns false when it did not work. */
    async function ask(k, say) {
      const job = `${key}:${k}`;
      if (!running.has(job)) running.set(job, grade(k).finally(() => running.delete(job)));
      say('Claude is grading…');
      grading++; paintTotal();
      try { grades[k] = await running.get(job); say(''); return true; } catch (e) {
        say(`Not graded: ${e.message} Give the points yourself or try again.`);
        return false;
      } finally { grading--; cards[k].paint(); if (stage.isConnected) changed(); }
    }

    const cards = qs.map((q, k) => {
      const row = h('div', { class: 'row wrap', role: 'group', 'aria-label': `Points for task ${q.number}` });
      const fb = h('div', { class: 'small', role: 'status' });
      const own = q.type === 'mc' ? (blank(k) ? '' : q.options[+state.answers[k]]) : state.answers[k];
      const model = q.type === 'mc' && q.answer >= 0 ? q.options[q.answer] : q.solution;
      const paint = () => {
        const g = grades[k], steps = [...new Set([0, ...(q.type === 'mc' ? [] : [q.points / 2]), q.points, ...(g ? [g.points] : [])])].sort((a, b) => a - b);
        row.replaceChildren(...steps.map((v) => h('button', { class: `pill ${g?.points === v ? 'on' : ''}`, 'aria-pressed': String(g?.points === v), onclick: () => {
          grades[k] = { points: v, feedback: g?.feedback || '' }; paint(); changed();
        } }, points(v))));
        if (q.type === 'open' && settings.apiKey) row.append(h('button', { class: 'pill', onclick: () => ask(k, (t) => { fb.textContent = t; }) }, 'Let Claude grade'));
        fb.lang = g?.feedback ? 'de' : 'en';
        if (g?.feedback) fb.textContent = g.feedback;
      };
      paint();
      const part = (title, text, cls = '') => h('div', null, h('div', { class: `small ${cls || 'muted'}` }, title), h('div', { class: 'exam-original', lang: text ? lang : null }, text ? rich(text) : '–'));
      return { paint, say: (t) => { fb.textContent = t; }, el: h('div', { class: 'card stack' },
        h('div', { class: 'row spread' }, h('h2', null, `Task ${q.number}`), h('span', { class: 'small muted' }, points(q.points))),
        h('div', { class: 'exam-original', lang }, rich(q.prompt)),
        part('Your answer', own.trim()), part('Model answer (written by AI)', model, 'exam-model'),
        row, fb) };
    });

    const all = settings.apiKey ? h('button', { class: 'btn block', onclick: async () => {
      all.disabled = true;
      const todo = qs.map((q, k) => k).filter((k) => !grades[k] && qs[k].type === 'open');
      for (const [n, k] of todo.entries()) {
        all.textContent = `Grading ${n + 1} of ${todo.length}…`;
        if (!stage.isConnected || !await ask(k, cards[k].say)) break;
      }
      all.disabled = false;
      all.textContent = missing() ? 'Let Claude grade the open answers' : 'All graded';
    } }, 'Let Claude grade the open answers') : null;

    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('h1', { class: 'exam-focus', tabindex: '-1' }, 'Correction'),
      h('p', { class: 'muted' }, 'Compare each answer with the model answer and give yourself points, as strictly as an examiner would. You can stop at any time: your points are saved.'),
      total, all, zero, cards.map((c) => c.el), saveBtn));
    paintTotal();
    toTop(stage);
    qs.forEach((q, k) => { if (running.has(`${key}:${k}`)) ask(k, cards[k].say); }); // asked before you left

    async function finish() {
      if (saving) return;
      saving = stage.inert = true; // no other points while these are being saved
      paintTotal();
      const score = sum(), ms = state.finalMs ??= timer.ms(), at = state.savedAt ??= Date.now();
      const base = { subject: trial.subject, trialId: trial.id };
      const parts = {
        attempt: async () => {
          const now = await getTrial(id) || trial;
          const others = (now.attempts || []).filter((a) => a.at !== at); // saved again after an error: still one attempt
          await saveTrial({ ...now, attempts: [...others, { at, ms: state.used, score, max: maxPts, perQuestion: grades.map((g) => g.points) }] });
        },
        log: () => logActivity({ type: 'trial', ms: Math.min(ms, LOG_MAX), score, max: maxPts, ...base }),
      };
      for (let rest = ms - LOG_MAX, n = 1; rest > 0; rest -= LOG_MAX, n++) parts[`log${n}`] = () => logActivity({ type: 'trial', ms: Math.min(rest, LOG_MAX), ...base });
      try {
        for (const [name, run] of Object.entries(parts)) {
          if (name !== 'attempt' && state.done.includes(name)) continue; // the attempt again: the points may be others now
          await run();
          state.done.push(name);
          await saver.now();
        }
        await saver.clear();
      } catch (e) {
        console.error(e);
        toast('The result could not be saved on this device. Your points are still here: try again.', 'bad');
        saving = stage.inert = false;
        paintTotal();
        return;
      }
      timer.stop(); saver = null;
      if (!stage.isConnected) return; // left meanwhile
      toast(`Saved · grade ≈ ${swissGrade(score / maxPts)}`, 'good');
      goBack(back);
    }
  }

  if (kept && state.phase === 'correct') { begin(); correct(); } // handed in: no way back to the answers
  else if (kept) resume();
  else intro();

  return () => {
    leaving?.();
    if (saver) {
      state.used = clock ? clock.used() : state.used;
      const ms = timer.ms();
      if (ms > 20000 && !state.finalMs) {
        for (let rest = ms; rest > 0; rest -= LOG_MAX) logActivity({ type: 'trial', ms: Math.min(rest, LOG_MAX), subject: trial.subject, trialId: trial.id }).catch(() => {});
        timer.reset();
      }
      toast(state.phase === 'correct' ? 'Your points are saved' : 'Your trial exam is saved');
      saver.now(); saver.stop(); timer.stop();
    }
    clock?.stop();
  };
}
