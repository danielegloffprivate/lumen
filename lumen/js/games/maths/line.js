// Line by line: Lumen says what to do on both sides, you write the next line, until the letter stands alone.
import { exercise, h, rich, tex, R, plus, poly, frac, lineTex, readLine, same, size, linesEl, mathInput, gcd, num } from './kit.js';

/* A task: { goal, start: '3x-4=2', names?, positive?, steps: [{ do: 'German instruction', op: 'LaTeX after the bar', line: 'next line', why? }] }
   A line with "or": two solutions, e.g. ['x=3', 'x=-3'] — typed as "x = 3; x = -3". */
const S = (say, op, line, why) => ({ do: say, op, line, why });
const add = (n, line) => S(n > 0 ? `Addiere ${n} auf beiden Seiten` : `Subtrahiere ${-n} auf beiden Seiten`, plus(n), line);
const addX = (n, line) => S(`${n > 0 ? 'Addiere' : 'Subtrahiere'} auf beiden Seiten $${poly([Math.abs(n), 0])}$`, `${n > 0 ? '+' : '-'} ${poly([Math.abs(n), 0])}`, line);
const div = (n, line) => S(`Dividiere beide Seiten durch ${num(n)}`, n < 0 ? `:(${n})` : `:${n}`, line);
const mul = (n, line) => S(`Multipliziere beide Seiten mit ${num(n)}`, `\\cdot ${n < 0 ? `(${n})` : n}`, line);
const re = (say, line) => S(say, '\\text{umformen}', line);
const LOESE = 'Löse die Gleichung nach $x$ auf.';

/* ---------------- linear ---------------- */
const twoSteps = () => { const x = R.int(-9, 9), a = R.int(2, 9), b = R.int(-12, 12, 0), c = a * x + b; return { goal: LOESE, start: `${poly([a, b])}=${c}`, steps: [add(-b, `${a}x=${c - b}`), div(a, `x=${x}`)] }; };
const xBoth = () => {
  const x = R.int(-8, 8), c = R.int(-5, 6, 0), k = R.int(2, 6), a = c + k, b = R.int(-10, 10, 0), d = k * x + b;
  if (!a) return xBoth();
  return { goal: LOESE, start: `${poly([a, b])}=${poly([c, d])}`, steps: [addX(-c, `${poly([k, b])}=${d}`), add(-b, `${k}x=${d - b}`), div(k, `x=${x}`)] };
};
const bracket = () => {
  const x = R.int(-7, 7), a = R.int(2, 5), b = R.int(-6, 6, 0), c = R.int(-4, 6, 0, a), k = a - c, d = a * b + k * x;
  if (Math.abs(k) < 2) return bracket();
  return { goal: LOESE, start: `${a}(x${plus(b)})=${poly([c, d])}`, steps: [re('Multipliziere links die Klammer aus', `${poly([a, a * b])}=${poly([c, d])}`), addX(-c, `${poly([k, a * b])}=${d}`), add(-a * b, `${k}x=${d - a * b}`), div(k, `x=${x}`)] };
};
const fraction = () => {
  const n = R.int(2, 5), a = R.int(2, 6), b = R.int(-8, 8, 0), c = R.int(2, 9), t = n * c - b;
  if (t % a || a === n) return fraction();
  return { goal: LOESE, start: `(${poly([a, b])})/${n}=${c}`, steps: [mul(n, `${poly([a, b])}=${n * c}`), add(-b, `${a}x=${t}`), div(a, `x=${t / a}`)] };
};
const fracX = () => {
  const n = R.int(2, 4), k = R.int(1, 3), x = R.int(-6, 9), a = k + n, b = R.int(-9, 9, 0);
  if ((a * x + b) % n) return fracX();
  const c = (a * x + b) / n - x; if (!c) return fracX();
  return { goal: LOESE, start: `(${poly([a, b])})/${n}=x${plus(c)}`, steps: [S(`Multipliziere beide Seiten mit ${n}`, `\\cdot ${n}`, `${poly([a, b])}=${poly([n, n * c])}`), addX(-n, `${poly([k, b])}=${n * c}`), add(-b, k === 1 ? `x=${x}` : `${k}x=${n * c - b}`), ...(k === 1 ? [] : [div(k, `x=${x}`)])] };
};

/* ---------------- quadratic, roots, fractions ---------------- */
const square = () => {
  const r = R.int(2, 9), a = R.int(2, 5), b = R.int(-20, 20, 0);
  return { goal: 'Bestimme beide Lösungen.', start: `${poly([a, 0, b])}=${a * r * r + b}`, steps: [add(-b, `${a}x^2=${a * r * r}`), div(a, `x^2=${r * r}`), S('Ziehe auf beiden Seiten die Wurzel. Denke an beide Vorzeichen', '\\pm\\sqrt{\\;}', [`x=${r}`, `x=-${r}`], 'Auch die negative Zahl ergibt im Quadrat das Richtige.')] };
};
const factorOut = () => {
  const r = R.int(-8, 8, 0), a = R.int(2, 5);
  return { goal: 'Bestimme beide Lösungen.', start: `${a}x^2=${a * r}x`, steps: [addX(-a * r, `${poly([a, -a * r, 0])}=0`), re(`Klammere links $${a}x$ aus`, `${a}x(x${plus(-r)})=0`), S('Ein Produkt ist null, wenn ein Faktor null ist. Gib beide Lösungen an', '\\text{Nullprodukt}', ['x=0', `x=${r}`])] };
};
const complete = () => {
  const p = R.int(-6, 6, 0), r = R.int(1, 7), c = p * p - r * r;
  if (!c) return complete();
  return { goal: 'Löse mit quadratischer Ergänzung.', start: `${poly([1, 2 * p, c])}=0`, steps: [add(-c, `${poly([1, 2 * p, 0])}=${-c}`), S(`Addiere auf beiden Seiten ${p * p}, die quadratische Ergänzung`, `+${p * p}`, `${poly([1, 2 * p, p * p])}=${r * r}`), re('Schreibe die linke Seite als Quadrat einer Klammer', `(x${plus(p)})^2=${r * r}`), S('Ziehe die Wurzel und löse nach $x$ auf. Gib beide Lösungen an', '\\pm\\sqrt{\\;}', [`x=${r - p}`, `x=${-r - p}`])] };
};
const vieta = () => {
  const a = R.int(-7, 7, 0), b = R.int(-7, 7, 0, a, -a), d = R.int(-9, 9, 0), s = -(a + b), q = a * b;
  return { goal: 'Bestimme beide Lösungen durch Faktorisieren.', start: `${poly([1, s, q + d])}=${d}`, steps: [add(-d, `${poly([1, s, q])}=0`), re('Zerlege die linke Seite in zwei Klammern', `(x${plus(-a)})(x${plus(-b)})=0`), S('Lies beide Lösungen ab', '\\text{Nullprodukt}', [`x=${a}`, `x=${b}`])] };
};
const root = () => {
  const r = R.int(2, 7), a = R.int(2, 5), b = R.int(-9, 12, 0), d = R.int(-6, 8, 0);
  if ((r * r - b) % a) return root();
  return { goal: 'Isoliere die Wurzel und quadriere dann.', start: `sqrt(${poly([a, b])})${plus(d)}=${r + d}`, steps: [add(-d, `sqrt(${poly([a, b])})=${r}`), S('Quadriere beide Seiten', '(\\;)^2', `${poly([a, b])}=${r * r}`), add(-b, `${a}x=${r * r - b}`), div(a, `x=${(r * r - b) / a}`)] };
};
const denominator = () => {
  const x = R.int(-6, 9, 0), b = R.int(-7, 7, 0), k = R.int(2, 9), n = k * (x + b);
  if (!(x + b) || x === -b) return denominator();
  return { goal: `Löse nach $x$ auf ($x \\neq ${-b}$).`, start: `${n}/(x${plus(b)})=${k}`, steps: [S(`Multipliziere beide Seiten mit dem Nenner $x${plus(b)}$`, `\\cdot (x${plus(b)})`, `${n}=${k}(x${plus(b)})`), S(`Dividiere beide Seiten durch ${k}`, `:${k}`, `${x + b}=x${plus(b)}`), { ...add(-b, `${x}=x`), why: 'Die Seiten darfst du am Schluss vertauschen: $x$ steht allein.' }] };
};
const biquad = () => {
  const a = R.int(1, 3), b = R.int(a + 1, 5), A = a * a, B = b * b;
  return { goal: 'Ersetze $x^2$ durch $u$ und bestimme zuerst $u$.', start: `${poly([1, 0, -(A + B), 0, A * B])}=0`, steps: [S('Setze $u = x^2$ ein', 'u = x^2', `${poly([1, -(A + B), A * B], 'u')}=0`), re('Zerlege die linke Seite in zwei Klammern', `(u-${A})(u-${B})=0`), S('Lies beide Lösungen für $u$ ab', '\\text{Nullprodukt}', [`u=${A}`, `u=${B}`], `Danach ziehst du je die Wurzel: $x = \\pm ${a}$ und $x = \\pm ${b}$.`)] };
};

/* ---------------- exponential, trig, tangents ---------------- */
const expo = () => {
  const b = R.pick([2, 3, 5]), n = R.int(2, 4), a = R.int(2, 6), k = R.int(-4, 4, 0), P = b ** n;
  return { goal: LOESE, start: `${a}*${b}^(x${plus(k)})=${a * P}`, steps: [div(a, `${b}^(x${plus(k)})=${P}`), S(`Schreibe die rechte Seite als Potenz von ${b}`, '\\text{umformen}', `${b}^(x${plus(k)})=${b}^${n}`), S('Gleiche Basis: Setze die Exponenten gleich', '\\text{Exponenten}', `x${plus(k)}=${n}`), add(-k, `x=${n - k}`)] };
};
const ln = () => {
  const a = R.int(2, 6), k = R.int(2, 5), c = R.int(2, 9);
  return { goal: 'Löse nach $x$ auf. Den Logarithmus lässt du stehen.', start: `${a}*e^(${k}x)=${a * c}`, steps: [div(a, `e^(${k}x)=${c}`), S('Wende auf beiden Seiten den natürlichen Logarithmus an', '\\ln', `${k}x=ln(${c})`), div(k, `x=ln(${c})/${k}`)] };
};
const tangent = () => {
  const m = R.int(-5, 5, 0, 1, -1), x0 = R.int(-4, 4, 0), y0 = R.int(-6, 6, 0), q = y0 - m * x0;
  return { goal: 'Bringe die Tangente in die Form $y = mx + q$.', start: `y${plus(-y0)}=${m}(x${plus(-x0)})`, steps: [re('Multipliziere rechts die Klammer aus', `y${plus(-y0)}=${poly([m, -m * x0])}`), add(y0, `y=${poly([m, q])}`)] };
};
const lineForm = () => {
  const m = R.int(-4, 4, 0, 1, -1), q = R.int(-6, 6, 0), b = R.int(2, 5), a = -m * b, c = q * b;
  return { goal: 'Löse die Koordinatenform nach $y$ auf.', start: `${poly([a, 0])}+${b}y=${c}`, steps: [S(`${a > 0 ? 'Subtrahiere' : 'Addiere'} auf beiden Seiten $${Math.abs(a)}x$`, `${a > 0 ? '-' : '+'} ${Math.abs(a)}x`, `${b}y=${poly([-a, c])}`), div(b, `y=${poly([m, q])}`)] };
};
const inequality = () => { // written as an equation: where is the boundary?
  const x = R.int(-7, 7), a = -R.int(2, 6), b = R.int(-10, 10, 0), c = a * x + b;
  return { goal: `Löse $${poly([a, b])} < ${c}$. Suche zuerst die Grenze: Rechne mit «=» statt «<».`, start: `${poly([a, b])}=${c}`, steps: [add(-b, `${a}x=${c - b}`), { ...div(a, `x=${x}`), why: `Du hast durch eine negative Zahl geteilt, also dreht sich das Zeichen: $x > ${x}$.` }] };
};

/* ---------------- rearranging physics formulas ---------------- */
const F = (goal, start, steps, names) => () => ({ goal, start, names, positive: true, steps: steps.map((s) => S(...s)) });
const M = (x) => [`Multipliziere beide Seiten mit $${x}$`, `\\cdot ${x}`], D = (x) => [`Dividiere beide Seiten durch $${x}$`, `:${/[+-]|\s/.test(x) ? `(${x})` : x}`];
const SQ = ['Ziehe auf beiden Seiten die Wurzel (nur das positive Ergebnis zählt)', '\\sqrt{\\;}'];
const ohm = F('Löse $U = R \\cdot I$ nach $I$ auf.', 'U=R*I', [[...D('R'), 'U/R=I']]);
const speed = F('Löse nach $t$ auf.', 'v=s/t', [[...M('t'), 'v*t=s'], [...D('v'), 't=s/v']]);
const accel = F('Löse nach $t$ auf.', 'v=v0+a*t', [['Subtrahiere auf beiden Seiten $v_0$', '- v_0', 'v-v0=a*t'], [...D('a'), '(v-v0)/a=t']], ['v0']);
const fall = F('Löse nach $t$ auf.', 's=1/2*a*t^2', [[...M('2'), '2s=a*t^2'], [...D('a'), '2s/a=t^2'], [...SQ, 'sqrt(2s/a)=t']]);
const kinetic = F('Löse nach $v$ auf.', 'E=1/2*m*v^2', [[...M('2'), '2E=m*v^2'], [...D('m'), '2E/m=v^2'], [...SQ, 'sqrt(2E/m)=v']]);
const drop = F('Wie schnell ist der Körper unten? Löse nach $v$ auf.', 'm*g*h=1/2*m*v^2', [[...D('m'), 'g*h=1/2*v^2'], [...M('2'), '2g*h=v^2'], [...SQ, 'sqrt(2g*h)=v']]);
const radial = F('Löse nach $v$ auf.', 'F=m*v^2/r', [[...M('r'), 'F*r=m*v^2'], [...D('m'), 'F*r/m=v^2'], [...SQ, 'sqrt(F*r/m)=v']]);
const spring = F('Löse nach $x$ auf.', 'E=1/2*D*x^2', [[...M('2'), '2E=D*x^2'], [...D('D'), '2E/D=x^2'], [...SQ, 'sqrt(2E/D)=x']]);
const hooke = F('Löse nach $D$ auf.', 'F=D*x', [[...D('x'), 'F/x=D']]);
const density = F('Löse nach $V$ auf ($d$ ist hier die Dichte).', 'd=m/V', [[...M('V'), 'd*V=m'], [...D('d'), 'V=m/d']]);
const depth = F('Löse nach $h$ auf ($d$ ist hier die Dichte).', 'p=d*g*h', [[...D('d'), 'p/d=g*h'], [...D('g'), 'p/(d*g)=h']]);
const press = F('Löse nach $A$ auf.', 'p=F/A', [[...M('A'), 'p*A=F'], [...D('p'), 'A=F/p']]);
const power = F('Löse nach $I$ auf.', 'P=R*I^2', [[...D('R'), 'P/R=I^2'], [...SQ, 'sqrt(P/R)=I']]);
const powerT = F('Löse nach $t$ auf.', 'P=W/t', [[...M('t'), 'P*t=W'], [...D('P'), 't=W/P']]);
const heat = F('Löse nach $c$ auf ($T$ steht hier für die Temperaturänderung).', 'Q=c*m*T', [[...D('m'), 'Q/m=c*T'], [...D('T'), 'Q/(m*T)=c']]);
const wire = F('Löse nach $A$ auf ($k$ ist hier der spezifische Widerstand).', 'R=k*l/A', [[...M('A'), 'R*A=k*l'], [...D('R'), 'A=k*l/R']]);
const wave = F('Löse nach $T$ auf ($L$ ist hier die Wellenlänge).', 'c=L/T', [[...M('T'), 'c*T=L'], [...D('c'), 'T=L/c']]);
const pendulum = F('Löse nach $l$ auf.', 'T=2pi*sqrt(l/g)', [[...D('2\\pi'), 'T/(2pi)=sqrt(l/g)'], ['Quadriere beide Seiten', '(\\;)^2', '(T/(2pi))^2=l/g'], [...M('g'), 'g*(T/(2pi))^2=l']]);
const springT = F('Löse nach $m$ auf.', 'T=2pi*sqrt(m/D)', [[...D('2\\pi'), 'T/(2pi)=sqrt(m/D)'], ['Quadriere beide Seiten', '(\\;)^2', '(T/(2pi))^2=m/D'], [...M('D'), 'D*(T/(2pi))^2=m']]);
const coulomb = F('Löse nach $r$ auf ($q$ und $Q$ sind die Ladungen).', 'F=k*q*Q/r^2', [['Multipliziere beide Seiten mit $r^2$', '\\cdot r^2', 'F*r^2=k*q*Q'], [...D('F'), 'r^2=k*q*Q/F'], [...SQ, 'r=sqrt(k*q*Q/F)']]);
const orbit = F('Löse nach $v$ auf.', 'm*v^2/r=G*m*M/r^2', [[...M('r'), 'm*v^2=G*m*M/r'], [...D('m'), 'v^2=G*M/r'], [...SQ, 'v=sqrt(G*M/r)']]);
const lorentz = F('Löse nach $r$ auf.', 'q*v*B=m*v^2/r', [[...M('r'), 'q*v*B*r=m*v^2'], [...D('v'), 'q*B*r=m*v'], ['Dividiere beide Seiten durch $qB$', ':(qB)', 'r=m*v/(q*B)']]);
const eff = F('Löse nach $Z$ auf ($n$ Wirkungsgrad, $N$ Nutzen, $Z$ zugeführte Energie).', 'n=N/Z', [[...M('Z'), 'n*Z=N'], [...D('n'), 'Z=N/n']]);
const wien = F('Löse nach $T$ auf ($L$ ist hier die Wellenlänge, $b$ die Wien-Konstante).', 'L=b/T', [[...M('T'), 'L*T=b'], [...D('L'), 'T=b/L']]);
const debroglie = F('Löse nach $v$ auf ($L$ ist hier die Wellenlänge).', 'L=h/(m*v)', [[...M('v'), 'L*v=h/m'], [...D('L'), 'v=h/(m*L)']]);
const interest = F('Löse nach $q$ auf ($q$ ist der Zinsfaktor nach zwei Jahren).', 'K=A*q^2', [[...D('A'), 'K/A=q^2'], [...SQ, 'sqrt(K/A)=q']]);
const torque = F('Hebelgesetz: Löse nach $b$ auf.', 'F*a=G*b', [[...D('G'), 'F*a/G=b']]);

const plain = (s) => /^-?[\d.]+$/.test(s);
export default exercise({
  id: 'line', name: 'Line by line', icon: 'steps', blurb: 'Lumen names the step, you write the next line',
  bank: {
    'mathematik-01-1': [twoSteps, xBoth, bracket, fraction, fracX],
    'mathematik-02-1': [complete, square], 'mathematik-02-2': [square, vieta, factorOut],
    'mathematik-04-1': [factorOut], 'mathematik-04-2': [vieta, factorOut],
    'mathematik-05-1': [biquad], 'mathematik-05-2': [root], 'mathematik-05-3': [denominator, fraction],
    'mathematik-07-1': [inequality], 'mathematik-17-2': [expo, ln], 'mathematik-44-1': [tangent], 'mathematik-73-2': [lineForm], 'mathematik-74-1': [lineForm],
    'physik-07-1': [speed], 'physik-07-2': [accel, fall], 'physik-09-2': [density], 'physik-11-1': [hooke], 'physik-13-2': [radial], 'physik-16-1': [kinetic, spring], 'physik-17-1': [drop],
    'physik-18-1': [powerT], 'physik-18-2': [eff], 'physik-19-1': [press], 'physik-19-2': [depth], 'physik-22-1': [orbit], 'physik-27-1': [heat], 'physik-31-1': [heat], 'physik-33-1': [coulomb],
    'physik-38-1': [ohm], 'physik-39-1': [wire], 'physik-40-1': [power], 'physik-43-1': [wave],
    'sf-physik-am-01-1': [springT], 'sf-physik-am-01-2': [pendulum], 'sf-physik-am-04-1': [wave], 'sf-physik-am-08-4': [accel, fall], 'sf-physik-am-09-1': [spring], 'sf-physik-am-10-1': [torque],
    'sf-physik-am-19-2': [lorentz], 'sf-physik-am-23-1': [wien], 'sf-physik-am-25-1': [debroglie], 'sf-physik-am-40-1': [interest], 'sf-physik-am-40-3': [expo, ln],
  },

  play(stage, t, ctx) {
    const o = { names: t.names, positive: t.positive };
    const lineOf = (l) => (Array.isArray(l) ? l.map((x) => lineTex(x, t.names)).join(' \\;\\text{oder}\\; ') : lineTex(l, t.names));
    const done = [{ tex: lineOf(t.start) }];
    let k = 0, helped = false;
    const draw = (first) => {
      const s = t.steps[k];
      if (s) done.at(-1).op = s.op;
      const list = h('div', { class: 'card' }, linesEl(done));
      const goal = h('p', { class: 'ex-goal' }, rich(t.goal));
      if (!s) { stage.replaceChildren(goal, list); return ctx.done(true, t.steps.at(-1).why || (helped ? 'Solved. Next time, try the lines without a look.' : 'Solved. You wrote every line yourself.')); }
      let tries = 0;
      const vars = [...new Set((t.start.match(/[A-Za-z]\d*/g) || []))];
      const many = Array.isArray(s.line);
      const field = mathInput({ kind: 'equation', vars: t.positive ? [] : [many ? s.line[0][0] : (s.line.match(/[xyu]/) || ['x'])[0]], names: t.names, pi: /pi/.test(String(s.line)), many, placeholder: many ? `${s.line[0][0]} = …; ${s.line[0][0]} = …` : t.positive ? 'left = right' : 'next line', onSubmit: check });
      const show = h('button', { class: 'btn ghost', onclick: () => { helped = true; ctx.slip(); ctx.say(); next(); } }, 'Show me this line');
      stage.replaceChildren(goal, list, h('div', { class: 'ex-do' }, h('b', null, rich(`${s.do}.`)), h('div', null, many ? 'Welche beiden Lösungen hat sie?' : 'Wie heisst die nächste Zeile?')), field.el,
        h('div', { class: 'btn-row' }, h('button', { class: 'btn primary', onclick: check }, 'Check line'), show));
      if (!first) { field.focus(); stage.querySelector('.ex-do').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      function next() { done.push({ tex: lineOf(s.line) }); k++; draw(); }
      function wrong(text) { tries++; field.mark(false); ctx.slip(tries > 1 && !many ? `${text} Compare with «Show me this line» if you are stuck.` : text); }
      function check() {
        const src = field.value().trim();
        if (!src) return ctx.say(null, 'Write the next line first.');
        if (many) {
          let got; try { got = src.replace(/\b(oder|or|und|and)\b/gi, ';').split(';').map((x) => x.trim()).filter(Boolean).map((x) => (x.includes('=') ? x.split('=')[1] : x)); got.forEach((g) => same(g, '1', o)); } catch { return ctx.say(null, 'I can’t read that yet. Write both solutions with ; between them.'); }
          const want = s.line.map((x) => x.split('=')[1]);
          const hit = want.filter((w) => got.some((g) => same(g, w, o))).length;
          if (hit === want.length && got.length === want.length) { ctx.say(); return next(); }
          if (hit === 1 && got.length === 1) return ctx.say(null, 'That is one of them. There is a second solution.');
          return wrong(hit ? 'One of the two is right.' : 'Neither is right yet. Put them into the line above to test them.');
        }
        let u; try { u = readLine(src, t.names); } catch { return ctx.say(null, 'I can’t read that line yet. It needs one = sign.'); }
        const w = readLine(s.line, t.names);
        const L = same(u[0], w[0], o), Rr = same(u[1], w[1], o);
        if (L && Rr) {
          if (size(u[0]) + size(u[1]) > size(w[0]) + size(w[1]) + 4) return ctx.say(null, 'Right so far. Now simplify both sides.');
          ctx.say(); return next();
        }
        if (same(u[0], w[1], o) && same(u[1], w[0], o)) { ctx.say(); return next(); }
        const prev = readLine(Array.isArray(done.at(-1)) ? '' : (k ? t.steps[k - 1].line : t.start), t.names);
        if (same(u[0], prev[0], o) && same(u[1], prev[1], o)) return ctx.say(null, 'That is still the line above. Do the step on both sides.');
        wrong(L ? 'The left side is right. Look at the right side again.' : Rr ? 'The right side is right. Look at the left side again.' : 'Both sides are off. Did you do the step on both sides, to every part?');
      }
    };
    draw(true);
  },

  verify(t) {
    const bad = [];
    const names = t.names;
    const lines = [t.start, ...t.steps.flatMap((s) => s.line)];
    for (const l of lines) { try { readLine(l, names); lineTex(l, names); } catch (e) { bad.push(`unreadable line ${l}: ${e.message}`); } }
    if (/\b(NaN|undefined)\b|--|\+-|\+\+/.test(JSON.stringify([t.start, t.steps.map((s) => [s.do, s.op, s.line])]))) bad.push(`odd text ${JSON.stringify(t)}`);
    if (bad.length) return bad;
    // Every solution must solve every line that uses the same letter.
    const last = [t.steps.at(-1).line].flat();
    if (!t.positive) for (const sol of last) {
      const [a, b] = sol.split('='), v = /[a-z]/.test(a) && a.length === 1 ? a : b, val = v === a ? b : a;
      if (v === 'y') continue;
      for (const l of lines) if (l.includes(v) && !last.includes(l) && !(v === 'x' && l.includes('u'))) {
        const [p, q] = l.split('=').map((s) => s.replace(new RegExp(v === 'x' ? 'x' : v, 'g'), `(${val})`));
        if (!same(p, q)) bad.push(`${sol} does not solve ${l}`);
      }
    }
    return bad;
  },
});
