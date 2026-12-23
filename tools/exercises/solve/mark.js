// Plays "Mark it in the text": checks too early (free), marks all places, takes one back and marks it again, then Check.
export default async (stage, t, { $, click, tick }) => {
  click('Check');
  for (const i of [...t.hits, t.hits[0], t.hits[0]]) { const s = $(`[data-tap="${i}"]`); if (!s) throw new Error(`place ${i} not there`); s.click(); await tick(2); }
  click('Check'); await tick(5);
  if ($('[data-tap], .btn:not(.primary)')) throw new Error('something can still be tapped');
};
