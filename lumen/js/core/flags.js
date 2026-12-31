// "Something is wrong here": which lesson and what was on the screen, kept until you copy and delete the list.
import { db } from './db.js';
import { uid } from './ui.js';

const PREFIX = 'flag:';
const LONGEST = 400; // characters of the screen: enough to find the place again

/** Notes the place. Resolves to a function that takes the note back. */
export async function flagPlace(lb, text) {
  const key = PREFIX + uid();
  const seen = String(text).replace(/\s+/g, ' ').trim().slice(0, LONGEST);
  await db.put('kv', { key, value: { at: Date.now(), blockId: lb.id, title: lb.title, seen } });
  return () => db.del('kv', key);
}

/** All notes, the oldest first. */
export const listFlags = async () => (await db.prefix('kv', PREFIX)).sort((a, b) => a.value.at - b.value.at);

export const flagText = (flags) => flags.map(({ value: f }) => `${new Date(f.at).toISOString().slice(0, 10)} · ${f.blockId} · ${f.title}\n${f.seen}`).join('\n\n');

export const deleteFlags = (flags) => db.delMany('kv', flags.map((f) => f.key));
