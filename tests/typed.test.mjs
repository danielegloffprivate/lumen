// Ways to type an answer: 'right', 'wrong', or 'told why' (not counted as a mistake: the app says what to change).
import assert from 'node:assert/strict';
import test from 'node:test';
import { app } from './app.mjs';

const { checkAnswer } = await app('math/expr.js');
const { specFrom, splitParts, askOf } = await app('math/ask.js');
const { instantiate, answerText } = await app('math/templates.js');
const verdict = (typed, spec) => { const r = checkAnswer(typed, spec); return r.ok ? 'right' : r.message ? 'told why' : 'wrong'; };
const check = (rows, spec) => {
  const wrong = rows.map(([typed, ...x]) => ({ typed, want: x.at(-1), got: verdict(typed, spec(...x)), x })).filter((r) => r.want !== r.got);
  assert.deepEqual(wrong, []);
};

// typed, value (a string is an expression), text of the task, verdict
test('one number', () => check([
  ['500 000', 500000, 'in Pa', 'right'], ["1'200", 1200, '', 'right'], ['1’200', 1200, '', 'right'],
  ['1 200', 1200, '', 'right'], ['1\u2009200,5', 1200.5, '', 'right'], ['355\u202f060 Pa', 355060, 'Druck in Pa', 'right'],
  ['1 1/2', 1.5, '', 'right'], ['-1 1/2', -1.5, '', 'right'], ['2½', 2.5, '', 'right'], ['½', 0.5, '', 'right'],
  ['2e5', 200000, '', 'right'], ['2.5e-3', 0.0025, '', 'right'], ['2E5', 200000, '', 'right'], ['2e-1', '2*e - 1', '', 'right'],
  [',5', 0.5, '', 'right'], ['10⁴', 10000, '', 'right'], ['10⁻³', 0.001, '', 'right'], ['2,5x10^-3', 0.0025, '', 'right'],
  ['2,5·10⁻³ m', 0.0025, 'Länge in m', 'right'], ['2.5e-3 m', 0.0025, 'Länge in m', 'right'], ['2e3 cm', 2000, 'Länge in m', 'told why'],
  ['log2(8)', 3, '', 'right'], ['log_2(8)', 3, '', 'right'],
  ['log₂(8)', 3, '', 'right'], ['12%', 12, 'in Prozent', 'right'], ['12 %', 12, 'Wie viel %?', 'right'],
  ['12%', 0.12, 'Wie gross ist der Anteil?', 'right'], ['3:4', 0.75, '', 'right'], ['x₁=5', 5, '', 'right'],
  ["f'(2)=5", 5, '', 'right'], ['v ≈ 5', 5, '', 'right'], ['\u20115', -5, '', 'right'], ['﹣5', -5, '', 'right'],
  ['+5', 5, '', 'right'], ['48 km/h', 48, 'Tempo in km/h', 'right'], ['48 m/s', 48, 'Tempo in km/h', 'told why'],
  ['48kmh', 48, 'Tempo in km/h', 'told why'], ['12 cm', 12, 'Breite in cm?', 'right'], ['12 m', 12, 'Breite in cm?', 'told why'],
  ['5 kJ', 5000, 'Energie in J', 'told why'], ['80 min', 80, 'in min', 'right'], ['80 Minuten', 80, 'in min', 'right'],
  ['24 Samen', 24, 'Wie viele Samen?', 'right'], ['5 cm', 5, 'Wie viel?', 'told why'],
  ['5 kg m/s', 5, 'in $\\mathrm{kg\\,m/s}$', 'right'], ['5 J/(kg K)', 5, 'in $\\frac{J}{kg K}$', 'told why'],
  ['CHF 12.50', 12.5, '', 'right'], ["1'200.-", 1200, '', 'right'], ['30°', 30, 'Winkel in Grad', 'right'],
  ['30°', 'pi/6', '', 'right'], ['sin(30°)', 0.5, '', 'right'], ['sin(30)', 0.5, '', 'told why'], ['sin 30°', 0.5, '', 'right'],
  ['20 °C', 20, 'Temperatur in °C', 'right'], ['20 K', 20, 'Temperatur in °C', 'told why'], ['3 pi', '3*pi', '', 'right'],
  ['3π cm', '3*pi', 'in cm', 'right'], ['104', 104.4, 'in km/h', 'right'], ['104.4', 104.4, '', 'right'],
  ['105', 104.4, '', 'wrong'], ['1.04', 1.035, 'Wachstumsfaktor', 'told why'], ['1.03', 1.035, 'Wachstumsfaktor', 'told why'],
  ['1.035', 1.035, 'Wachstumsfaktor', 'right'], ['309', 310.15, 'auf zwei Dezimalen', 'wrong'],
  ['310.15', 310.15, 'auf zwei Dezimalen', 'right'], ['310.2', 310.15, 'auf zwei Dezimalen', 'told why'],
  ['948.24', 956.92, 'auf 2 Dezimalen', 'wrong'], ['956.92', 956.9187, 'auf 2 Dezimalen', 'right'],
  ['956.9187', 956.9187, 'auf 2 Dezimalen', 'right'], ['2.5', 2.47, 'auf 3 Dezimalen', 'told why'],
  ['2.47', 2.47, 'auf 3 Dezimalen', 'right'], ['16', '230/14', '(auf eine ganze Zahl)', 'right'],
  ['16.43', '230/14', '(auf eine ganze Zahl)', 'right'], ['17', '230/14', '(auf eine ganze Zahl)', 'wrong'],
  ['0.403', 0.4, 'auf 2 Dezimalen', 'wrong'], ['0.4', 0.4, 'auf 2 Dezimalen', 'right'], ['72.6', 72.39, 'auf eine ganze Zahl', 'wrong'],
  ['17.01', 17, '', 'wrong'], ['162.10', 162, '', 'wrong'], ['1000.50', 1000, '', 'wrong'], ['2024.50', 2025, '', 'wrong'],
  ['117', 116.88, '', 'right'], ['327', 327.15, '', 'right'], ['486', 486.17, '', 'right'],
  ['6,85*10^-5', 0.000068476, '', 'right'], ['3.01*10^23', 3.011e+23, '', 'right'], ['3.0*10^23', 3.011e+23, '', 'told why'],
  ['3*10^23', 3.011e+23, '', 'wrong'], ['1/3', '1/3', '', 'right'], ['0.33', '1/3', '', 'told why'],
  ['0.333', '1/3', '', 'right'], ['0.3', '1/3', '', 'wrong'], ['37', '37.004', 'auf 2 Dezimalen', 'right'],
  ['0.063', 0.0625, '', 'told why'], ['0.0625', 0.0625, '', 'right'],
  ['3.46', 'round(3.456,2)', 'Runde 3.456 auf 2 Dezimalen', 'right'],
  ['3.456', 'round(3.456,2)', 'Runde 3.456 auf 2 Dezimalen', 'wrong'], ['0.384615', 'round(5/13,4)', 'auf 4 Dezimalen', 'right'],
  ['5/13', 'round(5/13,4)', 'auf 4 Dezimalen', 'right'], ['0', '0.00004', 'auf 2 Dezimalen', 'wrong'], ['0', 0, '', 'right'],
  ['1/0', 5, '', 'told why'], ['abc', 5, '', 'told why'], ['(3+4', 7, '', 'told why'], ['3*', 7, '', 'told why'],
  ['5;6', 5, '', 'told why'], ['', '5', '', 'told why'], ['5!', 120, '', 'right'], ['3 000 000', 3000000, '', 'right'],
  ['1/√2', 'sqrt(2)/2', '', 'right'], ['2/√2', 'sqrt(2)/2', '', 'wrong'], ['5/pi', '5/pi', '', 'right'], ['3/ln(2)', '3/ln(2)', '', 'right'],
  ['1/e', '1/e', '', 'right'], ['1/sin(30°)', 2, '', 'right'], ['8 1/s', 8, 'Frequenz in 1/s', 'right'], ['9Pi', '9*pi', '', 'right'],
  ['1  1/2', 1.5, '', 'right'], ['33,3 %', '1/3', 'Wahrscheinlichkeit', 'right'], ['33 %', '1/3', 'Wahrscheinlichkeit', 'told why'],
  ['33,4 %', '1/3', 'Wahrscheinlichkeit', 'wrong'], ['12 Prozent', 0.12, 'Anteil', 'right'], ['0,333…', '1/3', '', 'right'], ['2.5.', 2.5, '', 'right'],
  ['ca. 28,3', '9*pi', '', 'right'], ['~28.3', '9*pi', '', 'right'], ['tan⁻¹(0,75)', 'atan(0.75)*180/pi', 'Winkel in Grad', 'right'],
  ['9.11*10^-31', 9.109e-31, 'Masse in kg', 'right'], ['9.12*10^-31', 9.109e-31, 'Masse in kg', 'wrong'], ['0', 9.109e-31, 'Masse in kg', 'wrong'],
  ['0', 'sin(pi)', '', 'right'], ['0', '3*cos(pi/2)', '', 'right'], ['0', '0.3-3*0.1', '', 'right'],
  ['tan(30°)*5', '5*tan(pi/6)', '', 'right'], ['4,2 Fr.', 4.2, 'Preis in Fr.', 'right'],
], (v, prompt) => specFrom({ kind: 'number', exprs: [String(v).replace(/e\+?(-?\d+)/, '*10^($1)')] }, prompt)));

// typed, solutions, verdict
test('several solutions', () => check([
  ['-1 ∨ 3', [-1, 3], 'right'], ['L={-1,3}', [-1, 3], 'right'], ['L = {-1; 3}', [3, -1], 'right'], ['±2', [-2, 2], 'right'],
  ['x=-1 oder x=3', [-1, 3], 'right'], ['-1, 3', [-1, 3], 'right'], ['-1,3', [-1, 3], 'right'], ['1.5; 2', [1.5, 2], 'right'],
  ['1,5; 2', [1.5, 2], 'right'], ['5', [5, 4], 'told why'], ['x₁=-1; x₂=3', [-1, 3], 'right'], ['x1,2 = ±2', [-2, 2], 'right'],
  ['5;5', [5, 4], 'wrong'], ['1±sqrt(2)', ['1+sqrt(2)', '1-sqrt(2)'], 'right'],
], (v) => specFrom({ kind: 'set', exprs: v.map(String) }, '')));

test('several solutions in a fixed order', () => check([
  ['4;5', [5, 4], 'wrong'], ['5;4', [5, 4], 'right'],
], (v) => ({ ...specFrom({ kind: 'set', exprs: v.map(String) }, ''), ordered: true })));

// typed, solution, variable, text of the task, verdict
test('expressions', () => check([
  ['3*cos(3*x)', '3*cos(3*x)', 'x', '', 'right'], ['3cos 3x', '3*cos(3*x)', 'x', '', 'right'],
  ['3 cos(3x)', '3*cos(3*x)', 'x', '', 'right'], ['sin2x', 'sin(2*x)', 'x', '', 'right'],
  ['sin²(x)', 'sin(x)^2', 'x', '', 'right'], ['sin²x', 'sin(x)^2', 'x', '', 'right'],
  ['sin^2 x cos x', 'sin(x)^2*cos(x)', 'x', '', 'right'], ['a_n=2n', '2*n', 'n', '', 'right'],
  ["f'(x) = 2x", '2*x', 'x', '', 'right'], ['X^2', 'x^2', 'x', '', 'right'], ['x²', 'x^2', 'x', '', 'right'],
  ['x²+C', 'x^2', 'x', 'Stammfunktion', 'right'], ['x²+C', 'x^2', 'x', '', 'told why'], ['e^(2x)', 'exp(2*x)', 'x', '', 'right'],
  ['2e^x', '2*exp(x)', 'x', '', 'right'], ['ln x', 'ln(x)', 'x', '', 'right'], ['x ln x', 'x*ln(x)', 'x', '', 'right'],
  ['√(x+1)', 'sqrt(x+1)', 'x', '', 'right'], ['2x+1=y', '2*x+1', 'x', '', 'right'],
  ['sin⁻¹(x/4)', 'asin(x/4)', 'x', '', 'right'], ['1/2 x²', 'x^2/2', 'x', '', 'right'], ['x 1/2', 'x/2', 'x', '', 'right'],
  ['3z', '3*x', 'x', '', 'told why'],
], (e, v, prompt) => specFrom({ kind: 'expression', exprs: [e], vars: [v] }, prompt)));

test('solutions: very small numbers are not shown as 0, and no explanation rounds more coarsely than the answer field allows', () => {
  const make = (expr, step) => instantiate({ id: 't', text: 'Berechne den Wert.', params: [{ name: 'a', min: 1, max: 1, step: 1 }], answers: [{ label: 'x', kind: 'number', exprs: [expr] }], steps: [step] });
  assert.equal(answerText(make('a*10^(-11)', '').answers[0]), 'x = 10^{-11}');
  assert.equal(answerText(make('a*sin(pi)', '').answers[0]), 'x = 0');
  assert.equal(make('a*0.89185', '$x \\approx {=round(a*0.89185,2)}$').steps[0], '$x \\approx 0{,}892$');
  assert.equal(make('a*24063.0912', '$x \\approx {=a*24063.0912}$').steps[0], '$x \\approx 24\\,063{,}09$');
});

test('the rounding rule of a task reaches every part it is meant for', () => {
  const places = (end) => splitParts(`Gegeben. a) Weg? b) Zeit? c) Anzahl? ${end}`, ['a', 'b', 'c']).parts.map((p) => askOf(p.text)?.places);
  assert.deepEqual(places('Gib alle Ergebnisse auf 2 Dezimalen an, c) auf 3 Dezimalen.'), [2, 2, 3]);
  assert.deepEqual(places('Runde a) bis b) auf 2 Dezimalen, c) auf eine ganze Zahl.'), [2, 2, 0]);
});

test('in language lessons accents, endings and articles count', async () => {
  const { checkForm } = await app('core/task.js');
  const cases = [
    ['mangé', 'mangé', 'right'], ['mange', 'mangé', 'accent'], ['J’ai', "j'ai", 'right'], ['connait', 'connaît', 'right'], ['du', 'dû', 'accent'], ['sur', 'sûr', 'accent'],
    ['goût', 'gout', 'right'], ['la maison', 'le maison', 'close'], ['un', 'une', 'wrong'], ['le', 'la', 'wrong'], ['does not', "doesn't", 'right'], ["I'm doing", 'I am doing', 'right'],
    ['can’t', 'cannot', 'right'], ["won't", 'will not', 'right'], ['work', 'works', 'close'], ['a apple', 'an apple', 'close'], ['', 'a', 'empty'], ['sœur', 'soeur', 'right'], ['go', 'went', 'wrong'],
  ];
  for (const [typed, answer, want] of cases) assert.equal(checkForm(typed, [answer]), want, `${typed} for ${answer}`);
});

test('a right line on the way to the result is no mistake', async () => {
  const { checkAnswer } = await app('math/expr.js'), say = (s, value) => checkAnswer(s, { kind: 'number', value });
  for (const s of ['4x=16', '4x + 3 = 19', '-x=-4']) assert.match(say(s, 4).message || '', /line is right/, s);
  for (const s of ['4x=12', 'x=5', '5']) assert.doesNotMatch(say(s, 4).message || '', /line is right/, s);
  assert.equal(say('x=4', 4).ok, true);
});
