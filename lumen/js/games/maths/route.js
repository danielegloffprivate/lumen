// Vector route: walk to the goal with the given vectors, call the coefficients first and watch, or tap the point / arrow on the grid.
import { exercise, h, rich, tex, num, plane, actions, reveal } from './kit.js';
import { calm } from '../../core/motion.js';
import { readExpr, evaluate } from '../../math/expr.js';
import {
  bank,
  seg,
  add,
  sub,
  mul,
  O,
  dot,
  cross,
  len,
  eq,
  zero,
  T,
  V,
  P,
  big,
  flat,
  planeTex,
  cr3,
  root,
} from '../../data/exercises/maths/route.js';

const comb = (s, vecs, k) => vecs.reduce((p, v, i) => add(p, mul(k[i], v.v)), s);
const inBox = (b, p) => flat(p).every((x, i) => x >= b[i][0] && x <= b[i][1]);

/* ---------------- checks shared by the game and the checker ---------------- */
const accepts = (t, q) => {
  const o = t.ok,
    w = sub(q, t.from);
  if (o.p) return eq(q, o.p);
  if (zero(w)) return false;
  if (o.perp) return dot(o.perp, w) === 0 && (!o.side || Math.sign(cross(o.perp, w)) === o.side) && (!o.len2 || dot(w, w) === o.len2);
  if (o.par) return cross(o.par, w) === 0 && (!o.side || Math.sign(dot(o.par, w)) === o.side);
  return dot(w, w) === o.len2 && !!w[0] && !!w[1];
};
const pr = (a, b) =>
  `${a.map((x, i) => `${i ? (x < 0 ? '-' : '+') : x < 0 ? '-' : ''}${Math.abs(x)}\\cdot ${b[i] < 0 ? `(${b[i]})` : b[i]}`).join(' ')}`;
/** what exactly is wrong with a tapped point */
function tell(t, q) {
  const o = t.ok,
    w = sub(q, t.from),
    n = t.near?.find((x) => eq(x.p, q));
  if (n) return n.say;
  if (o.p) {
    if (t.times && w[t.d.v ? 0 : 1] === t.d.c) return `$\\vec a\\cdot\\vec b = ${pr(t.times, w)} = ${dot(t.times, w)}$. ${t.hint}`;
    return `${q[0] === o.p[0] ? 'Waagrecht stimmt es, senkrecht noch nicht.' : q[1] === o.p[1] ? 'Senkrecht stimmt es, waagrecht noch nicht.' : 'Das ist noch nicht die Stelle.'} ${t.hint}`;
  }
  if (o.perp) {
    const s = dot(o.perp, w);
    if (s)
      return `Nicht senkrecht: $${pr(o.perp, w)} = ${s}$, das müsste 0 sein. ${t.hint || 'Tausche die Komponenten und drehe ein Vorzeichen um.'}`;
    return o.side ? `Senkrecht stimmt, aber es ist die Gegenrichtung. ${t.hint}` : 'Senkrecht stimmt, aber die Länge ist verschieden.';
  }
  if (o.par) return cross(o.par, w) ? `Die Richtung passt noch nicht. ${t.hint}` : `Es ist die Gegenrichtung. ${t.hint}`;
  return dot(w, w) === o.len2
    ? 'Der Betrag stimmt, aber der Pfeil liegt auf einer Achse.'
    : `Dein Pfeil hat den Betrag $${root(dot(w, w))}$. ${t.hint}`;
}
const steps = (t) =>
  t.vecs.flatMap((v, i) => [
    [i, 1],
    [i, -1],
  ]);
/** the shortest way to the goal inside the grid: [[vector, ±1], …] or null */
function shortest(t) {
  let front = [[t.start, []]];
  const seen = new Set([String(t.start)]);
  for (let n = 0; n < 14 && front.length; n++) {
    const next = [];
    for (const [p, way] of front)
      for (const [i, s] of steps(t)) {
        const q = add(p, mul(s, t.vecs[i].v)),
          key = String(q);
        if (seen.has(key) || !inBox(t.box, q)) continue;
        if (eq(q, t.target)) return [...way, [i, s]];
        seen.add(key);
        next.push([q, [...way, [i, s]]]);
      }
    front = next;
  }
  return null;
}
const plain = (n) => n.replace(/_(\d)/g, (_, d) => '₀₁₂₃₄'[d]);

/* ---------------- drawing ---------------- */
function label(p, at, s, { dx = 0, dy = 0, c = 't' } = {}) {
  const x = Math.min(Math.max(p.X(at[0]) + dx, 12), p.W - 14) - p.X(at[0]),
    y = Math.min(Math.max(p.Y(at[1]) + dy, 12), p.H - 4) - p.Y(at[1]);
  p.text(at[0], at[1], s.split('_')[0], { dx: x, dy: y, c });
  const low = s.split('_')[1];
  if (!low) return;
  const e = p.svg.lastChild,
    t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
  t.setAttribute('dy', 4);
  t.setAttribute('font-size', 10);
  t.textContent = low;
  e.append(t);
}
/** the label of a point goes where the fewest lines, arrows and numbers are; block: [[from, to], …] in plane coordinates */
function place(p, at, s, block, { r = 17, dir = 45, c } = {}) {
  const X = p.X(at[0]),
    Y = p.Y(at[1]),
    px = block.map(([a, b]) => [p.X(a[0]), p.Y(a[1]) + (a[2] || 0), p.X(b[0]), p.Y(b[1]) + (b[2] || 0)]),
    wide = s.length > 3 ? 8 : 0;
  const gap = (x, y) =>
    Math.min(
      40,
      ...px.map(([a, b, c, d]) => {
        const n = (c - a) ** 2 + (d - b) ** 2,
          k = n ? Math.min(1, Math.max(0, ((x - a) * (c - a) + (y - b) * (d - b)) / n)) : 0;
        return Math.hypot(x - a - k * (c - a), y - b - k * (d - b));
      }),
    );
  let best = null;
  for (const [i, a] of [0, 45, -45, 90, -90, 135, -135, 180].map((x) => x + dir).entries()) {
    const dx = Math.cos((a * Math.PI) / 180) * (r + wide),
      dy = -Math.sin((a * Math.PI) / 180) * r,
      x = X + dx,
      y = Y + dy;
    if (x < 10 + wide || x > p.W - 10 - wide || y < 10 || y > p.H - 8) continue;
    const g = Math.min(gap(x, y), wide ? Math.min(gap(x - 12, y), gap(x + 12, y)) : 99) - i * 0.4;
    if (!best || g > best.g) best = { g, dx, dy };
  }
  label(p, at, s, { dx: best.dx, dy: best.dy + 4, c });
}
/** axis numbers count as obstacles, too */
const numbers = (b) => {
  const l = [],
    ox = Math.min(Math.max(0, b[0][0]), b[0][1]),
    oy = Math.min(Math.max(0, b[1][0]), b[1][1]);
  for (let v = b[0][0]; v <= b[0][1]; v++)
    if (v)
      l.push([
        [v, oy, 10],
        [v, oy, 10],
      ]);
  for (let v = b[1][0]; v <= b[1][1]; v++)
    if (v)
      l.push([
        [ox - 0.4, v],
        [ox - 0.4, v],
      ]);
  return [
    ...l,
    [
      [ox, b[1][0]],
      [ox, b[1][1]],
    ],
    [
      [b[0][0], oy],
      [b[0][1], oy],
    ],
  ];
};
function paint(p, list, block = []) {
  block = [
    ...block,
    ...list.filter((x) => x[0] === 'line' || x[0] === 'arrow').map((x) => [x[1], x[2]]),
    ...list.filter((x) => x[0] === 'dot').map((x) => [x[1], x[1]]),
  ];
  const names = [];
  for (const [kind, a, b, c, d] of list) {
    if (kind === 'line') p.line(a, b, { c, dash: !!d, w: c === 'm' ? 2 : 2.5 });
    if (kind === 'arrow') {
      p.arrow(a, b, { c: d });
      if (c) names.push([b, c, { r: 15, dir: (ang(sub(b, a)) * 180) / Math.PI, c: d }]);
    }
    if (kind === 'dot') {
      p.dot(a[0], a[1], { c: 't' });
      if (b) names.push([a, b]);
    }
    if (kind === 'circle') {
      const n = 90;
      for (let i = 0; i < n; i++) {
        const q = (j) => [a[0] + b * Math.cos((j / n) * 2 * Math.PI), a[1] + b * Math.sin((j / n) * 2 * Math.PI)];
        p.line(q(i), q(i + 1), { c: 'm', w: 2 });
      }
    }
    if (kind === 'field') {
      p.dot(a[0], a[1], { c: 't', r: 9, ring: true });
      p.svg.lastChild.removeAttribute('stroke-dasharray');
      const k = 0.25;
      if (b > 0) p.dot(a[0], a[1], { c: 't', r: 3 });
      else p.line(add(a, [-k, -k]), add(a, [k, k])).line(add(a, [-k, k]), add(a, [k, -k]));
      p.text(a[0], a[1], 'B', { size: 16, dx: 20, dy: 6 });
    }
  }
  names.forEach(([a, b, o]) =>
    place(
      p,
      a,
      b,
      block.filter(([m, n]) => !(eq(m, a) && eq(n, a))),
      o,
    ),
  );
}
const btn = (text, onclick, cls = 'btn') => h('button', { class: cls, type: 'button', onclick }, text);
const cols = (list) =>
  h(
    'div',
    { style: { display: 'flex', flexWrap: 'wrap', gap: '.5rem 1.2rem', alignItems: 'center' } },
    list.map((s) => tex(s)),
  );
const readNum = (s) => {
  const v = evaluate(readExpr(String(s).replace(/°|N$|m$/g, '')));
  if (!Number.isFinite(v)) throw new Error('no number');
  return v;
};
const near = (v, f) => Math.abs(v - f.v) <= (f.abs ?? (f.tol ? f.tol * Math.abs(f.v) : 1e-6));
/** a row of number fields; read() gives the numbers or null */
function fields(list, onEnter) {
  const ins = list.map((f) =>
    h('input', {
      class: 'input',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      enterkeyhint: 'done',
      'aria-label': f.l,
      onkeydown: (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          onEnter();
        }
      },
    }),
  );
  const el = h(
    'div',
    { class: 'ex-fields' },
    list.map((f, i) =>
      h(
        'label',
        { style: { display: 'flex', alignItems: 'center', gap: '.5rem', flex: `1 1 ${list.length > 2 ? 78 : 110}px`, minWidth: 0 } },
        tex(`${f.l}=`),
        h('span', { style: { flex: '1 1 0', minWidth: 0 } }, ins[i]),
        f.u ? h('span', { class: 'small muted' }, f.u) : null,
      ),
    ),
  );
  return {
    ins,
    el,
    read() {
      try {
        return ins.map((i) => readNum(i.value));
      } catch {
        return null;
      }
    },
    /** the fields without a readable number, for the message beside them */
    unread() {
      const ok = (i) => {
        try {
          return Number.isFinite(readNum(i.value));
        } catch {
          return false;
        }
      };
      return { el, input: ins.filter((i) => !ok(i)) };
    },
    set(v) {
      ins.forEach((i, k) => {
        i.value = v[k];
      });
    },
  };
}

/* ---------------- playing ---------------- */
/** the short question after the goal, then the end */
function finish(t, ctx, ctl, right = true) {
  const a = t.ask,
    end = () => {
      ctl.replaceChildren();
      ctx.done(right, t.end);
    };
  if (!a) return end();
  const show = (text) => {
    ctx.slip();
    ctl.replaceChildren(h('div', { class: 'ex-do' }, rich(a.q), h('div', null, h('b', null, rich(text)))));
    ctx.done(right, t.end);
  };
  const card = h('div', { class: 'ex-do' }, rich(a.q));
  if (a.pick) {
    const opts = a.pick.map((x, i) =>
      h(
        'button',
        {
          class: 'option',
          type: 'button',
          onclick: () => {
            if (i === a.v) {
              ctx.say();
              end();
            } else {
              opts[i].disabled = true;
              opts[i].classList.add('wrong');
              ctx.slip(a.hint, { at: opts[i] });
            }
          },
        },
        x,
      ),
    );
    ctl.replaceChildren(
      card,
      h('div', { class: 'options' }, opts),
      btn('Show me', () => show(a.pick[a.v]), 'btn ghost block'),
    );
  } else {
    const check = () => {
      const v = f.read();
      if (!v) return ctx.say(null, a.f.length > 1 ? 'Fill in every field with a number.' : 'Write a number first.', { field: f.unread() });
      const bad = v.map((x, i) => !near(x, a.f[i]));
      if (bad.every((x) => !x)) {
        ctx.say();
        return end();
      }
      ctx.slip(`${bad.length > 1 && bad.some((x) => !x) ? `$${a.f[bad.indexOf(false)].l}$ stimmt schon. ` : ''}${a.hint}`, {
        field: { el: f.el, input: f.ins.filter((_, i) => bad[i]) },
      });
    };
    const f = fields(a.f, check);
    ctl.replaceChildren(
      card,
      f.el,
      actions(
        btn('Check', check, 'btn primary'),
        btn(
          'Show me',
          () =>
            show(
              a.f
                .map(
                  (x) =>
                    `$${x.l} ${Math.abs(x.v * 100 - Math.round(x.v * 100)) > 1e-6 ? '\\approx' : '='} ${T(x.v)}$${x.u ? ` ${x.u}` : ''}`,
                )
                .join(', '),
            ),
          'btn ghost',
        ),
      ),
    );
  }
  reveal(card);
}

function playWalk(stage, t, ctx) {
  const three = t.start.length === 3,
    guess = t.kind === 'predict',
    best = t.reach && !guess ? shortest(t).length : 0;
  const p = plane({ x: t.box[0], y: t.box[1], equal: true, axes: false, label: 'Grid with the start, the goal and your route' });
  const eqn = h('div', { style: { textAlign: 'center', margin: '.8rem 0 .2rem' } }),
    note = h('div', { class: 'small muted', style: { textAlign: 'center' } }),
    ctl = h('div', { class: 'stack' });
  let way = [],
    open = true,
    timer = 0; // way: [[vector, factor], …]
  const at = () => way.reduce((q, [i, s]) => add(q, mul(s, t.vecs[i].v)), t.start);
  const draw = (hot) => {
    p.clear();
    if (three)
      [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ].forEach((e, i) => {
        const [f0, f1] = seg(t.box, O, flat(e));
        p.line(f0, f1, { c: 'm', w: 1 });
        const end = sub(f1, mul(0.35, flat(e)));
        p.arrow(O, end, { c: 'm', w: 1.5 });
        label(
          p,
          end,
          `x_${i + 1}`,
          [
            { dx: 16, dy: 4 },
            { dx: -4, dy: -9 },
            { dx: 14, dy: 6 },
          ][i],
        );
      });
    else if (t.eq === 'line') {
      p.line([0, t.box[1][0]], [0, t.box[1][1]], { c: 'm', w: +inBox(t.box, [0, t.box[1][0]]) });
      p.line([t.box[0][0], 0], [t.box[0][1], 0], { c: 'm', w: +inBox(t.box, [t.box[0][0], 0]) });
    }
    if (t.line) {
      const s = seg(t.box, ...t.line);
      p.line(...s, { c: 't', dash: true });
      label(p, s[1], 'h', { dx: -12, dy: -8 });
    }
    const s = flat(t.start),
      z = flat(t.target),
      names = t.names || ['Start', 'Ziel'];
    const legs = [];
    if (three && !t.hide) {
      let q = [0, 0, 0];
      t.target.forEach((x, i) => {
        const n = [...q];
        n[i] = x;
        p.line(flat(q), flat(n), { c: 'm', w: 1.5, dash: true });
        legs.push([flat(q), flat(n)]);
        q = n;
      });
    }
    const block = t.line ? [seg(t.box, ...t.line)] : [];
    if (three)
      [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ].forEach((e) => block.push(seg(t.box, O, flat(e))));
    if (!way.length && t.eq !== 'pt')
      [...t.vecs]
        .sort((a, b) => len(b.v) - len(a.v))
        .forEach((v) => {
          const u = flat(v.v),
            e = add(s, u);
          p.arrow(s, e, { c: v.c, w: 1.5 });
          block.push([s, e]);
        });
    let q = t.start;
    way.forEach(([i, f]) => {
      const n = add(q, mul(f, t.vecs[i].v));
      p.arrow(flat(q), flat(n), { c: t.vecs[i].c, w: 4 });
      block.push([flat(q), flat(n)]);
      q = n;
    });
    const shown = !t.hide || (t.reach && eq(q, t.target) && way.length);
    p.dot(...s, { c: 't' });
    block.push(...legs);
    place(p, s, names[0], block);
    if (shown) {
      p.dot(...z, { c: hot ? 'g' : 't', r: 10, ring: true });
      place(p, z, names[1], block, { r: 22, dir: 90 });
    }
    if (three && !(shown && eq(q, t.target))) p.dot(...flat(q), { c: 'a', r: 4 });
    const k = t.vecs.map((_, i) => way.reduce((n, [j, f]) => n + (j === i ? f : 0), 0));
    const terms = t.vecs.map((v, i) => `${k[i] < 0 ? '-' : i || t.eq === 'line' ? '+' : ''}${T(Math.abs(k[i]))}\\cdot${V(v.v)}`).join('');
    eqn.replaceChildren(tex(t.eq === 'pt' ? P('', q) : `${t.eq === 'line' ? V(t.start) : ''}${terms}=${V(q)}`));
    if (t.plane)
      eqn.append(
        h(
          'div',
          { style: { marginTop: '.5rem' } },
          tex(`${planeTex(t.plane.n, '').slice(0, -1)}=${dot(t.plane.n, q)}`),
          h('span', { class: 'small muted' }, `  goal: ${num(t.plane.c)}`),
        ),
      );
  };
  const reached = () => {
    open = false;
    draw(true);
  };
  stage.replaceChildren(
    h('p', { class: 'ex-goal' }, rich(t.goal)),
    t.known.length ? cols(t.known) : '',
    h('div', { class: 'card' }, p.el, guess ? note : [eqn, note]),
    ctl,
  );

  if (guess) {
    const run = (k, then) => {
      // every arrow appears one after the other
      clearInterval(timer);
      open = false;
      way = [];
      const plan = k.flatMap((x, i) => {
        const n = Math.trunc(x),
          rest = x - n;
        return Math.abs(x) > 12 ? [[i, x]] : [...Array(Math.abs(n)).fill([i, Math.sign(n)]), ...(Math.abs(rest) > 1e-9 ? [[i, rest]] : [])];
      });
      reveal(p.el);
      let n = 0;
      draw();
      if (calm()) {
        way = plan;
        draw();
        timer = setTimeout(then);
      } else
        timer = setInterval(() => {
          if (n < plan.length) {
            way.push(plan[n++]);
            draw();
          } else {
            clearInterval(timer);
            then();
          }
        }, 220);
    };
    const lock = (v) =>
      [...ctl.querySelectorAll('button, input')].forEach((e) => {
        e.disabled = v;
      });
    const go = () => {
      if (go.busy) return;
      const k = f.read();
      if (!k) return ctx.say(null, t.par.length > 1 ? 'Write a number in both fields.' : 'Write a number first.', { field: f.unread() });
      ctx.say();
      go.busy = true;
      lock(true);
      run(k, () => {
        go.busy = false;
        const q = at();
        if (eq(q, t.target)) {
          reached();
          note.replaceChildren('Your numbers lead exactly to the goal.');
          return finish(t, ctx, ctl);
        }
        lock(false);
        if (three) note.replaceChildren(rich(`You are at $${P('', q)}$.`));
        ctx.slip(`Damit landest du bei $${P('', q)}$, gesucht ist $${P('', t.target)}$. ${t.hint}`, { field: { el: f.el, input: f.ins } });
      });
    };
    const f = fields(
      t.par.map((l) => ({ l })),
      go,
    );
    ctl.append(
      h('div', { class: 'ex-do' }, 'Predict first, then the arrows walk.'),
      f.el,
      actions(
        btn('Walk it', go, 'btn primary'),
        btn(
          'Show me',
          () => {
            if (go.busy) return;
            go.busy = true;
            ctx.slip();
            ctx.say();
            lock(true);
            f.set(t.k.map((x) => num(x)));
            run(t.k, () => {
              reached();
              finish(t, ctx, ctl, true);
            });
          },
          'btn ghost',
        ),
      ),
    );
    return draw();
  }

  const move = (i, s) => {
    if (!open) return;
    const q = add(at(), mul(s, t.vecs[i].v));
    if (!inBox(t.box, q)) return ctx.say(null, 'That step leaves the grid. Try another one or undo.');
    if (way.length >= 20) return ctx.say(null, 'That is a long way already. Undo a few steps or start again.');
    ctx.say();
    way.push([i, s]);
    draw();
    count();
    if (t.reach && eq(q, t.target)) {
      reached();
      note.replaceChildren(
        way.length === best
          ? `Goal reached in ${way.length} ${way.length === 1 ? 'step' : 'steps'}. Shorter is not possible.`
          : `Goal reached in ${way.length} steps. It works in ${best}.`,
      );
      return finish(t, ctx, ctl);
    }
    if (three && !t.hide && eq(flat(q), flat(t.target)))
      ctx.say(null, 'In the picture you are there, but the coordinates are different. Compare all three.');
  };
  const count = () => {
    note.textContent = way.length ? `${way.length} ${way.length === 1 ? 'step' : 'steps'}` : '';
    undo.disabled = again.disabled = !way.length;
  };
  const undo = btn('Undo', () => {
      way.pop();
      ctx.say();
      draw();
      count();
    }),
    again = btn('Start again', () => {
      way = [];
      ctx.say();
      draw();
      count();
    });
  const show = () => {
    ctx.slip();
    ctx.say();
    open = false;
    ctl.replaceChildren();
    if (!t.reach) return ctx.done(false, t.end);
    way = [];
    const plan = shortest(t);
    if (calm()) way = plan.splice(0); // the whole way at once
    draw(!plan.length);
    timer = setInterval(() => {
      if (plan.length) {
        way.push(plan.shift());
        draw(!plan.length);
      } else {
        clearInterval(timer);
        note.textContent = `This way takes ${best} ${best === 1 ? 'step' : 'steps'}.`;
        finish(t, ctx, ctl);
      }
    }, 260);
  };
  const no = () => {
    if (t.reach) return ctx.slip(t.noHint);
    open = false;
    note.textContent = 'Right, there is no way.';
    finish(t, ctx, ctl);
  };
  const b = (i, s) => btn(`${s > 0 ? '+' : '−'}${plain(t.vecs[i].n)}`, () => move(i, s));
  ctl.append(
    ...(t.vecs.length > 2
      ? [1, -1].map((s) =>
          h(
            'div',
            { class: 'pick-row' },
            t.vecs.map((_, i) => b(i, s)),
          ),
        )
      : [
          h(
            'div',
            { class: 'pick-row' },
            t.vecs.flatMap((_, i) => [b(i, 1), b(i, -1)]),
          ),
        ]),
    h('div', { class: 'btn-row' }, undo, again),
    actions(t.no ? btn(t.no, no, 'btn primary') : null, btn('Show me', show, 'btn ghost')),
  );
  draw();
  count();
}

function playTap(stage, t, ctx) {
  const p = plane({ x: t.box[0], y: t.box[1], equal: true, axes: !!t.num, label: 'Grid: tap a point' });
  const note = h('div', { class: 'small muted', style: { textAlign: 'center', marginTop: '.5rem' } }),
    ctl = h('div', { class: 'stack' });
  let q = null,
    open = true;
  const draw = (good) => {
    p.clear();
    const names = t.num ? numbers(t.box) : [];
    if (q && t.arrow) names.push([t.from, q]);
    else if (q) names.push([q, q]);
    paint(p, [...(good && t.after ? t.after : []), ...t.draw], names);
    if (q) {
      if (t.arrow) p.arrow(t.from, q, { c: good ? 'g' : 'a', w: 4 });
      p.dot(q[0], q[1], { c: good ? 'g' : 'a', r: 5 }).dot(q[0], q[1], { c: good ? 'g' : 'a', r: 11, ring: true });
    }
    const w = q && sub(q, t.from);
    note.replaceChildren(
      t.unit ? h('div', null, t.unit) : '',
      h(
        'div',
        { style: { minHeight: '1.5em' } },
        !q
          ? 'Tap the grid.'
          : t.arrow || !t.num
            ? `Your ${t.arrow ? 'arrow' : 'point'}: ${num(w[0])} across, ${num(w[1])} up`
            : rich(`Your point: $${P('', q)}$`),
      ),
    );
  };
  const put = (x, y) => {
    if (!open) return;
    q = [
      Math.min(Math.max(Math.round(x), t.box[0][0]), t.box[0][1]) || 0,
      Math.min(Math.max(Math.round(y), t.box[1][0]), t.box[1][1]) || 0,
    ];
    ctx.say();
    draw();
  };
  const done = () => {
    open = false;
    draw(true);
    finish(t, ctx, ctl);
  };
  const nudge = (s, name, dx, dy) =>
    h(
      'button',
      {
        class: 'btn',
        type: 'button',
        'aria-label': name,
        onclick: () => {
          const b = q || t.from;
          put(b[0] + dx, b[1] + dy);
        },
      },
      s,
    );
  p.onTap(put);
  stage.replaceChildren(
    h('p', { class: 'ex-goal' }, rich(t.goal)),
    t.known.length ? cols(t.known) : '',
    h('div', { class: 'card' }, p.el, note),
    ctl,
  );
  ctl.append(
    h(
      'div',
      { class: 'pick-row' },
      nudge('←', 'left', -1, 0),
      nudge('→', 'right', 1, 0),
      nudge('↑', 'up', 0, 1),
      nudge('↓', 'down', 0, -1),
    ),
    actions(
      btn(
        'Check',
        () => {
          if (!q) return ctx.say(null, 'Tap a point on the grid first.');
          if (t.arrow && eq(q, t.from)) return ctx.say(null, 'Your arrow has no length yet. Tap another point.');
          if (accepts(t, q)) {
            ctx.say();
            return done();
          }
          ctx.slip(tell(t, q));
        },
        'btn primary',
      ),
      btn(
        'Show me',
        () => {
          ctx.slip();
          ctx.say();
          q = t.sol;
          done();
        },
        'btn ghost',
      ),
    ),
  );
  draw();
}

/* ---------------- the truth, worked out a second way ---------------- */
const dist = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])),
  close = (a, b) => Math.abs(a - b) < 1e-9,
  ang = (a) => Math.atan2(a[1], a[0]);
const at90 = (a, w) => close(len(a) ** 2 + len(w) ** 2, dist(a, w) ** 2),
  turn = (a, w) => {
    const x = ang(w) - ang(a);
    return Math.atan2(Math.sin(x), Math.cos(x));
  };
// type: (d, tapped point q, arrow w) → is it right?    ASK: the values the follow-up question must have
const TRUE = {
  sum: (d, q) => eq(sub(q, d.a), d.b),
  diff: (d, q) => eq(add(q, d.b), d.a),
  scale: (d, q) => close(q[0], d.k * d.a[0]) && close(q[1], d.k * d.a[1]),
  conn: (d, q) => eq(add(d.A, q), d.B),
  from: (d, q) => eq(d.back ? add(q, d.v) : sub(q, d.v), d.g),
  fourth: (d, q) => eq(sub(d.B, d.A), sub(d.C, q)) && eq(sub(d.C, d.B), sub(q, d.A)),
  mid: (d, q) => close(dist(q, d.A), dist(q, d.B)) && close(dist(q, d.A) * 2, dist(d.A, d.B)),
  mirror: (d, q) => close(dist(q, d.M), dist(d.A, d.M)) && close(dist(d.A, q), 2 * dist(d.A, d.M)),
  centroid: (d, q) => {
    const ar = (x, y, z) => cross(sub(y, x), sub(z, x)),
      f = ar(d.A, d.B, d.C) / 3;
    return close(ar(q, d.A, d.B), f) && close(ar(q, d.B, d.C), f);
  },
  mass: (d, q) => zero(d.r.reduce((s, r, i) => add(s, mul(d.m[i], sub(r, q))), O)),
  perp: (d, q, w) => at90(d.a, w) && (!d.len || close(len(w), len(d.a))),
  normal: (d, q, w) => at90(sub(d.B, d.A), w),
  coordNormal: (d, q, w) => at90([d.n[1], -d.n[0]], w),
  coordDir: (d, q, w) => close(d.n[0] * w[0] + d.n[1] * w[1], 0),
  slopeDir: (d, q, w) => !!w[0] && close(w[1] / w[0], d.m[0] / d.m[1]),
  param: (d, q) => [0, 1].every((i) => (d.u[i] ? close((q[i] - d.p[i]) / d.u[i], d.l) : q[i] === d.p[i])),
  foot: (d, q) =>
    close(cross(sub(q, d.p), d.u), 0) && dist(q, d.Q) < Math.min(dist(add(q, mul(0.01, d.u)), d.Q), dist(sub(q, mul(0.01, d.u)), d.Q)),
  len: (d, q, w) => close(len(w) ** 2, d.n) && !!w[0] && !!w[1],
  dot: (d, q, w) => w[d.v ? 0 : 1] === d.c && close(len(d.a) * len(w) * Math.cos(turn(d.a, w)), d.k),
  right: (d, q) => q[1] === d.y && at90(sub(d.A, d.B), sub(q, d.B)) && !eq(q, d.B),
  circle: (d, q) => eq(q, d.m),
  tangent: (d, q, w) => at90(sub(d.m, d.B), w),
  balance: (d, q) => zero(d.F.reduce(add, q)),
  free: (d, q) => q[0] === 0 && q[1] + d.pull[1] === d.W,
  incline: (d, q) => {
    const r = sub([0, -d.W], q),
      [al, ac] = d.press ? [r, q] : [q, r];
    return close(cross(al, d.dn), 0) && at90(d.dn, ac);
  },
  tip: (d, q) => q[0] === d.x && close(len(q), d.r) && Math.sign(q[1]) === d.up,
  dv: (d, q) => eq(add(d.v, q), d.w),
  momentum: (d, q) => eq(add(q, d.c), add(d.a, d.b)),
  stick: (d, q) => [0, 1].every((i) => q[i] === d.m[0] * d.v[0][i] + d.m[1] * d.v[1][i]),
  throwV: (d, q) => close(q[0] * 5, d.v[0] * 5) && close(q[1] * 5, d.v[1] * 5 - 10 * d.t),
  throwPos: (d, q) => close(q[0] * 5, d.v[0] * d.t) && close(q[1] * 5, d.v[1] * d.t - 5 * d.t ** 2),
  circV: (d, q, w) => close(turn(d.r, w), (d.side * Math.PI) / 2),
  circA: (d, q, w) => close(turn(mul(-1, d.r), w), 0),
  lorentz: (d, q, w) => {
    const f = mul(d.q, cr3([...d.v, 0], [0, 0, d.out]));
    return close(turn(f, w), 0);
  },
  reflect: (d, q, w) =>
    w[1] > 0 && close(Math.abs(turn(w, [0, 1])), Math.abs(turn(mul(-1, d.i), [0, 1]))) && Math.sign(w[0]) === Math.sign(d.i[0]),
};
const ASK = {
  conn: (d) => [dist(d.A, d.B)],
  mid: (d) => [(d.A[0] + d.C[0]) / 2, (d.A[1] + d.C[1]) / 2],
  centroid: (d) => [d.n - d.n / 3],
  normal: (d) => [d.n[0] * d.B[0] + d.n[1] * d.B[1]],
  foot: (d) => [Math.abs(cross(sub(d.Q, d.p), d.u)) / len(d.u)],
  coordNormal: (d) => [(d.c - d.n[0]) / d.n[1] - d.c / d.n[1]],
  coordDir: (d) => [(d.c - d.n[0]) / d.n[1] - d.c / d.n[1]],
  slopeDir: (d) => [0, d.q],
  circle: (d) => [d.r],
  tangent: (d) => [d.B[0] * (d.B[0] - d.m[0]) + d.B[1] * (d.B[1] - d.m[1])],
  free: (d) => [Math.abs(d.pull[0]) * 10],
  tip: (d) => [(Math.acos(Math.abs(d.x) / d.r) * 180) / Math.PI],
  dv: (d) => [(d.w[0] - d.v[0]) / d.t, (d.w[1] - d.v[1]) / d.t],
  momentum: (d) => [0, 1].map((i) => (d.a[i] + d.b[i] - d.c[i]) / d.m),
  stick: (d) => [0, 1].map((i) => (d.m[0] * d.v[0][i] + d.m[1] * d.v[1][i]) / (d.m[0] + d.m[1])),
  throwV: (d) => [(d.v[1] * 5) / 10],
  throwPos: (d) => [d.v[0], d.v[1] - 10 * d.t],
  reflect: (d) => [90 - (Math.atan(Math.abs(d.i[1] / d.i[0])) * 180) / Math.PI],
  balance: (d) => [10 * Math.sqrt(d.F.reduce((s, f) => s + f[0], 0) ** 2 + d.F.reduce((s, f) => s + f[1], 0) ** 2)],
  incline: (d) => {
    const a = Math.atan(Math.abs(d.dn[1] / d.dn[0]));
    return [10 * d.W * (d.press ? Math.cos(a) : Math.sin(a))];
  },
  dot: (d) => [d.k > 0 ? 0 : d.k === 0 ? 1 : 2],
};

export default exercise({
  id: 'route',
  bank,

  play(stage, t, ctx) {
    (t.kind === 'tap' ? playTap : playWalk)(stage, t, ctx);
  },

  verify(t) {
    const bad = [],
      d = t.d,
      say = (x) => bad.push(`${t.type}: ${x} ${JSON.stringify(d)}`),
      text = JSON.stringify(t);
    if (/NaN|undefined|Infinity|--|\+-|ß/.test(text.replace(/"hint":null/, ''))) say('odd text');
    if (t.ask?.f?.some((f) => !Number.isFinite(f.v)) || big(t.box, 14)) say('bad number or box');
    if (t.kind === 'tap') {
      let n = 0;
      for (let x = t.box[0][0]; x <= t.box[0][1]; x++)
        for (let y = t.box[1][0]; y <= t.box[1][1]; y++) {
          const q = [x, y],
            w = sub(q, t.from),
            yes = (t.ok.p || !zero(w)) && TRUE[t.type](d, q, w);
          if (yes) n++;
          if (yes !== accepts(t, q)) {
            say(`${q} judged wrongly`);
            break;
          }
        }
      if (!n || (t.ok.p && n !== 1) || !accepts(t, t.sol) || !inBox(t.box, t.sol)) say(`${n} solutions`);
      if (t.near?.some((x) => eq(x.p, t.sol))) say('hint for a mistake sits on the solution');
      const want = ASK[t.type]?.(d),
        got = t.ask?.pick ? [t.ask.v] : t.ask?.f.map((f) => f.v);
      if (want && got && !eq(want, got)) say(`question ${got} should be ${want}`);
      return bad;
    }
    if (!inBox(t.box, t.start) || !inBox(t.box, t.target)) say('outside the grid');
    // where do the steps lead? Solve again with Cramer or by trying every whole combination
    const from = d.p || (d.a?.length === t.start.length && t.type === 'space' && d.a) || t.start.map(() => 0),
      dirs = t.vecs.map((v) => v.v),
      goal = t.type === 'space' ? add(d.a, d.k) : d.z || d.q;
    if (!eq(from, t.start)) say('wrong start');
    const hit = (q) => (t.type === 'cross' ? close(cross(sub(q, d.q), d.v), 0) : t.type === 'pierce' ? dot(d.n, q) === d.c : eq(q, goal));
    const m = t.kind === 'predict' ? 0.5 : 1,
      r = dirs.length > 2 ? 4 : 8,
      ways = [],
      rec = (i, k, q) => {
        if (i === dirs.length) {
          if (hit(q)) ways.push(k);
          return;
        }
        for (let x = -r; x <= r; x += m) rec(i + 1, [...k, x], add(q, mul(x, dirs[i])));
      };
    rec(0, [], from);
    if (!!ways.length !== t.reach) say(`reach ${t.reach} but ${ways.length} ways`);
    if (!t.reach) {
      // not even with fractions
      if (
        t.type === 'pierce'
          ? dot(d.n, d.u)
          : t.type === 'cross'
            ? cross(d.u, d.v)
            : t.type === 'plane'
              ? !dot(cr3(d.u, d.v), sub(d.q, d.p))
              : t.type === 'line'
                ? !cr(sub(d.q, d.p), d.u)
                : cross(d.a, d.b) || !cross(d.z, d.a)
      )
        say('reachable after all');
      if (t.ask?.f?.[0].l === '\\lambda') {
        const j = d.u.findIndex(Boolean);
        if (!close(d.p[j] + t.ask.f[0].v * d.u[j], d.q[j])) say('question');
      }
    } else {
      if (t.type !== 'collinear' && ways.length !== 1) say('several answers');
      if (!ways.some((k) => eq(k, t.k))) say(`k ${t.k}`);
      if (!eq(comb(t.start, t.vecs, t.k), t.target)) say('k misses the target');
      if (t.kind === 'walk') {
        const s = shortest(t),
          low = Math.min(...ways.map((k) => k.reduce((a, x) => a + Math.abs(x), 0)));
        if (s?.length !== low || low < 1) say(`shortest ${s?.length} instead of ${low}`);
      }
      if (t.type === 'cross' && !eq(add(d.q, mul(t.ask.f[0].v, d.v)), t.target)) say('question');
      if (
        t.type === 'pierce' &&
        !eq(
          t.ask.f.map((f) => f.v),
          t.target,
        )
      )
        say('question');
      if (
        t.type === 'line' &&
        t.ask &&
        !eq(
          mul(
            0.5,
            add(
              t.ask.f.map((f) => f.v),
              d.q,
            ),
          ),
          d.p,
        )
      )
        say('question');
    }
    if (t.type === 'collinear' && !eq(mul(t.ask.f[0].v, d.a), d.b)) say('question');
    return bad;
  },
});
/** not collinear? (2 or 3 components) */
function cr(a, b) {
  return a.length === 3 ? !zero(cr3(a, b)) : cross(a, b) !== 0;
}
