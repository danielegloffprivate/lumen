// Find the mistake: a finished solution with exactly one wrong line. Tap it, then write that line correctly.
import { exercise, h, rich, tex, readLine, actions, reveal, field } from './kit.js';
import { readExpr, evaluate, freeVars, toTex, numbersMatch } from '../../math/expr.js';
import { localDecimals } from '../../math/decimals.js';
import {
  bank,
  fits,
  envUpTo,
  fnOf,
  namesOf,
  fitsCalc,
  lawFn,
  equalFn,
  GRID,
  ineqFn,
  parts,
  holds,
  solve,
  target,
} from '../../data/exercises/maths/mistake.js';

const strip = (a) => JSON.stringify(a, (k, v) => (k === 'implicit' ? undefined : v));
const shape = (t, s) =>
  parts(s)
    .map((p) =>
      p
        .split(/(<=|>=|<|>|=)/)
        .map((x, i) => (i % 2 ? x : strip(readExpr(x, namesOf(t)))))
        .join(''),
    )
    .sort()
    .join(';');

/* ---------------- showing lines ---------------- */
const SYM = {
  'r_{ho}': '\\rho ',
  'l_{am}': '\\lambda ',
  'D_{T}': '\\Delta T',
  'a_{lp}': '\\alpha ',
  'g_{am}': '\\gamma ',
  'e_{ta}': '\\eta ',
  'm_{u}': '\\mu ',
  'w_{g}': '\\omega ',
  's_{a}': '\\sin\\alpha ',
  'c_{a}': '\\cos\\alpha ',
  's_{b}': '\\sin\\beta ',
  'c_{b}': '\\cos\\beta ',
  'c_{g}': '\\cos\\gamma ',
};
const LT = { f: 'f(x)', F: 'F(x)', df: "f'(x)", ddf: "f''(x)", du: "u'(x)", dv: "v'(x)" };
const exTex = (t, s) =>
  localDecimals(
    Object.entries(SYM)
      .reduce((r, [a, b]) => r.split(a).join(b), toTex(readExpr(s, namesOf(t))))
      .replace(/\{\\(sin|cos)(\\\w+) \}\^\{2\}/g, '\\$1^2$2')
      .replace(/(^|\^\{)\\frac\{-(\d[\d.]*|\{x\}\^\{\d\})\}/g, '$1-\\frac{$2}')
      .replace(/(^|[-+ ])1( \\cdot )?(?=\{?x)/g, '$1'),
    true,
  ); // sin²α, minus in front of a fraction, x instead of 1x
const labTex = (t, l) => t.tl?.[l] || (l !== 'F' || t.lines.some((x) => x.l === 'f') ? LT[l] : '') || exTex(t, l);
const unitTex = (u) => `\\,\\mathrm{${u.replace('Ω', '\\Omega').replace('°', '{}^\\circ ').replace('·', '\\cdot ')}}`;
function texOf(t, i, s = t.lines[i].s) {
  const l = t.lines[i],
    sym = { '<=': '\\le', '>=': '\\ge' };
  if (t.mode !== 'calc')
    return (
      (l.pre ? `\\text{${l.pre}}\\quad ` : '') +
      parts(s)
        .map((p) =>
          p
            .split(/(<=|>=|<|>|=)/)
            .map((x, k) => (k % 2 ? ` ${sym[x] || x} ` : exTex(t, x)))
            .join(''),
        )
        .join(' \\;\\text{oder}\\; ')
    );
  const w = t.wrap?.[l.l],
    unit = t.u?.[l.l] && !freeVars(readExpr(s, namesOf(t))).size && /^-?[\d.]+$/.test(s) ? unitTex(t.u[l.l]) : '';
  const sum = w && !w[1] && /[+-]/.test(readExpr(s, namesOf(t)).op); // lim (x − 2)
  return w ? w[0] + (sum ? `\\left(${exTex(t, s)}\\right)` : exTex(t, s)) + w[1] : `${labTex(t, l.l)} = ${exTex(t, s)}${unit}`;
}
const given = (t) => t.given ?? (t.mode === 'calc' && t.law[t.lines[0].l] ? 0 : 1);

export default exercise({
  id: 'mistake',
  bank,

  play(stage, t, ctx) {
    const text = (s) => rich(localDecimals(s)),
      bad = t.bad,
      calc = t.mode === 'calc';
    const goal = h('p', { class: 'ex-goal' }, text(t.goal)),
      below = h('div', { class: 'stack' });
    const shown = (s) =>
      h(
        'span',
        { style: { display: 'block', overflowX: 'auto', overflowY: 'hidden', whiteSpace: 'nowrap', padding: '.15rem 0' } },
        tex(`\\displaystyle ${s}`),
      );
    const rows = t.lines.map((l, i) =>
      h('button', { class: 'option', style: { fontSize: '1.08rem', minHeight: '48px' }, onclick: () => tap(i) }, shown(texOf(t, i))),
    );
    const list = h('div', { class: 'options' }, rows);
    const fit = (r) => {
      const s = r.firstChild;
      if (s.scrollWidth > s.clientWidth) s.style.fontSize = `${Math.max(0.72, (s.clientWidth / s.scrollWidth) * 0.98)}em`;
    }; // long lines on a small phone
    stage.replaceChildren(goal, list, below);
    rows.forEach(fit);
    below.replaceChildren(
      h(
        'p',
        { class: 'ex-do', style: { margin: 0 } },
        h('b', null, 'In welcher Zeile passiert der Fehler?'),
        h('br'),
        'Genau eine Zeile ist falsch. Danach wird mit ihr richtig weitergerechnet.',
      ),
      h(
        'button',
        {
          class: 'btn ghost',
          onclick: () => {
            ctx.slip();
            ctx.say();
            correct();
          },
        },
        'Show me the line',
      ),
    );

    function why(i) {
      if (i < given(t)) return 'That is the task itself. Nothing is wrong there.';
      const later = i < bad ? 'Everything is right up to here. The mistake comes later.' : 'The mistake came earlier.',
        l = t.lines[i];
      if (l.by) return `This line follows correctly from the equations above. ${later}`;
      if (t.mode === 'ineq') return `This line is true for the same numbers as the one above. ${later}`;
      if (t.mode === 'eq') return `This line has the same solutions as the one above. ${later}`;
      const again = t.lines.slice(0, i).some((x) => x.l === l.l);
      return `${again ? 'This line has the same value as the one above, it is only written differently.' : i ? 'This line follows correctly from the ones above.' : 'This line is set up correctly.'} ${later}`;
    }
    function tap(i) {
      if (i === bad) {
        ctx.say();
        return correct();
      }
      rows[i].classList.add('fine');
      rows[i].disabled = true;
      ctx.slip(why(i), { at: rows[i], ok: null, title: 'This line is correct, look further' });
    }

    /* the second half: write the line correctly */
    function correct() {
      rows.forEach((r, i) => {
        r.disabled = true;
        r.classList.remove('fine');
        r.classList.toggle('later', i > bad);
      });
      rows[bad].classList.add('wrong');
      const l = t.lines[bad],
        many = parts(t.fix).length > 1,
        w = t.wrap?.[l.l],
        env = calc ? envUpTo(t, bad) : null,
        v = t.v || 'x';
      const letters = calc
        ? [...freeVars(readExpr(t.fix, namesOf(t)))]
        : [...new Set(t.fix.replace(/sqrt|abs|ln|sin|cos|tan|pi/g, '').match(/[xyu]/g) || ['x'])];
      const label = !calc ? '' : w && l.l !== 'F' ? w[0] : `${labTex(t, l.l)} ={}`;
      const answer = field('The corrected line', {
        kind: calc ? 'expression' : 'equation',
        vars: calc ? letters.filter((x) => x.length === 1 && x !== 'pi') : letters,
        pi: /pi/.test(t.fix + l.s),
        many,
        label,
        placeholder: calc
          ? letters.some((x) => x !== v)
            ? 'letters or numbers'
            : letters.length
              ? `with ${v}`
              : 'numbers'
          : many
            ? `${letters[0]} = …; ${letters[0]} = …`
            : t.mode === 'ineq'
              ? 'the right line'
              : 'left = right',
        onSubmit: check,
      });
      const pad = answer.el.querySelector('.math-keys'),
        view = answer.el.querySelector('.math-preview');
      const paint = () => {
        const s = clean(answer.value());
        if (!s) return view.replaceChildren();
        try {
          view.replaceChildren(
            tex(
              calc
                ? s
                    .split('=')
                    .map((p) => (p.trim() ? exTex(t, p) : ''))
                    .join(' = ')
                : texOf({ ...t, lines: [{ s }] }, 0),
            ),
          );
        } catch {
          view.replaceChildren(h('span', { class: 'faint small' }, '…'));
        }
      };
      answer.input.addEventListener('input', paint);
      const key = (show, put) =>
        pad.append(
          h(
            'button',
            {
              type: 'button',
              class: 'math-key',
              onpointerdown: (e) => e.preventDefault(),
              onclick: () => {
                answer.input.setRangeText(put, answer.input.selectionStart, answer.input.selectionEnd, 'end');
                paint();
                answer.input.focus();
              },
            },
            show,
          ),
        );
      if (t.mode === 'ineq') {
        pad.querySelectorAll('button').forEach((k) => k.textContent === '=' && k.remove());
        [
          ['<', '<'],
          ['>', '>'],
          ['≤', '<='],
          ['≥', '>='],
        ].forEach((k) => key(...k));
        if (many) key('oder', ' oder ');
      }
      if (calc)
        letters
          .filter((x) => x.length > 1 && x !== 'pi')
          .sort()
          .forEach((x) => key(tex(exTex(t, x)), ` ${x} `));
      pad.querySelectorAll('button').forEach((k) => {
        k.style.height = '44px';
      });
      pad.addEventListener('click', paint);
      below.replaceChildren(
        h(
          'p',
          { class: 'ex-do', style: { margin: 0 } },
          h('b', null, 'Hier steckt der Fehler.'),
          h('br'),
          'Wie heisst diese Zeile richtig?',
          many ? ' Schreib alle Lösungen, mit ; dazwischen.' : '',
        ),
        answer.el,
        actions(
          h('button', { class: 'btn primary', onclick: check }, 'Check line'),
          h(
            'button',
            {
              class: 'btn ghost',
              onclick: () => {
                ctx.slip();
                finish();
              },
            },
            'Show me',
          ),
        ),
      );
      reveal(below);

      function clean(src) {
        let s = src
          .trim()
          .replace(/≤|=</g, '<=')
          .replace(/≥|=>/g, '>=')
          .replace(/\s*(?:\b(?:oder|or|und|and)\b|[∨∧])\s*/gi, ';')
          .replace(/^;|[;.]$/g, '');
        if (!calc) return s.replace(/([a-z])\s*=\s*(?:±|\+-|\+\/-)\s*([^;]+)/g, '$1=$2;$1=-($2)');
        if (t.law[l.l]?.A) s = s.replace(/\+\s*[cC]$/, '').trim(); // the constant may be there
        const u = t.u?.[l.l];
        if (u)
          for (const x of [u, u.replace('^2', '²').replace('^3', '³')])
            if (s.endsWith(x) && /[\d)²³]\s*$/.test(s.slice(0, -x.length))) {
              s = s.slice(0, -x.length).trim();
              break;
            }
        return s;
      }
      function wrong(head) {
        answer.mark(false);
        ctx.slip(localDecimals(`${head} ${t.rule}`.trim()), { field: answer });
      }
      function check() {
        let s = clean(answer.value());
        if (!s) return ctx.say(null, 'Write the corrected line first.', { field: answer });
        try {
          if (calc) {
            let p = s.split('=').map((x) => x.trim());
            if (p.length > 1)
              p = p.filter(
                (x, i) =>
                  !(i === 0 && /^[a-zA-Z|]/.test(x) && (x.replace(/\s/g, '') === l.l || !/[*/+]/.test(x))) && x.replace(/\s/g, '') !== l.l,
              );
            if (!p.length || p.some((x) => !x)) throw new Error('empty');
            if (p.some((x) => /sin|cos|tan/.test(x)) && !letters.includes(v) && Object.keys(t.g).some((k) => /^(s|c)[abg]$/.test(k)))
              return ctx.say(null, 'Use the values of sine and cosine that are given in the task.', { field: answer });
            const own = { ...env, [v]: 1 },
              stray = p
                .flatMap((x) => [...freeVars(readExpr(x, namesOf(t)))])
                .find((x) => !(x in own) || (x === v && !letters.includes(v)));
            if (stray && !env[stray])
              return ctx.say(null, `The letter ${stray} has no value here. Use the numbers from the task.`, { field: answer });
            const same = (x) => t.lines.slice(0, bad).some((q) => q.l === l.l && shape(t, q.s) === shape(t, x));
            if (p.every(same)) return ctx.say(null, 'That is a line from above. Write the next step.', { field: answer });
            const good = (x) =>
              fits(t, bad, x, env) ||
              (!letters.includes(v) && !/[a-z]/i.test(x) && numbersMatch(x, evaluate(readExpr(x)), fnOf(t, t.fix, env)(0)));
            if (p.every(good)) return finish(p.at(-1));
            const f = fnOf(t, p.at(-1), env);
            return wrong(
              equalFn(f, fnOf(t, l.s, env))
                ? 'This has the same value as the wrong line.'
                : equalFn((x) => -f(x), fnOf(t, t.fix, env))
                  ? 'Only the sign is off.'
                  : '',
            );
          }
          if (t.mode === 'eq' && many && !s.includes('='))
            s = s
              .replace(/,(?!\d)/g, ';')
              .split(';')
              .map((x) => `x=${x}`)
              .join(';');
          if (t.mode === 'eq') parts(s).forEach((x) => readLine(x));
          else ineqFn(s);
          const lets = parts(s).flatMap((p) => p.split(/<=|>=|<|>|=/).flatMap((x) => [...freeVars(readExpr(x))])),
            odd = lets.find((x) => !(letters.includes(x) || (x === 'y' && l.by)));
          if (odd) return ctx.say(null, `There is no ${odd} in this task.`, { field: answer });
          if (t.lines.slice(0, bad).some((q) => shape(t, q.s) === shape(t, s)))
            return ctx.say(null, 'That is a line from above. Write the next step.', { field: answer });
          if (fits(t, bad, s)) return finish(s);
          if (shape(t, s) === shape(t, l.s)) return wrong('That is still the wrong line.');
          if (t.mode === 'eq' && !l.by) {
            const need = solve(t, t.fix),
              got = solve(t, s),
              hit = need.xs.filter((x) => holds(got, x)).length;
            if (many && hit === got.xs.length && hit)
              return ctx.say(
                null,
                `Right so far, but ${need.xs.length - hit === 1 ? 'one solution is' : 'some solutions are'} still missing.`,
                { field: answer },
              );
            if (many && hit) return wrong('Only some of these solutions are right.');
          }
          wrong('');
        } catch {
          ctx.say(
            null,
            t.mode === 'ineq'
              ? 'I can’t read that line yet. It needs < or >.'
              : calc
                ? 'I can’t read that yet. Look at the preview below the field.'
                : 'I can’t read that line yet. It needs one = sign.',
          );
        }
      }
      function finish(typed = t.fix) {
        const row = h('div', { class: 'option right' }, shown(texOf(t, bad, typed)));
        row.style.fontSize = '1.08rem';
        const end = t.end && texOf(t, t.lines.length - 1, t.end);
        rows[bad].after(row);
        fit(row);
        below.remove();
        ctx.done(
          true,
          localDecimals(`${t.rule}${end ? ` Richtig weitergerechnet kommt heraus: $${end}${/\.\}$/.test(end) ? '' : '.'}$` : ''}`),
        );
      }
    }
  },

  verify(t) {
    const out = [],
      all = [...t.lines.map((l) => l.s), t.fix, t.end].filter(Boolean);
    if (/NaN|undefined|Infinity|\d[eE][-+]?\d|--|\+-|\+\+|(?<![\d.])1(x|pi|sqrt|e\^|sin|cos)|\d\.\d{6}/.test(all.join(' ')))
      out.push(`odd text ${all.join(' | ')}`);
    if (/NaN|undefined|Infinity|ß/.test(t.goal + t.rule)) out.push(`odd goal ${t.goal}`);
    try {
      t.lines.forEach((l, i) => {
        texOf(t, i);
        if (i === 0 && given(t) > 0 && !l.by) return;
        if (i < given(t)) return;
        let ok;
        if (t.mode === 'calc' && !t.law[l.l] && !t.lines.slice(0, i).some((x) => x.l === l.l)) ok = true;
        else ok = fits(t, i, l.s);
        if (ok === (i === t.bad)) out.push(`line ${i + 1} "${l.s}" is ${ok ? 'right' : 'wrong'}: ${all.join(' | ')}`);
      });
      if (!fits(t, t.bad, t.fix)) out.push(`the correction ${t.fix} is wrong: ${all.join(' | ')}`);
      // the end: worked out again from the given values and the laws alone
      if (t.mode === 'calc') {
        const env = envUpTo(t, t.bad),
          last = t.lines.at(-1).l;
        env[t.lines[t.bad].l] = fnOf(t, t.fix, { ...env });
        for (const l of t.lines.slice(t.bad + 1)) if (l.l !== last && !env[l.l]) env[l.l] = lawFn(t, t.law[l.l], { ...env });
        if (t.end && !fitsCalc(t, last, fnOf(t, t.end, env), env)) out.push(`the end ${t.end} is wrong: ${all.join(' | ')}`);
      } else if (t.end) {
        if (t.mode === 'ineq') {
          const f = ineqFn(t.lines[0].s),
            g = ineqFn(t.end);
          if (!GRID.every((x) => f(x) === g(x))) out.push(`the end ${t.end} is wrong`);
        } else if (t.lines.some((l) => l.by)) {
          // one letter: put it into the corrected equation; two: solve both given ones
          const x = evaluate(readLine(t.end)[1]),
            v = t.end[0];
          if (t.given === 2) {
            const [e, f] = t.lines.slice(0, 2).map((l) => target(t, [[t.lines.indexOf(l), 1]])),
              at = (g) => {
                const c = g(0, 0);
                return [g(1, 0) - c, g(0, 1) - c, -c];
              },
              [a, b1, c] = at(e),
              [d1, e1, f1] = at(f),
              D = a * e1 - b1 * d1;
            if (Math.abs((v === 'x' ? c * e1 - b1 * f1 : a * f1 - c * d1) / D - x) > 1e-9) out.push(`the end ${t.end} is wrong`);
          }
        } else {
          const A = solve(t, t.lines[0].s),
            B = solve(t, t.end);
          if (!B.xs.every((x) => holds(A, x)) || !A.xs.every((x) => holds(B, x))) out.push(`the end ${t.end} is wrong: ${all.join(' | ')}`);
        }
      }
      if (t.lines.slice(0, t.bad).some((l) => l.l === t.lines[t.bad].l && shape(t, l.s) === shape(t, t.fix)))
        out.push('the correction is a line from above');
    } catch (e) {
      out.push(`${e.message}: ${all.join(' | ')}`);
    }
    return out;
  },
});
