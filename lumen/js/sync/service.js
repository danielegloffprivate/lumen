// Sync service: configuration, status, and automatic syncing.
// Syncs: on app start, when coming back online, when the app comes to the front or goes to the
// background, a few seconds after you change something, and every 5 minutes while open.
import { db, onLocalChange } from '../core/db.js';
import { setupStorageAlert } from '../core/storage-alert.js';
import { syncWith, getSyncState, setSyncState, countUnsent, syncIdle } from './engine.js';
import { createSupabaseRemote, normalizeUrl, isProjectUrl, assertPublicKey, forgetSession } from './supabase.js';

/* ---------- status ----------
   { state, lastSync, email, error, kind, unsent, waiting: [names of files that wait for the next try] }
   state: 'off' (not set up) | 'idle' (set up, nothing happened yet) | 'syncing' | 'ok' | 'offline' | 'signed-out' | 'error' */
const listeners = new Set();
let status = { state: 'off', lastSync: 0, email: null, error: null, kind: null, unsent: 0, waiting: [] };
const setStatus = (s) => { status = { ...status, ...s }; listeners.forEach((fn) => { try { fn(status); } catch { /* ignore */ } }); };
/** Calls fn(status) now and on every change. Returns a function that stops it. */
export const onSyncStatus = (fn) => { listeners.add(fn); fn(status); return () => listeners.delete(fn); };

const TROUBLE_AFTER = 2 * 864e5;
const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
/**
 * The state of sync for any screen: the status above plus `trouble`: null, or one plain line for when sync is set up,
 * but this device's progress has been waiting for more than two days: { text, label, href }.
 */
export async function syncState() {
  const [cfg, st] = await Promise.all([getSyncConfig(), getSyncState()]);
  if (!cfg) return { ...status, state: 'off', trouble: null };
  const unsent = await countUnsent();
  const since = st.lastSync || st.connectedAt || 0;
  // Without anything to send there is nothing to worry about, unless Lumen can't get in at all.
  const late = since && Date.now() - since > TROUBLE_AFTER && (unsent > 0 || ['error', 'signed-out'].includes(status.state));
  const trouble = !late ? null : {
    text: st.lastSync ? `Not backed up since ${day(st.lastSync)}.` : 'Sync is set up, but nothing has been saved online yet.',
    label: status.state === 'signed-out' ? 'Sign in' : 'Fix it', href: '#/sync',
  };
  return { ...status, state: status.state === 'off' ? 'idle' : status.state, lastSync: st.lastSync, email: st.email, unsent, trouble };
}
/** Calls fn(await syncState()) now and after every change of the status. Returns a function that stops it. */
export function onSyncState(fn) {
  let alive = true;
  const off = onSyncStatus((s) => { if (s.state !== 'syncing') syncState().then((x) => { if (alive) fn(x); }).catch(() => {}); });
  return () => { alive = false; off(); };
}

const dataListeners = new Set();
/** Called when a sync brought new data from another device. */
export const onSyncedData = (fn) => { dataListeners.add(fn); return () => dataListeners.delete(fn); };

/* ---------- connection ---------- */
export async function getSyncConfig() { return (await db.get('kv', 'syncConfig'))?.value || null; }
export async function setSyncConfig(cfg) {
  if (!cfg) return db.del('kv', 'syncConfig');
  await db.put('kv', { key: 'syncConfig', value: { url: cfg.url, key: assertPublicKey(cfg.key) } });
  return setSyncState({ connectedAt: Date.now() });
}

/** "Connection code" to set up another device: the project URL + public key, nothing secret. */
export const encodeConnection = ({ url, key }) => `lumen-sync:${btoa(JSON.stringify({ url, key: assertPublicKey(key) }))}`;
export function decodeConnection(code) {
  const m = /lumen-sync:([A-Za-z0-9+/=\s]+)/.exec(String(code || ''));
  if (!m) throw new Error('That is not a connection code. It starts with “lumen-sync:”.');
  let parsed = null;
  try { parsed = JSON.parse(atob(m[1].replace(/\s/g, ''))); } catch { /* cut off */ }
  const url = normalizeUrl(parsed?.url);
  if (!isProjectUrl(url) || !parsed.key) throw new Error('The connection code is incomplete. Copy it again on your other device.');
  return { url, key: assertPublicKey(parsed.key) };
}

export async function getRemote() {
  const cfg = await getSyncConfig();
  return cfg ? createSupabaseRemote(cfg) : null;
}

/* ---------- syncing ---------- */
/** One sync now. quiet: errors only go into the status; otherwise they are thrown, and files that failed recently are tried again. */
export async function syncNow({ quiet = true } = {}) {
  if (!(await getSyncConfig())) { setStatus({ state: 'off' }); return null; }
  if (!navigator.onLine) { setStatus({ state: 'offline' }); return null; }
  try {
    const remote = await getRemote();
    if (!(await remote.user())) { setStatus({ state: 'signed-out', error: null, kind: null }); return null; }
    setStatus({ state: 'syncing' });
    const res = await syncWith(remote, { force: !quiet });
    const st = await getSyncState();
    setStatus({ state: 'ok', lastSync: st.lastSync, email: st.email, error: null, kind: null, unsent: res.stuck.length, waiting: [...res.stuck, ...res.missing.map(() => 'a file from another device')] });
    if (res.pulled) dataListeners.forEach((fn) => fn(res));
    return res;
  } catch (e) {
    await setSyncState({ lastError: e.message }).catch(() => {});
    setStatus({ state: navigator.onLine ? (e.kind === 'auth' ? 'signed-out' : 'error') : 'offline', error: e.message, kind: e.kind || null });
    if (!quiet) throw e;
    return null;
  }
}

let started = false;
export function startAutoSync() {
  if (started) return;
  started = true;
  setupStorageAlert();
  let timer = null;
  const soon = (ms) => { clearTimeout(timer); timer = setTimeout(() => syncNow().catch(() => {}), ms); };
  onLocalChange(() => soon(6000));
  window.addEventListener('online', () => soon(500));
  window.addEventListener('offline', () => { if (status.state !== 'off') setStatus({ state: 'offline' }); });
  document.addEventListener('visibilitychange', () => soon(document.visibilityState === 'hidden' ? 0 : 800));
  setInterval(() => syncNow().catch(() => {}), 5 * 60 * 1000);
  Promise.all([getSyncConfig(), getSyncState()]).then(([cfg, st]) => {
    if (cfg && status.state === 'off') setStatus({ state: 'idle', lastSync: st.lastSync, email: st.email });
  }).catch(() => {});
  soon(1500);
}

/** Signs out on this device. everywhere: on all devices, for a lost phone (needs a connection). */
export async function signOutSync({ everywhere = false } = {}) {
  try { await (await getRemote())?.signOut({ everywhere }); } catch (e) { if (everywhere) throw e; } // on this device it works without the server
  forgetSession();
  setStatus({ state: 'signed-out', error: null, kind: null });
}

/** Takes the connection off this device. Data stays here and in the cloud. */
export async function disconnectSync() {
  await syncIdle();
  await signOutSync();
  await setSyncConfig(null);
  await setSyncState({ lastPull: null, seededFor: null, missing: {}, stuck: {}, connectedAt: 0 });
  setStatus({ state: 'off', error: null, kind: null, waiting: [], unsent: 0 });
}
