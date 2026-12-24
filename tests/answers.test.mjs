// Is a typed answer recognised? The way people type, not only the way the solution is written.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { app, readJson } from './app.mjs';

const { checkAnswer, calc } = await app('math/expr.js');
const { instantiate } = await app('math/templates.js');
const { detailsOf, specFrom } = await app('math/ask.js');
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

test('a factorisation counts when it is complete, however it is written', () => {
  const check = (prompt, exprs, vars, right, open, wrong = []) => {
    const spec = specFrom({ kind: 'expression', exprs: [exprs], vars }, prompt);
    for (const typed of right) assert.deepEqual([typed, checkAnswer(typed, spec).ok], [typed, true]);
    for (const typed of open) { const r = checkAnswer(typed, spec); assert.ok(!r.ok && /right/i.test(r.message), `${typed} is right, but not finished: ${r.message}`); }
    for (const typed of wrong) { const r = checkAnswer(typed, spec); assert.ok(!r.ok && !r.message, `${typed} is wrong: ${r.message}`); }
  };
  check('Zerlege $4x^2 + 28x + 24$ vollständig.', '4*(x+1)*(x+6)', ['x'],
    ['4(x+1)(x+6)', '(x+6)·4·(x+1)', '4 (x + 6) (x + 1)', '-4(-x-1)(x+6)', '2²(x+1)(x+6)', '(1+x)(6+x)*4', '4*[x+1]*[x+6]', '((x+1)*(x+6))*4', '4(X+1)(X+6)', '-(x+1)*(-4)*(x+6)', 'f(x) = 4(x+1)(x+6)'],
    ['4(x²+7x+6)', '28x+4x²+24', '(4x+4)(x+6)', '2(2x+2)(x+6)', '4(x(x+7)+6)', '4x²+4*7x+24', '(x+1)(4x+24)', '4(x²+7x)+24'], ['4(x+2)(x+3)', '(x+1)(x+6)']);
  check('Faktorisiere $7x^2 + 35x$.', '7*x*(x+5)', ['x'], ['7x(x+5)', '(x+5)*7x', 'x*7*(5+x)', '-7x(-x-5)'], ['x(7x+35)', '7(x²+5x)', '35x+7x²']);
  check('Faktorisiere $4x^2 + 20x + 25$.', '(2*x+5)^2', ['x'], ['(2x+5)²', '(2x+5)(2x+5)', '(-2x-5)^2', '(5+2x)^2', '4(x+2.5)^2', '4(x+5/2)²'], ['4x(x+5)+25', '25+20x+4x²']);
  check('Zerlege $3x^2 + 11x + 10$ in Linearfaktoren.', '(3*x+5)*(x+2)', ['x'], ['(3x+5)(x+2)', '3(x+5/3)(x+2)', '3(x+2)(x+1 2/3)'], ['x(3x+11)+10']);
  check('Faktorisiere $x^2 - 2$.', '(x-sqrt(2))*(x+sqrt(2))', ['x'], ['(x+√2)(x-√2)'], ['-2+x²']);
  check('Zerlege $3x^2 - 21x + 36$ in Linearfaktoren.', '3*(x-3)*(x-4)', ['x'], ['3(x-3)(x-4)', '(3x-9)(x-4)', '(x-3)(3x-12)'], ['3(x²-7x+12)', 'x(3x-21)+36']);
  check('Zerlege $3x^2 - 21x + 36$ vollständig in Linearfaktoren.', '3*(x-3)*(x-4)', ['x'], ['3(x-3)(x-4)'], ['(3x-9)(x-4)']);
  check('Zerlege $2a^2b - 8b^3$ vollständig.', '2*b*(a-2*b)*(a+2*b)', ['a', 'b'], ['2b(a-2b)(a+2b)', '-2b(2b-a)(a+2b)'], ['2b(a²-4b²)', 'b(2a-4b)(a+2b)', '2(a-2b)(ab+2b²)']);
  check('Berechne $(x^3 - 6x^2 + 5x + 12) : (x - 3)$.', 'x^2-3*x-4', ['x'], ['x²-3x-4', '-4-3x+x²', '(x-4)(x+1)', 'x(x-3)-4'], ['(x^3-6x^2+5x+12)/(x-3)*1', 'x²-5x+2x-4', 'x²-3x-3-1']);
  check('Multipliziere $(x - 3)(4x + 1)$ aus und fasse zusammen.', '4*x^2-11*x-3', ['x'], ['4x²-11x-3', '-3-11x+4x^2'], ['4x²+x-12x-3', 'x(4x-11)-3', '(4x+1)(x-3)'], ['4x²-11x+3']);
  check('Vereinfache $(x + 5)^2 - (x - 2)^2$.', '14*x+21', ['x'], ['14x+21', '7(2x+3)', '21+14x'], ['x²+10x+25-x²+4x-4', '10x+4x+21']);
  check('Vereinfache $\\sin(5x)\\cos(x)+\\cos(5x)\\sin(x)$.', 'sin(6*x)', ['x'], ['sin(6x)', 'sin 6x', 'sin(5x+x)', '-sin(-6x)'], ['cos(x)sin(5x)+cos(5x)sin(x)'], ['cos(6x)']);
  check("Leite $f(x) = (2x + 1)(x - 3)$ ab.", '4*x-5', ['x'], ['4x-5', '2(x-3)+(2x+1)'], []);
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
        ex.answers.forEach((a, k) => {
          if (a.kind !== 'expression') return;
          const own = t.answers[k].exprs[0].replace(/[a-z_]\w*/gi, (v) => (v in ex.scope ? `(${typed(ex.scope[v])})` : v));
          if (!ok(own, a)) wrong.push(`${file} block ${i + 1} ${t.id}: its own solution ${own} is refused`);
        });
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
