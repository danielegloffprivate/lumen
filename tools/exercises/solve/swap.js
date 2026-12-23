// Plays "Upgrade the text": from the last weak spot to the first, always the best version.
export default async (stage, t, { $, $$, tick }) => {
  const { rich } = await import('/js/games/hands/kit.js');
  const plain = (s) => { const d = document.createElement('div'); d.append(rich(s)); return d.textContent; };
  const spots = t.parts.filter((p) => typeof p === 'object');
  for (let n = spots.length - 1; n >= 0; n--) {
    $(`[data-tap="${n}"]`).click(); await tick(5);
    const best = $$('.option:not(:disabled)').find((b) => b.textContent === plain(spots[n].o[0].trim()));
    if (!best) throw new Error(`best version not offered: ${spots[n].o[0]}`);
    best.click(); await tick(5);
  }
  const flat = (x) => x.replace(/[\s\u2060]+/g, '');
  if (!flat(stage.textContent).includes(flat(t.parts.map((p) => plain(typeof p === 'string' ? p : p.o[0])).join('')))) throw new Error('text is not the improved one');
  if ($('[data-tap], .option, .btn:not(.primary)')) throw new Error('something can still be tapped');
};
