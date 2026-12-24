// Backup files on the Profile screen, "Keep a copy" and "Used Lumen before?" (sheets any screen can open).
import { h, sheet, toast } from '../core/ui.js';
import { render, go } from '../core/router.js';
import { makeBackup, readBackup, lookAtBackup, restore, sourceFiles, getBackupState, patchBackupState } from '../core/backup.js';
import { act, messageLine } from './form.js';

const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const count = (x, one, many = `${one}s`) => `${x} ${x === 1 ? one : many}`;
export const mb = (bytes) => (bytes < 1e5 ? 'less than 0.1 MB' : `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB`);
const summaryLine = (s) => [count(s.stories, 'story', 'stories'), `${count(s.exams, 'exam')} passed`, s.last ? `last played ${day(s.last)}` : null].filter(Boolean).join(', ');

export const lastBackupText = async () => { const { at } = await getBackupState(); return at ? `Last one: ${day(at)}` : 'None made on this device yet'; };

/* ---------- making one ---------- */
async function saveFile({ name, blob }) {
  const a = h('a', { href: URL.createObjectURL(blob), download: name, class: 'hidden' });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}

/** "Save a backup" with what is in it and what is not. done() is called afterwards. */
async function backupMaker(done = () => {}) {
  const files = await sourceFiles(), box = h('input', { type: 'checkbox', checked: files.bytes < 1e8 }), msg = messageLine();
  const what = h('div', { class: 'small muted' });
  const paint = () => {
    const missing = ['your API key', 'app settings', files.n && !box.checked ? `your ${count(files.n, 'original file')}` : null].filter(Boolean);
    what.textContent = `In it: progress, Mega Story, saves, topics, pictures, subjects and exam dates${files.n && box.checked ? ', your original files' : ''}. Not in it: ${missing.join(', ')}.`;
  };
  box.addEventListener('change', paint);
  paint();
  return h('div', { class: 'stack' },
    files.n ? h('label', { class: 'row' }, box, h('span', null, `Include my original files (${files.n}, ${mb(files.bytes)})`)) : null,
    h('button', { class: 'btn block', type: 'button', onclick: act(async () => {
      const b = await makeBackup({ files: box.checked });
      await saveFile(b);
      await patchBackupState({ at: Date.now() });
      msg.say(`${b.name} (${mb(b.blob.size)}) is in your downloads. Keep it somewhere else too, for example in iCloud Drive or on your laptop.`, 'good');
      done();
    }, (t) => msg.say(t && 'The backup could not be made. Close other apps and try again, or leave out the files.')) }, 'Save a backup file'),
    what, msg);
}

/* ---------- bringing one back ---------- */
/** Two journeys: which one goes on? Resolves 'backup', 'keep' or undefined (cancelled). */
function askJourney({ backup, here }) {
  const s = sheet(h('div', { class: 'stack' },
    h('p', null, 'The backup and this device have different journeys. The other one is kept under “Load a save”, so you can change your mind.'),
    h('button', { class: 'btn block two-line', onclick: () => s.close('backup') }, 'Play the one from the backup', h('span', null, `${backup.name}: ${summaryLine(backup)}`)),
    h('button', { class: 'btn block two-line', onclick: () => s.close('keep') }, 'Keep playing this one', h('span', null, `${here.name}: ${summaryLine(here)}`)),
    h('button', { class: 'btn ghost block', onclick: () => s.close() }, 'Cancel')), { title: 'Which journey goes on?' });
  return s.closed;
}

/** Restores a file; asks only when it has to. Returns a sentence about what happened, or null (cancelled). */
export async function restoreFile(file) {
  const data = await readBackup(file);
  const look = await lookAtBackup(data);
  const journey = look.ask ? await askJourney(look) : 'merge';
  if (!journey) return null;
  let res;
  try { res = await restore(data, { journey }); } catch (e) {
    console.warn(e);
    throw new Error(e?.name === 'QuotaExceededError' ? 'There is not enough space on this device for the backup. Free some space and try again. Nothing was changed.'
      : 'The backup could not be restored. Nothing was lost, you can try again.');
  }
  if (!res.changed && !res.broken) return 'Everything from the backup is already here.';
  const back = look.backup.stories || look.backup.exams ? ` (${summaryLine(look.backup)})` : '';
  return `Backup restored${back}.${res.broken ? ` ${count(res.broken, 'record')} of the file could not be read.` : ''}`;
}

/** A button that lets you choose a backup file. onDone(text) after it was restored. */
export function restoreButton(onDone, { cls = 'btn block', label = 'Restore a backup file' } = {}) {
  const msg = messageLine();
  const input = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden', 'aria-label': 'Backup file' });
  const btn = h('button', { class: cls, type: 'button', onclick: () => input.click() }, label);
  input.addEventListener('change', async () => {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    msg.say('');
    btn.disabled = true; btn.textContent = 'Restoring…';
    try { const text = await restoreFile(file); if (text) onDone(text); } catch (e) { msg.say(e.message); }
    btn.disabled = false; btn.textContent = label;
  });
  return h('div', { class: 'stack' }, btn, input, msg);
}

export async function backupPanel(root) {
  root.append(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, 'One file with everything you did. Restoring it never winds anything back.'),
    await backupMaker(), restoreButton((text) => { toast(text, 'good'); render(); })));
}

/* ---------- sheets ---------- */
const installed = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

/** "Keep a copy": the three ways to protect your progress. Opened by the reminder (sync/notice.js). */
export async function protectSheet() {
  const s = sheet(h('div', { class: 'stack' },
    h('p', null, 'Your progress is only on this device. A second copy keeps it safe if the browser clears its data or the device breaks.'),
    h('h3', null, 'Backup file'), await backupMaker(),
    h('h3', null, 'Or automatically: sync'),
    h('p', { class: 'muted' }, 'Set it up once in about 10 minutes. After that every device has everything, and there is always a copy online.'),
    h('button', { class: 'btn block', onclick: () => { s.close(); go('/sync'); } }, 'Set up sync'),
    installed() ? null : [h('h3', null, 'Add Lumen to the Home Screen'),
      h('p', { class: 'muted' }, 'Safari may delete the data of a website you don’t open for 7 days; an app on the Home Screen is kept longer. On an iPhone: save a backup first, tap Share, then “Add to Home Screen”, open Lumen there and restore the backup.')]),
  { title: 'Keep a copy of your progress', tall: true });
  return s.closed;
}

/** "Used Lumen before?" for the first start: brings progress back from a backup file or from sync. onDone() after a restore. */
export function bringBackSheet(onDone = () => { go('/'); render(); }) {
  const s = sheet(h('div', { class: 'stack' },
    h('p', null, 'Your progress can come back from a backup file or from your other device.'),
    restoreButton((text) => { s.close(); toast(text, 'good'); onDone(); }, { label: 'I have a backup file' }),
    h('button', { class: 'btn block', onclick: () => { s.close(); go('/sync'); } }, 'I use sync on another device'),
    h('p', { class: 'small muted' }, 'The file is called lumen-backup-….json. For sync you need the connection code from Profile on your other device.')),
  { title: 'Used Lumen before?' });
  return s.closed;
}
