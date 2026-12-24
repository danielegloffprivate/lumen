// "Edit Mega Story" (Matura tab): the plan as a map. What is fixed (the blocks and their order), what varies
// (repetition), and the next episodes step by step. Order and repetition can be changed; both are saved at once.
import { h, topbar, panel, mark, rich, toast, empty } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { progressMap, getActivity, getSettings, blockDone, needsSecure } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { getCourses } from '../matura/course.js';
import { previewEpisodes } from '../matura/preview.js';
import { setRhythm, applyOrder, DEFAULTS } from '../matura/rhythm.js';
import { EXTRA } from '../matura/mega.js';
import { allMemory } from '../core/memory.js';

const DAY = 864e5;
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export default async function megaEdit(root) {
  root.append(topbar('Edit Mega Story', { back: '#/matura' }));
  const [{ config, subjects }, prog, activity, settings, courses] = await Promise.all([loadMatura(), progressMap(), getActivity(), getSettings(), getCourses()]);
  const ctx = { config, subjects, prog, activity, settings, courses };
  let plan = await computePlan(ctx);
  if (!plan.ready) {
    root.append(empty('matura', 'No plan yet', plan.reason === 'setup' ? 'Choose your Matura subjects first.' : 'Enter your exam dates. Lumen plans the Mega Story back from them.',
      h('a', { class: 'btn primary', href: '#/matura/setup' }, plan.reason === 'setup' ? 'Choose subjects' : 'Enter exam dates')));
    return;
  }
  let days = 1, seq = 0;
  const top = h('section', { class: 'plan-top' });
  const coming = h('div'), order = h('div'), repeat = h('div');
  root.append(top,
    panel('mega-next', 'Coming up', { summary: 'The next steps, one after the other' }, coming),
    panel('mega-order', 'Order of the blocks', { open: false, summary: 'Fixed. You can move blocks.' }, order),
    panel('mega-repeat', 'Repetition', { summary: 'Varies with what you remember. You decide how much.' }, repeat));

  /** Something changed: save it, then work the plan out again. */
  let queue = Promise.resolve(); // quick taps wait for each other
  const change = (patch) => (queue = queue.then(async () => {
    await setRhythm(typeof patch === 'function' ? patch(plan.rhythm) : patch);
    plan = await computePlan({ ...ctx, states: plan.states });
    paintTop(); await paintComing();
  }));

  /* ---- Today's time: path and repetition ---- */
  function paintTop() {
    const goal = Math.ceil(plan.today.target * EXTRA);
    const share = plan.total.minutes ? plan.total.fixed / plan.total.minutes : 1;
    const fixed = Math.round(goal * share);
    top.replaceChildren(
      h('div', { class: 'small muted' }, 'Your daily episode'),
      h('div', { class: 'plan-goal num' }, fmtMin(goal)),
      h('div', { class: 'plan-split', role: 'img', 'aria-label': `${fmtMin(fixed)} path, ${fmtMin(goal - fixed)} repetition` },
        h('i', { style: { flexGrow: fixed } }), h('i', { class: 'vary', style: { flexGrow: goal - fixed } })),
      h('div', { class: 'plan-key' },
        h('div', null, h('i', { class: 'knot' }), h('div', null, h('b', { class: 'num' }, fmtMin(fixed)), h('div', { class: 'small muted' }, 'Path: stories, exercises, exams'))),
        h('div', null, h('i', { class: 'knot vary' }), h('div', null, h('b', { class: 'num' }, fmtMin(goal - fixed)), h('div', { class: 'small muted' }, 'Repetition: practice, reviews, questions')))),
      h('p', { class: 'small muted', style: { margin: '.9rem 0 0' } }, `${plural(plan.total.blocksLeft, 'block')} left. The time follows from your exam dates and `, h('a', { href: '#/plan' }, 'study plan'), '.'));
  }

  /* ---- Coming up ---- */
  async function paintComing() {
    const my = ++seq;
    const [eps, mem] = await Promise.all([previewEpisodes(ctx, plan, days), allMemory()]);
    if (my !== seq) return;
    const due = (t) => mem.reduce((n, m) => n + Object.values(m.items).filter((s) => s.due && s.due <= t).length, 0);
    const rhythm = plan.rhythm;
    coming.replaceChildren(...eps.map((ep) => {
      const rows = ep.steps.map(stepRow);
      if (ep.warmup && rows.length) rows.splice(1, 0, varyRow('Warm-up', `Up to ${ep.warmup} questions about your last study day`));
      const waiting = due(Date.now() + ep.day * DAY);
      return h('div', { class: 'plan-day' },
        h('div', { class: 'row spread' }, h('h3', { class: 'group' }, ep.day === 0 ? 'Today' : ep.day === 1 ? 'Tomorrow' : `In ${ep.day} days`),
          h('span', { class: 'small muted num' }, ep.day === 0 && ep.done >= 1 ? `${fmtMin(ep.done)} of ${fmtMin(ep.goal)}` : fmtMin(ep.goal))),
        ep.complete ? h('p', { class: 'small muted' }, 'Today’s episode is done.') : null,
        rhythm.echoes && waiting && !ep.complete ? h('p', { class: 'small muted', style: { margin: '0 0 .6rem' } }, `${plural(waiting, 'question')} due. They come between the steps, up to ${rhythm.echoes} at a time.`) : null,
        rows.length ? h('ol', { class: 'path' }, rows) : ep.complete ? null : h('p', { class: 'small muted' }, 'Nothing left to play. Add material or switch on the ready-made blocks.'));
    }), days < 7 ? h('button', { class: 'btn block', style: { marginTop: '1rem' }, onclick: async (e) => { e.currentTarget.disabled = true; days++; await paintComing(); } }, 'Show the next day') : null,
    h('p', { class: 'small muted', style: { margin: '1rem 0 0' } }, 'A preview: it assumes that you pass each exam at the first try.'));
  }

  const inside = (s) => [s.tasks ? plural(s.tasks, 'practice task') : '', s.tasks ? 'questions from earlier' : '', s.recall ? `recall round (${s.recall} questions)` : ''].filter(Boolean);
  const what = (s) => !s.to ? s.label : `${s.replay ? 'Story again' : 'Story'}, ${s.from === 0 && s.to === s.scenes ? `all ${s.scenes} scenes` : s.to - s.from === 1 ? `scene ${s.to} of ${s.scenes}` : `scenes ${s.from + 1} to ${s.to} of ${s.scenes}`}`;
  function stepRow(s) {
    const extra = inside(s);
    const name = { review: 'Review', explain: 'Teach it back', oral: 'Oral exam question' }[s.kind];
    return h('li', { class: s.fixed ? '' : 'vary' }, h('i', { class: `knot ${s.fixed ? '' : 'vary'}` }),
      h('div', { class: 'grow' },
        h('div', { class: 'row spread' }, h('span', { class: 'small muted ellipsis' }, name ? `${name}, ${s.subject.name}` : s.subject.name), h('span', { class: 'small muted num' }, `${Math.round(s.min)} min`)),
        h('b', null, rich(s.title)),
        s.fixed ? h('div', { class: 'small muted' }, what(s)) : null,
        extra.length ? h('div', { class: 'inside small' }, h('i', { class: 'knot vary' }), h('span', null, `With ${extra.join(', ')}`)) : null));
  }
  const varyRow = (title, text) => h('li', { class: 'vary' }, h('i', { class: 'knot vary' }), h('div', { class: 'grow' }, h('b', null, title), h('div', { class: 'small muted' }, text)));

  /* ---- Order of the blocks ---- */
  function paintOrder() {
    order.replaceChildren(
      h('p', { class: 'small muted', style: { margin: '0 0 .4rem' } }, 'Inside a subject the blocks always come in this order. Which subject is next depends on how much is left before its exam. Tap a block to move it.'),
      ...plan.subjects.filter((x) => x.blocks.length).map(subjectOrder));
  }

  function subjectOrder(x) {
    const slot = x.subject.slot;
    let list = x.blocks, chosen = null, showDone = false;
    const body = h('div');
    const note = h('div', { class: 'small muted' });
    const own = () => !!plan.rhythm.order[slot]?.length;
    const isDone = (b) => blockDone(prog.get(b.id), b);
    const el = h('details', { class: 'plan-subject', ontoggle: () => { if (el.open) paint(); } },
      h('summary', { class: 'list-row' }, mark(x.subject), h('div', { class: 'grow' }, h('b', { class: 'ellipsis' }, x.subject.name), note), icon('down', 18)), body);
    paintNote();
    return el;

    function paintNote() {
      const done = x.blocks.filter(isDone).length;
      note.textContent = `${done} of ${plural(x.blocks.length, 'block')} done${own() ? ', your own order' : ''}`;
    }
    // Blocks this one builds on that come later in the list.
    function missing(b) {
      const at = new Map(list.map((y, k) => [y.id, k]));
      return (courses[slot]?.blocks?.[b.id]?.after || []).map((id) => list[at.get(id)]).filter((y) => y && !isDone(y) && at.get(y.id) > at.get(b.id));
    }
    async function save(next, focus) {
      list = next;
      paint(focus);
      await change((r) => ({ order: { ...r.order, [slot]: next.map((b) => b.id) } }));
      paintNote(); paint(focus);
    }
    // Only open blocks change places; finished ones stay where they are.
    function move(b, where) {
      const todo = list.filter((y) => !isDone(y));
      const k = todo.indexOf(b), to = where === 'first' ? 0 : where === 'last' ? todo.length - 1 : k + where;
      if (to < 0 || to >= todo.length || to === k) return;
      todo.splice(k, 1); todo.splice(to, 0, b);
      save([...list.filter(isDone), ...todo], where);
    }
    function paint(focus = null) {
      if (!el.open) return;
      const done = list.filter(isDone), todo = list.filter((b) => !isDone(b));
      const now = plan.subjects.find((y) => y.subject.slot === slot)?.next?.block?.id;
      const row = (b, k) => {
        const p = prog.get(b.id) || {}, late = missing(b), scenes = b.story?.scenes?.length || 0;
        const state = isDone(b) ? 'Done' : p.examPassed && needsSecure(b) ? 'Exam passed, trainer open' : p.storyDone ? 'Story done, exam open' : b.id === now ? 'Next' : '';
        return h('div', { class: `plan-block ${b.id === chosen ? 'on' : ''}` },
          h('button', { class: 'plan-pick', 'aria-expanded': String(b.id === chosen), disabled: isDone(b), onclick: () => { chosen = chosen === b.id ? null : b.id; paint(); } },
            h('span', { class: 'num muted' }, isDone(b) ? icon('check', 16) : k + 1),
            h('span', { class: 'grow' }, h('span', { class: 'plan-name' }, rich(b.title)),
              h('span', { class: 'small muted' }, [state, plural(scenes, 'scene')].filter(Boolean).join(', ')),
              late.length ? h('span', { class: 'small plan-warn' }, `Builds on “${late[0].title}”, which comes later`) : null)),
          b.id === chosen ? h('div', { class: 'btn-row' },
            h('button', { class: 'btn', 'data-move': 'first', disabled: k === 0, onclick: () => move(b, 'first') }, 'Play next'),
            h('button', { class: 'btn', 'data-move': '-1', disabled: k === 0, onclick: () => move(b, -1) }, 'Earlier'),
            h('button', { class: 'btn', 'data-move': '1', disabled: k === todo.length - 1, onclick: () => move(b, 1) }, 'Later')) : null);
      };
      body.replaceChildren(
        done.length ? h('button', { class: 'btn ghost block', onclick: () => { showDone = !showDone; paint(); } }, showDone ? 'Hide finished blocks' : `Show ${plural(done.length, 'finished block')}`) : '',
        ...(showDone ? done.map(row) : []), ...todo.map(row),
        own() ? h('button', { class: 'btn block', style: { margin: '.8rem 0' }, onclick: async () => {
          const before = plan.rhythm.order[slot];
          list = x.usual; chosen = null;
          await change((r) => ({ order: { ...r.order, [slot]: [] } }));
          paintNote(); paint();
          toast('Back to Lumen’s order', '', { label: 'Undo', onclick: async () => { list = applyOrder(x.usual, before); await change((r) => ({ order: { ...r.order, [slot]: before } })); paintNote(); paint(); } });
        } }, 'Back to Lumen’s order') : '');
      if (focus != null) body.querySelector(`[data-move="${focus}"]:not(:disabled)`)?.focus({ preventScroll: true });
    }
  }

  /* ---- Repetition ---- */
  function paintRepeat() {
    const r = plan.rhythm;
    const choice = (key, title, text, options) => {
      const seg = h('div', { class: 'seg', role: 'group', 'aria-label': title });
      options.forEach(([v, label]) => seg.append(h('button', { class: r[key] === v ? 'on' : '', 'aria-pressed': String(r[key] === v), onclick: async (e) => {
        seg.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b === e.currentTarget); b.setAttribute('aria-pressed', String(b === e.currentTarget)); });
        await change({ [key]: v });
        usual.hidden = isUsual();
      } }, label)));
      return h('div', { class: 'plan-choice' }, h('b', null, title), h('div', { class: 'small muted' }, text), seg);
    };
    const isUsual = () => Object.entries(DEFAULTS).every(([k, v]) => plan.rhythm[k] === v);
    const usual = h('button', { class: 'btn block', hidden: isUsual(), style: { marginTop: '1.2rem' }, onclick: async () => { await change({ ...DEFAULTS }); paintRepeat(); } }, 'Usual settings');
    repeat.replaceChildren(
      h('h3', { class: 'group' }, 'Inside a story'),
      choice('practice', 'Practice after each scene', 'New tasks on the scene and one question from an earlier scene.', [[2, '2 tasks'], [1, '1 task'], [0, 'Off']]),
      choice('round', 'Recall round', 'Questions from the whole story at its end, wrong ones first.', [[5, '5'], [3, '3'], [0, 'Off']]),
      h('h3', { class: 'group' }, 'Between the steps'),
      choice('echoes', 'Warm-up and memory questions', 'A question comes back after 1, 3, 7, 14, 30 and 60 days. A wrong answer starts again at 1 day.', [[5, 'Up to 5'], [3, 'Up to 3'], [0, 'Off']]),
      h('h3', { class: 'group' }, 'As a step of its own: how often'),
      choice('review', 'Review of a finished block', 'After 3 days, then 6, 12, 24 and 30. Never in the middle of a story.', [[3, 'Every 3rd'], [5, 'Every 5th'], [0, 'Off']]),
      choice('explain', 'Teach it back', 'You explain a block in your own words.', [[5, 'Every 5th'], [10, 'Every 10th'], [0, 'Off']]),
      choice('oral', 'Oral exam question', settings.apiKey ? 'For subjects with an oral exam.' : 'For subjects with an oral exam. Needs a Claude API key in Settings.', [[8, 'Every 8th'], [16, 'Every 16th'], [0, 'Off']]),
      usual);
  }

  paintTop(); paintOrder(); paintRepeat();
  await paintComing();
}
