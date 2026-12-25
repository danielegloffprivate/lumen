// The parts Trail draws itself: the signpost on Home, the ridge over a scene and an exam, the way to the exams in Matura.
// A ridge (profile.svg) always means "how far along". See references/looks.md.
import { h } from '../../js/core/ui.js';
import { icon } from '../../js/core/icons.js';

export const files = ['map.webp', 'lines.webp', 'shadow.webp', 'profile.svg'];

// The height of profile.svg (390 × 92) in 48 steps from left to right.
const RIDGE = [51, 51, 50, 48, 42, 40, 41, 44, 46, 45, 42, 36, 33, 32, 34, 32, 32, 32, 29, 32, 33, 35, 42, 43, 42, 43, 42, 40, 37, 30, 24, 19, 16, 13, 8, 3, 6, 7, 6, 3, 6, 8, 9, 7, 5, 5, 4, 8, 11];
/** How far below the top the ridge is at x (0 to 1), in percent. */
function ridgeAt(x) {
  const k = Math.max(0, Math.min(1, x)) * 48, a = Math.min(47, Math.floor(k));
  return ((RIDGE[a] + (RIDGE[a + 1] - RIDGE[a]) * (k - a)) / 92) * 100;
}
const hidden = { 'aria-hidden': 'true' };
const put = (el, x) => { el.style.left = `${(x * 100).toFixed(2)}%`; el.style.top = `${ridgeAt(x).toFixed(1)}%`; return el; };
const spot = () => h('i', { class: 'tr-spot' });
const svg = (box, cls) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  el.setAttribute('class', cls);
  if (box) { el.setAttribute('viewBox', box); el.setAttribute('preserveAspectRatio', 'none'); }
  return el;
};

/* ---- Home: a signpost before the map; below it the day as a ridge ---- */
const POST = 0.128; // where on the ridge the post stands: the start of the day
const onDay = (share) => POST + (0.965 - POST) * share;
const SUMMIT = { x: 97, y: 174, w: 390, h: 844 }; // in map.webp, x from the middle

function homeTop(data) {
  const { menu, hello, where, button, ...rest } = data.parts;
  const route = svg('', 'tr-route'), map = h('div', { class: 'tr-map', ...hidden }, route);
  const post = h('div', { class: 'tr-post' }, button);
  const walked = h('i', { class: 'tr-walked' }), marks = h('div', { class: 'tr-marks' }), here = spot();
  const ridge = h('div', { class: 'tr-ridge', ...hidden }, walked, marks, here);
  const el = h('div', { class: 'tr-home' }, map, h('div', { class: 'topbar' }, menu), hello, where, post, h('div', { class: 'tr-foot on-head' }, ridge, Object.values(rest)));

  // The way from the post to the summit, behind the sign. Only where there is room for it.
  let before = '';
  function draw() {
    if (!el.isConnected) return;
    const box = map.getBoundingClientRect(), sign = button.getBoundingClientRect(), low = ridge.getBoundingClientRect();
    const key = [box.width, box.height, sign.top - box.top, sign.height, low.top - box.top].map(Math.round).join();
    if (key === before || !box.width) return;
    before = key;
    const s = Math.max(box.width / SUMMIT.w, box.height / SUMMIT.h), W = low.width, x0 = low.left - box.left;
    const top = [box.width / 2 + SUMMIT.x * s, SUMMIT.y * s];
    const foot = [x0 + W * POST, low.top - box.top + 0.92 * ridgeAt(POST)], from = sign.top - box.top, to = sign.bottom - box.top;
    const room = from - top[1];
    if (room < 34 || low.height < 1) { route.replaceChildren(); return; }
    const right = x0 + W * 0.94, points = [foot, [x0 + W * 0.36, foot[1] - 24], [x0 + W * 0.68, to + 22], [right - 26, to - 16], [right - 60, from + 20],
      ...(room > 90 ? [[x0 + W * 0.7, from - 14], [right - 24, from - 34], [(top[0] + right) / 2, from - room * 0.55]] : []), top];
    const d = smooth(points);
    route.innerHTML = `<path class="tr-edge" d="${d}"/><path class="tr-way" d="${d}"/><path class="tr-top" d="M${top[0] - 11} ${top[1] + 7}l11 -19l11 19z"/>`;
  }
  new ResizeObserver(draw).observe(post);

  const update = ({ state, step, day }) => {
    el.dataset.state = state;
    el.classList.toggle('long', (step?.title || '').length > 46);
    const legs = day?.legs || [], total = legs.reduce((sum, l) => sum + Math.max(1, l.goal), 0), at = onDay(day ? day.share : 0);
    ridge.classList.toggle('off', !day || !legs.length);
    walked.style.clipPath = `inset(-9px ${(100 - at * 100).toFixed(1)}% 0 0)`;
    put(here, at);
    let sum = 0;
    marks.replaceChildren(...legs.flatMap((l, k) => {
      sum += Math.max(1, l.goal);
      const x = onDay(sum / total), last = k === legs.length - 1;
      return [last ? null : put(h('i', { class: 'tr-end' }), x), l.finished ? put(h('i', { class: last ? 'tr-blaze last' : 'tr-blaze' }, icon('check', 12)), x) : null].filter(Boolean);
    }));
    requestAnimationFrame(draw);
  };
  update(data);
  return { el, update };
}
/** A soft line through all points. */
function smooth(p) {
  const n = (v) => v.toFixed(1);
  return p.slice(0, -1).reduce((d, b, i) => {
    const a = p[i - 1] || b, c = p[i + 1], e = p[i + 2] || c;
    return `${d}C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }, `M${n(p[0][0])} ${n(p[0][1])}`);
}

/* ---- A story: the way through the scenes ---- */
function sceneHead(data) {
  const { close, progress, intro } = data.parts;
  const done = h('div', { class: 'tr-passed', ...hidden }), here = spot();
  here.setAttribute('aria-hidden', 'true');
  const el = h('div', { class: 'topbar story-head tr-scene' }, close, h('span', { class: 'grow', ...hidden }), intro, h('div', { class: 'tr-strip' }, progress, done, here));
  let was = -1;
  const update = ({ at, part, steps }) => {
    put(here, Math.max(0.02, Math.min(0.98, (at + (at < steps ? part : 0)) / steps)));
    if (was === at) return;
    was = at;
    // The white-red-white marks of a Swiss trail: these scenes are behind you.
    done.style.width = `${(at / steps) * 100}%`;
    done.replaceChildren(...Array.from({ length: steps > 18 ? 0 : at }, () => h('i')));
  };
  update(data);
  return { el, update };
}

/* ---- An exam: the same ridge, one piece per question ---- */
function examHead(data) {
  const { close, title, sub, right } = data.parts;
  const ridge = h('div', { class: 'tr-pieces' }), here = spot();
  const strip = h('div', { class: 'tr-strip', ...hidden }, ridge, here);
  const el = h('div', { class: 'tr-exam' }, h('div', { class: 'topbar' }, close, h('div', { class: 'grow exam-title' }, title, sub), right), strip);
  const update = ({ states, at }) => {
    strip.hidden = !states.length;
    ridge.replaceChildren(...states.map((s) => h('i', { class: s })));
    here.hidden = at < 0;
    if (at >= 0) put(here, (at + 0.5) / states.length);
  };
  update(data);
  return { el, update };
}

/* ---- Matura: two summits, the two exam dates ---- */
const MOUNT = '0 94.4L5 98.0L10 92.3L15 95.0L20 90.5L25 90.7L30 94.5L35 89.0L40 90.9L45 87.9L50 86.0L55 84.3L60 80.7L65 82.6L70 76.3L75 74.7L80 70.5L85 69.2L90 67.2L95 67.3L100 61.3L105 57.2L110 55.6L115 57.4L120 49.4L125 50.2L130 45.6L135 43.2L140 37.2L145 35.2L150 30.0L155 34.4L160 39.6L165 45.5L170 48.5L175 50.9L180 55.4L185 65.7L190 66.8L195 67.3L200 74.1L205 74.2L210 77.4L215 75.6L220 69.3L225 67.0L230 67.4L235 59.6L240 59.8L245 52.1L250 52.1L255 48.8L260 47.9L265 45.0L270 40.6L275 36.5L280 33.9L285 30.7L290 25.1L295 16.9L300 14.0L305 20.9L310 22.9L315 28.5L320 29.7L325 33.1L330 35.1L335 40.4L340 43.3L345 46.3L350 47.3L355 51.3L360 52.8L365 49.8L370 52.7L375 53.0L380 57.6L385 61.2L390 58.2';
const PEAKS = [[150, 30], [300, 14]];
function maturaHead(data) {
  const line = h('p', { class: 'tr-next' }), flags = h('div', { class: 'tr-flags', ...hidden });
  const view = svg('0 0 390 110', 'tr-mount');
  const band = h('div', { class: 'tr-range on-head' }, h('div', { class: 'tr-view', ...hidden }, view, flags), line);
  const el = h('div', { class: 'tr-matura' }, data.parts.bar, band);
  view.innerHTML = `<path class="tr-rock" d="M${MOUNT}V111H0Z"/><path class="tr-crest" d="M${MOUNT}"/><path class="tr-lead" d=""/>`;
  const lead = view.querySelector('.tr-lead');
  const update = ({ state, next, dates }) => {
    band.hidden = state === 'setup';
    const days = /^(.*?)(\d+ days?|today|tomorrow)(.*)$/.exec(next?.line || '');
    line.replaceChildren(...(days ? [days[1], h('b', { class: 'num' }, days[2]), days[3]] : []));
    const list = (dates || []).map((d, k) => ({ d, k })).filter(({ d, k }) => d && !d.over && !(k === 0 && dates[1]?.iso === d.iso));
    flags.replaceChildren(...list.map(({ d, k }) => h('span', { class: `tr-flag num p${k + 1}` }, d.text)));
    const to = list[0] ? PEAKS[list[0].k][0] : 0;
    const way = MOUNT.split('L').map((p) => p.split(' ').map(Number)).filter(([x]) => x >= 25 && x <= to);
    lead.setAttribute('d', way.length ? `M${way.map((p) => p.join(' ')).join('L')}` : '');
  };
  update(data);
  return { el, update };
}

export default { homeTop, sceneHead, examHead, maturaHead };
