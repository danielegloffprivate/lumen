// What lies on top of a screen (sheet, menu, calculator, picture): the phone's "back" closes it instead of leaving the page.
//   const release = openLayer(close);   // when it opens; close() is called when "back" is pressed
//   release();                          // when it was closed in any other way (button, Escape, tap outside)
// Every open layer owns one history entry ({ layer: 1, 2, … }). `sync` keeps the two equal, whatever happened in between.
const open = [];
const waiting = []; // what to do once the history is in order again
let moving = 0; // timer of our own way back through the history, until its popstate arrives

const depth = () => history.state?.layer || 0;

function sync() {
  if (moving) return;
  if (depth() > open.length) {
    // Entries of layers that are closed already: take them away.
    moving = setTimeout(() => { moving = 0; sync(); }, 700); // in case the browser never answers
    history.go(open.length - depth());
    return;
  }
  while (depth() < open.length) history.pushState({ ...history.state, i: (history.state?.i ?? 0) + 1, layer: depth() + 1 }, '');
  while (waiting.length && !open.length && !moving) waiting.shift()();
}

export function openLayer(close) {
  const layer = { close };
  open.push(layer);
  sync();
  return function release() {
    const i = open.indexOf(layer);
    if (i < 0) return;
    open.splice(i, 1);
    setTimeout(sync, 0); // later: another layer may open in the same moment and take over the entry
  };
}

export const layersOpen = () => open.length;

/** Closes everything that lies on top of the screen. */
export function closeLayers() {
  while (open.length) open.pop().close();
}

/** Closes all layers, waits until their history entries are gone, then runs fn: for everything that leads to another page. */
export function afterLayers(fn) {
  closeLayers();
  waiting.push(fn);
  sync();
}

window.addEventListener('popstate', () => {
  const ours = moving;
  clearTimeout(moving);
  moving = 0;
  // "Back" was pressed: close what is on top. After our own way back everything is closed already.
  if (!ours) while (open.length > depth()) open.pop().close();
  sync();
});
// A new page never keeps the layers of the old one.
window.addEventListener('hashchange', closeLayers);
sync(); // a reload with an open sheet leaves its entry behind
