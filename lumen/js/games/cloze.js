// Fill the gap: pick the missing word, or type it. Hints cost half a point.
import { roundHead, feedbackBox, nextButton, bring, fitMath, focusOn, langFor, nameOf } from './frame.js';
import { wrongOptions, sameMeaning } from './gaps.js';
import { checkWord } from '../core/task.js';
import { recordAnswer, keyFor } from '../core/memory.js';

export { wrongOptions, sameMeaning }; // the exams use the same choices

const GOOD = '#7cc98f'; // KaTeX can't read CSS variables

export default {
  id: 'cloze',
  name: 'Fill the gap',
  icon: 'gap',
  blurb: 'Complete the sentence',
  minutes: 2,
  available: (lb) => lb.cloze.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, shuffle, rich, vibrate } = ui;
    const items = sample(lb.cloze, 5), lang = langFor(lb.id), head = roundHead(items.length), stage = h('div');
    let i = 0, score = 0, typing = false; // typing = write the word yourself, stays on for the round
    root.append(head.el, stage);

    function show() {
      if (i >= items.length) return finish({ score: Math.round(score * 2) / 2, max: items.length });
      head.set(i);
      const c = items[i], [before, after] = c.sentence.split('___');
      // A gap inside a formula ($(x + ___)^2$): splitting there would break the formula, so the whole
      // sentence is shown as is (the gap as an empty box) and redrawn with the answer once you've picked.
      const inMath = (before.match(/(?<!\\)\$/g) || []).length % 2 === 1;
      const plainWord = (x) => /^[A-Za-zÄÖÜäöüßéèàç -]{4,}$/.test(x);
      const asText = (x) => (inMath && !plainWord(x) && !x.includes('$') ? `$${x}$` : x);
      const blank = h('span', { class: 'blank' }, h('span', { 'aria-hidden': 'true' }, '?'), h('span', { class: 'ex-sr' }, 'gap'));
      const sentence = h('div', { class: 'card gap-sentence', lang }, ...(inMath ? [rich(c.sentence)] : [rich(before), blank, rich(after ?? '')]));
      const wrong = wrongOptions(lb, c.answer), word = /\p{L}{2}/u.test(c.answer) && !/[$\\^_=]/.test(c.answer) && !inMath;
      const below = h('div', { class: 'stack' }), fb = h('div', { class: 'ex-fb', 'aria-live': 'polite' }), hintBox = h('div');
      let over = false, hinted = false;

      const definition = (x) => { const t = lb.terms.find((y) => sameMeaning(y.term, x)); return t ? `**${t.term}**: ${t.definition}` : ''; };
      function answered(ok, given) {
        over = true;
        if (ok) score += hinted ? 0.5 : 1;
        recordAnswer({ blockId: lb.id, key: keyFor('c', c.sentence), ok, sure: hinted ? false : null });
        vibrate(ok ? 10 : [25, 30, 25]);
        // the right word is green even after a wrong pick: green = this is what belongs here
        blank.replaceChildren(rich(c.answer)); blank.classList.add('filled');
        if (inMath) sentence.replaceChildren(rich(c.sentence.replace('___', `\\textcolor{${GOOD}}{${c.answer.replace(/\$/g, '')}}`)));
        const why = [ok && hinted ? '' : c.hint, definition(c.answer), ok || !given ? '' : definition(given)].filter(Boolean);
        fb.replaceChildren(feedbackBox(ok, ok ? 'Right' : 'Not quite', ok ? '' : 'The right word now stands in the sentence.'),
          ...(why.length ? [h('div', { class: 'gap-why', lang }, why.map((x) => h('p', null, rich(x))))] : []));
        fb.firstChild.append(...(fb.children[1] ? [fb.children[1]] : []));
        const next = nextButton(i + 1 < items.length ? 'Next' : 'See result', () => { i++; show(); });
        hintBox.remove();
        view.append(next); bring(next); focusOn(next);
      }

      function choose() {
        const pills = h('div', { class: 'pills', lang }, shuffle([c.answer, ...wrong]).map((x) => h('button', {
          class: 'pill', 'aria-label': nameOf(asText(x)), onclick: (e) => {
            if (over) return;
            const ok = x === c.answer;
            pills.querySelectorAll('.pill').forEach((p) => { p.disabled = true; });
            right.classList.add('right');
            if (!ok) e.currentTarget.classList.add('wrong');
            typeBtn?.remove();
            answered(ok, x);
          } }, rich(asText(x)))));
        const right = [...pills.children].find((b) => b.textContent === h('i', null, rich(asText(c.answer))).textContent);
        const typeBtn = word ? h('button', { class: 'btn ghost block', onclick: () => { typing = true; write(true); } }, 'Type the word instead') : null;
        below.replaceChildren(pills, ...(typeBtn ? [typeBtn] : []));
        fitMath(pills);
      }

      function write(focus) {
        let warned = false;
        const input = h('input', { class: 'input', type: 'text', lang, 'aria-label': 'The missing word', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, enterkeyhint: 'done' });
        const check = h('button', { class: 'btn primary' }, 'Check');
        const back = wrong.length > 1 ? h('button', { class: 'btn ghost', onclick: () => { typing = false; choose(); } }, 'Show choices') : null;
        const row = h('div', { class: 'btn-row' }, back, check);
        const test = () => {
          if (over) return;
          const r = checkWord(input.value, [c.answer]);
          if (r === 'empty') { fb.replaceChildren(feedbackBox(null, '', 'Type a word first.')); return input.focus(); }
          if (r === 'close' && !warned) { // a slip of the finger is no gap in what you know
            warned = true;
            fb.replaceChildren(feedbackBox(null, 'Almost', 'Check the spelling, then check again.'));
            bring(fb); return input.focus();
          }
          input.disabled = true; row.remove();
          answered(r !== 'wrong', '');
        };
        check.addEventListener('click', test);
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); test(); } });
        below.replaceChildren(input, row);
        if (focus) input.focus();
      }

      if (c.hint) {
        hintBox.append(h('button', { class: 'btn ghost block', onclick: () => {
          hinted = true;
          hintBox.replaceChildren(h('p', { class: 'small muted', style: { margin: 0 } }, 'Hint: ', h('span', { lang }, rich(c.hint))));
        } }, 'Hint (−½ point)'));
      }
      const view = h('div', { class: 'stack fade-in' }, sentence, below, hintBox, fb);
      stage.replaceChildren(view);
      if ((typing && word) || wrong.length < 2) write(i > 0); else choose();
      window.scrollTo(0, 0);
      if (i && !typing) focusOn(sentence);
    }
    show();
  },
};
