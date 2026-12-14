// "Quick play": one tap → a random minigame from something you're learning.
// Blocks you haven't touched in a while are more likely (a light spaced-repetition nudge).
import { h, empty } from '../core/ui.js';
import { getTopics, getBlocks, progressMap } from '../core/store.js';
import { gamesFor } from '../core/registry.js';

export default async function quickView(root) {
  const [topics, prog] = await Promise.all([getTopics(), progressMap()]);
  const blocks = (await Promise.all(topics.map((t) => getBlocks(t.id)))).flat().filter((b) => gamesFor(b).length);
  if (!blocks.length) {
    root.append(empty('⚡', 'Nothing to play yet', 'Add some material first — then this button gives you a 2-minute round whenever you have a moment.',
      h('a', { class: 'btn primary', href: '#/add' }, '＋ Add material')));
    return;
  }
  const started = blocks.filter((b) => (prog.get(b.id)?.storyStep || 0) > 0);
  const pool = started.length ? started : blocks;
  const now = Date.now();
  // Weight = hours since last played (min 1), so stale blocks come up more often.
  const weights = pool.map((b) => Math.max(1, (now - (prog.get(b.id)?.lastPlayed || 0)) / 36e5) ** 0.5);
  let r = Math.random() * weights.reduce((a, b) => a + b, 0);
  const lb = pool.find((_, i) => (r -= weights[i]) <= 0) || pool[0];
  const games = gamesFor(lb);
  const game = games[Math.floor(Math.random() * games.length)];
  location.replace(`#/play/${lb.id}/${game.id}?quick=1`);
}
