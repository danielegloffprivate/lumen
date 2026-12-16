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

/**
 * "Symbols first": before a block's formulas, the block's own terms that explain the signs in them, so no
 * formula uses a sign you haven't met yet. First terms that name a symbol ($…$ in the term, e.g.
 * "Vereinigung $A \\cup B$"), then terms that explain another sign the formulas use (e.g. "Gegenereignis:
 * das Ereignis Ā …"). Null if there are none.
 */
const GREEK = 'alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi pi rho sigma tau phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega'.split(' ');
const UNI = { 'Ω': 'Omega', 'Δ': 'Delta', 'Σ': 'Sigma', 'Φ': 'Phi', 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'varepsilon', 'η': 'eta', 'ϑ': 'vartheta', 'θ': 'theta', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'τ': 'tau', 'φ': 'varphi', 'ω': 'omega', '∅': 'emptyset', '∪': 'cup', '∩': 'cap', '⊆': 'subseteq', '⊂': 'subset', '∈': 'in', '∑': 'sum', '∫': 'int', '⇒': 'Rightarrow', '⇔': 'Leftrightarrow', '≈': 'approx', '∞': 'infty', '⊥': 'perp', '×': 'times', 'Ā': 'bar', 'x̄': 'bar' };
const SAME = { overline: 'bar', varepsilon: 'epsilon', varphi: 'phi', vartheta: 'theta', iff: 'Leftrightarrow', implies: 'Rightarrow', emptyset: 'varnothing', mid: '|' };
const PLAIN = new Set(['frac', 'dfrac', 'tfrac', 'cdot', 'text', 'mathrm', 'textrm', 'mathbf', 'quad', 'qquad', 'left', 'right', 'sqrt', 'pm', 'le', 'leq', 'ge', 'geq', 'neq', 'ne', 'displaystyle', 'dots', 'ldots', 'cdots', 'boxed', 'hat', 'tilde']);
const norm = (c) => SAME[c] || c;
function signs(text) {
  const out = new Set();
  const s = String(text || '');
  for (const m of s.matchAll(/\\([a-zA-Z]+)/g)) if (!PLAIN.has(m[1])) out.add(norm(m[1]));
  for (const [ch, c] of Object.entries(UNI)) if (s.includes(ch)) out.add(norm(c));
  return out;
}
export function symbolCard(lb, { h, rich }) {
  const formulas = lb.math?.formulas || [];
  if (!formulas.length) return null;
  const used = new Set(formulas.flatMap((f) => [...signs(f.latex)]));
  const terms = lb.terms || [];
  const covered = new Set();
  const pick = [];
  // A symbol term covers its own sign — but not a Greek letter it merely contains (Potenzmenge $2^\\Omega$ doesn't explain Ω).
  for (const t of terms) if (/\$[^$]+\$/.test(t.term)) { pick.push(t); signs(t.term).forEach((x) => { if (!GREEK.includes(x)) covered.add(x); }); }
  for (const t of terms) {
    if (pick.includes(t)) continue;
    const own = [...signs(`${t.term} ${t.definition}`)].filter((x) => used.has(x) && !covered.has(x) && (GREEK.includes(x) ? signs(t.term).has(x) : true));
    if (own.length) { pick.push(t); own.forEach((x) => covered.add(x)); }
  }
  if (!pick.length) return null;
  return h('div', { class: 'card' },
    h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, '🔣 Symbols first'),
    h('div', { class: 'stack', style: { gap: '.45rem' } }, pick.slice(0, 10).map((t) => h('div', null,
      h('b', null, rich(t.term)), t.definition ? h('div', { class: 'small muted' }, rich(t.definition)) : null))));
}
