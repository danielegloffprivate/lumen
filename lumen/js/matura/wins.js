// What you got done, as plain counts: blocks passed, stories finished, mistakes put right, questions that stuck.
// Per study week (Monday to Sunday), for today and in total. Only what really happened; nothing to lose.
import { getActivity, progressMap, dayKey, addDays } from '../core/store.js';
import { allItems } from '../core/memory.js';

const none = () => ({ blocks: 0, stories: 0, repaired: 0, stuck: 0, minutes: 0 });
/** The Monday of a study day's week, as a key. */
export const weekOf = (day) => addDays(day, -((new Date(`${day}T12:00:00`).getDay() + 6) % 7));

/** From plain data, see getWins. items: [{ fixed, stuck }] timestamps from the question memory. */
export function countWins({ activity, prog, items, today, weeks = 8 }) {
  const list = Array.from({ length: weeks }, (_, i) => ({ week: addDays(weekOf(today), -7 * (weeks - 1 - i)), ...none() }));
  const byWeek = new Map(list.map((w) => [w.week, w])), day = none(), total = none();
  const add = (d, key, n = 1) => {
    total[key] += n;
    if (d === today) day[key] += n;
    const w = byWeek.get(weekOf(d));
    if (w) w[key] += n;
  };
  const dayOf = (t) => dayKey(new Date(t));
  const toldIn = new Map(); // block → the study day its story was finished first (also when it was restarted later)
  const passedIn = new Map(); // block → the study day it was passed first
  for (const a of activity) {
    add(a.day, 'minutes', a.ms / 60000);
    if (a.type === 'story' && a.blockId && !toldIn.has(a.blockId)) toldIn.set(a.blockId, a.day);
    if (a.type === 'exam' && a.passed && a.blockId && !passedIn.has(a.blockId)) passedIn.set(a.blockId, a.day);
  }
  for (const p of prog.values()) if (p.storyDone && !toldIn.has(p.id)) toldIn.set(p.id, dayOf(p.storyAt || 0)); // from before there was a log
  for (const d of toldIn.values()) add(d, 'stories');
  for (const d of passedIn.values()) add(d, 'blocks');
  for (const s of items) {
    if (s.fixed) add(dayOf(s.fixed), 'repaired');
    if (s.stuck) add(dayOf(s.stuck), 'stuck');
  }
  for (const w of [day, total, ...list]) w.minutes = Math.round(w.minutes);
  return { today: day, week: list.at(-1), weeks: list, total };
}

/**
 * { today, week, weeks: [… the last 8, oldest first], total }, each { blocks, stories, repaired, stuck, minutes }.
 * repaired: questions you once got wrong and later got right. stuck: questions you knew three times, with days between.
 */
export async function getWins(weeks) {
  const [activity, prog, items] = await Promise.all([getActivity(), progressMap(), allItems()]);
  return countWins({ activity, prog, items, today: dayKey(), weeks });
}
