// Every look on the main screens, in a real browser, at 390 and 320 px and with extra large text:
//   node tests/looks.mjs [names of looks]
// It fails on a script error, a look that falls back to Night map, anything wider than the phone, or text with too little contrast.
import { checkScreen, finish, openPage, pressOn, problem } from './browser.mjs';
import { serve } from './server.mjs';

const site = await serve(new URL('../lumen', import.meta.url).pathname, 0, { all: true });
const block = 'rm-physik-physik-01-1', next = 'rm-physik-physik-02-1', typed = 'rm-physik-physik-07-1';
const SCREENS = ['/', `/story/${block}`, '/matura', '/matura/mega', `/exam/lb/${block}`, `/exam/lb/${typed}`, '/settings?open=look', `/play/${next}/cloze`, `/lb/${block}`, '/add', '/mega'];

/** Someone who has learned for a while. */
async function learner(page) {
  await page.goto(site.url);
  await page.evaluate(async (done) => {
    const [store, model, packs, data] = await Promise.all(['core/store.js', 'matura/model.js', 'matura/readymade.js', 'data/matura.js'].map((f) => import(`/js/${f}`)));
    await store.setMatura({ ...structuredClone(data.DEFAULT_CONFIG), configured: true, dates: { part1: '2030-08-20', part2: '2031-01-20' } });
    for (const s of (await model.loadMatura()).subjects.filter((x) => ['physik', 'chemie'].includes(x.optionId))) {
      await store.setAiMaster(s.slot, true);
      await packs.ensureReady(s, (await model.subjectState(s)).syllabus.lernziele);
    }
    await store.updateProgress(done, (p) => { Object.assign(p, { storyDone: true, storyStep: 9, examPassed: true, lastPlayed: Date.now() - 9 * 864e5 }); });
    // Two started blocks for "Coming up".
    await store.updateProgress('rm-chemie-chemie-01-1', (p) => { Object.assign(p, { storyStep: 1, storyAt: Date.now() }); });
    await store.updateProgress('rm-chemie-chemie-02-1', (p) => { Object.assign(p, { storyDone: true, storyStep: 9, storyAt: Date.now() - 1e6 }); });
  }, block);
}

/** Text whose colour is too close to the plain colour behind it. Over pictures and gradients nobody can tell, so they are left out. */
const pale = () => {
  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), known = new Map();
  const rgba = (c) => {
    if (!known.has(c)) { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = c; canvas.fillRect(0, 0, 1, 1); const d = canvas.getImageData(0, 0, 1, 1).data; known.set(c, [d[0], d[1], d[2], d[3] / 255]); }
    return known.get(c);
  };
  const over = (a, b) => a.slice(0, 3).map((v, i) => v * a[3] + b[i] * (1 - a[3]));
  const light = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const found = [];
  const walk = document.createTreeWalker(document.querySelector('dialog[open]') || document.querySelector('.update-banner, .toast') || document.querySelector('#app'), NodeFilter.SHOW_TEXT);
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const el = node.parentElement;
    if (!node.data.trim() || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest('.katex-mathml, .sr-only, svg, [disabled], [aria-hidden="true"], .skeleton')) continue;
    const layers = [];
    let faded = false, unsure = false;
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      // A ground drawn by ::before, behind the text and as wide as the element (slanted heads and buttons).
      const g = getComputedStyle(p, '::before');
      if (g.content !== 'none' && g.position === 'absolute' && g.zIndex === '-1' && parseFloat(g.width) >= p.clientWidth * 0.9 && parseFloat(g.height) >= p.clientHeight * 0.7) {
        if (g.backgroundImage !== 'none') { unsure = true; break; }
        const c = rgba(g.backgroundColor);
        if (c[3]) layers.push(c);
        if (c[3] === 1) break;
      }
      const thumb = p.matches('.seg') && el.closest('.on') && p.querySelector('.seg-thumb'); // the slide under the chosen half
      if (thumb) { layers.push(rgba(getComputedStyle(thumb).backgroundColor)); break; }
      if (s.opacity !== '1') faded = true;
      if (s.backgroundImage !== 'none') { unsure = true; break; }
      const c = rgba(s.backgroundColor);
      if (c[3]) layers.push(c);
      if (c[3] === 1) break;
    }
    if (unsure || faded) continue;
    const behind = layers.reverse().reduce((b, c) => over(c, b), [255, 255, 255]), s = getComputedStyle(el);
    const [x, y] = [light(over(rgba(s.color), behind)), light(behind)].sort((a, b) => b - a), ratio = (x + 0.05) / (y + 0.05);
    const size = parseFloat(s.fontSize), big = size >= 24 || (size >= 18.66 && s.fontWeight >= 700);
    if (ratio < (big ? 3 : 4.45)) found.push(`"${node.data.trim().slice(0, 30)}" (${el.className || el.tagName}) ${ratio.toFixed(1)}`);
  }
  return [...new Set(found)].slice(0, 5);
};

/** Both rows are there, every block can be tapped, and only the rows move sideways. */
async function comingUp(page, where) {
  await page.waitForSelector('.up-next .up-card').catch(() => problem(where, 'no next steps'));
  const text = await page.evaluate(() => {
    const all = (css) => [...document.querySelectorAll(`#panel-coming ${css}`)], rows = all('.up-row');
    return [rows.length, rows.every((r) => r.scrollWidth > r.clientWidth), all('.up-active .up-card').length, all('.up-active .btn').length, all('.up-active .up-bar i').length,
      all('.up-body').every((a) => /^#\/(lb|subject)\//.test(a.getAttribute('href'))), document.querySelector('#app .panel').id].join(' ');
  });
  if (text !== '2 true 2 2 2 true panel-coming') problem(where, text);
}

async function check(page, id) {
  await page.evaluate((v) => { localStorage.setItem('lumen-look', v); localStorage.removeItem('lumen-errors'); }, id);
  for (const path of SCREENS) {
    const where = (w) => `${id} #${path} ${w}`;
    await page.setViewportSize({ width: 390, height: 844 });
    // A new exam for each look: one that is half done goes on where the last look left it, in the end behind all typed questions.
    if (path.startsWith('/exam/')) await page.evaluate(async (key) => (await import('/js/core/drafts.js')).clearDraft(key), path.slice(1).replaceAll('/', ':'));
    await page.goto(`${site.url}/?${id}#${path}`);
    await checkScreen(page, where(''), { few: 10 });
    if (path.startsWith('/matura')) await comingUp(page, where('coming up'));
    if (path.startsWith('/exam/')) await pressOn(page, () => document.querySelectorAll('#app .option').length > 1, { most: 10 });
    for (const text of await page.evaluate(pale)) problem(where('pale text'), text);
    if (path === `/exam/lb/${typed}`) { // on to the first question with a field to type in: it stands on a card
      const at = () => document.querySelector('.exam-count')?.innerText || '';
      for (let k = 0; k < 25 && !await page.locator('.exam-ask .card').count(); k++) {
        const before = await page.evaluate(at);
        await page.locator('.exam-next, #app .btn-row .btn:last-child').last().click();
        await page.waitForFunction((b) => document.querySelector('.exam-count')?.innerText !== b, before, { timeout: 5000 }); // a slow machine must not skip one
      }
      if (!await page.locator('.exam-ask .card').count()) problem(where(''), 'no question with a field found');
      for (const text of await page.evaluate(pale)) problem(where('pale text, typed answer'), text);
    }
    for (const [width, size] of [[320, ''], [390, '125%'], [320, '125%']]) {
      await page.setViewportSize({ width, height: 640 });
      await page.evaluate((v) => { document.documentElement.style.fontSize = v; }, size);
      await checkScreen(page, where(`${width} px ${size}`), { few: 10 });
    }
  }
  // The messages lie outside the screens: a new version, and a note with something to tap.
  await page.evaluate(async () => (await import('/js/core/update.js')).paint('New version available', 'Update', () => {}));
  const still = () => page.evaluate(() => document.getAnimations().forEach((a) => { try { a.finish(); } catch { /* endless */ } })); // fading text is not judged
  await still();
  for (const text of await page.evaluate(pale)) problem(`${id} pale text, new version`, text);
  await page.evaluate(async () => { document.querySelector('.update-banner').remove(); (await import('/js/core/ui.js')).toast('Deleted', 'good', { label: 'Undo', onclick() {} }); });
  await still();
  for (const text of await page.evaluate(pale)) problem(`${id} pale text, note`, text);
  // iOS paints the space behind the clock in the colour of this box, and blurs the page there when it doesn't fit its rules.
  const clock = await page.evaluate(() => {
    const el = document.querySelector('#clock-ground'), s = getComputedStyle(el), box = el.getBoundingClientRect();
    return [s.position, box.top === 0 && box.width >= innerWidth * 0.9 && box.height > 10, s.opacity, s.visibility, s.backgroundClip, /^rgb\(/.test(s.backgroundColor), document.querySelector('meta[name$="status-bar-style"]').content].join(' ');
  });
  if (clock !== 'fixed true 1 visible text true default') problem(id, `the box behind the clock: ${clock}`);
  const now = await page.evaluate(() => [document.documentElement.dataset.look, JSON.parse(localStorage.getItem('lumen-errors') || '[]').map((e) => `${e.page} ${e.text}`).join(', ')]);
  if (now[0] !== id) problem(id, `could not be loaded, ${now[0]} was shown`);
  if (now[1]) problem(id, `noted errors: ${now[1]}`);
}

/** Choosing in Settings; a look that fails leaves the old one on; a part that breaks gives way to Night map's. */
async function switching(page) {
  await page.evaluate(() => localStorage.setItem('lumen-look', 'night'));
  await page.goto(`${site.url}/?switch#/settings?open=look`);
  await checkScreen(page, 'switch', { few: 10 });
  const state = () => page.evaluate(() => [document.documentElement.dataset.look, localStorage.getItem('lumen-look'), location.hash, document.querySelector('#panel-look .small').textContent,
    document.querySelector('.looks input:checked').value].join(' '));
  const pick = (id) => page.locator(`.looks input[value=${id}]`).click();
  const want = async (text, what) => {
    for (let i = 0; i < 50 && await state() !== text; i++) await page.waitForTimeout(100);
    if (await state() !== text) problem('switch', `${what}: "${await state()}" instead of "${text}"`);
  };
  await pick('timetable');
  await want('timetable timetable #/settings?open=look Timetable timetable', 'one tap');
  await page.route('**/looks/trail/**', (r) => r.abort());
  await pick('trail');
  await page.locator('.look-say .feedback').waitFor();
  await want('timetable timetable #/settings?open=look Timetable timetable', 'a look that can\'t be loaded');
  await page.evaluate(() => localStorage.setItem('lumen-look', 'trail'));
  await page.goto(`${site.url}/?broken#/`);
  await checkScreen(page, 'a look that is missing at the start', { few: 10 });
  if (await page.evaluate(() => document.documentElement.dataset.look) !== 'night') problem('switch', 'a missing look does not fall back to Night map');
  await page.unroute('**/looks/trail/**');
  // Only the fonts are missing: the next tap has to work once they are there again.
  await page.evaluate(() => localStorage.setItem('lumen-look', 'night'));
  await page.goto(`${site.url}/?fonts#/settings?open=look`);
  await checkScreen(page, 'switch again', { few: 10 });
  await page.route('**/looks/trail/**/*.woff2', (r) => r.abort());
  await pick('trail');
  await page.locator('.look-say .feedback').waitFor();
  await want('night night #/settings?open=look Night map night', 'a look without its fonts');
  await page.unroute('**/looks/trail/**/*.woff2');
  await pick('trail');
  await want('trail trail #/settings?open=look Trail trail', 'the second try');
  // Two quick taps: the last one counts, even when the first look arrives later.
  await page.route('**/looks/prism/look.js', (r) => setTimeout(() => r.continue(), 1200));
  await pick('prism');
  await pick('daylight');
  await page.waitForTimeout(1600);
  await want('daylight daylight #/settings?open=look Daylight daylight', 'two quick taps');
  await page.unroute('**/looks/prism/look.js');
  // A look that takes very long must not keep the app from starting.
  await page.route('**/looks/daylight/look.js', () => {});
  await page.goto(`${site.url}/?slow#/`);
  await page.waitForSelector('.home .mega-btn', { timeout: 9000 }).catch(() => problem('switch', 'the app does not start while a look is very slow'));
  if (await page.evaluate(() => document.documentElement.dataset.look) !== 'night') problem('switch', 'a very slow look does not give way to Night map');
  await page.unroute('**/looks/daylight/look.js');
  const words = await page.evaluate(async () => {
    const m = await import('/js/core/look.js'), own = { homeTop: () => ({ el: Object.assign(document.createElement('p'), { textContent: 'own' }), update() { throw new Error('test'); } }), dayLine() { throw new Error('test'); } };
    await m.setLook('prism');
    Object.assign(m.look(), own);
    const night = (d) => ({ el: Object.assign(document.createElement('p'), { textContent: `night ${d}` }), update() {} });
    const part = m.slot('homeTop', 1, night), box = document.createElement('div'), first = part.el.textContent;
    box.append(part.el);
    part.update(2);
    return [first, box.textContent, m.slot('dayLine', 3, night).el.textContent].join(', ');
  });
  if (words !== 'own, night 2, night 3') problem('slot', `the fallback gives "${words}"`);
}

const IDS = ['night', 'daylight', 'prism', 'timetable', 'lamplight', 'trail', 'connection'];
const chosen = process.argv.slice(2), todo = chosen.length ? [...chosen] : [...IDS];
const pages = [];
// Night map first: what is wrong there is not the fault of a look.
await Promise.all(Array.from({ length: 3 }, async (_, i) => {
  const page = await openPage(); // each has a storage of its own
  pages.push(page);
  await learner(page);
  for (let id; (id = todo.shift());) await check(page, id);
  if (!i && !chosen.length) { pages[0] = page; await switching(await quietPage()); }
}));
async function quietPage() { const page = await openPage({ watch: false }); await page.goto(site.url); await page.evaluate(() => true); return page; }

site.close();
await finish('looks', pages[0]);
