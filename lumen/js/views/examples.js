// Examples: the block's concrete examples, and fully worked math examples — first the block's own worked
// examples (easiest first), then unlimited fresh ones from its exercise templates (offline, computed).
import { h, rich } from '../core/ui.js';
import { tex } from '../math/render.js';
import { instantiate, usableTemplates, answerText } from '../math/templates.js';

/** All worked math examples a block can show, as a function that returns the k-th one. null if none. */
function exampleSource(lb) {
  const fixed = (lb.math?.workedExamples || []).map((w) => ({ kind: 'worked', w }));
  const templates = usableTemplates(lb).sort((a, b) => (a.difficulty || 2) - (b.difficulty || 2));
  if (!fixed.length && !templates.length) return null;
  return (k) => {
    if (k < fixed.length) return fixed[k];
    if (!templates.length) return fixed[k % fixed.length];
    const t = templates[(k - fixed.length) % templates.length];
    const ex = instantiate(t);
    return ex ? { kind: 'generated', ex, difficulty: t.difficulty } : fixed[0] || null;
  };
}
export const hasWorkedExamples = (lb) => !!exampleSource(lb);

function render(item) {
  if (item.kind === 'worked') {
    const w = item.w;
    return h('div', { class: 'stack fade-in', style: { gap: '.5rem' } },
      w.title ? h('div', { class: 'small faint' }, w.title) : null,
      h('div', { style: { fontWeight: 600, lineHeight: 1.5 } }, rich(w.problem)),
      h('ol', { class: 'steps small' }, w.steps.map((st) => h('li', null,
        st.explain ? h('div', null, rich(st.explain)) : null,
        st.work ? h('div', { style: { overflowX: 'auto' } }, tex(st.work, true)) : null))),
      w.result ? h('div', { class: 'feedback good', style: { margin: 0 } }, h('b', null, 'Result: '), rich(w.result)) : null);
  }
  const { ex } = item;
  return h('div', { class: 'stack fade-in', style: { gap: '.5rem' } },
    h('div', { class: 'small faint' }, `${ex.title || 'Example'} · fresh numbers${item.difficulty === 1 ? ' · basic' : item.difficulty === 3 ? ' · exam level' : ''}`),
    h('div', { style: { fontWeight: 600, lineHeight: 1.5 } }, rich(ex.text)),
    ex.steps.length ? h('ol', { class: 'steps small' }, ex.steps.map((s) => h('li', null, rich(s)))) : null,
    h('div', { class: 'feedback good', style: { margin: 0 } }, h('b', null, 'Answer: '), tex(ex.answers.map(answerText).join(',\\quad '))));
}

/**
 * A card that shows one fully worked example and steps through more ("Another example").
 * opts: { start = 0, collapsed = false, label }
 */
export function workedExampleCard(lb, { start = 0, collapsed = false, label = '📝 Show a worked example first' } = {}) {
  const get = exampleSource(lb);
  if (!get) return null;
  let k = start;
  const body = h('div');
  const more = h('button', { class: 'btn block', onclick: () => { k++; show(); } }, '🔁 Another example');
  const box = h('div', { class: 'card stack' }, h('div', { class: 'section-title', style: { margin: 0 } }, '📝 Worked example'), body, more);
  const show = () => { const item = get(k); body.replaceChildren(item ? render(item) : h('div', { class: 'muted' }, 'No example available.')); };
  if (!collapsed) { show(); return box; }
  const wrap = h('div');
  wrap.append(h('button', { class: 'btn block', onclick: () => { show(); wrap.replaceChildren(box); } }, label));
  return wrap;
}

/** The block's concrete examples (from its material). null if it has none. */
export function exampleList(lb) {
  if (!lb.examples?.length) return null;
  return h('div', { class: 'stack', style: { gap: '.5rem' } }, lb.examples.map((e) => h('div', { class: 'card', style: { margin: 0 } },
    e.concept ? h('div', { class: 'small faint', style: { marginBottom: '.25rem' } }, e.concept) : null,
    h('div', { style: { lineHeight: 1.55 } }, rich(e.example)))));
}
