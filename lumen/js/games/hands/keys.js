// Play it: a small piano with sound. play = tap the notes, hear = listen and choose, rhythm = count-in, then tap along on a pad.
// The sound comes from the Web Audio API (no files). Everything also works by eye: keys light up, beats pulse.
import { exercise, h, rich, options, markOption, langOf } from './kit.js';
import { calm } from '../../core/motion.js';
import { icon } from '../../core/icons.js';

/* ---------------- sound ---------------- */
let ac = null, out = null, woke = 0;
/** Starts or resumes the sound; call it in every tap (iPhones only allow it there). */
function wake() {
  try {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older iPhones follow the silent switch */ }
      ac = new AC();
      out = ac.createDynamicsCompressor(); out.threshold.value = -16; out.connect(ac.destination);
    }
    if (ac.state !== 'running') { woke = performance.now(); ac.resume()?.catch?.(() => {}); }
  } catch { ac = null; }
}
const ready = () => ac && (ac.state === 'running' || performance.now() - woke < 400); // no pile of old notes when the sound starts late
/** A tone from a few overtones: quick attack, long soft decay. */
function tone(midi, len = 1.4, vol = 0.2) {
  if (!ready()) return;
  const t = ac.currentTime + 0.005, f = 440 * 2 ** ((midi - 69) / 12), g = ac.createGain(), low = ac.createBiquadFilter();
  low.type = 'lowpass'; low.frequency.setValueAtTime(Math.min(9000, f * 7), t); low.frequency.exponentialRampToValueAtTime(Math.max(300, f * 2), t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(vol * 0.4, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  low.connect(g); g.connect(out);
  [[1, 0.6, 'triangle', -3], [1, 0.35, 'sine', 4], [2, 0.22, 'sine', 0], [3, 0.09, 'sine', 2], [4, 0.04, 'sine', 0]].forEach(([k, v, type, cents], i, all) => {
    const o = ac.createOscillator(), a = ac.createGain();
    o.type = type; o.frequency.value = f * k; o.detune.value = cents; a.gain.value = v;
    o.connect(a); a.connect(low); o.start(t); o.stop(t + len + 0.05);
    if (i === all.length - 1) o.onended = () => g.disconnect();
  });
}
/** A short wooden click. */
function click(freq, vol = 0.25) {
  if (!ready()) return;
  const t = ac.currentTime + 0.003, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.6, t + 0.05);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.08);
}
/** Runs [[ms, function], …] in time; stops by itself when `el` has left the page. Returns stop(). */
function sequence(el, events) {
  const start = performance.now(); let on = true, timer = 0;
  const list = events.slice().sort((a, b) => a[0] - b[0]);
  const step = () => {
    if (!on || !el.isConnected) return;
    while (on && list.length && performance.now() - start >= list[0][0] - 2) list.shift()[1]();
    if (on && list.length) timer = setTimeout(step, Math.max(0, list[0][0] - (performance.now() - start)));
  };
  timer = setTimeout(step, 0);
  return () => { on = false; clearTimeout(timer); };
}

/* ---------------- note names (German) ---------------- */
const SHARP = ['c', 'cis', 'd', 'dis', 'e', 'f', 'fis', 'g', 'gis', 'a', 'ais', 'h'], FLAT = ['c', 'des', 'd', 'es', 'e', 'f', 'ges', 'g', 'as', 'a', 'b', 'h'];
const black = (n) => [1, 3, 6, 8, 10].includes(n % 12), mod = (n) => n % 12;
/** Names as the task spells them: sharps, flats, or both when the text doesn't tell. */
function speller(t) {
  const s = [t.goal, t.end, t.hint, ...(t.o || [])].join(' ');
  const up = /\b(cis|dis|fis|gis|ais)\b/i.test(s), down = /\b(ges|as|b|ces)\b/i.test(s) || /\b(es|des)[-–, ]+(dur|moll|f|g|as|b|ges)\b/i.test(s);
  return (n) => { const a = SHARP[mod(n)], b = FLAT[mod(n)]; return a === b ? [a] : up && !down ? [a] : down && !up ? [b] : a === 'ais' ? [b] : [a, b]; };
}
const octave = (n) => { const o = Math.floor(n / 12) - 4; return o > 0 ? String(o) : o === 0 ? '' : ' (low)'; };
const spoken = (n) => (black(n) ? `${SHARP[mod(n)]}${octave(n)} or ${FLAT[mod(n)]}${octave(n)}` : SHARP[mod(n)] + octave(n));

/* ---------------- the piano ---------------- */
/** From the c below the lowest note to the h above the highest (or up to it, if that is a c). onKey(midi) */
function piano(notes, name, onKey) {
  const lo = Math.min(...notes) - mod(Math.min(...notes)), max = Math.max(...notes), hi = max > lo && mod(max) === 0 ? max : max - mod(max) + 11;
  const all = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), n = all.filter((k) => !black(k)).length, W = 100 / n;
  const keys = new Map(); let white = 0, off = false, live = false;
  const inner = h('div', { style: { position: 'relative', height: '176px', minWidth: `${n * (n > 8 ? 44 : 40)}px`, maxWidth: `${n * 62}px`, margin: '0 auto' } });
  for (const k of all) {
    const b = black(k), mark = h('span', { style: { fontSize: 'var(--t-xs)', fontWeight: 700, lineHeight: 1.1 } }), label = h('span', { style: { fontSize: b ? '.72rem' : '.88rem', lineHeight: 1.1 } });
    const el = h('button', { 'aria-label': spoken(k), 'data-midi': k, style: {
      position: 'absolute', top: 0, height: b ? '62%' : '100%', width: `${b ? W * 0.64 : W}%`, left: `${b ? white * W - W * 0.32 : white * W}%`, zIndex: b ? 1 : 0, padding: '0 0 .45rem', margin: 0,
      border: b ? '0' : '1px solid #8d9791', borderTop: '0', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: '.25rem', touchAction: 'manipulation', userSelect: 'none', webkitUserSelect: 'none', transition: 'background-color .12s, transform .1s', transformOrigin: 'top' } }, mark, label);
    if (!b) white++;
    const hit = () => { wake(); if (!off) onKey(k); };
    // On a piano that doesn't scroll the note starts with the touch, otherwise with the tap (a swipe must stay silent).
    let early = 0;
    el.addEventListener('pointerdown', (e) => { early = 0; if (!e.button && box.scrollWidth <= box.clientWidth + 1) { early = performance.now(); hit(); } });
    el.addEventListener('click', (e) => { if (e.detail && early) { early = 0; wake(); return; } early = 0; hit(); });
    keys.set(k, { el, mark, label, b, flash: false, held: false, timer: 0 });
    inner.append(el);
  }
  const box = h('div', { role: 'group', 'aria-label': 'Piano', style: { overflowX: 'auto', overflowY: 'hidden', background: '#0b1314', paddingTop: '6px', boxShadow: 'var(--lift)', overscrollBehaviorX: 'contain' } }, inner);
  const paint = (k) => {
    const x = keys.get(k), lit = x.flash || x.held;
    Object.assign(x.el.style, { backgroundColor: lit ? 'var(--accent)' : x.b ? '#17201f' : '#f1ede2', color: lit || !x.b ? '#1b1608' : '#f1ede2', transform: lit ? 'scaleY(.985)' : 'none', boxShadow: x.b ? '0 3px 5px rgb(0 0 0 / .45)' : 'none' });
  };
  const swipe = (d) => h('button', { class: 'btn ghost', 'aria-label': d < 0 ? 'Show lower keys' : 'Show higher keys', style: { flex: '1 1 0', paddingInline: '.4rem' }, onclick: () => box.scrollBy({ left: d * box.clientWidth * 0.7, behavior: calm() ? 'auto' : 'smooth' }) }, d < 0 ? 'Lower' : 'Higher');
  const lower = swipe(-1), higher = swipe(1);
  const api = {
    box, lower, higher,
    has: (k) => keys.has(k),
    hold(k, on) { const x = keys.get(k); if (x) { x.held = on; paint(k); } },
    flash(k, ms = 260) { const x = keys.get(k); if (!x) return; x.flash = true; paint(k); clearTimeout(x.timer); x.timer = setTimeout(() => { x.flash = false; paint(k); }, ms); },
    mark(k, text) { const x = keys.get(k); if (x) x.mark.textContent = text; },
    name(k, on = true) { const x = keys.get(k); if (x) x.label.replaceChildren(...(on ? name(k).map((s) => h('span', { style: { display: 'block' } }, s)) : [])); },
    whites(on) { for (const k of keys.keys()) if (!black(k)) api.name(k, on); },
    /** scrolls so that these notes are in view */
    show(list) {
      const xs = list.filter((k) => keys.has(k)).map((k) => keys.get(k).el); if (!xs.length) return;
      const a = Math.min(...xs.map((e) => e.offsetLeft)), z = Math.max(...xs.map((e) => e.offsetLeft + e.offsetWidth));
      box.scrollLeft = z - a > box.clientWidth ? a - 8 : (a + z - box.clientWidth) / 2;
    },
    /** like show, but only moves when one of them is out of sight */
    follow(list) { const l = box.scrollLeft; if (list.some((k) => { const e = keys.get(k)?.el; return e && (e.offsetLeft < l - 4 || e.offsetLeft + e.offsetWidth > l + box.clientWidth + 4); })) api.show(list); },
    off() { off = true; for (const x of keys.values()) { x.el.disabled = true; x.el.style.cursor = 'default'; } },
  };
  all.forEach(paint);
  // Lower / Higher only where the piano is wider than the screen
  const fit = () => { live = box.scrollWidth > box.clientWidth + 1; lower.classList.toggle('hidden', !live); higher.classList.toggle('hidden', !live); };
  fit(); new ResizeObserver(fit).observe(box);
  return api;
}
/** Plays beats (lists of notes) on the piano; notes light up while they sound. p may be null. */
function perform(el, beats, p, { gap = 520, onBeat, onEnd } = {}) {
  return sequence(el, [...beats.map((b, i) => [i * gap, () => { p?.follow(b); b.forEach((n) => { tone(n, b.length > 1 ? 2 : 1.5, 0.26 / Math.sqrt(b.length)); p?.flash(n, gap * 0.85); }); onBeat?.(i); }]), [beats.length * gap, () => onEnd?.()]]);
}
const quiet = () => h('p', { class: 'small muted', style: { marginBottom: 0 } }, 'No sound? Turn off silent mode and turn up the volume. It also works by eye.');
const row = (...x) => h('div', { class: 'btn-row' }, x);

/* ---------------- play: tap the notes ---------------- */
const isChord = (t) => t.chord ?? (t.notes.length > 2 && t.notes.length < 6 && t.notes.every((n, i) => !i || n > t.notes[i - 1]) && /akkord|dreiklang|vierklang|chord|triad|accord/i.test(t.goal));
/** The notes with those given: [{ n, given }]. Given notes that aren't in `notes` come first. */
function slotsOf(t) {
  const left = [...(t.given || [])], slots = t.notes.map((n) => { const i = left.indexOf(n); if (i >= 0) left.splice(i, 1); return { n, given: i >= 0 }; });
  return [...left.map((n) => ({ n, given: true })), ...slots];
}
function playNotes(stage, t, ctx) {
  const name = speller(t), chord = isChord(t), slots = slotsOf(t), todo = slots.filter((s) => !s.given), same = (a, b) => (t.any ? mod(a) === mod(b) : a === b);
  slots.forEach((s) => { s.got = s.given ? s.n : null; });
  let order = [], names = false, free = todo.length > 4 ? 1 : 0, stop = () => {}, over = false;
  const p = piano(slots.map((s) => s.n), name, press);
  const many = slots.length > 6, strip = h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${slots.length > 8 ? 5 : slots.length}, minmax(0, 92px))`, gap: many ? '.25rem' : '.4rem' }, role: 'status' });
  const help = h('button', { class: 'btn ghost', 'aria-pressed': 'false', style: { flex: '1.6 1 0', paddingInline: '.4rem' }, onclick() { names = !names; help.textContent = names ? 'Hide names' : 'Note names'; help.setAttribute('aria-pressed', names); p.whites(names); slots.forEach((s) => s.given && p.name(s.n)); draw(); } }, 'Note names');
  const undo = h('button', { class: 'btn ghost', onclick() { stop(); const s = order.pop(); if (s) { s.got = null; ctx.say(); draw(); } } }, 'Undo');
  const check = h('button', { class: 'btn primary', onclick: test }, 'Check');
  const show = h('button', { class: 'btn ghost', onclick() { ctx.slip(); slots.forEach((s) => { s.got = s.n; }); finish(false); } }, 'Show me');
  const foot = h('div', { class: 'stack' }, row(undo, show, check), quiet());
  function draw() {
    const on = new Map();
    slots.forEach((s, i) => { if (s.got != null) on.set(s.got, [...(on.get(s.got) || []), i + 1]); });
    for (let k = 0; k < 128; k++) if (p.has(k)) { p.hold(k, on.has(k)); p.mark(k, !on.has(k) ? '' : chord ? '●' : on.get(k).length > 2 ? `${on.get(k)[0]} …` : on.get(k).join(' ')); }
    strip.replaceChildren(...slots.map((s, i) => h('div', { style: { minHeight: '52px', background: 'var(--bg-2)', display: 'grid', placeContent: 'center', textAlign: 'center', lineHeight: 1.2, borderBottom: `3px solid ${s.got != null ? 'var(--accent)' : 'var(--line-2)'}` } },
      s.got == null ? h('span', { class: 'faint' }, chord ? '?' : String(i + 1)) : h('b', null, over || s.given || (names && !black(s.got)) ? many ? name(s.got).map((x) => h('span', { style: { display: 'block', lineHeight: 1.1 } }, x)) : name(s.got).join('/') : '●'), s.given ? h('span', { class: 'muted', style: { fontSize: many ? '.62rem' : '.72rem' } }, 'given') : null)));
    undo.disabled = !order.length;
  }
  function press(k) {
    stop(); tone(k); p.flash(k);
    if (chord) {
      const again = order.find((s) => s.got === k);
      if (again) { again.got = null; order = order.filter((s) => s !== again); ctx.say(); return draw(); }
      if (slots.some((s) => s.given && s.n === k)) return;
    } else { // whoever plays the given notes too is not punished for it
      const next = slots.findIndex((s) => s.got == null);
      let from = next;
      while (from > 0 && slots[from - 1].given) from--;
      const run = next < 0 ? [] : slots.slice(from, next), i = run.findIndex((s) => !s.played); // replayed in order, from the first one; a note that is due counts as the answer
      if (i >= 0 && run[i].n === k && (i || slots[next].n !== k)) { run[i].played = true; return ctx.say(null, i === run.length - 1 ? `Those were given. Now note ${next + 1}.` : 'That one is given. Play on.'); }
      if (next < 0) return ctx.say(null, 'All places are taken. Check, or undo a note.');
    }
    const s = slots.find((x) => x.got == null);
    if (!s) return ctx.say(null, 'All places are taken. Tap a lit key to remove it.');
    s.got = k; order.push(s); ctx.say(); draw();
  }
  const clear = (list) => { list.forEach((s) => { s.got = null; }); order = order.filter((s) => !list.includes(s)); draw(); };
  function test() {
    const empty = todo.filter((s) => s.got == null).length;
    if (empty) return ctx.say(null, `${empty} more ${empty > 1 ? 'notes' : 'note'} to play.`);
    let wrong;
    if (chord) { const need = todo.map((s) => s.n); wrong = todo.filter((s) => { const i = need.findIndex((n) => same(n, s.got)); if (i < 0) return true; need.splice(i, 1); return false; }); }
    else wrong = todo.filter((s) => !same(s.n, s.got));
    if (!wrong.length) return finish();
    const shift = todo[0].got - todo[0].n, sorted = (f) => todo.map(f).sort((a, b) => a - b).join();
    if (!t.given?.length && shift % 12 === 0 && todo.every((s) => s.got - s.n === shift)) { ctx.say(null, `Right notes, but too ${shift > 0 ? 'high' : 'low'}. Play them an octave ${shift > 0 ? 'lower' : 'higher'}.`); return clear(todo); }
    if (!chord && sorted((s) => s.got) === sorted((s) => s.n)) { ctx.say(null, 'These are the right notes, but the order is not right yet.'); return clear(wrong); }
    const s = wrong[0], where = chord ? `${wrong.length > 1 ? `${wrong.length} notes do` : 'One note does'} not belong and ${wrong.length > 1 ? 'are' : 'is'} off again.` : `Note ${slots.indexOf(s) + 1} is ${t.any ? 'not right yet' : `too ${s.got > s.n ? 'high' : 'low'}`}.`;
    const o = { lesson: t.hint };
    if (free) { free--; ctx.say(false, where, o); } else ctx.slip(where, o);
    clear(wrong);
  }
  function finish(own = true) {
    over = true; stop(); p.off(); draw();
    const played = slots.map((s) => s.got); played.forEach((n) => p.name(n)); p.show(played);
    const beats = [...played.map((n) => [n]), ...(chord ? [[...new Set(played)]] : [])];
    const again = () => { wake(); stop(); stop = perform(stage, beats, p, { gap: 420 }); };
    help.remove(); foot.replaceChildren(h('button', { class: 'btn block', onclick: again }, 'Play it again')); again();
    ctx.done(own, t.end || 'That is it.');
  }
  stage.replaceChildren(h('p', { class: 'ex-goal', lang: langOf(ctx) }, rich(t.goal)), strip, p.box, row(p.lower, help, p.higher), foot);
  slots.forEach((s) => s.given && p.name(s.n));
  draw(); // first view: the given notes (with room above them if the way leads up), otherwise the octave where it starts
  const low = Math.min(...slots.map((s) => s.n)), first = Math.min(...todo.map((s) => s.n));
  p.show(!t.given?.length ? [first - mod(first), first - mod(first) + 11] : low === Math.min(...t.given) ? [low, low + 12 + (black(low + 12) ? -1 : 0)] : t.given);
}

/* ---------------- hear: listen and choose ---------------- */
function hear(stage, t, ctx) {
  const p = piano(t.notes.flat(), speller(t), (k) => { tone(k); p.flash(k); }), chords = t.notes.some((b) => b.length > 1), gap = t.bpm ? 60000 / t.bpm : chords ? 950 : 560;
  let heard = false, watch = false, stop = () => {};
  const lamps = t.notes.map(() => h('i', { style: { flex: '1 1 0', maxWidth: '44px', height: '34px', background: 'var(--accent)', opacity: 0.22, transform: 'scaleY(.35)', transition: 'transform .16s var(--out), opacity .16s' } }));
  const pulse = (i) => lamps.forEach((l, j) => { l.style.opacity = i === j ? 1 : 0.22; l.style.transform = i === j ? 'none' : 'scaleY(.35)'; });
  const run = () => { wake(); stop(); pulse(-1); heard = true; ctx.say(); listen.textContent = 'Listen again'; stop = perform(stage, t.notes, watch ? p : null, { gap, onBeat: pulse, onEnd: () => pulse(-1) }); };
  const listen = h('button', { class: 'btn primary block', onclick: run }, 'Listen');
  const eye = h('button', { class: 'btn ghost block', onclick() { watch = true; eye.remove(); keyboard.classList.remove('hidden'); p.show(t.notes.flat()); run(); } }, 'No sound? Watch the keys');
  const keyboard = h('div', { class: 'stack hidden' }, p.box, row(p.lower, p.higher));
  const list = options(t.o, 0, (ok, i, btn) => {
    if (!heard) return ctx.say(null, 'Listen first.');
    markOption(list, btn, ok);
    if (!ok) return ctx.slip(t.hint ? '' : 'Listen again, and hum along if you can.', { lesson: t.hint });
    [...list.children].forEach((b) => b !== btn && b.remove()); // room for the piano
    watch = true; eye.remove(); note.remove(); keyboard.classList.remove('hidden'); p.off();
    const used = [...new Set(t.notes.flat())]; used.forEach((k) => { p.hold(k, true); p.name(k); if (t.notes.length > 1 && !chords) p.mark(k, t.notes.flatMap((b, j) => (b.includes(k) ? [j + 1] : [])).slice(0, 2).join(' ')); else p.mark(k, '●'); });
    if (t.notes.length > 1) used.forEach((k) => p.hold(k, false)); // several beats: the keys light up one after the other
    p.show(used); run(); ctx.done(true, t.end || 'That is it.');
  });
  const note = quiet();
  stage.replaceChildren(h('p', { class: 'ex-goal', lang: langOf(ctx) }, rich(t.goal)), h('div', { class: 'card stack' }, h('div', { 'aria-hidden': 'true', style: { display: 'flex', gap: '.3rem', justifyContent: 'center', alignItems: 'center', height: '40px' } }, lamps), listen, eye), keyboard, list, note);
}

/* ---------------- rhythm: tap along ---------------- */
const NS = 'http://www.w3.org/2000/svg';
const sum = (l) => l.reduce((a, b) => a + b, 0);
/** One drawn sign: note (4, 2, 1, .5, .25 beats), two notes under a beam, rest, dot or bar line. */
function sign(kind, v) {
  const head = (x, open) => `<ellipse cx="${x}" cy="37" rx="5.6" ry="4.1" transform="rotate(-20 ${x} 37)" ${open ? 'fill="none" stroke="currentColor" stroke-width="2"' : ''}/>`, stem = (x) => `<path d="M${x + 4.9} 36V8" stroke="currentColor" stroke-width="1.7"/>`;
  const flag = (y) => `<path d="M12.9 ${y}c1 6 8 7 5.500 15c-.5-5-3-7-5.500-8z"/>`;
  const [w, s] = kind === 'note' ? [v >= 4 ? 18 : v <= 0.5 ? 22 : 16, v >= 4 ? head(9, true) : head(8, v >= 2) + stem(8) + (v <= 0.5 ? flag(8) : '') + (v <= 0.25 ? flag(15) : '')]
    : kind === 'pair' ? [34, head(8) + stem(8) + head(25) + stem(25) + '<path d="M12 7h18.800v4.500H12z"/>' + (v < 0.5 ? '<path d="M12 14h18.800v4.500H12z"/>' : '')]
      : kind === 'rest' ? [16, v >= 4 ? '<path d="M2 18h12v5H2z"/>' : v >= 2 ? '<path d="M2 19h12v5H2z"/><path d="M0 24h16" stroke="currentColor"/>' : v >= 1 ? '<path d="M5 10l6 8q-5 4 1 11q-7-2-3 6q-8-5-2-9l-5-7q6-4 3-9z"/>' : '<circle cx="5" cy="17" r="2.600"/><path d="M4 19q6 1 8-4L7 34" fill="none" stroke="currentColor" stroke-width="1.700"/>']
        : kind === 'dot' ? [6, '<circle cx="2.500" cy="36" r="2.200"/>'] : [8, '<path d="M4 6v36" stroke="currentColor" stroke-width="1.500"/>'];
  const el = document.createElementNS(NS, 'svg');
  el.setAttribute('viewBox', `0 0 ${w} 46`); el.setAttribute('width', w); el.setAttribute('height', 46); el.setAttribute('fill', 'currentColor'); el.setAttribute('aria-hidden', 'true'); el.style.flex = 'none'; if (kind === 'dot') el.style.marginLeft = '-.4rem'; el.innerHTML = s;
  return el;
}
const SIGNS = { '𝅝': ['note', 4], '𝅗': ['note', 2], '♩': ['note', 1], '𝅘': ['note', 1], '♪': ['note', 0.5], '♫': ['pair', 0.5], '♬': ['pair', 0.25], '𝄻': ['rest', 4], '𝄼': ['rest', 2], '𝄽': ['rest', 1], '𝄾': ['rest', 0.5], '𝄿': ['rest', 0.5], '.': ['dot'], '·': ['dot'], '|': ['bar'] };
/** The rhythm as notes, drawn from t.show (phones often lack these signs) or, if that has none, from the beats. */
function notation(t) {
  const text = String(t.show || '').normalize('NFD').replace(/𝅘𝅥𝅮/gu, '♪').replace(/𝅘𝅥𝅯/gu, '\u0001').replace(/𝅘𝅥/gu, '♩').replace(/𝅗𝅥/gu, '𝅗').replace(/𝅭/gu, '.'), box = h('div', { role: 'img', 'aria-label': `Rhythm in beats: ${t.beats.map((b) => +b.toFixed(2)).join(', ')}`, style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '.15rem .5rem', color: 'var(--text)' } });
  const signs = [...text].some((c) => SIGNS[c]?.[0] === 'note' || SIGNS[c]?.[0] === 'pair' || c === '\u0001');
  if (signs) {
    let word = '';
    const flush = () => { if (word.trim()) box.append(h('span', null, word.trim())); word = ''; };
    for (const c of text) { if (c === '\u0001') { flush(); box.append(sign('note', 0.25)); } else if (SIGNS[c] && !(word && c === '.')) { flush(); box.append(sign(...SIGNS[c])); } else if (/\s/.test(c)) flush(); else word += c; }
    flush();
  } else {
    for (const b of t.beats) { const v = [4, 2, 1, 0.5, 0.25].find((x) => b >= x - 0.01) || 0.25; box.append(h('span', { style: { display: 'inline-flex', gap: '.5rem' } }, sign('note', v), Math.abs(b - v * 1.5) < 0.01 ? sign('dot') : null)); }
    if (text.trim()) return h('div', { class: 'stack center' }, box, h('div', { class: 'small muted' }, rich(t.show)));
  }
  return box;
}
const onsets = (beats) => beats.map((_, i) => sum(beats.slice(0, i)));
/** How far each tap is off, in beats. Counted from the first tap; a slightly faster or slower pulse (±8 %) is fine. */
export function judge(beats, taps, beat) {
  const on = onsets(beats), at = taps.map((x) => (x - taps[0]) / beat), thirds = beats.some((b) => Math.abs(b * 4 - Math.round(b * 4)) > 0.05), tol = thirds || Math.min(...beats) < 0.4 ? 0.14 : 0.18;
  const top = sum(on.map((o, i) => o * (at[i] ?? o))), k = Math.min(1.08, Math.max(0.92, top / (sum(on.map((o) => o * o)) || 1)));
  const grade = (s) => on.map((o, i) => (at[i] == null ? null : at[i] / s - o));
  const a = grade(1), b = grade(k), hits = (d) => d.filter((x) => x != null && Math.abs(x) <= tol + 0.005).length, dev = hits(b) > hits(a) ? b : a;
  return { dev, ok: dev.map((x) => x != null && Math.abs(x) <= tol + 0.005), all: taps.length === beats.length && hits(dev) === beats.length, tempo: k };
}
function rhythm(stage, t, ctx) {
  const beat = 60000 / (t.bpm || 80), total = sum(t.beats), on = onsets(t.beats), cells = Math.max(1, Math.ceil(total - 0.01)), count = t.count || (total % 4 && total % 3 === 0 ? 3 : 4);
  let state = 'idle', go = 0, taps = [], stop = () => {}, tries = 0, free = 1, locked = 0, judged = 0;
  const pct = (b) => `${Math.max(0, Math.min(99, (b / cells) * 100))}%`;
  const label = (s) => h('div', { class: 'muted', style: { fontSize: 'var(--t-xs)' } }, s);
  const nums = Array.from({ length: cells }, (_, i) => h('span', { class: 'faint', style: { flex: '1 1 0', fontSize: 'var(--t-xs)', paddingLeft: '3px', borderLeft: '1px solid var(--line-2)', fontVariantNumeric: 'tabular-nums' } }, cells > 12 ? '' : String((i % count) + 1)));
  const blocks = t.beats.map((b, i) => h('i', { style: { position: 'absolute', left: pct(on[i]), width: `calc(${(b / cells) * 100}% - 3px)`, top: 0, bottom: 0, background: 'var(--draw-b)', opacity: 0.55, transition: 'opacity .12s' } }));
  const line = (...x) => h('div', { style: { position: 'relative', height: '26px', background: 'var(--bg-2)' } }, x);
  const pattern = h('div', { class: 'hidden' }, label('The rhythm'), line(blocks)), tapLine = line();
  const result = h('div', { class: 'small', style: { minHeight: '1.4em' } });
  const lane = h('div', { class: 'card', style: { display: 'grid', gap: '.45rem', padding: '.9rem' } }, notation(t), h('div', { 'aria-hidden': 'true', style: { display: 'flex' } }, nums), pattern, h('div', null, label('Your taps'), tapLine), result);
  const big = h('b', { style: { fontSize: 'var(--t-2xl)', lineHeight: 1.2 } }), small = h('span', { class: 'small', style: { fontWeight: 500 } });
  const pad = h('button', { class: 'btn block', 'data-pad': '', style: { minHeight: '150px', flexDirection: 'column', whiteSpace: 'normal', touchAction: 'none', userSelect: 'none', webkitUserSelect: 'none', transition: 'background-color .1s, transform .1s' } }, big, small);
  const face = (a, b, hot = false) => { big.textContent = a; small.textContent = b; pad.classList.toggle('primary', hot); };
  const light = (el, ms) => { el.style.color = 'var(--accent)'; el.style.fontWeight = '700'; setTimeout(() => { el.style.color = ''; el.style.fontWeight = ''; }, ms); };
  const bump = () => { pad.style.transform = 'scale(.975)'; setTimeout(() => { pad.style.transform = ''; }, 110); };
  const idle = (again) => { state = 'idle'; demo.disabled = skip.disabled = false; pad.dataset.state = state; locked = performance.now() + 600; face(again ? 'Try again' : 'Start', `${count} clicks, then tap the rhythm here`, true); };
  /** a tap on the line, `x` in beats; with a verdict it also gets a tick or a word */
  const dot = (x, ok, word) => tapLine.append(h('i', { style: { position: 'absolute', left: pct(x), top: ok === false ? '6px' : '2px', bottom: ok === false ? '6px' : '2px', width: '6px', background: ok ? 'var(--good)' : ok === false ? 'transparent' : 'var(--accent)', border: ok === false ? '2px solid var(--bad)' : 0 }, title: word || '' }));

  const demo = h('button', { class: 'btn', onclick() { if (state !== 'idle') return; listenTo(() => idle(tries > 0)); } }, 'Hear it');
  const skip = h('button', { class: 'btn ghost hidden', onclick() { if (state !== 'idle') return; ctx.slip(); listenTo(() => {}); end(false); } }, 'Show me and move on');
  const buttons = row(demo, skip), note = h('p', { class: 'small muted', style: { marginBottom: 0 } }, 'No sound? Turn off silent mode, or follow the numbers: they light up on every beat.');
  /** plays the rhythm, blocks light up */
  function listenTo(then) {
    wake(); stop(); ctx.say(); pattern.classList.remove('hidden'); state = 'demo'; pad.dataset.state = state; face('Listen', 'and watch the blocks');
    stop = sequence(stage, [...nums.map((n, i) => [i * beat, () => { light(n, beat * 0.6); click(i % count ? 700 : 950, 0.1); }]), ...t.beats.map((b, i) => [on[i] * beat, () => { tone(67, Math.min(1.6, (b * beat) / 1000 + 0.15), 0.3); blocks[i].style.opacity = 1; setTimeout(() => { blocks[i].style.opacity = 0.55; }, b * beat * 0.8); }]), [total * beat + 80, then]]);
  }
  function start() {
    wake(); stop(); ctx.say(); result.textContent = ''; tapLine.replaceChildren(); taps = []; judged = 0; tries++;
    demo.disabled = skip.disabled = true; state = 'count'; go = performance.now() + 250 + count * beat; pad.dataset.state = state; pad.dataset.go = go;
    const ev = [];
    for (let i = 0; i < count; i++) ev.push([250 + i * beat, () => { click(i ? 900 : 1250); bump(); face(String(i + 1), i === count - 1 ? 'and …' : 'get ready'); }]);
    for (let i = 0; i < cells; i++) ev.push([250 + (count + i) * beat, () => { click(i % count ? 700 : 950, 0.13); light(nums[i], beat * 0.6); if (!i) { state = 'tap'; pad.dataset.state = state; } face('Tap', `beat ${(i % count) + 1}`); }]);
    ev.push([250 + (count + total + 1.3) * beat, over]);
    stop = sequence(stage, ev);
  }
  function tap(e) {
    const now = performance.now(), at = Math.abs(e.timeStamp - now) < 1e5 ? e.timeStamp : now;
    if (state === 'idle') { if (now > locked) start(); return; }
    if (state === 'demo' || state === 'done') return;
    if (at < go - beat * 0.5) return; // tapping along with the count-in is fine
    wake(); click(420, 0.3); bump();
    taps.push(at); dot((at - go) / beat);
    if (taps.length === t.beats.length) { clearTimeout(judged); judged = setTimeout(() => stage.isConnected && over(), beat * 0.6); } // a little time for a tap too many
  }
  function over() {
    if (state !== 'tap' && state !== 'count') return;
    clearTimeout(judged); stop();
    const n = t.beats.length;
    if (!taps.length) { skip.classList.remove('hidden'); idle(true); return ctx.say(null, 'No taps yet. Wait for the clicks, then tap the pad once for every note.'); }
    taps.sort((a, b) => a - b);
    const { dev, ok, all, tempo } = judge(t.beats, taps, beat), hits = ok.filter(Boolean).length;
    pattern.classList.remove('hidden'); tapLine.replaceChildren();
    taps.forEach((x, i) => dot(i < n ? on[i] + dev[i] : (x - taps[0]) / beat, taps.length === n ? ok[i] : undefined));
    if (all) {
      result.replaceChildren(h('b', { style: { color: 'var(--good)' } }, `All ${n} taps on time.`), Math.abs(tempo - 1) > 0.045 ? ` You were a little ${tempo < 1 ? 'fast' : 'slow'}.` : '');
      return end();
    }
    const i = ok.indexOf(false), miss = taps.length < n ? `${n - taps.length} ${n - taps.length > 1 ? 'taps are' : 'tap is'} missing: ${n} notes, ${taps.length} ${taps.length > 1 ? 'taps' : 'tap'}.` : taps.length > n ? `${taps.length} taps for ${n} notes. Tap once per note.` : `${hits} of ${n} on time. Tap ${i + 1} came too ${dev[i] < 0 ? 'early' : 'late'}.`;
    result.textContent = taps.length === n ? 'Filled bars were on time, hollow ones were not.' : '';
    const text = t.hint ? miss : `${miss} Compare your taps with the blocks, or hear it once.`, o = { lesson: t.hint };
    if (free) { free--; ctx.say(false, text, o); } else ctx.slip(text, o);
    skip.classList.remove('hidden'); idle(true);
  }
  function end(own = true) {
    state = 'done'; pattern.classList.remove('hidden'); pad.remove(); note.remove(); skip.remove();
    buttons.replaceChildren(h('button', { class: 'btn', onclick: () => listenTo(() => { state = 'done'; }) }, 'Play it again'));
    ctx.done(own, t.end || 'That is the rhythm.');
  }
  let last = 0;
  pad.addEventListener('pointerdown', (e) => { if (e.button) return; last = performance.now(); tap(e); });
  pad.addEventListener('keydown', (e) => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) tap(e); });
  pad.addEventListener('click', (e) => { wake(); if (!e.detail && performance.now() - last > 500) tap(e); }); // screen readers
  idle(false); locked = 0;
  stage.replaceChildren(h('p', { class: 'ex-goal', lang: langOf(ctx) }, rich(t.goal)), lane, pad, buttons, note);
}

export default exercise({
  id: 'keys', name: 'Play it', icon: 'speak', blurb: 'Play notes and chords, listen closely, tap rhythms',

  play(stage, t, ctx) { ({ play: playNotes, hear, rhythm })[t.type](stage, t, ctx); },

  verify(t) {
    const bad = [], ok = (n) => Number.isInteger(n) && n >= 36 && n <= 96;
    if (!t.goal) bad.push('no goal');
    if (!t.end) bad.push('no end');
    if (t.type === 'play') {
      if (!t.notes?.length || !t.notes.every(ok) || !(t.given || []).every(ok)) return [...bad, 'notes'];
      if (slotsOf(t).every((s) => s.given)) bad.push('nothing left to play');
      if (slotsOf(t).length > 10) bad.push('too many notes');
      if (isChord(t) && new Set(t.notes).size !== t.notes.length) bad.push('a note twice in a chord');
    } else if (t.type === 'hear') {
      if (!t.notes?.length || !t.notes.every((b) => Array.isArray(b) && b.length && b.every(ok))) return [...bad, 'notes must be a list of beats, each a list of notes'];
      if (t.notes.length > 16) bad.push('too many beats');
      if (!(t.o?.length >= 2) || new Set(t.o).size !== t.o.length) bad.push('options');
    } else if (t.type === 'rhythm') {
      if (!(t.beats?.length >= 2) || !t.beats.every((b) => b > 0)) return [...bad, 'beats'];
      if (sum(t.beats) > 16) bad.push('too long');
      if (t.bpm && (t.bpm < 40 || t.bpm > 160)) bad.push('bpm');
      if (Math.min(...t.beats) * 60 / (t.bpm || 80) < 0.14) bad.push('too fast to tap');
      const on = onsets(t.beats).map((o) => o * 1000);
      if (!judge(t.beats, on, 1000).all) bad.push('the exact rhythm is not accepted');
      const written = [...String(t.show || '').normalize('NFD').replace(/𝅘𝅥𝅮/gu, '♪').replace(/𝅘𝅥𝅯/gu, '♪').replace(/𝅘𝅥/gu, '♩')], notes = written.reduce((n, c) => n + (/[♫♬]/u.test(c) ? 2 : /[♩♪𝅗𝅝𝅘]/u.test(c) ? 1 : 0), 0);
      if (notes && notes !== t.beats.length && !/[‿⁀~]/.test(t.show)) bad.push(`show has ${notes} notes, beats ${t.beats.length}`);
    } else bad.push('type');
    return bad;
  },
});
