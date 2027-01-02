// "Coming up": what the Mega Story plays next, and the blocks you have started. Two rows to swipe; a tap opens the block's page.
// At the top of the Matura tab and of "Edit Mega Story".
import { h, panel } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { noteError } from '../core/errors.js';
import { subjectKey } from './subject-mark.js';
import { dayKey, addDays, blockPct } from '../core/store.js';
import { complete, started } from '../matura/model.js';
import { blockWork, replayStep } from '../matura/plan.js';
import { previewEpisodes } from '../matura/preview.js';
import { restartAfterAsking } from './common.js';
import { lessonTitle, plural } from './mega-parts.js';

const DAYS = 7; // as far as the list looks ahead
const REPEATS = { review: 'Repetition', repair: 'Your mistakes', fresh: 'Keep it fresh', explain: 'Explain it in your own words', oral: 'Oral exam question' };
const SHORT = { practice: 'exercise', exam: 'exam', secure: 'trainer' }; // after the first step of a card
// Coming back from a block's page, both rows stand where you left them.
const place = { first: null, days: 1, next: 0, latest: null, active: 0 };

/** Which blocks are started, and where you are in them. plan(): the plan as it is now; stories: listDrafts('story:'). */
export function activeBlocks({ plan, prog, stories }) {
  // In scene 1 there is only a draft: it counts as soon as the introduction is behind you.
  const reading = new Map(stories.filter((d) => d.value?.intro).map((d) => [d.key.slice(6), d.at]));
  const isActive = (b) => started(prog.get(b.id), b, reading.has(b.id));
  const restart = (b, x) => restartAfterAsking(b, { passed: !!prog.get(b.id)?.examPassed, trial: complete(prog.get(b.id), b) && x.st.trialUnlocked });

  /** Where you are in a block, in words. */
  function placeIn(b) {
    const { mega, rhythm, failed } = plan();
    const p = prog.get(b.id) || {}, scenes = b.story?.scenes?.length || 0;
    const step = blockWork(b, prog.get(b.id), 1, replayStep(mega, b.id), rhythm, failed?.get(b.id))?.step;
    if (!step) return '';
    const before = scenes ? 'Story done, ' : '', say = (text) => (before + text).replace(/^./, (c) => c.toUpperCase());
    const text = step.rest ? say(failed?.get(b.id)?.until > addDays(dayKey(), 1) ? 'exam again in a few days' : 'exam again tomorrow') : step.kind === 'story' ? (p.storyDone ? `Story again, scene ${step.scene + 1} of ${scenes}`
      : p.restartedAt && !step.scene && !reading.has(b.id) ? 'Restarted, begins at the introduction' : `Scene ${step.scene + 1} of ${scenes}`)
      : step.kind === 'secure' ? 'Exam passed, trainer next' : say({ practice: 'exercise next', repair: 'your mistakes next', exam: 'exam next' }[step.kind]);
    return mega?.deferred?.[b.id] > Date.now() ? `${text}. Skipped for now` : text;
  }

  /** [{ b: block, x: subject }], the latest first. */
  function list() {
    const at = (b) => { const p = prog.get(b.id) || {}; return Math.max(p.storyAt || 0, p.lastPlayed || 0, p.restartedAt || 0, reading.get(b.id) || 0); };
    return plan().subjects.filter((x) => !x.over).flatMap((x) => x.blocks.filter(isActive).map((b) => ({ b, x, at: at(b) }))).sort((a, b) => b.at - a.at);
  }
  return { isActive, placeIn, restart, list, progressOf: (b) => prog.get(b.id) || { storyStep: 0 } };
}

/** The panel. update(ctx, blocks): draws it, and draws it again after a change; ctx as for previewEpisodes, with its plan; blocks: activeBlocks(). */
export function comingUp() {
  const next = h('div', { class: 'up-next' }, h('p', { class: 'small muted', role: 'status' }, 'Working out the next steps…')), active = h('div', { class: 'up-active' });
  const el = panel('coming', 'Coming up', { summary: 'Swipe sideways, tap to open a block' }, next, active);
  let now = null, seq = 0, drawn = false;
  // Looking ahead takes a moment, so it is only worked out while the panel is open.
  el.addEventListener('toggle', () => { if (el.open && now && !drawn) drawNext(); });
  return { el, update(ctx, blocks) { now = { ctx, blocks }; drawn = false; paintActive(); if (el.open) drawNext(); } };

  // Nobody waits for it: the rest of the screen is there first, and stays when looking ahead fails.
  function drawNext(more) {
    return paintNext(more).catch((e) => { noteError(e, { where: 'Coming up', quiet: true }); next.replaceChildren(h('p', { class: 'small muted' }, 'The next steps can’t be shown right now.')); });
  }

  async function paintNext(more = false) {
    const my = ++seq, { ctx } = now;
    drawn = true;
    await new Promise((done) => { setTimeout(done, 30); }); // the screen reacts first
    // Today may be over: then the row begins with tomorrow.
    let eps = [], days = more ? place.days : Math.max(1, place.days);
    for (;; days++) {
      eps = await previewEpisodes(ctx, ctx.plan, days);
      if (my !== seq || !el.isConnected) return;
      if (days >= DAYS || eps.length < days || eps.some((e) => e.steps.length)) break;
    }
    const cards = eps.flatMap((e) => merge(e.steps).map((s, k) => card(s, k ? '' : e.day === 0 ? 'Today' : e.day === 1 ? 'Tomorrow' : `In ${e.day} days`)));
    if (!cards.length) {
      next.replaceChildren(h('p', { class: 'small muted' }, ctx.plan.subjects.some((x) => x.comingMinutes) ? 'Your next blocks are still loading.' : 'Nothing left to play. Add material or switch on the ready-made blocks.'));
      return;
    }
    const first = merge(eps.find((e) => e.steps.length).steps)[0], key = `${first.kind} ${first.block?.id} ${first.from}`;
    if (place.first !== key) Object.assign(place, { first: key, days, next: 0 });
    place.days = days;
    const seen = next.querySelectorAll('.up-card').length - 1;
    if (days < DAYS && eps.length === days) {
      cards.push(h('li', { class: 'up-card up-more' }, h('button', { class: 'btn', onclick: async (e) => { e.currentTarget.disabled = true; place.days = days + 1; await drawNext(true); } }, 'Show the next day', icon('next', 18))));
    }
    next.replaceChildren(row('next', 'Next steps', cards));
    if (more) (cards[seen] || cards.at(-1)).querySelector('a, button')?.focus({ preventScroll: true });
  }

  function card(s, day) {
    const repeat = REPEATS[s.kind];
    return h('li', { class: `up-card ${s.fixed ? '' : 'vary'}`, 'data-kind': s.kind, 'data-subject': subjectKey(s.subject.optionId) },
      h('span', { class: 'up-day' }, day), h('i', { class: 'up-knot' }),
      h('a', { class: 'up-body', href: s.block ? `#/lb/${s.block.id}` : `#/subject/${s.subject.slot}` },
        top(s.subject.name, `${Math.max(1, Math.round(s.min))} min`), h('b', null, lessonTitle(s.title)),
        h('span', { class: 'up-what' }, repeat || s.what.join(', '))));
  }

  function paintActive() {
    const { blocks } = now, list = blocks.list();
    if (place.latest !== list[0]?.b.id) Object.assign(place, { latest: list[0]?.b.id, active: 0 }); // a restarted block comes first: show it
    active.hidden = !list.length;
    active.replaceChildren(h('h3', { class: 'up-head' }, 'Active blocks ', h('span', { class: 'num' }, String(list.length))),
      row('active', 'Active blocks', list.map(({ b, x }) => {
        const pct = Math.round(blockPct(blocks.progressOf(b), b) * 100);
        return h('li', { class: 'up-card', 'data-subject': subjectKey(x.subject.optionId) },
          h('a', { class: 'up-body', href: `#/lb/${b.id}` },
            top(x.subject.name, `${pct} %`), h('b', null, lessonTitle(b.title)),
            h('span', { class: 'up-bar', 'aria-hidden': 'true' }, h('i', { style: { width: `${pct}%` } })), h('span', { class: 'up-what' }, blocks.placeIn(b))),
          h('button', { class: 'btn', 'aria-label': `Restart block: ${b.title}`, onclick: () => blocks.restart(b, x) }, 'Restart block'));
      })));
  }
}

const top = (name, value) => h('span', { class: 'up-top' }, h('span', { class: 'ellipsis' }, name), h('span', { class: 'num' }, value));

/** A row to swipe. It stays where it was, also when it is drawn again. */
function row(key, label, cards) {
  const el = h('ul', { class: 'up-row', 'aria-label': label, onscroll: () => { if (el.isConnected) place[key] = el.scrollLeft; } }, cards);
  const at = place[key];
  if (at) requestAnimationFrame(() => { el.scrollLeft = at; });
  return el;
}

/** Steps of the same block in a row are one card: story, exercise, exam. */
function merge(steps) {
  const out = [];
  for (const s of steps) {
    const last = out.at(-1);
    if (last?.block && s.fixed && last.fixed && last.block.id === s.block?.id) Object.assign(last, { min: last.min + s.min, what: [...last.what, SHORT[s.kind] || what(s)] });
    else out.push({ ...s, what: [what(s)] });
  }
  return out;
}
const what = (s) => (!s.to ? s.label : `${s.replay ? 'Story again, ' : ''}${s.to - s.from === s.scenes ? plural(s.scenes, 'scene')
  : s.to - s.from === 1 ? `scene ${s.to} of ${s.scenes}` : `scenes ${s.from + 1} to ${s.to} of ${s.scenes}`}`.replace(/^./, (c) => c.toUpperCase()));
