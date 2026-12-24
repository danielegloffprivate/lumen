// Draw the derivative: read slopes off a curve and watch f′ appear – and backwards: areas become heights of F.
import { exercise, h, rich, tex, plane, slider, num, actions, reveal, field } from './kit.js';
import { calc } from '../../math/expr.js';
import { bank, near, rhs, PI, T, seq, P, part, fnOf } from '../../data/exercises/maths/slope.js';

/** keeps formulas, their full stop and «s-t» on one line, and closes the gap in ]−∞ */
const tidy = (s) =>
  String(s)
    .replace(/\$([a-zA-Z])\$-\$([a-zA-Z])\$/g, '$$$1\\text{-}$2$$')
    .replace(/\$-(?=[$A-Z])/g, '$\u2011')
    .replace(/\$([^$]+)\$([.,:?]?)/g, (_, m, end) => {
      const x = m.replace(/\]-/g, ']{-}');
      return `$${x.length < 60 ? `{${x}}` : x}${end ? `\\text{${end}}` : ''}$`;
    });
const said = (s) => rich(tidy(s));
/** 1.57… → «π/2» when the axis counts in π */
const lab = (v, pi) => {
  if (!pi) return num(v, 2);
  const [n, d] = part(v / PI);
  if (!n) return '0';
  return `${n < 0 ? '−' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}π${d > 1 ? `/${d}` : ''}`;
};
const stepFor = (span, most = 7) => (span < 2.7 ? 0.5 : 0) || [1, 2, 5, 10, 20, 50, 100, 200].find((q) => span / q <= most) || 500;
const span = (es, a, b, extra = []) => {
  const v = [0, ...extra];
  for (const e of es) {
    const f = fnOf(e);
    for (let i = 0; i <= 80; i++) {
      const y = f(a + ((b - a) * i) / 80);
      if (Number.isFinite(y)) v.push(y);
    }
  }
  const lo = Math.min(...v),
    hi = Math.max(...v),
    pad = (hi - lo) * 0.09 || 1;
  return [lo ? lo - pad : -pad * 0.4, hi ? hi + pad : pad * 0.4];
};
/** plane with its numbers in the margins, where no curve runs through them */
function board({ x, y, from = x[0], height = 182, up = '', xn = 'x', pi, gx = 1, label, equal }) {
  const gy = stepFor(y[1] - y[0]),
    grid = pi || gx;
  const p = plane({ x, y, height, grid, gridY: gy, numbers: false, equal, label });
  const clear = p.clear;
  p.clear = () => {
    clear();
    const [x0, x1] = x,
      [y0, y1] = y;
    for (let v = Math.ceil(x0 / grid - 1e-9) * grid; v <= x1 + 1e-9; v += grid)
      if (xn.length > 1 || p.X(v) < p.W - 24) p.text(v, y0, lab(v, pi), { dy: 15, size: 12, c: 'm' });
    for (let v = Math.ceil(y0 / gy) * gy; v <= y1 + 1e-9; v += gy)
      if (p.Y(v) - p.Y(y1) > 4) p.text(x0, v, num(v, 2), { dx: -4, dy: 4, size: num(v, 2).length > 3 ? 11 : 12, anchor: 'end', c: 'm' });
    p.text(x0, y1, up, { dx: -24, dy: -5, anchor: 'start', size: 13 });
    if (xn.length > 1) p.text(x1, y1, `${xn} →`, { dx: 8, dy: -5, anchor: 'end', size: 13 });
    else p.text(x1, y0, xn, { dx: 10, dy: 15, anchor: 'end', size: 13 });
    return p;
  };
  p.hole = (px, py, c) => {
    p.dot(px, py, { c, r: 4, ring: true });
    const e = p.svg.lastChild;
    e.removeAttribute('stroke-dasharray');
    e.style.fill = 'var(--card)';
    return p;
  };
  /** the whole graph; pieces that do not meet end in a dot (belongs to it) or a ring */
  p.graph = (e, o = {}, ends = false) => {
    if (!Array.isArray(e)) return p.fn(fnOf(e), { from, to: x[1], ...o });
    e.forEach(([a, b, s]) => p.fn(fnOf(s), { from: Math.max(a, x[0]), to: Math.min(b, x[1]), ...o }));
    e.slice(1).forEach(([a, , s], i) => {
      const l = fnOf(e[i][2])(a),
        r = fnOf(s)(a);
      if (Math.abs(l - r) > 1e-6 && Math.max(Math.abs(l), Math.abs(r)) <= Math.max(-y[0], y[1])) {
        p.hole(a, l, o.c || 't');
        if (ends) p.dot(a, r, { c: o.c || 't', r: 4 });
        else p.hole(a, r, o.c || 't');
      }
    });
    return p;
  };
  /** a short piece of a line with slope m, always the same length on the screen */
  p.piece = (px, py, m, { L = 34, ...o } = {}) => {
    const ux = p.X(1) - p.X(0),
      uy = p.Y(0) - p.Y(1),
      d = L / Math.hypot(ux, m * uy);
    const l = Math.max(px - d, x[0]),
      q = Math.min(px + d, x[1]);
    return p.line([l, py + m * (l - px)], [q, py + m * (q - px)], { c: 'a', w: 4, ...o });
  };
  p.guide = (px) => p.line([px, y[0]], [px, y[1]], { c: 'a', w: 1.5, dash: true });
  return p.clear();
}
const btn = (text, f, cls = '') => h('button', { class: `btn ${cls}`, onclick: f }, text);
const goalEl = (t) => h('p', { class: 'ex-goal' }, said(t.goal));
const snap = (v, s) => +(Math.round(v / s) * s).toFixed(6);

/* ================ playing ================ */
const MODES = {
  /* the slope at each x, set as the height of a dot below */
  slope(stage, t, ctx) {
    const { xs, D } = t,
      n = t.n,
      L = (i) => `${n.v} = ${lab(xs[i], t.pi)}`,
      tol = t.tol || 1e-6;
    const G = xs.map(() => 0),
      touched = new Set(),
      f = fnOf(t.f);
    let sel = 0,
      over = false;
    const up = board({
      x: t.x,
      y: span([t.f], t.from ?? t.x[0], t.x[1]),
      from: t.from,
      up: n.up,
      xn: n.xn,
      pi: t.pi,
      gx: t.gx,
      label: 'the given graph',
    });
    const low = board({
      x: t.x,
      y: [-t.r * 1.08, t.r * 1.08],
      from: t.from,
      up: n.low,
      xn: n.xn,
      pi: t.pi,
      gx: t.gx,
      label: 'the slopes you set',
    });
    const picks = xs.map((x, i) => btn(lab(x, t.pi), () => pick(i)));
    const row = h('div', { class: 'pick-row', role: 'group', 'aria-label': 'Choose the place' }, picks);
    const sl = slider({
      name: n.sl,
      min: -t.r,
      max: t.r,
      step: t.step,
      value: 0,
      label: 'slope',
      onInput: (v) => {
        G[sel] = v;
        touched.add(sel);
        draw();
      },
    });
    const none = t.none
      ? btn(
          'Not differentiable here',
          () => {
            G[sel] = null;
            touched.add(sel);
            draw();
          },
          'ghost block',
        )
      : null;
    const acts = actions(btn('Check my derivative', check, 'primary'), btn('Show me', show, 'ghost'));
    const good = (i) => (D[i] == null ? G[i] === null : near(G[i], D[i], tol));
    low.onTap((x, y) => {
      if (over) return;
      sel = xs.reduce((b, q, i) => (Math.abs(q - x) < Math.abs(xs[b] - x) ? i : b), 0);
      G[sel] = Math.max(-t.r, Math.min(t.r, snap(y, t.step)));
      touched.add(sel);
      draw();
    });
    const pick = (i) => {
      sel = i;
      draw();
    };
    function draw() {
      up.clear();
      low.clear();
      if (!over) {
        up.guide(xs[sel]);
        low.guide(xs[sel]);
      }
      up.graph(t.f, { c: 't' });
      if (over) low.graph(t.d, { c: 'g', w: 3 });
      xs.forEach((x, i) => {
        if (G[i] != null && (i === sel || over)) up.piece(x, f(x), G[i], over ? { c: 'a', w: 3, L: 20 } : {});
        up.dot(x, f(x), { c: i === sel && !over ? 'a' : 't', r: i === sel && !over ? 4.5 : 3.5 });
        const c = i === sel && !over ? 'a' : 'b';
        if (G[i] === null) low.text(x, 0, '×', { c, size: 24, dy: 8 });
        else low.dot(x, G[i], touched.has(i) || over ? { c, r: i === sel ? 7 : 6 } : { c, r: 6, ring: true });
      });
      sl.set(G[sel] ?? 0);
      if (G[sel] === null) sl.el.lastChild.textContent = '–';
      picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel && !over)));
      none?.setAttribute('aria-pressed', String(G[sel] === null));
    }
    function hint(i) {
      const d = D[i],
        g = G[i];
      if (d === null) return `Look closely at ${L(i)}: the curve has a corner. From the left it has another slope than from the right.`;
      if (g === null) return `At ${L(i)} the curve is smooth. One tangent fits there, so there is a slope.`;
      if (near(d, 0)) return `At ${L(i)} the curve is flat. Which slope does a horizontal tangent have?`;
      const dir = d > 0 ? 'rising' : 'falling';
      if (g * d <= 0) return `At ${L(i)} the curve is ${dir}, so the slope must be ${d > 0 ? 'positive' : 'negative'}.`;
      return `At ${L(i)} the curve is ${dir}, that is right, but it is ${Math.abs(d) > Math.abs(g) ? 'steeper' : 'less steep'} than your yellow line.`;
    }
    function check() {
      const i = xs.findIndex((_, k) => !good(k));
      if (i < 0) {
        over = true;
        draw();
        row.remove();
        none?.remove();
        acts.remove();
        sl.el.remove();
        return ctx.done(true, t.why);
      }
      const known = xs.findIndex((_, k) => !good(k) && touched.has(k)),
        k = known < 0 ? i : known;
      sel = k;
      draw();
      if (known < 0) return ctx.say(null, `You have not set ${L(k)} yet. Turn the yellow line until it touches the curve there.`);
      ctx.slip(hint(k));
    }
    function show() {
      const i = xs.findIndex((_, k) => !good(k));
      if (i < 0) return check();
      ctx.slip();
      sel = i;
      G[i] = D[i];
      touched.add(i);
      draw();
      ctx.say(
        null,
        D[i] === null
          ? `At ${L(i)} there is a corner: left and right slopes differ, so there is no derivative.`
          : `At ${L(i)} the slope is ${num(D[i], 2)}. Compare the yellow line with the curve.`,
      );
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, up.el, low.el), row, sl.el, none ?? '', acts);
    draw();
  },

  /* backwards: f is given, the heights of F are wanted. change of F = area under f */
  build(stage, t, ctx) {
    const { xs, V, fix } = t,
      n = t.n,
      tol = t.tol || 1e-6,
      L = (i) => lab(xs[i], t.pi),
      f = fnOf(t.f);
    const G = xs.map(() => V[fix]),
      touched = new Set([fix]);
    const order = [...seq(fix + 1, xs.length - fix - 1), ...seq(0, fix).reverse()];
    let sel = order[0],
      over = false;
    const from = (i) => (i > fix ? i - 1 : i + 1);
    const up = board({
      x: t.x,
      y: span([t.f], t.from ?? t.x[0], t.x[1]),
      from: t.from,
      up: n.up,
      xn: n.xn,
      pi: t.pi,
      gx: t.gx,
      label: 'the given graph',
    });
    const [lo, hi] = t.r,
      low = board({
        x: t.x,
        y: [lo - (hi - lo) * 0.05, hi + (hi - lo) * 0.05],
        from: t.from,
        up: n.low,
        xn: n.xn,
        pi: t.pi,
        gx: t.gx,
        label: 'the heights you set',
      });
    const picks = xs.map((x, i) =>
      btn(L(i), () => {
        sel = i;
        draw();
      }),
    );
    picks[fix].disabled = true;
    const row = h('div', { class: 'pick-row', role: 'group', 'aria-label': 'Choose the place' }, picks);
    const sl = slider({
      name: n.sl,
      min: lo,
      max: hi,
      step: t.step,
      value: V[fix],
      label: 'height',
      onInput: (v) => {
        G[sel] = v;
        touched.add(sel);
        draw();
      },
    });
    const acts = actions(btn('Check my graph', check, 'primary'), btn('Show me', show, 'ghost'));
    const good = (i) => near(G[i], V[i], tol);
    low.onTap((x, y) => {
      if (over) return;
      const i = xs.reduce((b, q, k) => (Math.abs(q - x) < Math.abs(xs[b] - x) ? k : b), 0);
      if (i === fix) return ctx.say(null, 'This dot is given. The others start from it.');
      sel = i;
      G[i] = Math.max(lo, Math.min(hi, snap(y, t.step)));
      touched.add(i);
      draw();
    });
    function draw() {
      up.clear();
      low.clear();
      if (!over) {
        const [a, b] = [xs[from(sel)], xs[sel]].sort((p, q) => p - q),
          eps = 1e-9;
        for (const [s, c] of [
          [1, 'a'],
          [-1, 'c'],
        ])
          up.area(
            [
              [a, 0],
              ...seq(0, 61).map((k) => {
                const x = Math.min(b - eps, a + eps + ((b - a) * k) / 60);
                return [x, Math.max(0, f(x) * s) * s];
              }),
              [b, 0],
            ],
            { c, o: 0.35 },
          );
        low.guide(xs[sel]);
      }
      up.graph(t.f, { c: 't' });
      if (over) low.graph(t.F, { c: 'g', w: 3 });
      xs.forEach((x, i) => {
        const c = i === fix ? 't' : i === sel && !over ? 'a' : 'b';
        low.dot(x, G[i], touched.has(i) || over ? { c, r: i === sel && !over ? 7 : 6 } : { c, r: 6, ring: true });
      });
      sl.set(G[sel]);
      picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel && !over)));
    }
    function hint(i) {
      const j = from(i),
        s = Math.sign(xs[i] - xs[j]),
        want = (V[i] - V[j]) * s,
        got = (G[i] - V[j]) * s,
        [a, b] = i > j ? [j, i] : [i, j],
        way = `From ${n.v} = ${L(a)} to ${L(b)},`;
      if (near(want, 0, tol)) return `${way} the areas above and below the axis cancel (or there is none). ${n.F} ends at the same height.`;
      const w = want > 0 ? 'rise' : 'fall';
      if (want * got <= 0)
        return `${way} the area lies ${want > 0 ? 'above' : 'below'} the axis, so ${n.F} must ${w}.${s < 0 ? ` That puts the dot at ${L(i)} ${want > 0 ? 'lower' : 'higher'} than the one at ${L(j)}.` : ''}`;
      return `${way} ${n.F} does ${w}, but ${Math.abs(want) > Math.abs(got) ? 'more' : 'less'} than you set. The change is the coloured area${t.formula ? '' : ': count the squares and mind the scale'}.`;
    }
    function check() {
      const bad = order.filter((i) => !good(i));
      if (!bad.length) {
        over = true;
        draw();
        acts.remove();
        sl.el.remove();
        row.remove();
        return ctx.done(true, t.why);
      }
      const set = bad.find((i) => touched.has(i) && good(from(i))) ?? bad[0];
      sel = set;
      draw();
      if (!touched.has(sel))
        return ctx.say(null, `You have not set ${n.v} = ${L(sel)} yet. The coloured area tells you how much ${n.F} changes.`);
      ctx.slip(hint(sel));
    }
    function show() {
      const i = order.find((k) => !good(k));
      if (i == null) return check();
      ctx.slip();
      sel = i;
      G[i] = V[i];
      touched.add(i);
      draw();
      const c = Math.abs(V[i] - V[from(i)]);
      ctx.say(null, `The area between ${n.v} = ${L(from(i))} and ${L(i)} is ${num(c, 2)}, so the height at ${L(i)} is ${num(V[i], 2)}.`);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, up.el, low.el), row, sl.el, acts);
    draw();
  },

  /* which of three small graphs belongs to it, and why? */
  which(stage, t, ctx) {
    const up = board({ x: t.x, y: span([t.f], ...t.x), height: 175, up: t.n.up, xn: t.n.xn, pi: t.pi, gx: t.gx, label: 'the given graph' });
    const guides = (p, w) => t.marks.forEach((x) => p.line([x, p.lo], [x, p.hi], { c: 'a', w, dash: true }));
    const yr = span([t.f], ...t.x);
    Object.assign(up, { lo: yr[0], hi: yr[1] });
    guides(up, 1.2);
    up.graph(t.f, { c: 't' });
    const small = t.opts.map((o, i) => {
      const s = span([o.e], ...t.x),
        M = Math.max(-s[0], s[1]) * 1.05,
        p = plane({ x: t.x, y: [-M, M], height: 300, axes: false, numbers: false, grid: 1000, label: `graph ${'ABC'[i]}` });
      Object.assign(p, { lo: -M, hi: M });
      p.line([t.x[0], 0], [t.x[1], 0], { c: 'm', w: 4 });
      p.line([Math.max(0, t.x[0]), -M], [Math.max(0, t.x[0]), M], { c: 'm', w: 4 });
      guides(p, 3);
      (Array.isArray(o.e) ? o.e : [[t.x[0], t.x[1], o.e]]).forEach(([a, b, e]) =>
        p.fn(fnOf(e), { from: Math.max(a, t.x[0]), to: Math.min(b, t.x[1]), c: 'b', w: 9 }),
      );
      return h(
        'button',
        { class: 'option', style: { padding: '.3rem', textAlign: 'center' }, onclick: () => choose(i) },
        p.el,
        h('b', null, 'ABC'[i]),
      );
    });
    const grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '.5rem' } }, small),
      ask = h('div', { class: 'stack' });
    const right = t.opts.findIndex((o) => !o.hint);
    const show = btn(
      'Show me',
      () => {
        ctx.slip();
        ctx.say();
        solved();
      },
      'ghost',
    );
    function choose(i) {
      if (i !== right) {
        small[i].classList.add('wrong');
        small[i].disabled = true;
        return ctx.slip(t.opts[i].hint);
      }
      ctx.say();
      solved();
    }
    function solved() {
      small.forEach((b) => {
        b.disabled = true;
      });
      small[right].classList.add('right');
      show.remove();
      askWhy(ask, t.then, ctx, t.why);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, up.el), grid, ask, show);
  },

  /* the secant turns into the tangent */
  secant(stage, t, ctx) {
    const H = [2, 1, 0.5, 0.2, 0.1, 0.01],
      f = fnOf(t.f),
      { x0, n } = t,
      x = [x0 - 1.6, x0 + 2.4].map((v, i) => (t.pos && !i ? Math.max(0, v) : v));
    const p = board({ x, y: span([t.f], ...x), height: 215, up: n.up, xn: n.xn, label: 'curve and secant' });
    let k = 0;
    const q = (d) => (f(x0 + d) - f(x0)) / d,
      out = h('div', { class: 'center' });
    const X0 = num(x0).replace(',', '{,}'),
      name = n.phys ? `\\frac{\\Delta ${n.F}}{\\Delta t}` : `\\frac{f(${X0}+h)-f(${X0})}{h}`;
    const sl = slider({
      name: n.phys ? '\\Delta t' : 'h',
      min: 0,
      max: H.length - 1,
      value: 0,
      label: 'distance of the second point',
      show: (i) => num(H[i]),
      onInput: (i) => {
        k = i;
        draw();
      },
    });
    const answer = field('The limit', { kind: 'number', pi: false, placeholder: 'the limit', onSubmit: check });
    const acts = actions(
      btn('Check', check, 'primary'),
      btn(
        'Show me',
        () => {
          ctx.slip();
          end(false);
        },
        'ghost',
      ),
    );
    function draw(over) {
      const d = H[k],
        m = q(d);
      p.clear().graph(t.f, { c: 't' });
      if (over) p.fn((v) => f(x0) + t.a * (v - x0), { c: 'g', w: 3 });
      else p.fn((v) => f(x0) + m * (v - x0), { c: 'b', w: 2.5 });
      if (d > 0.15 && !over)
        p.line([x0, f(x0)], [x0 + d, f(x0)], { c: 'a', w: 2, dash: true }).line([x0 + d, f(x0)], [x0 + d, f(x0 + d)], {
          c: 'a',
          w: 2,
          dash: true,
        });
      if (!over) p.dot(x0 + d, f(x0 + d), { c: 'b' });
      p.dot(x0, f(x0), { c: 'a' });
      out.replaceChildren(
        tex(
          `\\displaystyle ${over ? `${n.phys ? `${n.d}(${X0})` : `f'(${X0})`} = \\lim_{${n.phys ? '\\Delta t' : 'h'}\\to 0} ${name} = ${num(t.a).replace(',', '{,}').replace('−', '-')}` : `${name} = ${num(m, 4).replace(',', '{,}').replace('−', '-')}`}`,
        ),
      );
    }
    function end(ok) {
      answer.disable();
      answer.el.remove();
      acts.remove();
      sl.el.remove();
      draw(true);
      ctx.done(ok, t.why);
    }
    function check() {
      const v = readNum(answer.value());
      if (v == null) return ctx.say(null, 'Type the number the slopes run towards.', { field: answer });
      if (near(v, t.a)) return end(true);
      answer.mark(false);
      const wrong = (s) => ctx.slip(s, { field: answer });
      if (near(v, q(H[k]), 5e-4))
        return wrong(`That is still the slope of a secant, for a distance of ${num(H[k])}. Which number do these slopes approach?`);
      if (near(v, f(x0))) return wrong('That is the height of the point. The slope of the line is wanted.');
      if (near(v, -t.a)) return wrong('Size right, sign wrong. Does the line rise or fall?');
      wrong(
        k < 3
          ? 'Move the slider further: the closer the points, the clearer the limit.'
          : 'Compare the last few slopes: which simple number do they come closer and closer to?',
      );
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, out), sl.el, answer.el, acts);
    draw();
  },

  /* walk towards x0 from both sides and read f(x) */
  limit(stage, t, ctx) {
    const O = [-1, -0.5, -0.1, -0.01, 0.01, 0.1, 0.5, 1],
      { x0 } = t,
      f = fnOf(t.f),
      x = [x0 - 2.5, x0 + 2.5],
      y = span([t.f], ...x),
      out = h('div', { class: 'center' });
    let k = 0;
    const p = board({ x, y, height: 215, up: 'f(x)', label: 'curve with a gap or a jump' });
    const sl = slider({
      name: 'x',
      min: 0,
      max: O.length - 1,
      value: 0,
      show: (i) => num(x0 + O[i]),
      label: 'x comes closer',
      onInput: (i) => {
        k = i;
        draw();
      },
    });
    const answer = field('The limit', { kind: 'number', pi: false, placeholder: 'the limit', onSubmit: check });
    const none = btn(
      'There is no limit',
      () =>
        t.a === null
          ? end(true)
          : ctx.slip(
              'Come close from the left and from the right: both sides run towards the same height. A hole in the graph does not matter.',
            ),
      'block',
    );
    const acts = actions(
      btn('Check', check, 'primary'),
      btn(
        'Show me',
        () => {
          ctx.slip();
          end(false);
        },
        'ghost',
      ),
    );
    function draw(over) {
      const v = x0 + O[k];
      p.clear().graph(t.f, { c: 't' }, t.jump);
      if (!t.jump) p.hole(x0, fnOf(t.f[1][2])(x0), 't');
      if (over) {
        if (t.a !== null) p.line([x[0], t.a], [x[1], t.a], { c: 'g', w: 2, dash: true });
      } else
        p.line([v, y[0]], [v, f(v)], { c: 'a', w: 2, dash: true })
          .line([x[0], f(v)], [v, f(v)], { c: 'a', w: 2, dash: true })
          .dot(v, f(v));
      out.replaceChildren(
        tex(
          over
            ? t.a === null
              ? `\\displaystyle\\lim_{x\\to ${x0}} f(x)\\;\\text{existiert nicht}`
              : `\\displaystyle\\lim_{x\\to ${x0}} f(x) = ${t.a}`
            : `f(${num(v).replace(',', '{,}').replace('−', '-')}) = ${num(f(v), 3).replace(',', '{,}').replace('−', '-')}`,
        ),
      );
    }
    function end(ok) {
      answer.el.remove();
      none.remove();
      acts.remove();
      sl.el.remove();
      draw(true);
      ctx.done(ok, t.why);
    }
    function check() {
      const v = readNum(answer.value());
      if (v == null) return ctx.say(null, 'Type the height the graph runs towards, or tap «There is no limit».', { field: answer });
      if (t.a !== null && near(v, t.a)) return end(true);
      answer.mark(false);
      const wrong = (s) => ctx.slip(s, { field: answer });
      if (t.a === null)
        return wrong(
          t.sides.some((s) => near(s, v))
            ? 'That is true for one side only. Now come from the other side.'
            : 'Compare both sides: which height do you reach from the left, which from the right?',
        );
      wrong(
        near(v, x0)
          ? 'That is the place x. The height f(x) is wanted.'
          : near(v, 0)
            ? 'Zero divided by zero is not zero. Read the height next to the hole.'
            : 'Not that height. Move x close to the hole and read f(x).',
      );
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, out), sl.el, answer.el, none, acts);
    draw();
  },

  /* find high, low and inflection points on the curve */
  tap(stage, t, ctx) {
    const f = fnOf(t.f),
      names = { HP: 'Hochpunkt', TP: 'Tiefpunkt', WP: 'Wendepunkt' },
      left = t.pts.map((p) => ({ ...p })),
      done = [],
      step = t.step || 0.5,
      d = 0.02;
    const [a, b] = t.on || t.x,
      y = span([t.f], a, b);
    y[0] -= (y[1] - y[0]) * 0.07;
    const p = board({ x: t.x, y, height: 235, up: t.n.up, xn: t.n.xn, gx: t.gx, label: 'the curve' });
    let x = t.start,
      over = false;
    const what = h('div', { class: 'ex-do' }),
      then = h('div', { class: 'stack' });
    const sl = slider({
      name: 'x',
      min: Math.ceil(a / step - 1e-9) * step,
      max: Math.floor(b / step + 1e-9) * step,
      step,
      value: x,
      label: 'place on the curve',
      onInput: (v) => {
        x = v;
        draw();
      },
    });
    const acts = actions(
      btn('This is the point', check, 'primary'),
      btn(
        'Show me',
        () => {
          ctx.slip();
          ctx.say();
          hit(left[0]);
        },
        'ghost',
      ),
    );
    p.onTap((px) => {
      if (!over) {
        x = snap(Math.min(b, Math.max(a, px)), step);
        sl.set(x);
        draw();
      }
    });
    const slope = (v) => (f(v + d) - f(v - d)) / (2 * d),
      bend = (v) => (f(v + d) - 2 * f(v) + f(v - d)) / (d * d);
    const text = () => {
      const k = left[0].kind,
        n = left.filter((q) => q.kind === k).length;
      what.replaceChildren(
        h('b', null, `${n > 1 ? 'Finde einen' : done.some((q) => q.kind === k) ? 'Finde den anderen' : 'Finde den'} ${names[k]}.`),
        h('div', null, 'Tippe auf die Kurve oder schiebe den Punkt.'),
      );
    };
    function draw() {
      p.clear().fn(f, { c: 't', from: a, to: b });
      if (!over && x > a && x < b) p.piece(x, f(x), slope(x));
      done.forEach((q) =>
        p
          .dot(q.x, q.y, { c: 'g', r: 6 })
          .text(q.x, q.y, q.kind, {
            c: 'g',
            ...(q.kind === 'WP'
              ? { dx: 10 * (Math.sign(slope(q.x)) || 1), dy: 16, anchor: slope(q.x) > 0 ? 'start' : 'end' }
              : { dy: q.kind === 'HP' ? -10 : 20 }),
          }),
      );
      if (!over) p.dot(x, f(x), { r: 7 });
    }
    function hit(q) {
      left.splice(left.indexOf(q), 1);
      done.push(q);
      if (!left.length) {
        over = true;
        draw();
        what.remove();
        acts.remove();
        sl.el.remove();
        return t.then ? askWhy(then, t.then, ctx, t.why) : ctx.done(true, t.why);
      }
      text();
      draw();
    }
    function check() {
      const k = left[0].kind,
        q = left.find((r) => r.kind === k && near(r.x, x));
      if (q) {
        ctx.say(true, `${q.kind} (${num(q.x, 2)} | ${num(q.y, 2)})`);
        return hit(q);
      }
      if (done.some((r) => near(r.x, x))) return ctx.say(null, 'You have this one already. Look for the other.');
      const m = slope(x),
        c = bend(x),
        X = num(x, 2);
      if (k === 'WP')
        return ctx.slip(
          Math.abs(m) < 0.05
            ? 'There the curve is flat, that is a high or low point. The inflection point is where the bend changes direction.'
            : `At x = ${X} the curve still bends to the ${c > 0 ? 'left' : 'right'}. Look for the place where the bend changes direction.`,
        );
      if (Math.abs(m) < 0.05) return ctx.slip(`Flat, yes, but at x = ${X} it is a ${c < 0 ? 'high' : 'low'} point.`);
      ctx.slip(`At x = ${X} the curve is still ${m > 0 ? 'rising' : 'falling'}. The yellow line must be horizontal.`);
    }
    text();
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el), what, sl.el, acts, then);
    draw();
  },

  /* smooth, corner or jump? */
  smooth(stage, t, ctx) {
    const f = fnOf(t.f),
      p = board({ x: t.x, y: span([t.f], ...t.x), height: 225, up: 'f(x)', label: 'a graph made of pieces' }),
      what = h('div', { class: 'ex-do' });
    let i = 0;
    const kinds = [
      ['glatt', 'differenzierbar'],
      ['knick', 'stetig, aber nicht differenzierbar'],
      ['sprung', 'nicht stetig'],
    ];
    const say = {
      glatt: 'the pieces join without a corner: left and right slope agree',
      knick: 'you can draw through without lifting the pen, but there is a corner',
      sprung: 'you must lift the pen: the graph jumps',
    };
    const opts = h(
      'div',
      { class: 'options' },
      kinds.map(([k, s]) => h('button', { class: 'option', onclick: (e) => pick(k, e.currentTarget) }, s)),
    );
    const show = btn(
      'Show me',
      () => {
        ctx.slip();
        next();
      },
      'ghost',
    );
    function draw() {
      p.clear().graph(t.f, { c: 't' }, true);
      t.at.forEach((q, k) => {
        if (k < i) p.dot(q.x, f(q.x), { c: 'g', r: 5 });
      });
      if (t.at[i]) p.guide(t.at[i].x).dot(t.at[i].x, f(t.at[i].x), { r: 6 });
    }
    const ask = () => what.replaceChildren(h('b', null, rich(`Stelle $x = ${t.at[i].x}$`)), h('div', null, 'Wie verhält sich f hier?'));
    function pick(k, button) {
      const q = t.at[i];
      if (k === q.kind) return next();
      button.classList.add('wrong');
      button.disabled = true;
      ctx.slip(
        q.kind === 'sprung'
          ? 'Follow the graph with your finger: can you pass this place without lifting it?'
          : k === 'sprung'
            ? 'The two pieces do meet here, so there is no jump.'
            : q.kind === 'knick'
              ? 'Compare the direction just before and just after this place. Would one single tangent fit?'
              : 'Look at the direction just before and just after: it does not change suddenly here.',
        { at: button },
      );
    }
    function next() {
      const q = t.at[i];
      ctx.say(null);
      opts.querySelectorAll('button').forEach((b) => {
        b.classList.remove('wrong');
        b.disabled = false;
      });
      i++;
      draw();
      if (t.at[i]) {
        ctx.say(true, `x = ${num(q.x)}: ${say[q.kind]}.`);
        ask();
      } else {
        what.remove();
        opts.remove();
        show.remove();
        ctx.done(true, t.why);
      }
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el), what, opts, show);
    draw();
    ask();
  },

  /* two sliders lay the tangent on the curve */
  tangent(stage, t, ctx) {
    const f = fnOf(t.f),
      { x0 } = t,
      y0 = f(x0),
      p = board({ x: t.x, y: span([t.f], ...t.x), height: 235, up: 'y', label: 'curve and your line' }),
      eq = h('div', { class: 'center' });
    let m = 0,
      q = 0,
      over = false;
    const s1 = slider({
        name: 'm',
        min: -6,
        max: 6,
        step: 0.5,
        value: 0,
        onInput: (v) => {
          m = v;
          draw();
        },
      }),
      s2 = slider({
        name: 'q',
        min: -12,
        max: 12,
        step: 0.5,
        value: 0,
        onInput: (v) => {
          q = v;
          draw();
        },
      });
    const acts = actions(
      btn('Check my tangent', check, 'primary'),
      btn(
        'Show me',
        () => {
          ctx.slip();
          m = t.a[0];
          q = t.a[1];
          end(false);
        },
        'ghost',
      ),
    );
    function draw() {
      p.clear()
        .graph(t.f, { c: 't' })
        .fn((x) => m * x + q, { c: over ? 'g' : 'a', w: 3 })
        .dot(x0, y0, { c: 'b', r: 6 })
        .text(x0, y0, 'P', { dx: t.f.startsWith('-') ? 0 : 0, dy: t.a[2] > 0 ? 22 : -12 });
      eq.replaceChildren(tex(`y = ${T(P(m, q))}`));
    }
    function end(ok) {
      over = true;
      draw();
      s1.el.remove();
      s2.el.remove();
      acts.remove();
      ctx.done(ok, t.why);
    }
    function check() {
      if (near(m, t.a[0]) && near(q, t.a[1])) return end(true);
      const thru = near(m * x0 + q, y0);
      if (near(m, t.a[0]))
        return ctx.slip(`The slope is right. Now move the line ${m * x0 + q < y0 ? 'up' : 'down'} with q until it goes through P.`);
      ctx.slip(
        `${thru ? 'Your line goes through P. But' : 'Start with m:'} at P the curve ${near(t.a[0], 0) ? 'is flat' : `${t.a[0] > 0 ? 'rises' : 'falls'}${m * t.a[0] > 0 ? ` ${Math.abs(m) < Math.abs(t.a[0]) ? 'more' : 'less'} steeply` : ''}`}. m is the value of f′ at x = ${num(x0)}.`,
      );
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, eq), s1.el, s2.el, acts);
    draw();
  },

  /* slopes of the little lines for y′ = f(x, y) */
  field(stage, t, ctx) {
    const { pts, D } = t,
      F = rhs(t.e),
      G = pts.map(() => 0),
      touched = new Set();
    let sel = 0,
      over = false;
    const p = board({ x: [-3.4, 3.4], y: [t.y0 - 0.4, t.y0 + 4.4], equal: true, up: 'y', label: 'direction field' });
    const what = h('div', { class: 'ex-do' }),
      picks = pts.map((_, i) =>
        btn('ABCDE'[i], () => {
          sel = i;
          draw();
        }),
      ),
      row = h('div', { class: 'pick-row' }, picks),
      good = (i) => near(G[i], D[i]);
    const sl = slider({
      name: "y'",
      min: -4,
      max: 4,
      step: 0.5,
      value: 0,
      label: 'slope',
      onInput: (v) => {
        G[sel] = v;
        touched.add(sel);
        draw();
      },
    });
    const acts = actions(btn('Check my field', check, 'primary'), btn('Show me', show, 'ghost'));
    p.onTap((x, y) => {
      if (over) return;
      const dist = (q) => Math.hypot(q[0] - x, q[1] - y);
      sel = pts.reduce((b, q, i) => (dist(q) < dist(pts[b]) ? i : b), 0);
      draw();
    });
    const name = (i) => `${'ABCDE'[i]} (${num(pts[i][0])} | ${num(pts[i][1])})`;
    function draw() {
      p.clear();
      if (over) {
        for (let x = -3; x <= 3; x++) for (let y = t.y0; y <= t.y0 + 4; y++) p.piece(x, y, F(x, y), { c: 'b', w: 2.5, L: 13 });
        for (const s of [1, -1]) {
          let [x, y] = t.start,
            prev = [x, y];
          for (let k = 0; k < 400; k++) {
            [x, y] = rk(F, x, y, 0.02 * s);
            if (Math.abs(x) > 3.4 || y < t.y0 - 0.4 || y > t.y0 + 4.4) break;
            if (k % 5 === 4) {
              p.line(prev, [x, y], { c: 'g', w: 3 });
              prev = [x, y];
            }
          }
        }
        return p.dot(...t.start, { c: 'g' });
      }
      pts.forEach((q, i) => {
        const c = i === sel && !over ? 'a' : 'b';
        p.piece(q[0], q[1], G[i], { c, w: i === sel ? 4.5 : 3.5, L: 20 });
        p.dot(q[0], q[1], { c, r: 3.5, ring: false });
        const s = G[i] >= 0 ? 1 : -1;
        p.text(q[0], q[1], 'ABCDE'[i], { c, dx: -9 * s - 2, dy: -8 });
      });
      sl.set(G[sel]);
      picks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel && !over)));
      what.replaceChildren(h('b', null, `Punkt ${name(sel)}.`), ' Welche Steigung hat das Strichlein?');
    }
    function check() {
      const bad = pts.map((_, i) => i).filter((i) => !good(i));
      if (!bad.length) {
        over = true;
        draw();
        what.remove();
        row.remove();
        sl.el.remove();
        acts.remove();
        return ctx.done(true, t.why);
      }
      sel = bad.find((i) => touched.has(i)) ?? bad[0];
      draw();
      const [x, y] = pts[sel];
      if (!touched.has(sel)) return ctx.say(null, `You have not set ${name(sel)} yet.`);
      const put = [/x/.test(t.e) ? `x = ${num(x)}` : '', /y/.test(t.e) ? `y = ${num(y)}` : ''].filter(Boolean).join(' and ');
      ctx.slip(
        near(G[sel], -D[sel])
          ? `At ${name(sel)} the size is right, the sign is not. Put ${put} into the right side again.`
          : near(D[sel], 0)
            ? `At ${name(sel)} the right side is zero for ${put}. Which slope is that?`
            : `At ${name(sel)} put ${put} into the right side. The result is the slope of the little line.`,
      );
    }
    function show() {
      const i = pts.findIndex((_, k) => !good(k));
      if (i < 0) return check();
      ctx.slip();
      sel = i;
      G[i] = D[i];
      touched.add(i);
      draw();
      ctx.say(null, `At ${name(i)} the right side gives ${num(D[i], 2)}. That is the slope.`);
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el), what, row, sl.el, acts);
    draw();
  },

  /* Euler: a straight step in the direction of the field, again and again */
  euler(stage, t, ctx) {
    const F = rhs(t.e),
      { h: H, n } = t,
      pts = [t.start],
      x1 = t.start[0] + H * n,
      p = board({ x: [t.start[0] - 0.3, x1 + 0.4], y: t.r, height: 235, up: 'y', gx: H, label: 'Euler steps' }),
      what = h('div', { class: 'ex-do' }),
      list = h('div', { class: 'small num', style: { lineHeight: 1.8 } });
    let m = 0,
      over = false;
    const sl = slider({
        name: "y'",
        min: -6,
        max: 6,
        step: 0.5,
        value: 0,
        label: 'slope',
        onInput: (v) => {
          m = v;
          draw();
        },
      }),
      acts = actions(
        btn('Take this step', () => check(), 'primary'),
        btn(
          'Show me',
          () => {
            ctx.slip();
            ctx.say();
            m = F(...pts.at(-1));
            go();
          },
          'ghost',
        ),
      );
    const xy = (q) => `(${num(q[0], 3)} | ${num(q[1], 3)})`;
    function draw() {
      p.clear();
      if (over) {
        let [x, y] = t.start,
          prev = [x, y];
        for (let k = 0; k < H * n * 40 - 0.5; k++) {
          [x, y] = rk(F, x, y, 0.025);
          if (k % 4 === 3) {
            if (y < t.r[1] && y > t.r[0]) p.line(prev, [x, y], { c: 'g', w: 3 });
            prev = [x, y];
          }
        }
      }
      pts.slice(1).forEach((q, i) => p.line(pts[i], q, { c: 'b', w: 3 }));
      const [x, y] = pts.at(-1);
      if (!over) {
        const y2 = y + m * H,
          s = y2 > t.r[1] ? (t.r[1] - y) / (y2 - y) : y2 < t.r[0] ? (t.r[0] - y) / (y2 - y) : 1;
        p.line([x, y], [x + H * s, y + (y2 - y) * s], { c: 'a', w: 4 });
        if (s === 1) p.dot(x + H, y2, { c: 'a', ring: true });
      }
      pts.forEach((q, i) => p.dot(...q, { c: i === pts.length - 1 && !over ? 'a' : 'b' }));
      what.replaceChildren(
        h('b', null, `Schritt ${pts.length} von ${n}.`),
        ` Du stehst bei ${xy(pts.at(-1))}. Mit welcher Steigung geht es weiter?`,
      );
    }
    function go() {
      const [x, y] = pts.at(-1),
        q = [x + H, y + m * H];
      list.append(
        h('div', null, `y${'₁₂₃₄'[pts.length - 1]} = ${num(y, 3)} + ${num(H)} · ${m < 0 ? `(${num(m)})` : num(m)} = ${num(q[1], 3)}`),
      );
      pts.push(q);
      m = 0;
      sl.set(0);
      if (pts.length > n) {
        over = true;
        draw();
        what.remove();
        sl.el.remove();
        acts.remove();
        return ctx.done(true, t.why);
      }
      draw();
    }
    function check() {
      const [x, y] = pts.at(-1),
        want = F(x, y);
      if (near(m, want)) {
        ctx.say();
        return go();
      }
      const put = [/x/.test(t.e) ? `x = ${num(x, 3)}` : '', /y/.test(t.e) ? `y = ${num(y, 3)}` : ''].filter(Boolean).join(' and ');
      ctx.slip(
        near(m * H, want) || near(m, want * H)
          ? `Slope and step are mixed up. The slider sets the slope y′ itself, the width ${num(H)} is taken care of.`
          : near(m, -want)
            ? 'Size right, sign wrong.'
            : `The slope comes from the point where you stand: put ${put} into y′.`,
      );
    }
    stage.replaceChildren(goalEl(t), h('div', { class: 'card' }, p.el, list), what, sl.el, acts);
    draw();
  },
};
const rk = (F, x, y, d) => {
  const a = F(x, y),
    b = F(x + d / 2, y + (d / 2) * a),
    c = F(x + d / 2, y + (d / 2) * b),
    e = F(x + d, y + d * c);
  return [x + d, y + (d / 6) * (a + 2 * b + 2 * c + e)];
};
function readNum(s) {
  try {
    const v = calc(String(s).trim().replace(/^.*=/, '').replace(/,/g, '.').replace(/−/g, '-'));
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}
/** a closing question: { q, opts: [{ s, hint? }] } – the one without a hint is right */
function askWhy(box, th, ctx, why) {
  const bs = th.opts.map((o) =>
    h(
      'button',
      {
        class: 'option',
        onclick: (e) => {
          if (o.hint) {
            e.currentTarget.classList.add('wrong');
            e.currentTarget.disabled = true;
            return ctx.slip(o.hint, { at: e.currentTarget });
          }
          end();
        },
      },
      said(o.s),
    ),
  );
  const show = btn(
    'Show me',
    () => {
      ctx.slip();
      end();
    },
    'ghost',
  );
  function end() {
    bs.forEach((b, i) => {
      b.disabled = true;
      if (!th.opts[i].hint) b.classList.add('right');
    });
    show.remove();
    ctx.done(true, why);
  }
  box.replaceChildren(h('div', { class: 'ex-do' }, said(th.q)), h('div', { class: 'options' }, bs), show);
  if (box.isConnected) reveal(box);
}
export default exercise({
  id: 'slope',
  bank,
  play(stage, t, ctx) {
    MODES[t.m](stage, t, {
      say: (ok, s, o) => ctx.say(ok, s && tidy(s), o),
      slip: (s, o) => ctx.slip(s && tidy(s), o),
      done: (ok, s) => ctx.done(ok, s && tidy(s)),
    });
  },

  /* everything is recomputed from the graph itself: difference quotients, Simpson areas, scans for extreme points */
  verify(t) {
    const bad = [],
      no = (s) => bad.push(s),
      str = JSON.stringify(t);
    if (/NaN|undefined|--|\+-|\+\+/.test(str)) no(`odd text ${str.slice(0, 300)}`);
    for (const m of str.matchAll(/\$([^$]*)\$/g))
      if ((m[1].match(/{/g) || []).length !== (m[1].match(/}/g) || []).length) no(`braces ${m[1]}`);
    const e = 1e-5,
      f = t.f && fnOf(t.f),
      L = (g, x) => (g(x) - g(x - e)) / e,
      Rr = (g, x) => (g(x + e) - g(x)) / e,
      d1 = (g, x) => (g(x + e) - g(x - e)) / (2 * e),
      d2 = (g, x, k = 1e-3) => (g(x + k) - 2 * g(x) + g(x - k)) / (k * k);
    const area = (a, b) => {
      let s = 0;
      const N = 2000,
        w = (b - a) / N;
      for (let i = 0; i < N; i++) s += f(a + (i + 0.5) * w) * w;
      return s;
    };
    if (t.then && t.then.opts.filter((o) => !o.hint).length !== 1) no('closing question needs one right answer');
    if (t.then && new Set(t.then.opts.map((o) => o.s)).size !== t.then.opts.length) no('same answer twice');
    if (t.m === 'slope') {
      const inner = (x) => x > (t.from ?? t.x[0]) + e;
      const d = fnOf(t.d);
      t.xs.forEach((x, i) => {
        const l = inner(x) ? L(f, x) : Rr(f, x),
          r1 = Rr(f, x),
          r = Number.isFinite(r1) ? r1 : l,
          D = t.D[i],
          tol = t.step === 0.1 ? 0.01 : 2e-3 * (1 + Math.abs(r));
        if (D === null ? Math.abs(l - r) < 0.3 : Math.abs(l - D) > tol || Math.abs(r - D) > tol) no(`slope at ${x}: ${l} ${r} but ${D}`);
        if (D !== null && Math.abs(d(x) - D) > 0.01) no(`curve d(${x})`);
        if (D !== null && (Math.abs(D) > t.r || (!t.tol && !near(D / t.step, Math.round(D / t.step))))) no(`slider cannot reach ${D}`);
        if (t.tol && D != null && Math.abs(snap(D, t.step) - D) > t.tol) no('tolerance');
      });
      if (t.D.every((v) => v !== null && near(v, 0, t.tol || 1e-6))) no('solved at the start');
      if (!t.none && t.D.includes(null)) no('corner without a button');
    } else if (t.m === 'build') {
      const F = fnOf(t.F);
      t.xs.forEach((x, i) => {
        const w = t.V[t.fix] + area(t.xs[t.fix], x);
        if (Math.abs(w - t.V[i]) > 0.02) no(`height at ${x}: ${w} but ${t.V[i]}`);
        if (Math.abs(F(x) - t.V[i]) > 0.01) no(`F(${x})`);
        if (t.V[i] < t.r[0] || t.V[i] > t.r[1] || !near((t.V[i] - t.r[0]) / t.step, Math.round((t.V[i] - t.r[0]) / t.step)))
          no(`slider cannot reach ${t.V[i]}`);
      });
      if (t.V.every((v) => near(v, t.V[t.fix]))) no('solved at the start');
    } else if (t.m === 'which') {
      const P1 = seq(0, 41).map((i) => t.x[0] + 0.05 + ((t.x[1] - t.x[0] - 0.5) * i) / 40),
        samp = (g) => {
          const v = P1.map(g),
            M = Math.max(...v.map(Math.abs));
          return v.map((q) => q / M);
        },
        S = t.opts.map((o) => samp(fnOf(o.e))),
        diff = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
      if (t.opts.filter((o) => !o.hint).length !== 1) no('one graph must be right');
      for (let i = 0; i < 3; i++) for (let j = 0; j < i; j++) if (diff(S[i], S[j]) < 0.4) no('two graphs look alike');
      const g = fnOf(t.opts.find((o) => !o.hint).e),
        order = /zweite|Beschleunigung \$a/.test(t.goal) ? 2 : /Stammfunktion/.test(t.goal) ? -1 : 1;
      for (const x of P1) {
        if (order === 1 && Math.abs(L(f, x) - Rr(f, x)) > 0.1) continue;
        const w = order === 2 ? d2(f, x) - g(x) : order === 1 ? d1(f, x) - g(x) : d1(g, x) - f(x);
        if (Math.abs(w) > 0.02) {
          no(`wrong graph at ${x}`);
          break;
        }
      }
    } else if (t.m === 'secant') {
      if (Math.abs(d1(f, t.x0) - t.a) > 1e-3) no('limit');
    } else if (t.m === 'limit') {
      const l = f(t.x0 - 1e-7),
        r = f(t.x0 + 1e-7);
      if (
        t.a === null
          ? Math.abs(l - r) < 1 || !near(l, t.sides[0], 1e-4) || !near(r, t.sides[1], 1e-4)
          : !near(l, t.a, 1e-4) || !near(r, t.a, 1e-4)
      )
        no('limit');
      const q = t.goal.match(/^\$f\(x\) = \\frac/);
      if (!t.jump && !q) no('no formula');
    } else if (t.m === 'tap') {
      const [a, b] = t.on || t.x,
        st = t.step || 0.5;
      for (const q of t.pts) {
        if (!near(f(q.x), q.y, 1e-6)) no(`y of ${q.x}`);
        if (!near(q.x / st, Math.round(q.x / st))) no('point off the slider');
        if (
          q.kind === 'WP'
            ? d2(f, q.x - 0.1) * d2(f, q.x + 0.1) >= 0
            : Math.abs(d1(f, q.x)) > 1e-3 || d2(f, q.x) * (q.kind === 'HP' ? 1 : -1) >= 0
        )
          no(`not a ${q.kind}: ${q.x}`);
        if (near(q.x, t.start)) no('starts on the point');
      }
      const zeros = (g) => {
          let n = 0;
          for (let x = a + 0.0137; x < b - 0.06; x += 0.05) if (g(x) * g(x + 0.05) < 0) n++;
          return n;
        },
        E = t.pts.filter((q) => q.kind !== 'WP').length,
        W = t.pts.length - E;
      if (E && zeros((x) => d1(f, x)) !== E) no('extreme point missing');
      if (W && zeros((x) => d2(f, x)) !== W) no('inflection point missing');
    } else if (t.m === 'smooth') {
      for (const q of t.at) {
        const i = t.f.findIndex((s) => s[0] === q.x),
          l = fnOf(t.f[i - 1][2]),
          r = fnOf(t.f[i][2]),
          k =
            Math.abs(l(q.x) - r(q.x)) > 1
              ? 'sprung'
              : near(l(q.x), r(q.x)) && Math.abs(d1(l, q.x) - d1(r, q.x)) > 1
                ? 'knick'
                : near(l(q.x), r(q.x)) && Math.abs(d1(l, q.x) - d1(r, q.x)) < 1e-4
                  ? 'glatt'
                  : '?';
        if (k !== q.kind) no(`${q.x} is ${k}, not ${q.kind}`);
      }
    } else if (t.m === 'tangent') {
      const [m, q] = t.a;
      if (Math.abs(d1(f, t.x0) - m) > 1e-3 || !near(m * t.x0 + q, f(t.x0))) no('tangent');
      if (!near(m * 2, Math.round(m * 2)) || !near(q * 2, Math.round(q * 2)) || Math.abs(m) > 6 || Math.abs(q) > 12) no('off the sliders');
    } else if (t.m === 'field') {
      const F = rhs(t.e);
      t.pts.forEach((q, i) => {
        if (!near(F(...q), t.D[i]) || Math.abs(t.D[i]) > 4 || !near(t.D[i] * 2, Math.round(t.D[i] * 2))) no('field');
      });
      if (t.D.every((v) => !v)) no('solved at the start');
    } else if (t.m === 'euler') {
      const F = rhs(t.e);
      let [x, y] = t.start;
      for (const s of t.S) {
        if (!near(F(x, y), s)) no('Euler');
        x += t.h;
        y += t.h * s;
        if (y < t.r[0] || y > t.r[1]) no('leaves the plane');
      }
    } else no(`unknown kind ${t.m}`);
    return bad;
  },
});
