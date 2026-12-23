// Plays "You choose the step": clicks the shortest way, answering the sign question on inequalities.
import { _test as T } from '/js/games/maths/choose.js';
export default async (stage, t, { $$, click, tick }) => {
  const press = (row, i) => $$('.pick-row')[row].querySelectorAll('button')[i].click();
  let task = t.sys ? t : T.ready(t);
  if (t.sys) {
    const { k, g, m } = T.shortestSystem(t.sys), hit = (row, s) => [...$$('.pick-row')[row].querySelectorAll('button')].find((b) => b.textContent === s).click();
    hit(0, String(k)); hit(1, g === '-' ? '−' : '+'); hit(2, String(m)); click('Apply'); await tick(5);
    const r = t.sys[0].map((v, i) => v * k + (g === '+' ? 1 : -1) * m * t.sys[1][i]), x = r[0] ? 'x' : 'y'; task = { start: `${r[0] || r[1]}${x}=${r[2]}`, x, extra: [] };
  }
  let st = T.begin(task);
  for (const mv of T.way(st, task)) {
    const next = T.apply(st, mv, task);
    if (mv.sp) press(2, task.extra.indexOf(mv.sp));
    else { press(0, ['+', '-', '*', ':'].indexOf(mv.op)); press(1, T.keysOf(st, task).findIndex((k) => k.id === mv.key.id)); }
    click('Apply'); await tick(5);
    if (st.rel !== '=' && (mv.op === '*' || mv.op === ':')) { $$('.option')[next.rel === st.rel ? 0 : 1].click(); await tick(5); }
    st = next;
  }
};
