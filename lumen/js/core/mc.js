// One multiple-choice question with a CONFIDENCE TAP: pick an answer, then say "Sure" or "Guessing"
// before you see whether it was right. Being wrong while sure is the best moment to learn (hypercorrection),
// so those mistakes are called out and come back first.
import { taskCard, markOption } from './task.js';
import { h, rich, feedback, shuffleOptions, vibrate } from './ui.js';
import { langOf } from '../math/decimals.js';

const MSG = {
  'ok-sure': ['Correct', ''],
  'ok-guess': ['Correct, but you guessed', 'A lucky guess isn’t knowledge yet, so this one comes back soon.'],
  'bad-sure': ['Surprise: you were sure!', 'Mistakes you were confident about stick best once corrected. It comes back first.'],
  'bad-guess': ['Not quite', 'It comes back soon.'],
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
  const fb = h('div', { 'aria-live': 'polite' });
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
      if (j === answer) markOption(b, 'right');
      if (j === picked && !ok) markOption(b, 'wrong');
    });
    conf.replaceChildren();
    const [title, note] = MSG[`${ok ? 'ok' : 'bad'}-${sure === false ? 'guess' : 'sure'}`];
    fb.replaceChildren(
      feedback(ok, confidence ? title : ok ? 'Correct' : 'Not quite', [q.explain, confidence ? note : ''].filter(Boolean).join(' ')),
      onNext ? h('button', { class: 'btn primary block', style: { marginTop: 'var(--s3)' }, onclick: onNext }, nextLabel) : '');
    fb.querySelector('button')?.focus({ preventScroll: true });
    fb.scrollIntoView?.({ block: 'nearest' });
    onAnswer?.({ ok, sure: confidence ? sure : null });
  }

  options.forEach((text, k) => opts.append(h('button', { class: 'option', lang: q.lang || langOf(text), 'aria-pressed': 'false', onclick: (e) => {
    if (locked) return;
    picked = k;
    if (!confidence) return reveal(null);
    opts.querySelectorAll('button').forEach((b) => { const on = b === e.currentTarget; b.classList.toggle('picked', on); b.setAttribute('aria-pressed', String(on)); });
    conf.replaceChildren(h('div', { class: 'stack fade-in', style: { gap: 'var(--s2)' } },
      h('div', { class: 'small faint center' }, 'How sure are you?'),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', onclick: () => reveal(false) }, 'Guessing'),
        h('button', { class: 'btn primary', onclick: () => reveal(true) }, 'Sure'))));
  } }, rich(text))));

  return h('div', { class: 'stack fade-in' },
    kicker ? h('div', { class: 'small faint' }, kicker) : null,
    q.label ? h('div', { class: 'section-title flush' }, q.label) : null,
    h('h2', { class: 'question', lang: q.lang || langOf(q.prompt) }, rich(q.prompt)),
    opts, conf, fb);
}
