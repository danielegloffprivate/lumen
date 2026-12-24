// Pieces the Mega Story screens and Home share: the next step in words, the day's total with its legs, what you achieved.
import { safetyNotice } from '../sync/notice.js';
import { h, rich } from '../core/ui.js';
import { dayKey, getBlock, getTopic } from '../core/store.js';
import { getGame } from '../core/registry.js';
import { blockWork, fmtMin } from '../matura/plan.js';
import { openStep, STORY_SCENES_PER_EPISODE, MINI_EPISODE } from '../matura/mega.js';

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const about = (min) => `about ${fmtMin(Math.max(1, min))}`;

/** What kind of step it is, in one or two words (a story says which scene instead). */
const KIND = {
  practice: 'Exercise', exam: 'Block exam', secure: 'Exercise trainer: 3 in a row', review: 'Repetition',
  explain: 'Explain it in your own words', oral: 'Oral exam question', repair: 'Your mistakes from the last try', fresh: 'Keep it fresh',
};
export const isStory = (step) => step.kind === 'story' || step.kind === 'continue';

/** A step from nextStep() in words: { title, detail, min, subject, started }. */
export function describe(step, prog) {
  const scenes = step.block?.story?.scenes?.length || 0;
  const left = step.left?.scenes ?? scenes;
  const scene = Math.max(1, scenes - left + 1);
  return {
    title: step.title, subject: step.subject?.name || '', min: step.min,
    detail: isStory(step) && scenes ? `scene ${scene} of ${scenes}` : KIND[step.kind] || step.label || '',
    started: isStory(step) ? scene > 1 : !!prog?.get(step.block?.id)?.storyDone && step.kind === 'exam' && !!prog.get(step.block.id).examAttempts,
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
  if (!block) return { title: subject?.name || 'Your last step', detail: subject ? KIND.oral : '', min: 0, subject: '', started: true };
  const slot = (await getTopic(block.topicId))?.subjectId;
  const p = prog.get(block.id) || {}, work = blockWork(block, p)?.step;
  const kind = open.kind;
  const scenes = block.story?.scenes?.length || 0, left = Math.max(1, scenes - (p.storyStep || 0));
  const same = work && work.href === path;
  const min = !same ? getGame(path.split('/')[3])?.minutes || 0 : kind === 'story' ? (work.min * Math.min(STORY_SCENES_PER_EPISODE, left)) / left : work.min;
  return { ...describe({ kind, block, title: block.title, min, left: { scenes: left }, subject: subjects.find((s) => s.slot === slot) }), started: true };
}

/** "Physik · scene 4 of 9 · about 8 min" */
export const stepLine = (d) => [d.subject, d.detail, d.min ? about(d.min) : ''].filter(Boolean).join(' · ');
/** Titles of blocks are German (or in the language they teach). */
export const lessonTitle = (text) => h('span', { lang: 'de' }, rich(text));

/** Minutes left of the whole day; on a short day ("5 minutes today") still those of the normal one. */
export const dayLeft = (ep) => ep.fullLeft;

/** The whole day in one line, always the same words: what is left in total and which leg you are in. */
export function dayLine(ep) {
  if (ep.mini) {
    const short = ep.left > 0 ? `${fmtMin(Math.min(MINI_EPISODE, Math.max(1, ep.left)))} left of your 5 minutes` : 'Short day done';
    return h('p', { class: 'today-line' }, h('b', { class: 'num' }, short), h('span', { class: 'num' }, `${fmtMin(dayLeft(ep))} left in the full day`));
  }
  if (ep.left <= 0) return h('p', { class: 'today-line' }, h('b', { class: 'num' }, 'Nothing left today'));
  const leg = ep.leg?.of > 1 ? `Leg ${ep.leg.n} of ${ep.leg.of}` : '';
  return h('p', { class: 'today-line' }, h('b', { class: 'num' }, `${fmtMin(ep.left)} left today`), leg ? h('span', { class: 'num' }, leg) : null);
}
/** One piece per leg; each fills while you work on it. */
export function legBar(ep) {
  if (!ep.legs?.length) return null;
  const n = ep.legs.filter(legDone).length;
  return h('div', { class: 'legs', role: 'img', 'aria-label': `${n} of ${plural(ep.legs.length, 'leg')} done` },
    ep.legs.map((l) => h('i', { style: { flexGrow: Math.max(1, l.goal) } },
      h('b', { style: { transform: `scaleX(${Math.max(0, Math.min(1, l.done / Math.max(1, l.goal)))})` } }))));
}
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

/** After a day or more away: where you were. No count of the days, nothing to catch up on. */
export async function whereYouWere(activity) {
  const last = activity.at(-1);
  if (!last || last.day === dayKey()) return null;
  const block = [...activity].reverse().find((a) => a.blockId)?.blockId;
  const lb = block ? await getBlock(block) : null;
  const long = Date.now() - last.at > 2.5 * 864e5;
  return { long, title: lb?.title || '' };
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
