// Plays "You decide": makes the good choice in every situation and goes on.
export default async (stage, t, { $$, click, tick }) => {
  const { rich, h } = await import('/js/games/hands/kit.js'), plain = (s) => h('div', null, rich(s)).textContent;
  for (const [i, s] of t.steps.entries()) {
    const hit = $$('.option:not(:disabled)').find((b) => b.textContent === plain(s.o[0][0]));
    if (!hit) throw new Error(`not offered: ${s.o[0][0]}`);
    hit.click(); await tick(270);
    if (i < t.steps.length - 1) { click('Go on'); await tick(270); }
  }
};
