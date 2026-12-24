// Measures study time: only while the page is visible and somebody is using it. A phone put away doesn't study.
//   const timer = activeTimer(); … logActivity({ ms: timer.ms() }); timer.stop();
const IDLE = 3 * 60 * 1000; // reading a long scene without touching the screen still counts, for this long
const EVENTS = ['pointerdown', 'keydown', 'scroll', 'input', 'touchmove'];

export function activeTimer(start = 0) {
  let sum = start, seen = Date.now(), last = document.hidden ? 0 : Date.now(); // last = up to when time is already counted; 0 = paused
  const settle = () => {
    if (!last) return;
    const now = Math.min(Date.now(), seen + IDLE);
    if (now > last) sum += now - last;
    last = Date.now();
  };
  const touch = () => { settle(); seen = Date.now(); if (!document.hidden) last = seen; };
  const vis = () => { if (document.hidden) { settle(); last = 0; } else { seen = last = Date.now(); } };
  EVENTS.forEach((e) => window.addEventListener(e, touch, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', vis);
  return {
    ms: () => { settle(); return Math.round(sum); },
    reset: () => { sum = 0; seen = Date.now(); last = document.hidden ? 0 : seen; },
    stop: () => { EVENTS.forEach((e) => window.removeEventListener(e, touch, { capture: true })); document.removeEventListener('visibilitychange', vis); },
  };
}
