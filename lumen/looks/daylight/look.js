// Daylight: a calm sky over an Alpine ridge. The sun stands for how far you are: low at the start, high in the middle, set when it is done.
// In Matura the summits are the exam dates; in Edit Mega Story firm ground is what is fixed and the lake is what varies.
// The slots and their data: references/looks.md.
import { h } from '../../js/core/ui.js';

// Ridges, drawn once by hand and then broken into small facets. 1000 wide, 200 high, from the back to the front.
const DAY = [
  'M0 75L10 75L19 75L28 75L38 77L48 80L64 84L83 88L100 89L111 87L120 85L134 80L142 79L154 78L166 75L187 71L200 68L209 67L218 66L231 64L246 63L263 62L275 60L297 54L320 46L330 47L339 49L355 51L368 53L376 54L386 57L400 60L410 62L426 60L440 57L455 55L464 54L486 46L501 41L512 38L530 33L545 30L560 28L580 28L596 26L610 24L621 20L639 13L660 8L673 12L693 17L710 23L722 30L731 33L738 35L747 38L760 41L771 41L782 40L792 40L801 40L816 40L837 36L848 35L860 33L871 36L889 43L907 45L936 53L949 57L965 58L979 63L1000 68L1000 200L0 200z',
  'M0 79L9 81L14 83L27 86L35 90L45 93L60 95L78 97L90 100L98 99L109 99L117 100L122 99L132 99L147 99L161 98L170 96L180 96L195 94L211 89L227 86L239 81L252 79L261 75L270 73L287 76L303 79L317 81L328 83L340 84L348 85L358 85L370 85L387 82L399 82L412 80L425 78L439 75L450 71L458 69L470 66L481 68L492 69L510 73L526 77L541 78L553 79L566 79L580 79L591 77L609 73L634 71L653 66L675 59L690 57L705 54L720 50L732 54L743 57L751 60L764 63L776 64L786 67L806 69L820 73L834 76L843 78L856 79L876 83L884 83L895 84L903 84L910 85L919 83L931 79L939 78L952 74L968 74L978 73L991 71L1000 68L1000 200L0 200z',
  'M0 98L16 100L26 102L42 104L55 107L78 109L96 110L118 113L140 116L158 114L176 112L190 111L209 109L238 105L256 104L273 101L300 98L314 99L336 102L364 103L382 105L398 106L418 106L427 107L440 108L464 107L496 105L517 102L533 100L544 99L559 99L582 96L600 93L628 97L656 97L678 97L702 99L719 100L741 103L763 103L780 104L790 103L799 102L810 100L827 99L852 99L871 97L883 97L900 98L917 99L929 101L940 103L957 104L965 104L976 105L986 106L1000 108L1000 200L0 200z',
];
const LAKE = [
  'M0 58L18 59L33 60L42 60L53 61L67 64L89 68L116 70L140 75L157 71L181 65L200 59L216 56L249 48L269 43L288 41L320 35L332 34L346 34L365 31L382 28L404 22L427 19L447 14L480 6L498 11L513 15L539 21L559 25L577 29L588 33L609 42L630 48L648 54L660 57L684 61L707 64L724 66L745 69L776 72L800 73L821 80L844 85L874 91L901 98L931 102L955 103L974 105L1000 110L940 200L0 200z',
  'M0 85L17 88L32 90L48 92L61 93L78 94L104 96L132 97L160 95L178 93L204 91L219 88L232 85L258 80L283 74L306 71L340 66L360 68L387 69L424 73L453 77L473 77L493 79L518 80L540 79L578 78L604 78L629 77L645 78L662 77L684 75L706 72L720 70L738 75L765 83L797 88L820 91L838 94L866 97L887 99L900 100L911 102L929 105L940 106L951 108L963 108L974 110L988 110L1000 110L940 200L0 200z',
  'M0 108L41 107L67 107L97 108L117 107L144 105L188 99L249 98L300 95L332 98L364 98L383 99L412 101L454 101L483 102L522 105L560 106L589 104L628 102L672 104L701 104L730 101L753 101L780 100L800 100L831 102L860 104L888 105L917 106L932 108L953 109L982 109L1000 110L840 200L0 200z',
];
const PEAK = [
  'M0 200L17 196L32 194L41 194L53 193L83 185L107 178L122 175L140 169L160 164L172 162L189 159L202 155L210 153L220 152L233 148L250 141L261 137L271 131L281 126L295 120L306 113L321 105L331 97L340 90L359 79L382 70L395 63L412 57L437 42L464 24L478 15L500 4L522 14L535 23L549 28L558 31L567 39L580 47L592 55L600 59L612 64L620 67L634 74L648 80L656 85L664 89L673 94L680 98L692 101L710 107L724 110L733 114L741 116L754 123L768 128L780 133L801 138L815 143L832 147L851 153L867 161L879 165L890 169L900 173L909 176L922 179L930 183L940 185L954 188L972 191L986 195L1000 200L1000 200L0 200z',
  'M0 200L18 198L47 193L63 191L76 187L114 184L148 181L169 180L200 180L217 176L243 170L265 166L282 160L304 154L323 149L345 145L360 141L375 136L387 130L410 121L427 115L438 108L451 101L461 95L470 90L481 94L494 99L503 102L511 104L528 113L541 118L552 125L560 129L572 130L581 130L598 131L611 132L636 135L652 137L664 139L680 141L702 148L723 153L747 157L765 160L780 163L794 168L820 172L840 176L862 179L877 179L897 183L921 185L945 192L961 195L979 198L1000 200L1000 200L0 200z',
];

const picture = (cls, paths, box = '0 0 1000 200') => {
  const el = h('div', { class: cls, 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="${box}" preserveAspectRatio="none">${paths}</svg>`;
  return el;
};
const layers = (list) => list.map((d, i) => `<path class="r${i + 1}" d="${d}"/>`).join('');
const sky = () => h('div', { class: 'dl-sky', 'aria-hidden': 'true' }, h('i', { class: 'noon' }), h('i', { class: 'eve' }));
const ridge = () => picture('dl-ridge', layers(DAY));

/* ---- the way of the sun ---- */
// u runs from 0 (start) to 1 (done); both give x and y in percent of the box.
const DOME = (u) => {
  const a = Math.PI * (1 - u), c = Math.cos(a), s = Math.max(0, Math.sin(a));
  return [50 + 50 * Math.sign(c) * Math.abs(c) ** 0.86, 100 - 100 * s ** 0.86];
};
const LOW = (u) => [100 * u, 100 * (2 * u - 1) ** 2];
const run = (shape, from, to) => {
  const n = Math.max(1, Math.ceil((to - from) * 48));
  return Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${shape(from + ((to - from) * i) / n).map((v) => v.toFixed(2)).join(' ')}`).join('');
};
/**
 * The way in pieces, with the sun on it. set(pieces, at): pieces [{ size, state: 'done' | 'now' | 'open' | 'bad' }], at = the sun's place
 * from 0 to 1, or null without a sun. A piece that is "now" is filled up to the sun.
 */
function way(shape, cls = '') {
  const el = h('div', { class: `dl-way ${cls}`, 'aria-hidden': 'true' }), sun = h('i', { class: 'dl-sun' }), line = h('div', { class: 'dl-line' });
  el.append(line, sun);
  let drawn = '';
  return {
    el,
    set(pieces, at) {
      const total = pieces.reduce((s, p) => s + p.size, 0) || 1, gap = Math.min(0.011, 0.12 / Math.max(1, pieces.length));
      const paths = { open: '', done: '', bad: '' };
      let from = 0;
      for (const [k, p] of pieces.entries()) {
        const a = from + (k ? gap : 0), end = from + p.size / total, b = end - (k < pieces.length - 1 ? gap : 0);
        from = end;
        if (p.state !== 'now') { paths[p.state] += run(shape, a, b); continue; }
        const sunAt = Math.max(a, Math.min(b, at ?? a));
        if (sunAt > a + 0.002) paths.done += run(shape, a, sunAt);
        if (sunAt < b - 0.002) paths.open += run(shape, sunAt, b);
      }
      const now = Object.entries(paths).filter(([, d]) => d).map(([c, d]) => `<path class="${c}" d="${d}"/>`).join('');
      if (now !== drawn) { drawn = now; line.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${now}</svg>`; }
      sun.hidden = at == null;
      if (at != null) { const [x, y] = shape(at); sun.style.setProperty('--x', x.toFixed(2)); sun.style.setProperty('--y', y.toFixed(2)); }
    },
  };
}

/** The day: one piece per leg. The sun stands where the minutes are, never where the clock is. */
function dayWay(day) {
  if (!day?.legs.length) return { pieces: day ? [{ size: 1, state: day.over ? 'done' : 'now' }] : [], at: day ? day.share : 0 };
  const total = day.legs.reduce((s, l) => s + l.goal, 0) || 1;
  const done = day.legs.reduce((s, l) => s + (l.finished ? l.goal : Math.min(l.goal, l.done)), 0);
  return {
    pieces: day.legs.map((l) => ({ size: Math.max(1, l.goal), state: l.finished || day.over ? 'done' : l.now ? 'now' : 'open' })),
    at: day.over ? 1 : done / total,
  };
}
/** "1 h 15 min left today": the time large, the rest of the same sentence below it. */
const split = (text) => { const m = /^(.*\d.*?) (left\b.*)$/.exec(text); return m ? [h('span', { class: 'big' }, m[1]), ' ', h('span', null, m[2])] : [text]; };

let rose = false; // the sun comes up once, when Lumen is opened

export default {
  homeTop(data) {
    const { menu, hello, where, button, today, small, whole, news, wins, add, safety } = data.parts;
    const sun = way(DOME, 'dome');
    const el = h('div', { class: 'dl-home' }, sky(), sun.el, ridge(),
      h('div', { class: 'topbar' }, menu), hello, where, button, today, small, whole, news, wins, add, safety);
    const update = ({ state, day }) => {
      const numbers = day && !['no-blocks', 'offline'].includes(state);
      const { pieces, at } = dayWay(numbers ? day : null);
      const over = state === 'done' || !!(numbers && day.over);
      el.dataset.state = state;
      el.classList.toggle('is-over', over);
      el.classList.toggle('no-day', !numbers);
      el.style.setProperty('--noon', over ? 0 : Math.sin(Math.PI * Math.min(0.5, at)).toFixed(2));
      sun.set(pieces, at);
      if (state === 'loading' || el.classList.contains('is-up')) return;
      el.classList.add('is-up');
      if (!rose) el.classList.add('rises');
      rose = true;
    };
    update(data);
    return { el, update };
  },

  dayLine({ show, text, side, ...day }) {
    const el = h('div', { class: 'dl-day' });
    if (show.line) el.append(h('p', { class: 'today-line' }, h('b', { class: 'num' }, split(text)), side ? h('span', { class: 'num side' }, side) : null));
    if (show.legs && day.legs.length) {
      const sun = way(LOW), { pieces, at } = dayWay(day);
      sun.set(pieces, at);
      el.append(h('div', { class: 'dl-legs', role: 'img', 'aria-label': day.legsText }, sun.el));
    }
    return { el, update() {} };
  },

  sceneHead(data) {
    const { close, progress, intro } = data.parts;
    const sun = way(LOW), text = h('span', { class: 'dl-text grow', 'aria-hidden': 'true' });
    const el = h('div', { class: 'topbar dl-head dl-stay' }, sky(), ridge(), close, text, progress, intro, sun.el);
    const update = ({ at, part, steps, text: words }) => {
      text.textContent = words;
      sun.set(Array.from({ length: steps }, (_, k) => ({ size: 1, state: k < at ? 'done' : k === at ? 'now' : 'open' })), Math.min(1, (at + (at < steps ? part : 0)) / steps));
    };
    update(data);
    return { el, update };
  },

  examHead(data) {
    const { close, title, sub, right } = data.parts, sun = way(LOW);
    const el = h('div', { class: 'dl-head dl-exam' }, sky(), ridge(),
      h('div', { class: 'topbar' }, close, h('div', { class: 'grow exam-title' }, title, sub), right), sun.el);
    const update = ({ states, at }) => {
      sun.el.hidden = !states.length;
      sun.set(states.map((s) => ({ size: 1, state: s === 'ok' ? 'done' : s })), at < 0 ? null : (at + 0.5) / states.length);
    };
    update(data);
    return { el, update };
  },

  roundHead({ i, n, done, unit, text, parts }) {
    const sun = way(LOW);
    sun.set(Array.from({ length: n }, (_, k) => ({ size: 1, state: k < done ? 'done' : 'open' })), Math.min(1, (i + (done > i ? 1 : 0.5)) / n));
    const el = h('div', { class: 'progress-steps dl-round' }, sun.el, parts.extra || null,
      h('span', { class: 'num' }, h('span', { class: 'sr-only' }, `${unit} `), text));
    return { el, update() {} };
  },

  maturaHead(data) {
    const el = h('div', { class: 'dl-head dl-matura' }, sky(), ridge(), data.parts.bar), view = h('div', { class: 'dl-dates' });
    const update = ({ state, next, dates }) => {
      el.dataset.state = state;
      if (state !== 'ready' || !next) { view.remove(); el.classList.remove('has-date'); return; }
      const m = /^(.*?)(\d+ days|today|tomorrow)(.*)$/.exec(next.line);
      const ahead = dates.filter((d) => d && !d.over).filter((d, k, all) => all.findIndex((x) => x.iso === d.iso) === k).sort((a, b) => a.days - b.days);
      const last = ahead.at(-1)?.days || 1;
      // Each summit stands as far to the right as its date is away; two names need room next to each other.
      const place = (d) => (ahead.length < 2 ? 72 : d === ahead.at(-1) ? 84 : Math.max(30, Math.min(54, 9 + (75 * d.days) / last)));
      view.replaceChildren(
        h('p', { class: 'dl-next' }, m ? [m[1], h('b', { class: 'num' }, m[2]), m[3]] : next.line),
        h('i', { class: 'dl-sun still', 'aria-hidden': 'true' }),
        ...ahead.map((d, k) => { const p = picture(`dl-peak${k ? ' high' : ''}`, layers(PEAK)); p.style.left = `${place(d)}%`; return p; }),
        h('div', { class: 'dl-names', 'aria-hidden': 'true' }, ahead.map((d) => h('span', { class: 'num', style: { left: `${place(d)}%` } }, d.text))));
      el.classList.add('has-date');
      el.append(view);
    };
    update(data);
    return { el, update };
  },

  editHead(data) {
    const { bar } = data.parts, top = h('div', { class: 'dl-head dl-edit' }, sky(), ridge(), bar), el = h('div', null, top), below = h('section', { class: 'plan-top' });
    const words = h('div', { class: 'dl-goal' });
    const update = (d) => {
      if (d.state !== 'ready') return;
      const share = d.goal ? d.fixed / d.goal : 0, land = Math.round(100 * Math.min(1, share));
      const arc = way(DOME, 'dome');
      // The way over firm ground is one line, the way over the water is dotted.
      let cut = 0;
      while (cut < 1 && DOME(cut)[0] < land) cut += 0.01;
      const svg = `${cut > 0.02 ? `<path class="done" d="${run(DOME, 0, Math.min(1, cut))}"/>` : ''}${cut < 0.98 ? `<path class="dots" d="${run(DOME, Math.min(1, cut + 0.01), 1)}"/>` : ''}`;
      arc.el.innerHTML = `<div class="dl-line"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${svg}</svg></div>`;
      const ground = picture('dl-land', layers(LAKE));
      ground.style.width = `${share > 0 ? Math.max(14, land) : 0}%`;
      words.replaceChildren(arc.el, h('p', { class: 'dl-word' }, 'Today'), h('p', { class: 'plan-goal num' }, d.goalText), d.leftText ? h('p', { class: 'dl-word num' }, d.leftText) : '');
      top.classList.add('has-goal');
      top.replaceChildren(top.firstChild, h('i', { class: 'dl-water', 'aria-hidden': 'true' }), ground, bar, words);
      if (!below.parentNode) el.append(below);
      below.replaceChildren(h('div', { class: 'plan-key' },
        h('div', null, h('i', { class: 'knot' }), h('div', null, h('b', { class: 'num' }, d.fixedText), h('div', { class: 'small muted' }, 'Fixed: stories, exercises, exams'))),
        h('div', null, h('i', { class: 'knot vary' }), h('div', null, h('b', { class: 'num' }, d.varyText), h('div', { class: 'small muted' }, 'Varies: practice, repetition, questions')))),
      d.parts.note);
    };
    update(data);
    return { el, update };
  },
};
