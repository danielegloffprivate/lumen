// What the block exam and the trial exam share: the head, the progress line, the overview before handing in, the way back in.
import { icon } from '../core/icons.js';
import { h, rich, confirmDialog, keepParts } from '../core/ui.js';
import { slot } from '../core/look.js';
import { goBack } from '../core/router.js';

/**
 * X, title, one place on the right (overview button, clock), and below it the questions as a line.
 * examHead({ kind: 'block' | 'topic' | 'trial' | 'oral', title, sub, back, right, subject: { id, name } }) → { el, line(states, at) }
 * line: states ['ok' | 'open' | 'bad'], at = the question in view, -1 = the overview; without states the line goes away.
 */
export function examHead({ kind, title, sub, back, right = null, subject = null }) {
  const data = {
    kind, title, subject, states: [], at: -1,
    parts: {
      close: h('button', { class: 'iconbtn', 'aria-label': 'Close', onclick: () => goBack(back) }, icon('close', 20)),
      title: h('b', null, title), sub: h('div', { class: 'small muted' }, sub), right,
    },
  };
  const head = keepParts(slot('examHead', data, nightHead), data.parts);
  return { el: head.el, line(states = [], at = -1) { Object.assign(data, { states, at }); head.update(data); } };
}
function nightHead(data) {
  const el = document.createDocumentFragment(), line = h('div', { class: 'exam-line' });
  el.append(h('div', { class: 'topbar' }, data.parts.close, h('div', { class: 'grow exam-title' }, data.parts.title, data.parts.sub), data.parts.right), line);
  const update = ({ states, at }) => line.replaceChildren(...(states.length ? [pips(states, at)] : []));
  update(data);
  return { el, update };
}

/** The questions as a line: filled = answered, hollow = still open, white = here. states: ['ok' | 'open' | 'bad'] */
export const pips = (states, at = -1) => h('div', { class: 'dots exam-pips', 'aria-hidden': 'true' },
  states.map((s, k) => h('i', { class: `${s === 'ok' ? 'on' : ''} ${k === at ? 'cur' : ''}` })));

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/**
 * All questions before handing in, the open and unreadable ones first.
 * @param list  [{ name, text, lang, state: 'ok' | 'open' | 'bad', note }]
 * @param opts  { word: 'question', openNote, onGo(k), onHandIn }
 */
export function overview(list, { word = 'question', openNote = 'An open question counts as wrong.', onGo, onHandIn }) {
  const Word = word[0].toUpperCase() + word.slice(1);
  const todo = list.map((x, k) => ({ ...x, k })).filter((x) => x.state !== 'ok');
  const open = todo.filter((x) => x.state === 'open').length, bad = todo.length - open;
  const handIn = async () => {
    const yes = !open || await confirmDialog(`Hand in with ${plural(open, `open ${word}`)}?\n\n${openNote}`, { ok: 'Hand in' });
    if (yes) onHandIn();
  };
  const said = { ok: 'answered', open: 'open', bad: 'needs a look' };
  const title = h('h1', { tabindex: '-1', class: 'exam-focus' }, 'Before you hand in');
  return h('div', { class: 'stack fade-in' },
    title,
    h('p', { class: 'muted' }, !todo.length ? `All ${list.length} ${word}s are answered.`
      : [open ? `${plural(open, word)} still open.` : '', bad ? `${plural(bad, 'answer')} to look at again.` : '', open ? openNote : ''].filter(Boolean).join(' ')),
    todo.length ? h('div', { class: 'exam-todo' }, todo.map((x) => h('button', { class: 'list-row', onclick: () => onGo(x.k) },
      h('span', { class: 'grow' },
        h('b', null, `${Word} ${x.name}`), h('span', { class: 'small muted' }, x.state === 'open' ? ' · open' : ` · ${x.note}`),
        h('span', { class: 'small muted ellipsis exam-snip', lang: x.lang }, rich(x.text))),
      icon('next', 18)))) : null,
    h('div', { class: 'btn-row' },
      h('button', { class: `btn ${todo.length ? '' : 'primary'}`, onclick: handIn }, todo.length ? 'Hand in anyway' : 'Hand in'),
      todo.length ? h('button', { class: 'btn primary', onclick: () => onGo(todo[0].k) }, `Go to ${word} ${todo[0].name}`) : null),
    h('h2', { class: 'section-title' }, `All ${word}s`),
    h('div', { class: 'exam-grid' }, list.map((x, k) => h('button', { class: `exam-cell ${x.state}`, 'aria-label': `${Word} ${x.name}, ${said[x.state]}`, onclick: () => onGo(k) }, x.name))),
    h('p', { class: 'small muted' }, 'Filled: answered. Outlined: open or worth a second look.'));
}

/** Coming back to a half-finished exam. */
export function comeBack({ title, where, note, answered, onContinue, onRestart, restart, warn }) {
  return h('div', { class: 'stack fade-in' },
    h('h1', null, title),
    h('p', { class: 'muted' }, note),
    h('button', { class: 'btn primary block', onclick: onContinue }, `Continue, ${where}`),
    h('button', { class: 'btn ghost block', onclick: async () => {
      if (!answered || await confirmDialog(`${restart}?\n\n${warn}`, { ok: 'Start over' })) onRestart();
    } }, restart));
}

/** Moves the focus to the new screen's heading, so keyboards and screen readers start at its top. */
export const toTop = (stage) => { window.scrollTo({ top: 0 }); stage.querySelector('.exam-focus')?.focus({ preventScroll: true }); };
