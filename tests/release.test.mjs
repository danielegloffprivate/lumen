// The offline list: complete, and with the right hashes. A file missing there would only show up without a connection.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { offlineList, release } from './release.mjs';

const dir = release('test-1'), list = offlineList(dir);
const app = fs.readdirSync(dir, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => /\.(m?js|css)$/.test(f) && f !== 'sw.js');

test('every script and style sheet of the app is in the offline list', () => {
  assert.ok(app.length > 100);
  assert.deepEqual(app.filter((f) => !list[`./${f}`]), []);
});

test('everything the app imports, links to or fetches by a fixed name is in the offline list', () => {
  const missing = [];
  const want = (from, target) => {
    const f = path.posix.normalize(path.posix.join(path.posix.dirname(from), target));
    if (!fs.existsSync(path.join(dir, f)) && !f.startsWith('js/data/found/')) missing.push(`${f} does not exist (from ${from})`);
    if (!/^(js\/data\/found|icons\/start-)/.test(f) && !list[`./${f}`]) missing.push(`${f} (from ${from})`);
  };
  for (const f of app.filter((x) => !x.startsWith('vendor/'))) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of src.matchAll(/^\s*(?:import|export)\b[^'";]*?(?:from\s*)?'(\.\.?\/[^']+)'/gm)) want(f, m[1]);
    for (const m of src.matchAll(/\bimport\(\s*'(\.\.?\/[^']+)'|new URL\('(\.\.?\/[^']+)', import\.meta\.url\)/g)) want(f, m[1] || m[2]);
    for (const m of src.matchAll(/fetch\('(js\/[^']+)'/g)) want('index.html', m[1]);
  }
  for (const m of fs.readFileSync(path.join(dir, 'index.html'), 'utf8').matchAll(/<(?:link|script)\b[^>]*?\b(?:href|src)="([^":]+)"/g)) want('index.html', m[1]);
  for (const m of fs.readFileSync(path.join(dir, 'vendor/katex/katex.min.css'), 'utf8').matchAll(/url\(([^)]+)\)/g)) want('vendor/katex/katex.min.css', m[1]);
  for (const { file } of JSON.parse(fs.readFileSync(path.join(dir, 'js/games/list.js'), 'utf8').replace(/^[^[]*/, '').replace(/,\s*\];\s*$/, ']'))) want('js/games/list.js', file);
  assert.deepEqual(missing, []);
});

test('no invisible control characters in the code and the lessons', () => {
  const root = new URL('../lumen/js/', import.meta.url), odd = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
  const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.(js|json)$/.test(f));
  assert.deepEqual(files.filter((f) => odd.test(fs.readFileSync(new URL(f, root), 'utf8'))), []);
});

test('the hashes belong to the files, and the version is set', () => {
  for (const [f, hash] of Object.entries(list)) {
    assert.equal(createHash('sha256').update(fs.readFileSync(path.join(dir, f))).digest('hex').slice(0, 16), hash, f);
  }
  assert.match(fs.readFileSync(path.join(dir, 'sw.js'), 'utf8'), /const VERSION = 'lumen-test-1';/);
});

test('the bundled libraries are the ones noted in vendor/README.md', () => {
  const vendor = new URL('../lumen/vendor/', import.meta.url);
  const noted = [...fs.readFileSync(new URL('README.md', vendor), 'utf8').matchAll(/\| `([\w/.-]+)` \|.*`([0-9a-f]{64})`/g)];
  assert.ok(noted.length >= 6);
  for (const [, file, hash] of noted) assert.equal(createHash('sha256').update(fs.readFileSync(new URL(file, vendor))).digest('hex'), hash, file);
  const scripts = fs.readdirSync(vendor, { recursive: true }).filter((f) => /\.m?js$/.test(f));
  assert.deepEqual(scripts.filter((f) => !noted.some((n) => n[1] === f)), [], 'not noted');
});
