// Sequence: tap the items in the right order (timelines, process steps, cause → effect).
import { icon } from '../core/icons.js';
import { roundHead, feedbackBox, nextButton, bring, focusOn, langFor, spoken, fitMath } from './frame.js';

/** The longest run of items that are already in the right order among themselves: indexes into `list` (= the right places). */
export function inOrder(list) {
  const best = list.map(() => [1, -1]);
  list.forEach((v, i) => { for (let k = 0; k < i; k++) if (list[k] < v && best[k][0] + 1 > best[i][0]) best[i] = [best[k][0] + 1, k]; });
  let i = best.reduce((m, b, k) => (b[0] > best[m][0] ? k : m), 0);
  const out = new Set();
  while (i >= 0) { out.add(i); i = best[i][1]; }
  return out;
}

export default {
  id: 'order',
  name: 'Sequence',
  icon: 'order',
  blurb: 'Put things in order',
  minutes: 2,
  available: (lb) => lb.sequences.length >= 1,

  mount(root, { lb, finish, ui }) {
    const { h, shuffle, sample, rich, vibrate } = ui;
    const seqs = sample(lb.sequences, 2), lang = langFor(lb.id), head = roundHead(seqs.length), stage = h('div');
    let s = 0, score = 0, max = 0;
    root.append(head.el, stage);

    function show() {
      if (s >= seqs.length) return finish({ score, max });
      head.set(s);
      const seq = seqs[s], n = seq.items.length;
      let pool, tries = 0, over = false;
      do { pool = shuffle(seq.items.map((_, k) => k)); } while (tries++ < 10 && pool.every((x, k) => x === k));
      const placed = [], name = (k) => spoken(seq.items[k]);
      const answer = h('div', { class: 'slot-list card seq-list', role: 'group', 'aria-label': 'Your order' });
      const pills = h('div', { class: 'pills', role: 'group', 'aria-label': 'Still to place', lang });
      const fb = h('div', { class: 'ex-fb', 'aria-live': 'polite' }), title = h('h2', { class: 'ex-task', lang }, rich(seq.prompt || 'Put these in order'));
      const check = h('button', { class: 'btn primary block', onclick: test }, 'Check order');

      const back = (k) => { if (over) return; pool.push(...placed.splice(k, 1)); paint(); (pills.lastChild || check).focus({ preventScroll: true }); };
      const place = (k) => {
        placed.push(...pool.splice(k, 1)); vibrate(5); paint();
        (pills.children[Math.min(k, pool.length - 1)] || check).focus({ preventScroll: true });
      };
      function paint() {
        answer.replaceChildren(...(placed.length ? placed.map((t, k) => h('button', { class: 'slot', 'aria-label': `${k + 1}: ${name(t)}, take back`, onclick: () => back(k) },
          h('span', { class: 'n' }, k + 1), h('span', { class: 'grow', lang }, rich(seq.items[t])), icon('close', 16)))
          : [h('div', { class: 'small muted center seq-empty' }, 'Tap the items below in the right order.')]));
        pills.replaceChildren(...pool.map((t, k) => h('button', { class: 'pill', 'aria-label': /\$/.test(seq.items[t]) ? name(t) : null, onclick: () => place(k) }, rich(seq.items[t]))));
        check.disabled = pool.length > 0;
        fitMath(answer); fitMath(pills);
      }
      function test() {
        if (over || pool.length) return;
        over = true;
        const fine = inOrder(placed), right = fine.size === n ? n : fine.size > 1 ? fine.size : 0;
        answer.replaceChildren(...placed.map((t, k) => h('div', { class: `slot ${fine.has(k) && right ? 'right' : 'wrong'}` }, h('span', { class: 'n' }, k + 1), h('span', { class: 'grow', lang }, rich(seq.items[t])),
          h('span', { class: 'sr-only' }, fine.has(k) && right ? 'right' : 'in the wrong place'))));
        score += right; max += n;
        vibrate(right === n ? 15 : [25, 30, 25]);
        // say where the misplaced ones belong, not only that they are wrong
        const why = placed.filter((_, k) => !fine.has(k)).sort((a, b) => a - b).slice(0, 2)
          .map((t) => (t ? `«${seq.items[t]}» comes right after «${seq.items[t - 1]}».` : `«${seq.items[t]}» comes first.`)).join(' ');
        const box = feedbackBox(right === n, right === n ? 'Correct, everything is in order' : right ? `${right} of ${n} in the right order` : 'Not quite', right === n ? '' : why);
        if (right < n) box.querySelector('.grow').append(h('div', { class: 'seq-right' }, h('div', { class: 'small muted' }, 'The right order'), h('ol', { lang }, seq.items.map((t) => h('li', null, rich(t))))));
        fb.replaceChildren(box);
        pills.remove();
        const next = nextButton(s + 1 < seqs.length ? 'Next' : 'See result', () => { s++; show(); });
        check.replaceWith(next); bring(next); focusOn(next);
      }
      stage.replaceChildren(h('div', { class: 'stack fade-in' }, title, answer, pills, fb, check));
      paint();
      window.scrollTo(0, 0);
      if (s) focusOn(title);
    }
    show();
  },
};
