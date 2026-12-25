// Which subject a screen, a row or a button belongs to, for CSS: data-subject="physik" (looks colour by it).
// Schwerpunktfach and Ergänzungsfach have the same mark as the subject itself: "sf-physik-am" is "physik-am".
import { getTopic, getMatura } from '../core/store.js';
import { SLOTS, subjectsFor } from '../data/matura.js';

const OPTIONS = SLOTS.flatMap((s) => s.options).sort((a, b) => b.id.length - a.id.length); // the longest first: sf-bio-chemie, then bg
export const subjectKey = (optionId) => String(optionId || '').replace(/^(sf|ef)-/, '');
/** { id, name } of a ready-made block, at once: "rm-physik-…"; null for your own blocks. */
export function subjectOfBlock(id) {
  const o = OPTIONS.find((x) => String(id).startsWith(`rm-${x.id}-`));
  return o ? { id: subjectKey(o.id), name: o.name } : null;
}
/** { id, name } of a subject from loadMatura(). */
export const subjectData = (s) => (s?.optionId ? { id: subjectKey(s.optionId), name: s.name } : null);

/** Marks an element; without a subject the mark goes away. */
export function mark(el, id) { if (id) el.dataset.subject = id; else delete el.dataset.subject; return el; }
/** Marks an element with the subject of a block or topic. Ready-made ones at once, your own as soon as their topic is read. */
export function markBlock(el, { id, topicId = null } = {}) {
  const known = subjectOfBlock(id);
  mark(el, known?.id);
  if (!known) ownSubject(topicId || id).then((s) => { if (s) mark(el, s.id); }).catch(() => {});
  return el;
}
async function ownSubject(topicId) {
  const slot = topicId && (await getTopic(topicId))?.subjectId;
  return slot ? subjectData(subjectsFor(await getMatura()).find((s) => s.slot === slot)) : null;
}
