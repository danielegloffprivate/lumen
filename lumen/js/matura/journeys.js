// Journeys: several "saves" of your progress, like in a game.
// Exactly one journey is live: its progress sits in the normal stores, so the rest of the app knows nothing about this.
//   Start new journey → the live one is put into a save, then everything you've done goes back to zero.
//   Load a save       → the live one is put into its save first, then the chosen one comes back exactly as you left it.
// A journey is: stories, exams, exercises, study time and streak, memory echoes, trial exam attempts, the Mega Story.
// Shared by all journeys: subjects, dates, settings, blocks and materials.
// kv 'journey' = { id, name, startedAt } (the live one) · kv 'save:<id>' = { …journey, savedAt, sum, data }. Both sync.
import { db } from '../core/db.js';
import { uid } from '../core/ui.js';

const inJourney = (key) => ['stats', 'mega'].includes(key) || String(key).startsWith('mem:');
const clean = ({ _mtime, _dirty, epoch, ...rest }) => rest;

export async function currentJourney() {
  return (await db.get('kv', 'journey'))?.value || { id: 'first', name: 'Journey 1', startedAt: null };
}

async function snapshot() {
  const [progress, activity, kv, trials] = await Promise.all(['progress', 'activity', 'kv', 'trials'].map((s) => db.all(s)));
  return {
    progress: progress.map(clean), activity: activity.map(clean), kv: kv.filter((r) => inJourney(r.key)).map(clean),
    attempts: Object.fromEntries(trials.filter((t) => t.attempts?.length).map((t) => [t.id, t.attempts])),
  };
}
const isEmpty = (d) => !d.progress.length && !d.activity.length && !Object.keys(d.attempts).length;
const summary = (d) => ({
  episodes: d.kv.find((r) => r.key === 'mega')?.value?.episode || 0,
  stories: d.progress.filter((p) => p.storyDone).length,
  exams: d.progress.filter((p) => p.examPassed && !String(p.id).startsWith('topic:')).length,
  last: d.activity.reduce((m, a) => Math.max(m, a.at || 0), 0),
});

/** Put the live progress into its save. Returns false if there is nothing to keep. */
async function saveCurrent(name) {
  const data = await snapshot();
  if (isEmpty(data)) return false;
  const j = await currentJourney();
  await db.put('kv', { key: `save:${j.id}`, value: { ...j, name: name?.trim() || j.name, savedAt: Date.now(), sum: summary(data), data } });
  return true;
}

/** Everything done so far goes back to zero (without keeping it: save first if it should be recoverable). */
export async function clearProgress() {
  const [progress, activity, kv, trials] = await Promise.all(['progress', 'activity', 'kv', 'trials'].map((s) => db.all(s)));
  await db.delMany('progress', progress.map((p) => p.id));
  await db.delMany('activity', activity.map((a) => a.id));
  await db.delMany('kv', kv.map((r) => r.key).filter((k) => inJourney(k) || k === 'speed'));
  // epoch: when two devices meet, the newer journey's record wins as a whole instead of being mixed (sync/merge.js).
  const tried = trials.filter((t) => t.attempts?.length);
  if (tried.length) await db.putMany('trials', tried.map((t) => ({ ...t, attempts: [], epoch: Date.now() })));
}

/** Every saved journey except the live one, last played first. */
export async function listSaves() {
  const cur = await currentJourney();
  return (await db.all('kv')).filter((r) => String(r.key).startsWith('save:')).map((r) => r.value)
    .filter((s) => s && s.id !== cur.id).sort((a, b) => (b.sum?.last || b.savedAt) - (a.sum?.last || a.savedAt));
}
export const deleteSave = (id) => db.del('kv', `save:${id}`);

/** Save the live journey (under `name`) and start from zero. */
export async function startJourney(name) {
  const cur = await currentJourney();
  await saveCurrent(name);
  await clearProgress();
  const names = [cur.name, ...(await db.all('kv')).filter((r) => String(r.key).startsWith('save:')).map((r) => r.value?.name)];
  const n = 1 + Math.max(names.length > 0 ? 1 : 0, ...names.map((x) => +(/^Journey (\d+)$/.exec(x || '')?.[1] || 0)));
  await db.put('kv', { key: 'journey', value: { id: uid(), name: `Journey ${n}`, startedAt: Date.now() } });
}

/** Save the live journey and bring another one back. */
export async function loadJourney(id) {
  const save = (await db.get('kv', `save:${id}`))?.value;
  if (!save?.data) throw new Error('This save could not be found.');
  await saveCurrent();
  await clearProgress();
  const { progress, activity, kv, attempts } = save.data;
  const epoch = Date.now();
  if (progress.length) await db.putMany('progress', progress.map((p) => ({ ...p, epoch })));
  if (activity.length) await db.putMany('activity', activity);
  if (kv.length) await db.putMany('kv', kv);
  const trials = (await db.all('trials')).filter((t) => attempts[t.id]);
  if (trials.length) await db.putMany('trials', trials.map((t) => ({ ...t, attempts: attempts[t.id], epoch })));
  // Its save stays as a safety copy (hidden while the journey is live) and is renewed when you leave it again.
  await db.put('kv', { key: 'journey', value: { id: save.id, name: save.name, startedAt: save.startedAt } });
}
