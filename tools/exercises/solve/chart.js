// Plays "Read the chart": taps the right months, bars … and checks, or picks the right sentence.
export default async (stage, t, { $, $$, click, tick }) => {
  const { rich } = await import('/js/games/hands/kit.js');
  for (const [k, a] of t.asks.entries()) {
    if (a.tap) { for (const i of a.tap) $(`[data-i="${i}"]`).click(); await tick(5); click('Check'); } else {
      const want = document.createElement('div'); want.append(rich(a.o[0]));
      $$('.option:not(:disabled)').find((b) => b.textContent === want.textContent).click();
    }
    await tick(5); if (k < t.asks.length - 1) { click('Next question'); await tick(5); }
  }
};
