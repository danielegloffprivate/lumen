// Small touches that need a little script: the pill that glides between tabs, scroll edges that fade
// while there is more to see, everything that answers a press, and the "hold to confirm" button. The rest is plain CSS.
import { h } from './ui.js';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Scrolls something into view: smoothly, or at once when motion is reduced. Use this instead of scrollIntoView({ behavior: 'smooth' }). */
export const reveal = (el, block = 'center') => el?.scrollIntoView({ block, behavior: calm() ? 'auto' : 'smooth' });
const SCROLLERS = '.seg, .math-display, .math-preview';

/** Fades the side of a sideways scroller that still hides something. */
function edges(el) {
  const max = el.scrollWidth - el.clientWidth;
  el.classList.toggle('more-l', max > 2 && el.scrollLeft > 2);
  el.classList.toggle('more-r', max > 2 && el.scrollLeft < max - 2);
}

let last = { key: '', at: 0, box: null, scroll: 0 }; // tabs that reload their screen glide on from the old spot
function tabs(seg) {
  const thumb = h('span', { class: 'seg-thumb', 'aria-hidden': 'true' });
  seg.prepend(thumb);
  seg.classList.add('glides');
  const key = [...seg.querySelectorAll('button')].map((b) => b.textContent.replace(/\d+/g, '')).join('|');
  let from = last.key === key && Date.now() - last.at < 4000 ? last.box : null;
  if (from) seg.scrollLeft = last.scroll;

  const place = (glide) => {
    const on = seg.querySelector('button.on');
    if (!on?.offsetWidth) return;
    const to = { left: on.offsetLeft, width: on.offsetWidth };
    // Tabs may stand in two rows, so the pill also knows its row.
    Object.assign(thumb.style, { left: `${to.left}px`, width: `${to.width}px`, top: `${on.offsetTop}px`, height: `${on.offsetHeight}px` });
    if (glide && from && from.left !== to.left && !calm()) {
      const left = Math.min(from.left, to.left);
      const span = Math.max(from.left + from.width, to.left + to.width) - left;
      const px = (b) => ({ left: `${b.left}px`, width: `${b.width}px` });
      // The front edge arrives first, the back edge catches up.
      thumb.animate([{ ...px(from), easing: 'ease-out' }, { ...px({ left, width: span * 0.94 + 0.06 * to.width }), offset: 0.4, easing: 'cubic-bezier(.22,1,.36,1)' }, px(to)], { duration: 380 });
    }
    from = to;
    // Keep the chosen tab in view.
    const min = on.offsetLeft + on.offsetWidth - seg.clientWidth + 28, max = on.offsetLeft - 28;
    const x = seg.scrollLeft < min ? min : seg.scrollLeft > max ? max : null;
    if (x != null && seg.scrollWidth > seg.clientWidth) seg.scrollTo({ left: x, behavior: glide && !calm() ? 'smooth' : 'auto' });
    last = { key, at: last.at, box: to, scroll: seg.scrollLeft };
  };
  seg.addEventListener('click', () => { last = { ...last, key, at: Date.now(), scroll: seg.scrollLeft }; }, true);
  new MutationObserver(() => place(true)).observe(seg, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true });
  place(true);
  // A button can change its width later (a number arrives, a font loads): watch them too, not only the bar.
  const widths = new ResizeObserver(() => place(false));
  seg.querySelectorAll('button').forEach((b) => widths.observe(b));
  return () => place(false);
}

export function setupMotion() {
  setupPress();
  const seen = new WeakSet();
  const resized = new WeakMap();
  const sizes = new ResizeObserver((list) => list.forEach(({ target }) => { resized.get(target)?.(); edges(target); }));
  const scan = (root) => {
    if (root.nodeType !== 1) return;
    for (const el of [...(root.matches(SCROLLERS) ? [root] : []), ...root.querySelectorAll(SCROLLERS)]) {
      if (seen.has(el)) { sizes.observe(el); continue; }
      seen.add(el);
      if (el.classList.contains('seg')) resized.set(el, tabs(el));
      el.addEventListener('scroll', () => edges(el), { passive: true });
      sizes.observe(el);
    }
  };
  new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(scan))).observe(document.getElementById('app'), { childList: true, subtree: true });
}

/* ---- Press: the tile dips towards the finger, lights up there, and springs back ---- */
const TILES = '.btn, .iconbtn, .intro-btn, .pill, .option, .slot, .tile, .math-key, .mega-btn, .add-btn, .list-row, .rank, .stat, .card, .panel, .flash, .drop, .steps > li';
// Everything else that can be tapped lights up under the finger but stays flat (menu entries, tabs, links, keys).
const FLAT = 'a[href], button, summary, [role="button"]';
const HEADS = '.panel > summary, details.card > summary, .flash button'; // here the whole tile answers
const QUIET = 'input, textarea, select, label:not(.drop), .math-display, .more-menu, .figure';
/** What answers a press at this spot: { el, flat }, or null. */
function target(t) {
  let el = t.closest?.(`${TILES}, ${FLAT}`);
  if (el?.matches(HEADS)) el = el.parentElement.closest(TILES);
  if (!el || !(el instanceof HTMLElement) || el.disabled || el.matches('.locked, .progress')) return null;
  const quiet = t.closest(QUIET);
  if (quiet && el !== quiet && el.contains(quiet)) return null;
  return { el, flat: !el.matches(TILES) || !!el.closest('.more-menu') };
}
let down = null, pressedAt = 0;

function dip(p) {
  const { el, x, y, flat } = p;
  const r = el.getBoundingClientRect();
  const long = Math.max(r.width, r.height, 1);
  const fx = (x - r.left) / r.width, fy = (y - r.top) / r.height; // where on the tile, 0 to 1
  // Big tiles move as many pixels as small ones, not as many percent.
  const tilt = Math.min(7, 1400 / long);
  const set = (k, v) => el.style.setProperty(k, v);
  set('--x', `${(fx * 100).toFixed(1)}%`); set('--y', `${(fy * 100).toFixed(1)}%`);
  set('--rx', `${((0.5 - fy) * tilt * Math.min(1, (r.height / r.width) * 1.6)).toFixed(2)}deg`);
  set('--ry', `${((fx - 0.5) * tilt).toFixed(2)}deg`);
  set('--s', String(1 - Math.min(0.07, 11 / long)));
  clearTimeout(el.liveTimer);
  el.classList.add(flat ? 'glow' : 'live');
  el.offsetWidth; // start from rest, so the way down is animated too
  el.classList.add('press');
  p.at = pressedAt = performance.now();
}
function rise(p, tapped) {
  clearTimeout(p.wait);
  if (!p.at) { if (!tapped) return; dip(p); } // a very quick tap still shows
  const { el } = p;
  el.liveTimer = setTimeout(() => {
    el.classList.remove('press');
    el.liveTimer = setTimeout(() => el.classList.remove('live', 'glow'), 700);
  }, Math.max(0, 130 - (performance.now() - p.at)));
}
function setupPress() {
  const end = (tapped) => () => { if (down) rise(down, tapped); down = null; };
  document.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button) return;
    end(false)();
    const hit = target(e.target);
    if (!hit) return;
    const p = { ...hit, x: e.clientX, y: e.clientY, at: 0 };
    // A finger may be about to scroll: wait a blink before reacting.
    p.wait = setTimeout(() => dip(p), e.pointerType === 'touch' ? 45 : 0);
    down = p;
  }, { passive: true });
  document.addEventListener('pointerup', end(true), { passive: true });
  document.addEventListener('pointercancel', end(false), { passive: true });
}
/** A quick tap on something that leads elsewhere: how long the press should still be seen (ms) before the screen changes. */
export const pressLeft = (el) => (el.classList.contains('press') ? Math.max(0, 110 - (performance.now() - pressedAt)) : 0);

const HOLD = 850;
/** A button you have to hold. Letting go early drains it. With a keyboard or VoiceOver: press twice. */
export function holdButton(label, done) {
  const fill = h('i', { class: 'hold-fill', 'aria-hidden': 'true' });
  const text = h('span', null, `Hold to ${label.toLowerCase()}`);
  const btn = h('button', { class: 'btn danger block hold', type: 'button' }, fill, text);
  const run = fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: HOLD, fill: 'both' });
  run.pause();
  let holding = false, armed = false, finished = false;
  run.onfinish = () => { if (holding && !finished) { finished = true; done(); } };
  const start = (e) => { if (e.button) return; holding = true; btn.setPointerCapture?.(e.pointerId); run.playbackRate = 1; run.play(); };
  const stop = () => { if (!holding || finished) return; holding = false; if (run.currentTime > 0) { run.playbackRate = -2.5; run.play(); } };
  btn.addEventListener('pointerdown', start);
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) btn.addEventListener(ev, stop);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
  btn.addEventListener('keydown', (e) => { if (e.repeat) e.preventDefault(); });
  btn.addEventListener('click', (e) => {
    if (e.detail !== 0 || finished) return; // a finger or mouse has to hold
    if (armed) { finished = true; done(); } else { armed = true; text.textContent = `Press again to ${label.toLowerCase()}`; }
  });
  return btn;
}
