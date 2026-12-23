// Balance it: type "eq" = change the numbers in front of the molecules until every atom beam is level;
// type "salt" = stack cations and anions until the charges cancel, then the formula of the salt appears.
import { exercise, h, rich, vibrate } from './kit.js';
import { gcd } from '../maths/kit.js';

/* ---------------- reading formulas ---------------- */
/** "Ca(OH)2", "SO4^2-", "e^-", "NaCl(aq)" → { atoms: {Ca: 1, …}, charge, f }. Throws when it can't be read. */
export function readFormula(src) {
  const f = src.trim().replace(/\((s|l|g|aq)\)$/, ''), [body, ch, more] = f.split('^');
  const fail = (why) => { throw new Error(`${src}: ${why}`); };
  let charge = 0;
  if (ch !== undefined) { const m = /^(\d*)([+-])$/.exec(ch); if (!m || more !== undefined) fail('charge not readable'); charge = +(m[1] || 1) * (m[2] === '+' ? 1 : -1); }
  if (body === 'e') return { atoms: {}, charge, f };
  let i = 0;
  const num = () => { const m = /^\d+/.exec(body.slice(i)); if (m) i += m[0].length; return m ? +m[0] : 1; };
  const add = (to, from, k) => { for (const e in from) to[e] = (to[e] || 0) + from[e] * k; };
  const group = (close) => {
    const out = {};
    while (i < body.length) {
      const c = body[i];
      if (c === '(' || c === '[') { i++; const g = group(c === '(' ? ')' : ']'); add(out, g, num()); continue; }
      if (c === close) { i++; return out; }
      const m = /^[A-Z][a-z]?/.exec(body.slice(i)); if (!m) fail(`"${c}" not readable`);
      i += m[0].length; add(out, { [m[0]]: 1 }, num());
    }
    if (close) fail('bracket not closed');
    return out;
  };
  const atoms = group('');
  if (!Object.keys(atoms).length) fail('empty');
  return { atoms, charge, f };
}
/** "A + B -> C" → { left: [term], right: [term], all, keys: ['C', 'H', …, 'charge'?] } */
export function readEq(eq) {
  const sides = eq.split('->'); if (sides.length !== 2) throw new Error('needs one ->');
  const [left, right] = sides.map((s) => s.trim().split(/\s+\+\s+/).map(readFormula)), all = [...left, ...right];
  const keys = [...new Set(all.flatMap((t) => Object.keys(t.atoms)))]; if (all.some((t) => t.charge)) keys.push('charge');
  return { left, right, all, keys };
}
const amount = (t, k) => (k === 'charge' ? t.charge : t.atoms[k] || 0);
/** The smallest whole numbers that balance the equation; null if there are none, or more than one family of solutions. */
export function smallest({ left, all, keys }) {
  const rows = keys.map((k) => all.map((t, i) => (i < left.length ? 1 : -1) * amount(t, k))), n = all.length, pivots = [];
  let r = 0;
  for (let c = 0; c < n && r < rows.length; c++) {
    const p = rows.findIndex((row, i) => i >= r && row[c]); if (p < 0) continue;
    [rows[r], rows[p]] = [rows[p], rows[r]];
    rows.forEach((row, i) => { if (i === r || !row[c]) return; const a = rows[r][c], b = row[c]; const next = row.map((v, j) => v * a - rows[r][j] * b), g = next.reduce(gcd, 0) || 1; rows[i] = next.map((v) => v / g); });
    pivots.push(c); r++;
  }
  if (pivots.length !== n - 1) return null;
  const free = [...Array(n).keys()].find((c) => !pivots.includes(c));
  const fr = pivots.map((c, i) => { const a = -rows[i][free], b = rows[i][c], g = gcd(a, b) || 1; return [a / g * Math.sign(b), Math.abs(b / g)]; });
  const m = fr.reduce((a, [, d]) => a * d / gcd(a, d), 1), x = Array(n).fill(m);
  pivots.forEach((c, i) => { x[c] = fr[i][0] * m / fr[i][1]; });
  const g = x.reduce(gcd, 0);
  return x.every((v) => v > 0) ? x.map((v) => v / g) : null;
}

/* ---------------- showing formulas ---------------- */
const small = { fontSize: '.68em', lineHeight: 1 };
/** a formula with real indices and charges; a charge right after an index stands above it */
function show(f) {
  const [body, ch] = f.split('^'), parts = body.split(/(?<=[A-Za-z)\]])(\d+)/).filter(Boolean), last = ch && /^\d+$/.test(parts.at(-1)) ? parts.pop() : '';
  return h('span', { class: 'num', style: { whiteSpace: 'nowrap' } }, parts.map((p) => (/^\d+$/.test(p) ? h('sub', { style: small }, p) : p)),
    ch ? h('span', { style: { ...small, display: 'inline-block', position: 'relative', top: '-.6em', marginLeft: '.06em', minWidth: last ? '.62em' : 0 } }, ch.replace('-', '−'), last ? h('span', { style: { position: 'absolute', left: 0, top: '.92em' } }, last) : null) : null);
}
const inText = (f) => { const [b, ch] = f.split('^'); return `$\\mathrm{${b.replace(/(?<=[A-Za-z)\]])\d+/g, '_{$&}')}${ch ? `^{${ch}}` : ''}}$`; };
const spoken = (f) => f.replace('^', ' ').replace(/-$/, ' minus').replace(/\+$/, ' plus');
const signed = (n) => (n > 0 ? `${n}+` : n < 0 ? `${-n}−` : '0');
const moves = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop = (el, from) => { if (moves()) el.animate([from, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.22, 1, .36, 1)' }); };
const stepper = (sign, label, onclick) => h('button', { class: 'btn', 'aria-label': label, onclick, style: { flex: 1, minWidth: '44px', minHeight: '44px', padding: 0, fontSize: '1.3rem', lineHeight: 1 } }, sign);
/** the feedback stands under the stage: bring it into view */
const seen = (stage) => stage.nextElementSibling?.scrollIntoView({ block: 'nearest', behavior: moves() ? 'smooth' : 'auto' });
const way = (text, onclick) => h('button', { class: 'btn ghost block', onclick }, text);

/* ---------------- equation ---------------- */
function playEq(stage, t, ctx) {
  const q = readEq(t.eq), sol = smallest(q), x = sol.map(() => 1), nl = q.left.length, top = Math.max(12, Math.max(...sol) + 4);
  let over = false;
  const sum = (k, right) => q.all.reduce((s, m, i) => s + ((i >= nl) === right ? x[i] * amount(m, k) : 0), 0);

  // one beam per element: atoms as weights on both arms, tilted towards the heavier side
  const beams = q.keys.map((k) => {
    const charge = k === 'charge', side = (right) => ({ n: h('b', { class: 'num', style: { minWidth: '1.6rem', textAlign: right ? 'right' : 'left' } }), w: h('div', { style: { flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap-reverse', gap: '3px', alignContent: 'flex-start', justifyContent: right ? 'flex-start' : 'flex-end' } }) });
    const a = side(false), b = side(true), sign = h('span', { class: 'num', style: { width: '.8rem', textAlign: 'center' } });
    const mid = h('div', { style: { display: 'flex', gap: '.2rem', alignItems: 'center', justifyContent: 'center', minWidth: '3.1rem', fontWeight: 700, fontSize: charge ? '.8rem' : '' } }, charge ? 'charge' : k, sign);
    const el = h('div', { role: 'img', style: { display: 'flex', alignItems: 'flex-end', gap: '.35rem', padding: '.15rem 0 .2rem', borderBottom: '3px solid var(--line-2)', transition: 'transform .25s var(--out), border-color .25s' } }, a.n, a.w, mid, b.w, b.n);
    const fill = (box, n) => {
      const want = Math.min(Math.abs(n), 30), kind = charge ? (n < 0 ? '−' : '+') : '';
      if (box.dataset.kind !== kind) { box.replaceChildren(); box.dataset.kind = kind; }
      while (box.children.length > want) box.lastChild.remove();
      while (box.children.length < want) { const d = h('i', { style: charge ? { font: '700 .85rem/10px system-ui', width: '8px', textAlign: 'center' } : { width: '9px', height: '9px', borderRadius: '50%', background: 'currentColor' } }, kind); box.append(d); pop(d, { transform: 'translateY(-14px)', opacity: 0 }); }
    };
    return { k, el, draw() {
      const l = sum(k, false), r = sum(k, true), ok = l === r, tilt = ok ? 0 : Math.sign(charge ? Math.abs(r) - Math.abs(l) || r - l : r - l) * Math.min(3.5, 1.2 + Math.abs(r - l) * 0.35);
      a.n.textContent = charge ? signed(l) : l; b.n.textContent = charge ? signed(r) : r; fill(a.w, l); fill(b.w, r);
      sign.textContent = ok ? '=' : '≠'; mid.style.color = ok ? 'var(--good)' : 'var(--warn)';
      el.style.transform = `rotate(${tilt}deg)`; el.style.borderColor = ok ? 'var(--good)' : 'var(--line-2)';
      el.setAttribute('aria-label', `${charge ? 'charge' : k}: ${charge ? signed(l) : l} left, ${charge ? signed(r) : r} right`);
      return ok;
    } };
  });

  const nums = [], ups = [], downs = [];
  const tile = (m, i) => {
    nums[i] = h('b', { class: 'num', style: { color: 'var(--accent)', display: 'inline-block', marginRight: '.3em' } }, '1');
    downs[i] = stepper('−', `one ${spoken(m.f)} less`, () => step(i, -1)); ups[i] = stepper('+', `one ${spoken(m.f)} more`, () => step(i, 1));
    return h('div', { class: 'card', role: 'group', 'aria-label': spoken(m.f), style: { padding: '.5rem', margin: 0 } },
      h('div', { class: 'center', style: { fontSize: m.f.length > 9 ? '1rem' : '1.25rem', lineHeight: 1.5, marginBottom: '.35rem', overflowWrap: 'anywhere' } }, nums[i], show(m.f)), h('div', { style: { display: 'flex', gap: '.4rem' } }, downs[i], ups[i]));
  };
  const column = (list, from) => h('div', { style: { display: 'grid', gap: '.6rem', alignContent: 'center' } }, list.map((m, i) => tile(m, from + i)));
  const arrow = () => h('span', { 'aria-label': 'becomes', style: { fontSize: '1.4rem', color: 'var(--muted)' } }, '→');
  const field = h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)', gap: '.5rem', alignItems: 'center' } }, column(q.left, 0), arrow(), column(q.right, nl));
  const task = h('p', { class: 'small muted', style: { margin: '.3rem 0 0' } }, 'Change the numbers in front until every beam is level.');
  const help = way('Show me one number', () => {
    const i = x.findIndex((v, j) => v !== sol[j]); if (i < 0 || over) return;
    ctx.slip(`This one is filled in for you: **${sol[i]}** in front of ${inText(q.all[i].f)}.`); x[i] = sol[i]; paint(i); seen(stage);
  });

  function step(i, d) { const v = x[i] + d; if (over || v < 1 || v > top) return; x[i] = v; vibrate(6); ctx.say(); paint(i, d); }
  function paint(i, d = 1) {
    x.forEach((v, j) => { nums[j].textContent = v; downs[j].disabled = v <= 1; ups[j].disabled = v >= top; });
    if (i != null) pop(nums[i], { transform: `translateY(${d > 0 ? 10 : -10}px)`, opacity: 0.2 });
    if (!beams.map((b) => b.draw()).every(Boolean)) return;
    const g = x.reduce(gcd, 0);
    if (g > 1) { ctx.say(null, `Level, but not the smallest numbers yet. You can divide all of them by ${g}.`); return seen(stage); }
    over = true; finish();
  }
  function finish() {
    const side = (list, from) => list.map((m, i) => [i ? h('span', { class: 'muted' }, '+') : null, h('span', { style: { whiteSpace: 'nowrap' } }, x[from + i] > 1 ? h('b', { class: 'num', style: { color: 'var(--accent)', marginRight: '.25em' } }, x[from + i]) : null, show(m.f))]);
    const whole = h('div', { class: 'card', 'data-result': x.join(' '), style: { display: 'flex', flexWrap: 'wrap', gap: '.2rem .5rem', justifyContent: 'center', alignItems: 'baseline', fontSize: '1.25rem', lineHeight: 1.7 } }, side(q.left, 0), arrow(), side(q.right, nl));
    field.replaceWith(whole); task.remove(); help.remove(); pop(whole, { transform: 'translateY(12px)', opacity: 0 });
    ctx.done(true, t.end);
  }
  stage.append(h('div', null, h('p', { class: 'ex-goal' }, h('b', null, rich(t.name))), task),
    h('div', { class: 'card', style: { padding: '.7rem .8rem .9rem', display: 'grid', gap: '.55rem', overflow: 'hidden' } }, beams.map((b) => b.el)), field, help);
  paint();
}

/* ---------------- salt ---------------- */
const poly = (f) => /[A-Z].*[A-Z]|\d/.test(f);
const saltFormula = ([c, a], n) => [c, a].map(([f], i) => (n[i] > 1 ? `${poly(f) ? `(${f})` : f}${n[i]}` : f)).join('');
const saltNumbers = ([, c], [, a]) => { const g = gcd(c, a); return [a / g, c / g]; };
const LIMIT = 12; // most charges in one tower

function playSalt(stage, t, ctx) {
  const ions = [t.cat, t.an], sol = saltNumbers(...ions), n = [0, 0], high = Math.max(8, sol[0] * ions[0][1] + 2 > 8 ? LIMIT : 8), unit = 184 / high;
  const label = (i) => `${ions[i][0]}^${ions[i][1] > 1 ? ions[i][1] : ''}${i ? '-' : '+'}`;
  let over = false;
  const total = (i) => n[i] * ions[i][1];
  const towers = [0, 1].map((i) => h('div', { role: 'img', style: { height: '184px', display: 'flex', flexDirection: 'column-reverse', borderBottom: '3px solid var(--line-2)', transition: 'border-color .25s' } }));
  const sums = [0, 1].map(() => h('b', { class: 'num', style: { fontSize: '1.15rem' } })), rest = h('div', { class: 'small center', 'aria-live': 'polite', style: { minHeight: '1.6em', marginTop: '.6rem' } });
  const block = (i) => h('div', { style: { height: `${unit * ions[i][1]}px`, flex: 'none', display: 'flex', alignItems: 'center', background: i ? 'var(--draw-b)' : 'var(--accent)', color: '#10191a', boxShadow: 'inset 0 1px 0 rgb(0 0 0 / .55)' } },
    h('span', { 'aria-hidden': 'true', style: { width: '1.6rem', alignSelf: 'stretch', display: 'flex', flexDirection: 'column', background: 'rgb(0 0 0 / .14)' } }, Array.from({ length: ions[i][1] }, () => h('span', { style: { flex: 1, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '.85rem', lineHeight: 1 } }, i ? '−' : '+'))),
    h('span', { class: 'center', style: { flex: 1, fontWeight: 650, fontSize: unit * ions[i][1] < 20 ? '.78rem' : ions[i][0].length > 7 ? '.85rem' : '1rem', lineHeight: 1 } }, show(label(i))));
  const downs = [], ups = [];
  const column = (i) => {
    downs[i] = stepper('−', `one ${spoken(label(i))} less`, () => step(i, -1)); ups[i] = stepper('+', `one ${spoken(label(i))} more`, () => step(i, 1));
    return h('div', { style: { minWidth: 0, display: 'flex', flexDirection: 'column' } }, h('div', { class: 'center', style: { marginBottom: '.4rem' } }, sums[i]), towers[i],
      h('div', { class: 'center', lang: 'de', style: { margin: '.5rem 0', lineHeight: 1.35, hyphens: 'auto', overflowWrap: 'anywhere' } }, h('b', null, show(label(i))), h('div', { class: 'small muted' }, rich(ions[i][2]))), rows[i] = h('div', { style: { display: 'flex', gap: '.4rem', marginTop: 'auto' } }, downs[i], ups[i]));
  };
  const rows = [], task = h('p', { class: 'small muted', style: { margin: '.3rem 0 0' } }, 'Stack ions until plus and minus cancel. Use as few as possible.');
  const help = way('Show me one ion', () => {
    if (over) return;
    const i = n[0] !== sol[0] ? 0 : 1, d = Math.sign(sol[i] - n[i]);
    ctx.slip(`${d > 0 ? 'One more' : 'One less'} ${inText(label(i))}. The salt needs ${sol[i]} of them.`); change(i, d); seen(stage);
  });
  function step(i, d) { if (over || n[i] + d < 0 || total(i) + d * ions[i][1] > LIMIT) return; vibrate(6); ctx.say(); change(i, d); }
  function change(i, d) {
    n[i] += d;
    if (d > 0) { const b = block(i); towers[i].append(b); pop(b, { transform: 'translateY(-40px)', opacity: 0 }); } else towers[i].lastChild.remove();
    paint();
  }
  function paint() {
    const left = total(0) - total(1), even = !left && n[0] > 0;
    [0, 1].forEach((i) => {
      sums[i].textContent = signed(i ? -total(i) : total(i)); downs[i].disabled = !n[i]; ups[i].disabled = total(i) + ions[i][1] > high;
      towers[i].style.borderColor = even ? 'var(--good)' : 'var(--line-2)'; towers[i].setAttribute('aria-label', `${n[i]} times ${spoken(label(i))}, charge ${signed(i ? -total(i) : total(i))}`);
    });
    rest.textContent = !n[0] && !n[1] ? 'Nothing stacked yet' : even ? 'The charges cancel' : `Left over: ${signed(left)}`; rest.style.color = even ? 'var(--good)' : 'var(--muted)';
    if (!even) return;
    const g = gcd(...n); if (g > 1) { ctx.say(null, `The charges cancel, but fewer ions are enough. You can divide both numbers by ${g}.`); return seen(stage); }
    over = true; rows.forEach((r) => r.remove()); help.remove(); task.remove();
    const f = saltFormula(ions, n);
    const out = h('div', { class: 'card center', 'data-result': f }, h('div', { class: 'small muted', style: { marginBottom: '.2rem' } }, n[0], ' × ', show(label(0)), '  and  ', n[1], ' × ', show(label(1))), h('div', { style: { fontSize: '1.9rem', fontWeight: 650, lineHeight: 1.5 } }, show(f)));
    stage.append(out); pop(out, { transform: 'translateY(12px)', opacity: 0 });
    ctx.done(true, t.end);
  }
  const card = h('div', { class: 'card', style: { padding: '.8rem' } }, h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '.8rem' } }, column(0), column(1)), rest);
  stage.append(h('div', null, h('p', { class: 'ex-goal', lang: 'de', style: { hyphens: 'auto', overflowWrap: 'anywhere' } }, h('b', null, rich(t.name))), task), card, help);
  paint();
}

export default exercise({
  id: 'balance', name: 'Balance it', icon: 'plus', blurb: 'Same atoms, same charge on both sides',
  play(stage, t, ctx) { (t.type === 'salt' ? playSalt : playEq)(stage, t, ctx); },
  verify(t) {
    const bad = [];
    if (!t.name) bad.push('no name'); if (!t.end) bad.push('no end');
    try {
      if (t.type === 'eq') {
        if (/(^|\s)\d+\s*[A-Z([]/.test(t.eq)) bad.push('numbers in front must be left out');
        const q = readEq(t.eq), x = smallest(q);
        if (new Set(q.left.map((m) => m.f)).size < q.left.length || new Set(q.right.map((m) => m.f)).size < q.right.length) bad.push('a molecule stands twice on one side');
        if (q.left.length > 5 || q.right.length > 5) bad.push('too many molecules for the screen');
        if (q.all.some((m) => m.f.length > 14)) bad.push('formula too long');
        if (!x) { bad.push('cannot be balanced in exactly one way'); return bad; }
        if (!q.keys.every((k) => !q.all.reduce((s, m, i) => s + (i < q.left.length ? 1 : -1) * x[i] * amount(m, k), 0))) bad.push('solution does not hold');
        if (x.every((v) => v === 1)) bad.push('is balanced already');
        if (Math.max(...x) > 20) bad.push(`needs ${Math.max(...x)}, too much tapping`);
      } else if (t.type === 'salt') {
        for (const [i, ion] of [t.cat, t.an].entries()) {
          if (!Array.isArray(ion) || !ion[0] || !ion[2]) { bad.push('ion needs [formula, charge, name]'); continue; }
          if (readFormula(ion[0]).charge) bad.push(`${ion[0]}: charge belongs in the second place`);
          if (!Number.isInteger(ion[1]) || ion[1] < 1 || ion[1] > 4) bad.push(`charge of ${ion[0]}: ${ion[1]}`);
          if (ion[0].length > 9) bad.push(`${ion[0]} too long`);
          if (i && /^(H|Li|Na|K|Mg|Ca|Al|Fe|Cu|Zn|Ag|NH4)$/.test(ion[0])) bad.push(`${ion[0]} is not an anion`);
        }
      } else bad.push(`unknown type ${t.type}`);
    } catch (e) { bad.push(e.message); }
    return bad;
  },
});
