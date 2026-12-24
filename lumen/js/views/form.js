// Small helpers for buttons and choices in Settings and its sheets.
import { h, toast } from '../core/ui.js';

/** An onclick that runs once at a time. An error is shown at `say` (stays there) or as a message, and the button works again. */
export const act = (fn, say = null) => async (e) => {
  const btn = e.currentTarget; // gone after the first await
  if (btn.disabled) return;
  btn.disabled = true;
  btn.setAttribute('aria-busy', 'true');
  say?.('');
  try { await fn(btn); } catch (err) { console.warn(err); (say || ((t) => toast(t, 'bad')))(err.message); } finally {
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
  }
};

/** A place for a message that stays: const m = messageLine(); m.say('text', 'bad' | 'good') */
export function messageLine() {
  const el = h('div', { role: 'status', class: 'say' });
  el.say = (text, kind = 'bad') => el.replaceChildren(...(text ? [h('div', { class: `feedback ${kind}` }, text)] : []));
  return el;
}

/** A few choices side by side, one of them on: choices('Text size', [[value, label], …], value, onpick) */
export function choices(label, list, value, onpick) {
  const buttons = list.map(([v, text]) => h('button', { type: 'button', class: v === value ? 'on' : '', 'aria-pressed': String(v === value), onclick: () => {
    buttons.forEach((b, i) => { const on = list[i][0] === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    onpick(v);
  } }, text));
  return h('div', { class: 'field', role: 'group', 'aria-label': label }, h('div', { class: 'choice-label', 'aria-hidden': 'true' }, label), h('div', { class: 'seg' }, buttons));
}
