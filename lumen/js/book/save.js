// A book block on the device: always under the same id, so new notes change the block and your progress stays.
// Unlike the ready-made packs it syncs to your other devices, because it is your own material.
import { db } from '../core/db.js';
import { packToTopic } from '../core/schema.js';
import { carryMemory } from '../core/memory.js';
import { BOOKS, bookTopicId } from './books.js';
import { buildPack, tidy } from './rules.js';

export const tasksFor = async (lzId) => {
  const file = BOOKS[lzId]?.tasks;
  if (!file) return null;
  const r = await fetch(`js/data/booktasks/${file}.json`);
  if (!r.ok) throw new Error('The tasks could not be loaded. Try again when you are online.');
  return r.json();
};

/** Makes or changes the block of this Lernziel. Returns { id, again }: again = the story you were in starts again. */
export async function saveBookBlock(subject, lz, notes) {
  const { title, url } = BOOKS[lz.id], tasks = await tasksFor(lz.id), id = bookTopicId(lz.id), blockId = `${id}-1`;
  const { topic, blocks: [block] } = packToTopic(buildPack({ lz, title, url }, notes, tasks));
  const [before, old] = await Promise.all([db.get('topics', id), db.get('blocks', blockId)]);
  const gid = `${id}-g1`;
  // madeBy: says below the lesson how it was made, and keeps Claude away from it.
  Object.assign(block, { id: blockId, topicId: id, groupId: gid, order: 0, madeBy: tasks ? 'patterns' : 'notes', bookUrl: tidy(notes).link || url });
  Object.assign(topic, { id, subjectId: subject.slot, createdAt: before?.createdAt || topic.createdAt, groups: [{ ...topic.groups[0], id: gid, blockIds: [blockId] }], book: { lz: lz.id, notes: tidy(notes) } });
  // Only the page changed: the questions stay as they are, with everything that hangs on them.
  const content = (n) => JSON.stringify([n.terms, n.steps]);
  const same = old && before?.book && content(before.book.notes) === content(topic.book.notes);
  if (same) Object.assign(block, Object.fromEntries(['story', 'facts', 'quiz', 'cloze', 'exam', 'sequences', 'math'].map((k) => [k, old[k]])));
  let again = false;
  await db.atomic(['topics', 'blocks', 'kv', 'progress'], async (t) => {
    t.put('topics', topic);
    t.put('blocks', block);
    if (!old || same) return;
    await carryMemory(old, block, t, { inPlace: false });
    // Other scenes: a story you are in begins again, a finished one stays finished.
    const p = await t.get('progress', blockId);
    if (p && !p.storyDone && p.storyStep) { again = true; t.put('progress', { ...p, storyStep: 0 }); }
    t.del('kv', `draft:story:${blockId}`);
    t.del('kv', `draft:exam:lb:${blockId}`);
  });
  return { id: blockId, again };
}
/** The notes of this Lernziel's block and when they were saved, or null. */
export async function savedNotes(lzId) {
  const t = await db.get('topics', bookTopicId(lzId));
  return t?.book ? { notes: t.book.notes, at: t._mtime || 0 } : null;
}
