// Guess the number: set your gut feeling with a slider, see guess and result on one scale, then answer the question behind it.
// A guess that is far off costs nothing; only the follow-up question counts.
import { exercise, h, rich, options, markOption } from './kit.js';
import { calm } from '../../core/motion.js';

const sig = (v, n) => +v.toPrecision(n);
/** the round step (1, 2, 5, 10 …) that is not bigger than x */
const nice = (x) => { const p = 10 ** Math.floor(Math.log10(x) + 1e-9); return +([5, 2, 1].find((k) => k * p <= x * (1 + 1e-9)) * p).toPrecision(2); };
const whole = (t) => [t.v, t.min, t.max].every(Number.isInteger);
const place = (t, v) => 100 * (t.log ? Math.log(v / t.min) / Math.log(t.max / t.min) : (v - t.min) / (t.max - t.min));
const BIG = { de: ['Mio.', 'Mrd.', 'Billionen', 'Billiarden', 'Trillionen'], en: ['million', 'billion', 'trillion', 'quadrillion', 'quintillion'], fr: ['millions', 'milliards', 'billions', 'billiards', 'trillions'] };
/** 8848.5 → "8848,5", 13e6 → "13 Mio.", 3e-7 → "3 · 10⁻⁷" (four digits stay together, they may be a year) */
function show(v, L = 'de') {
  const x = Math.abs(v), k = Math.floor(Math.log10(x) / 3 + 1e-9) - 2, e = Math.floor(Math.log10(x) + 1e-9);
  if (x >= 1e6 && k < 5) { const n = +(v / 10 ** (3 * k + 6)).toPrecision(6); return `${show(n, L)}\u00a0${Math.abs(n) === 1 ? BIG[L][k].replace(L === 'de' ? /en$/ : /s$/, '') : BIG[L][k]}`; }
  if (x && (x >= 1e6 || x < 1e-4)) return `${show(+(v / 10 ** e).toPrecision(4), L)} · 10${String(e).replace(/./g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]))}`;
  const [a, b] = String(+v.toPrecision(10)).split('.');
  return (a.replace('-', '').length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, '\u202f') : a).replace('-', '−') + (b ? (L === 'en' ? '.' : ',') + b : '');
}

export default exercise({
  id: 'gauge', name: 'Guess the number', icon: 'sliders', blurb: 'Set your gut feeling, then see how close you were',

  play(stage, t, ctx) {
    const L = { englisch: 'en', franzoesisch: 'fr' }[ctx.option] || 'de', unit = t.u ? (/^°$/.test(t.u) ? '°' : `\u00a0${t.u}`) : '', N = (v) => show(v, L) + unit;
    const step = Math.max(nice((t.max - t.min) / 200), whole(t) ? 1 : 0), steps = t.log ? 160 : Math.round((t.max - t.min) / step);
    const at = (i) => (i <= 0 ? t.min : i >= steps ? t.max : t.log ? (whole(t) ? Math.round : (x) => x)(sig(t.min * (t.max / t.min) ** (i / steps), 2)) : sig(t.min + i * step, 8));
    const question = () => h('p', { class: 'ex-goal' }, rich(t.q));
    let pos = Math.round(steps / 2), moved = false;

    const guess = () => {
      const len = Math.max(N(t.max).length, N(at(pos)).length, N(at(1)).length); // long numbers must fit a 320 px phone
      const out = h('div', { class: 'num', style: { fontSize: len > 24 ? '1.05rem' : len > 14 ? '1.3rem' : '2.1rem', lineHeight: '1.25', fontWeight: 700, color: 'var(--accent)', textAlign: 'center', minHeight: '2.6rem', display: 'grid', placeItems: 'center' } });
      const input = h('input', { type: 'range', min: 0, max: steps, step: 1, 'aria-label': 'your guess', style: { display: 'block', width: '100%', height: '44px', margin: 0, accentColor: 'var(--accent)', touchAction: 'pan-y' }, oninput: () => set(+input.value) });
      const paint = () => { out.textContent = N(at(pos)); input.setAttribute('aria-valuetext', N(at(pos))); };
      const set = (p) => { moved = true; pos = Math.min(steps, Math.max(0, p)); input.value = pos; paint(); };
      const nudge = (d, label, sign) => h('button', { class: 'btn', 'aria-label': label, style: { minWidth: '48px', padding: 0, fontSize: '1.4rem' }, onclick: () => set(pos + d) }, sign);
      input.value = pos; paint();
      stage.replaceChildren(question(), h('div', { class: 'card' },
        h('div', { class: 'small muted center' }, 'What does your gut say?'), out,
        h('div', { class: 'row', style: { gap: '.7rem' } }, nudge(-1, 'a little less', '−'), h('div', { class: 'grow', style: { minWidth: 0 } }, input), nudge(1, 'a little more', '+')),
        h('div', { class: 'row small muted', style: { justifyContent: 'space-between', marginTop: '.35rem' } }, [t.min, t.max].map((v, i) => h('span', { style: { flex: '0 1 auto', minWidth: 0, textAlign: i ? 'right' : 'left' } }, N(v).replace(/\u00a0/g, ' '))))),
      h('button', { class: 'btn primary block', onclick: () => { if (!moved) return ctx.say(null, 'Move the slider to your guess first. A wrong guess costs nothing.'); ctx.say(); reveal(); } }, 'That’s my guess'));
    };

    const reveal = () => {
      const g = at(pos), hit = t.log ? Math.max(g / t.v, t.v / g) <= 1 + t.tol : Math.abs(g - t.v) <= t.tol * (t.max - t.min);
      const list = options(t.ask.o, 0, (ok, i, b) => {
        markOption(list, b, ok);
        if (!ok) return ctx.slip('Not this one. Look at the number again and choose once more.');
        way.remove(); ctx.say(); ctx.done(true, t.end);
      });
      const way = h('button', { class: 'btn ghost block', onclick: () => {
        ctx.slip(); const b = [...list.children].find((x) => !x.disabled && x.dataset.right);
        markOption(list, b, true); way.remove(); ctx.say(); ctx.done(true, t.end);
      } }, 'Show me the answer');
      const want = h('div', null, rich(t.ask.o[0])).textContent;
      [...list.children].forEach((b) => { if (b.textContent === want) b.dataset.right = 1; });
      const ask = h('div', { class: 'ex-do' }, h('b', null, 'Now this one counts. '), rich(t.ask.q));
      stage.replaceChildren(question(), scale(g, hit), ask, list, way);
      list.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };

    /** guess (above) and result (below) on the same line, the way between them hatched */
    const scale = (g, hit) => {
      const a = place(t, g), b = place(t, t.v), ticks = [], lo = Math.min(a, b);
      if (t.log) for (let k = Math.ceil(Math.log10(t.min) - 1e-9); 10 ** k <= t.max * 1.0001; k++) ticks.push(place(t, 10 ** k)); else ticks.push(0, 25, 50, 75, 100);
      const label = (p, c, what, v) => h('div', { style: { display: 'flex' } }, h('div', { style: { flex: `${p} 1 0` } }), h('div', { style: { flex: '0 1 auto', color: c, lineHeight: 1.3 } }, h('span', { class: 'small' }, `${what} `), h('b', { class: 'num', style: { overflowWrap: 'anywhere', fontSize: '1.1rem' } }, N(v))), h('div', { style: { flex: `${100 - p} 1 0` } }));
      const pin = (p, c, up) => h('i', { style: { position: 'absolute', left: `calc(${p}% - 3px)`, top: up ? 0 : '14px', width: '6px', height: '22px', background: c } });
      const gap = h('i', { style: { position: 'absolute', left: `${lo}%`, width: `${Math.abs(a - b)}%`, top: '13px', height: '10px', transformOrigin: a < b ? 'left' : 'right', background: 'repeating-linear-gradient(135deg, var(--faint) 0 2px, transparent 2px 7px)' } });
      if (!calm()) gap.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 250, easing: 'ease-out' });
      const f = Math.max(g / t.v, t.v / g), d = Math.abs(sig(g - t.v, 7)), more = g > t.v;
      const off = d < 1e-9 ? 'Exactly right.' : t.log && f >= 1.95 ? `The result is about ${show(sig(f, 2), L)} times ${more ? 'smaller' : 'bigger'}.` : `Your guess is ${show(d, L)}${/^%/.test(t.u || '') ? ' points' : unit} too ${more ? 'high' : 'low'}.`;
      return h('div', { class: 'card' }, label(a, 'var(--accent)', 'Your guess', g),
        h('div', { style: { position: 'relative', height: '36px', margin: '.35rem 0' }, 'aria-hidden': 'true' },
          h('i', { style: { position: 'absolute', left: 0, right: 0, top: '17px', height: '2px', background: 'var(--line-2)' } }),
          ticks.map((p) => h('i', { style: { position: 'absolute', left: `calc(${p}% - 1px)`, top: '12px', width: '2px', height: '12px', background: 'var(--line-2)' } })), gap, pin(a, 'var(--accent)', true), pin(b, 'var(--text)')),
        label(b, 'var(--text)', 'Result', t.v),
        h('p', { class: 'small', style: { margin: '.7rem 0 0' } }, h('b', null, hit ? 'Good feeling. ' : ''), off, hit ? '' : ' That costs nothing.'),
        t.log ? h('div', { class: 'small muted' }, 'Each tick on the line is ten times the one before.') : null);
    };
    guess();
  },

  verify(t) {
    const bad = [], text = JSON.stringify(t);
    if (/undefined|NaN|\[object|ß/.test(text)) bad.push('odd text');
    if (![t.v, t.min, t.max, t.tol].every(Number.isFinite) || !(t.min < t.max)) return [...bad, 'numbers missing'];
    if (t.log && !(t.min > 0)) return [...bad, 'log needs min > 0'];
    if (!(t.tol > 0)) bad.push('no tolerance');
    const p = place(t, t.v);
    if (!(p > 4 && p < 96)) bad.push(`result at the edge of the slider (${p.toFixed(0)} %)`);
    if (Math.abs(p - 50) < 3) bad.push('result right in the middle, where the slider starts');
    if (!t.q || !t.end) bad.push('no question or end');
    if (!t.ask?.q || t.ask.o?.length < 2 || new Set(t.ask.o).size !== t.ask.o.length) bad.push('follow-up question');
    return bad;
  },
});
