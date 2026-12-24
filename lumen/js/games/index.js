// All minigames, in the order they appear on a block. Only a light description of each is loaded with the app
// (list.js, made by tools/games.mjs); the code of a game arrives when it is played.
// Add a game: write js/games/<id>.js (or in maths/ or hands/), add it to tools/games.mjs or the folder's index.js,
// say below when a block has enough material for it, and run `node tools/games.mjs`.
import { registerGame } from '../core/registry.js';
import { noteError } from '../core/errors.js';
import { h, empty } from '../core/ui.js';
import handsOn from '../data/exercises/index.js';
import list from './list.js';

// When does a block have enough for the game? The same rule as in the game's own file (tests/games.test.mjs compares them).
const NEEDS = {
  drill: (lb) => lb.math?.templates?.length > 0,
  worked: (lb) => lb.math?.workedExamples?.length > 0,
  flashcards: (lb) => lb.terms.length >= 3,
  quiz: (lb) => lb.quiz.length >= 3,
  truefalse: (lb) => lb.facts.length >= 4,
  match: (lb) => lb.terms.length >= 4,
  cloze: (lb) => lb.cloze.length >= 3,
  order: (lb) => lb.sequences.length >= 1,
  explain: (lb) => lb.terms.length >= 2 || lb.keyPoints.length >= 3,
};
const idOf = (lb) => String(lb?.id || '');

/** Does the block have this game? */
function availableFor({ id, blocks }) {
  if (NEEDS[id]) return (lb) => !!NEEDS[id](lb);
  if (blocks) {
    const has = new Set(blocks.split(' '));
    return (lb) => idOf(lb).startsWith('rm-') && has.has(idOf(lb).slice(3));
  }
  return (lb) => idOf(lb).startsWith('rm-') && (handsOn[idOf(lb).slice(3)] || '').split(' ').includes(id);
}

/** Loads the game, then lets it draw itself. Leaving in the meantime cancels it. */
function mountLater(file, root, ctx) {
  let gone = false, cleanup = null;
  const problem = (title, text, again) => {
    if (gone) return;
    root.replaceChildren(empty('offline', title, text), again ? h('button', { class: 'btn primary block', onclick: start }, 'Try again') : '');
  };
  function start() {
    const wait = h('div', { class: 'skeleton line', role: 'status', 'aria-label': 'Loading' });
    root.replaceChildren(wait);
    import(file).then((m) => {
      if (gone) return;
      wait.remove();
      try { cleanup = m.default.mount(root, ctx); } catch (e) {
        noteError(e, { quiet: true });
        problem('This exercise does not work right now', 'Please choose another one.');
      }
    }, () => problem('This exercise could not be loaded', 'Check your connection and try again.', true));
  }
  start();
  return () => { gone = true; if (typeof cleanup === 'function') cleanup(); };
}

for (const { file, blocks, ...game } of list) {
  registerGame({ ...game, available: availableFor({ id: game.id, blocks }), mount: (root, ctx) => mountLater(file, root, ctx) });
}
