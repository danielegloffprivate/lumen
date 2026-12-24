// Names the likely slip behind a wrong result: sign, factor 10, a unit, upside down, rounding in between.
// It never says what the right result is.
import { sameFunction } from './expr.js';

const is = (r, q) => Math.abs(r / q - 1) < 0.004;
const tens = (k) => (k <= 6 ? String(10 ** k).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : `10^${k}`);

function numberSlip(x, v, spec) {
  if (!Number.isFinite(x) || !Number.isFinite(v)) return null;
  if (v === 0) return Math.abs(x) < 0.01 ? 'Very close. Did you round in between?' : null;
  const r = x / v, unit = spec.unit?.dim, text = spec.words || '';
  if (is(r, -1)) return 'The number is right, the sign is not.';
  if (Math.abs(r - 1) <= 0.012) return 'Very close. Calculate with all digits and round only at the end.';
  if (r <= 0 || Math.abs(v - 1) < 1e-9) return null; // everything is a "factor" of 1
  if (unit === 'pct1' && is(r, 0.01)) return 'That is the share as a decimal number. In percent it is 100 times as much.';
  if ([3.6, 12.96].some((k) => is(r, k) || is(r, 1 / k))) return 'Look at km/h and m/s again: do you multiply by 3.6 or divide?';
  const k = Math.round(Math.log10(r));
  if (k && is(r, 10 ** k)) return `Right digits, but ${k > 0 ? 'too big' : 'too small'} by a factor of ${tens(Math.abs(k))}. Check the units and the powers of ten.`;
  if (is(r, 60) || is(r, 1 / 60) || is(r, 3600) || is(r, 1 / 3600)) return 'Check the time: seconds, minutes or hours?';
  if (Number.isInteger(v) && Math.abs(v) < 20 && Number.isInteger(x)) return null; // 2 instead of 4 can be anything
  if (is(r, 2)) return 'Exactly twice as much as it should be. Is a ½ missing, or did you take a diameter for a radius?';
  if (is(r, 0.5)) return 'Exactly half of what it should be. Is a factor 2 missing?';
  if (is(x * v, 1)) return 'Upside down: numerator and denominator are swapped.';
  if (v > 0 && Math.abs(v - 1) > 0.05 && is(x, v * v)) return 'That is the square of the result. Is a root missing?';
  if (v > 0 && Math.abs(v - 1) > 0.05 && is(x, Math.sqrt(v))) return 'That is the root of the result. Is a square missing?';
  if (/anteil|wahrscheinlich|probab/i.test(text) && v < 1 && is(x, 1 - v)) return 'That is the opposite: together the two make 1.';
  const s = (n) => String(+Math.abs(n).toPrecision(6)).replace('.', '');
  const a = s(x), b = s(v);
  if (a.length === b.length && a.length > 1 && a.length < 6) { // 45 for 54
    const off = [...a].map((c, i) => (c === b[i] ? -1 : i)).filter((i) => i >= 0);
    if (off.length === 2 && off[1] === off[0] + 1 && a[off[0]] === b[off[1]] && a[off[1]] === b[off[0]]) return 'Two digits look swapped. Compare with your notes.';
  }
  return null;
}

/** r: what checkAnswer returned for the wrong answer. A short sentence, or null when nothing fits. */
export function slipOf(r, spec) {
  if (spec.kind === 'expression') {
    if (!r.ast) return null;
    const same = (k) => sameFunction(r.ast, spec, undefined, k);
    if (same(-1)) return 'Right, except for the sign of the whole expression.';
    for (const k of [2, 0.5, 3, 1 / 3, 4, 0.25]) if (same(k)) return 'Right form, but a constant factor is off.';
    return null;
  }
  if (spec.kind === 'set') {
    if (!r.values) return null;
    if (r.right) return `${r.right} of ${r.of} ${r.right === 1 ? 'is' : 'are'} right.${r.right === r.of - 1 ? ' Check the other one.' : ''}`;
    if (r.values.every((x) => spec.values.some((v) => is(x, -v)))) return 'The numbers are right, the signs are not.';
    if (spec.ordered && r.values.every((x) => spec.values.some((v) => Math.abs(x - v) < 1e-9))) return 'The right values, but in the wrong order.';
    return null;
  }
  return numberSlip(r.value, spec.value, spec);
}

/** Something to look at when no slip fits: a different question every time. */
const LOOK = ['Does the size of your result make sense?', 'Did you copy every number correctly?', 'Go through it line by line: where does a sign or a unit change?'];
let turn = 0;
export const lookAgain = () => LOOK[turn++ % LOOK.length];
