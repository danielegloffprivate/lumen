// Plays "Catch the error": taps the wrong sentence, then the right version.
export default async (stage, t, { $, $$, tick }) => {
  const { rich } = await import('/js/games/hands/kit.js');
  const plain = (s) => { const d = document.createElement('div'); d.append(rich(s)); return d.textContent; };
  const s = $(`[data-tap="${t.wrong}"]`);
  if (s?.textContent !== plain(t.text[t.wrong])) throw new Error('wrong sentence not there');
  s.click(); await tick(5);
  const fix = $$('.option:not(:disabled)').find((b) => b.textContent === plain(t.fixes[0]));
  if (!fix) throw new Error('right version not offered');
  fix.click(); await tick(5);
  if ($('[data-tap], .option, .btn:not(.primary)')) throw new Error('something can still be tapped');
};
