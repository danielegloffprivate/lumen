// Line by line: Lumen says what to do on both sides, you write the next line, until the letter stands alone.
import { exercise, h, rich, lineTex, readLine, same, size, linesEl, actions, reveal, field } from './kit.js';
import { bank } from '../../data/exercises/maths/line.js';

export default exercise({
  id: 'line',
  bank,

  play(stage, t, ctx) {
    const o = { names: t.names, positive: t.positive };
    const lineOf = (l) => (Array.isArray(l) ? l.map((x) => lineTex(x, t.names)).join(' \\;\\text{oder}\\; ') : lineTex(l, t.names));
    const done = [{ tex: lineOf(t.start) }];
    let k = 0,
      helped = false;
    const draw = (first) => {
      const s = t.steps[k];
      if (s) done.at(-1).op = s.op;
      const list = h('div', { class: 'card' }, linesEl(done));
      const goal = h('p', { class: 'ex-goal' }, rich(t.goal));
      if (!s) {
        stage.replaceChildren(goal, list);
        return ctx.done(
          true,
          t.steps.at(-1).why || (helped ? 'Solved. Next time, try the lines without a look.' : 'Solved. You wrote every line yourself.'),
        );
      }
      let tries = 0;
      const many = Array.isArray(s.line);
      const answer = field('Your next line', {
        kind: 'equation',
        vars: t.positive ? [] : [many ? s.line[0][0] : (s.line.match(/[xyu]/) || ['x'])[0]],
        names: t.names,
        pi: /pi/.test(String(s.line)),
        many,
        placeholder: many ? `${s.line[0][0]} = …; ${s.line[0][0]} = …` : t.positive ? 'left = right' : 'next line',
        onSubmit: check,
      });
      const show = h(
        'button',
        {
          class: 'btn ghost',
          onclick: () => {
            helped = true;
            ctx.slip();
            ctx.say();
            next();
          },
        },
        'Show me this line',
      );
      stage.replaceChildren(
        goal,
        list,
        h(
          'div',
          { class: 'ex-do' },
          h('b', null, rich(`${s.do}.`)),
          h('div', null, many ? 'Welche beiden Lösungen hat sie?' : 'Wie heisst die nächste Zeile?'),
        ),
        answer.el,
        actions(h('button', { class: 'btn primary', onclick: check }, 'Check line'), show),
      );
      if (!first) {
        answer.focus();
        reveal(stage.querySelector('.ex-do'), 'center');
      }
      function next() {
        done.push({ tex: lineOf(s.line) });
        k++;
        draw();
      }
      function wrong(text) {
        tries++;
        answer.mark(false);
        ctx.slip(tries > 1 && !many ? `${text} Compare with «Show me this line» if you are stuck.` : text, { field: answer });
      }
      function check() {
        const src = answer.value().trim();
        if (!src) return ctx.say(null, 'Write the next line first.', { field: answer });
        if (many) {
          let got;
          try {
            got = src
              .replace(/\b(oder|or|und|and)\b/gi, ';')
              .split(';')
              .map((x) => x.trim())
              .filter(Boolean)
              .map((x) => (x.includes('=') ? x.split('=')[1] : x));
            got.forEach((g) => same(g, '1', o));
          } catch {
            return ctx.say(null, 'I can’t read that yet. Write both solutions with ; between them.', { field: answer });
          }
          const want = s.line.map((x) => x.split('=')[1]);
          const hit = want.filter((w) => got.some((g) => same(g, w, o))).length;
          if (hit === want.length && got.length === want.length) {
            ctx.say();
            return next();
          }
          if (hit === 1 && got.length === 1) return ctx.say(null, 'That is one of them. There is a second solution.', { field: answer });
          return wrong(hit ? 'One of the two is right.' : 'Neither is right yet. Put them into the line above to test them.');
        }
        let u;
        try {
          u = readLine(src, t.names);
        } catch {
          return ctx.say(null, 'I can’t read that line yet. It needs one = sign.', { field: answer });
        }
        const w = readLine(s.line, t.names);
        const L = same(u[0], w[0], o),
          Rr = same(u[1], w[1], o);
        if (L && Rr) {
          if (size(u[0]) + size(u[1]) > size(w[0]) + size(w[1]) + 4)
            return ctx.say(null, 'Right so far. Now simplify both sides.', { field: answer });
          ctx.say();
          return next();
        }
        if (same(u[0], w[1], o) && same(u[1], w[0], o)) {
          ctx.say();
          return next();
        }
        const prev = readLine(Array.isArray(done.at(-1)) ? '' : k ? t.steps[k - 1].line : t.start, t.names);
        if (same(u[0], prev[0], o) && same(u[1], prev[1], o))
          return ctx.say(null, 'That is still the line above. Do the step on both sides.', { field: answer });
        wrong(
          L
            ? 'The left side is right. Look at the right side again.'
            : Rr
              ? 'The right side is right. Look at the left side again.'
              : 'Both sides are off. Did you do the step on both sides, to every part?',
        );
      }
    };
    draw(true);
  },

  verify(t) {
    const bad = [];
    const names = t.names;
    const lines = [t.start, ...t.steps.flatMap((s) => s.line)];
    for (const l of lines) {
      try {
        readLine(l, names);
        lineTex(l, names);
      } catch (e) {
        bad.push(`unreadable line ${l}: ${e.message}`);
      }
    }
    if (/\b(NaN|undefined)\b|--|\+-|\+\+/.test(JSON.stringify([t.start, t.steps.map((s) => [s.do, s.op, s.line])])))
      bad.push(`odd text ${JSON.stringify(t)}`);
    if (bad.length) return bad;
    // Every solution must solve every line that uses the same letter.
    const last = [t.steps.at(-1).line].flat();
    if (!t.positive)
      for (const sol of last) {
        const [a, b] = sol.split('='),
          v = /[a-z]/.test(a) && a.length === 1 ? a : b,
          val = v === a ? b : a;
        if (v === 'y') continue;
        for (const l of lines)
          if (l.includes(v) && !last.includes(l) && !(v === 'x' && l.includes('u'))) {
            const [p, q] = l.split('=').map((s) => s.replace(new RegExp(v === 'x' ? 'x' : v, 'g'), `(${val})`));
            if (!same(p, q)) bad.push(`${sol} does not solve ${l}`);
          }
      }
    return bad;
  },
});
