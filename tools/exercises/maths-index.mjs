// Which block has which maths exercise? Written from the task banks, so that the app can answer without loading them:
//   node tools/exercises/maths-index.mjs           writes lumen/js/data/exercises/maths/index.js (after adding a block to a bank)
//   node tools/exercises/maths-index.mjs --check   fails when that file is out of date
import '../../tests/browser-stub.mjs';
import fs from 'node:fs';
const dir = new URL('../../lumen/js/data/exercises/maths/', import.meta.url), file = new URL('index.js', dir);
const ids = fs.readdirSync(dir).filter((f) => f !== 'index.js' && f.endsWith('.js')).map((f) => f.slice(0, -3)).sort();
let out = '// Written by tools/exercises/maths-index.mjs: the blocks (without "rm-") of every maths exercise.\nexport default {\n';
for (const id of ids) {
  const { bank } = await import(new URL(`${id}.js`, dir));
  const byCourse = {}; // mathematik: '01-1 01-2 …'
  for (const key of Object.keys(bank).filter((k) => bank[k].length)) {
    const [, course, block] = /^(.*?)-(\d+-\d+)$/.exec(key);
    (byCourse[course] ||= []).push(block);
  }
  out += `  ${id}: {\n`;
  for (const [course, blocks] of Object.entries(byCourse).sort()) {
    const lines = [''];
    for (const b of blocks.sort()) if (lines.at(-1).length + b.length > 118) lines.push(b); else lines[lines.length - 1] += `${lines.at(-1) && ' '}${b}`;
    out += `    '${course}':\n${lines.map((l, i) => `      '${l}${i < lines.length - 1 ? ' ' : ''}'`).join(' +\n')},\n`;
  }
  out += '  },\n';
}
out += '};\n';
if (process.argv.includes('--check')) {
  if (fs.readFileSync(file, 'utf8') !== out) { console.error('js/data/exercises/maths/index.js is out of date: run node tools/exercises/maths-index.mjs'); process.exit(1); }
} else fs.writeFileSync(file, out);
