// Plays "Guess first, then calculate": moves the slider, locks the guess in, types the rounded result.
export default async (stage, t, { $, type, click, tick }) => {
  const s = $('input[type="range"]');
  type(s, Math.round(+s.max * (0.15 + 0.7 * Math.random()))); click('That’s my guess'); await tick(5);
  type($('input.math-field'), t.sig ? String(+t.v.toPrecision(t.sig)).replace('e+', '*10^').replace(/e(-\d+)/, '*10^($1)') : t.v.toFixed(t.d)); click('Check'); await tick(5);
};
