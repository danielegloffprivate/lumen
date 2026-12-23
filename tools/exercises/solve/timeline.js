// Plays "Put it in line": reads the waiting card, taps the gap between its neighbours, and checks the finished line.
export default async (stage, t, { $$, tick }) => {
  const { rich } = await import('/js/games/hands/kit.js');
  const plain = (s) => { const d = document.createElement('div'); d.append(rich(s)); return d.textContent; };
  const names = t.items.map((i) => plain(i[0])), row = (e) => names.indexOf(e.querySelector('.card').firstChild.textContent);
  for (let n = 1; n < t.items.length; n++) {
    const up = $$('.card').filter((c) => !c.closest('[data-item]') && c.style.visibility !== 'hidden');
    if (up.length !== 1) throw new Error(`${up.length} cards waiting`);
    const v = t.items[names.indexOf(up[0].textContent)][1];
    $$('[data-gap]')[$$('[data-item]').filter((e) => t.items[row(e)][1] < v).length].click(); await tick(5);
  }
  const got = $$('[data-item]').map((e) => t.items[row(e)][1]);
  if (got.length !== t.items.length || got.some((v, i) => i && v < got[i - 1])) throw new Error(`wrong order at the end: ${got}`);
};
