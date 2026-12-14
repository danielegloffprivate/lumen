// Sync screen: connect your Supabase project, sign in, see status.
import { h, topbar, toast, confirmDialog } from '../core/ui.js';
import { render } from '../core/router.js';
import {
  getSyncConfig, setSyncConfig, getRemote, syncNow, onSyncStatus, signOutSync,
  encodeConnection, decodeConnection,
} from '../sync/service.js';
import { createSupabaseRemote, normalizeUrl } from '../sync/supabase.js';
import { setSyncState } from '../sync/engine.js';

const GUIDE = 'https://github.com/danielegloffprivate/lumen/blob/main/SETUP-SYNC.md';
const ago = (t) => {
  if (!t) return 'never';
  const s = Math.round((Date.now() - t) / 1000);
  return s < 60 ? 'just now' : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} h ago` : new Date(t).toLocaleString();
};

export default async function syncView(root) {
  root.append(topbar('Sync', { back: '#/settings' }));
  const cfg = await getSyncConfig();
  if (!cfg) return connectStep(root);

  let remote;
  try { remote = await getRemote(); } catch (e) {
    root.append(h('div', { class: 'card' }, h('p', null, navigator.onLine ? `Could not load sync: ${e.message}` : 'You’re offline. Sync settings need a connection the first time.')));
    return;
  }
  const user = await remote.user().catch(() => null);
  if (!user) return signInStep(root, remote, cfg);
  return statusStep(root, user, cfg);
}

function connectStep(root) {
  const url = h('input', { class: 'input', placeholder: 'https://xxxx.supabase.co', inputmode: 'url', autocapitalize: 'off', spellcheck: false });
  const key = h('input', { class: 'input', placeholder: 'anon / publishable key', autocapitalize: 'off', spellcheck: false });
  const code = h('input', { class: 'input', placeholder: 'lumen-sync:…', autocapitalize: 'off', spellcheck: false });
  const connect = async (c, btn) => {
    btn.disabled = true;
    try {
      const r = await createSupabaseRemote(c);
      await r.ping();
      await setSyncConfig(c);
      toast('Connected ✓', 'good');
      render();
    } catch (e) { toast(`Could not connect: ${e.message}`, 'bad'); }
    btn.disabled = false;
  };
  root.append(
    h('p', { class: 'muted' }, 'Sync keeps your topics, progress, Matura setup, statistics and files the same on iPad, iPhone and laptop. It uses your own free Supabase project — your data stays in your account. Your API key is never synced.'),
    h('section', null, h('div', { class: 'section-title' }, 'Second device? Paste the connection code'),
      h('div', { class: 'card stack' }, code,
        h('button', { class: 'btn primary block', onclick: (e) => { try { connect(decodeConnection(code.value), e.currentTarget); } catch (err) { toast(err.message, 'bad'); } } }, 'Connect'),
        h('div', { class: 'small faint' }, 'On a device that is already connected: Settings → Sync → “Copy connection code”.'))),
    h('section', null, h('div', { class: 'section-title' }, 'First device: connect your Supabase project'),
      h('div', { class: 'card stack' },
        h('div', { class: 'small' }, 'Takes ~10 minutes, once. Follow the ', h('a', { href: GUIDE, target: '_blank', rel: 'noopener' }, 'step-by-step guide'), '.'),
        h('div', { class: 'field' }, h('label', null, 'Project URL'), url),
        h('div', { class: 'field' }, h('label', null, 'Public key (anon / publishable)'), key),
        h('button', { class: 'btn primary block', onclick: (e) => {
          const u = normalizeUrl(url.value);
          if (!/^https:\/\/[\w.-]+\.supabase\.co$/.test(u)) return toast('The URL should look like https://xxxx.supabase.co', 'bad');
          if (key.value.trim().length < 20) return toast('Paste the full key.', 'bad');
          if (/service_role|sb_secret_/.test(key.value)) return toast('That is the SECRET key — never put it in the app. Use the anon / publishable key.', 'bad');
          connect({ url: u, key: key.value.trim() }, e.currentTarget);
        } }, 'Connect'))));
}

function signInStep(root, remote, cfg) {
  const email = h('input', { class: 'input', type: 'email', autocomplete: 'email', placeholder: 'you@example.com', autocapitalize: 'off' });
  const pw = h('input', { class: 'input', type: 'password', autocomplete: 'current-password', placeholder: 'at least 8 characters' });
  const msg = h('div');
  const go = async (btn, kind) => {
    if (!email.value.includes('@') || pw.value.length < 8) return toast('Enter your email and a password with at least 8 characters.', 'bad');
    btn.disabled = true;
    try {
      if (kind === 'up') {
        const r = await remote.signUp(email.value.trim(), pw.value, location.origin + location.pathname);
        if (r.needsConfirmation) {
          msg.replaceChildren(h('div', { class: 'feedback good' }, h('b', null, 'Almost done'), 'We sent you an email. Tap the link in it, then come back here and sign in.'));
          btn.disabled = false;
          return;
        }
      } else {
        await remote.signIn(email.value.trim(), pw.value);
      }
      toast('Signed in — syncing…', 'good');
      await syncNow({ quiet: false }).catch((e) => toast(e.message, 'bad'));
      render();
    } catch (e) { toast(e.message, 'bad'); }
    btn.disabled = false;
  };
  root.append(
    h('p', { class: 'muted' }, 'Connected to your Supabase project. Sign in with the same account on every device.'),
    h('div', { class: 'card stack' },
      h('div', { class: 'field' }, h('label', null, 'Email'), email),
      h('div', { class: 'field' }, h('label', null, 'Password'), pw),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn primary', onclick: (e) => go(e.currentTarget, 'in') }, 'Sign in'),
        h('button', { class: 'btn', onclick: (e) => go(e.currentTarget, 'up') }, 'Create account')),
      msg),
    h('button', { class: 'btn ghost block', style: { marginTop: '1rem' }, onclick: async () => { await setSyncConfig(null); render(); } }, 'Disconnect this project'));
}

function statusStep(root, user, cfg) {
  const statusEl = h('div', { class: 'row', style: { gap: '.6rem' } });
  const off = onSyncStatus((s) => {
    const icon = { syncing: h('span', { class: 'spinner' }), ok: '✅', error: '⚠️', offline: '📴', 'signed-out': '🔒', off: '⏸' }[s.state] || '☁️';
    statusEl.replaceChildren(
      typeof icon === 'string' ? h('span', { style: { fontSize: '1.2rem' } }, icon) : icon,
      h('div', null,
        h('div', null, s.state === 'syncing' ? 'Syncing…' : s.state === 'offline' ? 'Offline — will sync when you’re back online' : s.state === 'error' ? 'Last sync failed' : 'Up to date'),
        h('div', { class: 'small muted' }, s.state === 'error' ? s.error : `Last sync: ${ago(s.lastSync)}`)));
  });
  root.append(
    h('div', { class: 'card hero stack' },
      h('div', { class: 'small muted' }, `Signed in as ${user.email}`),
      statusEl,
      h('button', { class: 'btn primary block', onclick: async (e) => {
        e.currentTarget.disabled = true;
        try { const r = await syncNow({ quiet: false }); toast(r ? `Synced · ${r.pulled} in, ${r.pushed} out` : 'Not synced', r ? 'good' : 'bad'); } catch (err) { toast(err.message, 'bad'); }
        e.currentTarget.disabled = false;
      } }, 'Sync now')),
    h('section', null, h('div', { class: 'section-title' }, 'Add another device'),
      h('div', { class: 'card stack small' },
        h('div', null, '1. On the other device open Lumen (from its Home Screen icon) → Settings → Sync.'),
        h('div', null, '2. Paste this connection code there, then sign in with the same email and password.'),
        h('button', { class: 'btn block', onclick: async () => {
          try { await navigator.clipboard.writeText(encodeConnection(cfg)); toast('Connection code copied — send it to your other device (e.g. AirDrop or Notes).', 'good'); } catch { toast('Could not access the clipboard', 'bad'); }
        } }, '📋 Copy connection code'))),
    h('section', null, h('div', { class: 'section-title' }, 'What syncs'),
      h('div', { class: 'card small muted' }, 'Topics and learning blocks, your source files, progress, exams, Matura setup and Lernziele coverage, trial exams, and your study statistics. Not synced: your API key and app settings — enter them on each device.')),
    h('div', { class: 'btn-row', style: { marginTop: '1rem' } },
      h('button', { class: 'btn ghost', onclick: async () => { await signOutSync(); render(); } }, 'Sign out'),
      h('button', { class: 'btn ghost danger', onclick: async () => {
        if (!(await confirmDialog('Disconnect sync on this device? Your data stays on this device and in the cloud.'))) return;
        await signOutSync(); await setSyncConfig(null); await setSyncState({ lastPull: null, seededFor: null }); render();
      } }, 'Disconnect')));
  return off;
}
