// Flashcards: flip, then be honest. Missed cards come back once at the end.
import { icon } from '../core/icons.js';
import { recordAnswer, keyFor } from '../core/memory.js';
import { roundHead, fitMath, guard, langFor, focusOn } from './frame.js';

export default {
  id: 'flashcards',
  name: 'Flashcards',
  icon: 'cards',
  blurb: 'Flip, recall, repeat',
  minutes: 2,
  available: (lb) => lb.terms.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, rich, vibrate } = ui;
    const first = sample(lb.terms, 10).map((t) => ({ ...t, reverse: Math.random() < 0.3 }));
    const queue = [...first], missed = new Set(), lang = langFor(lb.id), head = roundHead(first.length);
    const stage = h('div'), btns = h('div', { class: 'btn-row' });
    const hint = h('div', { class: 'small muted center key-hint' }, h('kbd', null, 'space'), ' flip · ', h('kbd', null, '←'), ' missed · ', h('kbd', null, '→'), ' knew it');
    let known = 0, seen = 0, current, card, front, back, flipped = false;
    root.append(head.el, h('div', { class: 'stack' }, stage, btns, hint));

    function next() {
      current = queue.shift();
      if (!current) return finish({ score: known, max: first.length, note: missed.size ? `${missed.size} ${missed.size > 1 ? 'cards come' : 'card comes'} back another day` : 'You knew every card' });
      flipped = false;
      const again = seen++ >= first.length;
      head.set(again ? first.length : seen - 1, again ? `Once more: ${queue.length + 1} left` : '');
      const face = (text, big) => h('div', { class: `flash-text ${big ? 'big' : ''}`, lang }, rich(text));
      const { term, definition, reverse } = current;
      front = h('button', { class: 'flash-face', onclick: flip }, face(reverse ? definition : term, !reverse),
        h('div', { class: 'small muted' }, reverse ? 'Which term is it? Tap to flip' : 'What does it mean? Tap to flip'));
      // The answer must not be there for a screen reader (or Tab) before the card is turned.
      back = h('div', { class: 'flash-face back', 'aria-hidden': 'true', inert: true }, face(reverse ? term : definition, reverse));
      card = h('div', { class: 'flash fit fade-in' }, h('div', { class: 'flash-inner' }, front, back));
      stage.replaceChildren(card);
      fitMath(card);
      btns.replaceChildren(h('button', { class: 'btn primary block', onclick: guard()(flip) }, 'Flip'));
      if (seen > 1) focusOn(front);
    }
    function flip() {
      if (flipped) return;
      flipped = true;
      card.classList.add('flipped');
      front.disabled = true; front.setAttribute('aria-hidden', 'true');
      back.removeAttribute('aria-hidden'); back.inert = false;
      const tap = guard();
      btns.replaceChildren(
        h('button', { class: 'btn', onclick: tap(() => answer(false)) }, icon('close', 18), 'Missed it'),
        h('button', { class: 'btn primary', onclick: tap(() => answer(true)) }, icon('check', 18), 'Knew it'));
      focusOn(back);
    }
    function answer(ok) {
      if (!flipped) return;
      vibrate(ok ? 10 : [20, 30, 20]);
      if (seen <= first.length) { // the second look on the same day says little, so only the first one counts
        recordAnswer({ blockId: lb.id, key: keyFor('t', current.term), ok, sure: null });
        if (ok) known++; else { missed.add(current); queue.push(current); }
      }
      next();
    }
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.body.classList.contains('calc-open')) return;
      const onControl = e.target.closest?.('button, a, input, textarea, select, summary'); // Space and Enter belong to it
      if (e.key === ' ' && !onControl) { e.preventDefault(); flip(); } else if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false);
    };
    document.addEventListener('keydown', onKey);
    next();
    return () => document.removeEventListener('keydown', onKey);
  },
};
