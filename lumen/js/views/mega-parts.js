// Pieces the Mega Story screens and Home share: the next step in words, the day's total with its legs, what you achieved.
import { safetyNotice } from '../sync/notice.js';
import { h, rich } from '../core/ui.js';
import { getBlock, getTopic, dayKey, addDays } from '../core/store.js';
import { getGame } from '../core/registry.js';
import { blockWork, fmtMin } from '../matura/plan.js';
import { slot } from '../core/look.js';
import { subjectKey } from './subject-mark.js';
import { openStep, STORY_SCENES_PER_EPISODE, MINI_EPISODE } from '../matura/mega.js';

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const about = (min) => `about ${fmtMin(Math.max(1, min))}`;

/** What kind of step it is, in one or two words (a story says which scene instead). */
const KIND = {
  practice: 'Exercise', exam: 'Block exam', secure: 'Exercise trainer: 3 in a row', review: 'Repetition',
  explain: 'Explain it in your own words', questions: 'Repetition', oral: 'Oral exam question', repair: 'Your mistakes from the last try', fresh: 'Keep it fresh',
};
export const isStory = (step) => step.kind === 'story' || step.kind === 'continue';

/** Why a weak block begins again (weak.js), in a few words. */
export const againWhy = (w) => (w.why === 'exam' ? `exam failed ${w.n} times` : w.share > 0 ? `you still knew ${Math.round(w.share * 100)} % of it` : 'you didn’t remember it any more');

/** A step from nextStep() in words: { title, detail, min, subject, started }, and for looks { kind, subjectId, scene, scenes }. */
export function describe(step, prog) {
  const scenes = step.block?.story?.scenes?.length || 0;
  const left = step.left?.scenes ?? scenes;
  const scene = Math.max(1, scenes - left + 1);
  return {
    title: step.title, subject: step.subject?.name || '', min: step.min, kind: step.kind, subjectId: subjectKey(step.subject?.optionId),
    ...(isStory(step) && scenes ? { scene, scenes } : {}),
    detail: step.restart ? `begins again: ${againWhy(step.restart)}` : isStory(step) && scenes ? `scene ${scene} of ${scenes}` : KIND[step.kind] || step.label || '',
    started: isStory(step) ? scene > 1 : !!prog?.get(step.block?.id)?.storyDone && step.kind === 'exam' && !!prog.get(step.block.id).examAttempts && !prog.get(step.block.id).restartedAt,
  };
}

/** The step you left halfway today, in words. `step`: what nextStep() suggests, often the same one. */
export async function describeOpen(prog, step, subjects) {
  const open = await openStep();
  if (!open) return null;
  const path = open.href.split('?')[0];
  if (step && step.href.split('?')[0] === path) return { ...describe(step, prog), started: true };
  const block = open.blockId ? await getBlock(open.blockId) : null;
  const subject = subjects.find((s) => path === `#/oral/${s.slot}`) || null;
  if (!block) return { title: subject?.name || 'Your last step', detail: subject ? KIND.oral : '', min: 0, subject: '', kind: open.kind, subjectId: subjectKey(subject?.optionId), started: true };
  const slot = (await getTopic(block.topicId))?.subjectId;
  const p = prog.get(block.id) || {}, work = blockWork(block, p)?.step;
  const kind = open.kind;
  const scenes = block.story?.scenes?.length || 0, left = Math.max(1, scenes - (p.storyStep || 0));
  const same = work && work.href === path;
  const min = !same ? getGame(path.split('/')[3])?.minutes || 0 : kind === 'story' ? (work.min * Math.min(STORY_SCENES_PER_EPISODE, left)) / left : work.min;
  return { ...describe({ kind, block, title: block.title, min, left: { scenes: left }, subject: subjects.find((s) => s.slot === slot) }), started: true };
}

/** "Physik · scene 4 of 9 · about 8 min", each part in its own span, so that a look can place it: s-subject, s-detail, s-min, s-sep. */
export const stepLine = (d) => [['subject', d.subject], ['detail', d.detail], ['min', d.min ? about(d.min) : '']].filter(([, text]) => text)
  .flatMap(([part, text], k) => [k ? h('span', { class: 's-sep' }, ' · ') : null, h('span', { class: `s-${part}` }, text)]);
/** Titles of blocks are German (or in the language they teach). */
export const lessonTitle = (text) => h('span', { lang: 'de' }, rich(text));

/** Minutes left of the whole day; on a short day ("5 minutes today") still those of the normal one. */
export const dayLeft = (ep) => ep.fullLeft;

/** What the slots homeTop and dayLine know about the day. Minutes; the texts are the ones to show. */
export function dayData(ep) {
  const mini = !!ep.mini, over = ep.left <= 0, legs = ep.legs || [];
  const now = over ? -1 : (ep.leg?.n || 1) - 1;
  return {
    mini, over, total: ep.total, left: Math.max(0, ep.left), share: ep.total ? 1 - Math.max(0, ep.left) / ep.total : 0,
    text: mini ? (over ? 'Short day done' : `${fmtMin(Math.min(MINI_EPISODE, Math.max(1, ep.left)))} left of your 5 minutes`) : over ? 'Today’s goal is reached' : `${fmtMin(ep.left)} left today`,
    side: mini ? `${fmtMin(dayLeft(ep))} left in the full day` : !over && ep.leg?.of > 1 ? `Leg ${ep.leg.n} of ${ep.leg.of}` : '',
    legs: legs.map((l, k) => ({ n: k + 1, goal: l.goal, done: l.done, finished: legDone(l), now: k === now })),
    legsText: `${legs.filter(legDone).length} of ${plural(legs.length, 'leg')} done`,
  };
}
/** The day as every screen shows it: the line and the legs, or one of them. Drawn new each time. */
export const dayPart = (ep, { line = true, legs = true } = {}) =>
  slot('dayLine', { ...dayData(ep), show: { line, legs } }, nightDay).el;
function nightDay({ show, ...d }) {
  const el = document.createDocumentFragment();
  if (show.line) el.append(dayLine(d));
  if (show.legs && d.legs.length) el.append(legBar(d));
  return { el, update() {} };
}

/** The whole day in one line, always the same words: what is left in total and which leg you are in. */
const dayLine = (d) => h('p', { class: 'today-line' }, h('b', { class: 'num' }, d.text), d.side ? h('span', { class: 'num' }, d.side) : null);
/** One piece per leg; each fills while you work on it. */
const legBar = (d) => h('div', { class: 'legs', role: 'img', 'aria-label': d.legsText },
  d.legs.map((l) => h('i', { style: { flexGrow: Math.max(1, l.goal) } },
    h('b', { style: { transform: `scaleX(${Math.max(0, Math.min(1, l.done / Math.max(1, l.goal)))})` } }))));
export const legDone = (l) => l.done >= l.goal - 0.5;

/** What a list of activities adds up to, as short true sentences: ["1 story finished", "14 of 18 answers right"]. */
export function facts(list) {
  const n = (fn) => list.filter(fn).length;
  const stories = n((a) => a.type === 'story'), scenes = n((a) => a.type === 'scene');
  const exams = n((a) => (a.type === 'exam' || a.type === 'topic-exam') && a.passed);
  const games = n((a) => a.type === 'game' || a.type === 'oral');
  const asked = list.filter((a) => ['scene', 'echo', 'exam', 'topic-exam'].includes(a.type) && a.max > 0);
  const right = asked.reduce((s, a) => s + a.score, 0), max = asked.reduce((s, a) => s + a.max, 0);
  return [
    exams && `${plural(exams, 'exam')} passed`,
    stories ? `${plural(stories, 'story', 'stories')} finished` : scenes && `${plural(scenes, 'scene')} done`,
    games && `${plural(games, 'exercise')} done`,
    max && `${right} of ${plural(max, 'answer')} right`,
  ].filter(Boolean);
}
export const factList = (list) => (list.length ? h('ul', { class: 'facts' }, list.map((t) => h('li', null, t))) : null);

/** What went well this week (getWins().week), at most three things; nothing about days off. */
export function winsText(w) {
  const list = [
    w.blocks && `${plural(w.blocks, 'block')} passed`,
    w.stories && `${plural(w.stories, 'story', 'stories')} finished`,
    w.repaired && `${plural(w.repaired, 'mistake')} put right`,
    w.stuck && `${plural(w.stuck, 'question')} still known after a week`,
  ].filter(Boolean).slice(0, 3);
  return list.length || w.minutes < 5 ? list : [`${fmtMin(w.minutes)} studied`];
}

/** One quiet line when your progress has no second copy (sync/notice.js), or null. */
export async function safetyLine() {
  const n = await safetyNotice();
  if (!n) return null;
  const el = h('div', { class: 'safety-line small' }, h('p', null, n.text),
    h('button', { class: 'btn small', onclick: () => n.open() }, n.label),
    h('button', { class: 'btn ghost small', onclick: async () => { await n.later(); el.remove(); } }, 'Later'));
  return el;
}

/** The day got longer or shorter since the last one: one line that says why. '' when it didn't. */
export function changeText(plan) {
  const c = plan.today.change;
  const back = plan.today.restart;
  if (back) return `${back.day === 1 ? 'An easier day to get back in' : 'The days grow back step by step. Today'}: ${fmtMin(plan.today.target)}.`;
  if (!c) return '';
  const how = `${fmtMin(Math.abs(c.to - c.from))} ${c.to > c.from ? 'longer' : 'shorter'}`;
  const reason = { pace: 'your measured speed changed', more: 'a little more is left per day', less: 'less is left per day' }[c.why];
  return `Today is ${how} than last time, because ${reason}.`;
}

/** One line on Home: you may take the day off (the plan counts on it), or why today is longer or shorter. null: nothing to say. */
export function dayNote(plan, activity) {
  const n = plan.settings.studyDays, days = new Set(activity.map((a) => a.day)), today = dayKey();
  const free = n < 7 && plan.pace.status === 'on-track' && !days.has(today) && Array.from({ length: n }, (_, k) => addDays(today, -1 - k)).every((d) => days.has(d));
  const text = free ? `You studied ${n} days in a row. A day off today is part of the plan.` : changeText(plan);
  return text ? h('p', { class: 'small muted' }, text) : null;
}

/** When not everything fits before the exam any more: said once, calmly, with the way to the order. null when it fits. */
export const shortLine = (plan) => (plan.total?.short ? h('p', { class: 'small muted' },
  'Not everything fits before your exam any more, so the most important blocks come first. ', h('a', { href: '#/matura/mega' }, 'See the order')) : null);

/** Moves the focus to the heading of a new screen, so a screen reader starts there. */
export function focusHeading(el) {
  const top = el.querySelector('h1');
  if (!top) return;
  top.tabIndex = -1;
  top.focus({ preventScroll: true });
}

/** Where the setup should open when something is missing, and that it leads back here. */
export const setupLink = (reason) => `#/matura/setup?from=mega${reason !== 'setup' ? '&step=dates' : ''}`;
