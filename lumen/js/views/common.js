import { icon } from '../core/icons.js';
import { h, toast, rich, confirmDialog } from '../core/ui.js';
import { getSourceFile, getTopic, getTopics, getBlocks, getProgress, progressMap, blockDone } from '../core/store.js';
import { isGerman } from '../math/decimals.js';
import { loadPlan, blockWork, fmtMin } from '../matura/plan.js';
import { episodeToday, deferBlock, undoDefer, DEFER_DAYS } from '../matura/mega.js';
import { go, render } from '../core/router.js';
import { restartBlock } from '../matura/again.js';
import { getRhythm } from '../matura/rhythm.js';
import { dayLeft } from './mega-parts.js';
import { mistakesToSee } from '../core/results.js';
import { flagPlace } from '../core/flags.js';

const ICONS = { pdf: 'file', url: 'link', text: 'text', import: 'file' };

/** To the mistakes of the last exam (views/exam.js), as long as they are kept; null when there are none. */
export async function mistakesLink(kind, id) {
  const n = await mistakesToSee(kind, id);
  return n ? h('a', { class: 'btn block', href: `#/exam/${kind}/${id}?result=mistakes` }, `Look at your ${n === 1 ? 'mistake' : `${n} mistakes`}`) : null;
}

/** A card that opens one original source (works offline for stored files). */
export function sourceButton(topic, src, location) {
  src = src || {};
  const label = h('div', { class: 'grow' },
    h('div', { class: 'strong wrap-words' }, src.name || 'Source material'),
    location ? h('div', { class: 'small muted' }, location) : null);
  const kind = h('div', { class: 'emoji' }, icon(ICONS[src.kind] || 'file'));
  const row = (arrow) => h('div', { class: 'row' }, kind, label, arrow ? h('span', { class: 'faint' }, icon('external', 18)) : null);

  if (src.url && /^https?:\/\//i.test(src.url)) {
    return h('a', { class: 'card link', href: src.url, target: '_blank', rel: 'noopener' }, row(true));
  }
  if (src.hasFile) {
    return h('button', {
      class: 'card link full',
      onclick: async () => {
        const f = await getSourceFile(topic.id, src.id);
        if (!f) return toast('The source file is no longer stored.', 'bad');
        // Only PDFs and images open as themselves. Anything else (e.g. a saved .html page) opens as plain text,
        // so scripts in it can never run with Lumen's rights.
        const type = f.type || f.blob?.type || '';
        const safeType = /^(application\/pdf|image\/(jpeg|png|webp|gif))$/.test(type);
        const url = URL.createObjectURL(new Blob([f.blob], { type: safeType ? type : 'text/plain;charset=utf-8' }));
        const pageMatch = /p(?:age|\.)?\s*(\d+)/i.exec(location || '');
        window.open(f.type === 'application/pdf' && pageMatch ? `${url}#page=${pageMatch[1]}` : url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
      },
    }, row(true));
  }
  return h('div', { class: 'card' }, row(false));
}

/** Cards for a list of sources: [{ src, location }]. */
export function sourceList(topic, refs) {
  return h('div', null, refs.map(({ src, location }) => sourceButton(topic, src, location)));
}

export function download(filename, data) {
  const blob = new Blob([typeof data === 'string' ? data : JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = h('a', { href: URL.createObjectURL(blob), download: filename });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}

export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'topic';

// A page of a book, or one of the free sources (tools/found/build_index.py has the same rule).
const NAMED_SOURCE = /^(Seiten? \d|(Serlo|Grund-Wissen|Wikibooks|Wikipedia) – )/;
/** Where a block comes from: "Seite 64, Geografie – Rotation" or "Serlo – Mitternachtsformel, CC BY-SA 4.0", with a link. Null for other blocks. */
export function sourceLine(lb) {
  const named = (lb?.sources || []).filter((r) => NAMED_SOURCE.test(r.location || ''));
  return named.length ? h('p', { class: 'small muted source-line', lang: 'de' }, named.map((r, i) => [i ? ' · ' : '',
    /^https?:/.test(r.url || '') ? h('a', { href: r.url, target: '_blank', rel: 'noopener' }, r.location) : r.location])) : null;
}

/** Below a lesson, its exercises and its exam: where it comes from, and a way to say that something is wrong. */
export function lessonFoot(lb, stage) {
  const from = sourceLine(lb);
  return h('div', { class: 'lesson-foot' }, from,
    from && h('p', { class: 'small muted source-line' }, 'Lesson, tasks and answers: written by Claude from this source and checked against it'),
    from && lb.beyond && h('p', { class: 'small muted source-line' }, 'Not in this source, only from Claude’s own knowledge: ', h('span', { lang: 'de' }, lb.beyond)), h('button', { class: 'btn ghost small', onclick: async () => {
    try {
      const undo = await flagPlace(lb, stage.innerText);
      toast('Noted. You find all notes in Settings, under Learning.', '', { label: 'Undo', onclick: undo });
    } catch { toast('The note could not be saved.', 'bad'); }
  } }, 'Something is wrong here'));
}

/** The language of a block's lesson text, for `lang`. The screen around it stays English. */
export function langOf(lb) {
  const option = /^rm-([a-z]+)/.exec(lb?.id || '')?.[1];
  if (option) return { englisch: 'en', franzoesisch: 'fr' }[option] || 'de';
  return isGerman([lb?.title, ...(lb?.overview || []), ...(lb?.keyPoints || [])].join(' ')) ? 'de' : null;
}

/** Keyboard and screen reader go on at the new content, without the page jumping. */
export function focusOn(el) {
  if (!el) return;
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
}

/** A link to something that was deleted: say so, and keep the dead address out of the history. */
export function gone(what = 'block') {
  toast(`This ${what} no longer exists`);
  location.replace('#/');
}

/** A closed row that is only built when it is opened (formulas and drawings are heavy). */
export function fold(title, summary, build, { open = false } = {}) {
  const body = h('div', { class: 'panel-body' });
  let built = false;
  const fill = () => { if (!built) { built = true; body.append(...[build()].flat(Infinity).filter(Boolean)); } };
  const el = h('details', { class: 'panel', open, ontoggle: () => el.open && fill() },
    h('summary', null, h('div', { class: 'grow' }, h('h2', null, title), summary ? h('div', { class: 'small muted' }, summary) : null), icon('down', 20)),
    body);
  if (open) fill();
  return el;
}

/** Back to the Mega Story. It takes this screen's place in the history, so "back" leads home and not into a finished step. */
export const megaLink = (label = 'Continue Mega Story', main = true) => h('a', { class: `btn block ${main ? 'primary' : ''}`, href: '#/mega', onclick: (e) => {
  e.preventDefault();
  location.replace('#/mega');
} }, label);

/** Where the Mega Story stands right now: { ctx, plan, ep, left } (left = minutes left today), or null without a plan. */
export async function megaDay() {
  const { plan, ...ctx } = await loadPlan();
  if (!plan.ready) return null;
  const ep = await episodeToday(plan);
  // On a short day ("5 minutes today") the total still means the whole day.
  return { ctx, plan, ep, left: Math.round(dayLeft(ep)) };
}
export const leftToday = (min) => (min > 0 ? `${fmtMin(min)} left today` : 'Today’s goal is reached. What comes now is extra');
/** One quiet line with the study time left today. It fills itself; the space is there from the start. */
export function dayLine(day = megaDay()) {
  const el = h('p', { class: 'day-line num' }, '\u00a0');
  Promise.resolve(day).then((d) => { if (d) el.textContent = leftToday(d.left); }).catch(() => {});
  return el;
}

/** The next step inside a block, in the order of the Mega Story: { kind, label, href, min }, or null when it is complete. */
export async function blockStep(lb, p = null) {
  const [prog, rhythm] = await Promise.all([p || getProgress(lb.id), getRhythm()]);
  return blockWork(lb, prog, 1, null, rhythm)?.step || null;
}

/** The first block after this one that isn't complete: in its topic, then in the following topics of the subject. */
export async function nextBlock(lb) {
  const [topic, prog] = await Promise.all([getTopic(lb.topicId), progressMap()]);
  const open = (b) => !blockDone(prog.get(b.id), b);
  const row = await getBlocks(lb.topicId), at = row.findIndex((b) => b.id === lb.id);
  const here = row.slice(at + 1).find(open) || row.slice(0, at).find(open);
  if (here || !topic?.subjectId) return here || null;
  const topics = (await getTopics()).filter((t) => t.subjectId === topic.subjectId)
    .sort((a, b) => String(a.id).localeCompare(String(b.id), 'de', { numeric: true }));
  const k = topics.findIndex((t) => t.id === topic.id);
  for (const t of [...topics.slice(k + 1), ...topics.slice(0, Math.max(0, k))]) {
    const b = (await getBlocks(t.id)).find(open);
    if (b) return b;
  }
  return null;
}

/** The clear way on after anything in a block: its own next step, else the next block. { label, title, href, min } or null. */
export async function wayOn(lb) {
  const step = await blockStep(lb);
  if (step) return { ...step, title: lb.title };
  const b = await nextBlock(lb);
  return b ? { kind: 'next', label: 'Next block', title: b.title, href: `#/lb/${b.id}` } : null;
}
/** A gold (or plain) button for such a step, with what it is about below. */
export const stepButton = (step, { primary = true, about = step.title } = {}) => h('a', { class: `btn block two-line ${primary ? 'primary' : ''}`, href: step.href },
  h('b', null, step.label), about ? h('span', null, rich(about)) : null);

/** "Restart block": asks, restarts, shows the screen again, offers Undo. before: what this screen has to finish first.
    trial: the subject's trial exam is open and will close. */
export async function restartAfterAsking(lb, { passed = false, trial = false, before = null } = {}) {
  const text = `You begin again at the introduction${passed ? ' and take the exam again' : ''}. Your study time and best result stay.`
    + (trial ? ' The trial exam of this subject opens again when the block is done.' : '');
  if (!await confirmDialog(`Restart this block?\n\n${text}`, { ok: 'Restart' })) return;
  await before?.();
  const undo = await restartBlock(lb.id);
  await render();
  toast('Block restarted', '', { label: 'Undo', onclick: async () => {
    await undo();
    toast('Your place is back', 'good');
    if (location.hash.includes(lb.id) || /^#\/(matura|matura\/mega.*|mega.*)?$/.test(location.hash)) render();
  } });
}

/** "Stuck?" on a failed exam or trainer round: park the block for a few days and go on. */
export const skipButton = (lb) => h('button', { class: 'btn ghost block', onclick: async () => {
  await deferBlock(lb.id);
  go('/mega');
  toast(`“${lb.title}” comes back in ${DEFER_DAYS} days`, '', { label: 'Undo', onclick: async () => {
    await undoDefer(lb.id);
    toast('The block is back in today’s story', 'good');
    if (location.hash.startsWith('#/mega')) location.replace(`#/mega?t=${Date.now()}`); // show the right next step again
  } });
} }, `Skip this block for ${DEFER_DAYS} days`);
