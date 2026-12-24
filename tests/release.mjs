// Makes a copy of the app as the deploy workflow publishes it. Used by update.mjs and release.test.mjs.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'lumen-release-'));
process.on('exit', () => fs.rmSync(work, { recursive: true, force: true }));

/** change(folder) alters the copy before it gets its version. The ready-made packs are left out (24 MB, own cache). */
export function release(name, change = () => {}) {
  const dir = path.join(work, name);
  fs.cpSync(path.join(ROOT, 'lumen'), dir, { recursive: true, filter: (f) => !/data[\\/]found[\\/]\w/.test(f) });
  fs.mkdirSync(path.join(dir, 'js/data/found'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'js/data/found-index.json'), '{"v":2,"packs":{}}');
  change(dir);
  const r = spawnSync('python3', [path.join(ROOT, 'tools/stamp_sw.py'), dir, '--version', name], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
  return dir;
}
/** The offline list of a release: { './js/app.js': hash, … } */
export function offlineList(dir) {
  const text = fs.readFileSync(path.join(dir, 'sw.js'), 'utf8').match(/\/\/ <files>\n([^]*?)\n\s*\/\/ <\/files>/)[1];
  return Object.fromEntries([...text.matchAll(/'([^']+)': '([^']+)'/g)].map((m) => [m[1], m[2]]));
}
