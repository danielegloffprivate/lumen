// Plays "Put the proof in order": picks the only line (or reason) that fits, found by its formula text.
export default async (stage, t, { $$, tick }) => {
  const { rich } = await import('/js/games/maths/kit.js');
  for (const [i, l] of t.lines.entries()) {
    const why = document.createElement('div'); why.append(rich(l.why));
    const hit = $$('.option:not(:disabled)').find((b) => (t.ask?.i === i ? b.textContent === why.textContent : b.querySelector('[data-fit]')?.dataset.fit === l.tex));
    if (!hit) throw new Error(`line not offered: ${l.tex}`);
    hit.click(); await tick(5);
  }
};
