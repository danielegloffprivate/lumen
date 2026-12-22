// Quick quiz: five multiple-choice questions with instant feedback and the confidence tap.
import { mcCard } from '../core/mc.js';
import { recordAnswer, keyFor } from '../core/memory.js';

export default {
  id: 'quiz',
  name: 'Quick quiz',
  icon: 'quiz',
  blurb: '5 questions · sure or guessing?',
  minutes: 2,
  available: (lb) => lb.quiz.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, dots } = ui;
    const qs = sample(lb.quiz, 5);
    let i = 0, score = 0;
    const top = h('div', { style: { marginBottom: '1rem' } });
    const stage = h('div');
    root.append(top, stage);

    function show() {
      if (i >= qs.length) return finish({ score, max: qs.length });
      top.replaceChildren(dots(qs.length, i, i));
      const q = qs[i];
      stage.replaceChildren(mcCard({ prompt: q.question, options: q.options, answer: q.answer, explain: q.explain }, {
        onAnswer: ({ ok, sure }) => { if (ok) score++; recordAnswer({ blockId: lb.id, key: keyFor('q', q.question), ok, sure }); },
        nextLabel: i + 1 < qs.length ? 'Next' : 'See result',
        onNext: () => { i++; show(); },
      }));
    }
    show();
  },
};
