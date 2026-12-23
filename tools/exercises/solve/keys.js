// Plays "Play it": taps the notes, listens and chooses, taps the rhythm.
// The first rhythm on a page is tapped in real time (a bit uneven, like a person); later ones carry the time in their timeStamp.
let real = 0;
export default async (stage, t, { button, click, $, $$, tick }) => {
  const key = (n) => { const k = $(`[data-midi="${n}"]`); if (!k) throw new Error(`no key ${n}`); k.click(); };
  if (t.type === 'play') {
    const given = [...(t.given || [])];
    for (const n of t.notes) { const i = given.indexOf(n); if (i >= 0) { given.splice(i, 1); continue; } key(n); await tick(5); }
    click('Check'); await tick(30);
  } else if (t.type === 'hear') {
    const { rich } = await import('/js/games/hands/kit.js'), right = document.createElement('div'); right.append(rich(t.o[0]));
    click('Listen'); await tick(30);
    $$('.option').find((b) => b.textContent === right.textContent).click(); await tick(30);
  } else {
    const pad = $('[data-pad]'), hit = (at) => { const e = new PointerEvent('pointerdown', { bubbles: true, cancelable: true }); if (at) Object.defineProperty(e, 'timeStamp', { value: at }); pad.dispatchEvent(e); };
    hit(); await tick(5);
    const go = +pad.dataset.go, beat = 60000 / (t.bpm || 80), live = !real++;
    let at = go + 40;
    for (const [i, b] of t.beats.entries()) {
      if (live) { await tick(Math.max(0, at - performance.now())); hit(); } else hit(at + (i ? (i % 2 ? 0.1 : -0.1) * beat : 0));
      at += b * beat;
    }
    for (let i = 0; i < 300 && pad.isConnected; i++) await tick(20);
    if (pad.isConnected) throw new Error('rhythm not finished');
  }
};
