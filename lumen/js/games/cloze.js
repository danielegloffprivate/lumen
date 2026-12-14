// Fill the gap: pick the missing word. Hints cost half a point.
export default {
  id: 'cloze',
  name: 'Fill the gap',
  icon: '🧩',
  blurb: 'Complete the sentence',
  minutes: 2,
  available: (lb) => lb.cloze.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, shuffle, rich, feedback, dots, vibrate } = ui;
    const items = sample(lb.cloze, 5);
    const pool = [...new Set([...lb.cloze.map((c) => c.answer), ...lb.terms.map((t) => t.term)])];
    let i = 0, score = 0;
    const top = h('div', { style: { marginBottom: '1rem' } });
    const stage = h('div');
    root.append(top, stage);

    function show() {
      if (i >= items.length) return finish({ score: Math.round(score * 2) / 2, max: items.length });
      top.replaceChildren(dots(items.length, i, i));
      const c = items[i];
      const [before, after] = c.sentence.split('___');
      const blank = h('span', { class: 'blank' }, '?');
      const distract = sample(pool.filter((x) => x.toLowerCase() !== c.answer.toLowerCase()), 3);
      const choices = shuffle([c.answer, ...distract]);
      let used = false, hinted = false;
      const fb = h('div');
      const hintBtn = c.hint ? h('button', { class: 'btn ghost small', onclick: () => { hinted = true; hintBtn.replaceWith(h('div', { class: 'small muted' }, '💡 ', rich(c.hint))); } }, '💡 Hint (−½)') : null;
      const pills = h('div', { class: 'pills' }, choices.map((ch) => h('button', { class: 'pill', onclick: (e) => {
        if (used) return;
        used = true;
        const ok = ch === c.answer;
        if (ok) score += hinted ? 0.5 : 1;
        vibrate(ok ? 10 : [25, 30, 25]);
        blank.textContent = c.answer;
        blank.style.color = ok ? 'var(--good)' : 'var(--bad)';
        pills.querySelectorAll('.pill').forEach((p) => { p.disabled = true; if (p.textContent === c.answer) p.classList.add('right'); });
        if (!ok) e.currentTarget.classList.add('wrong');
        fb.replaceChildren(feedback(ok, ok ? 'Yes!' : `It's “${c.answer}”`, null),
          h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: () => { i++; show(); } }, i + 1 < items.length ? 'Next' : 'See result'));
      } }, ch)));
      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'card', style: { fontSize: '1.15rem', lineHeight: 1.7 } }, rich(before), blank, rich(after ?? '')),
        pills, hintBtn, fb));
    }
    show();
  },
};
