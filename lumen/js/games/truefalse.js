// Lightning true/false: a timer per statement, combo streaks. Fast and a bit frantic — on purpose.
import { recordAnswer, keyFor } from '../core/memory.js';
const SECONDS = 7;

export default {
  id: 'truefalse',
  name: 'Lightning T/F',
  icon: '⚡',
  blurb: 'True or false? Beat the clock',
  minutes: 1,
  available: (lb) => lb.facts.length >= 4,

  mount(root, { lb, finish, ui }) {
    const { h, sample, rich, vibrate } = ui;
    const items = sample(lb.facts, 8);
    let i = 0, score = 0, combo = 0, timer = null, locked = false;
    const missed = [];

    const hud = h('div', { class: 'row spread small muted' });
    const clock = h('div', { class: 'timer' }, h('i'));
    const statement = h('div', { class: 'card', style: { minHeight: '150px', display: 'flex', alignItems: 'center', fontSize: '1.15rem', lineHeight: 1.5 } });
    const note = h('div', { class: 'small center', style: { minHeight: '2.6em' } });
    const tBtn = h('button', { class: 'btn', style: { flex: 1, minHeight: '64px', fontSize: '1.05rem' }, onclick: () => answer(true) }, '✓ True');
    const fBtn = h('button', { class: 'btn', style: { flex: 1, minHeight: '64px', fontSize: '1.05rem' }, onclick: () => answer(false) }, '✗ False');
    root.append(h('div', { class: 'stack' }, hud, clock, statement, note, h('div', { class: 'btn-row' }, fBtn, tBtn),
      h('div', { class: 'small faint center' }, h('kbd', null, '←'), ' false · ', h('kbd', null, '→'), ' true')));

    function show() {
      if (i >= items.length) {
        return finish({ score, max: items.length, note: missed.length ? `Watch out: ${missed[0].statement} → ${missed[0].isTrue ? 'true' : 'false'}` : 'Flawless!' });
      }
      locked = false;
      hud.replaceChildren(h('span', null, `${i + 1} / ${items.length}`), h('span', null, combo >= 2 ? `🔥 combo ×${combo}` : ''));
      statement.replaceChildren(h('div', { class: 'fade-in' }, rich(items[i].statement)));
      note.replaceChildren();
      const bar = clock.firstChild;
      bar.style.transition = 'none'; bar.style.transform = 'scaleX(1)';
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = `transform ${SECONDS}s linear`; bar.style.transform = 'scaleX(0)'; }));
      clearTimeout(timer);
      timer = setTimeout(() => answer(null), SECONDS * 1000);
    }

    function answer(choice) {
      if (locked) return;
      locked = true;
      clearTimeout(timer);
      const f = items[i];
      const ok = choice === f.isTrue;
      recordAnswer({ blockId: lb.id, key: keyFor('f', f.statement), ok, sure: null });
      if (ok) { score++; combo++; vibrate(10); } else { combo = 0; missed.push(f); vibrate([25, 30, 25]); statement.classList.add('shake'); setTimeout(() => statement.classList.remove('shake'), 400); }
      const bar = clock.firstChild;
      bar.style.transition = 'none'; bar.style.transform = getComputedStyle(bar).transform;
      note.replaceChildren(h('span', { style: { color: ok ? 'var(--good)' : 'var(--bad)', fontWeight: 600 } },
        choice === null ? '⏱ Time! ' : ok ? '✓ ' : '✗ ', `It's ${f.isTrue ? 'true' : 'false'}. `), h('span', { class: 'muted' }, rich(f.explain)));
      i++;
      timer = setTimeout(show, ok ? 1100 : 2600);
    }

    const onKey = (e) => { if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false); };
    document.addEventListener('keydown', onKey);
    show();
    return () => { clearTimeout(timer); document.removeEventListener('keydown', onKey); };
  },
};
