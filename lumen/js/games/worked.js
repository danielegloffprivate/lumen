// Worked examples, faded step by step:
//   Study  — the full solution, revealed one step at a time
//   Gaps   — the key steps are blank; you do them
//   Solve  — only the problem and the step questions; explanations on request
import { mathInput } from '../math/input.js';
import { checkAnswer, calc } from '../math/expr.js';
import { tex } from '../math/render.js';
import { photoCheckButton } from '../math/photo.js';

const specOf = (c) => (c.kind === 'expression'
  ? { kind: 'expression', vars: c.vars, fn: (pt) => calc(c.exprs[0], pt) }
  : c.kind === 'set' ? { kind: 'set', values: c.exprs.map((e) => calc(e)) } : { kind: 'number', value: calc(c.exprs[0]) });

export default {
  id: 'worked',
  name: 'Worked examples',
  icon: '🧮',
  blurb: 'Study the method, then do the steps yourself',
  minutes: 5,
  available: (lb) => (lb.math?.workedExamples?.length || 0) > 0,

  mount(root, { lb, finish, ui }) {
    const { h, rich, feedback, vibrate } = ui;
    const examples = lb.math.workedExamples;
    let ex = examples[Math.floor(Math.random() * examples.length)];
    let mode = 'study';

    const chooser = () => {
      root.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'small muted' }, 'Pick a level — start with Study, then make it harder.'),
        examples.length > 1 ? h('select', { class: 'input', onchange: (e) => { ex = examples[+e.target.value]; } },
          examples.map((x, i) => h('option', { value: i, selected: x === ex }, x.title || `Example ${i + 1}`))) : null,
        ...[['study', '📖 Study', 'See the whole solution, step by step.'], ['gaps', '✍️ Fill the gaps', 'Explanations shown — you calculate the key steps.'], ['solve', '🧠 Solve it yourself', 'Only the questions. Explanations only if you ask.']]
          .map(([id, name, d]) => h('button', { class: 'option', onclick: () => { mode = id; run(); } }, h('b', null, name), h('div', { class: 'small muted' }, d)))));
    };

    function run() {
      const steps = ex.steps;
      const checks = steps.filter((s) => s.check).length;
      let score = 0, revealed = 0;
      const list = h('ol', { class: 'steps' });
      const next = h('button', { class: 'btn primary block' });
      root.replaceChildren(h('div', { class: 'stack fade-in' },
        ex.title ? h('div', { class: 'section-title' }, ex.title) : null,
        h('div', { class: 'card', style: { fontSize: '1.05rem' } }, rich(ex.problem)),
        list, next, photoCheckButton(ui, () => ({ problem: ex.problem, solution: steps.map((s) => `${s.explain} ${s.work ? `$${s.work}$` : ''}`).join('\n') + `\nErgebnis: ${ex.result}` }))));

      const done = () => {
        list.append(h('li', { class: 'fade-in', style: { borderColor: 'var(--good)' } }, h('b', null, 'Result: '), rich(ex.result)));
        next.textContent = 'Finish';
        next.onclick = () => finish({ score: mode === 'study' ? 1 : score, max: mode === 'study' ? 1 : Math.max(1, checks), note: mode === 'study' ? 'Now try “Fill the gaps”.' : mode === 'gaps' ? 'Next level: “Solve it yourself”.' : 'Practise more in the Exercise trainer.' });
      };

      const showStep = () => {
        if (revealed >= steps.length) return done();
        const st = steps[revealed++];
        const work = st.work ? h('div', { class: 'fade-in' }, tex(st.work, true)) : null;
        const explain = h('div', { class: 'small' }, rich(st.explain));
        const li = h('li', { class: 'fade-in' });
        list.append(li);

        if (mode === 'study' || !st.check) {
          li.append(explain, work || '');
          next.textContent = revealed < steps.length ? 'Next step' : 'Show result';
          next.onclick = showStep;
          next.disabled = false;
          return;
        }
        // Interactive step
        li.classList.add('hiddenstep');
        const hint = h('button', { class: 'btn ghost', style: { minHeight: '34px', padding: '.3rem .7rem', alignSelf: 'flex-start' }, onclick: () => { hint.replaceWith(explain); } }, '💡 What do I do here?');
        let tries = 0;
        const fb = h('div');
        const inp = mathInput({ kind: st.check.kind, vars: st.check.vars, onSubmit: () => check() });
        const checkBtn = h('button', { class: 'btn', onclick: () => check() }, 'Check');
        li.append(mode === 'gaps' ? explain : hint, h('div', { style: { margin: '.5rem 0 .4rem', fontWeight: 600 } }, rich(st.check.prompt)), inp.el, checkBtn, fb);
        next.disabled = true;
        next.textContent = 'Solve this step first';
        inp.focus();

        function check() {
          const r = checkAnswer(inp.value(), specOf(st.check));
          if (r.message && !r.ok) { fb.replaceChildren(h('div', { class: 'small', style: { color: 'var(--warn)' } }, r.message)); return; }
          tries++;
          inp.mark(r.ok);
          vibrate(r.ok ? 12 : [25, 30, 25]);
          if (r.ok || tries >= 2) {
            if (r.ok && tries === 1) score++;
            inp.disable(); checkBtn.remove();
            li.classList.remove('hiddenstep');
            fb.replaceChildren(feedback(r.ok, r.ok ? 'Right!' : 'Here is how it goes:', null), mode === 'solve' && !li.contains(explain) ? explain : '', work || '');
            next.disabled = false;
            next.textContent = revealed < steps.length ? 'Next step' : 'Show result';
            next.onclick = showStep;
          } else {
            fb.replaceChildren(feedback(false, 'Not yet — check your calculation and try once more.', null));
          }
        }
      };
      showStep();
    }

    chooser();
  },
};
