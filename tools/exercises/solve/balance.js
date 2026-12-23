// Plays "Balance it" with the + buttons, and counts the atoms again in its own way to check the numbers of the screen.
const read = (f) => { // counts atoms without the parser of the screen: brackets are written out first
  let [b, c = ''] = f.replace(/\((s|l|g|aq)\)$/, '').split('^'), m; const n = {};
  if (b === 'e') b = '';
  while ((m = /[([]([^()[\]]*)[)\]](\d*)/.exec(b))) b = b.replace(m[0], m[1].replace(/([A-Z][a-z]?)(\d*)/g, (_, e, k) => `${e}${(k || 1) * (m[2] || 1)}`));
  for (const [, e, k] of b.matchAll(/([A-Z][a-z]?)(\d*)/g)) n[e] = (n[e] || 0) + +(k || 1);
  if (c) n.charge = (c.endsWith('-') ? -1 : 1) * (parseInt(c, 10) || 1);
  return n;
};
export default async (stage, t, { $, $$, tick }) => {
  const plus = () => $$('button[aria-label$=" more"]'), result = () => $('[data-result]')?.dataset.result;
  const tap = async (i, n) => { while (n-- > 0) { plus()[i].click(); await tick(1); } };
  if (t.type === 'salt') {
    const [a, b] = [t.cat[1], t.an[1]]; let k = 1; while ((k * a) % b) k++;
    await tap(0, k); await tap(1, (k * a) / b);
    if (!result()) throw new Error('no formula');
    return;
  }
  const { readEq, smallest } = await import('/js/games/hands/balance.js');
  const [l, r] = t.eq.split('->').map((s) => s.trim().split(/\s+\+\s+/).map(read)), x = smallest(readEq(t.eq));
  const sum = (list, from, e) => list.reduce((s, m, i) => s + (m[e] || 0) * x[from + i], 0);
  for (const e of new Set([...l, ...r].flatMap(Object.keys))) if (sum(l, 0, e) !== sum(r, l.length, e)) throw new Error(`${e} is not balanced by ${x}`);
  for (let i = 0; i < x.length; i++) await tap(i, x[i] - 1);
  if (result() !== x.join(' ')) throw new Error(`ended with ${result()}, not ${x}`);
};
