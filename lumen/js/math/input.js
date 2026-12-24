// Answer field for math: typing helpers (x, ^, √, π, …) and a live preview of what was understood.
import { h } from '../core/ui.js';
import { parse, readExpr, toTex, splitAnswer } from './expr.js';
import { tex } from './render.js';

// "a) x_1 =": the part in front stays text, the rest is a formula; labels with words stay as they are.
function partLabel(label) {
  const [, part, name] = /^([a-z]\)\s*)?(.*)$/s.exec(label);
  return [part || null, /\\/.test(name) || !/[a-zäöü]{3,}/i.test(name) ? tex(name.replace('∈', '\\in')) : name];
}

export function mathInput({ kind = 'number', vars = ['x'], names = null, pi = true, many = false, label = '', placeholder, onSubmit } = {}) {
  const input = h('input', {
    class: 'input math-field', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: false,
    enterkeyhint: 'done', inputmode: 'text',
    placeholder: placeholder || (kind === 'set' ? 'e.g. -2; 3' : kind === 'expression' ? `e.g. 3${vars[0]}^2 - 2` : 'e.g. 2.5 or sqrt(2)/2'),
  });
  const preview = h('div', { class: 'math-preview', 'aria-live': 'polite' });
  const keys = [
    ...(kind === 'expression' || kind === 'equation' ? vars : []), '^', '√', ...(pi ? ['π'] : []), '(', ')', '/', ...(kind === 'set' || many ? [';'] : []), ...(kind === 'equation' ? ['+', '−', '='] : ['−']),
  ];
  const insert = (k) => {
    const map = { '√': 'sqrt(', '−': '-', 'π': 'pi' };
    const t = map[k] || k;
    const { selectionStart: a = input.value.length, selectionEnd: b = input.value.length } = input;
    input.value = input.value.slice(0, a) + t + input.value.slice(b);
    const pos = a + t.length;
    input.setSelectionRange(pos, pos);
    update();
  };
  const pad = h('div', { class: 'math-keys' }, keys.map((k) => h('button', {
    type: 'button', class: 'math-key',
    onpointerdown: (e) => e.preventDefault(), // keep the keyboard open
    onclick: () => { insert(k); input.focus(); },
  }, k)));

  function update() {
    const v = input.value.trim();
    wrap.classList.remove('ok', 'bad');
    if (!v) { preview.replaceChildren(); return; }
    try {
      if (kind === 'equation') {
        preview.replaceChildren(tex(v.split(';').filter((l) => l.trim()).map((l) => l.split('=').map((p) => (p.trim() ? toTex(readExpr(p, names)) : '')).join(' = ')).join(';\\quad ')));
        return;
      }
      const parts = kind === 'expression' ? [v.replace(/^\s*[a-zA-Z]('?)\s*(\([a-z]\))?\s*=\s*/, '')] : splitAnswer(v);
      preview.replaceChildren(tex(parts.map((p) => toTex(parse(p))).join(';\\quad ')));
    } catch {
      preview.replaceChildren(h('span', { class: 'faint small' }, '…'));
    }
  }
  input.addEventListener('input', update);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); onSubmit?.(input.value); } });

  const wrap = h('div', { class: 'math-input' },
    h('div', { class: `row ${label.length > 14 && !/\\/.test(label) ? 'label-above' : ''}`, style: { gap: '.5rem' } }, label ? h('span', { class: 'math-label' }, /[\\^_{}]/.test(label) ? partLabel(label) : label) : null, input), // labels may be LaTeX (\varphi_{n})
    preview, pad);
  return {
    el: wrap,
    input,
    value: () => input.value,
    focus: () => setTimeout(() => input.focus({ preventScroll: true }), 50),
    mark: (ok) => { wrap.classList.toggle('ok', ok === true); wrap.classList.toggle('bad', ok === false); if (ok === false) { wrap.classList.add('shake'); setTimeout(() => wrap.classList.remove('shake'), 400); } },
    disable: () => { input.disabled = true; pad.remove(); },
    clear: () => { input.value = ''; update(); },
  };
}
