// One multiple-choice question with a CONFIDENCE TAP: pick an answer, then say "Sure" or "Guessing"
// before you see whether it was right. Being wrong while sure is the best moment to learn (hypercorrection),
// so those mistakes are called out and come back first.
import { taskCard } from './task.js';
import { h, rich, feedback, shuffleOptions, vibrate } from './ui.js';

const MSG = {
  'ok-sure': ['Correct', ''],
  'ok-guess': ['Correct — but you guessed', 'A lucky guess isn’t knowledge yet, so this one comes back soon.'],
  'bad-sure': ['Surprise — you were sure!', 'Mistakes you were confident about stick best once corrected. It comes back tomorrow.'],
  'bad-guess': ['Not quite', 'It comes back tomorrow.'],
};

/**
 * @param q { prompt, options, answer, explain, label? }
 * @param opts { confidence = true, onAnswer({ ok, sure }), nextLabel, onNext, kicker }
 * @returns element
 */
export function mcCard(q, { confidence = true, onAnswer, nextLabel = 'Next', onNext, kicker } = {}) {
  if (q.task) return taskCard(q.task, { onAnswer, nextLabel, onNext, kicker }); // a typed task
  const { options, answer } = shuffleOptions(q.options, q.answer);
  let picked = -1, locked = false;
  const fb = h('div');
  const conf = h('div');
  const opts = h('div', { class: 'options' });

  function reveal(sure) {
    if (locked) return;
    locked = true;
    const ok = picked === answer;
    vibrate(ok ? 12 : [25, 30, 25]);
    opts.querySelectorAll('button').forEach((b, j) => {
      b.disabled = true;
      b.classList.remove('picked');
      if (j === answer) b.classList.add('right');
      if (j === picked && !ok) b.classList.add('wrong', 'shake');
    });
    conf.replaceChildren();
    const [title, note] = MSG[`${ok ? 'ok' : 'bad'}-${sure === false ? 'guess' : 'sure'}`];
    fb.replaceChildren(
      feedback(ok, confidence ? title : ok ? 'Correct' : 'Not quite', [q.explain, confidence ? note : ''].filter(Boolean).join(' ')),
      onNext ? h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: onNext }, nextLabel) : null);
    fb.querySelector('button')?.focus();
    onAnswer?.({ ok, sure: confidence ? sure : null });
  }

  options.forEach((text, k) => opts.append(h('button', { class: 'option', onclick: (e) => {
    if (locked) return;
    picked = k;
    if (!confidence) return reveal(null);
    opts.querySelectorAll('button').forEach((b) => b.classList.remove('picked'));
    e.currentTarget.classList.add('picked');
    conf.replaceChildren(h('div', { class: 'stack fade-in', style: { gap: '.4rem' } },
      h('div', { class: 'small faint center' }, 'How sure are you?'),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', style: { flex: 1, minHeight: '52px' }, onclick: () => reveal(false) }, 'Guessing'),
        h('button', { class: 'btn primary', style: { flex: 1, minHeight: '52px' }, onclick: () => reveal(true) }, 'Sure'))));
  } }, rich(text))));

  return h('div', { class: 'stack fade-in' },
    kicker ? h('div', { class: 'small faint' }, kicker) : null,
    q.label ? h('div', { class: 'section-title', style: { margin: 0 } }, q.label) : null,
    h('h2', { style: { lineHeight: 1.4 } }, rich(q.prompt)),
    opts, conf, fb);
}
