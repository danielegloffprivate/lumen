// Plays "What happens next?": taps the right event for every link.
export default async (stage, t, { $$, tick }) => {
  const { rich, h } = await import('/js/games/hands/kit.js'), plain = (s) => h('div', null, rich(s)).textContent;
  for (const s of t.steps) {
    const hit = $$('.option:not(:disabled)').find((b) => b.textContent === plain(s.o[0]));
    if (!hit) throw new Error(`not offered: ${s.o[0]}`);
    hit.click(); await tick(270);
  }
};
