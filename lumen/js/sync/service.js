// Sync service: configuration, status, and automatic syncing.
// Syncs: on app start, when coming back online, when the app comes to the front or goes to the
// background, a few seconds after you change something, and every 5 minutes while open.
import { db, onLocalChange } from '../core/db.js';
import { syncWith, getSyncState, setSyncState } from './engine.js';
import { createSupabaseRemote, normalizeUrl } from './supabase.js';

const listeners = new Set();
let status = { state: 'off' }; // off | signed-out | syncing | ok | offline | error

export const onSyncStatus = (fn) => { listeners.add(fn); fn(status); return () => listeners.delete(fn); };
const setStatus = (s) => { status = { ...status, ...s }; listeners.forEach((fn) => fn(status)); };
export const syncStatus = () => status;

const dataListeners = new Set();
/** Called when a sync brought new data from another device. */
export const onSyncedData = (fn) => { dataListeners.add(fn); return () => dataListeners.delete(fn); };

export async function getSyncConfig() { return (await db.get('kv', 'syncConfig'))?.value || null; }
export async function setSyncConfig(cfg) {
  if (cfg) await db.put('kv', { key: 'syncConfig', value: cfg });
  else await db.del('kv', 'syncConfig');
}

/** "Connection code" to set up another device: the project URL + public key, nothing secret. */
export const encodeConnection = ({ url, key }) => `lumen-sync:${btoa(JSON.stringify({ url, key }))}`;
export function decodeConnection(code) {
  const raw = String(code || '').trim();
  const m = /^lumen-sync:(.+)$/.exec(raw);
  if (!m) throw new Error('That is not a Lumen connection code.');
  const parsed = JSON.parse(atob(m[1]));
  const url = normalizeUrl(parsed.url);
  if (!/^https:\/\/[\w.-]+\.supabase\.co$/.test(url) || !parsed.key) throw new Error('The connection code is incomplete.');
  return { url, key: parsed.key };
}

export async function getRemote() {
  const cfg = await getSyncConfig();
  if (!cfg) return null;
  return createSupabaseRemote(cfg);
}

export async function syncNow({ quiet = true } = {}) {
  const cfg = await getSyncConfig();
  if (!cfg) { setStatus({ state: 'off' }); return null; }
  if (!navigator.onLine) { setStatus({ state: 'offline' }); return null; }
  try {
    const remote = await getRemote();
    if (!(await remote.user())) { setStatus({ state: 'signed-out' }); return null; }
    setStatus({ state: 'syncing' });
    const res = await syncWith(remote);
    const st = await getSyncState();
    setStatus({ state: 'ok', lastSync: st.lastSync, email: st.email, error: null });
    if (res.pulled) dataListeners.forEach((fn) => fn(res));
    return res;
  } catch (e) {
    await setSyncState({ lastError: e.message });
    setStatus({ state: navigator.onLine ? 'error' : 'offline', error: e.message });
    if (!quiet) throw e;
    return null;
  }
}

let started = false;
export function startAutoSync() {
  if (started) return;
  started = true;
  let timer = null;
  const soon = (ms) => { clearTimeout(timer); timer = setTimeout(() => syncNow(), ms); };
  onLocalChange(() => soon(6000));
  window.addEventListener('online', () => soon(500));
  window.addEventListener('offline', () => setStatus({ state: 'offline' }));
  document.addEventListener('visibilitychange', () => soon(document.visibilityState === 'hidden' ? 0 : 800));
  setInterval(() => syncNow(), 5 * 60 * 1000);
  getSyncState().then((st) => setStatus({ lastSync: st.lastSync, email: st.email }));
  soon(1500);
}

export async function signOutSync() {
  const remote = await getRemote();
  try { await remote?.signOut(); } catch { /* ignore */ }
  setStatus({ state: 'signed-out' });
}
