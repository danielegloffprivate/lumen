// Plays "Vector route": walks, predicts or taps, then answers the short question.
export default async (stage, t, { $, $$, type, button, click, tick }) => {
  const nice = (n) => n.replace(/_(\d)/g, (_, d) => '₀₁₂₃₄'[d]);
  if (t.kind === 'tap') {
    const svg = $('svg.plane'), r = svg.getBoundingClientRect(), [, , W, H] = svg.getAttribute('viewBox').split(' ').map(Number), s = (W - 40) / (t.box[0][1] - t.box[0][0]);
    svg.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + ((26 + (t.sol[0] - t.box[0][0]) * s) / W) * r.width, clientY: r.top + ((H - 22 - (t.sol[1] - t.box[1][0]) * s) / H) * r.height }));
    click('Check');
  } else if (t.kind === 'predict') {
    $$('input').forEach((e, i) => type(e, String(t.k[i]).replace('.', ',')));
    click('Walk it');
    for (let i = 0; i < 60 && $$('button').length; i++) await tick(60);
  } else if (!t.reach) click(t.no);
  else t.k.forEach((k, i) => { for (let n = 0; n < Math.abs(k); n++) button(`${k > 0 ? '+' : '−'}${nice(t.vecs[i].n)}`).click(); });
  await tick(5);
  if (!t.ask) return;
  if (t.ask.pick) return $$('.option')[t.ask.v].click();
  $$('input').forEach((e, i) => type(e, String(+t.ask.f[i].v.toFixed(4))));
  click('Check');
};
