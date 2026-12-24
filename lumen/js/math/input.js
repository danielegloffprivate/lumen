// Answer field for math: typing helpers (x, ^, √, π, …) and a live preview of what was understood.
import { h } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { parse, readExpr, toTex, splitAnswer, cutTail } from './expr.js';
import { readUnit } from './units.js';
import { tex } from './render.js';
import { speakTex } from './speak.js';
import { askText } from './ask.js';

// "a) x_1 =": the part in front stays text, the rest is a formula; labels with words stay as they are.
function partLabel(label) {
  const [, part, name] = /^([a-z]\)\s*)?(.*)$/s.exec(label);
  return [part || null, /\\/.test(name) || !/[a-zäöü]{3,}/i.test(name) ? tex(name.replace('∈', '\\in')) : name];
}

/** "b) Zeit in s" → spoken name of the field */
const spoken = (label) => (/[\\^_{}]/.test(label) ? speakTex(label) : label);
/** The unit is only shown behind the field when the label doesn't name it already. */
const unitBehind = (label, unit) => (unit && !label.replace(/\s/g, '').includes(unit.text.replace(/\s/g, '')) && !/\bin |\(in|\[/.test(label) ? unit.text : '');
let ids = 0;

/**
 * answer: what the field is checked against (from templates.js or specFrom); gives kind, letters, unit and rounding rule.
 * rule: also say how to round when the question says nothing.
 */
export function mathInput({
  answer = null, kind = answer?.kind || 'number', vars = answer?.vars || ['x'], names = null, pi = true, many = false,
  label = '', placeholder, rule = false, onSubmit,
} = {}) {
  const numeric = kind === 'number' || kind === 'set';
  const id = `math-${++ids}`;
  const input = h('input', {
    class: 'input math-field', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: false,
    enterkeyhint: 'done', inputmode: numeric ? 'decimal' : 'text', // digits first; "abc" brings the letters
    'aria-label': spoken(label).replace(/\s*[=∈]\s*$/, '') || 'Your answer', 'aria-describedby': id,
    placeholder: placeholder || (kind === 'set' ? 'e.g. -2; 3' : kind === 'expression' ? `e.g. 3${vars[0]}^2 - 2` : 'e.g. 2.5 or 3/4'),
  });
  const preview = h('div', { class: 'math-preview', 'aria-live': 'polite' });
  const unit = unitBehind(label, answer?.unit);
  const hint = answer && kind !== 'expression' && (rule || answer.ask?.places != null || answer.ask?.sig) ? askText(answer.ask) : '';
  const note = h('div', { class: 'field-note', id, role: 'status' });
  const quiet = () => { note.className = 'field-note quiet'; note.textContent = hint; input.removeAttribute('aria-invalid'); };
  quiet();
  const keys = [
    ...(kind === 'expression' || kind === 'equation' ? vars : []),
    ...(kind === 'equation' ? ['+', '−', '='] : ['−']), ...(kind === 'set' || many ? [';'] : []), '/', '(', ')', '^', '√', ...(pi ? ['π'] : []),
    ...(numeric ? ['×10ˣ'] : []), ...(numeric && matchMedia('(pointer: coarse)').matches ? ['abc'] : []),
  ];
  const NAMES = {
    '^': 'to the power', '√': 'square root', 'π': 'pi', '/': 'divided by', '(': 'open bracket', ')': 'close bracket',
    '−': 'minus', '+': 'plus', '=': 'equals', ';': 'semicolon, separates two values', '×10ˣ': 'times ten to the power', abc: 'keyboard with letters',
  };
  const insert = (k) => {
    if (k === 'abc') return letters();
    const map = { '√': 'sqrt(', '−': '-', 'π': 'pi', '×10ˣ': '*10^' };
    const t = map[k] || k;
    const { selectionStart: a = input.value.length, selectionEnd: b = input.value.length } = input;
    input.value = input.value.slice(0, a) + t + input.value.slice(b);
    const pos = a + t.length;
    input.setSelectionRange(pos, pos);
    update();
  };
  // The phone's number pad has no letters; this swaps it for the full keyboard and back.
  function letters() {
    input.inputMode = input.inputMode === 'text' ? 'decimal' : 'text';
    pad.querySelector('[data-key=abc]').textContent = input.inputMode === 'text' ? '123' : 'abc';
    input.blur(); // iOS changes the keyboard only for a newly focused field
  }
  const pad = h('div', { class: 'math-keys' }, keys.map((k) => h('button', {
    type: 'button', class: 'math-key', 'data-key': k, 'aria-label': NAMES[k] || null,
    onpointerdown: (e) => e.preventDefault(), // keep the keyboard open
    onclick: () => { insert(k); input.focus(); },
  }, k)), numeric ? calcKey() : null);

  /** One typed value as a formula; a unit behind it stays upright text ("15 m/s" is not 15·m/s). */
  function valueTex(p) {
    const { num, tail } = numeric ? cutTail(p) : { num: p, tail: '' }, u = tail && readUnit(tail);
    return u ? `${toTex(parse(num))}\\,\\text{${u.text.replace(/[%$]/g, '\\$&')}}` : toTex(parse(p));
  }

  function update() {
    const v = input.value.trim();
    wrap.classList.remove('ok', 'bad');
    if (note.textContent !== hint) quiet();
    if (!v || /^-?\d+(\.\d+)?$/.test(v)) { preview.replaceChildren(); return; } // a plain number needs no preview
    try {
      if (kind === 'equation') {
        preview.replaceChildren(tex(v.split(';').filter((l) => l.trim()).map((l) => l.split('=').map((p) => (p.trim() ? toTex(readExpr(p, names)) : '')).join(' = ')).join(';\\quad ')));
        return;
      }
      const parts = kind === 'expression' ? [v.replace(/^\s*[a-zA-Z]('?)\s*(\([a-z]\))?\s*=\s*/, '')] : splitAnswer(v);
      preview.replaceChildren(tex(parts.map(valueTex).join(';\\quad ')));
    } catch {
      preview.replaceChildren(h('span', { class: 'faint small' }, '…'));
    }
  }
  input.addEventListener('input', update);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); onSubmit?.(input.value); } });

  const longLabel = label.length > 14 && !/\\/.test(label);
  const wrap = h('div', { class: 'math-input' },
    h('div', { class: `row math-row ${longLabel ? 'label-above' : ''}` },
      label ? h('span', { class: 'math-label' }, /[\\^_{}]/.test(label) ? partLabel(label) : label) : null, // may be LaTeX (\varphi_{n})
      input, unit ? h('span', { class: 'math-label' }, unit) : null),
    note, pad, preview); // the preview last: the keys stay under the finger when it appears
  return {
    el: wrap,
    input,
    value: () => input.value,
    set: (v) => { input.value = v; update(); },
    insert: (text) => { insert(text); input.focus({ preventScroll: true }); },
    focus: () => setTimeout(() => input.focus({ preventScroll: true }), 50),
    /** A message right at this field ("Give the result in km/h."). It stays until something else is typed. */
    say(message, { focus = true } = {}) {
      note.className = 'field-note';
      note.textContent = message;
      input.setAttribute('aria-invalid', 'true');
      if (focus) input.focus({ preventScroll: true });
      wrap.scrollIntoView({ block: 'nearest' });
    },
    mark: (ok) => {
      wrap.classList.toggle('ok', ok === true); wrap.classList.toggle('bad', ok === false);
      if (ok === false) { wrap.classList.add('shake'); setTimeout(() => wrap.classList.remove('shake'), 400); }
    },
    disable: () => { input.disabled = true; pad.remove(); quiet(); },
    clear: () => { input.value = ''; update(); },
  };
}

/** Opens the calculator for this field (core/calculator.js listens for it). */
export const calcKey = () => h('button', {
  type: 'button', class: 'math-key calc-open-key', 'data-calc': '', onpointerdown: (e) => e.preventDefault(),
  'aria-label': 'Calculator', 'aria-controls': 'calculator', 'aria-expanded': 'false',
}, icon('calculator', 20));
