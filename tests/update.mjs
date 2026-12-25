// The offline copy and updates, in a real browser with made-up releases of the app:
//   first visit → works offline → an update brings only the changed file → it waits for an exam in another tab
//   → a broken release shows the repair screen, and the next good one can be reached from there.
import fs from 'node:fs';
import path from 'node:path';
import { finish, openPage, problem } from './browser.mjs';
import { offlineList, release } from './release.mjs';
import { serve } from './server.mjs';

const add = (file, text) => (dir) => fs.appendFileSync(path.join(dir, file), text);
const one = release('one'), two = release('two', add('css/app.css', '\n/* two */\n'));
const broken = release('broken', add('js/core/store.js', '\nconst broken = ;\n'));
const four = release('four', add('js/views/profile.js', '\n// four\n'));

const site = await serve(one);
const page = await openPage({ serviceWorkers: 'allow', watch: false });
const step = async (name, run) => { try { await run(); } catch (e) { problem(name, e.message.split('\n')[0]); } };
const files = () => page.evaluate(async () => (await (await caches.open('files')).keys()).length);
const version = (p = page) => p.evaluate(async () => (await import('/js/core/update.js')).currentVersion());
const look = () => page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration()).update(); });
const banner = page.locator('.update-banner');
/** Does something that ends with the page loading again, and waits for that. */
const reloads = async (action) => {
  await page.evaluate(() => { window.before = true; });
  await action();
  await page.waitForFunction(() => !window.before, null, { timeout: 30000 });
};
const started = (p = page) => p.waitForFunction(() => document.querySelector('#app .screen')?.innerText.trim().length > 10, null, { timeout: 20000 });

await step('first visit', async () => {
  await page.goto(site.url);
  await started();
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 30000 });
  const all = Object.keys(offlineList(one)).length;
  for (let i = 0; i < 100 && await files() < all; i++) await page.waitForTimeout(300);
  if (await files() !== all) throw new Error(`${await files()} of ${all} files stored`);
  if (await banner.count()) throw new Error('shows "New version available" on the very first visit');
});

await step('offline', async () => {
  await page.evaluate(async () => { await (await import('/js/core/look.js')).setLook('trail'); });
  await page.context().setOffline(true);
  for (const route of ['/', '/matura', '/settings', '/add']) {
    await page.goto(`${site.url}/?offline=${Math.random()}#${route}`);
    await started();
    if (await page.getByText('could not be loaded').count()) throw new Error(`${route} does not open`);
  }
  // The look chosen before the connection went, and another one, chosen without a connection.
  const on = () => page.evaluate(() => `${document.documentElement.dataset.look} ${document.querySelector('link[data-look-css]')?.sheet ? 'with' : 'without'} its styles`);
  if (await on() !== 'trail with its styles') throw new Error(`the chosen look is not there offline: ${await on()}`);
  await page.evaluate(async () => { await (await import('/js/core/look.js')).setLook('timetable'); });
  await page.goto(`${site.url}/?offline=${Math.random()}#/`);
  await started();
  if (await on() !== 'timetable with its styles') throw new Error(`a look chosen offline is not there: ${await on()}`);
  await page.context().setOffline(false);
});

const exam = await page.context().newPage();
await step('update waits for an exam in another tab', async () => {
  await exam.goto(`${site.url}/#/`);
  await started(exam);
  await exam.evaluate(() => { document.body.classList.add('immersive'); window.stillHere = true; }); // router.js marks full-screen steps like this
  await page.waitForTimeout(500);
  site.log.length = 0;
  site.change(two);
  await look();
  await banner.waitFor({ timeout: 20000 });
  const loaded = [...new Set(site.log)].filter((f) => f !== '/sw.js');
  if (!loaded.includes('/css/app.css') || loaded.length > 1) throw new Error(`should download css/app.css only, not: ${loaded.join(' ')}`);
  if (await exam.locator('.update-banner').count()) throw new Error('the banner appears during an exam');
  await banner.locator('.btn').click();
  await page.waitForTimeout(1200);
  if (await version() !== 'lumen-one') throw new Error('updated although the other tab was busy');
  if (!await exam.evaluate(() => window.stillHere)) throw new Error('the exam was reloaded');
  await reloads(() => exam.evaluate(() => document.body.classList.remove('immersive')));
  await started();
  if (await version() !== 'lumen-two') throw new Error('did not update when the exam was over');
  if (await page.evaluate(() => document.documentElement.dataset.look) !== 'timetable') throw new Error('the look is gone after the update');
});
await exam.close();

await step('repair screen', async () => {
  await started();
  site.change(broken);
  await look();
  await reloads(() => banner.locator('.btn').click({ timeout: 20000 }));
  await page.getByText('Lumen could not start').waitFor({ timeout: 20000 });
  site.change(four);
  await reloads(() => page.getByRole('button', { name: 'Try again' }).click());
  await started();
  if (await version() !== 'lumen-four') throw new Error(`runs ${await version()} after the repair`);
});

await step('load again without the cache', async () => {
  await page.evaluate(async () => { await (await import('/js/core/db.js')).db.put('kv', { key: 'draft:test', value: 1 }); });
  site.change(broken);
  await look();
  await reloads(() => banner.locator('.btn').click({ timeout: 20000 }));
  const fresh = page.getByRole('button', { name: 'Reload without the cache' });
  await fresh.waitFor({ timeout: 20000 });
  await page.context().setOffline(true);
  await fresh.click();
  await page.getByText('no connection right now').waitFor();
  if (!await files()) throw new Error('the stored copy was deleted while offline');
  await page.context().setOffline(false);
  site.change(four);
  await reloads(() => fresh.click());
  await started();
  const kept = await page.evaluate(async () => (await (await import('/js/core/db.js')).db.get('kv', 'draft:test'))?.value);
  if (kept !== 1) throw new Error('data of the learner is gone');
});

site.close();
await finish('update', page);
