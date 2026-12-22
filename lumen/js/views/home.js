// Home: one thing to do (the Mega Story), and one way to add material. Everything else lives in the sidebar.
import { h, menuButton, handoff } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { progressMap, getActivity } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { episodeToday } from '../matura/mega.js';

export default async function home(root) {
  root.classList.add('home');
  const title = h('b', null, 'Start Mega Story');
  const sub = h('span', { class: 'skeleton' }, 'Episode 1, about 2 h');
  const map = expeditionMap();
  root.append(
    h('div', { class: 'topbar' }, menuButton()),
    map.el,
    h('h1', { class: 'greeting' }, greeting()),
    h('a', { class: 'mega-btn', href: '#/mega?go=1' }, title, sub),
    h('a', { class: 'add-btn', href: '#/add', 'aria-label': 'Add material' }, icon('plus', 26)));

  // The button works right away; today's numbers follow.
  const [prog, activity, { config, subjects }] = await Promise.all([progressMap(), getActivity(), loadMatura()]);
  const plan = await computePlan({ config, subjects, prog, activity });
  if (!plan.ready) { handoff(sub, plan.reason === 'setup' ? 'Choose your Matura subjects first' : 'Enter your exam dates first'); return; }
  const ep = await episodeToday(plan);
  const left = fmtMin(Math.max(1, ep.goal - ep.progress));
  if (ep.state === 'complete') title.textContent = 'Keep going';
  if (ep.state === 'running') title.textContent = 'Continue Mega Story';
  handoff(sub, ep.state === 'complete' ? `Episode ${ep.n} is done for today`
    : ep.state === 'running' ? `Episode ${ep.n}, ${left} left`
      : ep.bonus ? `Bonus episode, ${left}` : `Episode ${ep.n}, about ${left}`);
  map.progress(ep.state === 'complete' ? 1 : ep.state === 'new' ? 0 : ep.progress / ep.goal);
}

function greeting() {
  const hr = new Date().getHours();
  return hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
}

// Mira's map: contour lines around the summit. The trail lights up as today's episode fills.
function expeditionMap() {
  const rings = Array.from({ length: 9 }, (_, k) => {
    const r = 16 + k * 21;
    const pts = Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * Math.PI * 2;
      const w = 1 + (k / 9) * (0.16 * Math.sin(2 * a + 0.6 + k * 0.12) + 0.1 * Math.sin(3 * a - 1 + k * 0.2) + 0.05 * Math.sin(5 * a + k * 0.35));
      return `${(212 + r * w * 1.12 * Math.cos(a)).toFixed(1)} ${(112 + r * w * Math.sin(a)).toFixed(1)}`;
    });
    return `<path d="M${pts.join('L')}Z" opacity="${(0.95 - k * 0.085).toFixed(2)}"/>`;
  }).join('');
  const trail = 'M28 292C70 286 62 236 104 232S150 262 172 222 128 172 168 160 214 158 212 112';
  const el = h('div', { class: 'map', 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="0 0 360 310" fill="none"><g class="contours">${rings}</g><path class="trail" d="${trail}"/><path class="trail lit" pathLength="1" d="${trail}"/><circle class="summit" cx="212" cy="112" r="5.500"/></svg>`;
  const lit = el.querySelector('.lit');
  return { el, progress: (p) => { lit.style.strokeDashoffset = String(1 - Math.max(0, Math.min(1, p))); } };
}
