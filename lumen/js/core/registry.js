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
//     mount(root, ctx) -> cleanup?   render into root; call ctx.finish({ score, max })
//   }
// ctx = { lb, finish, ui }   (ui = the helpers from core/ui.js)

const games = new Map();
const sources = new Map();

function check(def, keys, kind) {
  for (const k of keys) if (def[k] == null) throw new Error(`${kind} "${def.id}" is missing "${k}"`);
}

export function registerGame(def) {
  check(def, ['id', 'name', 'icon', 'mount', 'available'], 'Game');
  games.set(def.id, def);
}
export const getGame = (id) => games.get(id);
export const listGames = () => [...games.values()];
export const gamesFor = (lb) => listGames().filter((g) => { try { return g.available(lb); } catch { return false; } });

// A source plugin turns user input into something the AI can read:
//   { id, label, render(root, onReady) }  -> onReady(source) where
//   source = { kind, name, text? , pdfBase64?, url?, blob? }
export function registerSource(def) {
  check(def, ['id', 'label', 'render'], 'Source');
  sources.set(def.id, def);
}
export const listSources = () => [...sources.values()];
