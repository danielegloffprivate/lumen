// Plays "Label the drawing": draws the picture itself, reads which name stands at every place and puts it there
// (sometimes the place first, sometimes the name first).
export default async (stage, t, { $$, tick }) => {
  const { drawingsFor, draw } = await import('/js/views/drawing.js'), { rich } = await import('/js/games/hands/kit.js');
  const bare = (s) => s.replace(/[\s-]+/g, ''), text = (s) => { const e = document.createElement('div'); e.append(rich(s)); return bare(e.textContent); };
  for (let i = 0; !$$('[data-place]').length; i++) { if (i > 200) throw new Error('the drawing does not appear'); await tick(20); }
  const places = $$('[data-place]').map((b) => +b.dataset.place), names = t.hide.map(text);
  // the block isn't in the task itself: take it from the checker's list
  const x = (window.gens || []).find((g) => JSON.stringify(g.t) === JSON.stringify(t));
  const labels = [...draw((await drawingsFor(`rm-${x.k}`))[t.fig]).querySelectorAll('.dl')].map((e) => bare(e.textContent));
  const want = labels.map((l, i) => [l, i]).filter(([l]) => names.includes(l));
  if (new Set(want.map(([l]) => l)).size !== names.length) throw new Error(`names not in the drawing: ${t.hide.filter((_, i) => !labels.includes(names[i])).join(' | ')}`);
  if (want.length !== places.length) throw new Error(`${places.length} places for ${want.length} names`);
  for (const [n, [l, i]] of want.entries()) {
    const place = $$('[data-place]').find((b) => +b.dataset.place === i), chip = $$('.pick-row > button:not(:disabled)').find((b) => bare(b.firstChild.textContent) === l);
    if (!place || !chip) throw new Error(`${place ? 'name' : 'place'} not offered: ${l}`);
    (n % 2 ? [chip, place] : [place, chip]).forEach((b) => b.click()); await tick(5);
  }
  if ($$('[data-place], .pick-row').length) throw new Error('something is left over');
};
