// Saves a running playthrough without disturbing it: the learner's progress as a Lumen backup, the clock and the notes.
//   node tools/playthrough/save.mjs <folder with data/ and notes/> <port of its app> <folder for the copy>
// With "restore" as a fourth word, the other way round: into the empty, running device at that port's data folder (stop its server first).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { need } from '../../tests/browser.mjs';
import { serve } from '../../tests/server.mjs';

const [from, port, to, way] = process.argv.slice(2), back = way === 'restore', file = path.join(to, 'progress.json.gz');
const device = back ? path.join(from, 'data/device') : fs.mkdtempSync(path.join(os.tmpdir(), 'lumen-save-'));
const db = 'Default/IndexedDB';
if (!back) { fs.mkdirSync(path.join(device, 'Default'), { recursive: true }); execFileSync('cp', ['-r', path.join(from, 'data/device', db), path.join(device, db)]); }
const site = back ? await serve(new URL('../../lumen', import.meta.url).pathname, +port) : null; // while it is running, its own server answers
const context = await need('playwright').chromium.launchPersistentContext(device, { serviceWorkers: 'block', ...(fs.existsSync('/opt/pw-browsers/chromium') && { executablePath: '/opt/pw-browsers/chromium' }) });
const page = await context.newPage();
await page.route('**/js/{app,boot}.js', (r) => r.abort()); // only the data, the app doesn't start
await page.goto(`http://localhost:${port}/`);
if (back) {
  await page.evaluate(async (text) => { const b = await import('/js/core/backup.js'); await b.restore(await b.readBackup(text)); }, zlib.gunzipSync(fs.readFileSync(file)).toString());
  fs.copyFileSync(path.join(to, 'clock.json'), path.join(from, 'data/clock.json'));
} else {
  const text = await page.evaluate(async () => (await (await import('/js/core/backup.js')).makeBackup()).blob.text());
  fs.mkdirSync(to, { recursive: true });
  fs.writeFileSync(file, zlib.gzipSync(text));
  fs.copyFileSync(path.join(from, 'data/clock.json'), path.join(to, 'clock.json'));
  fs.rmSync(path.join(to, 'notes'), { recursive: true, force: true });
  fs.cpSync(path.join(from, 'notes'), path.join(to, 'notes'), { recursive: true, filter: (f) => path.basename(f) !== 'exam' }); // never the exam
  console.log(path.basename(from), JSON.parse(text).data.progress.length, 'blocks begun,', fs.statSync(file).size, 'bytes');
}
await context.close();
site?.close();
if (!back) fs.rmSync(device, { recursive: true });
