// "Edit Mega Story" (Matura tab). First what you can change: the order of the blocks (the fixed path) and the repetition
// (it varies). Every change is saved at once. Above them: what comes next and the started blocks (coming-up.js).
import { h, topbar, panel, mark, toast, empty, keepParts } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { slot } from '../core/look.js';
import { subjectKey } from './subject-mark.js';
import { getSettings } from '../core/store.js';
import { complete } from '../matura/model.js';
import { computePlan, loadPlan, fmtMin } from '../matura/plan.js';
import { getCourses } from '../matura/course.js';
import { setRhythm, applyOrder, DEFAULTS } from '../matura/rhythm.js';
import { episodeToday } from '../matura/mega.js';
import { listDrafts } from '../core/drafts.js';
import { activeBlocks, comingUp } from './coming-up.js';
import { dayLeft, lessonTitle, plural, setupLink } from './mega-parts.js';

export default async function megaEdit(root) {
  const parts = { bar: topbar('Edit Mega Story', { back: '#/matura' }), note: null };
  const data = { state: 'loading', goal: 0, goalText: '', leftText: '', fixed: 0, vary: 0, parts };
  const head = keepParts(slot('editHead', data, nightEdit), { bar: parts.bar });
  root.append(head.el);
  const [shared, settings, courses, stories] = await Promise.all([loadPlan(), getSettings(), getCourses(), listDrafts('story:')]);
  const { prog } = shared;
  const ctx = { ...shared, settings, courses };
  let { plan } = shared;
  if (!plan.ready) {
    head.update(Object.assign(data, { state: 'no-plan' }));
    root.append(empty('matura', 'No plan yet',
      plan.reason === 'setup' ? 'Choose your Matura subjects first.' : 'Enter your next exam date. Lumen plans the Mega Story back from it.',
      h('a', { class: 'btn primary', href: setupLink(plan.reason) }, plan.reason === 'setup' ? 'Choose subjects' : 'Enter exam dates')));
    return;
  }
  let ep = await episodeToday(plan);
  const order = h('div'), repeat = h('div');
  const coming = comingUp(), blocks = activeBlocks({ plan: () => plan, prog, stories });
  const { isActive, placeIn, restart } = blocks;
  root.append(
    coming.el,
    panel('mega-order', 'Order of the blocks', { open: false, summary: 'The fixed path. You can move blocks.' }, order),
    panel('mega-repeat', 'Repetition', { summary: 'Varies with what you remember. You decide how much.' }, repeat));
  /** Something changed: save it, then work the plan out again. */
  let queue = Promise.resolve(); // quick taps wait for each other
  const change = (patch) => (queue = queue.then(async () => {
    await setRhythm(typeof patch === 'function' ? patch(plan.rhythm) : patch);
    plan = await computePlan({ ...ctx, states: plan.states });
    ep = await episodeToday(plan);
    paintTop();
    coming.update({ ...ctx, plan }, blocks);
  }));

  /* ---- Today's time: path and repetition ---- */
  function paintTop() {
    const goal = ep.full;
    const share = plan.total.playMinutes ? (plan.total.learnShare * plan.total.fixed) / plan.total.playMinutes : 0;
    const fixed = Math.round(goal * share);
    parts.note = h('p', { class: 'small muted plan-note' }, `${plural(plan.total.blocksLeft, 'block')} left. The time follows from your exam dates and `,
      h('a', { href: '#/plan' }, 'study plan'), '.');
    Object.assign(data, {
      state: 'ready', goal, goalText: fmtMin(goal), fixed, vary: goal - fixed, fixedText: fmtMin(fixed), varyText: fmtMin(goal - fixed),
      leftText: ep.progress >= 1 || plan.today.done >= 1 ? (dayLeft(ep) > 0 ? `${fmtMin(dayLeft(ep))} left` : 'Done for today') : '',
    });
    head.update(data);
    keepParts(head, parts);
  }

  /* ---- Order of the blocks ---- */
  function paintOrder() {
    order.replaceChildren(
      h('p', { class: 'small muted' }, 'Inside a subject the blocks always come in this order. Between two blocks you choose: go on with this Lernziel or change the subject. Tap a block to move or restart it.',
        plan.total.short ? ' Not everything fits before your exam any more: the Lernziele that others build on come first. Your own order stays as it is.' : ''),
      ...plan.subjects.filter((x) => x.blocks.length).map(subjectOrder));
  }

  function subjectOrder(x) {
    const slot = x.subject.slot;
    let list = x.blocks, chosen = null, showDone = false;
    const body = h('div');
    const note = h('div', { class: 'small muted' });
    const own = () => !!plan.rhythm.order[slot]?.length;
    const isDone = (b) => complete(prog.get(b.id), b);
    const el = h('details', { class: 'plan-subject', 'data-subject': subjectKey(x.subject.optionId), ontoggle: () => { if (el.open) paint(); } },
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
        const late = missing(b), scenes = b.story?.scenes?.length || 0;
        const state = isDone(b) ? 'Done' : isActive(b) ? placeIn(b) : b.id === now ? 'Next' : '';
        return h('div', { class: `plan-block ${b.id === chosen ? 'on' : ''}`, 'data-state': isDone(b) ? 'done' : isActive(b) ? 'open' : b.id === now ? 'next' : 'later' },
          h('button', { class: 'plan-pick', 'aria-expanded': String(b.id === chosen),
            onclick: () => { chosen = chosen === b.id ? null : b.id; paint(); } },
            h('span', { class: 'num muted' }, isDone(b) ? icon('check', 16) : k + 1),
            h('span', { class: 'grow' }, h('span', { class: 'plan-name' }, lessonTitle(b.title)),
              h('span', { class: 'small muted' }, [state, /cene \d/.test(state) ? '' : plural(scenes, 'scene')].filter(Boolean).join(', ')),
              late.length ? h('span', { class: 'small plan-warn' }, `Builds on “${late[0].title}”, which comes later`) : null)),
          b.id === chosen && !isDone(b) ? h('div', { class: 'btn-row' },
            h('button', { class: 'btn', 'data-move': 'first', disabled: k === 0, onclick: () => move(b, 'first') }, 'Play next'),
            h('button', { class: 'btn', 'data-move': '-1', disabled: k === 0, onclick: () => move(b, -1) }, 'Earlier'),
            h('button', { class: 'btn', 'data-move': '1', disabled: k === todo.length - 1, onclick: () => move(b, 1) }, 'Later')) : null,
          b.id === chosen && (isDone(b) || isActive(b)) ? h('button', { class: 'btn ghost block', onclick: () => restart(b, x) }, 'Restart block') : null);
      };
      body.replaceChildren(
        done.length ? h('button', { class: 'btn ghost block', onclick: () => { showDone = !showDone; paint(); } },
          showDone ? 'Hide finished blocks' : `Show ${plural(done.length, 'finished block')}`) : '',
        ...(showDone ? done.map(row) : []), ...todo.map(row),
        own() ? h('button', { class: 'btn block', onclick: async () => {
          const before = plan.rhythm.order[slot];
          list = x.usual; chosen = null;
          await change((r) => ({ order: { ...r.order, [slot]: [] } }));
          paintNote(); paint();
          toast('Back to Lumen’s order', '', { label: 'Undo', onclick: async () => {
            list = applyOrder(x.usual, before);
            await change((r) => ({ order: { ...r.order, [slot]: before } }));
            paintNote();
            paint();
          } });
        } }, 'Back to Lumen’s order') : '');
      if (focus != null) body.querySelector(`[data-move="${focus}"]:not(:disabled)`)?.focus({ preventScroll: true });
    }
  }

  /* ---- Repetition ---- */
  let usual = null; // "Usual settings": only there while something differs from them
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
    usual = h('button', { class: 'btn block plan-more', hidden: isUsual(), onclick: async () => {
      const before = Object.fromEntries(Object.keys(DEFAULTS).map((k) => [k, plan.rhythm[k]]));
      await change({ ...DEFAULTS });
      paintRepeat();
      toast('Back to the usual settings', '', { label: 'Undo', onclick: async () => { await change(before); paintRepeat(); } });
    } }, 'Usual settings');
    repeat.replaceChildren(
      h('p', { class: 'small muted' }, 'While there are blocks left to learn, repetition takes about a third of the day. '
        + 'It gets more when there is time left over, and in the last three weeks before an exam. Mistakes always come back. A block you no longer know begins again by itself, at most one a day.'),
      h('h3', { class: 'group' }, 'Inside a story'),
      choice('practice', 'Practice after each scene', 'New tasks on the scene and one question from an earlier scene.', [[2, '2 tasks'], [1, '1 task'], [0, 'Off']]),
      choice('round', 'Last questions', 'Questions from the whole story at its end, wrong ones first.', [[5, '5'], [3, '3'], [0, 'Off']]),
      h('h3', { class: 'group' }, 'Between two blocks, weakest subjects first'),
      choice('echoes', 'Questions that come back', 'A question comes back after 1, 3, 7, 14, 30 and 60 days. A wrong answer starts again at 1 day.',
        [[10, 'Up to 10'], [5, 'Up to 5'], [3, 'Up to 3'], [0, 'Off']]),
      h('h3', { class: 'group' }, 'After the questions: one of these, by turns'),
      choice('review', 'Repetition of a finished block', 'After 3 days, then 6, 12, 24 and 30. Never in the middle of a story.',
        [[3, 'Every 3rd'], [5, 'Every 5th'], [0, 'Off']]),
      choice('explain', 'Explain it in your own words', 'Two sentences about a block you finished.', [[5, 'Every 5th'], [10, 'Every 10th'], [0, 'Off']]),
      choice('oral', 'Oral exam question', 'In subjects with an oral exam, after your first story there. At most once a day per subject.',
        [[8, 'Every 8th'], [16, 'Every 16th'], [0, 'Off']]),
      usual);
  }

  paintTop(); paintOrder(); paintRepeat();
  coming.update({ ...ctx, plan }, blocks);
}

/** Night map's head: the bar, then today's time split into path and repetition. */
function nightEdit(first) {
  const el = document.createDocumentFragment(), top = h('section', { class: 'plan-top' });
  el.append(first.parts.bar);
  const update = (d) => {
    if (d.state !== 'ready') return;
    if (!top.parentNode) d.parts.bar.after(top);
    top.replaceChildren(
      h('div', { class: 'small muted' }, 'Today'),
      h('div', { class: 'plan-goal num' }, d.goalText),
      d.leftText ? h('div', { class: 'small muted num' }, d.leftText) : '',
      h('div', { class: 'plan-split', role: 'img', 'aria-label': `${d.fixedText} path, ${d.varyText} repetition` },
        h('i', { style: { flexGrow: d.fixed } }), h('i', { class: 'vary', style: { flexGrow: d.vary } })),
      h('div', { class: 'plan-key' },
        h('div', null, h('i', { class: 'knot' }), h('div', null, h('b', { class: 'num' }, d.fixedText),
          h('div', { class: 'small muted' }, 'Fixed: stories, exercises, exams'))),
        h('div', null, h('i', { class: 'knot vary' }), h('div', null, h('b', { class: 'num' }, d.varyText),
          h('div', { class: 'small muted' }, 'Varies: practice, repetition, questions')))),
      d.parts.note);
  };
  update(first);
  return { el, update };
}
