// The one quiet line about the safety of your progress, for Home and the end of a day's Mega Story:
// sync that has not worked for days, or (without sync) a reminder of a backup file, at most every two weeks.
import { db } from '../core/db.js';
import { dayKey, addDays } from '../core/store.js';
import { getBackupState, patchBackupState } from '../core/backup.js';
import { syncState } from './service.js';

const EVERY = 14; // days

/**
 * null, or { id: 'sync' | 'backup', text, label, open(), later() }: show `text` with a small button `label` that calls
 * open(), and a "Later" that calls later(). Ask for it only where nothing is being learned at the moment.
 */
export async function safetyNotice() {
  const [s, b, today] = [await syncState(), await getBackupState(), dayKey()];
  if (s.trouble) {
    if (b.syncQuietUntil > today) return null;
    return {
      id: 'sync', text: s.trouble.text, label: s.trouble.label,
      open: () => { location.hash = s.trouble.href.slice(1); },
      later: () => patchBackupState({ syncQuietUntil: addDays(today, 3) }),
    };
  }
  if (s.state !== 'off') return null; // sync keeps the second copy
  if (b.at && Date.now() - b.at < EVERY * 864e5) return null;
  if (b.remindedOn && b.remindedOn !== today && b.remindedOn > addDays(today, -EVERY)) return null;
  if (b.quiet === today) return null;
  const [progress, activity] = await Promise.all([db.all('progress'), db.all('activity')]);
  if (!progress.some((p) => p.storyDone || p.examPassed) && activity.length < 5) return null; // nothing to lose yet
  if (b.remindedOn !== today) await patchBackupState({ remindedOn: today });
  return {
    id: 'backup', text: b.at ? 'Your last backup is more than two weeks old.' : 'Your progress is only on this device.', label: 'Keep a copy',
    open: async () => (await import('../views/backup.js')).protectSheet(),
    later: () => patchBackupState({ quiet: today }),
  };
}
