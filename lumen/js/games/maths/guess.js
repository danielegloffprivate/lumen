// Guess first, then calculate: set a gut feeling with the slider, work it out, see both on one scale.
import { exercise, h, rich, exprTex, linesEl, plane, actions, reveal, field } from './kit.js';
import { parse, evaluate, checkAnswer } from '../../math/expr.js';
import { bank, near, tolOf, place, LOG, nice, val, G, KMH, best, sig, fr, N, SUP } from '../../data/exercises/maths/guess.js';

const show = (t, v) =>
  `${t.u === 'Fr.' && t.d ? fr(+v.toFixed(2)) : N(t.sig ? sig(v, t.sig) : v, t.sig ? 12 : t.d)}${t.u === '°' ? '' : '\u00a0'}${t.u}`;
const showGuess = (t, v) => `${N(sig(v, t.log ? 2 : 4), 12)}${t.u === '°' ? '' : '\u00a0'}${t.u}`;

/* ---------------- reading what was typed ---------------- */
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
/** 1'806, 1 806, 1806 Fr., 3e8, 10⁵ → something the parser reads */
const clean = (src, t) =>
  String(src)
    .trim()
    .replace(/^(?:[a-zA-Z]\w*\s*)?[=≈]\s*/, '')
    .replace(/^(CHF|Fr\.?)\s*/i, '')
    .replace(new RegExp(`\\s*(?:CHF|Franken|Fr\\.?|Rp\\.?|%|°C?${t.u ? `|${esc(t.u)}` : ''})\\s*$`, 'i'), '')
    .replace(/['’]/g, '')
    .replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1')
    .replace(/(\d)[eE]([-+]?\d+)/g, '$1*10^($2)')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (s) => `^(${[...s].map((c) => Object.keys(SUP).find((k) => SUP[k] === c)).join('')})`);
/** → { ok } right, { say } not readable, { x, hint?, soft? } a wrong number */
function judge(src, t) {
  const s = clean(src, t);
  let xs;
  try {
    xs = [val(s, t.deg), val(s)];
  } catch {
    return { say: 'I can’t read that yet. Type a number or a calculation such as 12*1.5^2.' };
  }
  if (!Number.isFinite(xs[0]))
    return { say: checkAnswer(s, { kind: 'number', value: t.v }).message || 'Type numbers only, without letters or units.' };
  if (xs.some((x) => Math.abs(x - t.v) <= tolOf(t)) || (!(t.rel < 0.001) && checkAnswer(String(xs[0]), { kind: 'number', value: t.v }).ok))
    return { ok: true };
  const x = xs[0],
    r = x / t.v,
    is = (q) => Math.abs(r / q - 1) < 0.006;
  const hint = t.hints.find(([y]) => near(x, y, t))?.[1];
  if (hint) return { x, hint };
  if (t.u === '%' && is(0.01)) return { x, soft: true, hint: 'That is the share as a decimal number. Give it in percent: times 100.' };
  if (t.deg) {
    let y;
    try {
      y = val(t.c);
    } catch {
      /* no angle inside */
    }
    if (Number.isFinite(y) && near(x, y, t)) return { x, hint: 'Your calculator is set to radians. Switch it to degrees (DEG).' };
  }
  if (/km\/h/.test(t.q)) {
    if (t.u === 'km/h') {
      if (is(1 / 3.6)) return { x, hint: 'Das ist in m/s. Für km/h noch mal 3,6.' };
    } else if ([3.6, 1 / 3.6, 12.96, 1 / 12.96].some(is)) return { x, hint: KMH };
  }
  if (t.rel !== 0) {
    const k = Math.round(Math.log10(Math.abs(r)));
    if (r > 0 && k && is(10 ** k))
      return {
        x,
        hint: `Right digits, but ${k > 0 ? 'too big' : 'too small'} by a factor of ${N(10 ** Math.abs(k))}. Check the units and the powers of ten.`,
      };
    if (is(2)) return { x, hint: 'Exactly twice as big as it should be. Is there a ½ missing, or a diameter instead of a radius?' };
    if (is(0.5)) return { x, hint: 'Exactly half of what it should be. Is there a factor 2 missing?' };
    if (Math.abs(1 / t.v / x - 1) < 0.006 && Math.abs(t.v - 1) > 0.05) return { x, hint: 'Upside down: you divided the wrong way round.' };
    if (Math.abs(r - 1) < 0.03)
      return { x, soft: true, hint: 'Very close. Keep more digits while you calculate and round only at the end.' };
  }
  return { x };
}

/* ---------------- words and pictures ---------------- */
const PLACES = [
  'auf eine ganze Zahl',
  'auf eine Stelle nach dem Komma',
  'auf zwei Stellen nach dem Komma',
  'auf drei Stellen nach dem Komma',
];
const rounding = (t) =>
  (t.sig
    ? `Drei signifikante Stellen genügen.${t.v >= 1e6 || t.v < 1e-3 ? ' Zehnerpotenzen tippst du so: 3.2*10^5.' : ''}`
    : `Runde, falls nötig, ${PLACES[t.d]}.`) + (t.deg ? ' Winkel in Grad.' : '');
const times = (r) => N(sig(r, 2), r < 10 ? 1 : 0);
function distance(t, g) {
  const d = g - t.v,
    r = g / t.v,
    way = d > 0 ? 'too high' : 'too low',
    p = Math.abs(place({ ...t, v: g || t.min }) - place(t));
  if (Math.abs(d) <= 0.03 * t.v || p < 0.012) return 'Your guess was almost exactly right.';
  if (((t.u === '%' && t.max === 100) || t.u === '°' || t.u === '°C') && !t.log)
    return `Your guess was ${N(sig(Math.abs(d), 2), 1)}${{ '%': ' percentage points', '°': '°', '°C': ' °C' }[t.u]} ${way}.`;
  if (g <= 0) return 'Your guess was too low.';
  if (r >= 2) return `Your guess was ${times(r)} times too big.`;
  if (r <= 0.5) return `The result is ${times(1 / r)} times as big as your guess.`;
  return `Your guess was ${Math.round((100 * Math.abs(d)) / t.v)} % ${way}.`;
}
const degTex = (s) => s.replace(/\\(sin|cos|tan)\\left\(([\d{},]+)\\right\)/g, '\\$1\\left($2^\\circ\\right)');
const big = (x) => `\\displaystyle ${x}`;
/** long formulas shrink until they fit the card */
const fit = (el) =>
  el.querySelectorAll('.eq-main').forEach((m) => {
    if (m.scrollWidth > m.clientWidth) m.style.fontSize = `${Math.max(0.62, (0.98 * m.clientWidth) / m.scrollWidth)}em`;
  });
const stepsOf = (t) => [
  { tex: t.f },
  ...(t.pre || []).map(([note, x]) => ({ note, tex: x })),
  {
    note: 'Eingesetzt',
    tex: (t.deg ? degTex(exprTex(t.c)) : exprTex(t.c)).replace(
      /\\(?:operatorname|mathrm|text)\{ceil\}\s*\\left\((.*)\\right\)$/,
      '\\left\\lceil $1\\right\\rceil',
    ),
  },
];
const stepsEl = (t) =>
  h(
    'div',
    { class: 'card stack' },
    linesEl(stepsOf(t).map((l) => ({ ...l, tex: big(l.tex) }))),
    h('b', null, `${Math.abs((t.sig ? sig(t.v, t.sig) : +t.v.toFixed(t.d)) - t.v) < 1e-9 * t.v ? '=' : '≈'} ${show(t, t.v)}`),
  );

/** guess and result on one scale; the labels sit above and below the line, so they never meet */
function scaleEl(t, g) {
  const at = (v) => 100 * place({ ...t, v: v || t.min }),
    ticks = [];
  if (t.log) for (let k = Math.ceil(Math.log10(t.min) - 1e-9); 10 ** k <= t.max * 1.0001; k++) ticks.push(at(10 ** k));
  const label = (v, c, text) =>
    h(
      'div',
      { style: { position: 'relative', height: '1.5rem' } },
      h(
        'span',
        {
          style: {
            position: 'absolute',
            left: `${at(v)}%`,
            transform: `translateX(-${at(v)}%)`,
            whiteSpace: 'nowrap',
            color: c,
            fontWeight: 650,
            fontSize: text.length > 27 ? 'var(--fs-sm, .85rem)' : null,
          },
        },
        text,
      ),
    );
  const bar = (v, c) =>
    h('i', { style: { position: 'absolute', left: `calc(${at(v)}% - 3px)`, top: 0, width: '6px', height: '24px', background: c } });
  return h(
    'div',
    { class: 'card' },
    label(g, 'var(--accent)', `Your guess: ${showGuess(t, g)}`),
    h(
      'div',
      { style: { position: 'relative', height: '24px', margin: '.2rem 0' }, 'aria-hidden': 'true' },
      h('i', { style: { position: 'absolute', left: 0, right: 0, top: '11px', height: '2px', background: 'var(--line)' } }),
      ticks.map((p) =>
        h('i', {
          style: { position: 'absolute', left: `calc(${p}% - 1px)`, top: '7px', width: '2px', height: '10px', background: 'var(--faint)' },
        }),
      ),
      bar(t.v, 'var(--draw-b)'),
      bar(g, 'var(--accent)'),
    ),
    label(t.v, 'var(--draw-b)', `Result: ${show(t, t.v)}`),
    h('p', { style: { margin: '.6rem 0 0' } }, distance(t, g)),
    t.log ? h('div', { class: 'small muted' }, 'Each tick on the line is ten times the one before.') : null,
  );
}
function plotEl({ x, top, bot, fns = [], bars, poly, names, from }) {
  const f = (src) => {
      const a = parse(src);
      return (v) => evaluate(a, { x: v });
    },
    F = fns.map(f),
    hi = poly ? Math.max(...poly.map((q) => q[1])) : best((v) => Math.max(...F.map((k) => k(v))), x[0], x[1]);
  const unit = (len) => [0.5, 1, 2, 5, 10, 20, 50, 100].find((k) => len / k <= 8),
    span = x[1] * 1.12,
    p = plane({
      x: [0, span],
      y: [0, hi * 1.12],
      height: 200,
      grid: unit(span),
      gridY: unit(hi * 1.12),
      xName: names?.[0] || 'x',
      yName: names?.[1] || '',
      label: 'the area you are looking for',
    });
  if (top) {
    const T = f(top),
      B = f(bot),
      xs = Array.from({ length: 81 }, (_, i) => x[0] + ((x[1] - x[0]) * i) / 80);
    p.area([...xs.map((v) => [v, T(v)]), ...xs.reverse().map((v) => [v, B(v)])], { c: 'b', o: 0.3 });
  }
  (bars || []).forEach(([a, b, y]) => {
    p.area(
      [
        [a, 0],
        [a, y],
        [b, y],
        [b, 0],
      ],
      { c: 'b', o: 0.3 },
    );
    p.line([a, y], [b, y], { c: 'b' }).line([b, 0], [b, y], { c: 'b' }).line([a, 0], [a, y], { c: 'b' });
  });
  if (poly) {
    p.area(poly, { c: 'b', o: 0.3 });
    poly.slice(1).forEach((q, i) => p.line(poly[i], q, { c: 'b', w: 3 }));
  }
  F.forEach((k, i) => p.fn(k, { c: i ? 'c' : 'b', from: from || 0, to: span }));
  return h('div', { class: 'card' }, p.el);
}

const seen = {}; // verify: where the results sit on their sliders
/** all numbers of the question, in order */
const numbers = (q) =>
  [
    ...q
      .replace(/\\text\{[^}]*\}|\\d?frac/g, ' ')
      .replace(/(\d)[ \u202f](?=\d{3}(?!\d))/g, '$1')
      .replace(/\{,\}/g, ',')
      .replace(/\\cdot 10\^\{(-?\d+)\}/g, 'e$1')
      .replace(/ · 10⁸/g, 'e8')
      .matchAll(/(?:(?<![\dA-Za-z)])[-−])?\d+(?:,\d+)?(?:e-?\d+)?/g),
  ].map((m) => +m[0].replace('−', '-').replace(',', '.'));

export default exercise({
  id: 'guess',
  bank,

  play(stage, t, ctx) {
    const question = () => [
      h('p', { class: 'ex-goal' }, rich(t.q)),
      t.need
        ? h(
            'div',
            { class: 'small muted' },
            'Rechne mit ',
            ...t.need
              .split(', ')
              .flatMap((x, i, l) => [
                h(
                  'span',
                  { style: { whiteSpace: 'nowrap', display: 'inline-block' } },
                  rich(x.replace(/\$(.+)\$/, '${$1}$') + (i < l.length - 1 ? ',' : '.')),
                ),
                ' ',
              ]),
          )
        : null,
      t.plot ? plotEl(t.plot) : null,
    ];
    const steps = t.log ? 160 : Math.round((t.max - t.min) / Math.max(nice((t.max - t.min) / 200, LOG), t.d === 0 && !t.sig ? 1 : 0));
    const at = (i) =>
      i <= 0
        ? t.min
        : i >= steps
          ? t.max
          : t.log
            ? sig(t.min * (t.max / t.min) ** (i / steps), 2)
            : sig(t.min + ((t.max - t.min) * i) / steps, 6);
    let g = at(Math.round(steps / 2)),
      moved = false;

    const guess = () => {
      const len = Math.max(showGuess(t, t.max).length, showGuess(t, g).length); // long numbers with a long unit must fit a 320 px phone
      const out = h(
        'div',
        {
          class: 'num',
          style: { fontSize: len > 20 ? '1.15rem' : len > 16 ? '1.35rem' : '1.9rem', fontWeight: 700, color: 'var(--accent)' },
          'aria-live': 'polite',
        },
        showGuess(t, g),
      );
      const input = h('input', {
        type: 'range',
        min: 0,
        max: steps,
        step: 1,
        'aria-label': 'your guess',
        style: { width: '100%', height: '44px', margin: 0, accentColor: 'var(--accent)' },
        oninput: () => {
          moved = true;
          g = at(+input.value);
          out.textContent = showGuess(t, g);
          input.setAttribute('aria-valuetext', showGuess(t, g));
        },
      });
      input.value = Math.round(steps / 2);
      input.setAttribute('aria-valuetext', showGuess(t, g));
      stage.replaceChildren(
        ...question().filter(Boolean),
        h(
          'div',
          { class: 'card' },
          h('div', { class: 'small muted' }, 'What does your gut say?'),
          out,
          input,
          h(
            'div',
            { class: 'row small muted', style: { justifyContent: 'space-between', flexWrap: 'wrap' } },
            h('span', null, showGuess(t, t.min)),
            h('span', null, showGuess(t, t.max)),
          ),
        ),
        h(
          'button',
          {
            class: 'btn primary block',
            onclick: () => {
              if (!moved) return ctx.say(null, 'Move the slider to your guess first. A wrong guess costs nothing.');
              ctx.say();
              calculate();
            },
          },
          'That’s my guess',
        ),
      );
    };

    const calculate = () => {
      let misses = 0,
        formula = false;
      const answer = field('Your result', { kind: 'number', placeholder: 'result or calculation', onSubmit: check });
      answer.input.style.minWidth = 0;
      if (t.u) answer.input.parentElement.append(h('span', { class: 'math-label' }, t.u));
      const key = (label, text) =>
        h(
          'button',
          {
            type: 'button',
            class: 'math-key',
            onpointerdown: (e) => e.preventDefault(),
            onclick: () => {
              const i = answer.input;
              i.setRangeText(text, i.selectionStart ?? i.value.length, i.selectionEnd ?? i.value.length, 'end');
              i.dispatchEvent(new Event('input', { bubbles: true }));
              i.focus();
            },
          },
          label,
        );
      answer.el
        .querySelector('.math-keys')
        .append(key('·', '*'), key('+', '+'), ...(t.deg ? ['sin', 'cos', 'tan'].map((s) => key(s, `${s}(`)) : []));
      const help = h('div'),
        way = h(
          'button',
          {
            class: 'btn ghost',
            onclick: () => {
              ctx.slip();
              if (formula || misses > 1) {
                ctx.say();
                return finish(true);
              }
              formula = true;
              help.replaceChildren(h('div', { class: 'card' }, linesEl([{ tex: big(t.f) }])));
              fit(help);
              way.textContent = SHOW;
              ctx.say();
            },
          },
          'Show me the formula',
        );
      const SHOW = 'Show me the calculation';
      stage.replaceChildren(
        ...question().filter(Boolean),
        h('div', { class: 'small' }, 'Your guess: ', h('b', { style: { color: 'var(--accent)' } }, showGuess(t, g))),
        h('div', { class: 'ex-do' }, h('b', null, 'Rechne jetzt nach. '), rounding(t)),
        help,
        answer.el,
        actions(h('button', { class: 'btn primary', onclick: check }, 'Check'), way),
      );
      answer.focus();
      reveal(stage.querySelector('.ex-do'), 'center');
      function check() {
        if (!answer.value().trim()) return ctx.say(null, 'Type your result first.', { field: answer });
        const r = judge(answer.value(), t);
        if (r.ok) {
          ctx.say();
          return finish();
        }
        if (r.say || r.soft) return ctx.say(null, r.say || r.hint, { field: answer });
        misses++;
        answer.mark(false);
        if (misses > 1) way.textContent = SHOW;
        ctx.slip(
          r.hint ||
            (r.x < 0
              ? 'The result can’t be negative here.'
              : `Your result is ${r.x > t.v ? 'too big' : 'too small'}.${misses > 1 ? ' Compare with «Show me the calculation».' : ' Write down the formula first, then put in the numbers.'}`),
          { field: answer },
        );
      }
    };

    const finish = (shown) => {
      stage.replaceChildren(...question().filter(Boolean), ...(shown ? [stepsEl(t)] : []), scaleEl(t, g));
      fit(stage);
      ctx.done(true, t.why);
    };
    guess();
  },

  verify(t) {
    const bad = [],
      say = (s) => bad.push(`${t.k}: ${s}`),
      n = numbers(t.q),
      want = G[t.k][1](n, t);
    if (!(t.v > 0) || !Number.isFinite(t.v)) say(`odd result ${t.v}`);
    if (!(Math.abs(want - t.v) <= Math.max(0.003 * t.v, t.rel === 0 ? 0 : 0.4 * 10 ** -t.d * (t.sig ? 0 : 1))))
      say(`result ${t.v}, but the question gives ${want}, numbers ${n.join(' ; ')}`);
    const p = place(t);
    if (!(p > 0.07 && p < 0.93)) say(`result at the edge of the slider (${p.toFixed(2)})`);
    const s = (seen[t.k] ||= []);
    s.push(p);
    if (s.length === 60 && Math.max(...s) - Math.min(...s) < 0.25) say('result always at the same place of the slider');
    if (/undefined|NaN|\[object|Infinity|ß/.test(JSON.stringify([t.q, t.need, t.f, t.pre, t.hints, t.why, t.c]))) say('odd text');
    if (/\d\.\d/.test(t.q + t.why + (t.need || '') + JSON.stringify(t.pre || ''))) say('decimal point in a German text');
    const typed = (v) => (t.sig ? String(sig(v, t.sig)) : v.toFixed(t.d));
    if (!judge(typed(t.v), t).ok || !judge(typed(t.v).replace('.', ','), t).ok || !judge(t.c, t).ok)
      say(`rounded result ${typed(t.v)} is refused`);
    for (const [y, text] of t.hints) {
      const r = judge(String(y), t);
      if (r.ok) say(`wrong result ${y} is accepted`);
      else if (r.hint !== text) say(`hint for ${y} is not the one shown: ${r.hint || r.say}`);
    }
    return bad;
  },
});
