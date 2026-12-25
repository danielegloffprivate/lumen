// Journeys: several "saves" of your progress, like in a game.
// Exactly one journey is live: its progress sits in the normal stores, so the rest of the app knows nothing about this.
//   Start new journey → the live one is put into a save, then everything you've done goes back to zero.
//   Load a save       → the live one is put into its save first, then the chosen one comes back exactly as you left it.
// A journey is: stories, exams, exercises, study time and streak, questions that come back,
// the mistakes of the last exams, trial exam attempts, the Mega Story (the kv kinds marked `journey` in core/db.js).
// Half-finished exams and rounds wait on this device until their journey is loaded again (kv 'parked:<id>').
// Shared by all journeys: subjects, dates, settings, blocks and materials.
// kv 'journey' = { id, name, startedAt, epoch } (the live one) · kv 'save:<id>' = { …journey, savedAt, sum, data }. Both sync.
//
// Two rules keep them safe:
//   • Saving, clearing and loading are ONE transaction: closing the app in the middle leaves everything as it was.
//   • A save is only replaced by one that has everything the old one has. Otherwise both are kept.
import { db, kvKind } from '../core/db.js';
import { uid } from '../core/ui.js';

const STORES = ['progress', 'activity', 'kv', 'trials'];
const FIRST = { id: 'first', name: 'Journey 1', startedAt: null };
const inJourney = (key) => !!kvKind(key).journey;
const clean = ({ _mtime, _dirty, _base, epoch, ...rest }) => rest;
const parkedOf = (kv) => kv.filter((r) => kvKind(r.key).park).map(clean); // half-finished exams and rounds
const isSave = (r) => String(r.key).startsWith('save:');

export async function currentJourney() {
  return (await db.get('kv', 'journey'))?.value || { ...FIRST };
}

/* ---------- what is in a journey ---------- */
const emptyData = () => ({ progress: [], activity: [], kv: [], attempts: {} });
/** From raw records of the four stores (also those of a backup file). */
export const journeyData = ({ progress = [], activity = [], kv = [], trials = [] }) => ({
  progress: progress.map(clean), activity: activity.map(clean), kv: kv.filter((r) => inJourney(r.key)).map(clean),
  attempts: Object.fromEntries(trials.filter((t) => t.attempts?.length).map((t) => [t.id, t.attempts])),
});
/** Reads the live journey. `t` = a running transaction or `db`. */
async function live(t) {
  const [progress, activity, kv, trials] = await Promise.all(STORES.map((s) => t.all(s)));
  return { data: journeyData({ progress, activity, kv, trials }), kv, trials, journey: kv.find((r) => r.key === 'journey')?.value || { ...FIRST } };
}
const isEmpty = (d) => !d.progress.some((p) => p.storyStep || p.storyDone || p.lastPlayed || p.examAttempts || p.mathSecure)
  && !d.activity.length && !Object.keys(d.attempts).length;
const summary = (d) => ({
  episodes: d.kv.find((r) => r.key === 'mega')?.value?.episode || 0,
  stories: d.progress.filter((p) => p.storyDone).length,
  exams: d.progress.filter((p) => p.examPassed && !String(p.id).startsWith('topic:')).length,
  last: d.activity.reduce((m, a) => Math.max(m, a.at || 0), 0),
});
/** Does `a` have everything that was achieved in `b`? */
function covers(a, b) {
  const mine = new Map(a.progress.map((p) => [p.id, p])), acts = new Set(a.activity.map((x) => x.id));
  return b.progress.every((p) => {
    const q = mine.get(p.id) || {};
    return (q.pathAt || 0) > (p.pathAt || 0) || ((q.storyStep || 0) >= (p.storyStep || 0) && ['storyDone', 'examPassed', 'mathSecure'].every((k) => !p[k] || q[k]));
  }) && b.activity.every((x) => acts.has(x.id))
    && Object.entries(b.attempts || {}).every(([id, list]) => (a.attempts[id]?.length || 0) >= list.length)
    && summary(a).episodes >= summary(b).episodes;
}
const freeName = (name, taken) => { let n = 2, out = name; while (taken.includes(out)) out = `${name} (${n++})`; return out; };

/* ---------- steps inside a transaction ---------- */
/** Puts the live journey into its save. Returns false if there is nothing to keep. */
async function keep(t, { data, kv, journey }, name) {
  if (isEmpty(data)) return false;
  const old = kv.find((r) => r.key === `save:${journey.id}`)?.value;
  const other = !!old?.data && !covers(data, old.data); // the save has something this one lacks: leave it alone
  const names = kv.filter(isSave).map((r) => r.value?.name);
  const wanted = name?.trim() || journey.name;
  // 'first' is the same on every device, so its save gets an id of its own.
  const id = other || (!old && journey.id === FIRST.id) ? uid() : journey.id;
  await t.put('kv', {
    key: `save:${id}`,
    value: { id, name: other ? freeName(wanted, names) : wanted, startedAt: journey.startedAt, savedAt: Date.now(), sum: summary(data), data },
  });
  await t.put('kv', { key: `parked:${id}`, value: parkedOf(kv) });
  return true;
}

/** Everything done goes back to zero. epoch = when the live journey began or was loaded: when two devices meet,
    records of two different journeys are not mixed, the later one wins (sync/merge.js). */
async function wipe(t, { data, kv, trials }, epoch) {
  data.progress.forEach((p) => t.del('progress', p.id));
  data.activity.forEach((a) => t.del('activity', a.id));
  // These two are set to zero instead of deleted: the zero has to win over the old state of another device.
  const zero = { mega: { episode: 0, legs: 0, history: [] }, stats: { streak: 0, lastDay: null } };
  kv.filter((r) => (inJourney(r.key) && !zero[r.key]) || kvKind(r.key).reset || kvKind(r.key).park).forEach((r) => t.del('kv', r.key));
  await Promise.all(Object.entries(zero).map(([key, value]) => t.put('kv', { key, value, epoch })));
  await Promise.all(trials.filter((x) => x.attempts?.length).map((x) => t.put('trials', { ...x, attempts: [], epoch })));
}

/** Brings a journey back into the emptied stores. */
async function unpack(t, { progress, activity, kv, attempts }, trials, epoch) {
  progress.forEach((p) => t.put('progress', { ...p, epoch }));
  activity.forEach((a) => t.put('activity', a));
  kv.forEach((r) => t.put('kv', { ...r, epoch }));
  trials.filter((x) => attempts[x.id]).forEach((x) => t.put('trials', { ...x, attempts: attempts[x.id], epoch }));
}

/* ---------- what the app calls ---------- */
/** Deletes what was done in the live journey for good (saves stay). */
export const clearProgress = () => db.atomic(STORES, async (t) => {
  const now = await live(t), epoch = Date.now();
  await wipe(t, now, epoch);
  await t.put('kv', { key: 'journey', value: { ...now.journey, epoch } });
});

/** Every saved journey, last played first. A save of the live journey is only in the list (own: true) when it has
    something the live one lacks: after an interrupted switch in an older version, or after deleting the progress. */
export async function listSaves() {
  const [saves, cur] = await Promise.all([db.prefix('kv', 'save:'), currentJourney()]);
  const own = saves.some((r) => r.value?.id === cur.id) ? (await live(db)).data : null;
  return saves.map((r) => r.value).filter((s) => s?.data && (s.id !== cur.id || !covers(own, s.data)))
    .map((s) => ({ ...s, own: s.id === cur.id }))
    .sort((a, b) => (b.sum?.last || b.savedAt) - (a.sum?.last || a.savedAt));
}
export const deleteSave = (id) => db.delMany('kv', [`save:${id}`, `parked:${id}`]);
/** Is there anything done in the live journey? */
export const hasProgress = async () => !isEmpty((await live(db)).data);

/** Save the live journey (under `name`) and start from zero. */
export const startJourney = (name) => db.atomic(STORES, async (t) => {
  const now = await live(t), epoch = Date.now();
  await keep(t, now, name);
  await wipe(t, now, epoch);
  const names = [now.journey.name, ...now.kv.filter(isSave).map((r) => r.value?.name)];
  const n = 1 + Math.max(1, ...names.map((x) => +(/^Journey (\d+)$/.exec(x || '')?.[1] || 0)));
  await t.put('kv', { key: 'journey', value: { id: uid(), name: `Journey ${n}`, startedAt: epoch, epoch } });
});

/** Save the live journey and put another one in its place: data = journeyData(…), journey = { id, name, startedAt }. */
async function replaceLive(t, now, data, journey) {
  const epoch = Date.now();
  await keep(t, now);
  await wipe(t, now, epoch);
  await unpack(t, { ...emptyData(), ...data }, await t.all('trials'), epoch);
  await t.put('kv', { key: 'journey', value: { id: journey.id, name: journey.name, startedAt: journey.startedAt || null, epoch } });
}

/** Save the live journey and bring another one back. Its save stays as a safety copy until you leave it again. */
export const loadJourney = (id) => db.atomic(STORES, async (t) => {
  const [save, parked] = await Promise.all([t.get('kv', `save:${id}`), t.get('kv', `parked:${id}`)]).then((l) => l.map((r) => r?.value));
  if (!save?.data) throw new Error('This save could not be found.');
  await replaceLive(t, await live(t), save.data, save);
  (parked || []).forEach((r) => t.put('kv', r));
});

/** The journey of a backup file becomes the live one (core/backup.js); the live one goes into the saves. */
export const loadForeign = (data, journey) => db.atomic(STORES, async (t) => {
  await replaceLive(t, await live(t), data, { ...FIRST, ...journey });
});

/** Puts a journey from a backup file into the saves, unless what is live or saved already has all of it. */
export const addSave = (data, journey) => db.atomic(STORES, async (t) => {
  if (isEmpty(data)) return false;
  const now = await live(t), saves = now.kv.filter(isSave).map((r) => r.value);
  if ([now.data, ...saves.map((x) => x?.data)].some((d) => d && covers(d, data))) return false;
  const id = uid(), name = freeName(journey?.name || FIRST.name, [now.journey.name, ...saves.map((x) => x?.name)]);
  await t.put('kv', { key: `save:${id}`, value: { id, name, startedAt: journey?.startedAt || null, savedAt: Date.now(), sum: summary(data), data } });
  return true;
});
/** What a journey looks like in one line: { episodes, stories, exams, last } of journeyData(). */
export { summary as journeySummary };
export const liveJourneyData = async () => (await live(db)).data;
