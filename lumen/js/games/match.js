// Pair up: tap a term, then its definition. Pairs vanish when matched.
export default {
  id: 'match',
  name: 'Pair up',
  icon: 'link',
  blurb: 'Match terms to meanings',
  minutes: 1,
  available: (lb) => lb.terms.length >= 4,

  mount(root, { lb, finish, ui }) {
    const { h, sample, shuffle, vibrate } = ui;
    const pairs = sample(lb.terms, 5);
    let mistakes = 0, matched = 0, picked = null;
    const t0 = Date.now();
    const hud = h('div', { class: 'row spread small muted', style: { marginBottom: '.8rem' } });
    const paintHud = () => hud.replaceChildren(h('span', null, `${matched} / ${pairs.length} matched`), h('span', null, mistakes ? `${mistakes} miss${mistakes > 1 ? 'es' : ''}` : ''));
    paintHud();

    const mk = (text, idx, side) => h('button', { class: 'option', 'data-idx': idx, 'data-side': side, onclick: (e) => pick(e.currentTarget) }, text);
    const left = shuffle(pairs.map((p, i) => mk(p.term, i, 'L')));
    const right = shuffle(pairs.map((p, i) => mk(p.definition, i, 'R')));
    const grid = h('div', { class: 'match' });
    for (let i = 0; i < pairs.length; i++) grid.append(left[i], right[i]);
    root.append(hud, grid);

    function pick(btn) {
      if (!picked) { picked = btn; btn.classList.add('picked'); return; }
      if (picked === btn) { btn.classList.remove('picked'); picked = null; return; }
      if (picked.dataset.side === btn.dataset.side) { picked.classList.remove('picked'); picked = btn; btn.classList.add('picked'); return; }
      const a = picked, b = btn;
      picked = null;
      if (a.dataset.idx === b.dataset.idx) {
        matched++; vibrate(10);
        [a, b].forEach((x) => { x.classList.remove('picked'); x.classList.add('right'); setTimeout(() => x.classList.add('gone'), 250); });
        paintHud();
        if (matched === pairs.length) {
          const secs = Math.round((Date.now() - t0) / 1000);
          setTimeout(() => finish({ score: Math.max(0, pairs.length - mistakes), max: pairs.length, note: `${secs}s · ${mistakes} mistake(s)` }), 500);
        }
      } else {
        mistakes++; vibrate([25, 30, 25]);
        [a, b].forEach((x) => { x.classList.remove('picked'); x.classList.add('wrong', 'shake'); setTimeout(() => x.classList.remove('wrong', 'shake'), 450); });
        paintHud();
      }
    }
  },
};
