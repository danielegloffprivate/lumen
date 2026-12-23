// Plays "Draw the derivative" with its sliders, buttons and fields.
export default async (stage, t, { $, $$, type, click, button, tick }) => {
  const range = () => $('input[type=range]'), pick = (i) => $$('.pick-row button')[i].click();
  const right = async (th) => { await tick(2); [...$$('.options .option')][th.opts.findIndex((o) => !o.hint)].click(); await tick(2); };
  if (t.m === 'slope') { t.xs.forEach((_, i) => { pick(i); if (t.D[i] === null) click('Not differentiable'); else type(range(), Math.round(t.D[i] / t.step) * t.step); }); click('Check my'); }
  else if (t.m === 'build') { t.xs.forEach((_, i) => { if (i === t.fix) return; pick(i); type(range(), t.V[i]); }); click('Check my'); }
  else if (t.m === 'which') { $$('.option')[t.opts.findIndex((o) => !o.hint)].click(); await right(t.then); }
  else if (t.m === 'secant') { for (let i = 0; i < 6; i++) type(range(), i); type($('input.math-field'), String(t.a).replace('.', ',')); click('Check'); }
  else if (t.m === 'limit') { type(range(), 3); type(range(), 4); if (t.a === null) click('There is no'); else { type($('input.math-field'), String(t.a)); click('Check'); } }
  else if (t.m === 'tap') { const left = [...t.pts]; while (left.length) { type(range(), left.shift().x); click('This is'); await tick(2); } if (t.then) await right(t.then); }
  else if (t.m === 'smooth') { for (const q of t.at) { $$('.options .option')[['glatt', 'knick', 'sprung'].indexOf(q.kind)].click(); await tick(2); } }
  else if (t.m === 'tangent') { const [a, b] = $$('input[type=range]'); type(a, t.a[0]); type(b, t.a[1]); click('Check my'); }
  else if (t.m === 'field') { t.D.forEach((d, i) => { pick(i); type(range(), d); }); click('Check my'); }
  else if (t.m === 'euler') for (const s of t.S) { type(range(), s); click('Take this'); await tick(2); }
};
