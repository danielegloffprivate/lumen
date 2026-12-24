// The same kind of exercise once more with new numbers, for one that went wrong: after an exam (views/exam-result.js)
// and in the round before the next one (matura/repair.js). Which kinds went wrong is kept in core/drafts.js.
import { h, rich } from '../core/ui.js';
import { instantiate, answerText } from './templates.js';
import { checkAnswer, readable } from './expr.js';
import { slipOf } from './slips.js';
import { mathInput } from './input.js';
import { tex } from './render.js';

export const solution = (ex) => h('div', { class: 'stack' }, h('div', null, tex(ex.answers.map(answerText).join(',\\quad '))),
  ex.steps.length ? h('ol', { class: 'steps small' }, ex.steps.map((s) => h('li', null, rich(s)))) : null);

/** The same kind of exercise with new numbers, or null if it can't be made. onAnswer({ ok }), onNext(). */
export function alike(lb, templateId, { onAnswer, onNext, nextLabel = 'Next', lang = 'de' }) {
  const t = (lb?.math?.templates || []).find((x) => x.id === templateId);
  const ex = t && (instantiate(t) || instantiate(t)); // narrow conditions: random numbers don't always fit
  if (!ex) return null;
  const fields = ex.answers.map((s) => mathInput({ ...s, answer: s, rule: true, label: s.label ? (s.kind === 'set' ? `${s.label} ∈` : `${s.label} =`) : '', onSubmit: () => check.click() }));
  const note = h('p', { class: 'small exam-note', role: 'status' });
  const check = h('button', { class: 'btn primary block', onclick: () => {
    const typed = fields.map((f) => f.value());
    const bad = typed.map((v, k) => (v.trim() ? readable(v, ex.answers[k]) : 'This field is still empty.'));
    if (bad.some(Boolean)) { note.textContent = typed.some((v) => v.trim()) ? bad.find(Boolean) : 'Type your result first.'; return; }
    const results = ex.answers.map((s, k) => checkAnswer(typed[k], s)), all = results.every((r) => r.ok);
    fields.forEach((f, k) => { f.mark(results[k].ok); f.disable(); });
    note.remove(); quit.remove();
    const slip = results.map((r, k) => (r.ok ? null : slipOf(r, ex.answers[k]))).find(Boolean);
    check.replaceWith(h('div', { class: `feedback ${all ? 'good' : 'bad'}`, role: 'status' }, h('b', null, all ? 'Right!' : 'Not quite'), slip ? h('p', { class: 'small' }, slip) : null, all ? null : solution(ex)),
      h('button', { class: 'btn primary block', onclick: onNext }, nextLabel));
    onAnswer({ ok: all });
  } }, 'Check');
  const quit = h('button', { class: 'btn ghost block', onclick: onNext }, 'Leave this one');
  return h('div', { class: 'stack' }, h('p', { class: 'small muted' }, 'The same kind of exercise with new numbers.'),
    h('div', { class: 'card exam-task', lang }, rich(ex.text)), ...fields.map((f) => f.el), note, check, quit);
}
