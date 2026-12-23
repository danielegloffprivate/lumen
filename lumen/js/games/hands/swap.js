// Upgrade the text: tap a weak spot, choose from three versions, and the text changes before your eyes.
import { exercise, h, rich, shuffle, markOption } from './kit.js';
import { langOf, piece, plainPiece, tappable, wipe, showNote, tick } from './spot.js';

export default exercise({
  id: 'swap', name: 'Upgrade the text', icon: 'pen', blurb: 'Swap the weak spots for strong ones',

  play(stage, t, ctx) {
    const lang = langOf(ctx), spots = [], TINT = 'oklch(.82 .14 80 / .16)';
    let open = null;
    const text = h('div', { class: 'card', lang, style: { fontSize: '1.05rem', lineHeight: 2.1, whiteSpace: 'pre-line', overflowWrap: 'break-word', hyphens: 'auto', hyphenateLimitChars: '14 5 5' } }, t.parts.map((p) => {
      if (typeof p === 'string') return rich(p);
      const s = { ...p, now: 1, tried: new Set(), order: shuffle([0, 1, 2]), done: false };
      s.el = piece(spots.push(s) - 1, rich(p.o[1]), { background: TINT, padding: '.2em .15em', textDecoration: 'underline dotted 2px var(--accent)', textUnderlineOffset: '.3em', transition: 'background-color .2s' }, { 'aria-pressed': 'false' });
      return s.el;
    }));
    const ask = h('p', { class: 'small muted', 'aria-live': 'polite' }), below = h('div', { class: 'stack' });
    const left = () => spots.filter((s) => !s.done).length;
    const say = () => { const n = left(), f = n < spots.length; ask.textContent = `${n} weak ${n > 1 ? 'spots' : 'spot'}${f ? ' left' : ''}. ${n > 1 ? `Tap ${f ? 'the next' : 'a marked'} one` : 'Tap it'} to improve it.`; };

    function pick(n) {
      const s = spots[n]; ctx.say(); open = s;
      spots.forEach((x) => { if (x.done) return; const me = x === s; x.el.setAttribute('aria-pressed', String(me)); Object.assign(x.el.style, { background: me ? 'var(--accent)' : TINT, color: me ? 'var(--accent-ink)' : '' }); });
      ask.textContent = 'Which version is best here?';
      const list = h('div', { class: 'options fade-in', lang }, s.order.map((i) => {
        const b = h('button', { class: 'option', disabled: s.tried.has(i), onclick: () => choose(s, i, b, list) }, rich(s.o[i].trim()), i === 1 ? h('span', { class: 'small muted', lang: 'en', style: { display: 'block' } }, 'in the text now') : null);
        if (s.tried.has(i)) b.classList.add('wrong');
        return b;
      }));
      below.replaceChildren(list, h('button', { class: 'btn ghost block', onclick: () => { ctx.slip(); settle(s); } }, 'Show me the best version'));
      below.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function choose(s, i, b, list) {
      if (i === 1) { ctx.say(null, 'This is what the text says now. It can be better.'); return showNote(stage); }
      markOption(list, b, i === 0);
      if (i === 0) return settle(s);
      s.tried.add(i); ctx.slip(s.why); showNote(stage);
    }
    function settle(s) {
      s.done = true; open = null; plainPiece(s.el);
      Object.assign(s.el.style, { background: 'none', color: '', textDecoration: 'none', fontWeight: 600 });
      const words = h('span', { class: 'fade-in' }, rich(s.o[0]));
      s.el.replaceChildren(words); wipe(s.el, 'oklch(.78 .11 150 / .22)')(); s.el.after(tick('improved'));
      below.replaceChildren();
      if (left()) { say(); ctx.say(true, s.why); return showNote(stage); }
      ask.textContent = 'The finished text';
      below.append(h('div', { class: 'card' }, h('div', { class: 'small muted' }, 'What you changed'), h('div', { lang, style: { overflowWrap: 'break-word', hyphens: 'auto' } }, spots.map((x) => h('div', { style: { marginTop: '.7rem' } },
        h('span', { class: 'muted', style: { textDecoration: 'line-through' } }, rich(x.o[1].trim())), h('span', { class: 'muted', 'aria-label': 'becomes' }, ' → '), h('strong', null, rich(x.o[0].trim())), h('div', { class: 'small muted' }, rich(x.why)))))));
      ctx.done(true, t.end);
    }
    tappable(text, (n) => { if (spots[n] !== open) pick(n); });
    say();
    stage.append(h('p', { class: 'ex-goal', lang }, rich(t.goal)), ask, text, below);
  },

  verify(t) {
    const bad = [], spots = (t.parts || []).filter((p) => typeof p === 'object');
    if (!t.goal || !t.end) bad.push('goal or end missing');
    if (spots.length < 2) bad.push('needs at least 2 weak spots');
    spots.forEach((s) => { if (s.o?.length !== 3 || new Set(s.o.map((x) => x.trim())).size !== 3 || s.o.some((x) => !x.trim())) bad.push(`needs 3 different versions: ${s.o}`); if (!s.why) bad.push(`why missing: ${s.o?.[0]}`); });
    return bad;
  },
});
