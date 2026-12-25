// A block's own page: what it is about, one gold button with the next step, and everything else folded below.
import { icon } from '../core/icons.js';
import { h, topbar, paragraphs, bar, percent, rich } from '../core/ui.js';
import { getBlock, getTopic, getProgress, getSettings, blockStatus, blockPct, blockDone, needsSecure } from '../core/store.js';
import { fmtMin } from '../matura/plan.js';
import { figureEl } from './figure.js';
import { drawingsFor, drawingEl } from './drawing.js';
import { gamesFor } from '../core/registry.js';
import { sourceList, langOf, gone, fold, blockStep, nextBlock, stepButton, mistakesLink } from './common.js';
import { formulaSheet } from './story-parts.js';
import { exampleList, workedExampleCard, hasWorkedExamples } from './examples.js';
import { markBlock } from './subject-mark.js';
import { topicSources, blockSources } from '../core/schema.js';

export default async function blockView(root, { id }) {
  const lb = await getBlock(id);
  if (!lb) return gone();
  const [topic, p, settings, figs, mistakes] = await Promise.all([getTopic(lb.topicId), getProgress(id), getSettings(), drawingsFor(id), mistakesLink('lb', id)]);
  const st = blockStatus(p, lb), done = blockDone(p, lb), lang = langOf(lb);
  const scenes = lb.story.scenes.length, pass = Math.round(settings.passMark * 100);

  markBlock(root, lb);
  const top = topbar(lb.title, { back: `#/topic/${lb.topicId}` });
  top.querySelector('h1').lang = lang || '';
  root.append(top);

  /* ---- the next step ---- */
  const step = await blockStep(lb, p);
  const following = step ? null : await nextBlock(lb);
  const about = !step ? '' : step.kind === 'story' ? `${p.storyStep ? `Scene ${p.storyStep + 1} of ${scenes}` : `${scenes} scenes`}, about ${fmtMin(step.min)}`
    : step.kind === 'exam' ? `${pass}% to pass, about ${fmtMin(step.min)}` : `About ${fmtMin(step.min)}`;
  root.append(h('div', { class: 'stack fade-in' },
    h('div', { class: 'row spread small muted' }, h('span', { class: `chip ${st.cls}` }, st.label), h('span', { class: 'num' }, `${Math.round(blockPct(p, lb) * 100)}%`)),
    bar(blockPct(p, lb), done ? 'good' : ''),
    lb.story.setting ? h('p', { class: 'muted', lang }, rich(lb.story.setting)) : null,
    step ? stepButton({ ...step, label: step.kind === 'story' && p.storyStep ? 'Continue the story' : step.label }, { about })
      : following ? stepButton({ label: 'Next block', href: `#/lb/${following.id}` }, { about: following.title })
        : h('a', { class: 'btn primary block', href: `#/topic/${lb.topicId}` }, 'Back to the topic'),
    h('div', { class: 'btn-row block-links' },
      p.storyDone ? h('a', { class: 'btn ghost', href: `#/story/${id}` }, 'Replay story') : null,
      h('a', { class: 'btn ghost', href: `#/story/${id}?intro=1` }, 'Introduction'))));

  /* ---- look it up ---- */
  const drawings = figs.filter((d) => d.scene === 'intro' || Number.isInteger(d.scene)), own = lb.figures || [];
  const formulas = lb.math?.formulas || [], pictures = drawings.length + own.length;
  root.append(h('section', { class: 'folds' },
    h('div', { class: 'section-title' }, 'Look it up'),
    fold('Key points', null, () => h('div', { lang }, paragraphs(lb.overview),
      lb.keyPoints.length ? h('ul', { class: 'keypoints' }, lb.keyPoints.map((k) => h('li', null, rich(k)))) : null)),
    formulas.length ? fold('Symbols and formulas', `${formulas.length} formula${formulas.length === 1 ? '' : 's'}`, () => formulaSheet(lb, lang)) : null,
    lb.examples?.length || hasWorkedExamples(lb) ? fold('Examples', null,
      () => h('div', { class: 'stack' }, h('div', { lang }, exampleList(lb)), workedExampleCard(lb))) : null,
    pictures ? fold('Pictures', `${pictures} in all`, () => [
      h('div', { class: 'drawings', lang }, drawings.map(drawingEl)),
      own.length ? h('div', { class: 'figures-grid' }, own.map((f) => figureEl(f, { compact: true }))) : null]) : null));

  /* ---- practice and exam ---- */
  const games = gamesFor(lb);
  const tile = (g) => h('a', { class: 'tile', href: `#/play/${id}/${g.id}` },
    h('span', { class: 'ti' }, icon(g.icon)),
    h('span', { class: 'tn' }, g.name),
    h('span', { class: 'td' }, g.blurb),
    h('span', { class: 'td' }, p.plays[g.id] ? `Played ${p.plays[g.id]}×, best ${Math.round((p.best[g.id] || 0) * 100)}%` : `About ${g.minutes || 2} min`));
  const hands = games.filter((g) => g.hands), rest = games.filter((g) => !g.hands && g.id !== 'drill');
  const trainer = needsSecure(lb) ? h('a', { class: 'card link', href: `#/play/${id}/drill` },
    h('div', { class: 'row' },
      h('div', { class: 'emoji' }, icon(p.mathSecure ? 'check' : 'pen')),
      h('div', { class: 'grow' }, h('h3', null, 'Exercise trainer'),
        h('div', { class: 'small muted' }, p.mathSecure ? 'Done: you solved 3 in a row. New numbers every time.'
          : 'Solve 3 in a row, first try and without a hint. The block needs this to be complete.')),
      h('span', { class: 'faint' }, icon('next', 18)))) : null;
  const unlocked = p.storyDone;
  const examText = !unlocked ? 'Finish the story to unlock it.'
    : p.examPassed ? `Passed, best ${percent(p.examBest)}${done ? '' : '. Now the exercise trainer'}`
      : p.restartedAt && p.examBest * 100 >= pass ? `Before the restart: best ${percent(p.examBest)}. ${pass}% to pass` : p.examAttempts ? `Best ${percent(p.examBest)}, ${pass}% to pass` : `Covers this whole block. ${pass}% to pass.`;
  root.append(h('section', { class: 'folds' },
    h('div', { class: 'section-title' }, 'Practice and exam'),
    fold('Practice', `${games.length} game${games.length === 1 ? '' : 's'} and exercises`, () => h('div', { class: 'stack' },
      trainer,
      hands.length ? [h('div', { class: 'section-title' }, 'Hands-on exercises'), h('div', { class: 'grid' }, hands.map(tile))] : null,
      rest.length ? [h('div', { class: 'section-title' }, 'Games'), h('div', { class: 'grid' }, rest.map(tile))] : null)),
    h(unlocked ? 'a' : 'div', { class: `card ${unlocked ? 'link' : 'locked'}`, href: unlocked ? `#/exam/lb/${id}` : null },
      h('div', { class: 'row' },
        h('div', { class: 'emoji' }, icon(p.examPassed ? 'award' : unlocked ? 'exam' : 'lock')),
        h('div', { class: 'grow' }, h('h3', null, 'Block exam'), h('div', { class: 'small muted' }, examText)),
        unlocked ? h('span', { class: 'faint' }, icon('next', 18)) : null)),
    mistakes));

  const all = topicSources(topic);
  const refs = blockSources(lb).map((r) => ({ src: all[r.source] || all[0], location: r.location })).filter((r) => r.src);
  if (refs.length) {
    root.append(h('section', { class: 'folds' }, fold(refs.length > 1 ? 'Sources' : 'Source', refs.length > 1 ? `${refs.length} in all` : null, () => sourceList(topic, refs))));
  }
}
