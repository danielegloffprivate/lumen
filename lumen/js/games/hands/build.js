// Build the sentence: tiles jump into a line in the order they are tapped; tapped again they go back and leave a gap
// that the next tile fills. Long tiles (steps of an argument) stand below each other instead of in a line.
import { exercise, h, rich, shuffle, vibrate } from './kit.js';
import { calm } from '../../core/motion.js';

const ordersOf = (t) => [t.tiles.map((_, i) => i), ...(t.alt || [])].map((o) => o.map((i) => t.tiles[i]));
const list = (t) => [...t.tiles, ...(t.extra || [])].reduce((n, s) => n + s.replace(/[$\\{}]/g, '').length, 0) / (t.tiles.length + (t.extra?.length || 0)) > 26;
/** The finished sentence: tiles joined with spaces, none before a comma or full stop. */
const joined = (o) => o.reduce((s, x) => s + (s && !/^[.,;:!?…)]/.test(x) ? ' ' : '') + x, '');
/** Does it read as one sentence or formula? If not (stations of a path, layers …), the finished tiles stay separate. */
const flows = (t, option) => ['deutsch', 'englisch', 'franzoesisch'].includes(option) || /[.!?…»”"]$/.test(t.tiles.at(-1).trim()) || t.tiles.some((x) => /^\$?\s*([=+→⇌<>≈]|\\(to|rightarrow|longrightarrow|rightleftharpoons|approx)\b)\s*\$?$/.test(x));
const SHELL = { minHeight: '44px', maxWidth: '100%', padding: '.5rem .8rem', border: 0, background: 'var(--float)', boxShadow: 'var(--lift-s)', cursor: 'pointer', overflowWrap: 'anywhere', hyphens: 'auto', lineHeight: 1.35, fontSize: '1rem' };

export default exercise({
  id: 'build', name: 'Build the sentence', icon: 'steps', blurb: 'Tap the tiles into the right order',

  play(stage, t, ctx) {
    const orders = ordersOf(t), size = t.tiles.length, extras = t.extra || [], col = list(t), text = flows(t, ctx.option);
    let pool; let tries = 0;
    do pool = shuffle([...t.tiles, ...extras].map((s) => ({ s })));
    while (++tries < 30 && orders.some((o) => pool.filter((p) => !extras.includes(p.s)).slice(0, 3).every((p, i) => p.s === o[i])));
    let line = [], over = false;                                 // line = tiles in their order, null = a gap
    const look = { ...SHELL, textAlign: col ? 'left' : 'center', ...(col ? { width: '100%' } : {}) };
    const wrap = { display: 'flex', flexWrap: 'wrap', gap: '.5rem', ...(col ? { flexDirection: 'column', flexWrap: 'nowrap' } : {}) };
    const row = h('div', { class: 'card', role: 'group', 'aria-label': 'Your line', style: { ...wrap, alignContent: 'flex-start', minHeight: col ? '4.6rem' : '7.4rem', padding: '.8rem' } });
    const tray = h('div', { role: 'group', 'aria-label': 'Tiles', style: { ...wrap, justifyContent: 'center' } });
    const status = h('p', { class: 'small muted', style: { margin: '.75rem 0 .6rem' } });
    const check = h('button', { class: 'btn primary', onclick: test }, 'Check');
    const show = h('button', { class: 'btn ghost', onclick: help }, 'Show me the next');
    pool.forEach((p) => {
      p.b = h('button', { 'data-tile': p.s, style: { ...look }, onclick: () => tap(p) }, rich(p.s));
      p.hole = h('div', { 'aria-hidden': 'true', style: { ...look, background: 'var(--bg-2)', boxShadow: 'none', color: 'transparent', cursor: 'default', userSelect: 'none' } }, rich(p.s)); // keeps its place in the tray
      p.hole.querySelectorAll('*').forEach((e) => { e.style.color = 'transparent'; });
    });
    const lang = { englisch: 'en', franzoesisch: 'fr' }[ctx.option] || 'de';
    [row, tray].forEach((e) => { e.lang = lang; });
    stage.append(h('p', { class: 'ex-goal', lang, style: { overflowWrap: 'anywhere', hyphens: 'auto' } }, rich(t.goal)), row, status, tray, h('div', { class: 'btn-row' }, show, check));
    draw();

    /** Draws line and tray; tiles glide from where they were. */
    function draw() {
      const before = pool.map((p) => (p.b.isConnected ? p.b.getBoundingClientRect() : null));
      const n = line.filter(Boolean).length, spare = extras.length;
      row.replaceChildren(...(line.length ? line.map((p, i) => (p ? p.b : h('button', { 'aria-label': `Gap ${i + 1}, tap to close it`, onclick: () => { if (over) return; line.splice(i, 1); draw(); }, style: { ...look, width: col ? '100%' : '3.4rem', background: 'transparent', boxShadow: 'none', border: '2px dashed var(--line-2)' } })))
        : [h('span', { class: 'muted', style: { alignSelf: 'center', margin: 'auto' } }, col ? 'The first step goes here' : 'Your line grows here')]));
      tray.replaceChildren(...pool.map((p) => (!line.includes(p) ? p.b : col ? null : p.hole)).filter(Boolean));
      status.textContent = `${n} of ${size} tiles placed.${spare ? ` ${spare > 1 ? `${spare} tiles don’t` : 'One tile doesn’t'} belong.` : ''}${n ? ' Tap a placed tile to take it back.' : ''}`;
      if (!calm()) pool.forEach((p, i) => {
        const a = before[i], b = p.b.getBoundingClientRect(); if (!a || (Math.abs(a.left - b.left) < 1 && Math.abs(a.top - b.top) < 1)) return;
        p.b.animate?.([{ translate: `${a.left - b.left}px ${a.top - b.top}px` }, { translate: '0 0' }], { duration: 230, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      });
    }
    const clear = () => pool.forEach((p) => { Object.assign(p.b.style, { outline: '', textDecoration: '' }); p.b.removeAttribute('aria-invalid'); });
    const flag = (p) => { if (!p) return; Object.assign(p.b.style, { outline: '2px solid var(--bad)', textDecoration: 'underline wavy var(--bad) 1.5px' }); p.b.setAttribute('aria-invalid', 'true'); };
    function add(p) { const gap = line.indexOf(null); if (gap >= 0) line[gap] = p; else line.push(p); }
    function tap(p) {
      if (over) return;
      const focused = document.activeElement === p.b, at = line.indexOf(p);
      if (at >= 0) { line[at] = null; while (line.length && !line.at(-1)) line.pop(); } else add(p);
      vibrate(8); clear(); ctx.say(); draw(); if (focused) p.b.focus({ preventScroll: true });
    }
    /** How many tiles from the start are right, for the order that fits best. */
    const best = () => orders.map((o) => { let n = 0; while (n < size && line[n]?.s === o[n]) n++; return { o, n }; }).sort((a, b) => b.n - a.n)[0];
    function test() {
      if (over) return;
      clear();
      const used = line.filter(Boolean), n = used.length, w = best();
      if (w.n === size && n === size) return finish(w.o);
      if (n < size) return ctx.say(null, n ? `${size - n === 1 ? 'One tile is' : `${size - n} tiles are`} still missing.` : 'Tap the tiles in the order they belong.');
      if (n > size) return ctx.say(null, `Too many: ${n - size === 1 ? 'one tile has' : `${n - size} tiles have`} to go back.`);
      const wrong = used.filter((p) => extras.includes(p.s));
      if (wrong.length) { wrong.forEach(flag); return ctx.slip(wrong.length > 1 ? 'The marked tiles don’t belong here.' : `«${wrong[0].s}» doesn’t belong here.`); }
      flag(line[w.n]);
      ctx.slip(w.n ? `All tiles are the right ones. Up to «${line[w.n - 1].s}» the order is right, then something else has to follow.` : 'All tiles are the right ones, but the beginning is a different one.');
    }
    function help() {
      if (over) return;
      const { o, n } = best(), keep = line.slice(0, n);
      if (n === size) { line = keep; ctx.slip(); return finish(o); }
      keep.push(pool.find((p) => p.s === o[n] && !keep.includes(p)));
      line = keep; clear(); ctx.slip(); ctx.say(); draw();
      if (n + 1 === size) finish(o);
    }
    function finish(o) {
      over = true;
      const others = orders.filter((x) => x !== o && x.join('|') !== o.join('|'));
      if (col) {
        row.style.gap = '0'; row.replaceChildren(h('div', { class: 'eq-lines' }, line.map((p, i) => h('div', { style: { display: 'grid', gridTemplateColumns: '1.6rem minmax(0, 1fr)', padding: '.6rem 0', borderTop: i ? '1px solid var(--line)' : '' } }, h('b', { class: 'num', style: { color: 'var(--accent)' } }, String(i + 1)), h('div', { style: { overflowWrap: 'anywhere', hyphens: 'auto' } }, rich(p.s))))));
      } else if (!text) row.replaceChildren(...line.map((p) => h('div', { style: { ...look, display: 'grid', alignContent: 'center', cursor: 'default', boxShadow: 'none', background: 'var(--card-2)', fontWeight: 600 } }, rich(p.s))));
      else row.replaceChildren(h('p', { class: 'fade-in', style: { margin: 0, fontSize: '1.25rem', lineHeight: 1.5, overflowWrap: 'anywhere', hyphens: 'auto' } }, rich(joined(o))));
      row.style.minHeight = '';
      const note = (label, items) => h('p', { class: 'small muted', style: { margin: '.6rem 0 0' } }, label, items.flatMap((x, i) => [i ? ' · ' : '', rich(x)]));
      [status, tray, show.parentNode].forEach((e) => e.remove());
      if (others.length) stage.append(...others.slice(0, 2).map((x) => note('Also right: ', [text && !col ? joined(x) : x.join(' | ')])));
      if (extras.length) stage.append(note('Left over: ', extras));
      ctx.done(true, t.end);
    }
  },

  verify(t) {
    const bad = [], tiles = t.tiles || [], extra = t.extra || [];
    if (!t.goal) bad.push('no goal');
    if (tiles.length < 3) bad.push('too few tiles');
    if ([...tiles, ...extra].some((s) => typeof s !== 'string' || !s.trim())) return [...bad, 'empty tile'];
    if (extra.some((x) => tiles.includes(x))) bad.push('an extra tile equals a right one');
    for (const a of t.alt || []) if ([...a].sort((x, y) => x - y).join() !== tiles.map((_, i) => i).join()) bad.push(`alt is not an order of all tiles: ${a}`);
    if (!t.end) bad.push('no end');
    return bad;
  },
});
