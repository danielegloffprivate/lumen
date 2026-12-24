// Worked examples, faded step by step:
//   Study  — the full solution, revealed one step at a time
//   Gaps   — the key steps are blank; you do them
//   Solve  — only the problem and the step questions; every other step stays covered until you have done it on paper
import { mathInput } from '../math/input.js';
import { checkAnswer } from '../math/expr.js';
import { specFrom, askOf } from '../math/ask.js';
import { slipOf, lookAgain } from '../math/slips.js';
import { langOf } from '../math/decimals.js';
import { tex } from '../math/render.js';
import { photoCheckButton } from '../math/photo.js';

const MODES = [
  ['study', 'Study', 'See the whole solution, step by step.', 'Now try “Fill the gaps”.'],
  ['gaps', 'Fill the gaps', 'With explanations. You calculate the key steps.', 'Next level: “Solve it yourself”.'],
  ['solve', 'Solve it yourself', 'Only the questions. Explanations only if you ask.', 'Practise more in the Exercise trainer.'],
];

export default {
  id: 'worked',
  name: 'Worked examples',
  icon: 'steps',
  blurb: 'Study the method, then do the steps yourself',
  minutes: 5,
  available: (lb) => (lb.math?.workedExamples?.length || 0) > 0,

  mount(root, { lb, finish, ui }) {
    const { h, rich, feedback, vibrate } = ui;
    const examples = lb.math.workedExamples;
    let ex = examples[Math.floor(Math.random() * examples.length)];

    function chooser() {
      root.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'small muted' }, 'Pick a level. Start with Study, then make it harder.'),
        examples.length > 1 ? h('select', { class: 'input', 'aria-label': 'Example', onchange: (e) => { ex = examples[+e.target.value]; } },
          examples.map((x, i) => h('option', { value: i, selected: x === ex, lang: langOf(x.title) }, x.title || `Example ${i + 1}`))) : null,
        MODES.map((m) => h('button', { class: 'option', onclick: () => run(m) }, h('b', null, m[1]), h('div', { class: 'small muted' }, m[2])))));
    }

    function run([mode, , , note]) {
      const steps = ex.steps, checks = steps.filter((s) => s.check).length, lang = langOf(ex.problem);
      let score = 0, revealed = 0;
      const list = h('ol', { class: 'steps', lang });
      const next = h('button', { class: 'btn primary block' });
      const solution = () => `${steps.map((s) => `${s.explain} ${s.work ? `$${s.work}$` : ''}`).join('\n')}\nErgebnis: ${ex.result}`;
      root.replaceChildren(h('div', { class: 'stack fade-in' },
        ex.title ? h('div', { class: 'section-title flush', lang }, ex.title) : null,
        h('div', { class: 'card', lang }, rich(ex.problem)),
        list, next, photoCheckButton(ui, () => ({ problem: ex.problem, solution: solution() }))));
      window.scrollTo({ top: 0 });

      function add(li) {
        list.append(li);
        if (revealed > 1) li.scrollIntoView({ block: 'nearest' });
        return li;
      }
      function button(label, action) { next.hidden = false; next.textContent = label; next.onclick = action; }
      const goOn = () => button(revealed < steps.length ? 'Next step' : 'Show result', showStep);

      function done() {
        add(h('li', { class: 'fade-in result' }, h('b', { lang: 'en' }, 'Result: '), rich(ex.result)));
        const study = mode === 'study';
        button('Finish', () => finish({ score: study ? 1 : score, max: study ? 1 : Math.max(1, checks), note }));
      }

      function showStep() {
        if (revealed >= steps.length) return done();
        const st = steps[revealed++];
        const work = st.work ? h('div', { class: 'fade-in' }, tex(st.work, true)) : null;
        const explain = h('div', { class: 'small' }, rich(st.explain));

        if (mode === 'solve' && !st.check) { // nothing to type here: do it on paper, then compare
          const li = add(h('li', { class: 'fade-in hiddenstep' }, h('div', { class: 'small', lang: 'en' }, 'Do the next step on paper, then compare.')));
          return button('Compare', () => { li.classList.remove('hiddenstep'); li.replaceChildren(explain, work || ''); goOn(); });
        }
        if (mode === 'study' || !st.check) {
          add(h('li', { class: 'fade-in' }, explain, work));
          return goOn();
        }

        // A step to work out. Without a question of its own the explanation is the question.
        const question = st.check.prompt || st.explain, spec = specFrom(st.check, question);
        // The last result may be rounded the way the example asks for.
        const rule = !spec.ask && !steps.slice(revealed).some((s) => s.check) ? askOf(ex.problem) : null;
        const read = (typed) => { const r = checkAnswer(typed, spec), asked = !r.ok && rule && checkAnswer(typed, { ...spec, ask: rule }); return asked?.ok ? asked : r; };
        let tries = 0;
        const hint = h('button', { class: 'btn ghost slim', lang: 'en', onclick: () => { hint.replaceWith(explain); } }, 'What do I do here?');
        const fb = h('div', { role: 'status', lang: 'en' });
        const inp = mathInput({ answer: spec, rule: true, onSubmit: () => check() });
        const checkBtn = h('button', { class: 'btn primary block', lang: 'en', onclick: () => check() }, 'Check');
        const li = add(h('li', { class: 'fade-in hiddenstep stack' }, !st.check.prompt ? null : mode === 'gaps' ? explain : hint,
          h('div', { class: 'part-text' }, rich(question)), inp.el, checkBtn, fb));
        next.hidden = true;
        inp.focus();

        function check() {
          const r = inp.value().trim() ? read(inp.value()) : { ok: false, message: 'Type your result first.' };
          if (r.message && !r.ok) return inp.say(r.message);
          tries++;
          inp.mark(r.ok);
          vibrate(r.ok ? 12 : [25, 30, 25]);
          if (!r.ok && tries < 2) return inp.say(`${slipOf(r, spec) || `Not right yet. ${lookAgain()}`} You have one more try.`);
          if (r.ok && tries === 1) score++;
          inp.disable(); checkBtn.remove(); hint.remove();
          li.classList.remove('hiddenstep');
          fb.replaceChildren(feedback(r.ok, r.ok ? 'Right!' : 'Here is how it goes:', null), mode === 'solve' && st.check.prompt ? explain : '', work || '');
          explain.lang = lang;
          goOn();
          next.focus({ preventScroll: true });
          next.scrollIntoView({ block: 'nearest' });
        }
      }
      showStep();
    }

    chooser();
  },
};
