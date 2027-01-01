// One practice task, picked or typed. Scenes have two of them ({ type: 'choice' | 'gap' | 'number' }); they come
// back in later scenes, in the recall round at the end of a story and as echoes.
//   choice  { prompt, options, answer, explain }
//   gap     { prompt with one ___, answers: [right, other accepted forms], hint, explain }   the word is typed
//           exact: true in language lessons: accents, endings and articles count
//   number  { prompt, kind: number | set | expression, exprs, vars, explain }               the result is typed
// The task disappears from view only after an answer: right, wrong, or "I don't know" — each shows the explanation.
import { h, rich, feedback, shuffleOptions, vibrate } from './ui.js';
import { mathInput } from '../math/input.js';
import { checkAnswer, calc, parse, toTex, numTex } from '../math/expr.js';
import { specFrom } from '../math/ask.js';
import { slipOf } from '../math/slips.js';
import { localDecimals, isGerman, langOf } from '../math/decimals.js';

/* ---------------- typed words ---------------- */
const ARTICLES = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|the|an?|le|la|les|une?|l)\s+(?=\S)/;
const SMALL = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁺': '+', '⁻': '-', '₊': '+', '₋': '-' };
/** Capitals, accents, umlaut spellings, hyphens and a leading article don't matter. CO₂ is CO2; -5 is not 5. */
export const foldWord = (s) => String(s || '').replace(/[⁰¹²³⁴-⁹⁺⁻₊₋]/g, (c) => SMALL[c]).replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))
  .replace(/(^|[\s(])[-−–](?=\d)/g, '$1minus').toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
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

// Language lessons: short and long forms are the same (doesn't = does not), and so are the French spellings since 1990
// (connaît = connait). Where the circumflex on u tells two words apart (dû, sûr, mûr), it stays.
const exactWord = (s) => String(s || '').toLowerCase().normalize('NFC').replace(/[’‘`´]/g, "'").replace(/œ/g, 'oe').replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '').trim()
  .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not').replace(/n't\b/g, ' not')
  .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have')
  .replace(/î/g, 'i').replace(/û/g, (u, i, all) => (/(^|[^\p{L}])(d|s|m)$/u.test(all.slice(0, i)) ? u : 'u'));

/** As checkWord, for language lessons: the exact form counts. 'accent': only an accent is missing or wrong. */
export function checkForm(typed, answers) {
  const t = exactWord(typed), want = answers.map(exactWord), bare = (s) => s.normalize('NFD').replace(/\p{M}/gu, '');
  if (!String(typed || '').trim()) return 'empty';
  if (want.includes(t)) return 'right';
  if (want.some((w) => bare(w) === bare(t))) return 'accent';
  return checkWord(typed, answers) === 'wrong' ? 'wrong' : 'close';
}

/** 'right', 'close' (a typing mistake away) or 'wrong'. */
export function checkWord(typed, answers) {
  const raw = String(typed || '').trim().toLowerCase();
  if (raw && answers.some((a) => a.trim().toLowerCase() === raw)) return 'right'; // also answers that are only a sign, such as "?"
  const t = foldWord(typed), want = answers.map(foldWord);
  if (!t) return raw ? 'wrong' : 'empty';
  if (want.includes(t)) return 'right';
  return want.some((w) => w.length >= 5 && !/\d/.test(w) && editDistance(t, w) <= (w.length >= 9 ? 2 : 1)) ? 'close' : 'wrong';
}

/* ---------------- typed results ---------------- */
function resultTex(t) {
  const one = (e) => {
    if (t.kind === 'expression') return toTex(parse(e, { decimalComma: false }));
    const v = calc(e);
    const s = numTex(Number.isInteger(v) ? String(v) : String(+v.toPrecision(4)));
    return /^-?\d{5,}$/.test(s) ? s.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') : s;
  };
  const out = t.exprs.map((e) => { try { return one(e); } catch { return e; } }).join(';\\ ');
  return `$${isGerman(t.prompt + t.explain) ? localDecimals(out, true) : out}$`;
}

/** The right answer of a typed task, as text. */
export const answerOf = (t) => (t.type === 'gap' ? t.answers[0] : resultTex(t));

/** Marks an option after the answer; the hidden words say the same as the tick and the cross. */
export function markOption(btn, state) { // 'right' | 'wrong'
  btn.classList.add(...(state === 'wrong' ? ['wrong', 'shake'] : [state]));
  btn.append(h('span', { class: 'sr-only', lang: 'en' }, state === 'right' ? ' (right answer)' : ' (your answer, wrong)'));
}

/* ---------------- the card ---------------- */
/**
 * @param t    the task
 * @param opts { kicker, nextLabel, lang, onNext, onAnswer({ ok, sure, change }) } — lang: language of the lesson; sure is false after the hint or a second try,
 *             so the question comes back sooner. onAnswer runs again, with change: true, if you count your own wording as right.
 */
export function taskCard(t, { kicker, nextLabel = 'Next', lang, onNext, onAnswer } = {}) {
  const tongue = (text) => lang || langOf(text);
  let done = false, sure = null;
  const fb = h('div', { class: 'stack', 'aria-live': 'polite', hidden: true });
  const area = h('div', { class: 'stack' });
  const dontKnow = h('button', { class: 'btn ghost', onclick: () => reveal(false, 'That’s fine. This is the answer:') }, 'I don’t know');
  let showAnswer = () => {};
  let fillIn = () => {};

  function reveal(ok, title, own = false) {
    if (done) return;
    done = true;
    vibrate(ok ? 12 : [25, 30, 25]);
    showAnswer(ok);
    const next = onNext ? h('button', { class: 'btn primary block', onclick: onNext }, nextLabel) : null;
    const say = (good, head) => {
      const text = [good && !own ? '' : answerText(), t.explain].filter(Boolean).join(' ');
      return feedback(good, head, text ? h('div', { lang: tongue(t.explain || t.prompt) }, rich(text)) : null);
    };
    // Your own wording may be right too: nobody can list every synonym.
    const mine = own ? h('button', { class: 'btn ghost block small', onclick: () => {
      mine.remove(); fb.firstChild.replaceWith(say(true, 'Counted as right')); onAnswer?.({ ok: true, sure: false, change: true });
    } }, 'My answer means the same') : null;
    fb.hidden = false;
    fb.replaceChildren(...[say(ok, title), next, mine].filter(Boolean));
    next?.focus({ preventScroll: true });
    fb.scrollIntoView?.({ block: 'nearest' });
    onAnswer?.({ ok, sure });
  }
  const answerText = () => (t.type === 'gap' ? `**${t.answers[0]}**.` : t.type === 'number' ? `${resultTex(t)}.` : '');

  if (t.type === 'choice') {
    const { options, answer } = shuffleOptions(t.options, t.answer);
    let picked = -1;
    // Pick, change your mind, then check: a slip of the thumb is not an answer.
    const btns = options.map((text, k) => h('button', { class: 'option', lang: tongue(text), 'aria-pressed': 'false', onclick: () => {
      if (done) return;
      picked = k;
      btns.forEach((b, j) => { b.classList.toggle('picked', j === k); b.setAttribute('aria-pressed', String(j === k)); });
      check.disabled = false;
    } }, rich(text)));
    const check = h('button', { class: 'btn primary block', disabled: true, onclick: () => reveal(picked === answer, picked === answer ? 'Right!' : 'Not quite') }, 'Check');
    showAnswer = () => {
      btns.forEach((b, k) => {
        b.disabled = true;
        b.classList.remove('picked');
        if (k === answer) markOption(b, 'right'); else if (k === picked) markOption(b, 'wrong');
      });
      dontKnow.remove(); check.remove();
    };
    area.append(h('div', { class: 'options' }, btns), check, dontKnow);
  } else if (t.type === 'gap') {
    const input = h('input', { class: 'input', lang: tongue(t.prompt), 'aria-label': 'The missing word', placeholder: 'Type the missing word', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: false, enterkeyhint: 'done',
      onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } } });
    const note = h('div', { class: 'field-note', role: 'status' });
    const hint = t.hint ? h('button', { class: 'btn ghost', onclick: () => { sure = false; hint.replaceWith(h('div', { class: 'small muted', lang: tongue(t.hint) }, rich(t.hint))); } }, 'Hint') : null;
    const btn = h('button', { class: 'btn primary block', onclick: () => check() }, 'Check');
    const row = h('div', { class: 'row spread' }, dontKnow, hint);
    let warned = false;
    function check() {
      if (done) return;
      const r = (t.exact ? checkForm : checkWord)(input.value, t.answers);
      if (r === 'empty') { note.textContent = 'Type a word first.'; return input.focus(); }
      if (r !== 'right' && r !== 'wrong' && !warned) {
        warned = true;
        if (t.exact) sure = false; // in a language the small mistake is what you practise
        note.textContent = r === 'accent' ? 'Almost. Check the accents.' : t.exact ? 'Very close. Check the ending and the spelling.' : 'Very close. Look at your word again.';
        return input.focus();
      }
      reveal(r === 'right', r === 'right' ? 'Right!' : 'Not quite. The answer is', r !== 'right');
    }
    showAnswer = (ok) => { input.disabled = true; input.classList.add(ok ? 'ok' : 'bad'); btn.remove(); row.remove(); note.remove(); if (!ok && !input.value) input.hidden = true; fillIn(); };
    area.append(input, note, btn, row);
  } else {
    const spec = specFrom(t);
    const inp = mathInput({ kind: t.kind, vars: t.vars, answer: spec, onSubmit: () => check() });
    const btn = h('button', { class: 'btn primary block', onclick: () => check() }, 'Check');
    let tries = 0;
    function check() {
      if (done) return;
      if (!inp.value().trim()) return inp.say('Type your result first.');
      const r = checkAnswer(inp.value(), spec);
      if (!r.ok && r.message) return inp.say(r.message);
      tries++;
      inp.mark(r.ok);
      if (!r.ok && tries < 2) { sure = false; return inp.say(`${slipOf(r, spec) || 'Not right yet. Check your calculation.'} You have one more try.`); }
      reveal(r.ok, r.ok ? 'Right!' : 'Not quite. The answer is');
    }
    showAnswer = () => { inp.disable(); btn.remove(); dontKnow.remove(); };
    area.append(inp.el, btn, dontKnow);
  }

  let question = rich(t.prompt);
  if (t.type === 'gap') {
    const [before, after = ''] = t.prompt.split('___');
    const blank = h('span', { class: 'blank' }, '?');
    const stop = after.match(/^[.,;:!?)»]*/)[0]; // the full stop never stands alone on the next line
    question = [rich(before), h('span', { class: 'nowrap' }, blank, stop), rich(after.slice(stop.length))];
    fillIn = () => { blank.textContent = t.answers[0]; blank.style.color = 'var(--good)'; };
  }
  return h('div', { class: 'stack fade-in' },
    kicker ? h('div', { class: 'section-title flush' }, kicker) : null,
    h('div', { class: 'card task-text', lang: tongue(t.prompt) }, question),
    area, fb);
}
