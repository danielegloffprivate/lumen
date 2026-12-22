// Sequence: tap the items in the right order (timelines, process steps, cause → effect).
export default {
  id: 'order',
  name: 'Sequence',
  icon: 'order',
  blurb: 'Put things in order',
  minutes: 2,
  available: (lb) => lb.sequences.length >= 1,

  mount(root, { lb, finish, ui }) {
    const { h, shuffle, sample, rich, vibrate } = ui;
    const seqs = sample(lb.sequences, 2);
    let s = 0, score = 0, max = 0;
    const stage = h('div');
    root.append(stage);

    function show() {
      if (s >= seqs.length) return finish({ score, max });
      const seq = seqs[s];
      let pool, tries = 0;
      do { pool = shuffle(seq.items); } while (tries++ < 10 && pool.every((x, k) => x === seq.items[k]));
      const placed = [];
      const answer = h('div', { class: 'slot-list card', style: { padding: '.6rem' } });
      const pills = h('div', { class: 'pills' });
      const check = h('button', { class: 'btn primary block', disabled: true }, 'Check order');

      const paint = () => {
        answer.replaceChildren(...(placed.length ? placed.map((t, k) => h('div', { class: 'slot fade-in', onclick: () => { placed.splice(k, 1); pool.push(t); paint(); } }, h('span', { class: 'n' }, k + 1), h('span', { class: 'grow' }, rich(t)), h('span', { class: 'faint small' }, '↩')))
          : [h('div', { class: 'small faint center', style: { padding: '.8rem' } }, 'Tap the items below in the right order')]));
        pills.replaceChildren(...pool.map((t, k) => h('button', { class: 'pill', onclick: () => { pool.splice(k, 1); placed.push(t); vibrate(5); paint(); } }, rich(t))));
        check.disabled = pool.length > 0;
      };
      check.addEventListener('click', () => {
        let right = 0;
        [...answer.children].forEach((el, k) => {
          const ok = placed[k] === seq.items[k];
          if (ok) right++;
          el.classList.add(ok ? 'right' : 'wrong');
          el.onclick = null;
        });
        score += right; max += seq.items.length;
        vibrate(right === seq.items.length ? 15 : [25, 30, 25]);
        const correct = h('ol', { class: 'small muted', style: { paddingLeft: '1.3rem', margin: '.4rem 0 0' } }, seq.items.map((t) => h('li', null, rich(t))));
        check.replaceWith(h('div', { class: 'stack' },
          h('div', { class: `feedback ${right === seq.items.length ? 'good' : 'bad'}` }, h('b', null, `${right} of ${seq.items.length} in the right place`), right < seq.items.length ? correct : null),
          h('button', { class: 'btn primary block', onclick: () => { s++; show(); } }, s + 1 < seqs.length ? 'Next sequence' : 'See result')));
      });
      paint();
      stage.replaceChildren(h('div', { class: 'stack fade-in' }, h('h2', { style: { lineHeight: 1.4 } }, rich(seq.prompt || 'Put these in order')), answer, pills, check));
    }
    show();
  },
};
