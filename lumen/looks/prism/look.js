// Prism: white light, cut at one angle (8 degrees), and the subject you are in floods the screen.
// The parts this look draws itself: { slot(data) { return { el, update(data) {} }; } }. See references/looks.md.
import { h } from '../../js/core/ui.js';

/** Wide, heavy titles: as large as the longest word and the whole length allow. In vw; look.css sets the limits in rem. */
function fit(el, text) {
  const plain = String(text || '').replace(/\$[^$]*\$/g, 'xxxx').replace(/\*\*/g, '');
  const word = Math.max(1, ...plain.split(/[\s–-]+/).map((w) => w.length)), n = plain.length;
  el.style.setProperty('--fit', `${Math.min(n > 78 ? 6.2 : n > 56 ? 7 : n > 34 ? 8.2 : 10.8, 112 / word).toFixed(2)}vw`);
  el.style.setProperty('--hyphens', word > 21 ? 'auto' : 'manual'); // only words that would not fit on a line
}

const P = 'http://www.w3.org/2000/svg';
const TOP = 23, BEAM = 54; // where the beam meets the rays, in % of their height
/** One ray per leg: narrow at the beam, wide at the edge; full colour as far as it is done. */
function rays(legs) {
  const svg = document.createElementNS(P, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const sum = legs.reduce((a, l) => a + Math.max(1, l.goal), 0);
  const add = (cls, a, b, to) => {
    const at = (f, x) => { const l = TOP + BEAM * f; return (l + (100 * f - l) * x).toFixed(2); };
    const lean = (f) => (3 * (0.5 - f) + 1.5).toFixed(2);
    const p = document.createElementNS(P, 'path');
    p.setAttribute('d', `M${lean(a)} ${at(a, 0)}L${100 * to} ${at(a, to)}V${at(b, to)}L${lean(b)} ${at(b, 0)}z`);
    p.setAttribute('class', cls);
    svg.append(p);
  };
  let a = 0;
  legs.forEach((l, k) => {
    const b = a + Math.max(1, l.goal) / sum, done = l.finished ? 1 : Math.min(1, l.done / Math.max(1, l.goal));
    add(`ray t${k % 3}`, a, b, 1);
    if (done > 0.02) add('ray lit', a, b, Math.max(0.07, done));
    a = b;
  });
  return svg;
}

export default {
  homeTop(data) {
    const { menu, hello, where, button, today, safety, ...rest } = data.parts;
    const flood = h('div', { class: 'px-flood' }, button);
    const el = h('div', { class: 'px-home' }, h('div', { class: 'topbar' }, menu), hello, where, flood, today,
      h('div', { class: 'px-foot' }, Object.values(rest)), safety);
    const update = () => { fit(flood, button.querySelector('b')?.textContent); };
    update();
    return { el, update };
  },

  /** The beam carries the time that is left; behind the cut it splits into the legs. */
  dayLine({ show, text, side, legs, legsText }) {
    const split = show.legs && legs.length;
    const el = h('div', { class: `px-day ${show.line ? '' : 'bare'}` },
      show.line ? h('p', { class: 'today-line px-beam' }, h('b', { class: 'num' }, text), side ? h('span', { class: 'num' }, side) : null)
        : split ? h('i', { class: 'px-beam', 'aria-hidden': 'true' }) : null,
      split ? h('div', { class: 'px-rays', role: 'img', 'aria-label': legsText }, rays(legs)) : null);
    return { el, update() {} };
  },

  sceneHead: ({ parts }) => ({
    el: h('div', { class: 'topbar story-head on-head' }, parts.close, h('div', { class: 'grow' }, parts.progress), parts.intro), update() {},
  }),

  sceneTitle({ parts }) {
    const el = h('div', { class: 'stack scene-title on-head px-title' }, parts.kicker, parts.heading);
    fit(el, parts.heading?.querySelector('.katex') ? 'x'.repeat(16) : parts.heading?.textContent);
    return { el, update() {} };
  },

  examHead(data) {
    const { close, title, sub, right } = data.parts;
    const line = h('div', { class: 'exam-line' });
    const el = h('div', { class: 'px-exam on-head' }, h('div', { class: 'topbar' }, close, h('div', { class: 'grow exam-title' }, title, sub), right), line);
    const update = ({ states, at }) => {
      line.replaceChildren(...(states.length ? [h('div', { class: 'dots exam-pips', 'aria-hidden': 'true' },
        states.map((s, k) => h('i', { class: `${s === 'ok' ? 'on' : ''} ${k === at ? 'cur' : ''}` })))] : []));
    };
    update(data);
    return { el, update };
  },

  maturaHead(data) {
    const next = h('p', { class: 'px-next', hidden: true });
    const el = h('div', null, data.parts.bar, next);
    const update = (d) => { next.hidden = !d.next; next.textContent = d.next?.line || ''; };
    update(data);
    return { el, update };
  },

  /** Fixed is black. What varies is still white light. */
  editHead(data) {
    const top = h('section', { class: 'plan-top', hidden: true });
    const el = h('div', null, data.parts.bar, top);
    const update = (d) => {
      top.hidden = d.state !== 'ready';
      if (top.hidden) return;
      const share = Math.max(0.36, Math.min(0.64, d.fixed / Math.max(1, d.goal)));
      const part = (cls, min, text) => h('div', { class: cls }, h('b', { class: 'num' }, min), h('span', { class: 'small' }, text));
      top.replaceChildren(...[
        h('div', { class: 'small muted' }, 'Today'),
        h('div', { class: 'plan-goal num' }, d.goalText),
        d.leftText ? h('div', { class: 'small muted' }, d.leftText) : null,
        h('div', { class: 'px-split', style: `--share:${share.toFixed(3)}` },
          part('fix', d.fixedText, 'Fixed: stories, exercises, exams'), part('var', d.varyText, 'Varies: practice, repetition, questions')),
        d.parts.note].filter(Boolean));
    };
    update(data);
    return { el, update };
  },
};
