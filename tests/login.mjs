// Lumen at an address with a login (see tools/README.md): when the login has expired, studying goes on, a line offers
// to sign in again, and that leads through the login back into the app.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { finish, openPage, problem } from './browser.mjs';
import { release } from './release.mjs';

const root = release('login');
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
let expired = false;
const go = (res, location) => { res.writeHead(302, { location }); res.end(); };
const listen = (fn) => new Promise((r) => { const s = http.createServer(fn).listen(0, () => r(s)); });
const login = await listen((req, res) => {
  if (req.headers['sec-fetch-mode'] !== 'navigate') return res.writeHead(200).end('log in first'); // only a person logs in, no request in the background
  expired = false;
  return go(res, `http://localhost:${app.address().port}/signin`);
});
const app = await listen((req, res) => {
  let file = new URL(req.url, 'http://x').pathname;
  if (expired) return go(res, `http://127.0.0.1:${login.address().port}/login`);
  if (file === '/signin.html') return go(res, '/signin'); // as Cloudflare Pages does
  if (file === '/signin') file = '/signin.html';
  file = path.join(root, file.endsWith('/') ? `${file}index.html` : file);
  const there = fs.existsSync(file);
  res.writeHead(there ? 200 : 404, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
  return there ? fs.createReadStream(file).pipe(res) : res.end();
});
const url = `http://localhost:${app.address().port}/`;
const page = await openPage({ serviceWorkers: 'allow', watch: false });
const step = async (name, run) => { try { await run(); } catch (e) { problem(name, e.message.split('\n')[0]); } };
const started = () => page.waitForFunction(() => document.querySelector('#app .screen')?.innerText.trim().length > 10, null, { timeout: 20000 });
const online = () => page.evaluate(() => { window.dispatchEvent(new Event('online')); });
const banner = page.locator('.update-banner');

await step('logged in: nothing to say', async () => {
  await page.goto(url);
  await started();
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 30000 });
  await online();
  await page.waitForTimeout(1000);
  if (await banner.count()) throw new Error(await banner.innerText());
});
await step('login expired: the app opens and offers the login', async () => {
  expired = true;
  await page.reload();
  await started();
  await online();
  await banner.getByText('Sign in again').waitFor();
});
await step('signing in leads back to the app', async () => {
  await banner.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL((u) => u.href.split('#')[0] === url);
  await started();
  await online();
  await page.waitForTimeout(1000);
  if (expired || await banner.count()) throw new Error('still logged out');
});
await finish('login', page);
