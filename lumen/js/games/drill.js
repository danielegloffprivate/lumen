// Exercise trainer: endless fresh exercises from the block's templates, checked automatically.
// Difficulty adapts. 3 in a row right (first try, no hint) = this block is "sicher" (secure).
import { instantiate, usableTemplates, answerText } from '../math/templates.js';
import { checkAnswer } from '../math/expr.js';
import { mathInput } from '../math/input.js';
import { tex } from '../math/render.js';
import { photoCheckButton } from '../math/photo.js';
import { harderProblem } from '../math/ai.js';
import { getSettings } from '../core/store.js';
import { shuffle } from '../core/ui.js';

const STREAK_GOAL = 3;
const MAX_PROBLEMS = 12;

export default {
  id: 'drill',
  name: 'Exercise trainer',
  icon: 'pen',
  blurb: 'Endless fresh exercises — 3 in a row = secure',
  minutes: 5,
  available: (lb) => usableTemplates(lb).length > 0,

  mount(root, { lb, finish, ui }) {
    const { h, rich, feedback, vibrate, toast } = ui;
    const templates = usableTemplates(lb);
    const exam = shuffle((lb.math.hard || []).filter((t) => instantiate(t))); // ready-made exam-level problems, taken in turn
    let level = Math.min(...templates.map((t) => t.difficulty || 1));
    let streak = 0, clean = 0, attempted = 0, lastId = null, secure = false;

    const pips = h('div', { class: 'streak-pips', 'aria-label': 'streak' });
    const status = h('div', { class: 'small muted' });
    const stage = h('div');
    root.append(h('div', { class: 'row spread', style: { marginBottom: '1rem' } }, h('div', { class: 'row', style: { gap: '.6rem' } }, pips, status),
      h('button', { class: 'btn ghost', style: { minHeight: '36px', padding: '.35rem .8rem' }, onclick: () => end() }, 'Stop')), stage);

    const paintPips = () => {
      pips.replaceChildren(...Array.from({ length: STREAK_GOAL }, (_, k) => h('i', { class: k < streak ? 'on' : '' })));
      status.textContent = secure ? 'Secure ✓' : `${streak}/${STREAK_GOAL} in a row · level ${level}`;
    };

    const pick = () => {
      const near = templates.filter((t) => (t.difficulty || 1) === level && t.id !== lastId);
      const pool = near.length ? near : templates.filter((t) => t.id !== lastId).length ? templates.filter((t) => t.id !== lastId) : templates;
      const t = pool[Math.floor(Math.random() * pool.length)];
      lastId = t.id;
      return instantiate(t);
    };

    function end() {
      finish({ score: clean, max: Math.max(1, attempted), secure, note: secure ? 'Secure ✓ — this block’s exercises sit.' : `${clean} of ${attempted} right on the first try.` });
    }

    function show(ex, { exam = false } = {}) {
      paintPips();
      if (!ex) { stage.replaceChildren(h('p', { class: 'muted' }, 'Could not create an exercise.')); return; }
      let tries = 0, hinted = false, resolved = false;
      const inputs = ex.answers.map((a) => ({ a, inp: mathInput({ kind: a.kind, vars: a.vars, label: a.label ? (a.kind === 'set' ? `${a.label} ∈` : `${a.label} =`) : '', onSubmit: () => check() }) }));
      const fb = h('div');
      const sol = h('div');
      const checkBtn = h('button', { class: 'btn primary', onclick: () => check() }, 'Check');
      const hintBtn = ex.hint ? h('button', { class: 'btn', onclick: () => { hinted = true; hintBtn.replaceWith(h('div', { class: 'feedback good small' }, '', rich(ex.hint))); } }, 'Hint') : null;
      const giveUp = h('button', { class: 'btn ghost', onclick: () => reveal(false) }, 'Show solution');
      const actions = h('div', { class: 'btn-row' }, checkBtn, hintBtn);

      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'row spread small faint' }, h('span', null, ex.title || ''), h('span', null, exam ? 'Exam level' : '')),
        // Parts a), b), c) each start on a new line.
        h('div', { class: 'card', style: { fontSize: '1.08rem', lineHeight: 1.6 } }, ex.text.split(/(?<=[.?!:)])\s+(?=[a-d]\) )/).map((t, k) => h('div', k ? { style: { marginTop: '.5rem' } } : null, rich(t)))),
        h('div', { class: `stack ${inputs.length > 1 ? 'several' : ''}` }, inputs.map((x) => x.inp.el)),
        actions, fb, giveUp, sol,
        photoCheckButton(ui, () => ({ problem: ex.text, solution: `${ex.steps.join('\n')}\nAntwort: ${ex.answers.map(answerText).join(', ')}` }))));
      // Several fields: the keys (√, π, …) belong to the one you are in.
      inputs.forEach(({ inp }, k) => { inp.el.classList.toggle('active', !k); inp.el.addEventListener('focusin', () => inputs.forEach((y) => y.inp.el.classList.toggle('active', y.inp === inp))); });
      inputs[0]?.inp.focus();

      function check() {
        if (resolved) return;
        const results = inputs.map(({ a, inp }) => ({ inp, r: checkAnswer(inp.value(), a) }));
        const msg = results.find((x) => !x.r.ok && x.r.message);
        if (msg) { fb.replaceChildren(h('div', { class: 'small', style: { color: 'var(--warn)' } }, msg.r.message)); return; }
        tries++;
        results.forEach(({ inp, r }) => inp.mark(r.ok));
        const ok = results.every((x) => x.r.ok);
        vibrate(ok ? 15 : [25, 30, 25]);
        if (ok) {
          if (tries === 1 && !hinted) { clean++; streak++; level = Math.min(3, level + 1); } else { streak = 0; }
          reveal(true);
        } else if (tries >= 2) {
          streak = 0; level = Math.max(1, level - 1);
          reveal(false);
        } else {
          fb.replaceChildren(feedback(false, 'Not quite. Check your work — one more try.', null));
        }
      }

      function reveal(ok) {
        if (resolved) return;
        resolved = true;
        attempted++;
        if (!ok) { streak = 0; }
        if (streak >= STREAK_GOAL && !secure) { secure = true; toast('Secure ✓ — 3 in a row!', 'good'); }
        paintPips();
        inputs.forEach(({ inp }) => inp.disable());
        actions.remove(); giveUp.remove();
        fb.replaceChildren(feedback(ok, ok ? (tries === 1 && !hinted ? 'Correct! ✓' : 'Correct.') : 'Solution', null));
        sol.replaceChildren(h('div', { class: 'card stack' },
          ex.answers.length > 1 ? h('div', null, h('b', null, 'Answers'), ex.answers.map((a) => h('div', { style: { marginTop: '.35rem' } }, tex(answerText(a)))))
            : h('div', null, h('b', null, 'Answer: '), tex(answerText(ex.answers[0]))),
          ex.steps.length ? h('ol', { class: 'steps' }, ex.steps.map((s) => h('li', null, rich(s)))) : null),
        h('div', { class: 'btn-row', style: { marginTop: '.8rem' } },
          attempted >= MAX_PROBLEMS || secure && streak >= STREAK_GOAL + 2
            ? h('button', { class: 'btn primary', onclick: end }, 'Finish')
            : h('button', { class: 'btn primary', onclick: () => show(pick()) }, secure ? 'Keep practising' : 'Next exercise'),
          h('button', { class: 'btn', onclick: harder }, 'Exam level')),
        secure ? h('button', { class: 'btn ghost block', style: { marginTop: '.5rem' }, onclick: end }, 'Finish — I’m secure') : '');
      }
    }

    async function harder(e) {
      if (exam.length) { exam.push(exam.shift()); return show(instantiate(exam.at(-1)), { exam: true }); }
      const s = await getSettings();
      if (!s.apiKey) return toast('Exam-level problems come from Claude — add your API key in Settings.', 'bad');
      if (!navigator.onLine) return toast('This needs internet. The normal exercises work offline.', 'bad');
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.replaceChildren(h('span', { class: 'spinner' }), ' Writing…');
      try {
        const p = await harderProblem(lb);
        const ex = instantiate({ id: 'claude', title: 'Exam-level problem', text: p.problem, hint: p.hint, steps: p.steps, params: [], answers: p.answers });
        if (!ex) throw new Error('Claude’s problem could not be checked automatically — try again.');
        show(ex, { exam: true });
      } catch (err) {
        toast(err.message, 'bad');
        btn.disabled = false; btn.textContent = 'Exam level';
      }
    }

    show(pick());
  },
};
