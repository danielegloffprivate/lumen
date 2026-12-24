// Matura setup. The first time: one decision per screen (subjects, dates, done), then straight into the Mega Story.
// Later: everything on one page, each line opens its own question. Every answer is kept as a draft at once.
import { h, topbar, toast, field } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { db } from '../core/db.js';
import { getMatura, dateKey } from '../core/store.js';
import { saveDraft, loadDraft, clearDraft } from '../core/drafts.js';
import { OFFICIAL, SLOTS, subjectsFor } from '../data/matura.js';
import { readyIndex, ensureAllReady, onReady } from '../matura/readymade.js';
import { go, goBack, query, render } from '../core/router.js';
import {
  CHOICES, STEPS, FIXED, LEVELS, optionOf, clash, hardClash, assumedDate, lastSession, dateProblem, niceDate,
  draftFrom, isOpen, isComplete, isChanged, datesClash, saveSetup, ownTopics,
} from './setup-rules.js';

const DRAFT = 'matura-setup';
const de = (text, tag = 'span') => h(tag, { lang: 'de' }, text);
const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);

let origin = null; // 'mega' = opened from the Mega Story, which is where saving leads back to

/* Steps are real entries in the history, so the phone's "back" goes to the question before. */
const came = new Map(); // step → the step it was opened from
const openStep = (to, from) => { came.set(to, from); location.hash = `#/matura/setup?step=${to}`; };
const backStep = (here, to) => {
  if (came.get(here) === to) { came.delete(here); history.back(); } else location.replace(`#/matura/setup?step=${to}`);
};

export default async function maturaSetup(root) {
  const [saved, kept, packs] = await Promise.all([getMatura(), loadDraft(DRAFT), readyIndex()]);
  const draft = { ...draftFrom(saved), ...(kept || {}) };
  if (!query().has('step') || query().has('from')) origin = query().get('from');
  const hasDates = saved?.dates?.part1 || saved?.dates?.part2;
  const first = !saved?.configured || (!hasDates && !isComplete(draft));
  const ctx = { root, saved, draft, packs, first, keep: () => (isChanged(draft, saved) ? saveDraft(DRAFT, draft) : clearDraft(DRAFT)) };
  root.classList.add('setup');

  let step = query().get('step') || '';
  if (step === 'dates') step = 'part1';
  if (step === 'done' && saved?.configured) return doneScreen(ctx);
  if (first && !STEPS.includes(step)) {
    step = STEPS.find((s) => isOpen(s, draft)) || 'part2';
    // The address names the question, otherwise "back" would open the next unanswered one again.
    if (/^#\/matura\/setup(\?|$)/.test(location.hash)) {
      history.replaceState(history.state, '', `#/matura/setup?step=${step}${origin ? `&from=${origin}` : ''}`);
    }
  }
  if (!STEPS.includes(step)) return overview(ctx);
  ctx.step = step;
  if (step === 'level') return levelStep(ctx);
  if (step === 'part1' || step === 'part2') return dateStep(ctx);
  return choiceStep(ctx);
}

/* ---------------- one question ---------------- */
const PHASES = ['Subjects', 'Dates', 'Done'];
const phaseOf = (step) => (step === 'done' ? 2 : step.startsWith('part') ? 1 : 0);

function phases(step) {
  const now = phaseOf(step);
  const inSubjects = STEPS.filter((s) => phaseOf(s) === 0);
  const list = now === 0 ? inSubjects : STEPS.filter((s) => phaseOf(s) === 1);
  return h('ol', { class: 'phases', 'aria-label': 'Setup' }, PHASES.map((name, i) =>
    h('li', { class: i < now ? 'was' : i === now ? 'now' : '', 'aria-current': i === now ? 'step' : null },
      h('span', null, name, i === now && now < 2 ? h('span', { class: 'num' }, ` ${list.indexOf(step) + 1} of ${list.length}`) : null))));
}

function head(ctx, title, sub) {
  const { root, step, first } = ctx;
  const before = first ? STEPS[STEPS.indexOf(step) - 1] : null;
  const bar = topbar(first ? 'Set up your Matura' : 'Matura setup', { back: first ? '#/' : '#/matura/setup' });
  const arrow = bar.querySelector('a');
  // Inside the setup the arrow leads to the question before (or back to the overview), not out of it.
  if (before || !first) {
    arrow.addEventListener('click', (e) => {
      e.preventDefault();
      if (before) backStep(step, before); else backStep(step, '');
    });
  }
  root.append(...[bar, first ? phases(step) : null, h('h2', { class: 'ask' }, title), sub ? h('p', { class: 'muted' }, sub) : null].filter(Boolean));
}

/** After an answer: the next open question, or (later changes) back to the overview. */
async function answered(ctx) {
  const { step, draft, first } = ctx;
  await ctx.keep();
  if (!first) return backStep(step, '');
  const next = STEPS.slice(STEPS.indexOf(step) + 1).find((s) => isOpen(s, draft)) || STEPS.find((s) => isOpen(s, draft));
  if (next) return openStep(next, step);
  return finish(ctx);
}

function choiceStep(ctx) {
  const { root, step, draft, packs, first } = ctx;
  const { ask, name, gloss } = CHOICES.find((c) => c.id === step);
  const slot = SLOTS.find((s) => s.id === step);
  head(ctx, ask, [de(name), ` (${gloss}), one of your 12 exam subjects.`]);

  const later = (id) => first && STEPS.indexOf(id) > STEPS.indexOf(step);
  const tile = (o) => {
    const c = clash(step, o.id, draft.choices);
    const blocked = !!c?.hard && !later(c.slot) && first;
    const on = draft.choices[step] === o.id;
    const note = c && !(c.hard && later(c.slot)) ? c.text : '';
    return h('button', {
      class: `option setup-option ${on ? 'picked' : ''}`, 'aria-pressed': String(on), disabled: blocked,
      onclick: () => {
        draft.choices[step] = o.id;
        // The newest answer counts: a later one that no longer fits is asked again.
        if (c?.hard) delete draft.choices[c.slot];
        answered(ctx);
      },
    }, de(o.name, 'b'), note ? h('span', { class: 'small muted' }, note, c.hard && !blocked ? '. You will choose that one again.' : '') : null);
  };
  const ready = slot.options.filter((o) => packs[o.id]), own = slot.options.filter((o) => !packs[o.id]);
  const group = (title, text, list) => (list.length ? h('section', { class: 'setup-group' },
    h('h3', null, title), h('p', { class: 'small muted' }, text), h('div', { class: 'options' }, list.map(tile))) : null);
  root.append(...[
    group('With ready-made blocks', 'The lessons are in Lumen already. You can start today.', ready),
    group(ready.length ? 'Without ready-made blocks' : 'No ready-made blocks yet',
      'Lumen has no lessons for these. You add your own material (a book, a script), and the blocks are made from it.', own),
  ].filter(Boolean));
  if (first && step === STEPS[0]) root.append(haveProgress());
  if (first && draft.choices[step] && !hardClash(step, draft.choices)) root.append(nextButton(ctx));
}

const nextButton = (ctx) => h('button', { class: 'btn primary block setup-next', onclick: () => answered(ctx) }, 'Keep this answer');

/** Somebody who used Lumen before: their progress comes back instead of a new setup. */
function haveProgress() {
  const input = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden', 'aria-label': 'Backup file' });
  const error = h('p', { class: 'say-error', role: 'alert' });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    error.textContent = '';
    try {
      const { restoreBackup } = await import('./settings.js');
      let b = null;
      try { b = JSON.parse(await file.text()); } catch { /* not a backup: said below */ }
      if (b?.format !== 'lumen-backup') {
        error.textContent = 'This is not a Lumen backup. Choose a file named lumen-backup-….json.';
        return;
      }
      await restoreBackup(b.data);
      if (!(await getMatura())?.configured) { error.textContent = 'The backup was restored, but it has no Matura setup in it. Go on here.'; return; }
      await clearDraft(DRAFT);
      toast('Backup restored. Welcome back.', 'good');
      go('/');
    } catch (e) {
      console.warn(e);
      error.textContent = 'The backup could not be restored. Nothing was lost, you can try again.';
    }
  });
  return h('section', { class: 'setup-group' }, h('h3', null, 'Used Lumen before?'),
    h('div', { class: 'btn-row' },
      h('button', { class: 'btn ghost', onclick: () => input.click() }, 'Restore a backup'),
      h('a', { class: 'btn ghost', href: '#/sync' }, 'Connect sync')),
    error, input);
}

function levelStep(ctx) {
  const { root, draft } = ctx;
  head(ctx, 'One subject on the extended level?', [de('Erweitertes Niveau'), ' (extended level): harder, and it counts three times. At most one of these.']);
  const pick = (id, title, note) => h('button', {
    class: `option setup-option ${draft.level === id ? 'picked' : ''}`, 'aria-pressed': String(draft.level === id),
    onclick: () => { draft.level = id; answered(ctx); },
  }, title, note ? h('span', { class: 'small muted' }, note) : null);
  root.append(h('div', { class: 'options' },
    pick('none', h('b', null, 'None, all on the normal level')),
    LEVELS.map((id) => {
      const name = optionOf(id, draft.choices[id] || id)?.name || CHOICES.find((c) => c.id === id)?.name;
      return pick(id, de(name, 'b'), null);
    })));
  if (optionOf('schwerpunkt', draft.choices.schwerpunkt)?.forceExt) {
    root.append(h('p', { class: 'small muted setup-note' }, 'Your ', de('Schwerpunktfach'), ' is a language: it is always on the extended level, whatever you choose here.'));
  }
}

function dateStep(ctx) {
  const { root, step, draft, saved } = ctx;
  const part = step === 'part1' ? 1 : 2;
  head(ctx, part === 1 ? 'When is your first exam part?' : 'And the second part?',
    part === 1 ? [de('1. Teilprüfung'), ' (first partial exam). Lumen plans your days back from here. You can change the date at any time.']
      : [de('2. Teilprüfung'), ' (second partial exam), usually one session later.']);

  const input = h('input', { class: 'input', type: 'date', id: 'exam-date', min: dateKey(), value: draft.dates[step] || '' });
  const box = field('First exam day of this part', input);
  const past = saved?.dates?.[step]; // a date that has passed since it was entered may stay
  const problem = () => (input.value && input.value === past ? '' : dateProblem(part, input.value, draft.dates));
  const set = (iso, { assumed = false, same = false } = {}) => {
    draft.dates[step] = iso;
    draft.assumed = { ...draft.assumed, [step]: assumed };
    if (part === 2) draft.same = same;
    return answered(ctx);
  };
  const next = h('button', { class: 'btn primary block', onclick: () => {
    const text = problem();
    box.error(text);
    if (text) return;
    // Untouched: an assumed date stays marked as assumed.
    set(input.value, { assumed: input.value === draft.dates[step] && !!draft.assumed[step] });
  } }, ctx.first ? 'Next' : 'Use this date');
  // Typing a year passes through impossible dates, so the check waits until the field holds a whole date.
  input.addEventListener('change', () => { if (input.value) box.error(+input.value.slice(0, 4) < 1000 ? '' : problem()); });

  const guess = assumedDate(part, draft.dates.part1);
  const other = (title, note, fn) => h('button', { class: 'option setup-option', onclick: fn }, h('b', null, title), h('span', { class: 'small muted' }, note));
  root.append(
    h('div', { class: 'setup-date' }, box,
      draft.assumed[step] && draft.dates[step] ? h('p', { class: 'small muted' }, 'This is an assumed date. Enter the real one as soon as you know it.') : null),
    next,
    h('section', { class: 'setup-group' }, h('h3', null, 'No date yet?'), h('div', { class: 'options' },
      part === 2 ? other('Both parts in one session', 'Gesamtprüfung: the same date counts for all subjects.', () => set('', { same: true })) : null,
      other('I don’t know my date yet', `Lumen plans with ${niceDate(guess)} and marks it as assumed.`, () => set(guess, { assumed: true })),
      part === 1 ? other('I have already taken this part', 'Lumen then plans only for the second part.', () => set(lastSession())) : null)),
    h('p', { class: 'small muted setup-note' }, link(OFFICIAL.sessions, 'Official session dates (SBFI)')));
}

/* ---------------- done ---------------- */
async function finish(ctx) {
  if (!isComplete(ctx.draft)) return go('/matura/setup');
  await saveSetup(ctx.draft, ctx.saved);
  await clearDraft(DRAFT);
  ensureAllReady(); // the blocks load while you read the last screen
  openStep('done', ctx.step);
}

const assumedTag = () => h('span', { class: 'chip' }, 'assumed');
const dateText = (iso, assumed) => [niceDate(iso), assumed ? [' ', assumedTag()] : null];

function doneScreen({ root, saved, packs }) {
  const subjects = subjectsFor(saved);
  const own = subjects.filter((s) => !packs[s.optionId]);
  const { part1, part2 } = saved.dates;
  root.append(...[topbar('Set up your Matura', { back: '#/matura' }), phases('done'),
    h('h2', { class: 'ask' }, 'You are ready'),
    h('dl', { class: 'setup-sum' },
      h('dt', null, part2 ? 'First part' : 'Exam'), h('dd', null, part1 && part1 < dateKey() ? 'already taken' : dateText(part1 || part2, saved.assumed?.part1)),
      part2 && part1 ? [h('dt', null, 'Second part'), h('dd', null, dateText(part2, saved.assumed?.part2))] : null,
      h('dt', null, 'Ready to learn'), h('dd', null, `${subjects.length - own.length} of ${subjects.length} subjects`)),
    own.length ? h('p', { class: 'muted' }, 'For ', own.map((s, i) => [i ? (i === own.length - 1 ? ' and ' : ', ') : '', de(s.name)]),
      ' you add your own material later. That does not stop you from starting.') : null,
    startButton(),
    h('a', { class: 'btn ghost block setup-second', href: '#/matura' }, 'Look at my subjects first')].filter(Boolean));
}

/** The big way into the story. On the very first start it waits the moment until there is a first block. */
function startButton() {
  const title = h('b', null, 'Start Mega Story');
  const sub = h('span', null, 'Your first scene is waiting');
  let going = false;
  return h('a', { class: 'mega-btn', href: '#/mega?go=1', onclick: async (e) => {
    e.preventDefault();
    if (going) return;
    going = true;
    sub.textContent = 'Opening your first story…';
    await firstBlocks();
    going = false;
    if (e.target.isConnected) startFromHome();
  } }, title, sub);
}
/** The setup is over: Home takes its place behind the story, so closing the story doesn't lead back into the setup. */
function startFromHome() {
  window.addEventListener('hashchange', () => { location.hash = '#/mega?go=1'; }, { once: true });
  go('/', { top: true });
}
const hasBlocks = async () => (await db.all('topics')).some((t) => t.subjectId);
async function firstBlocks(limit = 12000) {
  if (await hasBlocks()) return;
  const all = ensureAllReady();
  await new Promise((resolve) => {
    const off = onReady(async () => { if (await hasBlocks()) end(); });
    const timer = setTimeout(() => end(), limit);
    const end = () => { off(); clearTimeout(timer); resolve(); };
    Promise.resolve(all).then(end, end);
  });
}

/* ---------------- later: everything on one page ---------------- */
async function overview(ctx) {
  const { root, saved, draft, packs } = ctx;
  const changed = isChanged(draft, saved);
  const row = (step, label, value, { error = '', note = '', chip = null } = {}) => h('button', {
    class: 'list-row setup-row', onclick: () => openStep(step, ''),
  }, h('span', { class: 'grow' }, h('span', { class: 'small muted' }, label), h('b', null, value), chip,
    error ? h('span', { class: 'say-error' }, error) : null, note ? h('span', { class: 'small muted' }, note) : null), icon('next', 18));

  const choices = await Promise.all(CHOICES.map(async ({ id, name, gloss }) => {
    const opt = optionOf(id, draft.choices[id]);
    const was = saved.choices[id];
    const c = clash(id, draft.choices[id], draft.choices);
    let note = opt && !packs[opt.id] ? 'No ready-made blocks: needs your own material.' : '';
    if (c && !c.hard) note = `${c.text}.`;
    if (opt && opt.id !== was) {
      const n = (await ownTopics(id)).length;
      if (n) note = `${note} Your ${n} own topic${n > 1 ? 's' : ''} in ${optionOf(id, was)?.name || 'this subject'} will move to More knowledge. They return if you switch back.`.trim();
    }
    return row(id, [de(name), ` (${gloss})`], opt ? de(opt.name) : 'Choose again', {
      note, error: !opt ? 'The old choice no longer fits your other subjects.' : c?.hard ? `${c.text}. Choose another one.` : '',
    });
  }));
  const level = draft.level === 'none' || !draft.level ? 'None' : de(optionOf(draft.level, draft.choices[draft.level] || draft.level)?.name || '');
  const today = dateKey();
  const { part1, part2 } = draft.dates;
  const date = (step, label, iso) => row(step, label, iso ? niceDate(iso) : step === 'part2' && draft.same ? 'Same session as the first part' : 'Not set', {
    chip: iso && draft.assumed[step] ? h('span', { class: 'chip' }, 'assumed') : null,
    error: isOpen(step, draft) ? 'Lumen needs this date to plan your days.' : step === 'part2' && datesClash(draft) ? `Before the first part (${niceDate(part1)}).` : '',
    note: iso && iso < today ? 'This date has passed. Enter the next one, or leave it if you have taken this part.' : '',
  });
  const complete = isComplete(draft);
  root.append(topbar('Matura setup', { back: '#/matura' }),
    h('section', { class: 'panel setup-list' }, h('h2', null, 'Exam dates'),
      date('part1', [de('1. Teilprüfung'), ' (first part)'], part1), date('part2', [de('2. Teilprüfung'), ' (second part)'], part2)),
    h('section', { class: 'panel setup-list' }, h('h2', null, 'Your choices'), choices,
      row('level', [de('Erweitertes Niveau'), ' (extended level)'], level)),
    h('p', { class: 'small muted setup-note' }, 'Always included: ', de(FIXED.join(', ')), '.'),
    h('p', { class: 'small muted' }, 'Official pages: ', link(OFFICIAL.richtlinien, 'rules'), ', ', link(OFFICIAL.sessions, 'session dates')));

  if (!changed) return;
  root.append(h('div', { class: 'setup-save' },
    h('p', { class: 'small', role: 'status' }, complete ? 'Your changes are not saved yet.' : 'Something still needs an answer, see above.'),
    h('div', { class: 'btn-row' },
      h('button', { class: 'btn ghost', onclick: async () => { await clearDraft(DRAFT); render(); } }, 'Discard'),
      h('button', { class: 'btn primary', disabled: !complete, onclick: async (e) => {
        e.currentTarget.disabled = true;
        await saveSetup(draft, saved);
        await clearDraft(DRAFT);
        ensureAllReady();
        toast('Saved', 'good');
        if (origin === 'mega') go('/mega?go=1'); else goBack('/matura');
      } }, origin === 'mega' ? 'Save and go on' : 'Save changes'))));
}
