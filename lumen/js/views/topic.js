import { h, topbar, bar, paragraphs, confirmDialog, toast } from '../core/ui.js';
import { getTopic, getBlocks, progressMap, getProgress, blockStatus, blockPct, blockDone, deleteTopic } from '../core/store.js';
import { topicToPack, topicSources } from '../core/schema.js';
import { go } from '../core/router.js';
import { sourceList, download, slug } from './common.js';

export default async function topicView(root, { id }) {
  const topic = await getTopic(id);
  if (!topic) return go('/');
  const [blocks, prog, finalP] = await Promise.all([getBlocks(id), progressMap(), getProgress(`topic:${id}`)]);
  const byId = new Map(blocks.map((b) => [b.id, b]));
  const P = (b) => prog.get(b.id) || { storyStep: 0 };

  const menu = h('details', { style: { position: 'relative' } },
    h('summary', { class: 'iconbtn', style: { listStyle: 'none' }, 'aria-label': 'More' }, '⋯'),
    h('div', { class: 'card', style: { position: 'absolute', right: 0, top: '46px', zIndex: 5, width: '220px', padding: '.4rem' } },
      h('button', { class: 'btn ghost block', onclick: () => download(`${slug(topic.title)}.lumen.json`, topicToPack(topic, blocks)) }, 'Export / share pack'),
      h('button', {
        class: 'btn ghost block danger',
        onclick: async () => {
          if (await confirmDialog(`Delete “${topic.title}” and all its progress? This cannot be undone.`)) {
            await deleteTopic(id); toast('Topic deleted'); go('/');
          }
        },
      }, 'Delete topic')));

  root.append(topbar(topic.title, { back: topic.subjectId ? `#/subject/${topic.subjectId}` : '#/', right: menu }));

  const done = blocks.filter((b) => blockDone(P(b), b)).length;
  const pct = blocks.length ? blocks.reduce((s, b) => s + blockPct(P(b), b), 0) / blocks.length : 0;
  root.append(h('div', { class: 'card hero fade-in' },
    h('div', { class: 'row', style: { alignItems: 'flex-start' } },
      h('div', { class: 'emoji', style: { fontSize: '2rem' } }, topic.emoji),
      h('div', { class: 'grow' }, paragraphs(topic.summary, 'prose muted'))),
    h('div', { class: 'row spread small muted', style: { margin: '.4rem 0 .5rem' } }, h('span', null, `${done} / ${blocks.length} blocks complete`), h('span', null, `${Math.round(pct * 100)}%`)),
    bar(pct, pct >= 1 ? 'good' : '')));

  // Made from sources Claude found for one Lernziel ("Generate with Claude") — say so plainly.
  if (topic.found) {
    root.append(h('div', { class: 'card small', style: { marginTop: '.75rem', borderColor: 'rgba(157,140,255,.35)' } },
      h('b', null, '🔎 From sources Claude found'),
      h('div', { class: 'muted', style: { marginTop: '.25rem' } }, 'Claude searched the web for the best sources on one Lernziel; these blocks are made only from those sources (listed below). Switch it off in the subject’s Lernziele tab and it is hidden everywhere.'),
      h('a', { href: `#/subject/${topic.found.slot}?tab=lernziele`, style: { display: 'inline-block', marginTop: '.4rem' } }, 'Lernziele →')));
  }

  // Suggest the next thing to do — removes the "where do I start" friction.
  const next = blocks.find((b) => !blockDone(P(b), b));
  if (next) {
    const st = blockStatus(P(next), next);
    const verb = st.key === 'secure' ? 'Train exercises' : st.key === 'exam' ? 'Take the exam' : st.key === 'learning' ? 'Continue' : 'Start';
    const href = st.key === 'secure' ? `#/play/${next.id}/drill` : st.key === 'exam' ? `#/exam/lb/${next.id}` : `#/story/${next.id}`;
    root.append(h('a', { class: 'btn primary block', href, style: { marginTop: '.8rem' } }, `${verb}: ${next.emoji} ${next.title}`));
  }

  for (const g of topic.groups) {
    const sec = h('section', null, h('div', { class: 'section-title' }, g.title));
    for (const bid of g.blockIds) {
      const b = byId.get(bid);
      if (!b) continue;
      const p = P(b), st = blockStatus(p, b);
      sec.append(h('a', { class: 'card link fade-in', href: `#/lb/${b.id}` },
        h('div', { class: 'row' },
          h('div', { class: 'emoji' }, b.emoji),
          h('div', { class: 'grow', style: { minWidth: 0 } },
            h('div', { class: 'row spread' }, h('h3', null, b.title), h('span', { class: `chip ${st.cls}` }, st.label)),
            h('div', { style: { marginTop: '.55rem' } }, bar(blockPct(p, b), blockDone(p, b) ? 'good' : ''))))));
    }
    root.append(sec);
  }

  const unlocked = done === blocks.length;
  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Final exam'),
    h(unlocked ? 'a' : 'div', { class: `card ${unlocked ? 'link hero' : 'locked'}`, href: unlocked ? `#/exam/topic/${id}` : null },
      h('div', { class: 'row' },
        h('div', { class: 'emoji' }, unlocked ? '🎓' : '🔒'),
        h('div', { class: 'grow' },
          h('h3', null, 'Whole-topic exam'),
          h('div', { class: 'small muted' }, unlocked
            ? (finalP.examAttempts ? `Best: ${Math.round(finalP.examBest * 100)}%${finalP.examPassed ? ' · passed ✓' : ''}` : 'Everything, mixed together. 80% to pass.')
            : `Unlocks when all blocks are complete (${blocks.length - done} to go).`))))));

  const sources = topicSources(topic);
  root.append(h('section', null,
    h('div', { class: 'section-title' }, sources.length > 1 ? `Sources (${sources.length})` : 'Source'),
    sourceList(topic, sources.map((src) => ({ src })))));
}
