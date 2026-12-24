// Plugin registry. Minigames (and source importers) register themselves here,
// so adding a feature = one new file + one line in its index.js.
//
// A minigame plugin looks like:
//   {
//     id: 'flashcards',              unique, stable (used in saved progress)
//     name: 'Flashcards',
//     icon: 'cards',                name in core/icons.js
//     blurb: 'Flip, recall, repeat',
//     minutes: 2,                    rough play time shown in the UI
//     available(lb) -> boolean,      does this learning block have enough data?
//     hands: true,                   optional: a hands-on exercise, played between a story and its exam
//     mount(root, ctx) -> cleanup?   render into root; call ctx.finish({ score, max })
//   }
// ctx = { lb, finish, ui }   (ui = the helpers from core/ui.js)

const games = new Map();
const sources = new Map();
let hands = new WeakMap(); // block → its hands-on exercises, so planning doesn't ask every game about every block again

function check(def, keys, kind) {
  for (const k of keys) if (def[k] == null) throw new Error(`${kind} "${def.id}" is missing "${k}"`);
}

export function registerGame(def) {
  check(def, ['id', 'name', 'icon', 'mount', 'available'], 'Game');
  games.set(def.id, def);
  hands = new WeakMap();
}
export const getGame = (id) => games.get(id);
export const listGames = () => [...games.values()];
export const gamesFor = (lb) => listGames().filter((g) => { try { return g.available(lb); } catch { return false; } });

function handsOf(lb) {
  let list = hands.get(lb);
  if (!list) {
    // `hands` first: other games can be slow to ask (the exercise trainer builds a set of exercises to find out).
    list = listGames().filter((g) => { try { return g.hands && g.available(lb); } catch { return false; } });
    hands.set(lb, list);
  }
  return list;
}

/** The hands-on exercises of a block (js/games/maths, js/games/hands), least played first; ties are broken by the block, so blocks differ. */
export function handsOnFor(lb, p) {
  const list = handsOf(lb);
  if (list.length < 2) return [...list];
  const seed = [...String(lb.id)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  return list.map((g, i) => ({ g, n: p?.plays?.[g.id] || 0, k: (i + seed) % list.length }))
    .sort((a, b) => a.n - b.n || a.k - b.k).map((x) => x.g);
}

// A source plugin turns user input into something the AI can read:
//   { id, label, render(root, onReady) }  -> onReady(source) where
//   source = { kind, name, text? , pdfBase64?, url?, blob? }
export function registerSource(def) {
  check(def, ['id', 'label', 'render'], 'Source');
  sources.set(def.id, def);
}
export const listSources = () => [...sources.values()];
