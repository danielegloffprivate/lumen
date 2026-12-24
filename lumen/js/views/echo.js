// A short round of single questions (memory echoes, the daily warm-up): one at a time, with the confidence tap.
// Answers feed the spaced-repetition memory; the time counts as study time.
import { h, dots, bar, rich } from '../core/ui.js';
import { mcCard } from '../core/mc.js';
import { recordAnswer } from '../core/memory.js';
import { logActivity } from '../core/store.js';

/**
 * @param stage   element to render into
 * @param entries [{ item, lb }] from memory.js
 * @param opts    { title, intro, doneLabel, onDone({ score, max }), onSkip }
 */
export function echoRound(stage, entries, { title = 'Echoes', intro = '', doneLabel = 'Continue', onDone, onSkip } = {}) {
  let i = 0, score = 0;
  const startedAt = Date.now();
  const top = h('div', { style: { marginBottom: '.8rem' } });
  const body = h('div');

  function show() {
    if (i >= entries.length) return end();
    const { item, lb, flag } = entries[i];
    top.replaceChildren(h('div', { class: 'row spread' },
      h('b', null, title),
      entries.length > 1 ? dots(entries.length, i, i) : null));
    const context = item.context?.length ? h('div', { class: 'narration', style: { marginBottom: '1rem' } }, item.context.map((t) => h('p', null, rich(t)))) : '';
    body.replaceChildren(context, mcCard(item, {
      kicker: `${lb.title}${flag === 'surprise' ? ' · you were sure last time — and wrong' : ''}`,
      onAnswer: ({ ok, sure }) => { if (ok) score++; recordAnswer({ blockId: lb.id, key: item.key, ok, sure }); },
      nextLabel: i + 1 < entries.length ? 'Next' : 'Done',
      onNext: () => { i++; show(); },
    }));
    window.scrollTo({ top: 0 });
  }

  async function end() {
    const ms = Date.now() - startedAt;
    await logActivity({ type: 'echo', ms, score, max: entries.length, blockId: entries[0]?.lb.id || null, topicId: entries[0]?.lb.topicId || null });
    const all = score === entries.length;
    top.replaceChildren();
    body.replaceChildren(h('div', { class: 'stack center fade-in', style: { paddingTop: '.5rem' } },
      h('h2', null, `${score} / ${entries.length} remembered`),
      bar(entries.length ? score / entries.length : 0, all ? 'good' : ''),
      h('p', { class: 'small muted' }, all ? 'Locked in — these come back later, at longer intervals.' : 'The ones you missed come back tomorrow. That’s exactly how they stick.'),
      h('button', { class: 'btn primary block', style: { minHeight: '54px' }, onclick: () => onDone?.({ score, max: entries.length }) }, doneLabel)));
  }

  stage.replaceChildren(h('div', { class: 'card stack fade-in' },
    intro ? h('p', { class: 'narration', style: { margin: 0, whiteSpace: 'pre-line' } }, intro) : null,
    top, body,
    onSkip ? h('button', { class: 'btn ghost block small', onclick: onSkip }, 'Skip') : null));
  show();
}
