// Small touches that need a little script: the pill that glides between tabs, scroll edges that fade
// while there is more to see, and the "hold to confirm" button. Everything else is plain CSS.
import { h } from './ui.js';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    Object.assign(thumb.style, { left: `${to.left}px`, width: `${to.width}px` });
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
  return () => place(false);
}

export function setupMotion() {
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
