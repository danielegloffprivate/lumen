// Lamplight: a dark room and one lamp on a rail. The lamp's place on the rail is the progress; its light lies on one tile,
// the thing to do now. Everything drawn here is decoration: words, buttons and their order come from the app.
import { h } from '../../js/core/ui.js';

export const files = ['beam.webp'];

const LAMP = `<div class="lp-beam"></div><svg class="lp-lamp" viewBox="0 0 60 60"><defs>
  <linearGradient id="lamplight-metal" x1="0" x2="1"><stop offset="0" stop-color="#c08e9c"/><stop offset=".35" stop-color="#855e76"/><stop offset="1" stop-color="#4c3146"/></linearGradient>
  <radialGradient id="lamplight-halo"><stop offset="0" stop-color="#ffe3cf" stop-opacity=".75"/><stop offset=".4" stop-color="#ffcdb6" stop-opacity=".26"/><stop offset="1" stop-color="#ffc0ac" stop-opacity="0"/></radialGradient></defs>
  <circle cx="30" cy="42" r="34" fill="url(#lamplight-halo)"/><path d="M24 11h12l12 27H12z" fill="url(#lamplight-metal)"/><path d="M12 38h36v3.500H12z" fill="#fff4e8"/></svg>
  <svg class="lp-mount" viewBox="0 0 60 60"><path d="M21 0h18v6H21zM28 6h4v7h-4z" fill="#a57a92"/></svg>`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = (scope, css) => [...scope.querySelectorAll(css)].filter((e) => e.offsetWidth && (!e.checkVisibility || e.checkVisibility())); // not what a closed panel holds
const bare = (cls) => (cls || '').split(/\s+/).filter((c) => c && !/^(lp-lit|lp-paper|on-lit|live|press|glow|shake|pop|more-[lr])$/.test(c)).join(' ');

/**
 * One lamp. host: the element that holds the rail, position relative or sticky. at(share): its place on the rail, 0 to 1.
 * find(scope): { stops, mode }. mode "first": the first tile keeps the light as long as it can be seen.
 *                                "read": the light goes along with the reading. A tap brings it to a tile in both.
 * Positions are measured when something changes, never while scrolling.
 */
function lampOn(host, rail, find, { scale = 1 } = {}) {
  const rig = h('div', { class: 'lp-rig', 'aria-hidden': 'true' });
  rig.innerHTML = LAMP;
  host.append(rig);
  const [beam, lamp, mount] = rig.children;
  let share = 0, scope = null, lit = null, stops = [], mode = 'first', tapped = null, geo = null, planned = 0, again = 0, settle = 0;

  const plan = () => { planned ||= requestAnimationFrame(() => { planned = 0; measure(); }); };
  const sizes = new ResizeObserver(() => {
    if (!host.isConnected) return stop();
    if (!scope) start();
    return plan();
  });
  const changes = new MutationObserver((list) => {
    if (list.some((m) => !host.contains(m.target) && (m.type === 'childList' || m.attributeName !== 'class' || bare(m.oldValue) !== bare(m.target.className?.baseVal ?? m.target.className)))) {
      plan();
      clearTimeout(again); again = setTimeout(plan, 420); // after things have faded in
    }
  });
  function start() {
    scope = host.closest('.screen') || host.parentElement;
    sizes.observe(scope);
    changes.observe(scope, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'open', 'hidden'] });
    scope.addEventListener('click', tap);
    addEventListener('scroll', draw, { passive: true });
    addEventListener('resize', plan);
  }
  function stop() {
    sizes.disconnect(); changes.disconnect();
    removeEventListener('scroll', draw); removeEventListener('resize', plan);
    clearTimeout(again); clearTimeout(settle);
  }
  const tap = (e) => {
    const s = stops.find((x) => x.el.contains(e.target));
    if (s) { tapped = { el: s.el, at: scrollY }; draw(); }
  };

  function measure() {
    if (!scope || !host.isConnected || !rail.offsetWidth) return;
    const y = scrollY, a = host.getBoundingClientRect(), r = rail.getBoundingClientRect();
    const found = find(scope);
    mode = found.mode || 'first';
    stops = found.stops.map((el) => { const b = el.getBoundingClientRect(); return { el, plain: found.plain, top: b.top + y, bottom: b.bottom + y, x: b.left - a.left + b.width / 2, w: b.width }; });
    const room = 17 * scale;
    geo = {
      x: Math.max(r.left - a.left + room, Math.min(r.right - a.left - room, r.left - a.left + r.width * share)), y: r.top - a.top,
      top: a.top + (host.classList.contains('lp-sticky') ? 0 : y), sticky: host.classList.contains('lp-sticky'),
      high: innerHeight, page: document.documentElement.scrollHeight, foot: host.classList.contains('lp-sticky') ? a.bottom : 0,
    };
    draw();
  }

  function choose() {
    const from = scrollY, to = from + geo.high;
    if (tapped && (Math.abs(from - tapped.at) > 90 || !tapped.el.isConnected)) tapped = null;
    const own = stops.find((s) => s.el === tapped?.el || (/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName) && s.el.contains(document.activeElement)));
    if (own) return own;
    if (mode === 'read') {
      if (from > 40 && to > geo.page - 40) return stops.at(-1);
      if (from <= 40) return stops[0]; // a drawing after a short text would take the light from the text
      return stops.findLast((s) => s.top < from + geo.high * 0.5) || stops[0];
    }
    const [first] = stops;
    if (!first || (first.bottom > from + geo.foot + 90 && first.top < to - 40) || first.top > to) return first;
    return stops.find((s) => s.top > from + geo.foot + 8 && s.top < to - 60) || stops.findLast((s) => s.top < to) || first;
  }

  function draw() {
    if (!host.isConnected) return stop();
    if (!geo) return undefined;
    const s = choose(), moved = s?.el !== lit;
    if (moved) {
      if (lit) { lit.classList.remove('on-lit', 'lp-lit', 'lp-paper'); if (lit.isConnected && s) dim(lit, 0.6); }
      const first = !lit;
      lit = s?.el || null;
      if (first) mount.getBoundingClientRect(); // the first place is taken at once, without a journey
      else { rig.classList.add('lp-moving'); clearTimeout(settle); settle = setTimeout(() => rig.classList.remove('lp-moving'), 640); }
      if (lit && !s.plain) { dim(lit, 0.45); }
    }
    // Set again each time: the app may have written the classes anew.
    if (lit && !s.plain) lit.classList.add(...(lit.matches('.btn') ? ['lp-paper'] : ['on-lit', 'lp-lit']));
    mount.style.transform = `translate3d(${geo.x}px,${geo.y}px,0) scale(${scale})`;
    if (!s) { lamp.style.transform = mount.style.transform; beam.style.opacity = 0; return undefined; }
    const py = geo.y + 8 * scale, dx = s.x - geo.x, dy = s.top - geo.top - (geo.sticky ? scrollY : 0) - py;
    const turn = Math.max(-29, Math.min(29, Math.atan2(dx, Math.max(dy, 60) + 70) * 51.6)) / 57.3;
    const ox = Math.sin(turn) * 28 * scale, oy = Math.cos(turn) * 26 * scale, far = Math.max(0, dy - oy + 1);
    lamp.style.transform = `translate3d(${geo.x}px,${geo.y}px,0) scale(${scale}) rotate(${-turn}rad)`;
    beam.style.transform = `matrix(${s.w / 360},0,${(dx - ox) / 600},${Math.max(0.02, far / 600)},${geo.x + ox},${py + oy})`;
    beam.style.opacity = Math.min(1, far / 40) * (1 - 0.45 * Math.min(1, Math.max(0, far - 110) / 220));
    return undefined;
  }
  const dim = (el, from) => { if (!calm()) el.animate?.([{ opacity: from }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }); };

  sizes.observe(host);
  return { at(x) { share = Math.max(0, Math.min(1, x || 0)); plan(); }, plan };
}

/** The rail: one piece per step. state(k): how much of it is done, 0 to 1, or a class. */
const railOf = () => h('div', { class: 'lp-rail', 'aria-hidden': 'true' });
function pieces(rail, list) {
  if (rail.childElementCount !== list.length) rail.replaceChildren(...list.map(() => h('i', null, h('b'))));
  list.forEach((p, k) => {
    const i = rail.children[k];
    i.className = p.cls || '';
    i.style.flexGrow = p.grow || 1;
    i.firstChild.style.transform = `scaleX(${Math.max(0, Math.min(1, p.done || 0))})`;
  });
}
/** Where the lamp hangs in a day: past the finished legs and into the one you are in. */
const dayShare = (d) => {
  const sum = d.legs.reduce((s, l) => s + Math.max(1, l.goal), 0);
  return d.over || !sum ? 1 : d.legs.reduce((s, l) => s + Math.min(Math.max(1, l.goal), l.done), 0) / sum;
};
const dayPieces = (d) => d.legs.map((l) => ({ grow: Math.max(1, l.goal), done: l.finished ? 1 : l.done / Math.max(1, l.goal) }));

export default {
  homeTop(data) {
    const { menu, hello, where, button, today, ...rest } = data.parts;
    const rail = railOf(), stage = h('div', { class: 'lp-stage' }, rail);
    const el = h('div', { class: 'lp-home' }, h('div', { class: 'topbar' }, menu, hello), where, today, stage, button, Object.values(rest));
    const lamp = lampOn(stage, rail, () => ({ stops: [button], plain: true }), { scale: 1.3 });
    const update = ({ state, step, day }) => {
      const real = day?.legs.length && !['no-blocks', 'offline'].includes(state);
      pieces(rail, real ? dayPieces(day) : [{}]);
      lamp.at(real ? dayShare(day) : 0.14);
      const long = (step?.title || '').length;
      button.dataset.size = long > 64 ? 's' : long > 30 ? 'm' : 'l';
    };
    update(data);
    return { el, update };
  },

  dayLine({ show, text, side, ...d }) {
    const rail = show.legs && d.legs.length ? railOf() : null;
    const el = h('div', { class: 'lp-day' },
      show.line ? h('p', { class: 'today-line' }, h('b', { class: 'num' }, text), side ? h('span', { class: 'num' }, side) : null) : null);
    if (!rail) return { el, update() {} };
    pieces(rail, dayPieces(d));
    const stage = h('div', { class: 'lp-stage small', role: 'img', 'aria-label': d.legsText }, rail);
    el.append(stage);
    // On Home the bigger lamp above the button takes its place (look.css hides this one).
    lampOn(stage, rail, (scope) => ({ stops: all(scope, '.btn-main, .btn.primary, .quiet-row .btn').slice(0, 1) }), { scale: 0.8 }).at(dayShare(d));
    return { el, update() {} };
  },

  sceneHead(data) {
    const { close, progress, intro } = data.parts, rail = railOf(), text = h('span', { class: 'lp-text', 'aria-hidden': 'true' });
    progress.classList.add('sr-only');
    const el = h('div', { class: 'topbar story-head lp-head lp-sticky' }, close, progress, text, intro, rail);
    const lamp = lampOn(el, rail, (scope) => {
      const read = all(scope, '.story-part, .story-part ~ :is(.figure, .drawing-slot) , .stack:has(> :is(.question, .task-text))');
      if (read.length) return { stops: read, mode: 'read' };
      return { stops: all(scope, '.intro-screen > .narration, .stack > .card, .btn.primary').slice(0, 1) };
    }, { scale: 0.92 });
    const update = ({ at, part, steps, text: said }) => {
      text.textContent = said;
      pieces(rail, Array.from({ length: steps }, (_, k) => ({ done: k < at ? 1 : 0, cls: k === at ? 'now' : '' })));
      lamp.at((at + 0.5 * part + 0.25) / steps);
    };
    update(data);
    return { el, update };
  },

  sceneTitle({ parts }) {
    parts.kicker.classList.add('sr-only'); // the head says it, and stays in view
    return { el: h('div', { class: 'stack scene-title' }, parts.kicker, parts.heading), update() {} };
  },

  examHead(data) {
    const { close, title, sub, right } = data.parts, rail = railOf(), stage = h('div', { class: 'lp-stage exam-line' }, rail);
    const el = h('div', { class: 'lp-exam' }, h('div', { class: 'topbar' }, close, h('div', { class: 'grow exam-title' }, title, sub), right), stage);
    const lamp = lampOn(stage, rail, (scope) => {
      const ask = all(scope, '.exam-ask'), picked = all(scope, '.exam-ask ~ .options > .picked');
      return { stops: [...picked, ...ask, ...(ask.length ? [] : all(scope, '.exam-todo .list-row, .btn.primary').slice(0, 1))] };
    });
    const update = ({ states, at }) => {
      pieces(rail, states.length ? states.map((s, k) => ({ done: s === 'ok' ? 1 : 0, cls: k === at ? 'now' : s === 'ok' ? '' : 'open' })) : [{}]);
      lamp.at(at < 0 ? 0.12 : (at + 0.5) / states.length);
    };
    update(data);
    return { el, update };
  },

  roundHead({ i, n, done, text, unit, parts }) {
    const rail = railOf(), many = n > 30;
    pieces(rail, many ? [{ done: done / n }] : Array.from({ length: n }, (_, k) => ({ done: k < done ? 1 : 0, cls: k === i ? 'now' : '' })));
    const el = h('div', { class: 'progress-steps lp-round' }, h('div', { class: 'lp-stage small' }, rail), parts.extra || null,
      h('span', { class: 'num' }, h('span', { class: 'sr-only' }, `${unit} `), text));
    lampOn(el.firstChild, rail, (scope) => ({ stops: all(scope, '.stack:has(> :is(.question, .task-text)), .tf-statement, .gap-sentence, .ex-goal, .flash').slice(0, 1) }), { scale: 0.7 }).at((i + 0.5) / n);
    return { el, update() {} };
  },

  maturaHead(data) {
    const rail = railOf(), dates = h('div', { class: 'lp-dates', 'aria-hidden': 'true' }), stage = h('div', { class: 'lp-stage' }, dates, rail);
    const next = h('div', { class: 'lp-next', hidden: true }), el = h('div', { class: 'lp-matura' }, data.parts.bar, stage, next);
    const lamp = lampOn(stage, rail, (scope) => ({ stops: all(scope, '.lp-next, .empty, .subject-row, .page-links a, .panel:not([open])') }));
    const update = ({ next: n, dates: list }) => {
      const ahead = [...new Map(list.filter((x) => x && !x.over).map((x) => [x.iso, x])).values()].sort((a, b) => a.days - b.days), last = Math.max(1, ahead.at(-1)?.days || 1);
      let from = 0;
      pieces(rail, ahead.length ? ahead.map((x) => { const grow = Math.max(0.06, (x.days - from) / last); from = x.days; return { grow }; }) : [{}]);
      const near = ahead.length > 1 && ahead[0].days / last > 0.7 || ahead[0]?.days / last < 0.35; // no room for two dates
      dates.replaceChildren(...(near ? ahead.slice(-1) : ahead).map((x) => h('span', { style: { left: `${(x.days / last) * 100}%` } }, x.text)));
      next.hidden = !n;
      if (n) next.replaceChildren(h('b', null, n.line), h('span', null, n.text));
      lamp.at(0);
    };
    update(data);
    return { el, update };
  },

  editHead(data) {
    const rail = railOf(), stage = h('div', { class: 'lp-stage' }, rail), said = h('div', { class: 'lp-goal' }), key = h('div', { class: 'lp-split' });
    const el = h('div', { class: 'lp-edit' }, data.parts.bar, said, stage, key);
    const lamp = lampOn(stage, rail, (scope) => ({ stops: all(scope, '.plan-active, .empty, .plan-choice, .plan-block, .plan-subject:not([open]), .panel:not([open])') }));
    let note = null;
    const update = (d) => {
      const ready = d.state === 'ready';
      said.hidden = key.hidden = !ready;
      pieces(rail, ready ? [{ grow: Math.max(1, d.fixed) }, { grow: Math.max(1, d.vary), cls: 'vary' }] : [{}]);
      if (ready) {
        said.replaceChildren(h('span', { class: 'muted' }, 'Today'), h('b', { class: 'num' }, d.goalText), d.leftText ? h('span', { class: 'muted num' }, d.leftText) : '');
        const part = (time, text) => h('div', null, h('b', { class: 'num' }, time), h('span', null, text));
        key.replaceChildren(part(d.fixedText, 'Fixed: stories, exercises, exams'), part(d.varyText, 'Varies: practice, repetition, questions'));
        key.style.gridTemplateColumns = `minmax(7.5rem, ${Math.max(1, d.fixed)}fr) minmax(7.5rem, ${Math.max(1, d.vary)}fr)`;
      }
      if (d.parts.note && d.parts.note !== note) { if (note?.isConnected) note.replaceWith(d.parts.note); else el.append(d.parts.note); note = d.parts.note; }
      lamp.at(0);
    };
    update(data);
    return { el, update };
  },
};
