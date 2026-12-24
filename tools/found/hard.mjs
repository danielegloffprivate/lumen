// Exam-level exercises ("math.hard") for every block with calculation exercises.
//   node tools/found/hard.mjs list                       all blocks that need them
//   node tools/found/hard.mjs split <dir> <n>            share them out into n work lists
//   node tools/found/hard.mjs show <lz>-<block> …        what the block teaches and which exercises it has
//   node tools/found/hard.mjs check <parts> [block …]    check <parts>/<lz>-<block>.json (a list of 4 templates)
//   node tools/found/hard.mjs sample <parts> <block …>   concrete exercises with solution, to read through
//   node tools/found/hard.mjs blind <parts> <keys.json> <block …>   one concrete exercise each without solution; answers go to keys.json
//   node tools/found/hard.mjs grade <keys.json> <answers.json …>    compare ({"<block>.<n>": ["answer 1", …]})
//   node tools/found/hard.mjs merge <parts>              write them into the lessons
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { instantiate, answerText } from '../../lumen/js/math/templates.js';
import { checkAnswer, parse, freeVars } from '../../lumen/js/math/expr.js';

const FOUND = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../lumen/js/data/found');
const load = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const packs = fs.readdirSync(FOUND).flatMap((d) => fs.readdirSync(path.join(FOUND, d)).filter((f) => f.endsWith('.json')).map((f) => path.join(FOUND, d, f))).sort();
const blocksOf = (d) => d.groups.flatMap((g) => g.blocks);
const all = new Map(); // key → file, number
for (const f of packs) blocksOf(load(f)).forEach((b, k) => { if (b.math?.templates?.length) all.set(`${path.basename(f, '.json')}-${k + 1}`, { f, k }); });
const block = (key) => { const x = all.get(key); if (!x) throw new Error(`no such block: ${key}`); return blocksOf(load(x.f))[x.k]; };
const [cmd, ...rest] = process.argv.slice(2);
const P = (dir, key) => path.join(dir, `${key}.json`);

function problems(key, list) {
  const e = [];
  if (!Array.isArray(list) || list.length !== 4) return ['needs a list of exactly 4 templates'];
  const known = new Set((block(key).math.templates || []).map((t) => t.text));
  list.forEach((t, i) => {
    const bad = (m) => e.push(`h${i + 1}: ${m}`);
    for (const k of ['title', 'skill', 'text', 'hint']) if (typeof t[k] !== 'string' || !t[k].trim()) bad(`${k} missing`);
    if (!Array.isArray(t.steps) || t.steps.length < 3) bad('steps: at least 3');
    if (!Array.isArray(t.answers) || !t.answers.length || t.answers.length > 4) return bad('answers: 1 to 4');
    if (!(t.params || []).length) bad('params missing');
    if (known.has(t.text)) bad('same text as an exercise that exists');
    const raw = JSON.stringify(t);
    if (/\u00df/.test(raw)) bad('Eszett: write ss');
    if (/\p{Extended_Pictographic}/u.test(raw)) bad('emoji');
    const exprs = [...t.answers.flatMap((a) => a.exprs || []), ...(t.derived || []).map((d) => d.expr), ...(t.constraints || [])];
    exprs.forEach((x) => { if (/(?<![\w.])\d+(\.\d+)?e[-+]?\d/.test(x)) bad(`write 2*10^(-7), not ${x}`); });
    t.answers.forEach((a) => {
      if (!['number', 'set', 'expression'].includes(a.kind)) bad(`kind ${a.kind}`);
      if (t.answers.length > 1 && !a.label) bad('several answers: each needs a label');
      if (a.kind === 'expression' && !(a.vars?.length && a.display)) bad('expression needs vars and display');
    });
    const seen = new Set();
    let ok = 0;
    draws: for (let n = 0; n < 60; n++) {
      const x = instantiate(t);
      if (!x) continue;
      ok++; seen.add(x.text);
      const txt = [x.text, x.hint, ...x.steps, ...x.answers.map((a) => a.label + (a.display || ''))].join('\n');
      const left = /\{=[^{}]*\}|NaN|undefined|Infinity/.exec(txt);
      if (left) { bad(`not filled in: ${left[0]}`); break; }
      if ((txt.match(/\$/g) || []).length % 2) { bad('odd number of $'); break; }
      const sign = /.{0,25}(\+ -\d|--\d|- -\d|\+ \+).{0,15}/.exec(txt);
      if (sign) { bad(`double sign: ${sign[0]}`); break; }
      for (const [k, a] of x.answers.entries()) {
        if (a.kind === 'expression') {
          const names = new Set([...Object.keys(x.scope), ...a.vars]);
          const stray = [...freeVars(parse(t.answers[k].exprs[0], { decimalComma: false, names }))].filter((v) => !names.has(v));
          if (stray.length) { bad(`unknown name ${stray}`); break draws; }
          if (!Number.isFinite(a.fn(Object.fromEntries(a.vars.map((v) => [v, 0.7]))))) { bad('expression has no value at 0.7'); break draws; }
          continue;
        }
        const values = a.kind === 'set' ? a.values : [a.value];
        const odd = values.find((v) => Math.abs(v) > 1e9 || (v !== 0 && Math.abs(v) < 1e-4));
        if (odd !== undefined) { bad(`answer ${odd}: choose a unit that gives a handy number`); break draws; }
        if (new Set(values.map((v) => v.toFixed(9))).size < values.length) { bad('set with two equal values: add a constraint'); break draws; }
      }
    }
    if (ok < 57 && ok && !e.some((m) => m.startsWith(`h${i + 1}: `))) bad(`only ${ok} of 60 draws work: check params and constraints`);
    if (!ok) bad('no draw works: check params, derived and constraints');
    if (ok > 50 && seen.size < 5) bad(`only ${seen.size} different exercises: widen the params`);
  });
  return [...new Set(e)];
}

if (cmd === 'list') console.log([...all.keys()].join('\n'));
if (cmd === 'split') {
  const keys = [...all.keys()], n = +rest[1];
  for (let i = 0; i < n; i++) {
    const part = keys.slice(Math.round((i * keys.length) / n), Math.round(((i + 1) * keys.length) / n));
    fs.writeFileSync(path.join(rest[0], `${String(i).padStart(2, '0')}.txt`), part.join(' '));
    console.log(i, part.length, part[0], part.at(-1));
  }
}
if (cmd === 'show') for (const key of rest) {
  const b = block(key), m = b.math;
  console.log(`\n######## ${key}  ${b.title}\nKEY POINTS: ${b.keyPoints.join(' | ')}`);
  console.log('FORMULAS:', (m.formulas || []).map((f) => `${f.name}: $${f.latex}$ (${f.explain || ''})`).join(' ; '));
  (m.workedExamples || []).slice(-2).forEach((w) => console.log(`WORKED EXAMPLE: ${w.problem} → ${w.result}`));
  m.templates.forEach((t) => console.log(`EXISTS (level ${t.difficulty}) ${t.title}: ${instantiate(t)?.text || t.text}`));
}
if (cmd === 'check') {
  const [dir, ...keys] = rest;
  const list = keys.length ? keys : [...all.keys()];
  let n = 0;
  for (const key of list) {
    let e;
    try { e = problems(key, load(P(dir, key))); } catch (x) { e = [x.message]; }
    if (e.length) { n++; console.log(`${key}:\n${e.map((x) => `  - ${x}`).join('\n')}`); }
  }
  console.log(n ? `${n} blocks need work (of ${list.length})` : `all fine (${list.length} blocks)`);
}
if (cmd === 'sample') {
  const [dir, ...keys] = rest;
  for (const key of keys) load(P(dir, key)).forEach((t, i) => {
    const x = instantiate(t);
    console.log(`\n# ${key}.${i + 1} ${x.title}\n${x.text}\nHINT ${x.hint}\n${x.steps.map((s, k) => `  ${k + 1}. ${s}`).join('\n')}\nANSWER ${x.answers.map(answerText).join(' ; ')}`);
  });
}
if (cmd === 'blind') {
  const [dir, out, ...keys] = rest;
  const got = {};
  for (const key of keys) load(P(dir, key)).forEach((t, i) => {
    const x = instantiate(t);
    got[`${key}.${i + 1}`] = { scope: x.scope };
    console.log(`\n# ${key}.${i + 1}\n${x.text}\nWANTED: ${x.answers.map((a) => `${a.label || '?'} [${a.kind}${a.vars ? ` in ${a.vars}` : ''}]`).join(' ; ')}`);
  });
  fs.writeFileSync(out, JSON.stringify({ dir, got }));
}
if (cmd === 'grade') {
  const { dir, got } = load(rest[0]);
  const ans = Object.assign({}, ...rest.slice(1).map(load));
  let n = 0, bad = 0;
  for (const [id, { scope }] of Object.entries(got)) {
    const dot = id.lastIndexOf('.'), t = load(P(dir, id.slice(0, dot)))[id.slice(dot + 1) - 1];
    // the same numbers again: every param fixed
    const x = instantiate({ ...t, params: (t.params || []).map((p) => ({ name: p.name, min: scope[p.name], max: scope[p.name], step: 1 })) });
    n++;
    if (!ans[id]) { console.log(`${id}: no answer`); bad++; continue; }
    const wrong = x.answers.map((a, k) => { const u = String(ans[id][k] ?? ''); return { a, u, r: checkAnswer(u, a) }; }).filter((y) => !y.r.ok);
    if (!wrong.length) continue;
    bad++;
    console.log(`\n${id}: ${x.text}\n${wrong.map((y) => `   ${y.a.label}: answered «${y.u}» key ${answerText(y.a)} ${y.r.message || ''}`).join('\n')}\n   STEPS ${x.steps.join(' / ')}`);
  }
  console.log(`${n} exercises, ${bad} answered differently`);
}
if (cmd === 'merge') {
  const byFile = new Map();
  for (const [key, x] of all) byFile.set(x.f, [...(byFile.get(x.f) || []), [key, x.k]]);
  let n = 0;
  for (const [f, list] of byFile) {
    const raw = fs.readFileSync(f, 'utf8'), d = JSON.parse(raw), bs = blocksOf(d);
    for (const [key, k] of list) {
      if (!fs.existsSync(P(rest[0], key))) continue;
      bs[k].math.hard = load(P(rest[0], key)).map((t, i) => ({ id: `h${i + 1}`, title: t.title, skill: t.skill, difficulty: 3, text: t.text, params: t.params || [], derived: t.derived || [], constraints: t.constraints || [], answers: t.answers, hint: t.hint, steps: t.steps }));
      n++;
    }
    fs.writeFileSync(f, JSON.stringify(d, null, raw.trim().includes('\n') ? 1 : 0) + (raw.endsWith('\n') ? '\n' : ''));
  }
  console.log(`${n} blocks written`);
}
