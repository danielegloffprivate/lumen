// The parts this look draws itself. Its one idea: a way is a thin line with a dot at every stop. See references/looks.md.
import { h } from '../../js/core/ui.js';

const hidden = { 'aria-hidden': 'true' };
const MOST = 16; // more dots than this get too close on a narrow phone: then only the ends and a marker

/** The line with dots. set(n, at, part): n stops, at = here (from 0; n = all done), part = how far on the way to the next one. */
function way() {
  const el = h('div', { class: 'cn-way', ...hidden }), fill = h('u'), here = h('i', { class: 'here' });
  let drawn = 0;
  return {
    el,
    set(n, at, part = 0) {
      const last = Math.max(1, n - 1), x = (k) => Math.min(100, (k / last) * 100);
      if (n !== drawn) {
        const stops = !n ? [] : n > MOST ? [0, last] : Array.from({ length: n }, (_, k) => k);
        el.replaceChildren(...(n ? [fill, ...stops.map((k) => h('i', { style: { left: `${x(k)}%` }, 'data-k': k })), here] : []));
        drawn = n;
      }
      el.querySelectorAll('[data-k]').forEach((i) => i.classList.toggle('done', +i.dataset.k < at));
      here.hidden = at >= n;
      here.style.left = `${x(at)}%`;
      fill.style.transform = `scaleX(${x(at + part) / 100})`;
    },
  };
}

const share = (l) => Math.max(0, Math.min(1, l.done / Math.max(1, l.goal)));

export default {
  homeTop(data) {
    const { menu, hello, where, button, ...rest } = data.parts, line = way();
    const el = h('div', { class: 'cn-home' },
      h('header', { class: 'cn-top on-head' }, h('div', { class: 'topbar' }, menu, hello), where, line.el),
      h('div', { class: 'cn-list' }, button, Object.values(rest)));
    const update = ({ step }) => (step?.scenes ? line.set(step.scenes, step.scene - 1) : line.set(0, 0));
    update(data);
    return { el, update };
  },

  dayLine({ show, text, side, legs, legsText }) {
    const el = h('div', { class: 'cn-day' },
      show.line ? h('p', { class: 'today-line' }, h('b', { class: 'num' }, text), side ? h('span', { class: 'num' }, side) : null) : null,
      show.legs && legs.length ? h('div', { class: 'cn-legs', role: 'img', 'aria-label': legsText }, legs.map((l) =>
        h('div', { class: l.finished ? 'done' : l.now ? 'now' : '', style: { flexGrow: Math.max(1, l.goal) } },
          h('u', { style: { transform: `scaleX(${share(l)})` } }), h('span', { class: 'num' }, `${l.goal} min`)))) : null);
    return { el, update() {} };
  },

  sceneHead(data) {
    const { close, progress, intro } = data.parts, line = way();
    progress.classList.add('sr-only');
    const el = h('div', { class: 'topbar story-head cn-scene' }, close, progress,
      h('span', { class: 'cn-subject', lang: 'de', ...hidden }, data.subject?.name || ''), intro, line.el);
    const update = ({ steps, at, part }) => line.set(steps, at, part);
    update(data);
    return { el, update };
  },

  maturaHead(data) {
    const big = h('p', { class: 'cn-big' }), lead = h('span'), rest = h('span');
    const el = h('header', { class: 'cn-count on-head' }, data.parts.bar, big);
    const update = ({ next }) => {
      const [, a, b, c] = next?.line.match(/^(Next exam(?: in)?) ([^(]+)(\(.*\))?$/) || [];
      big.hidden = !b;
      el.classList.toggle('counts', !!b);
      if (b) { lead.textContent = a; rest.textContent = c || ''; big.replaceChildren(lead, ' ', h('b', { class: 'num' }, b.trim()), ' ', rest); }
    };
    update(data);
    return { el, update };
  },

  editHead(data) {
    const goal = h('b', { class: 'cn-goal num' }), left = h('span', { class: 'muted num' }), fixed = h('b', { class: 'num' }), vary = h('b', { class: 'num' });
    const a = h('i'), b = h('i', { class: 'vary' });
    let note = null;
    const card = h('section', { class: 'card cn-edit', hidden: true },
      h('div', { class: 'muted' }, 'Today'), h('div', { class: 'row spread' }, goal, left),
      h('div', { class: 'cn-split', ...hidden }, a, b),
      h('div', { class: 'cn-key' },
        h('div', null, fixed, h('div', { class: 'small muted' }, 'Fixed: stories, exercises, exams')),
        h('div', { class: 'vary' }, vary, h('div', { class: 'small muted' }, 'Varies: practice, repetition, questions'))));
    const el = h('div', { class: 'cn-edit-head' }, data.parts.bar, card);
    const update = (d) => {
      card.hidden = d.state !== 'ready';
      if (card.hidden) return;
      goal.textContent = d.goalText; left.textContent = d.leftText;
      fixed.textContent = d.fixedText; vary.textContent = d.varyText;
      a.style.flexGrow = d.fixed; b.style.flexGrow = d.vary;
      if (d.parts.note !== note) { note?.remove(); note = d.parts.note; if (note) card.append(note); }
    };
    update(data);
    return { el, update };
  },
};
