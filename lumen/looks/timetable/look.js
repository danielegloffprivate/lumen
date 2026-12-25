// Timetable: one line runs through all main screens, always at the same place, with a stop for every step.
// The line itself is in look.css (background of the parts); here are only the drawings that need the numbers.
import { h } from '../../js/core/ui.js';

const quiet = { 'aria-hidden': 'true' };
const share = (x) => Math.max(0, Math.min(1, x || 0));

/** The way through n steps, lying: a stop for each while there is room (`few`), and always a plain line with a marker for narrow phones. */
function way(few) {
  const el = h('div', { class: 'tt-way', ...quiet }), line = h('i', { class: 'tt-track' }), done = h('b'), here = h('i', { class: 'tt-here' });
  const stops = h('span', { class: 'tt-stops' });
  line.append(done);
  el.append(line, stops, h('span', { class: 'tt-run' }, here));
  let n = 0;
  return {
    el,
    /** steps, the one in view (from 0) and how much of it is done; at = steps: arrived */
    set(steps, at, part = 0) {
      if (steps !== n) { n = steps; stops.replaceChildren(...(steps <= few ? Array.from({ length: steps }, () => h('i')) : [])); }
      const all = at >= steps, last = Math.max(1, steps - 1);
      el.classList.toggle('few', steps <= few);
      el.classList.toggle('all', all);
      [...stops.children].forEach((s, k) => { s.className = k < at ? 'on' : k === at ? 'cur' : ''; });
      // With stops the line ends at the stop in view; without them it grows evenly.
      el.style.setProperty('--at', all ? 1 : at / last);
      el.style.setProperty('--run', all ? 1 : share((at + share(part)) / steps));
    },
  };
}

export default {
  homeTop({ parts, ...first }) {
    const { menu, hello, where, button, ...rest } = parts;
    const el = h('div', { class: 'tt-home' }, h('div', { class: 'topbar' }, menu), h('div', { class: 'tt-hello' }, hello, where),
      h('div', { class: 'tt-next on-lit' }, button), Object.values(rest));
    const update = ({ state }) => { el.dataset.state = state; };
    update(first);
    return { el, update };
  },

  /** What is left today, then the legs as stretches of the line, each with its minutes. */
  dayLine({ show, text, side, legs, legsText, over, share: done }) {
    const el = h('div', { class: 'tt-day' }), list = show.legs && legs.length > 1;
    const inRow = list && show.line && /^Leg \d/.test(side); // "Leg 1 of 3" stands at its own stretch
    if (show.line) {
      el.append(h('p', { class: 'today-line' }, h('b', { class: 'num' }, text), side ? h('span', { class: `num ${inRow ? 'sr-only' : ''}` }, side) : null));
    }
    if (list) {
      el.append(h('ol', { class: 'tt-legs', role: 'img', 'aria-label': legsText }, legs.map((l) => h('li', { class: l.finished ? 'done' : l.now ? 'now' : '' },
        h('i', null, h('b', { style: `transform:scaleY(${l.finished ? 1 : share(l.done / Math.max(1, l.goal))})` })),
        h('span', null, l.now && inRow ? side : `Leg ${l.n}`), h('span', { class: 'num' }, `${Math.round(l.goal)} min`)))));
    } else if (show.legs) {
      el.append(h('div', { class: 'tt-one', role: 'img', 'aria-label': legsText || null }, h('b', { style: `transform:scaleX(${over ? 1 : share(done)})` })));
    }
    return { el, update() {} };
  },

  sceneHead(data) {
    const { close, progress, intro } = data.parts, w = way(15);
    progress.classList.add('sr-only');
    const update = ({ at, part, steps }) => w.set(steps, at, part);
    update(data);
    return { el: h('div', { class: 'topbar story-head' }, close, h('div', { class: 'grow' }, progress, w.el), intro), update };
  },

  sceneTitle({ before, lang, parts }) {
    // The last stop, only when its name is plain text.
    const name = before && !before.includes('$') ? before.replace(/\*/g, '') : '';
    return { el: h('div', { class: 'stack scene-title on-head' }, name ? h('p', { class: 'tt-before', lang, ...quiet }, name) : null, parts.kicker, parts.heading), update() {} };
  },

  examHead(data) {
    const { close, title, sub, right } = data.parts, line = h('div', { class: 'tt-pips', ...quiet });
    const update = ({ states, at }) => {
      line.hidden = !states.length;
      line.classList.toggle('many', states.length > 24);
      line.replaceChildren(...states.map((s, k) => h('i', { class: `${s === 'open' ? '' : s} ${k === at ? 'cur' : ''}` })));
    };
    update(data);
    return { el: h('div', { class: 'tt-exam', 'data-kind': data.kind }, h('div', { class: 'topbar' }, close, h('div', { class: 'grow exam-title' }, title, sub), right), h('div', { class: 'exam-line' }, line)), update };
  },

  roundHead({ i, n, done, unit, text, parts }) {
    const w = way(16);
    w.set(n, done > i ? done : i);
    return { el: h('div', { class: 'progress-steps' }, w.el, parts.extra, h('span', { class: 'num' }, h('span', { class: 'sr-only' }, `${unit} `), text)), update() {} };
  },

  maturaHead(data) {
    const big = h('p', { class: 'tt-days on-head', hidden: true });
    const update = ({ next }) => {
      big.hidden = !next;
      if (!next) return;
      const [, before, days, after] = /^(.*?) ?(\d+ days?|today|tomorrow)(.*)$/.exec(next.line) || [null, next.line, '', ''];
      big.replaceChildren(h('span', null, before), ' ', h('b', null, days), after ? h('span', null, after) : '');
    };
    update(data);
    return { el: h('div', { class: 'tt-matura' }, data.parts.bar, big), update };
  },

  editHead(data) {
    const top = h('section', { class: 'plan-top on-head', hidden: true });
    const update = (d) => {
      top.hidden = d.state !== 'ready';
      if (top.hidden) return;
      const long = (min) => `min-height:${Math.round(56 + 90 * share(min / Math.max(1, d.goal)))}px`; // the longer the time, the longer the stretch
      top.replaceChildren(
        h('div', { class: 'tt-goal' }, h('div', { class: 'small muted' }, 'Today'), h('div', { class: 'plan-goal num' }, d.goalText), d.leftText ? h('div', { class: 'small muted num' }, d.leftText) : null),
        h('div', { class: 'tt-part', style: long(d.fixed) }, h('span', null, 'Fixed: stories, exercises, exams'), h('b', { class: 'num' }, d.fixedText)),
        h('div', { class: 'tt-part vary', style: long(d.vary) }, h('span', null, 'Varies: practice, repetition, questions'), h('b', { class: 'num' }, d.varyText)),
        ...(d.parts.note ? [d.parts.note] : []));
    };
    update(data);
    return { el: h('div', { class: 'tt-edit' }, data.parts.bar, top), update };
  },
};
