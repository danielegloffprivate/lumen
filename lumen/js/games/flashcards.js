// Flashcards: flip, then be honest. Missed cards come back once at the end.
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
    const queue = [...first];
    const missed = new Set();
    let known = 0, seen = 0;

    const counter = h('div', { class: 'small muted center' });
    const stage = h('div');
    const btns = h('div', { class: 'btn-row', style: { marginTop: '1rem' } });
    root.append(h('div', { class: 'stack' }, counter, stage, btns, h('div', { class: 'small faint center' }, h('kbd', null, 'space'), ' flip · ', h('kbd', null, '←'), ' missed · ', h('kbd', null, '→'), ' knew it')));

    let card, flipped = false, current;
    function next() {
      current = queue.shift();
      if (!current) return finish({ score: known, max: first.length, note: missed.size ? `${missed.size} card(s) to review next time` : 'Clean sweep!' });
      flipped = false;
      seen++;
      counter.textContent = `${Math.min(seen, first.length)} / ${first.length}${seen > first.length ? ' · review round' : ''}`;
      const front = current.reverse ? current.definition : current.term;
      const back = current.reverse ? current.term : current.definition;
      card = h('div', { class: 'flash fade-in', onclick: flip },
        h('div', { class: 'flash-inner' },
          h('div', { class: 'flash-face' }, h('div', { class: current.reverse ? '' : 'big' }, rich(front)), h('div', { class: 'small faint' }, current.reverse ? 'Which term?' : 'Tap to flip')),
          h('div', { class: 'flash-face back' }, h('div', { class: current.reverse ? 'big' : '' }, rich(back)))));
      stage.replaceChildren(card);
      btns.replaceChildren(h('button', { class: 'btn block', onclick: flip }, 'Flip'));
    }
    function flip() {
      if (flipped) return;
      flipped = true;
      card.classList.add('flipped');
      btns.replaceChildren(
        h('button', { class: 'btn', onclick: () => answer(false) }, '✗ Missed it'),
        h('button', { class: 'btn primary', onclick: () => answer(true) }, '✓ Knew it'));
    }
    function answer(ok) {
      if (!flipped) return;
      vibrate(ok ? 10 : [20, 30, 20]);
      const firstTime = !missed.has(current);
      if (ok && firstTime && seen <= first.length) known++;
      if (!ok && firstTime) { missed.add(current); queue.push(current); }
      next();
    }
    const onKey = (e) => {
      if (e.key === ' ') { e.preventDefault(); flip(); }
      else if (e.key === 'ArrowRight') answer(true);
      else if (e.key === 'ArrowLeft') answer(false);
    };
    document.addEventListener('keydown', onKey);
    next();
    return () => document.removeEventListener('keydown', onKey);
  },
};
