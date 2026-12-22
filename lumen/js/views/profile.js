// Profile: account and sync on top, settings below. Both fold away.
import { h, topbar, panel } from '../core/ui.js';
import { onSyncStatus } from '../sync/service.js';
import { syncPanel } from './sync.js';
import { settingsPanel } from './settings.js';

const LINE = {
  off: () => 'Not connected. Your data stays on this device.', 'signed-out': () => 'Signed out', syncing: () => 'Syncing…',
  ok: (s) => `${s.email ? `${s.email}, ` : ''}up to date`, offline: () => 'Offline. Syncs when you’re back online.', error: () => 'The last sync failed',
};

async function profileView(root, focus) {
  root.append(topbar('Profile', { back: null }));
  const line = h('span', null, '');
  const offLine = onSyncStatus((s) => { line.textContent = (LINE[s.state] || LINE.off)(s); });
  const account = h('div'), settings = h('div');
  const a = panel('account', 'Account and sync', { open: true, summary: line }, account);
  const b = panel('settings', 'Settings', { open: false, summary: 'Claude, learning, app data' }, settings);
  if (focus === 'account') a.open = true;
  if (focus === 'settings') { a.open = false; b.open = true; }
  root.append(a, b);
  const [offSync] = await Promise.all([syncPanel(account), settingsPanel(settings)]);
  if (focus === 'settings') b.scrollIntoView({ block: 'start' });
  return () => { offLine(); if (typeof offSync === 'function') offSync(); };
}
export default (root) => profileView(root, null);
export const settingsView = (root) => profileView(root, 'settings');
export const syncView = (root) => profileView(root, 'account');
