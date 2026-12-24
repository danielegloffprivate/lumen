// Plays the data-driven hands-on exercises: node tools/exercises/play.js <id|all> [file or folder with tasks = the app's own] [screenshot folder] [most tasks per exercise]
//   Every task is verified and played to the end in a real browser by tools/exercises/solve/<id>.js (390 and 320 px wide).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../lumen'), SOLVE = path.join(__dirname, 'solve');
const TYPES = { js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', html: 'text/html', woff2: 'font/woff2' };
const [, , which = 'all', from = path.join(ROOT, 'js/data/exercises'), shots, most = '1e9'] = process.argv;
const files = fs.statSync(from).isDirectory() ? fs.readdirSync(from).filter((f) => f.endsWith('.json')).map((f) => path.join(from, f)) : [from];
const bank = {}; for (const f of files) for (const [k, g] of Object.entries(JSON.parse(fs.readFileSync(f)))) for (const [id, list] of Object.entries(g)) list.forEach((t, i) => (bank[id] ??= []).push({ k, i, t }));
for (const id in bank) if (bank[id].length > +most) { const step = bank[id].length / +most; bank[id] = Array.from({ length: +most }, (_, i) => bank[id][Math.floor(i * step)]); }
(async () => {
  const srv = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    if (u === '/blank.html') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="/css/app.css"><link rel="stylesheet" href="/vendor/katex/katex.min.css"></head><body><div id="app"></div></body></html>'); }
    const f = u.startsWith('/solve/') ? path.join(SOLVE, u.slice(7)) : path.join(ROOT, u);
    fs.readFile(f, (e, d) => { r.statusCode = e ? 404 : 200; r.setHeader('content-type', TYPES[f.split('.').pop()] || 'application/octet-stream'); r.end(e ? '' : d); });
  }).listen(0);
  const port = srv.address().port, base = `http://localhost:${port}`;
  const b = await chromium.launch();
  let bad = 0; const problem = (...a) => { bad++; if (bad < 40) console.log('PROBLEM', ...a); };
  const names = which === 'all' ? Object.keys(bank) : which.split(',');
  const open = async (id, width) => {
    const p = await b.newPage({ viewport: { width, height: 800 }, deviceScaleFactor: shots ? 1.5 : 1 });
    p.on('pageerror', (e) => problem(id, 'script error', e.message)); p.on('console', (m) => m.type() === 'error' && problem(id, 'console', m.text()));
    await p.goto(`${base}/blank.html`); return p;
  };
  const load = async ([id, list]) => {
    await (await import('/js/math/render.js')).mathReady?.(); // formulas appear at once
    window.def = (await import(`/js/games/hands/${id}.js`)).default; window.kit = await import('/js/games/hands/kit.js'); window.gens = list;
    const out = []; for (const { k, i, t } of list) { try { (def.verify(structuredClone(t)) || []).forEach((e) => out.push(`${k} #${i}: ${e}`)); } catch (e) { out.push(`${k} #${i}: verify threw ${e.message}`); } }
    return out;
  };
  const extra = `const opt = (k) => ['ef-pp'].find((o) => k.startsWith(o)) || k.split('-')[0]; window.begin = (stage, x, done) => kit.runTask(stage, structuredClone(x.t), (s, t, ctx) => def.play(s, t, { ...ctx, option: opt(x.k), block: x.k }), done);`;
  await Promise.all(names.map(async (id) => {
    const p = await open(id, 390);
    if (!bank[id]) return problem(id, 'no tasks');
    const info = { n: bank[id].length, out: await p.evaluate(load, [id, bank[id]]) }; await p.evaluate(extra);
    info.out.forEach((e) => problem(id, e));
    let played = 0;
    const shards = names.length > 2 ? 1 : 2; // pages per width, so that one exercise uses the whole machine
    await Promise.all([390, 320].flatMap((width) => Array.from({ length: shards }, (_, s) => [width, s])).map(async ([width, shard]) => {
      const q = await open(id, width);
      await q.evaluate(load, [id, bank[id]]); await q.evaluate(extra);
      for (let n = shard; n < info.n; n += shards) {
        const r = await q.evaluate(async (n) => {
          const solve = (await import(`/solve/${def.id}.js`)).default; const x = gens[n], { k, t } = x, app = document.querySelector('#app'), stage = document.createElement('div'); app.replaceChildren(stage);
          const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
          const button = (x) => { const el = [...stage.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith(x) && !b.disabled); if (!el) throw new Error(`no button "${x}"`); return el; };
          const tools = { button, click: (x) => button(x).click(), tick, $: (s) => stage.querySelector(s), $$: (s) => [...stage.querySelectorAll(s)],
            type(el, v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, };
          const over = () => { const w = document.documentElement.clientWidth; return document.documentElement.scrollWidth > w ? `page wider than the screen (${document.documentElement.scrollWidth})` : [...stage.querySelectorAll('.katex-error')].length ? 'formula error' : /undefined|NaN|\[object/.test(stage.innerText) ? `odd text: ${stage.innerText.match(/.{0,30}(undefined|NaN|\[object).{0,20}/)?.[0]}` : ''; };
          let res = null, err = ''; try { begin(stage, x, (ok) => { res = ok; }); await tick(20); err = over(); await solve(stage, t, tools); await tick(20); err ||= over(); } catch (e) { err = `solver: ${e.message}`; }
          return { k, name: `#${x.i}`, res, err, t: JSON.stringify(t).slice(0, 220), h: stage.scrollHeight };
        }, n);
        played++;
        if (r.err || r.res !== true) problem(id, width, r.k, r.name, r.err || `ended as ${r.res}`, r.t);
      }
      await q.close();
    }));
    if (shots) { // the first state and the solved state of every generator, side by side
      fs.mkdirSync(shots, { recursive: true }); await p.setViewportSize({ width: 1560, height: 800 });
      for (let n = 0; n < info.n; n += 2) {
        await p.evaluate(async (n) => {
          const solve = (await import(`/solve/${def.id}.js`)).default; const app = document.querySelector('#app'); app.style.maxWidth = 'none'; app.replaceChildren(); app.style.cssText += ';display:grid;grid-template-columns:repeat(4,350px);gap:20px;align-items:start';
          const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
          for (const x of gens.slice(n, n + 2)) for (const end of [false, true]) { const stage = document.createElement('div'); app.append(stage); const t = x.t; begin(stage, x, () => {}); await tick(10); if (!end) continue; const button = (x) => [...stage.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith(x) && !b.disabled); await solve(stage, t, { button, click: (x) => button(x).click(), tick, $: (s) => stage.querySelector(s), $$: (s) => [...stage.querySelectorAll(s)], type(el, v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); } }); }
        }, n);
        await p.waitForTimeout(350); await p.screenshot({ path: `${shots}/${id}-${String(n / 2).padStart(2, '0')}.png`, fullPage: true });
      }
    }
    console.log(id, 'tasks', info.n, 'played', played);
  }));
  console.log(bad ? `${bad} problem(s)` : 'all fine'); await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
