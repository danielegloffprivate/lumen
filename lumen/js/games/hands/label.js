// Label the drawing: an illustration of the block (views/drawing.js) with some of its names taken away.
// Every missing name is a numbered place: tap a place, then a name (or the other way round) and the name flies there.
import { exercise, h, rich, shuffle, vibrate } from './kit.js';
import { calm } from '../../core/motion.js';

const files = () => import('../../views/drawing.js');
const SIZE = 25, REACH = 36;                                     // a numbered place on the drawing; how far away a tap still counts (px)
const key = (s) => String(s).replace(/[\s\u00ad]+/g, '');        // names are compared without line breaks and spaces
const textOf = (s) => key(h('span', null, rich(s)).textContent); // the same for a name with LaTeX
/** "Frühlings- winter" (broken over two lines in the drawing) → "Frühlingswinter"; "Vitamin-D- resistente" keeps its hyphen */
const whole = (s) => String(s).replace(/\s+(?=\$[\^_])/g, '').replace(/(\p{L}{2,})- (?!und |oder |bzw|et |ou |and |or )(\p{Ll})/gu, '$1$2').replace(/(\p{L})- (\p{L})/gu, (m, a, b) => (/\p{Lu}/u.test(b) || /\p{Lu}/u.test(a) ? `${a}-${b}` : m));

/** Pushes places apart that lie on each other, and a little up or down off the names that stay. pts = [{x, y}], stay = rectangles, in px */
function spread(pts, stay, w, hgt) {
  pts.forEach((p) => stay.forEach((r) => {
    if (p.x + SIZE / 2 <= r.l || p.x - SIZE / 2 >= r.r) return;
    const up = p.y + SIZE / 2 - r.t, down = r.b - p.y + SIZE / 2;
    if (up > 0 && down > 0 && Math.min(up, down) < 11) p.y += up < down ? -up : down;
  }));
  const gap = SIZE + 3;
  for (let n = 0; n < 40; n++) {
    let moved = false;
    pts.forEach((p, i) => pts.slice(i + 1).forEach((q) => {
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d >= gap - 0.5) return;
      const k = (gap - d) / 2, ux = d ? dx / d : 0, uy = d ? dy / d : 1;
      p.x -= ux * k; p.y -= uy * k; q.x += ux * k; q.y += uy * k; moved = true;
    }));
    pts.forEach((p) => { p.x = Math.min(w - SIZE / 2, Math.max(SIZE / 2, p.x)); p.y = Math.min(hgt - SIZE / 2, Math.max(SIZE / 2, p.y)); });
    if (!moved) break;
  }
  return pts;
}

export default exercise({
  id: 'label', name: 'Label the drawing', icon: 'target', blurb: 'Put the names back where they belong',

  play(stage, t, ctx) {
    const wait = h('p', { class: 'small muted' }, 'Loading the drawing …');
    stage.append(wait);
    files().then(async ({ drawingsFor, draw }) => {
      const fig = (await drawingsFor(`rm-${ctx.block}`))[t.fig], pic = draw(fig);
      wait.remove(); start(pic, fig);
    }).catch((e) => {
      console.error('Label the drawing:', e.message);
      stage.replaceChildren(h('p', null, 'This drawing could not be loaded.'), h('div', { class: 'btn-row' },
        h('button', { class: 'btn', onclick: () => { stage.replaceChildren(); this.play(stage, t, ctx); } }, 'Try again'),
        h('button', { class: 'btn ghost', onclick: () => { stage.replaceChildren(h('p', { class: 'muted' }, 'Skipped.')); ctx.done(false); } }, 'Skip it')));
    });

    function start(pic, fig) {
      const names = new Map(t.hide.map((s) => [textOf(s), whole(s)]));
      const alt = pic.getAttribute('aria-label');
      const figure = h('figure', { class: 'figure drawn' }, pic, h('div', { style: { height: '.9rem' } }));
      const ask = h('p', { class: 'ex-goal', 'aria-live': 'polite', style: { minHeight: '3.2em' } }), pool = h('div', { class: 'pick-row', lang: { englisch: 'en', franzoesisch: 'fr' }[ctx.option] || 'de' });
      const show = h('button', { class: 'btn ghost block', onclick: help }, 'Show me one');
      stage.append(h('p', { class: 'ex-goal' }, 'Some names have fallen off this drawing. Put them back.'), figure, ask, pool, show);
      pic.setAttribute('role', 'group'); pic.setAttribute('aria-label', 'Drawing with numbered places');

      // the places: where the hidden labels are, numbered from top to bottom
      const box = pic.getBoundingClientRect(), W = box.width || 320, H = box.height || 240;
      const labels = [...pic.querySelectorAll('.dl')].map((el, i) => ({ el, i, k: key(el.textContent) })), spots = labels.filter((s) => names.has(s.k));
      const stay = labels.filter((s) => !names.has(s.k)).map(({ el }) => { const q = el.getBoundingClientRect(); return { l: q.left - box.left, r: q.right - box.left, t: q.top - box.top, b: q.bottom - box.top }; });
      spots.forEach((s) => {
        const r = s.el.getBoundingClientRect(), side = s.el.style.transform.match(/translate\((-?\d+)/)?.[1]; // a label beside its point: stay close to that point
        s.x = side === '0' ? r.left + SIZE / 2 : side === '-100' ? r.right - SIZE / 2 : r.left + r.width / 2;
        s.x -= box.left; s.y = r.top + r.height / 2 - box.top;
      });
      spread(spots, stay, W, H).sort((a, b) => Math.round(a.y / 14) - Math.round(b.y / 14) || a.x - b.x);
      names.forEach((v, k) => { if (!spots.some((s) => s.k === k)) console.error(`Label the drawing: "${v}" is not in the drawing of ${ctx.block}`); });
      let spot = null, chip = null, misses = 0, left = spots.length;
      spots.forEach((s, n) => {
        s.n = n + 1; s.el.style.visibility = 'hidden';
        s.b = h('button', { 'data-place': s.i, 'aria-label': `Place ${s.n}`, 'aria-pressed': 'false', onclick: (e) => { e.stopPropagation(); pickSpot(nearest(e) || s); }, style: {
          position: 'absolute', left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, width: `${SIZE}px`, height: `${SIZE}px`, margin: `${-SIZE / 2}px 0 0 ${-SIZE / 2}px`, padding: 0, border: 0,
          font: '700 14px/1 system-ui, sans-serif', cursor: 'pointer', boxShadow: '0 2px 6px rgb(0 0 0 / .45)', transition: 'transform .18s var(--out), background .15s' } }, String(s.n));
        pic.append(s.b);
      });
      function nearest(e) {
        if (!e.detail) return null; // keyboard
        const at = (s) => { const r = s.b.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); };
        const s = spots.filter((x) => !x.done).sort((a, b) => at(a) - at(b))[0];
        return s && at(s) <= REACH ? s : null;
      }
      pic.addEventListener('click', (e) => { const s = nearest(e); if (s) pickSpot(s); });

      const extra = new Set((t.extra || []).map(textOf));
      const often = (k) => spots.filter((s) => s.k === k && !s.done).length;     // a name can stand at several places
      const chips = shuffle([...[...names].filter(([k]) => often(k)).map(([k, s]) => ({ k, s })), ...(t.extra || []).map((s) => ({ k: textOf(s), s: whole(s) }))]);
      chips.forEach((c) => {
        c.b = h('button', { class: 'btn', 'aria-pressed': 'false', onclick: () => pickChip(c), style: { flex: '0 1 auto', minWidth: '44px', minHeight: '46px', maxWidth: '100%', padding: '.5rem .85rem', display: 'block', whiteSpace: 'normal', overflowWrap: 'anywhere', hyphens: 'auto', textAlign: 'center' } }, h('span', null, rich(c.s)), c.x = h('span', { class: 'num', style: { opacity: 0.7, fontWeight: 400 } }));
        pool.append(c.b);
      });

      function paint() {
        spots.forEach((s) => {
          const on = s === spot;
          s.b.setAttribute('aria-pressed', on);
          Object.assign(s.b.style, { background: on ? 'var(--accent)' : 'var(--text)', color: on ? 'var(--accent-ink)' : 'var(--bg)', transform: on ? 'scale(1.2)' : '', zIndex: on ? 3 : 2, outline: on ? '2px solid var(--card)' : '' });
        });
        chips.forEach((c) => { const n = often(c.k); c.x.textContent = n > 1 ? `\u2002× ${n}` : ''; c.b.setAttribute('aria-pressed', c === chip); });
        ask.replaceChildren(...(spot ? ['What belongs at place ', h('b', null, String(spot.n)), '?'] : chip ? ['Where does ', h('b', null, rich(chip.s)), ' belong? Tap a number.']
          : [`Tap a number in the drawing, then its name.${extra.size ? ` ${extra.size > 1 ? 'Two names don’t' : 'One name doesn’t'} belong here at all.` : ''}`]));
      }
      function pickSpot(s) { if (s.done || !left) return; spot = s === spot ? null : s; vibrate(8); if (spot && chip) match(); else paint(); }
      function pickChip(c) { if (c.off || !left) return; chip = c === chip ? null : c; vibrate(8); if (spot && chip) match(); else paint(); }
      function match() {
        const s = spot, c = chip;
        if (s.k === c.k) { ctx.say(); return put(s, c); }
        chip = null;
        const text = extra.has(c.k) ? `«${c.s}» doesn’t belong in this drawing at all.` : `«${c.s}» is not at place ${s.n}. Look closely at what is drawn there.`;
        if (extra.has(c.k)) { c.off = c.b.disabled = true; c.b.style.textDecoration = 'line-through'; }
        if (misses++) ctx.slip(text); else { vibrate([25, 30, 25]); ctx.say(false, text); } // one miss is free
        if (!calm()) c.b.animate?.([0, -5, 5, -3, 0].map((x) => ({ translate: `${x}px 0` })), 220);
        paint();
      }
      function put(s, c) {
        const from = c.b.getBoundingClientRect();
        s.done = true; left--; spot = chip = null;
        s.b.remove(); if (!often(s.k)) { c.off = true; c.b.remove(); } s.el.style.visibility = '';
        const to = s.el.getBoundingClientRect(), move = !calm() && s.el.animate;
        if (move) {
          figure.style.overflow = 'visible';
          s.el.animate([{ translate: `${from.left + from.width / 2 - to.left - to.width / 2}px ${from.top + from.height / 2 - to.top - to.height / 2}px`, scale: 1.2 }, { translate: '0 0', scale: 1 }], { duration: 250, easing: 'cubic-bezier(.22, 1, .36, 1)' }).onfinish = () => { figure.style.overflow = ''; };
        }
        if (left) return paint();
        pic.setAttribute('role', 'img'); pic.setAttribute('aria-label', alt);
        if (fig.cap) figure.lastChild.replaceWith(h('figcaption', null, rich(fig.cap)));
        ask.remove(); show.remove();
        pool.replaceWith(...(t.extra?.length ? [h('p', { class: 'small muted' }, 'Not in this drawing: ', t.extra.flatMap((x, i) => [i ? ', ' : '', rich(whole(x))]))] : []));
        ctx.done(true, t.end);
      }
      function help() {
        const s = spot || spots.find((x) => (chip ? x.k === chip.k : true) && !x.done) || spots.find((x) => !x.done);
        if (!s) return;
        ctx.slip(); ctx.say(); put(s, chips.find((c) => c.k === s.k && !c.off));
      }
      paint();
      if (!left) ctx.done(true, t.end);
    }
  },

  verify(t) {
    const bad = [], extra = t.extra || [], all = [...(t.hide || []), ...extra];
    if (!Number.isInteger(t.fig) || t.fig < 0) bad.push('fig missing');
    if (!(t.hide?.length >= 3 && t.hide.length <= 6)) bad.push('hide needs 3–6 names');
    if (extra.length > 2) bad.push('too many extra names');
    if (all.some((s) => typeof s !== 'string' || !s.trim())) bad.push('empty name'); else if (new Set(all.map((s) => textOf(whole(s)).toLowerCase())).size !== all.length) bad.push('the same name twice');
    if (!t.end) bad.push('no end');
    return bad;
  },
});
