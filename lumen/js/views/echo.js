// A short round of single questions (questions that come back, the daily warm-up): one at a time, with the confidence tap.
// Answers feed the spaced-repetition memory; the time counts as study time.
// The round is kept as a draft after every answer: close the app in the middle, and it goes on at the same question.
import { h, progressSteps, bar, rich, uid } from '../core/ui.js';
import { mcCard } from '../core/mc.js';
import { recordAnswer, itemsOf } from '../core/memory.js';
import { logActivity, getBlock } from '../core/store.js';
import { markBlock } from './subject-mark.js';
import { activeTimer } from '../core/active-time.js';
import { saveDraft, loadDraft, clearDraft } from '../core/drafts.js';

const DRAFT = 'round';

/** The round you left today: { entries, state } or null. Questions whose block is gone are left out. */
export async function savedRound() {
  const d = await loadDraft(DRAFT, { sameDay: true });
  if (!d) return null;
  const entries = [];
  let i = d.i;
  for (const [k, { blockId, key, flag }] of d.list.entries()) {
    const lb = await getBlock(blockId);
    const item = itemsOf(lb).find((x) => x.key === key);
    if (item) entries.push({ item, lb, flag }); else if (k < d.i) i--;
  }
  if (!entries.length) { await clearDraft(DRAFT); return null; }
  return { entries, state: { i, score: d.score, ms: d.ms, log: d.log, title: d.title, intro: d.intro } };
}

/**
 * @param stage   element to render into
 * @param entries [{ item, lb }] from memory.js
 * @param opts    { title, intro, doneLabel, start, onDone({ score, max }), onSkip(undo) }; start: the state of savedRound()
 * @returns { stop } call it when the screen goes away
 */
export function echoRound(stage, entries, { title = 'Questions that come back', intro = '', doneLabel = 'Go on', start = null, onDone, onSkip } = {}) {
  let i = start?.i || 0, score = start?.score || 0, over = false, kept = i;
  const log = start?.log || uid(); // one entry in the study log, written again when the round goes on
  const timer = activeTimer(start?.ms || 0);
  const top = h('div', { class: 'round-head' });
  const body = h('div');
  const list = entries.map(({ item, lb, flag }) => ({ blockId: lb.id, key: item.key, flag }));
  const save = (next) => saveDraft(DRAFT, { list, i: kept = next, score, ms: timer.ms(), log, title, intro });
  const note = (more) => logActivity({ id: log, type: 'echo', score: 0, max: 0, blockId: list[0]?.blockId || null, topicId: entries[0]?.lb.topicId || null, ...more });

  function show() {
    if (i >= entries.length) return end();
    const { item, lb, flag } = entries[i];
    markBlock(card, lb); // each question can be from another subject
    top.replaceChildren(h('h1', { class: 'round-title' }, title), entries.length > 1 ? progressSteps(i, entries.length) : '');
    const context = item.context?.length ? h('div', { class: 'narration round-context', lang: 'de' }, item.context.map((t) => h('p', null, rich(t)))) : '';
    let answered = false;
    body.replaceChildren(context, mcCard(item, {
      kicker: `${lb.title}${flag === 'surprise' ? ' · last time you were sure, but it was wrong' : ''}`,
      onAnswer: ({ ok, sure, change }) => {
        if (answered && !change) return; // change: you counted your own wording as right
        answered = true;
        if (ok) score++;
        recordAnswer({ blockId: lb.id, key: item.key, ok, sure, change });
        save(i + 1);
      },
      nextLabel: i + 1 < entries.length ? 'Next' : 'Done',
      onNext: () => { i++; show(); },
    }));
    window.scrollTo({ top: 0 });
  }

  async function end() {
    if (over) return; // a double tap must not log the round twice
    over = true;
    const ms = timer.ms();
    timer.stop();
    skip?.remove();
    await clearDraft(DRAFT); // first the draft: a reload in between must not log the round twice
    await note({ ms, score, max: entries.length });
    const all = score === entries.length;
    top.replaceChildren();
    const next = h('button', { class: 'btn primary block btn-main', onclick: () => { next.disabled = true; onDone?.({ score, max: entries.length }); } }, doneLabel); // one tap is enough: the next step is worked out
    body.replaceChildren(h('div', { class: 'stack center fade-in' },
      h('h1', null, `${score} of ${entries.length} remembered`),
      bar(entries.length ? score / entries.length : 0, all ? 'good' : ''),
      h('p', { class: 'small muted' }, all ? 'These come back later, after a longer break each time.' : 'The missed ones come back soon. That is how they stick.'),
      next));
    window.scrollTo({ top: 0 });
    next.focus({ preventScroll: true });
  }

  const skip = onSkip ? h('button', { class: 'btn ghost block', onclick: async () => {
    if (over) return;
    over = true;
    const ms = timer.ms();
    timer.stop();
    const state = { list, i, score, ms: 0, title, intro }; // the time so far is logged now, also when Undo brings the round back
    await clearDraft(DRAFT);
    if (i) await note({ ms });
    onSkip(() => saveDraft(DRAFT, state)); // the caller's Undo puts it back
  } }, 'Skip this round') : null;

  const card = h('div', { class: 'card stack fade-in echo' },
    intro && !i ? h('p', { class: 'narration round-intro' }, intro) : null,
    top, body, skip);
  stage.replaceChildren(card);
  save(i);
  show();
  return { stop: () => {
    const ms = timer.ms();
    timer.stop();
    if (over) return;
    over = true;
    save(kept).catch(() => {});
    if (ms > 20000) note({ ms }).catch(() => {}); // left halfway: the time counts already
  } };
}
