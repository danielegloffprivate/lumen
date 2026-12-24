import { icon } from '../core/icons.js';
import { h, topbar, bar, paragraphs, confirmDialog, toast } from '../core/ui.js';
import { getTopic, getBlocks, progressMap, getProgress, getSettings, blockStatus, blockPct, blockDone, deleteTopic } from '../core/store.js';
import { topicToPack, topicSources } from '../core/schema.js';
import { go } from '../core/router.js';
import { openLayer } from '../core/layers.js';
import { sourceList, download, slug, gone, blockStep, nextBlock, stepButton } from './common.js';

export default async function topicView(root, { id }) {
  const topic = await getTopic(id);
  if (!topic) return gone('topic');
  const [blocks, prog, finalP, settings] = await Promise.all([getBlocks(id), progressMap(), getProgress(`topic:${id}`), getSettings()]);
  const pass = Math.round(settings.passMark * 100);
  const byId = new Map(blocks.map((b) => [b.id, b]));
  const P = (b) => prog.get(b.id) || { storyStep: 0 };

  const menu = h('details', { class: 'more' },
    h('summary', { class: 'iconbtn', style: { listStyle: 'none' }, 'aria-label': 'More' }, icon('more', 20)),
    h('div', { class: 'more-menu' },
      h('button', { class: 'btn ghost block', onclick: () => download(`${slug(topic.title)}.lumen.json`, topicToPack(topic, blocks)) }, 'Export / share pack'),
      h('button', {
        class: 'btn ghost block danger',
        onclick: async () => {
          if (await confirmDialog(`Delete “${topic.title}” and all its progress?\n\nThis cannot be undone.`, { ok: 'Delete', hold: true })) {
            await deleteTopic(id); toast('Topic deleted'); go(topic.subjectId ? `/subject/${topic.subjectId}` : '/knowledge');
          }
        },
      }, 'Delete topic')));

  // The menu closes on a tap outside, on Escape, when the focus moves on, and with the phone's "back".
  let release = null;
  const shut = () => { menu.open = false; };
  const outside = (e) => { if (menu.open && !menu.contains(e.target)) shut(); };
  menu.addEventListener('toggle', () => {
    if (menu.open) release ||= openLayer(shut); else { release?.(); release = null; }
  });
  menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { shut(); menu.firstChild.focus(); } });
  menu.addEventListener('focusout', (e) => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) shut(); });
  menu.querySelectorAll('button').forEach((b) => b.addEventListener('click', shut));
  document.addEventListener('pointerdown', outside);

  const top = topbar(topic.title, { back: topic.subjectId ? `#/subject/${topic.subjectId}` : '#/knowledge', right: menu });
  top.classList.add('full-title');
  root.append(top);

  const done = blocks.filter((b) => blockDone(P(b), b)).length;
  const pct = blocks.length ? blocks.reduce((s, b) => s + blockPct(P(b), b), 0) / blocks.length : 0;
  root.append(h('div', { class: 'card hero fade-in' },
    h('div', { class: 'row', style: { alignItems: 'flex-start' } },
      h('div', { class: 'grow' }, paragraphs(topic.summary, 'prose muted'))),
    h('div', { class: 'row spread small muted', style: { margin: '.4rem 0 .5rem' } }, h('span', null, `${done} / ${blocks.length} blocks complete`), h('span', null, `${Math.round(pct * 100)}%`)),
    bar(pct, pct >= 1 ? 'good' : '')));

  // Made from sources Claude found for one Lernziel ("Generate with Claude") — say so plainly.
  if (topic.found) {
    root.append(h('div', { class: 'card small', style: { marginTop: '.75rem' } },
      h('b', null, 'From sources Claude found'),
      h('div', { class: 'muted', style: { marginTop: '.25rem' } }, 'Claude searched the web for the best sources on one Lernziel; these blocks are made only from those sources (listed below). Switch it off in the subject’s Lernziele tab and it is hidden everywhere.'),
      h('a', { href: `#/subject/${topic.found.slot}?tab=lernziele`, style: { display: 'inline-block', marginTop: '.4rem' } }, 'Lernziele')));
  }

  // One gold button: the next open block's next step, else the topic exam, else the next topic.
  const next = blocks.find((b) => P(b).storyStep > 0 && !P(b).storyDone) || blocks.find((b) => !blockDone(P(b), b));
  const step = next && await blockStep(next);
  const on = step ? { ...step, title: next.title }
    : blocks.length && !finalP.examPassed ? { label: 'Take the whole-topic exam', title: `${pass}% to pass`, href: `#/exam/topic/${id}` } : null;
  const after = on || !blocks.length ? null : await nextBlock(blocks.at(-1));
  const button = on ? stepButton(on) : after ? stepButton({ label: 'Next block', title: after.title, href: `#/lb/${after.id}` }) : null;
  if (button) { button.classList.add('topic-next'); root.append(button); }

  for (const g of topic.groups) {
    const sec = h('section', null, h('div', { class: 'section-title' }, g.title));
    for (const bid of g.blockIds) {
      const b = byId.get(bid);
      if (!b) continue;
      const p = P(b), st = blockStatus(p, b);
      sec.append(h('a', { class: 'card link fade-in', href: `#/lb/${b.id}` },
        h('div', { class: 'row' },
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
        h('div', { class: 'emoji' }, unlocked ? icon('award') : icon('lock')),
        h('div', { class: 'grow' },
          h('h3', null, 'Whole-topic exam'),
          h('div', { class: 'small muted' }, unlocked
            ? (finalP.examAttempts ? `Best: ${Math.round(finalP.examBest * 100)}%${finalP.examPassed ? ', passed' : ''}` : `Everything, mixed together. ${pass}% to pass.`)
            : `Unlocks when all blocks are complete (${blocks.length - done} to go).`))))));

  const sources = topicSources(topic);
  root.append(h('section', null,
    h('div', { class: 'section-title' }, sources.length > 1 ? `Sources (${sources.length})` : 'Source'),
    sourceList(topic, sources.map((src) => ({ src })))));
  return () => document.removeEventListener('pointerdown', outside);
}
