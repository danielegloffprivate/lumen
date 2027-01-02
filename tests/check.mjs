// Everything that has to be right before the app is published: npm run check   (npm run check:quick leaves out the browser)
// The GitHub workflow runs the same. All steps run, so one look shows every problem.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
process.chdir(ROOT);
const quick = process.argv.includes('quick');
const python = process.platform === 'win32' ? 'python' : 'python3';
const find = (dir, end) => fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(end)).map((f) => path.join(dir, f)).sort();
const failed = [];

function report(name, ok, output, start) {
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}  (${((Date.now() - start) / 1000).toFixed(1)} s)`);
  if (ok) return;
  failed.push(name);
  console.log(output.trim().split('\n').slice(-60).map((l) => `      ${l}`).join('\n'));
}
function step(name, command, ...args) {
  const start = Date.now();
  const r = spawnSync(command, args, { encoding: 'utf8', timeout: 10 * 60e3, maxBuffer: 64 * 2 ** 20 });
  report(name, r.status === 0, `${r.stdout || ''}${r.stderr || ''}${r.error ? r.error.message : ''}`, start);
}
/** Runs a generator again: its files must not change. They are put back in any case. */
function generated(name, files, command, ...args) {
  const start = Date.now(), before = files.map((f) => fs.readFileSync(f));
  const r = spawnSync(command, args, { encoding: 'utf8' });
  const changed = files.filter((f, i) => !fs.readFileSync(f).equals(before[i]));
  files.forEach((f, i) => { if (changed.includes(f)) fs.writeFileSync(f, before[i]); });
  report(name, r.status === 0 && !changed.length, `${r.stderr || ''}${changed.length ? `Out of date: ${changed.join(', ')}\nRun: ${[command, ...args].join(' ')}` : ''}`, start);
}
/** Scenes that are too long or lack key words. scenes.py lists them; the ones below are fine as they are. */
function lessons() {
  const start = Date.now(), known = ['en-zweitsprache-22-1', 'zweitsprache-09-4'] /* a whole model essay */, none = fs.mkdtempSync(path.join(os.tmpdir(), 'lumen-edits-'));
  const r = spawnSync(python, ['tools/found/scenes.py', 'check', none], { encoding: 'utf8' });
  fs.rmSync(none, { recursive: true });
  const found = (r.stdout || '').split('\n').filter((l) => /^\S+: /.test(l) && !known.includes(l.split(':')[0]));
  report('ready-made packs: length of the scenes, key words', /need work|all fine/.test(r.stdout || '') && !found.length, `${r.stderr || ''}${found.join('\n')}`, start);
}
/** The program of a package: from node_modules, or installed for the whole computer. */
const program = (name) => {
  const local = path.join('node_modules/.bin', process.platform === 'win32' ? `${name}.cmd` : name);
  return fs.existsSync(local) ? local : name;
};
const node = process.execPath;

step('modules: syntax and imports', node, '--no-warnings', '--experimental-vm-modules', 'tests/modules.mjs');
step('code: names that do not exist, unreachable parts', program('eslint'), '.');
step('games: light list is up to date', node, '--no-warnings', 'tools/games.mjs', '--check');
const exercises = find('lumen/js/data/exercises', '.json');
step('exercises: format', node, 'tools/exercises/validate.js', ...exercises);
generated('exercises: index is up to date', [...exercises, 'lumen/js/data/exercises/index.js'], python, 'tools/exercises/merge.py');
step('exercises: maths index is up to date', node, '--no-warnings', 'tools/exercises/maths-index.mjs', '--check');
step('ready-made packs: format', python, 'tools/found/check_pack.py', ...find('lumen/js/data/found', '.json'));
generated('ready-made packs: index is up to date', ['lumen/js/data/found-index.json'], python, 'tools/found/build_index.py');
lessons();
step('unit tests', node, '--no-warnings', '--test', '--test-force-exit', '--test-reporter=spec', ...find('tests', '.test.mjs'));
if (!quick) {
  step('browser: first start and every screen', node, '--no-warnings', 'tests/smoke.mjs');
  step('browser: every look on the main screens', node, '--no-warnings', 'tests/looks.mjs');
  step('browser: offline, updates and repair', node, '--no-warnings', 'tests/update.mjs');
  step('browser: an address with a login', node, '--no-warnings', 'tests/login.mjs');
}
console.log(failed.length ? `\n${failed.length} of the checks failed: ${failed.join(' · ')}` : '\nEverything is fine.');
process.exit(failed.length ? 1 : 0);
