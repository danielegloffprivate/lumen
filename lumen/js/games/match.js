// Pair up: tap a term, then its definition. Pairs vanish when matched; a wrong pair says what the meaning belongs to.
import { recordAnswers, keyFor } from '../core/memory.js';
import { roundHead, feedbackBox, bring, fitMath, langFor, nameOf, recap } from './frame.js';

export default {
  id: 'match',
  name: 'Pair up',
  icon: 'link',
  blurb: 'Match terms to meanings',
  minutes: 1,
  available: (lb) => lb.terms.length >= 4,

  mount(root, { lb, finish, ui }) {
    const { h, sample, shuffle, vibrate } = ui;
    const pairs = sample(lb.terms, 5), lang = langFor(lb.id), missed = new Set(), head = roundHead(pairs.length), stage = h('div');
    let matched = 0, picked = null;

    const mk = (text, idx, side) => h('button', { class: 'option', 'data-idx': idx, 'data-side': side, 'aria-pressed': 'false', 'aria-label': nameOf(text), onclick: (e) => pick(e.currentTarget) }, ui.rich(text));
    const left = shuffle(pairs.map((p, i) => mk(p.term, i, 'L'))), right = shuffle(pairs.map((p, i) => mk(p.definition, i, 'R')));
    const grid = h('div', { class: 'match pairs', lang }, pairs.map((_, i) => [left[i], right[i]]));
    const fb = h('div', { class: 'ex-fb', 'aria-live': 'polite' });
    stage.append(h('div', { class: 'stack' }, h('p', { class: 'ex-goal' }, 'Tap a term, then what it means.'), grid, fb));
    root.append(head.el, stage);
    head.set(0);
    fitMath(grid);

    const mark = (btn, on) => { btn.classList.toggle('picked', on); btn.setAttribute('aria-pressed', String(on)); };
    function pick(btn) {
      if (btn.classList.contains('right')) return;
      if (!picked) { picked = btn; return mark(btn, true); }
      if (picked === btn) { picked = null; return mark(btn, false); }
      if (picked.dataset.side === btn.dataset.side) { mark(picked, false); picked = btn; return mark(btn, true); }
      const two = [picked, btn];
      picked = null;
      two.forEach((x) => mark(x, false));
      if (two[0].dataset.idx === two[1].dataset.idx) return good(two);
      wrong(two);
    }

    function good(two) {
      matched++; vibrate(10); fb.replaceChildren();
      two.forEach((x) => { x.classList.add('right'); setTimeout(() => { x.classList.add('gone'); x.disabled = true; }, 250); });
      if (matched < pairs.length) {
        head.set(matched);
        if (two.includes(document.activeElement)) left.find((x) => !x.classList.contains('right')).focus({ preventScroll: true });
        return;
      }
      recordAnswers(pairs.map((p, i) => ({ blockId: lb.id, key: keyFor('t', p.term), ok: !missed.has(i), sure: null })));
      const end = () => finish({ score: pairs.length - missed.size, max: pairs.length, note: missed.size ? '' : 'Every pair at the first try' });
      const list = pairs.filter((_, i) => missed.has(i)).map((p) => ({ head: p.term, text: p.definition }));
      setTimeout(() => { if (stage.isConnected) { if (list.length) recap(stage, list, lang, end); else end(); } }, 500);
    }

    function wrong(two) {
      const term = two.find((x) => x.dataset.side === 'L'), meaning = two.find((x) => x.dataset.side === 'R');
      const a = pairs[term.dataset.idx], b = pairs[meaning.dataset.idx];
      missed.add(+term.dataset.idx); vibrate([25, 30, 25]);
      two.forEach((x) => { x.classList.add('wrong', 'shake'); setTimeout(() => x.classList.remove('wrong', 'shake'), 700); });
      fb.replaceChildren(feedbackBox(false, 'Not a pair', `That meaning belongs to **${b.term}**, not to **${a.term}**.`));
      bring(fb);
    }
  },
};
