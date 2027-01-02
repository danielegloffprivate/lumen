// Matura: what comes next, all subjects and how far you are, then plan and setup, statistics, and at the end the story's settings and saves.
import { h, rich, topbar, panel, fold, mark, empty, keepParts } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { noteError } from '../core/errors.js';
import { slot } from '../core/look.js';
import { subjectKey } from './subject-mark.js';
import { getTopics, progressMap, getActivity, getTrials } from '../core/store.js';
import { loadMatura, subjectState } from '../matura/model.js';
import { performance, ranking, MIN_ANSWERS } from '../matura/performance.js';
import { fmtMin, loadPlan } from '../matura/plan.js';
import { openMistakes, itemsOf } from '../core/memory.js';
import { answerOf } from '../core/task.js';
import { listDrafts } from '../core/drafts.js';
import { activeBlocks, comingUp } from './coming-up.js';
import { journeyBar } from './journeys.js';
import { daysUntil } from '../data/matura.js';

const pct = (x) => `${Math.round(x * 100)}%`;

export default async function maturaView(root) {
  const parts = { bar: topbar('Matura', { back: null }) };
  const data = { state: 'loading', next: null, dates: [], soFar: '', parts };
  const head = keepParts(slot('maturaHead', data, ({ parts: p }) => ({ el: p.bar, update() {} })), parts);
  root.append(head.el);
  const [topics, prog, activity, { config, subjects }, ctx, stories] = await Promise.all([getTopics({ includeHidden: true }), progressMap(), getActivity(), loadMatura(),
    loadPlan().catch((e) => { noteError(e, { where: 'Coming up', quiet: true }); return null; }), listDrafts('story:')]); // the tab opens without a plan too
  if (!config.configured) {
    head.update(Object.assign(data, { state: 'setup' }));
    root.append(empty('matura', 'Set up your Matura', 'A few short questions about your subjects and exam dates. Then you can start.',
      h('a', { class: 'btn primary', href: '#/matura/setup' }, 'Set up my Matura')));
    return;
  }
  const states = (await Promise.all(subjects.map((s) => subjectState(s, prog).catch(() => null)))).filter(Boolean);
  const trials = (await Promise.all(subjects.map((s) => getTrials(s.slot)))).flat();

  // The same subject can be both a Grundlagenfach and your Ergänzungsfach: say which is which.
  for (const st of states) {
    const twice = states.filter((x) => x.subject.name.split(' (')[0] === st.subject.name.split(' (')[0]).length > 1;
    const tag = { schwerpunkt: 'Schwerpunktfach', ergaenzung: 'Ergänzungsfach' }[st.subject.slot];
    if (twice && tag) st.subject.name += ` (${tag})`;
  }

  /* ---- Subjects ---- */
  const done = new Map(states.map((st) => [st, soFar(st, prog)]));
  const all = [...done.values()].reduce((s, x) => ({ scenes: s.scenes + x.scenes, stories: s.stories + x.stories, blocks: s.blocks + x.blocks }), { scenes: 0, stories: 0, blocks: 0 });
  head.update(Object.assign(data, { state: 'ready', next: nextDate(config), dates: [1, 2].map((part) => examDate(config, part)), soFar: all.scenes ? progressText(all) : '' }));
  if (ctx?.plan.ready) { // no exam dates: nothing comes next
    const coming = comingUp();
    root.append(coming.el);
    coming.update(ctx, activeBlocks({ plan: () => ctx.plan, prog: ctx.prog, stories }));
  }
  const list = h('div');
  if (all.scenes) list.append(h('p', { class: 'so-far' }, h('b', null, 'So far: '), progressText(all), '.'));
  for (const part of [1, 2]) {
    list.append(h('h3', { class: 'group', 'data-part': part }, part === 1 ? 'First part ' : 'Second part ', h('span', { class: 'small muted', lang: 'de' }, `(${part}. Teilprüfung)`), partDate(config, part)),
      h('div', { class: 'rows', 'data-part': part }, states.filter((s) => s.subject.part === part).map((st) => subjectRow(st, done.get(st)))));
  }
  list.append(h('div', { class: 'row small muted legend' }, h('i', { class: 'swatch soft' }), 'learned in stories', h('i', { class: 'swatch' }), 'exam passed'));
  root.append(panel('subjects', 'Subjects', { summary: nextExam(config) }, list));

  root.append(h('nav', { class: 'panel page-links', 'aria-label': 'Plan and setup' },
    pageLink('#/plan', 'target', 'Study plan', 'What is left until your exams'),
    pageLink('#/matura/setup', 'calendar', 'Subjects and exam dates', 'Change a choice or a date')));

  /* ---- Statistics ---- */
  const total = activity.length ? performance({ states, activity, topics, trials }) : [];
  root.append(panel('stats', 'Statistics', { open: false, summary: total.length ? `${fmtMin(total.reduce((s, r) => s + r.ms, 0) / 6e4)} studied so far` : 'Starts with your first scene' },
    total.length ? [strengths(total), time(states, activity, topics), results(total)] : h('p', { class: 'muted' }, 'Finish a story scene and your results appear here.')));

  const wrong = await mistakes(states);
  if (wrong) root.append(wrong);

  /* ---- Rarely needed: the story's settings and the saves ---- */
  root.append(panel('journeys', 'Edit Mega Story and saves', { open: false, summary: 'Change the plan, load a save, start again' }, await journeyBar()));
}

const SHOWN = 5; // a short look, not a debt: the Mega Story asks them again by itself
/** The latest questions you got wrong, with the right answer. null when there are none. */
async function mistakes(states) {
  const blocks = new Map(states.flatMap((st) => st.blocks.map((b) => [b.id, { b, st }])));
  const open = (await openMistakes(new Set(blocks.keys()))).map(({ blockId, key }) => ({ ...blocks.get(blockId), item: itemsOf(blocks.get(blockId).b).find((x) => x.key === key) })).filter((x) => x.item);
  if (!open.length) return null;
  const rows = open.map(({ st, item }) => fold(h('span', null, h('span', { class: 'small muted', lang: 'de' }, st.subject.name), h('br'), rich(item.prompt)), {},
    h('b', null, rich(item.task ? answerOf(item.task) : item.options[item.answer])), item.explain ? h('p', { class: 'small' }, rich(item.explain)) : null));
  const list = h('div', { class: 'folds' }, rows.slice(0, SHOWN));
  const more = rows.length > SHOWN ? h('button', { class: 'btn ghost block', onclick: () => { list.append(...rows.slice(SHOWN)); more.remove(); } }, 'Show the older ones') : null;
  return panel('mistakes', 'Your last mistakes', { open: false, summary: 'Look up the right answers' },
    h('div', { class: 'stack' }, h('p', { class: 'small muted' }, 'You need not do anything here: the Mega Story asks these again until you know them.'), list, more));
}

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
/** What is behind you in one subject. A single scene already counts, long before a whole Lernziel is mastered. */
function soFar(st, prog) {
  let scenes = 0, stories = 0, blocks = 0, allScenes = 0;
  for (const b of st.blocks) {
    const n = b.story?.scenes?.length || 1, p = prog.get(b.id);
    allScenes += n;
    if (!p) continue;
    scenes += p.storyDone ? n : Math.min(n, p.storyStep || 0);
    if (p.storyDone) stories++;
    if (p.examPassed) blocks++;
  }
  return { scenes, stories, blocks, learned: allScenes ? scenes / allScenes : 0, passed: st.blocks.length ? blocks / st.blocks.length : 0 };
}
const progressText = ({ scenes, stories, blocks }) => [
  plural(scenes, 'scene'), stories ? plural(stories, 'story', 'stories') : '', blocks ? `${plural(blocks, 'exam')} passed` : '',
].filter(Boolean).join(', ');

function subjectRow(st, d) {
  const open = st.missing + st.partial;
  const text = !st.blocks.length ? 'No blocks yet' : d.scenes ? progressText(d) : 'Not started yet';
  // A bar over everything the exam asks: parts without blocks stay empty.
  const width = (x) => (x ? `max(4px, ${pct(x * st.coveredPct)})` : '0');
  return h('a', {
    class: 'list-row subject-row', href: `#/subject/${st.subject.slot}`, 'data-subject': subjectKey(st.subject.optionId),
    'data-state': !st.blocks.length ? 'empty' : d.scenes ? 'started' : 'new', // for looks, with the two shares of the bar (0 to 1)
    style: `--learned:${(d.learned * st.coveredPct).toFixed(4)};--passed:${(d.passed * st.coveredPct).toFixed(4)}`,
  }, mark({ name: st.subject.name.split(' (')[0] }),
    h('div', { class: 'grow' }, h('b', { class: 'subject-name', lang: 'de' }, st.subject.name),
      h('div', { class: 'small muted' }, text, st.blocks.length && open ? `, ${open} of ${st.total} Lernziele without blocks` : ''),
      h('div', { class: 'bar two', 'aria-hidden': 'true' }, h('i', { class: 'soft', style: { width: width(d.learned) } }), h('i', { style: { width: width(d.passed) } }))),
    icon('next', 18));
}

const inDays = (d) => (d === 0 ? 'today' : d === 1 ? 'tomorrow' : `in ${d} days`);
/** One of the two parts: { part, iso, days, text, over, assumed }, or null without a date. */
function examDate(config, part) {
  const key = config.dates?.[`part${part}`] ? `part${part}` : `part${3 - part}`;
  const iso = config.dates?.[key];
  if (!iso) return null;
  const days = daysUntil(iso);
  const text = new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return { part, iso, days, text, over: days < 0, assumed: !!config.assumed?.[key] };
}
/** The next exam, with its line of text, or null when no date is ahead. */
function nextDate(config) {
  const next = [1, 2].map((p) => examDate(config, p)).filter((x) => x && !x.over).sort((a, b) => a.days - b.days)[0];
  return next ? { ...next, line: `Next exam ${inDays(next.days)}${next.assumed ? ' (assumed date)' : ''}` } : null;
}
const nextExam = (config) => nextDate(config)?.line || 'No exam date ahead';
function partDate(config, part) {
  const d = examDate(config, part);
  return d && h('span', { class: 'part-date' }, d.over ? `over since ${d.text}` : `${d.text}${d.assumed ? ' (assumed)' : ''}`);
}

const pageLink = (href, ic, title, text) => h('a', { class: 'list-row', href }, h('span', { class: 'mark', 'aria-hidden': 'true' }, icon(ic, 20)),
  h('span', { class: 'grow' }, h('b', null, title), h('span', { class: 'small muted' }, text)), icon('next', 18));

const CLEAR_GAP = 0.1; // closer than ten points is no difference worth a label
function strengths(rows) {
  const title = (text) => h('h3', { class: 'group' }, text);
  const rated = rows.filter((r) => r.answers >= MIN_ANSWERS);
  if (rated.length < 2) {
    return h('div', null, title('Strongest and weakest'), h('p', { class: 'small muted' }, `Shown once you have answered ${MIN_ANSWERS} questions in at least two subjects.`));
  }
  const scores = rated.map((r) => r.accuracy), low = Math.min(...scores), high = Math.max(...scores);
  const { strongest, weakest } = ranking(rows);
  const top = strongest.filter((r) => r.accuracy - low >= CLEAR_GAP), bottom = weakest.filter((r) => high - r.accuracy >= CLEAR_GAP);
  if (!top.length || !bottom.length) {
    return h('div', null, title('Strongest and weakest'),
      h('p', { class: 'small muted' }, `Your ${rated.length} subjects are all about the same: ${pct(low)}${pct(low) === pct(high) ? '' : ` to ${pct(high)}`} correct.`));
  }
  const col = (text, items) => h('div', null, title(text), items.map((r) =>
    h('a', { class: 'rank', href: `#/subject/${r.subject.slot}` }, h('span', { class: 'ellipsis', lang: 'de' }, r.subject.name), h('b', { class: 'num' }, pct(r.accuracy)))));
  return h('div', { class: 'two-col' }, col('Strongest', top), col('Needs practice', bottom));
}

const RANGES = [['7 days', 7], ['30 days', 30], ['All time', 0]];
function time(states, activity, topics) {
  const body = h('div');
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Time range' });
  const show = (n) => {
    seg.querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', RANGES[k][1] === n); b.setAttribute('aria-pressed', String(RANGES[k][1] === n)); });
    const rows = performance({ states, activity, topics, since: n ? Date.now() - n * 864e5 : 0 }).filter((r) => r.recentMs > 0).sort((a, b) => b.recentMs - a.recentMs);
    if (!rows.length) { body.replaceChildren(h('p', { class: 'small muted' }, 'Nothing studied in this time.')); return; }
    const max = Math.max(1, ...rows.map((r) => r.recentMs));
    body.replaceChildren(...rows.map((r) => meter(r.subject, r.recentMs / max, fmtMin(Math.max(1, r.recentMs / 6e4)))));
  };
  RANGES.forEach(([label, n]) => seg.append(h('button', { onclick: () => show(n) }, label)));
  show(30);
  return h('div', null, h('h3', { class: 'group' }, 'Time studied'), seg, body);
}

function results(rows) {
  const sorted = rows.filter((r) => r.answers || r.grade || r.oral).sort((a, b) => (b.answers > 0) - (a.answers > 0) || (b.accuracy || 0) - (a.accuracy || 0));
  const rest = rows.length - sorted.length;
  return h('div', null, h('h3', { class: 'group' }, 'Your performance'), h('p', { class: 'small muted' }, 'Share of questions you answered correctly.'),
    sorted.map((r) => meter(r.subject, r.accuracy || 0, r.accuracy == null ? '–' : pct(r.accuracy),
      [r.answers ? `${Math.round(r.right)} of ${r.answers} correct` : 'No answers yet', r.grade ? `Probeprüfung (trial exam): grade ${r.grade}` : '', r.oral ? `Oral: grade ${r.oral.toFixed(1)}` : ''].filter(Boolean).join(', '))),
    rest ? h('p', { class: 'small muted' }, sorted.length ? `${plural(rest, 'subject')} without answers yet.` : 'No answers yet.') : null);
}

const meter = (subject, share, value, note) => h('div', { class: 'meter' },
  h('div', { class: 'row spread' }, h('span', { lang: 'de' }, subject.name), h('b', { class: 'num' }, value)),
  h('div', { class: 'bar', 'aria-hidden': 'true' }, h('i', { style: { width: share ? `max(4px, ${share * 100}%)` : '0' } })),
  note ? h('div', { class: 'small muted' }, note) : null);
