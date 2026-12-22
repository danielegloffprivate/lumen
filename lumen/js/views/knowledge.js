// More knowledge: everything that isn't Matura material.
import { h, topbar, bar, empty, toast } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { getTopics, progressMap, getBlocks, blockPct, blockDone, saveTopic } from '../core/store.js';
import { packToTopic } from '../core/schema.js';
import { DEMO_PACK } from '../data/demo.js';
import { DEMO_MATH_PACK } from '../data/demo-math.js';
import { loadMatura, topicBlocks } from '../matura/model.js';
import { render } from '../core/router.js';

export async function loadDemo() {
  const { topic, blocks } = packToTopic(DEMO_PACK);
  await saveTopic(topic, blocks);
  toast('Demo topic added', 'good');
  return topic;
}

// Math demo: filed under Mathematik when the Matura is set up, otherwise under "More knowledge".
export async function loadMathDemo() {
  const { topic, blocks } = packToTopic(DEMO_MATH_PACK);
  const { config } = await loadMatura();
  if (config.configured) topic.subjectId = 'mathematik';
  else blocks.forEach((b) => { b.lernziele = []; });
  await saveTopic(topic, blocks);
  toast(config.configured ? 'Math demo added to Mathematik' : 'Math demo added', 'good');
  return topic;
}

export default async function knowledgeView(root) {
  const [topics, prog] = await Promise.all([getTopics(), progressMap()]);
  const others = topics.filter((t) => !t.subjectId);
  root.append(topbar('More knowledge', { back: null, right: h('a', { class: 'iconbtn', href: '#/add', 'aria-label': 'Add material' }, icon('plus')) }));
  if (!others.length) {
    root.append(empty('knowledge', 'Nothing here yet', 'A documentary, a book, an article: anything you want to learn beyond the Matura.',
      h('a', { class: 'btn primary', href: '#/add' }, 'Add material'),
      h('button', { class: 'btn ghost', onclick: async () => { await loadDemo(); render(); } }, 'Try a demo topic')));
    return;
  }
  const list = h('div', { class: 'rows' });
  for (const t of others) {
    const blocks = (await topicBlocks(t.id)) || await getBlocks(t.id);
    const pct = blocks.length ? blocks.reduce((s, b) => s + blockPct(prog.get(b.id) || { storyStep: 0 }, b), 0) / blocks.length : 0;
    const done = blocks.filter((b) => blockDone(prog.get(b.id), b)).length;
    list.append(h('a', { class: 'list-row', href: `#/topic/${t.id}` },
      h('div', { class: 'grow' }, h('b', null, t.title), h('div', { class: 'small muted' }, `${done} of ${blocks.length} blocks complete`), bar(pct)),
      icon('next', 18)));
  }
  root.append(list);
}
