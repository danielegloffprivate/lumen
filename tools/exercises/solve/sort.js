// Plays "Sort the cards": reads the visible card, taps its box, and checks that the open boxes hold the right cards.
export default async (stage, t, { $$, tick }) => {
  const { rich } = await import('/js/games/hands/kit.js');
  const plain = (s) => { const d = document.createElement('div'); d.append(rich(s)); return d.textContent; };
  for (let n = 0; n < t.cards.length; n++) {
    const up = $$('.card').filter((c) => c.style.visibility !== 'hidden');
    if (up.length !== 1) throw new Error(`${up.length} cards on top`);
    const card = t.cards.find((c) => plain(c[0]) === up[0].textContent);
    if (!card) throw new Error(`unknown card: ${up[0].textContent}`);
    $$('[data-box]')[card[1]].click(); await tick(5);
  }
  t.boxes.forEach((b, i) => {
    const got = $$(`[data-open="${i}"] li`).map((x) => x.textContent).sort().join('|'), want = t.cards.filter((c) => c[1] === i).map((c) => plain(c[0])).sort().join('|');
    if (got !== want) throw new Error(`box ${b} shows: ${got}`);
  });
};
