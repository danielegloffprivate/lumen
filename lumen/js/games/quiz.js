// Quick quiz: five multiple-choice questions with instant feedback.
export default {
  id: 'quiz',
  name: 'Quick quiz',
  icon: '❓',
  blurb: '5 questions, instant feedback',
  minutes: 2,
  available: (lb) => lb.quiz.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, rich, feedback, shuffleOptions, dots, vibrate } = ui;
    const qs = sample(lb.quiz, 5).map((q) => ({ ...q, ...shuffleOptions(q.options, q.answer) }));
    let i = 0, score = 0;
    const top = h('div', { style: { marginBottom: '1rem' } });
    const stage = h('div');
    root.append(top, stage);

    function show() {
      if (i >= qs.length) return finish({ score, max: qs.length });
      top.replaceChildren(dots(qs.length, i, i));
      const q = qs[i];
      const fb = h('div');
      const opts = h('div', { class: 'options' });
      q.options.forEach((text, k) => opts.append(h('button', { class: 'option', onclick: (e) => {
        const ok = k === q.answer;
        if (ok) score++;
        vibrate(ok ? 12 : [25, 30, 25]);
        opts.querySelectorAll('button').forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add('right'); });
        if (!ok) e.currentTarget.classList.add('wrong', 'shake');
        fb.replaceChildren(feedback(ok, ok ? 'Correct' : 'Not quite', q.explain),
          h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: () => { i++; show(); } }, i + 1 < qs.length ? 'Next' : 'See result'));
      } }, rich(text))));
      stage.replaceChildren(h('div', { class: 'stack fade-in' }, h('h2', { style: { lineHeight: 1.4 } }, rich(q.question)), opts, fb));
    }
    show();
  },
};
