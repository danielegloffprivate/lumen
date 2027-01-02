// Exercise trainer: endless fresh exercises from the block's templates, checked automatically.
// Difficulty adapts. 3 in a row right (every part at the first try, without help) = the trainer of this block is done.
//
// An exercise is done one part at a time: what is given stays pinned at the top, results you have found stay visible.
// A right part stays right, only the wrong one is done again. Help comes in small steps: hint, first step, next step, solution.
// A kind of exercise that went wrong comes back: at once with new numbers if you like, and by itself two exercises later.
import { instantiate, usableTemplates, answerText } from '../math/templates.js';
import { checkAnswer } from '../math/expr.js';
import { slipOf, lookAgain } from '../math/slips.js';
import { mathInput } from '../math/input.js';
import { tex } from '../math/render.js';
import { langOf } from '../math/decimals.js';
import { photoCheckButton } from '../math/photo.js';
import { harderProblem } from '../math/ai.js';
import { getProgress, getSettings, dayKey, updateProgress } from '../core/store.js';
import { saveDraft, loadDraft } from '../core/drafts.js';
import { shuffle } from '../core/ui.js';
import { icon } from '../core/icons.js';

const STREAK_GOAL = 3;
const MAX_PROBLEMS = 12;
const COMES_BACK = 2; // exercises in between

export default {
  id: 'drill',
  name: 'Exercise trainer',
  icon: 'pen',
  blurb: 'Endless fresh exercises. Done after 3 in a row',
  minutes: 5,
  available: (lb) => usableTemplates(lb).length > 0,

  mount(root, { lb, finish, ui }) {
    const { h, rich, feedback, vibrate, toast } = ui;
    const templates = usableTemplates(lb), hard = lb.math.hard || [];
    let exam = shuffle(hard); // ready-made exam-level problems, taken in turn
    const lowest = Math.min(...templates.map((t) => t.difficulty || 1));
    const key = `drill:${lb.id}`;
    let level = lowest, streak = 0, clean = 0, attempted = 0, lastId = null, secure = false, gone = false;
    let missed = []; // [{ id, hard, wait }] kinds of exercises that went wrong

    const pips = h('div', { class: 'streak-pips', 'aria-hidden': 'true' });
    const status = h('div', { class: 'small muted', role: 'status' });
    const stage = h('div');
    root.append(h('div', { class: 'row spread drill-head' }, h('div', { class: 'row' }, pips, status),
      h('button', { class: 'btn ghost slim', onclick: () => end() }, 'Stop')), stage);

    /* ---------- what survives a reload: the row, the level, the open exercise, the kinds that went wrong ---------- */
    let path = 0; // the way through the block: after a restart the row begins again (matura/again.js)
    let open = null; // { id, hard, scope, at, parts: [{ tries, helped, shown, solved }], typed }
    const save = () => saveDraft(key, { path, day: dayKey(), level, streak, clean, attempted, secure, missed: missed.slice(-12), open }).catch(() => {});

    const paintPips = () => {
      pips.replaceChildren(...Array.from({ length: STREAK_GOAL }, (_, k) => h('i', { class: k < streak ? 'on' : '' })));
      status.textContent = secure ? 'Trainer done: 3 in a row' : `${streak} of ${STREAK_GOAL} in a row · level ${level}`;
    };
    const find = (id, isHard) => (isHard ? hard : templates).find((t) => t.id === id);

    const make = (t) => instantiate(t) || instantiate(t) || instantiate(t); // narrow conditions: random numbers don't always fit
    function pick() {
      missed.forEach((m) => { m.wait--; });
      const back = missed.find((m) => m.wait <= 0 && m.id !== lastId && find(m.id, m.hard));
      if (back) { lastId = back.id; return { ex: make(find(back.id, back.hard)), isHard: back.hard, again: true }; }
      const near = templates.filter((t) => (t.difficulty || 1) === level && t.id !== lastId);
      const others = templates.filter((t) => t.id !== lastId);
      const pool = near.length ? near : others.length ? others : templates;
      const t = pool[Math.floor(Math.random() * pool.length)];
      lastId = t.id;
      return { ex: make(t) };
    }

    function end() {
      const result = { score: clean, max: Math.max(1, attempted), secure,
        note: secure ? 'Trainer done. You can do this block’s exercises.' : `${clean} of ${attempted} right at the first try.` };
      open = null; streak = 0; clean = 0; attempted = 0; secure = false; // the next round starts fresh, the kinds that went wrong stay
      save();
      finish(result);
    }

    /* ---------- one exercise ---------- */
    function show({ ex, isHard = false, again = false, saved = null }) {
      paintPips();
      if (!ex) { stage.replaceChildren(h('p', { class: 'muted' }, 'This exercise could not be made. Try another one.'), nextButton(true)); return; }
      const parts = ex.parts, many = parts.length > 1, lang = langOf(ex.text);
      const state = saved?.parts?.length === parts.length ? saved.parts : parts.map(() => ({ tries: 0, helped: 0, shown: false, solved: [] }));
      let at = saved ? Math.min(saved.at || 0, parts.length - 1) : 0;
      let current = null; // the field that a tapped result goes into
      open = ex.templateId === 'claude' ? null : { id: ex.templateId, hard: isHard, scope: ex.scope, at, parts: state, typed: saved?.typed || {} };
      save();

      const region = many ? { tabindex: '0', role: 'region', 'aria-label': 'Given' } : {}; // scrolls on its own when long
      const given = h('div', { class: `card given ${many ? 'pinned' : ''}`, lang, ...region },
        paragraphs(ex.lead ?? ex.text), ex.lead != null && !many ? h('div', null, rich(parts[0].text)) : null,
        ex.rule ? h('div', { class: 'small muted' }, rich(ex.rule)) : null);
      if (!ex.lead && ex.lead != null && many && !ex.rule) given.hidden = true;
      const found = h('div', { class: 'found' }), place = h('div');
      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'row spread small muted' }, h('span', { lang }, ex.title || ''),
          h('span', null, again ? 'Back again: you missed this kind before' : isHard ? 'Exam level' : '')),
        given, found, place,
        photoCheckButton(ui, () => ({ problem: ex.text, solution: `${ex.steps.join('\n')}\nAntwort: ${ex.answers.map(answerText).join(', ')}` }))));
      paintFound();
      window.scrollTo({ top: 0 });
      if (state.slice(0, at + 1).every(isDone) && at === parts.length - 1) finishExercise(); else showPart();

      function isDone(s, k) { return s.shown || parts[k].answers.every((i) => s.solved.includes(i)); }
      /** Results so far: they stay in view, and a tap puts one into the field. */
      function paintFound() {
        const done = parts.slice(0, at);
        found.hidden = !done.length;
        found.replaceChildren(...done.flatMap((p, k) => p.answers.map((i) => {
          const a = ex.answers[i], good = !state[k].shown || state[k].solved.includes(i);
          const body = [h('span', { class: good ? 'good-mark' : 'faint', 'aria-hidden': 'true' }, good ? icon('check', 16) : '·'), tex(answerText(a))];
          return a.kind === 'number'
            ? h('button', { class: 'found-item', type: 'button', title: 'Put this result into the field',
              onpointerdown: (e) => e.preventDefault(), onclick: () => current?.insert(typedForm(a)) }, body)
            : h('div', { class: 'found-item' }, body);
        })));
      }

      function showPart() {
        const part = parts[at], st = state[at];
        const fields = part.answers.map((i) => {
          const a = ex.answers[i], name = (a.label || '').replace(/^[a-e]\)\s*/, '');
          const inp = mathInput({ answer: a, rule: true, label: name ? `${name} ${a.kind === 'set' ? '∈' : '='}` : '', onSubmit: () => check() });
          if (open?.typed[i]) inp.set(open.typed[i]);
          inp.input.addEventListener('input', () => { if (open) { open.typed[i] = inp.value(); save(); } });
          inp.input.addEventListener('focus', () => { current = inp; });
          if (st.solved.includes(i)) { inp.mark(true); inp.disable(); }
          return { i, a, inp };
        });
        current = fields[0].inp;
        const say = h('div', { class: 'stack', role: 'status' }), help = h('ol', { class: 'steps small', lang, hidden: true });
        const checkBtn = h('button', { class: 'btn primary', onclick: () => check() }, many && at < parts.length - 1 ? `Check ${part.key || at + 1})` : 'Check');
        const helpBtn = h('button', { class: 'btn', onclick: () => nextHelp() });
        const giveUp = h('button', { class: 'btn ghost block', hidden: !(st.tries || st.helped), onclick: () => showSolution() },
          many ? `Show the solution of ${part.key || at + 1})` : 'Show the solution');
        const actions = h('div', { class: 'btn-row' }, helpBtn, checkBtn);

        // The help ladder: hint → first step → next step … → solution. The last step holds the result, so it counts as the solution.
        const ladder = [...(ex.hint && at === 0 ? [['Hint', ex.hint]] : []), ...part.steps.slice(0, -1).map((s, k) => [k ? 'Next step' : 'First step', s])];
        if (!ladder.length && ex.hint) ladder.push(['Hint', ex.hint]);
        const paintHelp = () => {
          help.hidden = !st.helped;
          help.replaceChildren(...ladder.slice(0, st.helped).map(([, text]) => h('li', { class: 'fade-in' }, rich(text))));
          helpBtn.textContent = ladder[st.helped]?.[0] || 'Solution';
          giveUp.hidden = !(st.tries || st.helped) || st.helped >= ladder.length;
        };
        function nextHelp() {
          if (st.helped >= ladder.length) return showSolution();
          st.helped++;
          save(); paintHelp();
          help.lastChild.scrollIntoView({ block: 'nearest' });
        }
        paintHelp();

        place.replaceChildren(h('div', { class: 'stack fade-in' },
          many ? h('div', { class: 'small muted' }, `Part ${at + 1} of ${parts.length}`) : null,
          !many || !part.key ? null : h('div', { class: 'part-text', lang }, h('b', null, `${part.key}) `), rich(part.text || '')),
          h('div', { class: `stack ${fields.length > 1 ? 'several' : ''}` }, fields.map((f) => f.inp.el)),
          say, actions, help, giveUp));
        // Several fields: the keys (√, π, …) belong to the one you are in.
        fields.forEach(({ inp }, k) => {
          inp.el.classList.toggle('active', !k);
          inp.el.addEventListener('focusin', () => fields.forEach((y) => y.inp.el.classList.toggle('active', y.inp === inp)));
        });
        (fields.find((f) => !st.solved.includes(f.i)) || fields[0]).inp.focus();

        function check() {
          const todo = fields.filter((f) => !st.solved.includes(f.i));
          // First: can everything be read? The message stands at the field it is about, and nothing counts yet.
          const results = todo.map((f) => ({ ...f, r: f.inp.value().trim() ? checkAnswer(f.inp.value(), f.a) : { ok: false, message: 'Type your result first.' } }));
          const unclear = results.find((x) => !x.r.ok && x.r.message);
          if (unclear) { unclear.inp.el.classList.add('active'); return unclear.inp.say(unclear.r.message); }
          st.tries++;
          const bad = results.filter((x) => !x.r.ok);
          results.filter((x) => x.r.ok).forEach((x) => { st.solved.push(x.i); x.inp.mark(true); x.inp.disable(); });
          vibrate(bad.length ? [25, 30, 25] : 15);
          save();
          if (!bad.length) return nextPart();
          bad.forEach((x) => { x.inp.mark(false); x.inp.say(`${slipOf(x.r, x.a) || `Not right yet. ${lookAgain()}`}`, { focus: false }); });
          const good = fields.length - bad.length;
          const rest = `${good} of ${fields.length} right. Only the other ${bad.length === 1 ? 'one is' : 'ones are'} left.`;
          say.replaceChildren(fields.length > 1 && good ? h('div', { class: 'small muted' }, rest) : '');
          checkBtn.textContent = 'Check again';
          paintHelp();
          bad[0].inp.focus();
        }

        function showSolution() {
          st.shown = true;
          save();
          fields.forEach(({ inp }) => inp.disable());
          const last = at === parts.length - 1;
          const go = h('button', { class: 'btn primary block', onclick: nextPart }, last ? 'Continue' : `Go on with ${parts[at + 1].key || 'the next part'})`);
          actions.remove(); giveUp.remove(); help.hidden = true;
          if (last) return finishExercise();
          say.replaceChildren(answersCard(part.answers, part.steps),
            h('p', { class: 'small muted' }, 'Read it through. The next part goes on with the right result.'), go);
          go.focus({ preventScroll: true });
          say.scrollIntoView({ block: 'nearest' });
        }
      }

      function nextPart() {
        if (at === parts.length - 1) return finishExercise();
        at++;
        if (open) { open.at = at; save(); }
        paintFound();
        showPart();
        // Results so far and the next question right under what is given; that card stays at the top and would cover them.
        const first = found.hidden ? place : found, top = first.getBoundingClientRect().top;
        const room = 12 + (getComputedStyle(given).position === 'sticky' && !given.hidden ? given.offsetHeight : 0);
        if (top < room || top > innerHeight / 2) window.scrollBy(0, top - room);
      }

      function answersCard(list, steps) { // hoisted: an exercise that was solved before is finished at once
        return h('div', { class: 'card stack' },
          h('div', null, h('b', null, list.length > 1 ? 'Answers' : 'Answer: '),
            list.length > 1 ? list.map((i) => h('div', null, tex(answerText(ex.answers[i])))) : tex(answerText(ex.answers[list[0]]))),
          steps.length ? h('ol', { class: 'steps', lang }, steps.map((s) => h('li', null, rich(s)))) : null);
      }

      function finishExercise() {
        const right = state.every((s) => s.tries === 1 && !s.helped && !s.shown), own = state.filter((s) => !s.shown).length;
        const wrong = state.some((s) => s.tries > 1 || s.shown);
        attempted++;
        // Only a whole exercise at the first try and without help counts for the row.
        if (right) { clean++; streak++; level = Math.min(3, level + 1); } else { streak = 0; if (wrong) level = Math.max(lowest, level - 1); }
        missed = missed.filter((m) => m.id !== ex.templateId || !!m.hard !== isHard);
        if (!right && ex.templateId !== 'claude') missed.push({ id: ex.templateId, hard: isHard, wait: COMES_BACK + 1 });
        if (streak >= STREAK_GOAL && !secure) {
          secure = true;
          toast('Trainer done: 3 in a row!', 'good');
          // Saved now: it stays reached, also when you leave without "Finish".
          updateProgress(lb.id, (p) => { p.mathSecure = true; p.mathSecureAt = Date.now(); }).catch((e) => console.warn('Trainer done:', e));
        }
        open = null;
        save();
        paintPips();
        found.hidden = true;
        const title = right ? 'Right!' : own === parts.length ? 'Solved. It counts for the row when it works at the first try, without help.'
          : many ? `${own} of ${parts.length} parts on your own.` : 'Here is the solution.';
        const all = answersCard(ex.answers.map((_, i) => i), ex.steps);
        const fb = feedback(own > 0, title, null);
        place.replaceChildren(h('div', { class: 'stack fade-in' }, fb,
          right ? h('details', { class: 'card fold' }, h('summary', null, 'See the solution'), all) : all,
          nextButton(right, ex.templateId === 'claude' ? null : { id: ex.templateId, isHard })));
        given.classList.remove('pinned');
        fb.scrollIntoView({ block: 'nearest' });
        place.querySelector('.btn.primary')?.focus({ preventScroll: true });
      }
    }

    /** After an exercise: the main way on is the same type again when it did not work, else the next one. */
    function nextButton(right, type = null) {
      const enough = attempted >= MAX_PROBLEMS || (secure && streak >= STREAK_GOAL + 2);
      const next = (cls) => (enough ? h('button', { class: cls, onclick: end }, 'Finish')
        : h('button', { class: cls, onclick: () => show(pick()) }, secure ? 'Keep practising' : 'Next exercise'));
      const same = !right && type && find(type.id, type.isHard);
      if (secure && !enough && !same) { // three in a row: that is all the block asks for
        return h('div', { class: 'stack' }, h('button', { class: 'btn primary block', onclick: end }, 'Finish'),
          h('div', { class: 'btn-row' }, next('btn'), h('button', { class: 'btn', onclick: harder }, 'Exam level')));
      }
      return h('div', { class: 'stack' },
        same ? h('button', { class: 'btn primary block', onclick: () => { lastId = type.id; show({ ex: make(same), isHard: type.isHard }); } },
          'Same type, new numbers') : next('btn primary block'),
        h('div', { class: 'btn-row' }, same ? next('btn') : null, h('button', { class: 'btn', onclick: harder }, 'Exam level')),
        secure && !enough ? h('button', { class: 'btn ghost block', onclick: end }, 'Finish, the trainer is done') : null);
    }

    /** A result the way it would be typed, with all its digits. */
    function typedForm(a) {
      const v = String(+a.value.toPrecision(10)).replace(/e\+?(-?\d+)/, '*10^($1)').replace('.', a.de ? ',' : '.');
      return /^-|\*/.test(v) ? `(${v})` : v;
    }
    const paragraphs = (text) => String(text).split('\n').filter((t) => t.trim()).map((t) => h('div', null, rich(t)));

    async function harder(e) {
      const btn = e.currentTarget;
      while (exam.length) {
        const t = exam.shift(), ex = instantiate(t);
        if (!ex) continue;
        exam.push(t);
        lastId = t.id;
        return show({ ex, isHard: true });
      }
      const s = await getSettings();
      if (!s.apiKey) return toast('Exam-level problems come from Claude. Add your API key in Settings.', 'bad');
      if (!navigator.onLine) return toast('This needs internet. The normal exercises work offline.', 'bad');
      btn.disabled = true;
      btn.replaceChildren(h('span', { class: 'spinner' }), ' Writing…');
      try {
        const p = await harderProblem(lb);
        const ex = instantiate({ id: 'claude', title: 'Exam-level problem', text: p.problem, hint: p.hint, steps: p.steps, params: [], answers: p.answers });
        if (!ex) throw new Error('Claude’s problem could not be checked automatically. Try again.');
        if (!gone) show({ ex, isHard: true });
      } catch (err) {
        toast(err.message, 'bad');
        btn.disabled = false; btn.textContent = 'Exam level';
      }
    }

    Promise.all([loadDraft(key).catch(() => null), getProgress(lb.id).catch(() => null)]).then(([d, p]) => {
      if (gone) return;
      path = p?.pathAt || 0;
      const today = d?.day === dayKey() && (d.path || 0) === path;
      missed = (d?.missed || []).map((m) => ({ ...m, wait: 0 }));
      if (today) ({ level = lowest, streak = 0, clean = 0, attempted = 0, secure = false } = d);
      const o = today ? d.open : null, t = o && find(o.id, o.hard), ex = t && instantiate(t, o.scope);
      if (ex) { lastId = o.id; show({ ex, isHard: o.hard, saved: o }); } else show(pick());
    });
    return () => { gone = true; };
  },
};
