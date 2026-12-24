// Quick quiz: five multiple-choice questions with instant feedback and the confidence tap.
import { mcCard } from '../core/mc.js';
import { recordAnswer, keyFor } from '../core/memory.js';
import { roundHead, focusOn, langFor } from './frame.js';

export default {
  id: 'quiz',
  name: 'Quick quiz',
  icon: 'quiz',
  blurb: '5 questions · sure or guessing?',
  minutes: 2,
  available: (lb) => lb.quiz.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample } = ui;
    const qs = sample(lb.quiz, 5), head = roundHead(qs.length), stage = h('div');
    let i = 0, score = 0;
    root.append(head.el, stage);

    function show() {
      if (i >= qs.length) return finish({ score, max: qs.length });
      head.set(i);
      const q = qs[i];
      stage.replaceChildren(mcCard({ prompt: q.question, options: q.options, answer: q.answer, explain: q.explain, lang: langFor(lb.id) }, {
        onAnswer: ({ ok, sure }) => { if (ok) score++; recordAnswer({ blockId: lb.id, key: keyFor('q', q.question), ok, sure }); },
        nextLabel: i + 1 < qs.length ? 'Next' : 'See result',
        onNext: () => { i++; show(); },
      }));
      window.scrollTo(0, 0);
      if (i) focusOn(stage.querySelector('h2'));
    }
    show();
  },
};
