import { icon } from '../core/icons.js';
import { h, topbar, paragraphs, dots, rich } from '../core/ui.js';
import { getBlock, getTopic, getProgress, blockStatus, needsSecure } from '../core/store.js';
import { tex } from '../math/render.js';
import { figureEl } from './figure.js';
import { drawingsFor, drawingEl, formulaDrawings } from './drawing.js';
import { gamesFor } from '../core/registry.js';
import { go } from '../core/router.js';
import { sourceList } from './common.js';
import { exampleList, workedExampleCard, symbolCard } from './examples.js';
import { topicSources, blockSources } from '../core/schema.js';

export default async function blockView(root, { id }) {
  const lb = await getBlock(id);
  if (!lb) return go('/');
  const [topic, p] = await Promise.all([getTopic(lb.topicId), getProgress(id)]);
  const st = blockStatus(p, lb);
  const scenes = lb.story.scenes.length;

  root.append(topbar(`${lb.title}`, { back: `#/topic/${lb.topicId}`, right: h('span', { class: `chip ${st.cls}` }, st.label) }));

  // 1 — Story: the main progression
  const storyLabel = p.storyDone ? 'Replay story' : p.storyStep > 0 ? `Continue — scene ${p.storyStep + 1} of ${scenes}` : 'Start the story';
  root.append(h('a', { class: 'card link hero fade-in', href: `#/story/${id}` },
    h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, 'Story'),
    h('h2', null, lb.story.title || lb.title),
    lb.story.setting ? h('p', { class: 'muted', style: { margin: '.4rem 0 .9rem' } }, rich(lb.story.setting)) : null,
    dots(scenes, p.storyDone ? scenes : p.storyStep),
    h('div', { class: 'row spread', style: { marginTop: '.9rem' } }, h('b', null, storyLabel), h('span', { class: 'faint' }, icon('next', 18)))));

  root.append(h('a', { class: 'btn block', style: { margin: '.75rem 0' }, href: `#/story/${id}?intro=1` }, 'Introduction'));

  // The opening drawing: the block's main idea at a glance
  const figs = await drawingsFor(id);
  root.append(...figs.filter((d) => d.scene === 'intro').map(drawingEl).filter(Boolean));

  // 2 — Overview
  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Overview'),
    h('div', { class: 'card' },
      paragraphs(lb.overview),
      lb.keyPoints.length ? h('details', { open: true }, h('summary', { class: 'small muted', style: { cursor: 'pointer', margin: '.4rem 0' } }, 'Key points'),
        h('ul', { class: 'keypoints' }, lb.keyPoints.map((k) => h('li', null, rich(k))))) : null)));

  // 2a — Examples: concrete ones from the material, and fully worked math examples (fresh numbers each time)
  const exList = exampleList(lb);
  const worked = workedExampleCard(lb);
  if (exList || worked) {
    root.append(h('section', null, h('div', { class: 'section-title' }, 'Examples'), exList, exList && worked ? h('div', { style: { height: '.6rem' } }) : null, worked));
  }

  // 2b — Illustrations drawn for the ready-made blocks
  const drawings = figs.filter((d) => Number.isInteger(d.scene)).map(drawingEl).filter(Boolean);
  if (drawings.length) root.append(h('section', null, h('div', { class: 'section-title' }, 'Illustrations'), h('div', { class: 'drawings' }, drawings)));

  // 2b — Figures from the material
  if (lb.figures?.length) {
    root.append(h('section', null,
      h('div', { class: 'section-title' }, 'Figures from your material'),
      h('div', { class: 'figures-grid' }, lb.figures.map((f) => figureEl(f, { compact: true })))));
  }

  // 2b — Math: formula sheet + exercise security
  if (lb.math?.formulas?.length) {
    root.append(h('section', null,
      h('div', { class: 'section-title' }, 'Formulas'),
      symbolCard(lb, { h, rich }),
      h('div', { class: 'card' }, lb.math.formulas.map((f, k) => h('div', { class: 'formula' },
        h('div', { class: 'small muted' }, f.name),
        tex(f.latex, true),
        formulaDrawings(figs, k),
        f.explain ? h('div', { class: 'small faint' }, rich(f.explain)) : null)))));
  }
  if (needsSecure(lb)) {
    root.append(h('section', null,
      h('div', { class: 'section-title' }, 'Exercises'),
      h('a', { class: `card link ${p.mathSecure ? '' : 'hero'}`, href: `#/play/${id}/drill` },
        h('div', { class: 'row' },
          h('div', { class: 'emoji' }, p.mathSecure ? icon('check') : icon('pen')),
          h('div', { class: 'grow' },
            h('h3', null, p.mathSecure ? 'Secure ✓' : 'Get secure'),
            h('div', { class: 'small muted' }, p.mathSecure
              ? `You solved 3 in a row. Keep it fresh — unlimited new exercises (${lb.math.templates.length} types).`
              : `Solve 3 fresh exercises in a row correctly (first try, no hint). Needed to complete this block. ${lb.math.templates.length} exercise types, unlimited numbers.`)),
          h('span', { class: 'faint' }, icon('next', 18))))));
  }

  // 2c — Maths exercises: solve it step by step, with your hands
  const games = gamesFor(lb);
  const tile = (g) => h('a', { class: 'tile', href: `#/play/${id}/${g.id}` },
    h('span', { class: 'ti' }, icon(g.icon)),
    h('span', { class: 'tn' }, g.name),
    h('span', { class: 'td' }, g.blurb),
    h('span', { class: 'td faint' }, `${p.plays[g.id] ? `played ${p.plays[g.id]}× · best ${Math.round((p.best[g.id] || 0) * 100)}%` : `~${g.minutes || 2} min`}`));
  const maths = games.filter((g) => g.hands);
  if (maths.length) root.append(h('section', null, h('div', { class: 'section-title' }, 'Hands-on exercises'), h('div', { class: 'grid' }, maths.map(tile))));

  // 3 — Minigames (whatever plugins have enough data for this block)
  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Minigames'),
    h('div', { class: 'grid' }, games.filter((g) => !g.hands).map(tile))));

  // 4 — Exam
  const unlocked = p.storyDone;
  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Exam'),
    h(unlocked ? 'a' : 'div', { class: `card ${unlocked ? 'link' : 'locked'}`, href: unlocked ? `#/exam/lb/${id}` : null },
      h('div', { class: 'row' },
        h('div', { class: 'emoji' }, p.examPassed ? icon('award') : unlocked ? icon('exam') : icon('lock')),
        h('div', { class: 'grow' },
          h('h3', null, 'Block exam'),
          h('div', { class: 'small muted' }, !unlocked ? 'Finish the story to unlock.'
            : p.examAttempts ? `Best ${Math.round(p.examBest * 100)}% · ${p.examPassed ? 'passed ✓' : '80% to pass'}${p.examPassed && needsSecure(lb) && !p.mathSecure ? ' · now get secure in the exercise trainer' : ''}` : 'Covers this whole block. 80% to pass.'))))));

  // 5 — Sources this block draws on
  const all = topicSources(topic);
  const refs = blockSources(lb).map((r) => ({ src: all[r.source] || all[0], location: r.location })).filter((r) => r.src);
  root.append(h('section', null, h('div', { class: 'section-title' }, refs.length > 1 ? `Sources (${refs.length})` : 'Source'), sourceList(topic, refs)));
}
