// Can every module of the app be read, and does every import find what it asks for? Nothing is run.
//   node --experimental-vm-modules tests/modules.mjs
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const APP = path.join(ROOT, 'lumen');
const show = (f) => path.relative(ROOT, f);
const list = (dir) => fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, f)).filter((f) => /\.m?js$/.test(f));
const problems = [];

// Classic scripts: only the syntax counts.
for (const f of [path.join(APP, 'sw.js'), path.join(APP, 'js/boot.js')]) {
  try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: show(f) }); } catch (e) { problems.push(e.stack.split('\n').slice(0, 5).join('\n')); }
}

const say = (e, file) => problems.push(`${show(file)}: ${e.message.replaceAll(ROOT, '')}`);
/** Node's own message for a file that can't be read, with the line. Empty when the file is fine. */
const syntax = (file) => spawnSync(process.execPath, ['--input-type=module', '--check', '-'], { input: sources.get(file), encoding: 'utf8' }).stderr
  .split('\n').slice(0, 5).join('\n').replaceAll('[stdin]', show(file));
const files = list(path.join(APP, 'js')).filter((f) => !f.endsWith('boot.js')), sources = new Map();
for (const f of files) {
  sources.set(f, fs.readFileSync(f, 'utf8'));
  // import('./x.js') only runs later, so look it up here.
  for (const [, target] of sources.get(f).matchAll(/\bimport\(\s*'(\.[^']+)'/g)) {
    if (!fs.existsSync(path.resolve(path.dirname(f), target))) problems.push(`${show(f)}: import('${target}') does not exist`);
  }
}

// Link everything, without running it: that is when missing names show up.
const modules = new Map();
function read(file) {
  if (modules.has(file)) return modules.get(file);
  if (!sources.has(file)) {
    if (!fs.existsSync(file)) throw new Error(`${show(file)} does not exist`);
    sources.set(file, fs.readFileSync(file, 'utf8'));
  }
  let m;
  try { m = new vm.SourceTextModule(sources.get(file), { identifier: file }); } catch (e) { throw new Error(syntax(file) || e.message); }
  modules.set(file, m);
  m.linkRequests(m.moduleRequests.map(({ specifier }) => {
    if (!specifier.startsWith('.')) throw new Error(`imports "${specifier}": only files of the app can be imported`);
    return read(path.resolve(path.dirname(file), specifier));
  }));
  return m;
}
for (const f of files) {
  try {
    const m = read(f);
    if (m.status === 'unlinked') m.instantiate();
  } catch (e) { say(e, f); }
}
console.log(problems.length ? [...new Set(problems)].slice(0, 20).join('\n\n') : `${files.length} modules fine`);
process.exit(problems.length ? 1 : 0);
