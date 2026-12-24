// Draws every illustration in a real browser: node tools/figures/check.js <figures.json> <out-dir> [only-id-prefix]
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const [file, out, only] = process.argv.slice(2);
const root = path.resolve(__dirname, '../../lumen');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (q.url === '/blank') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html><link rel=stylesheet href=/vendor/katex/katex.min.css><link rel=stylesheet href=/css/app.css><body>'); }
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r);
});
const blockOf = (id) => {
  const m = id.match(new RegExp(`^rm-(${fs.readdirSync(path.join(root, 'js/data/found')).sort((a, b) => b.length - a.length).join('|')})-(.+)-(\\d+)$`)); if (!m) return null;
  const p = path.join(root, `js/data/found/${m[1]}/${m[2]}.json`); if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, 'utf8')).groups.flatMap((g) => g.blocks)[m[3] - 1];
};
(async () => {
  let bad = 0; const say = (id, i, msg) => { bad++; console.log(`${id} #${i}: ${msg}`); };
  const list = [];
  for (const [id, figs] of Object.entries(data)) {
    if (only && !id.startsWith(only)) continue;
    const block = blockOf(id), n = block?.story.scenes.length ?? -1, nf = block?.math?.formulas?.length ?? 0;
    figs.forEach((f, i) => {
      if (f.scene === 'formula') { if (!(f.formula >= 0 && f.formula < nf)) say(id, i, `formula ${f.formula} does not exist (block has ${nf})`); }
      else if (f.scene === 'intro' ? !block : !(Number.isInteger(f.scene) && f.scene >= 0 && f.scene < n)) say(id, i, `scene ${f.scene} does not exist (block has ${n})`);
      if (!f.cap || !f.alt) say(id, i, 'cap or alt is missing');
      if (/ß/.test(JSON.stringify(f))) say(id, i, 'ß');
      list.push({ id, i, f });
    });
  }
  await new Promise((r) => server.listen(0, r));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1500, height: 900 } });
  await p.goto(`http://localhost:${server.address().port}/blank`);
  fs.mkdirSync(out, { recursive: true });
  for (let k = 0; k < list.length; k += 12) {
    const res = await p.evaluate(async (part) => {
      await (await import('/js/math/render.js')).mathReady?.();
      const { draw, drawingEl } = await import('/js/views/drawing.js');
      document.body.replaceChildren(); document.body.style.cssText = 'display:grid;grid-template-columns:repeat(4,358px);gap:12px;padding:12px;align-items:start';
      const msgs = [];
      for (const x of part) {
        const box = document.createElement('div'); box.innerHTML = `<div style="font-size:12px">${x.id} #${x.i} (${x.f.scene === 'formula' ? 'formula ' + x.f.formula : 'scene ' + x.f.scene})</div>`; document.body.append(box);
        try { draw(x.f); } catch (e) { msgs.push([x.id, x.i, e.message]); continue; }
        const el = drawingEl(x.f); el.style.margin = 0; box.append(el); x.el = el;
      }
      await document.fonts.ready; await new Promise((r) => setTimeout(r, 150));
      for (const x of part) {
        if (!x.el) continue;
        const D = x.el.querySelector('.drawing').getBoundingClientRect();
        const L = [...x.el.querySelectorAll('.dl')].map((e) => ({ t: (e.querySelector('annotation') || e).textContent.slice(0, 24), r: e.getBoundingClientRect() }));
        L.forEach((a, m) => {
          if (a.r.left < D.left - 6 || a.r.right > D.right + 6 || a.r.top < D.top - 7 || a.r.bottom > D.bottom + 5) msgs.push([x.id, x.i, `label "${a.t}" sticks out of the drawing`]);
          L.slice(m + 1).forEach((c) => { const w = Math.min(a.r.right, c.r.right) - Math.max(a.r.left, c.r.left), h = Math.min(a.r.bottom, c.r.bottom) - Math.max(a.r.top, c.r.top); if (w > 2 && h > 3) msgs.push([x.id, x.i, `labels "${a.t}" and "${c.t}" overlap`]); });
        });
        x.el.querySelectorAll('.math-inline').forEach((e) => { if (!e.querySelector('.katex')) msgs.push([x.id, x.i, `LaTeX does not render: ${e.textContent}`]); });
      }
      return msgs;
    }, list.slice(k, k + 12));
    res.forEach((m) => say(...m));
    await p.screenshot({ path: path.join(out, `sheet-${String(k / 12 + 1).padStart(2, '0')}.png`), fullPage: true });
  }
  console.log(`${list.length} figures in ${Object.keys(data).length} blocks, ${bad} problem(s), sheets in ${out}`);
  await b.close(); server.close(); process.exit(bad ? 1 : 0);
})();
