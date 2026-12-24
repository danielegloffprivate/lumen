// The maths exercises, in the order they appear on a block. Only this list loads with the app: which block has which exercise
// is in data/exercises/maths/index.js (written by tools/exercises/maths-index.mjs), and the exercise itself (./<id>.js with its
// tasks in data/exercises/maths/<id>.js) is fetched when somebody opens it.
import { h, empty } from '../../core/ui.js';
import blocks from '../../data/exercises/maths/index.js';

const LIST = [
  ['line', 'Line by line', 'steps', 'Lumen names the step, you write the next line', () => import('./line.js')],
  ['choose', 'You choose the step', 'target', 'Pick what to do on both sides, Lumen calculates', () => import('./choose.js')],
  ['mistake', 'Find the mistake', 'search', 'One line is wrong. Find it and put it right', () => import('./mistake.js')],
  ['area', 'Area fields', 'gap', 'Multiply by filling in rectangles', () => import('./area.js')],
  ['curve', 'Hit the curve', 'sliders', 'Move the sliders until your curve lies on the dashed one', () => import('./curve.js')],
  ['route', 'Vector route', 'next', 'Reach the goal using only the given vectors', () => import('./route.js')],
  ['slope', 'Draw the derivative', 'pen', 'Set the slope at each point and watch f′ appear', () => import('./slope.js')],
  ['proof', 'Put the proof in order', 'order', 'All lines are there. Bring them into the right order', () => import('./proof.js')],
  ['guess', 'Guess first, then calculate', 'bolt', 'Set your gut feeling, then see how close you were', () => import('./guess.js')],
];

/** 'rm-mathematik-mathematik-01-1' (subject, then block) → does this exercise have tasks for it? */
function has(id, lb) {
  const [, course, block] = /^rm-(?:sf-physik-am|mathematik|physik)-(.+)-(\d+-\d+)$/.exec(String(lb?.id || '')) || [];
  return !!course && (blocks[id][course] || '').split(' ').includes(block);
}

function mount(load, root, ctx) {
  let gone = false,
    cleanup = null;
  const wait = h('p', { class: 'small muted', role: 'status' });
  root.replaceChildren(wait);
  // Only a slow connection gets to read this
  const slow = setTimeout(() => wait.append('Loading the exercise …'), 400);
  load()
    .then((module) => {
      if (gone) return;
      root.replaceChildren();
      cleanup = module.default.mount(root, ctx);
    })
    .catch((e) => {
      console.warn(e);
      if (gone) return;
      // The browser remembers a failed import, so only a reload tries again; the address leads back here.
      const again = h('button', { class: 'btn primary', onclick: () => location.reload() }, 'Try again');
      root.replaceChildren(empty('offline', 'This exercise could not be loaded', 'Check your connection and try again.', again));
    })
    .finally(() => clearTimeout(slow));
  return () => {
    gone = true;
    cleanup?.();
  };
}

export default LIST.map(([id, name, icon, blurb, load]) => ({
  id,
  name,
  icon,
  blurb,
  minutes: 4,
  hands: true,
  available: (lb) => has(id, lb),
  mount: (root, ctx) => mount(load, root, ctx),
}));
