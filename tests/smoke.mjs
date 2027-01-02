// The app in a real browser, from an empty device: set up, start the Mega Story, answer, then open every screen.
//   node tests/smoke.mjs [folder of the app]
// It fails on a script error, a missing file, an empty screen, or anything wider than a 390 or 320 px phone.
import { checkScreen, finish, openPage, pressOn, problem, problems } from './browser.mjs';
import { serve } from './server.mjs';

const folder = process.argv[2] || new URL('../lumen', import.meta.url).pathname;
const site = await serve(folder, 0, { all: true });
const page = await openPage();
const open = async (path, options) => { await page.goto(`${site.url}/#${path}`); await checkScreen(page, `#${path}`, options); };

/* ---------- the first five minutes ---------- */
await page.goto(site.url);
await checkScreen(page, 'first start', { few: 10 });
if (problems.length) await finish('smoke', page); // it doesn't even start: no need to try the rest

await open('/matura/setup');
if (!await pressOn(page, async () => (await (await import('/js/core/store.js')).getMatura())?.configured === true && !!(await (await import('/js/core/store.js')).getMatura()).dates?.part1)) {
  problem('setup', 'the main button did not lead through it');
  // go on with a set-up device, so the other screens are still checked
  await page.evaluate(async () => {
    const { setMatura } = await import('/js/core/store.js'), { DEFAULT_CONFIG } = await import('/js/data/matura.js');
    await setMatura({ ...structuredClone(DEFAULT_CONFIG), configured: true, dates: { part1: '2030-08-20', part2: '2031-01-20' } });
  });
}
await page.goto(`${site.url}/#/`);
await checkScreen(page, 'home', { few: 10 });
// Two fingers must not zoom the app, one finger must still scroll it.
await open('/settings');
const touch = await page.context().newCDPSession(page);
const drag = async (fingers) => { // where each finger is at step i
  for (let i = 0; i <= 12; i++) {
    await touch.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: fingers(i).map(([x, y], id) => ({ x, y, id })) });
    await page.waitForTimeout(16);
  }
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(300);
};
await drag((i) => [[180 - i * 10, 400], [210 + i * 10, 400]]);
if (await page.evaluate(() => visualViewport.scale) !== 1) problem('settings', 'two fingers zoom the app');
await page.setViewportSize({ width: 390, height: 500 });
await drag((i) => [[195, 450 - i * 20]]);
if (!await page.evaluate(() => scrollY)) problem('settings', 'one finger does not scroll');
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${site.url}/#/`);
await checkScreen(page, 'home again', { few: 10 });
await page.locator('.mega-btn').click();
if (!await pressOn(page, () => location.hash.startsWith('#/story/'), { most: 250 })) problem('Mega Story', 'no story opened');
await checkScreen(page, 'story');

// Answer until the first scene is stored.
const scene = await pressOn(page, async () => {
  const { progressMap } = await import('/js/core/store.js');
  return [...(await progressMap()).values()].some((p) => p.storyStep > 0 || p.storyDone);
}, { most: 120 });
if (!scene) problem('story', 'no scene could be finished');
await checkScreen(page, 'story, later');

/* ---------- every screen ---------- */
const subjects = ['physik', 'chemie', 'geschichte', 'mathematik'];
const ready = await page.evaluate(async (options) => {
  const [store, model, packs] = await Promise.all(['core/store.js', 'matura/model.js', 'matura/readymade.js'].map((f) => import(`/js/${f}`)));
  const { subjects } = await model.loadMatura();
  const chosen = subjects.filter((s) => options.includes(s.optionId));
  for (const s of chosen) {
    await store.setAiMaster(s.slot, true);
    await packs.ensureReady(s, (await model.subjectState(s)).syllabus.lernziele);
  }
  return chosen.map((s) => s.slot);
}, subjects);
// A swipe to the right opens the menu, but not on the rows of "Coming up": they move sideways themselves. The events as an iPhone sends them.
await open('/matura');
await page.waitForSelector('.up-next .up-card');
const menuAfter = (css) => page.evaluate(async (c) => {
  const el = document.querySelector(c), at = (x) => new window.Touch({ identifier: 1, target: el, clientX: x, clientY: 400 });
  el.dispatchEvent(new window.TouchEvent('touchstart', { bubbles: true, touches: [at(100)], changedTouches: [at(100)] }));
  el.dispatchEvent(new window.TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [at(260)] }));
  const open = !document.querySelector('#sidebar').inert;
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  return open;
}, css);
if (await menuAfter('.up-next .up-body')) problem('matura', 'a swipe on the next steps opens the menu');
if (!await menuAfter('#panel-subjects h2')) problem('matura', 'a swipe elsewhere does not open the menu');
const block = (o, n = '01-1') => `rm-${o}-${o}-${n}`;
const [games, exercises] = await page.evaluate(() => Promise.all(['games/list.js', 'data/exercises/index.js'].map(async (f) => (await import(`/js/${f}`)).default)));
const blockFor = (g) => (g.blocks ? `rm-${g.blocks.split(' ')[0]}` : g.hands
  ? `rm-${Object.keys(exercises).find((k) => /^(chemie|geschichte)/.test(k) && exercises[k].split(' ').includes(g.id)) || ''}` : block('mathematik'));

const paths = ['/', '/matura', '/plan', '/matura/mega', '/matura/setup', '/profile', '/settings', '/sync', '/knowledge', '/add', '/stats',
  ...ready.map((slot) => `/subject/${slot}`), `/oral/${ready[2]}`, '/topic/rm-physik-physik-01', `/exam/topic/rm-physik-physik-01`,
  ...['physik', 'mathematik'].flatMap((o) => [`/lb/${block(o)}`, `/story/${block(o)}`, `/exam/lb/${block(o)}`]),
  ...games.map((g) => [g, blockFor(g)]).filter(([, id]) => id !== 'rm-').map(([g, id]) => `/play/${id}/${g.id}`), '/mega', '/nothing-here'];
for (const path of paths) await open(path, { few: 10 });

await page.setViewportSize({ width: 320, height: 640 });
for (const path of paths.filter((p) => !p.startsWith('/play/'))) await open(path, { few: 10 });

/* ---------- a block exam ---------- */
await page.setViewportSize({ width: 390, height: 844 });
await open(`/exam/lb/${block('chemie')}`);
await pressOn(page, () => document.querySelectorAll('#app .option').length > 1, { most: 10 });
if (!await page.locator('#app .option').count()) problem('exam', 'no question appeared');

site.close();
await finish('smoke', page);
