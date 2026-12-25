// Backup files: everything you did and added, in one file, and the way back.
// Restoring never winds anything back: each record is combined with the one on this device, like sync does it.
import { db, STORES, keyOf, kvKind, isReadyMade, BLOB_STORES } from './db.js';
import { mergeRecord, mergeFirst } from '../sync/merge.js';
import { journeyData, liveJourneyData, journeySummary, currentJourney, loadForeign, addSave } from '../matura/journeys.js';

const KEPT = STORES.filter((s) => s !== 'tombstones');
const JOURNEY_STORES = ['progress', 'activity'];
const kvInBackup = (key) => !!(kvKind(key).backup || kvKind(key).move);
// Ready-made packs are rebuilt from the app's own files; your progress on them is in 'progress'.
const wanted = (store, key) => key != null && (store !== 'kv' || kvInBackup(key)) && !((store === 'topics' || store === 'blocks') && isReadyMade(key));

/* ---------- making one ---------- */
export const getBackupState = async () => ({ at: 0, ...((await db.get('kv', 'backupState'))?.value || {}) });
export const patchBackupState = (patch) => db.update('kv', 'backupState', (r) => ({ key: 'backupState', value: { at: 0, ...r?.value, ...patch } }));

/** Your original files: { n, bytes }. */
export async function sourceFiles() {
  const list = (await db.all('sources')).filter((x) => x.blob instanceof Blob);
  return { n: list.length, bytes: list.reduce((n, x) => n + x.blob.size, 0) };
}

const blobToDataUrl = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
const dataUrlToBlob = async (url) => (await fetch(url)).blob();

/** { name, blob } of a backup file. files: false leaves out the original PDFs, photos and texts. */
export async function makeBackup({ files = true } = {}) {
  // Written piece by piece: one single text would be too long for phones when there are many files.
  const parts = [`{"format":"lumen-backup","version":3,"createdAt":${Date.now()},"withFiles":${files},"data":{`];
  for (const [i, store] of KEPT.filter((s) => files || s !== 'sources').entries()) {
    parts.push(`${i ? ',' : ''}"${store}":[`);
    let first = true;
    for (const rec of await db.all(store)) {
      if (!wanted(store, keyOf(store, rec))) continue;
      let out = rec;
      if (BLOB_STORES.includes(store)) { // a file doesn't survive JSON: it becomes text
        const { blob, ...rest } = rec;
        if (!(blob instanceof Blob)) continue;
        out = { ...rest, blobData: await blobToDataUrl(blob) };
      }
      parts.push((first ? '' : ',') + JSON.stringify(out));
      first = false;
    }
    parts.push(']');
  }
  parts.push('}}');
  const day = new Date();
  const name = `lumen-backup-${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}.json`;
  return { name, blob: new Blob(parts, { type: 'application/json' }) };
}

/* ---------- bringing it back ---------- */
/** The content of a backup file (a File or its text). Throws in plain words when it is something else. */
export async function readBackup(file) {
  let b = null;
  try { b = JSON.parse(typeof file === 'string' ? file : await file.text()); } catch { /* said below */ }
  if (b?.format !== 'lumen-backup' || !b.data || typeof b.data !== 'object') throw new Error('This is not a Lumen backup. Choose a file named lumen-backup-….json.');
  return b.data;
}
const rowsOf = (data, store) => (Array.isArray(data?.[store]) ? data[store] : []).filter((r) => r && typeof r === 'object' && wanted(store, keyOf(store, r)));
const kvOf = (data, key) => rowsOf(data, 'kv').find((r) => r.key === key)?.value;
const backupJourney = (data) => journeyData(Object.fromEntries(['progress', 'activity', 'kv', 'trials'].map((s) => [s, rowsOf(data, s)])));

/** Almost nothing done here yet: a new or an emptied device. */
const isYoung = (d) => !d.progress.some((p) => p.examPassed) && d.progress.filter((p) => p.storyDone).length < 2
  && d.activity.reduce((ms, a) => ms + (a.ms || 0), 0) < 30 * 60000;

/**
 * What to ask before restoring: { ask, backup: { name, …summary }, here: { name, …summary } }.
 * ask = both have a journey of their own, so the learner says which one goes on.
 */
export async function lookAtBackup(data) {
  const theirs = backupJourney(data), [mine, cur] = [await liveJourneyData(), await currentJourney()];
  const journey = kvOf(data, 'journey') || { id: 'first', name: 'Journey 1' };
  const theirsEmpty = !theirs.progress.length && !theirs.activity.length;
  return {
    ask: !isYoung(mine) && !theirsEmpty && journey.id !== cur.id,
    backup: { name: journey.name, ...journeySummary(theirs) }, here: { name: cur.name, ...journeySummary(mine) },
  };
}

/**
 * Restores a backup. journey:
 *   'merge'  put both together (a new device, or the same journey as here). On a device with almost no activity the
 *            subjects, exam dates and the Mega Story come from the backup.
 *   'backup' play the backup's journey; the one from here goes into the saves
 *   'keep'   play on here; the backup's journey goes into the saves
 * Returns { changed, broken }: records written, and records of the file that could not be read.
 */
export async function restore(data, { journey = 'merge' } = {}) {
  const young = isYoung(await liveJourneyData()), epoch = (await currentJourney()).epoch || 0;
  const apart = journey !== 'merge'; // the progress is handled as a whole, see the end
  const inJourney = (store, row) => JOURNEY_STORES.includes(store) || (store === 'kv' && (kvKind(row.key).journey || row.key === 'journey'));
  const moving = (store, row) => store === 'kv' && !!kvKind(row.key).move; // half-finished work: only for a new device
  let broken = 0;
  const todo = [];
  for (const store of KEPT) {
    for (let row of rowsOf(data, store)) {
      if (apart && inJourney(store, row)) continue;
      if (moving(store, row) && (apart || !young)) continue;
      if (apart && store === 'trials') row = { ...row, attempts: [] };
      if (BLOB_STORES.includes(store)) {
        const { blobData, blob, ...rest } = row; // (old backups stored figures as {}: useless)
        try { row = { ...rest, blob: await dataUrlToBlob(blobData) }; } catch { broken++; continue; }
      }
      todo.push([store, row]);
    }
  }
  const strip = ({ _dirty, _mtime, _base, epoch: _, blob, ...rest }) => JSON.stringify(rest);
  /** One record of the backup together with the one that is here. */
  const combine = (store, local, row) => {
    if (!local) return row;
    if (moving(store, row)) return row.at < local.at ? local : row;
    // "Delete my progress" marks everything as a new journey (epoch); here it is wanted back.
    const incoming = { ...row, epoch: local.epoch, _mtime: journey === 'keep' ? 0 : row._mtime || 0 };
    return young || journey === 'backup' ? mergeFirst(store, local, incoming) : mergeRecord(store, local, incoming);
  };
  let changed = 0;
  await db.atomic(KEPT, async (t) => {
    changed = 0;
    await Promise.all(todo.map(async ([store, row]) => {
      const local = await t.get(store, keyOf(store, row));
      let next;
      try { next = combine(store, local, row); } catch (e) { console.warn('backup: record skipped', store, e); broken++; return; }
      if (local && strip(next) === strip(local)) return;
      const { _dirty, _mtime, _base, ...rec } = next;
      if (epoch && (store === 'trials' || inJourney(store, row))) {
        if (rec.key === 'journey') rec.value = { ...rec.value, epoch };
        else rec.epoch = epoch;
      }
      changed++;
      t.put(store, rec);
    }));
  });
  if (journey === 'backup') { await loadForeign(backupJourney(data), kvOf(data, 'journey')); changed++; }
  if (journey === 'keep' && await addSave(backupJourney(data), kvOf(data, 'journey'))) changed++;
  return { changed, broken };
}
