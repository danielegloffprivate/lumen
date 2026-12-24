// Random numbers and the colours of drawings, shared by the maths exercises and the hands-on ones.
import { shuffle } from '../core/ui.js';

export const R = {
  /** whole number from a to b, never one of `not` */
  int(a, b, ...not) {
    let v;
    do v = a + Math.floor(Math.random() * (b - a + 1));
    while (not.includes(v));
    return v;
  },
  pick: (list) => list[Math.floor(Math.random() * list.length)],
  shuffle,
};
export const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};
export const C = { a: 'var(--accent)', b: 'var(--draw-b)', c: 'var(--draw-c)', t: 'var(--text)', m: 'var(--faint)', g: 'var(--good)' };
