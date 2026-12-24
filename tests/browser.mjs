// What the browser tests share: starting Chromium, collecting errors, and pressing through the app like a learner.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

/** A package from node_modules (npm ci), or one that is installed for the whole computer. */
export function need(name) {
  const require = createRequire(import.meta.url);
  try { return require(name); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
  try { return require(path.join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), name)); } catch {
    throw new Error(`"${name}" is missing. Run: npm ci && npx playwright install chromium`);
  }
}

export const problems = [];
export const problem = (where, text) => { const line = `${where}: ${text}`; if (!problems.includes(line)) problems.push(line); };

let browser = null;
export async function openPage({ width = 390, height = 844, serviceWorkers = 'block', watch = true } = {}) {
  browser ||= await need('playwright').chromium.launch();
  const context = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, serviceWorkers, reducedMotion: 'reduce', colorScheme: 'dark' });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  if (watch) {
    const at = () => new URL(page.url()).hash || '#/';
    page.on('pageerror', (e) => problem(at(), `script error: ${e.message}`));
    page.on('response', (r) => { if (r.status() >= 400) problem(at(), `${r.status()} for ${new URL(r.url()).pathname}`); });
    await page.exposeFunction('reportViolation', (text) => problem(at(), `blocked by the security policy: ${text}`));
    await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => window.reportViolation(`${e.violatedDirective} ${e.blockedURI}`)));
  }
  return page;
}
/** Ends the run: prints what went wrong; a picture of the last screen helps when it can't be repeated. */
export async function finish(name, page) {
  if (problems.length && page && !page.isClosed()) {
    const dir = path.join(import.meta.dirname, 'results');
    fs.mkdirSync(dir, { recursive: true });
    await page.screenshot({ path: path.join(dir, `${name}.png`) }).catch(() => {});
  }
  await browser?.close();
  console.log(problems.length ? `${name}: ${problems.length} problem(s)\n  ${problems.slice(0, 12).join('\n  ')}` : `${name}: fine`);
  process.exit(problems.length ? 1 : 0);
}

/** Something to read is on the screen, and nothing sticks out sideways. */
export async function checkScreen(page, where, { few = 25 } = {}) {
  await page.waitForFunction((n) => {
    const el = document.querySelector('#app .screen');
    return el && el.innerText.trim().length > n && !el.querySelector('.boot, .opening');
  }, few, { timeout: 8000 }).catch(() => problem(where, 'the screen stays empty'));
  const seen = await page.evaluate(() => {
    const wide = document.documentElement.clientWidth, text = document.querySelector('#app')?.innerText || '';
    return {
      over: document.documentElement.scrollWidth - wide,
      broken: /Something went wrong|could not be loaded|does not work right now|could not start/.exec(text)?.[0],
      odd: /undefined|\bNaN\b|\[object \w+\]/.exec(text)?.[0],
    };
  });
  if (seen.over > 0) problem(where, `${seen.over} px wider than the screen`);
  if (seen.broken) problem(where, `says "${seen.broken}"`);
  if (seen.odd) problem(where, `shows "${seen.odd}"`);
}

/**
 * Presses the main button until `there` is true: fills in empty dates, picks an answer where one is needed.
 * It goes by the look of the buttons, not by their words, so new texts don't break the test.
 */
export async function pressOn(page, there, { most = 60 } = {}) {
  for (let i = 0; i < most; i++) {
    if (await page.evaluate(there)) return true;
    await page.evaluate((turn) => {
      const visible = (el) => el.checkVisibility() && !el.disabled && !el.closest('[inert]') && el.getAttribute('aria-disabled') !== 'true';
      const inYears = (n) => `${new Date().getFullYear() + n}-08-20`;
      [...document.querySelectorAll('#app input[type=date]')].filter((x) => !x.value).forEach((x, k) => {
        x.value = inYears(1 + k);
        for (const type of ['input', 'change']) x.dispatchEvent(new Event(type, { bubbles: true }));
      });
      const scope = document.querySelector('dialog[open]') || document.querySelector('#app');
      const all = (css) => [...scope.querySelectorAll(css)].filter(visible);
      const main = all('.btn.primary, .mega-btn').at(-1);
      const choice = all('.option, [role=radio], [aria-pressed=false]')[0];
      // A typed answer: any text, and every few tries "I don't know".
      all('input:not([type]), input[type=text]').filter((x) => !x.value && !x.readOnly).forEach((x) => {
        x.value = '7';
        x.dispatchEvent(new Event('input', { bubbles: true }));
      });
      const giveUp = turn % 4 === 3 && all('.btn').find((b) => /don.t know|show (me )?the (answer|solution)/i.test(b.textContent));
      (giveUp || main || choice)?.click();
    }, i).catch(() => { /* the page is just changing */ });
    await page.waitForTimeout(150);
  }
  return page.evaluate(there);
}
