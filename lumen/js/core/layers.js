// What lies on top of a screen (sheet, menu, calculator, picture): the phone's "back" closes it instead of leaving the page.
//   const release = openLayer(close);   // when it opens; close() is called when "back" is pressed
//   release();                          // when it was closed in any other way (button, Escape, tap outside)
const open = [];
let ignore = 0; // our own history.back() calls, whose popstate must not close anything

export function openLayer(close) {
  const layer = { close, hash: location.hash };
  open.push(layer);
  history.pushState({ ...(history.state || {}), layer: open.length }, '');
  return function release() {
    const i = open.indexOf(layer);
    if (i < 0) return;
    open.splice(i, 1);
    // Take our history entry away again, unless a link in the layer is already leading somewhere else.
    setTimeout(() => { if (location.hash === layer.hash && history.state?.layer > open.length) { ignore++; history.back(); } }, 0);
  };
}
export const layersOpen = () => open.length;

window.addEventListener('popstate', () => {
  if (ignore) { ignore--; return; }
  const depth = history.state?.layer || 0;
  if (open.length > depth) { open.pop().close(); return; }
  if (depth > open.length) history.back(); // an entry left over from a layer that was left through a link
});
// A new page never keeps the layers of the old one.
window.addEventListener('hashchange', () => { while (open.length) open.pop().close(); });
