// Plays "Hit the curve": sets every slider to the target, checks, and answers the short question if there is one.
export default async (stage, t, { $$, type, click, tick }) => {
  $$('input[type="range"]').forEach((el) => type(el, String(t.target[el.dataset.k])));
  await tick(5); click('Check'); await tick(5);
  if (t.ask) $$('.option')[t.ask.right].click();
};
