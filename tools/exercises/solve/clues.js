// Plays "Who or what is it?": turns over all clues but the last, then taps the answer.
export default async (stage, t, { $$, click, tick }) => {
  const { rich, h } = await import('/js/games/hands/kit.js'), want = h('div', null, rich(t.answers[0])).textContent;
  for (let i = 2; i < t.clues.length; i++) { click('Turn over'); await tick(5); }
  const hit = $$('.option:not(:disabled)').find((b) => b.textContent === want);
  if (!hit) throw new Error(`not offered: ${want}`);
  hit.click(); await tick(5);
};
