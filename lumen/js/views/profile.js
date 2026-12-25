// Settings: learning, look, sync, backup, app, Claude, deleting. Everything folds away; only the first is open.
import { h, topbar, panel } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { query } from '../core/router.js';
import { onSyncStatus } from '../sync/service.js';
import { syncPanel, statusText } from './sync.js';
import { backupPanel, lastBackupText } from './backup.js';
import { lookLine, lookPanel } from './settings-look.js';
import { learningPanel, appPanel, claudePanel, deletePanel } from './settings.js';

async function profileView(root, focus) {
  const wanted = query().get('open') || focus; // #/settings?open=claude: straight to that part
  root.append(topbar('Settings', { back: null }));
  const line = h('span', { class: 'row-line' }, '');
  const offLine = onSyncStatus((s) => {
    const bad = ['error', 'signed-out'].includes(s.state);
    line.replaceChildren(...(bad ? [icon('alert', 16)] : []), statusText(s));
  });
  const parts = [
    ['learning', 'Learning', 'Pass mark, text size', learningPanel],
    ['look', 'Look', lookLine(), lookPanel],
    ['account', 'Sync between devices', line, syncPanel],
    ['backup', 'Backup file', await lastBackupText(), backupPanel],
    ['app', 'App and offline use', 'Storage, version, updates', appPanel],
    ['claude', 'Claude', 'Optional, for your own material', claudePanel],
    ['delete', 'Delete', 'Progress, or everything on this device', deletePanel],
  ];
  const bodies = parts.map(([id, title, summary, fill]) => {
    const body = h('div'), el = panel(id, title, { open: id === 'learning', summary }, body);
    if (id === wanted) el.open = true;
    root.append(el);
    return { id, el, body, fill };
  });
  // One panel that fails doesn't take the others with it.
  const offs = await Promise.all(bodies.map(async ({ body, fill }) => {
    try { return await fill(body); } catch (e) {
      console.warn(e);
      body.replaceChildren(h('p', { class: 'muted' }, 'This part could not be opened. Reload Lumen and try again.'));
      return null;
    }
  }));
  root.append(h('p', { class: 'small muted center profile-foot' }, 'Without sync, your data stays on this device. Only texts you send to Claude leave it.'));
  if (wanted && wanted !== 'settings') bodies.find((b) => b.id === wanted)?.el.scrollIntoView({ block: 'start' });
  return () => { offLine(); offs.forEach((off) => { if (typeof off === 'function') off(); }); };
}
export default (root) => profileView(root, null);
export const settingsView = (root) => profileView(root, 'settings');
export const syncView = (root) => profileView(root, 'account');
