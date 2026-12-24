// Area fields: multiply, factorise, split probabilities and add up areas by filling in rectangles, field by field.
import { exercise, h, rich, tex, gcd, num, exprTex, same, plane, actions, reveal } from './kit.js';
import { readExpr, evaluate, numbersMatch } from '../../math/expr.js';
import { bank, n6, T, expand, write, term } from '../../data/exercises/maths/area.js';

/** Keeps «?» and «v-t-» in one piece with their formula at the end of a line */
const say = (s) =>
  rich(
    s
      .split('$')
      .map((x, i, all) =>
        i % 2 ? x + (/^[?.,:](\s|$)/.test(all[i + 1] || '') ? `\\text{${all[i + 1][0]}}` : '') : i ? x.replace(/^[?.,:](?=\s|$)/, '') : x,
      )
      .join('$'),
  );
const br = (s) => (/^\(.*\)$/.test(s) ? s : `(${s})`);
/** The terms of a sum as { 'x²-part': coefficient }, or null when it isn't tidy yet (brackets, 2x·x, like terms not joined) */
function tidy(ast) {
  const out = {};
  let ok = true;
  const walk = (n, s) => {
    if (n.t === 'bin' && (n.op === '+' || n.op === '-')) {
      walk(n.a, s);
      walk(n.b, n.op === '-' ? -s : s);
      return;
    }
    if (n.t === 'neg') return walk(n.a, -s);
    const vars = {};
    let nums = 0,
      div = false;
    const leaf = (m) => {
      if (m.t === 'num') nums++;
      else if (m.t === 'var') {
        if (vars[m.n]) ok = false;
        vars[m.n] ||= 1;
      } else if (m.t === 'neg') leaf(m.a);
      else if (m.t === 'bin' && m.op === '^' && m.a.t === 'var' && m.b.t === 'num') {
        if (vars[m.a.n]) ok = false;
        vars[m.a.n] = m.b.v;
      } else if (m.t === 'bin' && (m.op === '*' || m.op === '/')) {
        div ||= m.op === '/';
        leaf(m.a);
        leaf(m.b);
      } else ok = false;
    };
    leaf(n);
    const key = Object.keys(vars)
      .sort()
      .map((v) => v + (vars[v] === 1 ? '' : `^${vars[v]}`))
      .join('');
    if (nums > (div ? 2 : 1) || key in out) ok = false;
    out[key] = s * evaluate(n, Object.fromEntries(Object.keys(vars).map((v) => [v, 1])));
  };
  walk(ast, 1);
  return ok ? out : null;
}
const clean = (s) =>
  String(s)
    .trim()
    .replace(/(\d)\s*%/g, '$1/100')
    .replace(/['’](?=\d{3})/g, '')
    .replace(/^\s*[a-zA-Z]\s*=\s*/, '');
/** What was typed: 'empty', 'unread', 'right', 'long' (right, not simplified) or 'wrong' */
function judge(src, want, { alg, round }) {
  if (!src.trim()) return 'empty';
  try {
    const t = readExpr(clean(src));
    if (same(t, want)) return alg && !tidy(t) ? 'long' : 'right';
    if (!alg && !Number.isFinite(evaluate(t))) return 'unread';
    return round && numbersMatch(clean(src), evaluate(t), evaluate(readExpr(want))) ? 'right' : 'wrong';
  } catch {
    return 'unread';
  }
}
const flipped = (src, want) => {
  try {
    return same(`-(${clean(src)})`, want) && !same(want, '0');
  } catch {
    return false;
  }
};

/* ---------------- drawing ---------------- */
const TINT = 'color-mix(in oklab, var(--good) 34%, var(--card))';
const tile = {
  background: 'var(--card)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '.3rem',
  padding: '.45rem .3rem',
  minWidth: 0,
  transition: 'background .2s',
};
const small = (t) => h('div', { style: { fontSize: '.8rem', color: 'var(--muted)', whiteSpace: 'nowrap' } }, tex(t));
export default exercise({
  id: 'area',
  bank,

  play(stage, t, ctx) {
    const letters = [...new Set(`${t.expr || ''}${t.kind === 'grid' && t.square ? 'x' : ''}`.match(/[a-z]/g) || [])].sort(
        (a, b) => 'xyh'.indexOf(a) - 'xyh'.indexOf(b),
      ),
      alg = letters.length > 0;
    const fields = []; // { want, el, box, hint, edge?, val }
    let last = null,
      over = false,
      redraw = () => {};
    const make = (want, label, hint, o = {}) => {
      const f = { want: String(want), hint, val: '', ...o };
      f.el = h('input', {
        class: 'input math-field',
        type: 'text',
        autocomplete: 'off',
        autocapitalize: 'off',
        autocorrect: 'off',
        spellcheck: false,
        inputmode: alg ? 'text' : 'decimal',
        enterkeyhint: 'next',
        placeholder: '?',
        'aria-label': label,
        style: { textAlign: 'center', padding: '.3rem .15rem', minHeight: '44px', width: '100%', maxWidth: o.wide ? 'none' : '8rem' },
      });
      f.el.addEventListener('focus', () => {
        last = f.el;
      });
      f.el.addEventListener('input', () => {
        f.val = f.el.value;
        update();
      });
      f.el.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const n = !o.final && fields.find((x) => !x.el.value.trim());
        if (n) n.el.focus();
        else check();
      });
      return f;
    };
    const field = (...a) => {
      const f = make(...a);
      fields.push(f);
      return f;
    };
    const state = (f) => judge(f.val, f.want, { alg, round: t.round });
    const fixed = (f) =>
      f.box.replaceChildren(
        ...[...f.box.childNodes].map((n) =>
          n === f.el
            ? h(
                'div',
                {
                  style: {
                    minHeight: '44px',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '1.1rem',
                    maxWidth: '100%',
                    overflowX: 'auto',
                  },
                },
                tex(show(f.val)),
              )
            : n,
        ),
      );
    const show = (s) => exprTex(clean(s));
    const paint = (box, good) => {
      box.classList.toggle('ok', good); // the tick: not only the colour says it
      box.style.background = good ? TINT : '';
      if (!good && box.dataset.tile) box.style.background = 'var(--card)';
    };

    /* the board */
    const board = h('div'),
      live = h('p', { class: 'small muted', style: { margin: '.6rem 0 0', minHeight: '1.6em' } });
    const E = { cols: [], rows: [] }; // the edge fields (or their fixed text)
    if (t.kind === 'grid') {
      const nc = t.cols.length,
        wide = t.askR?.some(Boolean),
        numeric = t.num,
        left = wide ? (numeric ? 78 : 66) : 40 + (t.money || t.texR ? 14 : 0);
      const w = (s) => {
        if (numeric) return Math.min(0.62, Math.max(0.38, +s)) * 10;
        const [c, k] = term(s) || [1, 1];
        return t.money ? (Math.abs(c) > 500 ? 3 : 2) : k ? 3 : 2 + Math.min(1, Math.abs(c) / 9);
      };
      const edge = (side, s, i, ask, name) => {
        const box = h('div', { style: { ...tile, background: '', padding: ask ? '.15rem' : 0, gap: '.1rem', fontSize: '1.1rem' } }),
          cap = (side === 'cols' ? t.capC : t.capR)?.[i],
          tx = (side === 'cols' ? t.texC : t.texR)?.[i];
        if (cap) box.append(small(`P(${cap})`));
        if (ask) {
          const f = field(s, `${name} ${i + 1}`, 'edge', { edge: side, i });
          f.box = box;
          box.append(f.el);
          E[side].push(f);
        } else {
          box.append(tex(tx || exprTex(s)));
          E[side].push({ val: s, want: s, box });
        }
        return box;
      };
      const heads = t.cols.map((s, i) => edge('cols', s, i, t.askC?.[i], 'top edge')),
        out = [h('span'), ...heads];
      t.rows.forEach((r, j) => {
        out.push(edge('rows', r, j, t.askR?.[j], 'left edge'));
        t.cols.forEach((c, i) => {
          const box = h('div', { 'data-tile': 1, style: tile }),
            mode = t.modes?.[j]?.[i] || 'ask',
            H = numeric ? w(r) * 19 : 84 + (w(r) - 2) * 20;
          box.style.minHeight = `${Math.round(Math.max(74, H))}px`;
          if (mode === 'ask') {
            const lab = (s, x) => (x ? x : exprTex(s));
            const f = field(
              t.cells[j][i],
              `field row ${j + 1}, column ${i + 1}`,
              t.square
                ? 'The corner is its top edge times its left edge. A square of a number is never negative.'
                : `Look at row $${lab(r, t.texR?.[j])}$ times column $${lab(c, t.texC?.[i])}$.`,
              { cell: [j, i] },
            );
            f.box = box;
            box.append(f.el);
            (E.asked ||= []).push(f);
          } else {
            const v = h('div', { style: { fontSize: '1.15rem' } }, mode === 'given' ? tex(exprTex(t.cells[j][i])) : '');
            box.append(v);
            (E.live ||= []).push({ box, v, i, j, mode });
          }
          out.push(box);
        });
      });
      board.append(
        h(
          'div',
          {
            style: {
              display: 'grid',
              gridTemplateColumns: `${left}px ${t.cols.map((c) => `minmax(${nc > 2 ? 60 : 90}px, ${w(c).toFixed(2)}fr)`).join(' ')}`,
              gap: '4px',
              maxWidth: '460px',
              margin: '0 auto',
            },
          },
          out,
        ),
      );
      if (t.free === 'product') board.append(live);
    } else if (t.kind === 'prob') {
      const cl = (x) => Math.min(0.62, Math.max(0.38, x));
      board.append(
        h(
          'div',
          {
            style: {
              display: 'grid',
              gridTemplateColumns: t.cols.map((c) => `minmax(0, ${cl(c.w).toFixed(3)}fr)`).join(' '),
              gap: '4px',
              maxWidth: '460px',
              margin: '0 auto',
            },
          },
          t.cols.map((c, i) =>
            h(
              'div',
              { style: { minWidth: 0 } },
              h('div', { style: { textAlign: 'center', minHeight: '2.4rem', display: 'grid', placeItems: 'center' } }, tex(c.head)),
              h(
                'div',
                { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
                c.cells.map((k, j) => {
                  const box = h(
                    'div',
                    { 'data-tile': 1, style: { ...tile, height: `${Math.round(Math.min(0.68, Math.max(0.32, k.share)) * 270)}px` } },
                    small(k.cap),
                  );
                  if (k.given)
                    box.append(
                      h('div', { style: { fontSize: '1.15rem', minHeight: '44px', display: 'grid', placeItems: 'center' } }, tex(T(k.v))),
                    );
                  else {
                    const f = field(
                      k.src || k.v,
                      `field column ${i + 1}, row ${j + 1}`,
                      t.count || t.cols[0].cells[0].given
                        ? `Look at the field $${k.cap}$: ${t.count ? 'both fields of a column add up to its number at the top' : 'subtract the known field from the whole'}.`
                        : `The field with $${k.cap}$ is its width times its height.`,
                    );
                    f.box = box;
                    box.append(f.el);
                  }
                  return box;
                }),
              ),
            ),
          ),
        ),
      );
    } else {
      const A = t.axes,
        gx = A.gx || 1,
        gy = A.gy || 1,
        x0 = A.x0 || 0;
      const p = plane({
        x: [x0 < 0 ? x0 - gx / 2 : 0, A.x + (A.x - x0) * (A.xn.length > 6 ? 0.24 : A.xn.length > 1 ? 0.17 : 0.09)],
        y: [A.low ? A.low - gy * 0.6 : 0, A.y + gy * 0.9],
        height: 260,
        grid: gx,
        gridY: gy,
        xName: A.xn,
        yName: A.yn,
        label: `diagram with ${t.pieces.length} areas`,
      });
      const from = Math.min(...t.pieces.flatMap((q) => q.poly.map((a) => a[0])));
      const f = (k) => (x) => k.reduce((s, c) => s * x + c, 0);
      redraw = () => {
        p.clear();
        t.pieces.forEach((q, i) => {
          const ok = state(fields[i]) === 'right',
            c = ok ? 'g' : 'ab'[i % 2];
          p.area(q.poly, { c, o: ok ? 0.42 : 0.24 });
          q.poly.forEach((a, k) => p.line(a, q.poly[(k + 1) % q.poly.length], { c, w: 1.2 }));
        });
        (t.lines || []).forEach((l, i) => {
          l.slice(1).forEach((b, k) => p.line(l[k], b, { c: 't', w: 3 }));
          if (i) {
            const e = t.lines[i - 1].at(-1);
            p.line(e, l[0], { c: 'm', w: 1.5, dash: true });
          }
        });
        (t.curves || []).forEach((k, i) => {
          p.fn(f(k), { c: i ? 'c' : 't', w: 3, from: Math.max(from - gx / 2, x0 < 0 ? x0 - gx / 2 : 0), to: A.x + gx / 2 });
        });
        if (t.names)
          t.names.forEach((n, i) => {
            const k = t.curves[i],
              y = f(k)(A.x + gx * 0.4);
            p.text(A.x + gx * 0.4, y, n, { dy: -8, c: i ? 'c' : 't', size: 15 });
          });
        t.pieces.forEach((q) => {
          const m = [0, 1].map((k) => q.poly.reduce((s, a) => s + a[k], 0) / q.poly.length);
          p.text(m[0], m[1], q.n, { dy: 5, size: 15 });
        });
      };
      board.append(
        h('div', { class: 'card', style: { padding: '.6rem .3rem' } }, p.el),
        h(
          'div',
          {
            style: {
              display: 'grid',
              gridTemplateColumns: `repeat(${t.pieces.length === 4 ? 2 : t.pieces.length}, minmax(0, 1fr))`,
              gap: '4px',
              marginTop: '4px',
            },
          },
          t.pieces.map((q) => {
            const area = q.say === 'Dreieck' ? 'A triangle is half of width times height' : 'A rectangle is width times height',
              box = h(
                'div',
                { 'data-tile': 1, style: tile },
                h(
                  'div',
                  { style: { fontSize: '.85rem', color: 'var(--muted)' } },
                  h('b', { style: { color: 'var(--text)' } }, q.n),
                  ` ${q.say}`,
                ),
              );
            const f2 = field(
              q.v,
              `area ${q.n}`,
              `Look at field ${q.n} again. ${area}: read both from the diagram${t.curves && t.sum ? ' and $f(x)$' : ''}.`,
              { neg: q.neg },
            );
            f2.box = box;
            box.append(f2.el, A.u ? h('div', { style: { fontSize: '.8rem', color: 'var(--muted)' } }, A.u) : '');
            return box;
          }),
        ),
      );
    }

    /* lights: a field turns green as soon as it is right */
    const vals = (side) => E[side].map((f) => (f.val === f.want ? f.want : clean(f.val)));
    const edgesRead = () => ['cols', 'rows'].every((s) => vals(s).every((v) => term(v)));
    function update() {
      if (over) return;
      if (t.free === 'factor') {
        const [r] = vals('rows'),
          g = t.rows[0],
          ok = (a, b) => {
            try {
              return same(a, b);
            } catch {
              return false;
            }
          };
        paint(E.rows[0].box, ok(r, g) || ok(`-(${r})`, g));
        t.cols.forEach((_, i) => {
          const good = ok(`(${r})*(${vals('cols')[i]})`, t.cells[0][i]);
          paint(E.cols[i].box, good);
          paint(E.live[i].box, good);
        });
      } else if (!t.free) for (const f of fields) paint(f.box, state(f) === 'right');
      if (E.live && t.free !== 'factor') {
        const got = {},
          want = t.expr ? tidy(readExpr(t.expr)) : null,
          C2 = vals('cols'),
          R2 = vals('rows'),
          key = (k) => (k ? (k > 1 ? `x^${k}` : 'x') : '');
        const now = E.live.map((l) => {
          const a = term(C2[l.i]),
            b = term(R2[l.j]);
          return a && b ? [a[0] * b[0], a[1] + b[1]] : null;
        });
        E.live.forEach((l, n) => {
          const k = term(t.cells[l.j][l.i])[1];
          (got[k] ||= []).push(now[n]);
        });
        E.live.forEach((l, n) => {
          const k = term(t.cells[l.j][l.i])[1],
            all = got[k];
          if (l.mode === 'live')
            l.v.replaceChildren(now[n] ? tex(exprTex(write([n6(now[n][0]), Math.max(0, now[n][1])]))) : h('span', { class: 'faint' }, '·'));
          paint(
            l.box,
            l.mode === 'given' ||
              (want
                ? all.every((m) => m && m[1] === k) && Math.abs(all.reduce((s, m) => s + m[0], 0) - (want[key(k)] || 0)) < 1e-7
                : now[n] && same(write(now[n]), t.cells[l.j][l.i])),
          );
        });
        if (t.free === 'product') {
          const e = edgesRead() && expand(C2, R2);
          live.replaceChildren(rich(e ? `Zusammen: $${exprTex(e)}$` : 'Die Felder erscheinen, sobald beide Kanten dastehen.'));
        }
      }
      redraw();
    }

    /* the small key row writes into the field that has the focus */
    const press = (k) => {
      const el = last?.isConnected ? last : (fin ? fin.el : fields.find((f) => !f.val.trim()) || fields[0]).el || fin.el,
        a = el.selectionStart ?? el.value.length,
        b = el.selectionEnd ?? a;
      el.value = el.value.slice(0, a) + k + el.value.slice(b);
      el.focus({ preventScroll: true });
      el.setSelectionRange(a + k.length, a + k.length);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const cubic = /\^3|\(x.*x\^2|h\^2\)/.test(`${t.expr || ''}`);
    const pad = h(
      'div',
      { class: 'math-keys', style: { flexWrap: 'nowrap', gap: '4px' } },
      (alg ? [...letters, '²', ...(cubic ? ['³'] : []), '+', '−', '/'] : ['+', '−', '·', '/', '(', ')']).map((k) =>
        h(
          'button',
          {
            type: 'button',
            class: 'math-key',
            style: { flex: '1 1 0', minWidth: 0, height: '44px' },
            onpointerdown: (e) => e.preventDefault(),
            onclick: () => press(k),
          },
          k,
        ),
      ),
    );
    const extra = h('div', { class: 'stack' }),
      go = h('button', { class: 'btn primary', onclick: () => check() }, 'Check'),
      help = h('button', { class: 'btn ghost', onclick: () => giveOne() }, t.free ? 'Show me' : 'Show me one field'),
      row = actions(go, help);
    const head = t.show || (t.expr && (t.free ? exprTex(t.expr) : exprTex(t.expr.replace(/^\((.*)\)\^2$/, '($1)^2'))));
    let fin = null;
    stage.replaceChildren(
      h('p', { class: 'ex-goal' }, say(t.goal)),
      head
        ? h(
            'div',
            { style: { fontSize: '1.2rem', overflowX: 'auto', padding: '.1rem 0' } },
            tex(`${head}${t.free || t.square ? '' : ' = \\;?'}`),
          )
        : '',
      board,
      extra,
      pad,
      row,
    );
    update();

    const finish = (right, text) => {
      over = true;
      pad.remove();
      row.remove();
      fields.forEach((f) => f.el?.isConnected && fixed(f));
      ctx.done(right, text);
    };
    const product = () => {
      const side = (s) => {
        const v = vals(s).map((x) => {
          const [c, k] = term(x);
          return write([c, k]);
        });
        return v.reduce((a, b) => a + (a && b[0] !== '-' ? '+' : '') + b, '');
      };
      return `${br(side('rows'))}${br(side('cols'))}`;
    };
    const equation = () =>
      extra.replaceChildren(
        h(
          'div',
          { class: 'card', style: { overflowX: 'auto' } },
          tex(
            `${exprTex(t.expr)} = ${
              t.free === 'factor'
                ? `${exprTex(vals('rows')[0])} \\,(${exprTex(product().slice(br(write(term(vals('rows')[0]))).length))})`
                : product()
                    .split(/(?<=\))(?=\()/)
                    .map((s) => `(${exprTex(s)})`)
                    .join('\\,')
            }`,
          ),
        ),
      );
    const solved = () => {
      equation();
      finish(true, t.end);
    };
    const last2 = () => {
      const F = t.final;
      fields.forEach(fixed);
      fin = make(F.ans, 'last answer', '', { final: true, wide: true });
      fin.el.style.minHeight = '48px';
      if (!alg) fin.el.style.maxWidth = '11rem';
      fin.box = h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', gap: '.6rem', alignItems: 'center' } },
        F.label ? h('span', { style: { fontSize: '1.1rem' } }, tex(F.label)) : '',
        h('div', { style: { flex: alg ? '1 1 8rem' : '0 1 11rem', minWidth: 0 } }, fin.el),
        F.unit ? h('span', null, F.unit) : '',
      );
      extra.replaceChildren(h('div', { class: 'ex-do' }, h('b', null, say(/[?]$/.test(F.do) ? F.do : `${F.do}.`))), fin.box);
      last = fin.el;
      help.textContent = 'Show me';
      fin.el.enterKeyHint = 'done';
      ctx.say();
      setTimeout(() => {
        fin.el.focus({ preventScroll: true });
        reveal(extra, 'center');
      }, 50);
    };
    /** where a message goes: under the board (or the last answer), tied to the fields it is about */
    const about = (...list) => ({ field: { el: fin ? fin.box : board, input: list.map((f) => f.el).filter(Boolean) } });

    function check() {
      if (over) return;
      if (fin) return checkFinal();
      const st = fields.map(state),
        un = st.indexOf('unread');
      if (un >= 0) {
        return ctx.say(null, 'I can’t read one field yet. Look at the marked one.', about(fields[un]));
      }
      if (t.free)
        return st.includes('empty')
          ? ctx.say(null, 'Fill in every edge first.', about(...fields.filter((_, i) => st[i] === 'empty')))
          : checkFree();
      const wrong = fields.filter((_, i) => st[i] === 'wrong'),
        right = st.filter((s) => s === 'right').length;
      if (wrong.length) {
        const f = wrong[0],
          sign = flipped(f.val, f.want);
        return ctx.slip(
          `${right} of ${fields.length} fields are right. ${sign ? (f.neg ? 'The size is right, but this area lies below the axis.' : 'In the marked field only the sign is off.') : f.hint === 'edge' ? (t.square ? `Both edges are equal, and the two fields together make $${t.square}$.` : 'Both edges of one side add up to 1.') : f.hint}`,
          about(...wrong),
        );
      }
      if (st.includes('long')) {
        return ctx.say(null, 'Right so far. Write the marked field as one short term.', about(fields[st.indexOf('long')]));
      }
      if (st.includes('empty'))
        return ctx.say(
          null,
          right ? `${right} of ${fields.length} fields are right. Fill in the rest.` : 'Fill in the fields first.',
          about(...fields.filter((_, i) => st[i] === 'empty')),
        );
      last2();
    }
    function checkFree() {
      const cv = vals('cols'),
        rv = vals('rows');
      if (!edgesRead()) {
        return ctx.say(null, 'Each edge is a single term that isn’t 0.', about(...fields.filter((f) => !term(clean(f.val)))));
      }
      if (t.free === 'factor') {
        const off = t.cols.findIndex((_, i) => !same(`(${rv[0]})*(${cv[i]})`, t.cells[0][i]));
        if (off >= 0) {
          return ctx.slip(
            `Left edge times top edge must give the field: it doesn’t for $${exprTex(t.cells[0][off])}$ yet.`,
            about(E.cols[off]),
          );
        }
        if (!same(rv[0], t.rows[0]) && !same(`-(${rv[0]})`, t.rows[0]))
          return ctx.say(
            null,
            'Every field fits. Now take out the largest factor that leaves whole numbers and no fraction.',
            about(E.rows[0]),
          );
        return solved();
      }
      const e = expand(cv, rv);
      if (e && same(e, t.expr)) {
        if (['cols', 'rows'].some((s) => vals(s).some((v, i) => term(v)[1] !== term(E[s][i].want)[1])))
          return ctx.say(null, 'The product is right. Put the part with $x$ first and the number second.', about(...fields));
        return solved();
      }
      const a = e ? tidy(readExpr(e)) : null,
        w = tidy(readExpr(t.expr)),
        k = a && Object.keys({ ...w, ...a }).find((x) => Math.abs((a[x] || 0) - (w[x] || 0)) > 1e-7);
      return ctx.slip(
        a
          ? `The ${k ? `$${exprTex(k)}$` : 'number'} part is off: your fields give ${num(a[k] || 0)}${k ? ` times $${exprTex(k)}$` : ''}, you need ${num(w[k] || 0)}.`
          : 'The fields don’t add up to the polynomial above yet.',
        about(...fields),
      );
    }
    function checkFinal() {
      const F = t.final,
        s = judge(F.unit === '%' ? fin.val.replace('%', '') : fin.val, F.ans, { alg: alg && /[a-z]/.test(F.ans), round: F.round });
      if (s === 'empty') return ctx.say(null, 'Write your answer first.', about(fin));
      if (s === 'unread') return ctx.say(null, 'I can’t read that yet.', about(fin));
      if (s === 'long') return ctx.say(null, 'Right so far. Now join the like terms and leave no brackets.', about(fin));
      if (s === 'right') return finishFinal(true, t.end);
      let why = '';
      if (flipped(fin.val, F.ans)) why = 'The size is right, the sign is off.';
      else if (/[a-z]/.test(F.ans)) {
        const a = tidy(readExpr(clean(fin.val))),
          w = tidy(readExpr(F.ans)),
          k = a && Object.keys({ ...w, ...a }).find((x) => Math.abs((a[x] || 0) - (w[x] || 0)) > 1e-7);
        why = a
          ? `The ${k ? `$${exprTex(k)}$` : 'number'} part is off. ${F.quot ? 'Subtract first, then divide every field by $h$.' : `Which fields ${k ? `contain $${exprTex(k)}$` : 'are plain numbers'}?`}`
          : 'Add up all the fields and join the like terms.';
      } else if (F.unit === '%' && same(`100*(${clean(fin.val)})`, F.ans))
        return ctx.say(null, 'Right as a decimal. Write it in percent.', about(fin));
      else
        why =
          F.hint ||
          (F.round
            ? 'Divide by the new whole: only the fields that match the condition count.'
            : t.square
              ? `The corner is $${T(+t.cells[1][1])}$. Add it on both sides${t.data.length > 3 ? ', and the one for $y$ too' : ''}.`
              : t.kind === 'graph'
                ? F.w.some((x) => x !== 1) || F.share != null
                  ? 'The fields are right. Read the question again: which of them count, and what do you divide by?'
                  : 'Add up the fields with their signs.'
                : 'Add up the fields that belong to the question.');
      if (t.round && F.round) why = 'Which fields belong to the question? Add those up.';
      ctx.slip(why, about(fin));
    }
    const finishFinal = (right, text) => {
      const ok = fin.val;
      fin.el.replaceWith(
        h('div', { style: { background: right ? TINT : 'var(--card)', padding: '.6rem .8rem', overflowX: 'auto' } }, tex(show(ok))),
      );
      finish(right, text);
    };
    function giveOne() {
      if (over) return;
      ctx.slip();
      ctx.say();
      if (fin) {
        fin.val = t.final.ans;
        return finishFinal(false, `This is the answer. ${t.end}`);
      }
      const put = (f) => {
        f.val = f.want;
        f.el.value = f.want.replace(/\./g, ',').replace(/\^2/g, '²').replace(/\^3/g, '³');
      };
      if (t.free) {
        fields.forEach(put);
        update();
        equation();
        return finish(false, `These edges fit. ${t.end}`);
      }
      const f = fields.find((x) => state(x) !== 'right');
      if (f) put(f);
      update();
      if (!fields.some((x) => state(x) !== 'right')) last2();
    }
  },

  verify(t) {
    const bad = [],
      near = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)),
      val = (s, sc) => evaluate(readExpr(String(s)), sc),
      F = t.final,
      fin = F && !/[a-z]/.test(F.ans) ? val(F.ans) : null;
    if (/NaN|undefined|--|\+-|\+\+|Infinity/.test(JSON.stringify(t)))
      bad.push(`odd text ${JSON.stringify(t).match(/.{0,40}(NaN|undefined|--|\+-|\+\+|Infinity).{0,20}/)[0]}`);
    const need = (ok, text) => {
      if (!ok) bad.push(text);
    };
    if (t.kind === 'grid') {
      for (const sc of [
        { x: 1.7, y: 0.6, h: -2.3 },
        { x: -0.9, y: 3.1, h: 0.45 },
      ]) {
        const sum = (l) => l.reduce((s, v) => s + val(v, sc), 0);
        if (t.texC) {
          // plane vectors with the given lengths and dot product
          const [a, b, s] = t.data,
            va = [a, 0],
            vb = [s / a, Math.sqrt(b * b - (s / a) ** 2)],
            mix = ([k, l]) => [0, 1].map((i) => k * va[i] + l * vb[i]),
            p = mix(t.cols.map(Number)),
            q = mix(t.rows.map(Number));
          need(near(p[0] * q[0] + p[1] * q[1], fin), 'dot product');
          need(near(sum(t.cells.flat()), fin), 'dot fields');
        } else {
          t.rows.forEach((r, j) =>
            t.cols.forEach((c, i) => need(near(val(r, sc) * val(c, sc), val(t.cells[j][i], sc)), `field ${j},${i}`)),
          );
          if (t.expr) need(near(sum(t.cols) * sum(t.rows), val(t.expr, sc)), `edges do not give ${t.expr}`);
          if (t.expr && F) need(near(F.quot != null ? val(F.ans, sc) * sc.h + F.quot : val(F.ans, sc), val(t.expr, sc)), `final ${F.ans}`);
          if (t.money) need(near(+t.cols[0] * (1 + +t.rows[1]) ** 2, fin), 'interest');
        }
      }
      if (t.square) {
        // points on the parabola / circle must fulfil the finished form
        const [, b, c, q = 0] = t.data,
          k = +t.cols[1],
          y0 = -q / 2,
          disc = b * b - 4 * (c + y0 * y0 + q * y0),
          x = (-b + Math.sqrt(disc)) / 2;
        need(near((x + k) ** 2, fin), 'completed square');
      }
      if (t.num) {
        const [p, q, or] = t.data;
        need(near(or ? p + q - p * q : p + q - 2 * p * q, fin), 'probability');
        need(near(+t.cols[0] + +t.cols[1], 1) && near(+t.rows[0] + +t.rows[1], 1), 'edges are not 1');
      }
      if (t.free === 'factor')
        need(
          t.cells[0].map((s) => Math.abs(term(s)[0])).reduce(gcd) === Math.abs(term(t.rows[0])[0]) &&
            term(t.cells[0].at(-1))[1] === term(t.rows[0])[1],
          'not the largest factor',
        );
    } else if (t.kind === 'prob') {
      const c = t.cols.map((k) => k.cells.map((x) => x.v)),
        all = c.flat(),
        whole = t.count ? 100 : 1,
        d = t.data;
      need(
        near(
          all.reduce((a, b) => a + b),
          whole,
        ),
        'fields do not add up',
      );
      need(
        all.every((x) => x > 0),
        'empty field',
      );
      t.cols.forEach((k, i) => need(near(c[i][0] + c[i][1], k.w * whole), `column ${i}`));
      t.cols.forEach((k, i) => k.cells.forEach((x, j) => need(near(x.share * (c[i][0] + c[i][1]), x.v), `share ${i},${j}`)));
      let want;
      if (t.round) {
        const balls = [...Array(d[0]).fill(1), ...Array(d[1]).fill(0)];
        let hit = 0,
          n = 0;
        balls.forEach((a, i) =>
          balls.forEach((b, j) => {
            if (i !== j) {
              n++;
              if ((a !== b) === d[2]) hit++;
            }
          }),
        );
        want = hit / n;
      } else if (t.count) want = d[3] ? d[1] / d[0] : d[1] / (d[1] + d[2]);
      else if (t.ask) {
        const tot = d[2] + d[0] * (d[1] - d[2]);
        want = t.ask === 'total' ? tot : (d[0] * d[1]) / tot;
      } else want = d[0] + d[1] - d[2];
      need(near(want, fin), `final ${F.ans} is not ${want}`);
    } else {
      const area = t.pieces.map(
        (p) =>
          ((p.neg ? -1 : 1) *
            Math.abs(
              p.poly.reduce((s, a, i) => {
                const b = p.poly[(i + 1) % p.poly.length];
                return s + a[0] * b[1] - b[0] * a[1];
              }, 0),
            )) /
          2,
      );
      area.forEach((a, i) => {
        need(near(a, t.pieces[i].v), `area ${t.pieces[i].n}`);
        need(Math.abs(a) > 1e-9, 'empty area');
        need(!t.pieces[i].neg || t.pieces[i].poly.every((q) => q[1] <= 1e-9), 'sign');
      });
      need(
        near(F.share != null ? (100 * area[F.share]) / area.reduce((a, b) => a + b) : area.reduce((s, a, i) => s + a * F.w[i], 0), fin),
        'final',
      );
      const fn = (k) => (x) => k.reduce((s, c) => s * x + c, 0),
        xs = t.pieces.flatMap((p) => p.poly.map((q) => q[0])),
        a = Math.min(...xs),
        b = Math.max(...xs),
        N = 6000;
      if (t.curves) {
        const [f, g] = t.curves.map(fn);
        let s = 0;
        for (let i = 0; i < N; i++) {
          const x = a + ((i + 0.5) * (b - a)) / N;
          s += ((g ? Math.abs(f(x) - g(x)) : f(x)) * (b - a)) / N;
        }
        if (t.sum) {
          need(t.sum[0] ? s < fin : s > fin, 'lower/upper sum on the wrong side');
          t.pieces.forEach((p) => {
            const x = p.poly[0][0],
              y = p.poly[1][0],
              top = p.poly[2][1],
              v = [f(x), f((x + y) / 2), f(y)];
            need(near(t.sum[0] ? Math.max(...v) : Math.min(...v), top), 'strip height');
          });
        } else need(Math.abs(s - fin) < 1e-4, `integral ${s} is not ${fin}`);
      }
    }
    return bad;
  },
});
