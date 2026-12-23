// Catch the error: a running text with one wrong sentence. Tap it, it is struck through, and the chosen correction takes its place.
import { exercise, h, rich, options, markOption } from './kit.js';
import { icon } from '../../core/icons.js';

/* ---------- tappable running text, also used by mark.js and swap.js ---------- */
export const langOf = (ctx) => ({ englisch: 'en', franzoesisch: 'fr' })[ctx.option] || 'de';
/** A piece of running text that works like a button but breaks across lines (a real <button> cannot). `tap` = its number. */
export const piece = (tap, content, style, props) => h('span', { role: 'button', tabindex: '0', 'data-tap': String(tap), style: { cursor: 'pointer', ...style }, ...props }, content);
/** Switches a piece off; it stays as plain text. */
export const plainPiece = (el) => { ['role', 'tabindex', 'data-tap', 'aria-pressed'].forEach((a) => el.removeAttribute(a)); el.style.cursor = ''; };
/** Makes the pieces in `el` work: onTap(number, piece). A tap just beside a small piece counts for the nearest one. */
export function tappable(el, onTap) {
  const hit = (e) => {
    const direct = e.target.closest('[data-tap]');
    if (direct || !e.clientX) return direct;
    let best = null, near = 24;
    el.querySelectorAll('[data-tap]').forEach((s) => [...s.getClientRects()].forEach((r) => {
      const d = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom));
      if (d < near) { near = d; best = s; }
    }));
    return best;
  };
  const go = (s) => s && onTap(+s.dataset.tap, s);
  el.addEventListener('click', (e) => go(hit(e)));
  el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.tap) { e.preventDefault(); go(e.target); } });
}
/** A bar of colour behind inline text that wipes in from the left: wipe(el, colour, thickness, height in the line); on(false) hides it. */
export function wipe(el, color, thick = '100%', y = '50%') {
  Object.assign(el.style, { backgroundImage: `linear-gradient(${color}, ${color})`, backgroundRepeat: 'no-repeat', backgroundPosition: `0 ${y}`, backgroundSize: `0% ${thick}`, transition: 'background-size .25s var(--out), opacity .2s, color .2s' });
  return (on = true) => { void el.offsetWidth; el.style.backgroundSize = `${on ? 100 : 0}% ${thick}`; };
}
export const showNote = (stage) => stage.nextElementSibling?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
/** Small check mark inside running text */
export const tick = (label) => h('span', { style: { color: 'var(--good)', whiteSpace: 'nowrap' }, role: 'img', 'aria-label': label }, '\u2060', h('span', { style: { display: 'inline-block', verticalAlign: '-.15em', marginLeft: '.15em' }, 'aria-hidden': 'true' }, icon('check', 16)));

export default exercise({
  id: 'spot', name: 'Catch the error', icon: 'search', blurb: 'One sentence is wrong. Find it, fix it',

  play(stage, t, ctx) {
    const lang = langOf(ctx), under = 'underline dotted 1px var(--faint)';
    let found = false;
    const sentences = t.text.map((s, i) => piece(i, rich(s), { textDecoration: under, textUnderlineOffset: '.4em' }));
    const text = h('div', { class: 'card', lang, style: { lineHeight: 2.1, fontSize: '1.05rem', overflowWrap: 'break-word', hyphens: 'auto', hyphenateLimitChars: '12 5 4' } }, sentences.map((s) => [s, ' ']));
    const ask = h('p', { class: 'small muted' }, 'One sentence is wrong. Tap it.');
    const out = h('button', { class: 'btn ghost block', onclick: () => { ctx.slip(); if (found) solve(); else open(); } }, 'Show me the sentence');
    const below = h('div', { class: 'stack' }, out);

    function open() {
      found = true; ctx.say();
      sentences.forEach((s, i) => { plainPiece(s); s.style.textDecoration = 'none'; s.style.opacity = i === t.wrong ? '' : '.65'; });
      const bad = sentences[t.wrong];
      wipe(bad, 'var(--bad)', '2px', '54%')(); bad.setAttribute('aria-label', `Wrong: ${bad.textContent}`); bad.setAttribute('role', 'deletion');
      ask.textContent = 'Found. What should it say instead?';
      const list = options(t.fixes, 0, (ok, i, b) => {
        markOption(list, b, ok);
        if (ok) return solve();
        ctx.slip(`This version is not right either. ${t.hint}`); showNote(stage);
      });
      list.lang = lang; list.classList.add('fade-in');
      out.textContent = 'Show me the right version';
      below.replaceChildren(list, out);
      list.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function solve() {
      const bad = sentences[t.wrong], good = h('ins', { class: 'fade-in', style: { textDecoration: 'none', fontWeight: 600 } }, rich(t.fixes[0]), tick('corrected'));
      sentences.forEach((s) => { s.style.opacity = ''; });
      bad.style.opacity = '.6'; bad.after(' ', good); wipe(good, 'oklch(.78 .11 150 / .2)', '1.6em')();
      ask.textContent = 'The corrected text'; below.remove();
      ctx.done(true, t.end);
    }
    tappable(text, (i, s) => {
      if (i === t.wrong) return open();
      plainPiece(s); s.style.textDecoration = 'none'; s.style.opacity = '.65'; s.append(tick('is right'));
      ctx.slip(`This sentence is right. ${t.hint}`); showNote(stage);
    });
    stage.append(h('p', { class: 'ex-goal', lang }, rich(t.goal)), ask, text, below);
  },

  verify(t) {
    const bad = [];
    if (!t.goal || !t.hint || !t.end) bad.push('goal, hint or end missing');
    if (!(t.text?.length >= 3)) bad.push('text too short');
    if (!t.text?.[t.wrong]) bad.push('wrong points to no sentence');
    if (t.fixes?.length !== 3 || new Set([...t.fixes, t.text?.[t.wrong]]).size !== 4) bad.push('needs 3 fixes, all different from each other and from the wrong sentence');
    return bad;
  },
});
