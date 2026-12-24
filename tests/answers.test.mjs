// Is a typed answer recognised? The way people type, not only the way the solution is written.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { app, readJson } from './app.mjs';

const { checkAnswer, calc } = await app('math/expr.js');
const { instantiate } = await app('math/templates.js');
const { detailsOf } = await app('math/ask.js');
const ok = (typed, spec) => checkAnswer(typed, spec).ok;
const number = (value) => ({ kind: 'number', value });
const set = (...values) => ({ kind: 'set', values });
const expression = (src, vars = ['x']) => ({ kind: 'expression', vars, fn: (at) => calc(src, at) });

test('numbers: comma, point, fraction and calculation', () => {
  for (const typed of ['0,5', '0.5', '.5', '1/2', '2/4', 'x = 0,5', '2^-1', 'sqrt(0,25)']) assert.ok(ok(typed, number(0.5)), typed);
  for (const typed of ['0,6', '5', '-0,5', '', 'abc', '1/0']) assert.ok(!ok(typed, number(0.5)), typed);
  assert.ok(ok('−3', number(-3)), 'typographic minus');
});

test('numbers: sensible rounding counts, rough guessing does not', () => {
  assert.ok(ok('0,333', number(1 / 3)));
  assert.ok(ok('3,14', number(Math.PI)));
  assert.ok(!ok('3', number(Math.PI)));
  assert.ok(!ok('0,3', number(1 / 3)));
});

test('sets: any order, all solutions, none too many', () => {
  for (const typed of ['-1; 3', '3; -1', 'x1 = -1, x2 = 3', '{-1; 3}', 'L = {-1; 3}', '-1 und 3']) assert.ok(ok(typed, set(-1, 3)), typed);
  for (const typed of ['-1', '3; 3', '-1; 3; 4', '1; 3']) assert.ok(!ok(typed, set(-1, 3)), typed);
});

test('expressions: every equivalent form', () => {
  const f = expression('2*x^2 - 4*x');
  for (const typed of ['2x^2-4x', '-4x+2x^2', '2x(x-2)', '2*x*(x - 2)', 'f(x) = 2x² − 4x']) assert.ok(ok(typed, f), typed);
  for (const typed of ['2x^2+4x', '2x-4', 'x', '2x^2']) assert.ok(!ok(typed, f), typed);
});

test('the question typed once more is not an answer', () => {
  const task = (text, src) => ({ ...expression(src), ...detailsOf({ kind: 'expression', text }) });
  const factors = task('Zerlege $ x^2 - 8x + 7 $ in Linearfaktoren.', '(x-1)*(x-7)');
  assert.ok(!ok('x² - 8x+7', factors));
  assert.ok(ok('(x-7)(x-1)', factors));
  assert.ok(!ok('(x^2-1):(x-1)', task('Berechne $(x^2 - 1) : (x - 1)$.', 'x+1')));
  assert.ok(ok('e^x', task('Leite $f(x) = e^x$ ab.', 'e^x')), 'here it is the result');
});

test('every exercise of the ready-made packs accepts its own solution, however it is written, and no wrong one', () => {
  const root = new URL('../lumen/js/data/found/', import.meta.url), wrong = [];
  let n = 0;
  // Full precision, written without an exponent: 1.5e-7 would be read as 1.5·e − 7.
  const typed = (v) => { const s = String(v), [m, e] = s.split('e'); return e ? `${m}*10^(${+e})` : s; };
  for (const option of fs.readdirSync(root)) {
    for (const file of fs.readdirSync(new URL(`${option}/`, root))) {
      const blocks = JSON.parse(fs.readFileSync(new URL(`${option}/${file}`, root), 'utf8')).groups.flatMap((g) => g.blocks);
      blocks.forEach((b, i) => [...(b.math?.templates || []), ...(b.math?.hard || [])].forEach((t) => {
        const ex = instantiate(t);
        if (!ex) return wrong.push(`${file} block ${i + 1} ${t.id}: no valid numbers found`);
        for (const a of ex.answers.filter((x) => x.kind !== 'expression')) {
          n++;
          const say = (answer, what) => wrong.push(`${file} block ${i + 1} ${t.id}: ${answer} for ${a.label || 'the result'} is ${what}`);
          const answer = a.kind === 'set' ? a.values.map(typed).join('; ') : typed(a.value);
          const ways = [answer, answer.replaceAll('.', ',')];
          if (a.kind === 'number' && a.unit) ways.push(`${answer} ${a.unit.text}`);
          for (const w of ways) if (!ok(w, a)) say(w, 'refused');
          if (a.kind === 'number' && a.value) for (const f of [-1, 10, 2, 0.5]) if (ok(typed(a.value * f), a)) say(typed(a.value * f), 'accepted');
        }
      }));
    }
  }
  assert.ok(n > 1000, `only ${n} answers checked`);
  assert.deepEqual(wrong.slice(0, 10), [], `${wrong.length} of ${n}`);
});

test('two values with their own names count only in their order', async () => {
  const { packToTopic } = await app('core/schema.js'), { specFrom } = await app('math/ask.js'), { checkAnswer } = await app('math/expr.js');
  const { blocks } = packToTopic(await readJson('js/data/found/sf-physik-am/sf-physik-am-29.json'));
  const spec = specFrom(blocks[0].story.scenes[8].practice[1]);
  assert.deepEqual([checkAnswer('5; 4', spec).ok, checkAnswer('4; 5', spec).ok], [true, false]);
});

test('long numbers in a solution stand in groups of three, and typing them that way is right', async () => {
  const { answerText } = await app('math/templates.js'), { groupTex, checkAnswer } = await app('math/expr.js');
  assert.equal(answerText({ kind: 'number', label: 'a', value: 31244900000 }), 'a = 31\\,244\\,900\\,000');
  assert.equal(groupTex('0.123456 + 1{,}23456 + 1234 + 12345.678'), '0.123456 + 1{,}23456 + 1234 + 12\\,345.678');
  for (const typed of ['31244900000', '31 244 900 000', '31\u202f244\u202f900\u202f000']) assert.ok(checkAnswer(typed, { kind: 'number', value: 31244900000 }).ok, typed);
});
