// One practice task, picked or typed. Scenes have two of them ({ type: 'choice' | 'gap' | 'number' }); they come
// back in later scenes, in the recall round at the end of a story and as echoes.
//   choice  { prompt, options, answer, explain }
//   gap     { prompt with one ___, answers: [right, other accepted forms], hint, explain }   the word is typed
//   number  { prompt, kind: number | set | expression, exprs, vars, explain }               the result is typed
// The task disappears from view only after an answer: right, wrong, or "I don't know" — each shows the explanation.
import { h, rich, feedback, shuffleOptions, vibrate } from './ui.js';
import { mathInput } from '../math/input.js';
import { checkAnswer, calc, parse, toTex, evaluate, splitAnswer } from '../math/expr.js';
import { localDecimals, isGerman } from '../math/decimals.js';

/* ---------------- typed words ---------------- */
const ARTICLES = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|the|an?|le|la|les|une?|l)\s+(?=\S)/;
/** Capitals, accents, umlaut spellings, hyphens and a leading article don't matter. */
export const foldWord = (s) => String(s || '').toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
  .replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/\p{M}/gu, '').replace(/(?<=\d),(?=\d)/g, '.')
  .replace(/[^\p{L}\p{N}.%+]+/gu, ' ').replace(/\.(?!\d)/g, '').trim().replace(ARTICLES, '').replace(/ /g, '');

function editDistance(a, b) { // swapped neighbours count as one mistake
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

/** 'right', 'close' (a typing mistake away) or 'wrong'. */
export function checkWord(typed, answers) {
  const t = foldWord(typed), want = answers.map(foldWord);
  if (!t) return 'empty';
  if (want.includes(t)) return 'right';
  return want.some((w) => w.length >= 5 && !/\d/.test(w) && editDistance(t, w) <= (w.length >= 9 ? 2 : 1)) ? 'close' : 'wrong';
}

/* ---------------- typed results ---------------- */
const specOf = (t) => (t.kind === 'expression' ? { kind: 'expression', vars: t.vars, fn: (pt) => calc(t.exprs[0], pt) }
  : t.kind === 'set' ? { kind: 'set', values: t.exprs.map((e) => calc(e)) } : { kind: 'number', value: calc(t.exprs[0]) });

/** How many decimals the task asks for ("auf zwei Dezimalen"); Infinity when it says nothing. */
const placesAsked = (p) => /(ganze|entier|whole)/i.test(p) ? 0 : /(eine|une|one) (Dezimal|Nachkomma|décimal|decimal)/i.test(p) ? 1
  : /(zwei|deux|two) (Dezimal|Nachkomma|décimal|decimal)/i.test(p) ? 2 : Infinity;
/** Like the exercises, but a rounded result within 1 % counts too (constants and in-between rounding differ). */
export function checkResult(src, t) {
  const spec = specOf(t), r = checkAnswer(src, spec);
  if (r.ok || spec.kind !== 'number' || Number.isInteger(spec.value)) return r;
  try {
    const p = splitAnswer(src);
    const v = p.length === 1 ? evaluate(parse(p[0])) : NaN;
    const off = Math.abs(v - spec.value), size = Math.abs(spec.value);
    if (off <= 0.01 * size) return { ok: true };
    // Correctly rounded, as the task asks ("auf ganze Prozent"): 29 for 29.3. Not 0.3 for 1/3.
    const typed = /^\s*[-−]?\d+(?:[.,](\d+))?\s*$/.exec(src);
    const places = typed?.[1]?.length || 0;
    if (typed && v !== 0 && off <= 0.5001 * 10 ** -places && (off <= 0.02 * size || places >= placesAsked(t.prompt))) return { ok: true };
  } catch { /* not a number */ }
  return r;
}

function resultTex(t) {
  const one = (e) => {
    if (t.kind === 'expression') return toTex(parse(e, { decimalComma: false }));
    const v = calc(e);
    const s = Number.isInteger(v) ? String(v) : String(+v.toPrecision(4));
    return /e/.test(s) ? s.replace(/e\+?(-?\d+)/, ' \\cdot 10^{$1}') : s;
  };
  const out = t.exprs.map((e) => { try { return one(e); } catch { return e; } }).join(';\\ ');
  return `$${isGerman(t.prompt + t.explain) ? localDecimals(out, true) : out}$`;
}

/* ---------------- the card ---------------- */
/**
 * @param t    the task
 * @param opts { kicker, nextLabel, onNext, onAnswer({ ok, sure }) } — sure is false after the hint or a second try,
 *             so the question comes back sooner. onAnswer runs again if you count your own wording as right.
 */
export function taskCard(t, { kicker, nextLabel = 'Next', onNext, onAnswer } = {}) {
  let done = false, sure = null;
  const fb = h('div', { 'aria-live': 'polite' });
  const area = h('div', { class: 'stack' });
  const dontKnow = h('button', { class: 'btn ghost', onclick: () => reveal(false, 'That’s fine. This is the answer:') }, 'I don’t know');
  let showAnswer = () => {};
  let fillIn = () => {};

  function reveal(ok, title, own = false) {
    if (done) return;
    done = true;
    vibrate(ok ? 12 : [25, 30, 25]);
    showAnswer(ok);
    const next = onNext ? h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: onNext }, nextLabel) : null;
    const say = (good, head) => feedback(good, head, [good && !own ? '' : answerText(), t.explain].filter(Boolean).join(' '));
    // Your own wording may be right too: nobody can list every synonym.
    const mine = own ? h('button', { class: 'btn ghost block small', style: { marginTop: '.5rem' }, onclick: () => {
      mine.remove(); fb.firstChild.replaceWith(say(true, 'Counted as right')); onAnswer?.({ ok: true, sure: false });
    } }, 'My answer means the same') : null;
    fb.replaceChildren(...[say(ok, title), next, mine].filter(Boolean));
    next?.focus({ preventScroll: true });
    fb.scrollIntoView?.({ block: 'nearest' });
    onAnswer?.({ ok, sure });
  }
  const answerText = () => (t.type === 'gap' ? `**${t.answers[0]}**.` : t.type === 'number' ? `${resultTex(t)}.` : '');

  if (t.type === 'choice') {
    const { options, answer } = shuffleOptions(t.options, t.answer);
    const btns = options.map((text, k) => h('button', { class: 'option', onclick: (e) => {
      if (done) return;
      if (k !== answer) e.currentTarget.classList.add('wrong', 'shake');
      reveal(k === answer, k === answer ? 'Right!' : 'Not quite');
    } }, rich(text)));
    showAnswer = () => { btns.forEach((b, k) => { b.disabled = true; if (k === answer) b.classList.add('right'); }); dontKnow.remove(); };
    area.append(h('div', { class: 'options' }, btns), dontKnow);
  } else if (t.type === 'gap') {
    const input = h('input', { class: 'input', 'aria-label': 'The missing word', placeholder: 'Type the missing word', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: false, enterkeyhint: 'done',
      onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } } });
    const note = h('div', { class: 'small', style: { color: 'var(--warn)' } });
    const hint = t.hint ? h('button', { class: 'btn ghost', onclick: () => { sure = false; hint.replaceWith(h('div', { class: 'small muted' }, rich(t.hint))); } }, 'Hint') : null;
    const btn = h('button', { class: 'btn primary block', onclick: () => check() }, 'Check');
    const row = h('div', { class: 'row spread' }, dontKnow, hint);
    let warned = false;
    function check() {
      if (done) return;
      const r = checkWord(input.value, t.answers);
      if (r === 'empty') { note.textContent = 'Type a word first.'; return input.focus(); }
      if (r === 'close' && !warned) { warned = true; note.textContent = 'Very close. Look at your word again.'; return input.focus(); }
      reveal(r === 'right', r === 'right' ? 'Right!' : 'Not quite. The answer is', r !== 'right');
    }
    showAnswer = (ok) => { input.disabled = true; input.classList.add(ok ? 'ok' : 'bad'); btn.remove(); row.remove(); note.remove(); if (!ok && !input.value) input.hidden = true; fillIn(); };
    area.append(input, note, btn, row);
  } else {
    const inp = mathInput({ kind: t.kind, vars: t.vars, onSubmit: () => check() });
    const note = h('div', { class: 'small', style: { color: 'var(--warn)' } });
    const btn = h('button', { class: 'btn primary block', onclick: () => check() }, 'Check');
    let tries = 0;
    function check() {
      if (done) return;
      if (!inp.value().trim()) { note.textContent = 'Type your result first.'; return; }
      const r = checkResult(inp.value(), t);
      if (!r.ok && r.message) { note.textContent = r.message; return; }
      tries++;
      inp.mark(r.ok);
      if (!r.ok && tries < 2) { sure = false; note.textContent = 'Not right yet. Check your calculation, you have one more try.'; return; }
      reveal(r.ok, r.ok ? 'Right!' : 'Not quite. The answer is');
    }
    showAnswer = () => { inp.disable(); btn.remove(); dontKnow.remove(); note.remove(); };
    area.append(inp.el, note, btn, dontKnow);
  }

  let question = rich(t.prompt);
  if (t.type === 'gap') {
    const [before, after = ''] = t.prompt.split('___');
    const blank = h('span', { class: 'blank' }, '?');
    question = [rich(before), blank, rich(after)];
    fillIn = () => { blank.textContent = t.answers[0]; blank.style.color = 'var(--good)'; };
  }
  return h('div', { class: 'stack fade-in' },
    kicker ? h('div', { class: 'section-title', style: { margin: 0 } }, kicker) : null,
    h('div', { class: 'card', style: { fontWeight: 600, lineHeight: 1.6 } }, question),
    area, fb);
}
