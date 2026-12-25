// "Edit Mega Story" (Matura tab). First what you can change: the order of the blocks (the fixed path) and the repetition
// (it varies). Every change is saved at once. Above them the active blocks: started, not complete.
// Below, folded: what comes next, as a short list that opens to the whole day.
import { h, topbar, panel, mark, toast, empty, keepParts } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { slot } from '../core/look.js';
import { subjectKey } from './subject-mark.js';
import { getSettings } from '../core/store.js';
import { complete, isEmpty, started } from '../matura/model.js';
import { blockWork, computePlan, loadPlan, fmtMin, replayStep } from '../matura/plan.js';
import { getCourses } from '../matura/course.js';
import { previewEpisodes } from '../matura/preview.js';
import { setRhythm, applyOrder, DEFAULTS } from '../matura/rhythm.js';
import { episodeToday, goOnWith } from '../matura/mega.js';
import { go } from '../core/router.js';
import { countDue } from '../core/memory.js';
import { listDrafts } from '../core/drafts.js';
import { restartAfterAsking } from './common.js';
import { dayLeft, lessonTitle, plural, setupLink } from './mega-parts.js';

const DAY = 864e5;
const ACTIVE = 5; // active Lernziele shown before "Show all"
const SHORT = 3; // steps shown before "Show the whole day"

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
  let days = 1, seq = 0, whole = false;
  const active = h('div'), coming = h('div'), order = h('div'), repeat = h('div');
  const next = panel('mega-coming', 'Coming up', { open: false, summary: 'The next steps, one after the other' }, coming);
  root.append(
    panel('mega-active', 'Active blocks', { summary: 'Started, not finished yet' }, active),
    panel('mega-order', 'Order of the blocks', { open: false, summary: 'The fixed path. You can move blocks.' }, order),
    panel('mega-repeat', 'Repetition', { summary: 'Varies with what you remember. You decide how much.' }, repeat),
    next);
  // Looking ahead takes a moment, so it is only worked out while the list is open.
  next.addEventListener('toggle', () => { if (next.open && !coming.childElementCount) paintComing(); });

  /** Something changed: save it, then work the plan out again. */
  let queue = Promise.resolve(); // quick taps wait for each other
  const change = (patch) => (queue = queue.then(async () => {
    await setRhythm(typeof patch === 'function' ? patch(plan.rhythm) : patch);
    plan = await computePlan({ ...ctx, states: plan.states });
    ep = await episodeToday(plan);
    paintTop();
    if (next.open) await paintComing(); else coming.replaceChildren();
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

  /* ---- Coming up ---- */
  async function paintComing() {
    const my = ++seq;
    if (!coming.childElementCount) coming.replaceChildren(h('p', { class: 'small muted', role: 'status' }, 'Working out the next steps…'));
    await new Promise((done) => { setTimeout(done, 30); }); // the screen reacts first
    const [eps, waiting] = await Promise.all([
      previewEpisodes(ctx, plan, days), Promise.all(Array.from({ length: days }, (_, d) => countDue(Date.now() + d * DAY)))]);
    if (my !== seq || !root.isConnected) return;
    const rhythm = plan.rhythm;
    const total = merge(eps[0]?.steps || []).length;
    const more = !whole && (total > SHORT || days > 1);
    const button = (label, act) => h('button', { class: 'btn block plan-more', onclick: async (e) => {
      e.currentTarget.disabled = true;
      act();
      await paintComing();
      coming.querySelector('.plan-more')?.focus({ preventScroll: true });
    } }, label);
    coming.replaceChildren(...(whole ? eps : eps.slice(0, 1)).map((e) => {
      const rows = merge(e.steps).map(stepRow);
      if (e.warmup && rows.length) rows.splice(1, 0, varyRow('Questions that come back', `Up to ${e.warmup} about your last study day`));
      const due = waiting[e.day];
      return h('div', { class: 'plan-day' },
        h('div', { class: 'row spread' }, h('h3', { class: 'group' }, e.day === 0 ? 'Today' : e.day === 1 ? 'Tomorrow' : `In ${e.day} days`),
          h('span', { class: 'small muted num' }, e.day === 0 ? (dayLeft(ep) > 0 ? `${fmtMin(dayLeft(ep))} left` : 'done') : fmtMin(e.goal))),
        e.complete ? h('p', { class: 'small muted' }, 'Today’s part is done.') : null,
        whole && rhythm.echoes && due && !e.complete
          ? h('p', { class: 'small muted' }, `Questions come back between the steps, up to ${rhythm.echoes} at a time.`) : null,
        rows.length ? h('ol', { class: 'path' }, whole ? rows : rows.slice(0, SHORT))
          : e.complete ? null : h('p', { class: 'small muted' }, 'Nothing left to play. Add material or switch on the ready-made blocks.'));
    }), ...[
      more ? button('Show the whole day', () => { whole = true; }) : null,
      !more && days < 7 ? button('Show the next day', () => { whole = true; days++; }) : null,
      whole ? h('button', { class: 'btn ghost block', onclick: () => { whole = false; days = 1; paintComing(); next.scrollIntoView({ block: 'start' }); } }, 'Show less') : null,
      h('p', { class: 'small muted plan-note' }, 'A preview: it assumes that you pass each exam at the first try.')].filter(Boolean));
  }

  /** Steps of the same block in a row are one line: story, exercise, exam. */
  function merge(steps) {
    const out = [];
    for (const s of steps) {
      const last = out.at(-1);
      if (last?.block && s.fixed && last.fixed && last.block.id === s.block?.id) {
        Object.assign(last, { min: last.min + s.min, tasks: last.tasks + s.tasks, recall: last.recall || s.recall, what: [...last.what, what(s)] });
      } else out.push({ ...s, what: [what(s)] });
    }
    return out;
  }

  const inside = (s) => [s.tasks ? plural(s.tasks, 'practice task') : '', s.tasks ? 'questions from earlier' : '',
    s.recall ? `${s.recall} last questions about the whole story` : ''].filter(Boolean);
  const scenesOf = (s) => (s.from === 0 && s.to === s.scenes ? `all ${s.scenes} scenes`
    : s.to - s.from === 1 ? `scene ${s.to} of ${s.scenes}` : `scenes ${s.from + 1} to ${s.to} of ${s.scenes}`);
  const what = (s) => !s.to ? s.label : `${s.replay ? 'Story again' : 'Story'}, ${scenesOf(s)}`;
  function stepRow(s) {
    const extra = inside(s);
    const name = { review: 'Repetition', repair: 'Your mistakes', fresh: 'Keep it fresh', explain: 'Explain it in your own words', oral: 'Oral exam question' }[s.kind];
    return h('li', { class: s.fixed ? '' : 'vary', 'data-kind': s.kind, 'data-subject': subjectKey(s.subject.optionId) }, h('i', { class: `knot ${s.fixed ? '' : 'vary'}` }),
      h('div', { class: 'grow' },
        h('div', { class: 'row spread' }, h('span', { class: 'small muted ellipsis' }, name ? `${name}, ${s.subject.name}` : s.subject.name),
          h('span', { class: 'small muted num' }, `${Math.round(s.min)} min`)),
        h('b', null, lessonTitle(s.title)),
        s.fixed ? h('div', { class: 'small muted' }, s.what.join(', then ')) : null,
        extra.length ? h('div', { class: 'inside small' }, h('i', { class: 'knot vary' }), h('span', null, `With ${extra.join(', ')}`)) : null));
  }
  const varyRow = (title, text) => h('li', { class: 'vary' }, h('i', { class: 'knot vary' }),
    h('div', { class: 'grow' }, h('b', null, title), h('div', { class: 'small muted' }, text)));

  /* ---- Active blocks: what you started and didn't finish, by Lernziel ---- */
  // In scene 1 there is only a draft: it counts as soon as the introduction is behind you.
  const reading = new Map(stories.filter((d) => d.value?.intro).map((d) => [d.key.slice(6), d.at]));
  const isActive = (b) => started(prog.get(b.id), b, reading.has(b.id));
  const restart = (b, x) => restartAfterAsking(b, { passed: !!prog.get(b.id)?.examPassed, trial: complete(prog.get(b.id), b) && x.st.trialUnlocked });
  const workOf = (b) => blockWork(b, prog.get(b.id), 1, replayStep(plan.mega, b.id), plan.rhythm, plan.failed?.get(b.id))?.step;

  /** Where you are in a block, in words. */
  function placeIn(b) {
    const p = prog.get(b.id) || {}, step = workOf(b), scenes = b.story?.scenes?.length || 0;
    if (!step) return '';
    const before = scenes ? 'Story done, ' : '', say = (text) => (before + text).replace(/^./, (c) => c.toUpperCase());
    const place = step.rest ? say('exam again tomorrow') : step.kind === 'story' ? (p.storyDone ? `Story again, scene ${step.scene + 1} of ${scenes}`
      : p.restartedAt && !step.scene && !reading.has(b.id) ? 'Restarted, begins at the introduction' : `Scene ${step.scene + 1} of ${scenes}`)
      : step.kind === 'secure' ? 'Exam passed, trainer next' : say({ practice: 'exercise next', repair: 'your mistakes next', exam: 'exam next' }[step.kind]);
    return plan.mega?.deferred?.[b.id] > Date.now() ? `${place}. Skipped for now` : place;
  }

  /** [{ x: subject, title, blocks: the started ones, done, of, next, at }], the latest first. A block is listed once. */
  function activeGoals() {
    const out = [];
    for (const x of plan.subjects.filter((y) => !y.over)) {
      const listed = new Set();
      const add = (title, blocks) => {
        const open = blocks.filter((b) => isActive(b) && !listed.has(b.id)), done = blocks.filter((b) => complete(prog.get(b.id), b)).length;
        open.forEach((b) => listed.add(b.id));
        const next = blocks.find((b) => !isEmpty(b) && !complete(prog.get(b.id), b));
        if (!open.length && !(done && next && !listed.has(next.id))) return;
        const at = Math.max(...blocks.map((b) => { const p = prog.get(b.id) || {}; return Math.max(p.storyAt || 0, p.lastPlayed || 0, p.restartedAt || 0, reading.get(b.id) || 0); }));
        out.push({ x, title, blocks: open, done, of: blocks.length, next, at });
      };
      for (const lz of x.st.items) if (!lz.mastered) add(lz.text, x.blocks.filter((b) => lz.covering.includes(b.id)));
      // Your own blocks may belong to no Lernziel, or to one that isn't part of your choice of subjects.
      const covered = new Set(x.st.items.flatMap((lz) => lz.covering));
      for (const t of x.st.topics) add(t.title, x.blocks.filter((b) => b.topicId === t.id && !covered.has(b.id)));
    }
    return out.sort((a, b) => !!b.blocks.length - !!a.blocks.length || b.at - a.at);
  }

  function paintActive(all = false) {
    const goals = activeGoals();
    if (!goals.length) { active.replaceChildren(h('p', { class: 'small muted' }, 'Nothing started yet. The Mega Story opens your first block.')); return; }
    active.replaceChildren(...(all ? goals : goals.slice(0, ACTIVE)).map((g) => h('section', { class: 'plan-active', 'data-subject': subjectKey(g.x.subject.optionId), 'data-state': g.blocks.length ? 'open' : 'next' },
      h('div', { class: 'small muted' }, `${g.x.subject.name}${g.of > 1 ? `, ${g.done} of ${g.of} blocks done` : ''}`),
      h('h3', { lang: 'de' }, g.title),
      g.blocks.length ? g.blocks.map((b) => {
        const step = workOf(b), wait = !step || step.rest;
        const at = step?.kind === 'story' ? step.scene + 1 : null; // for a look that draws the way through the scenes
        return h('div', { class: 'plan-open', 'data-kind': step?.kind || null, style: at ? `--scene:${at};--scenes:${b.story.scenes.length}` : null },
          h('div', { class: 'plan-name' }, lessonTitle(b.title)), h('div', { class: 'small muted' }, placeIn(b)),
          h('div', { class: 'btn-row' },
            wait ? h('a', { class: 'btn', href: `#/lb/${b.id}` }, 'Open block')
              : h('button', { class: 'btn', onclick: async (e) => { e.currentTarget.disabled = true; go((await goOnWith(plan, g.x, { ...step, block: b })).slice(1)); } }, 'Go on'),
            h('button', { class: 'btn ghost', onclick: () => restart(b, g.x) }, 'Restart block')));
      }) : h('div', { class: 'small muted' }, 'Next: ', lessonTitle(g.next.title)))),
    !all && goals.length > ACTIVE ? h('button', { class: 'btn block', onclick: () => paintActive(true) }, `Show all ${goals.length}`) : '');
  }

  /* ---- Order of the blocks ---- */
  function paintOrder() {
    order.replaceChildren(
      h('p', { class: 'small muted' }, 'Inside a subject the blocks always come in this order. Which subject is next depends on how much is left before its exam. Tap a block to move or restart it.',
        plan.total.short ? ' Not everything fits before your exam any more: what others build on comes first, and a bit of every topic. Your own order stays as it is.' : ''),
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
        + 'It gets more when there is time left over, and in the last three weeks before an exam. Mistakes always come back.'),
      h('h3', { class: 'group' }, 'Inside a story'),
      choice('practice', 'Practice after each scene', 'New tasks on the scene and one question from an earlier scene.', [[2, '2 tasks'], [1, '1 task'], [0, 'Off']]),
      choice('round', 'Last questions', 'Questions from the whole story at its end, wrong ones first.', [[5, '5'], [3, '3'], [0, 'Off']]),
      h('h3', { class: 'group' }, 'Between the steps'),
      choice('echoes', 'Questions that come back', 'A question comes back after 1, 3, 7, 14, 30 and 60 days. A wrong answer starts again at 1 day.',
        [[5, 'Up to 5'], [3, 'Up to 3'], [0, 'Off']]),
      h('h3', { class: 'group' }, 'As a step of its own: how often'),
      choice('review', 'Repetition of a finished block', 'After 3 days, then 6, 12, 24 and 30. Never in the middle of a story.',
        [[3, 'Every 3rd'], [5, 'Every 5th'], [0, 'Off']]),
      choice('explain', 'Explain it in your own words', 'Two sentences about a block you finished.', [[5, 'Every 5th'], [10, 'Every 10th'], [0, 'Off']]),
      choice('oral', 'Oral exam question', 'In subjects with an oral exam, after your first story there. At most once a day per subject.',
        [[8, 'Every 8th'], [16, 'Every 16th'], [0, 'Off']]),
      usual);
  }

  paintTop(); paintActive(); paintOrder(); paintRepeat();
  if (next.open) await paintComing();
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
