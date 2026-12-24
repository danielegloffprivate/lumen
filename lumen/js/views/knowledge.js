// More knowledge: everything that isn't Matura material.
import { h, topbar, bar, empty, toast } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { getTopics, progressMap, getBlocks, blockPct, blockDone, saveTopic } from '../core/store.js';
import { packToTopic } from '../core/schema.js';
import { loadMatura, topicBlocks } from '../matura/model.js';
import { go } from '../core/router.js';

const CODES = { german: 'de', deutsch: 'de', french: 'fr', italian: 'it', spanish: 'es' }; // the interface itself is English

// The demo topics are only loaded when somebody asks for them.
export async function loadDemo() {
  const { DEMO_PACK } = await import('../data/demo.js');
  const { topic, blocks } = packToTopic(DEMO_PACK);
  await saveTopic(topic, blocks);
  return topic;
}

// Math demo: filed under Mathematik when the Matura is set up, otherwise under "More knowledge".
export async function loadMathDemo() {
  const { DEMO_MATH_PACK } = await import('../data/demo-math.js');
  const { topic, blocks } = packToTopic(DEMO_MATH_PACK);
  const { config } = await loadMatura();
  if (config.configured) topic.subjectId = 'mathematik';
  else blocks.forEach((b) => { b.lernziele = []; });
  await saveTopic(topic, blocks);
  toast(config.configured ? 'Math demo added to Mathematik' : 'Math demo added', 'good');
  return topic;
}

/** Adds a demo and opens it. Without a connection the button can be used again. */
const demoButton = (label, load) => h('button', { class: 'btn ghost', onclick: async (e) => {
  const btn = e.currentTarget;
  btn.disabled = true;
  try { go(`/topic/${(await load()).id}`); } catch (err) {
    console.warn(err);
    btn.disabled = false;
    toast('The demo could not be loaded. Check your connection and try again.', 'bad');
  }
} }, label);

export default async function knowledgeView(root) {
  const [topics, prog] = await Promise.all([getTopics(), progressMap()]);
  const others = topics.filter((t) => !t.subjectId);
  root.append(topbar('More knowledge', { back: null, right: h('a', { class: 'iconbtn', href: '#/add', 'aria-label': 'Add material' }, icon('plus')) }));
  if (!others.length) {
    root.append(empty('knowledge', 'Nothing here yet', 'A documentary, a book, an article: anything you want to learn beyond the Matura.',
      demoButton('Try a demo topic', loadDemo), h('a', { class: 'btn primary', href: '#/add' }, 'Add material')));
    return;
  }
  const rows = await Promise.all(others.map(async (t) => {
    const blocks = (await topicBlocks(t.id)) || await getBlocks(t.id);
    const share = blocks.length ? blocks.reduce((s, b) => s + blockPct(prog.get(b.id) || { storyStep: 0 }, b), 0) / blocks.length : 0;
    const done = blocks.filter((b) => blockDone(prog.get(b.id), b)).length;
    const last = Math.max(0, ...blocks.map((b) => prog.get(b.id)?.lastPlayed || 0));
    return { t, share, done, last, n: blocks.length };
  }));
  // What you learned last stands first, new topics follow by date.
  rows.sort((a, b) => b.last - a.last || b.t.createdAt - a.t.createdAt);
  root.append(h('section', { class: 'panel page-links' }, rows.map(({ t, share, done, n }) =>
    h('a', { class: 'list-row', href: `#/topic/${t.id}` },
      h('div', { class: 'grow' }, h('b', { lang: CODES[t.language?.toLowerCase()] || null }, t.title),
        h('div', { class: 'small muted' }, n && done === n ? 'Complete' : `${done} of ${n} block${n === 1 ? '' : 's'} complete`),
        share > 0 && share < 1 ? bar(share) : null),
      icon('next', 18)))));
}
