// Plays "Build the sentence": first a detour (a wrong tile in, out again, an unfinished Check), then the right order,
// every second time one of the other accepted orders.
let turn = 0;
export default async (stage, t, { $$, click, tick }) => {
  const orders = [t.tiles.map((_, i) => i), ...(t.alt || [])], order = orders[turn++ % orders.length];
  const all = () => $$('[data-tile]'), row = () => stage.querySelector('.card'), tile = (s) => all().find((b) => b.dataset.tile === s && !row().contains(b));
  if (all().length !== t.tiles.length + (t.extra?.length || 0)) throw new Error('not all tiles are there');
  const tap = async (s) => { const b = tile(s); if (!b) throw new Error(`tile not offered: ${s}`); b.click(); await tick(5); return b; };
  const last = t.tiles[order.at(-1)], first = t.tiles[order[0]];
  const a = await tap(last), b = await tap(first); a.click(); b.click(); await tick(5); // both back again
  if (row().querySelector('[data-tile]')) throw new Error('a tile stays in the line');
  await tap(first); click('Check'); await tick(5);                                      // unfinished: must cost nothing
  for (const i of order.slice(1)) await tap(t.tiles[i]);
  click('Check'); await tick(5);
  if (all().length) throw new Error('the right order was not accepted');
};
