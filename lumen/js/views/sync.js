// Sync on the Settings screen: connect your Supabase project, sign in, see how it is going.
import { icon } from '../core/icons.js';
import { h, toast, confirmDialog, copyButton, field, fold } from '../core/ui.js';
import { render } from '../core/router.js';
import {
  getSyncConfig, setSyncConfig, getRemote, syncNow, onSyncStatus, signOutSync, disconnectSync,
  encodeConnection, decodeConnection,
} from '../sync/service.js';
import { createSupabaseRemote, normalizeUrl, isProjectUrl, assertPublicKey } from '../sync/supabase.js';
import { act, messageLine } from './form.js';

const GUIDE = 'https://github.com/danielegloffprivate/lumen/blob/main/SETUP-SYNC.md';
const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
const ago = (t) => {
  if (!t) return 'never';
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  return s < 86400 ? `${Math.round(s / 3600)} h ago` : new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

/** The state of sync in one short line. */
export const statusText = (s) => ({
  off: 'Not set up. Your data is only on this device.',
  idle: `Last sync: ${ago(s.lastSync)}`,
  syncing: 'Syncing…',
  ok: s.waiting?.length ? `Up to date, except ${s.waiting.length === 1 ? 'one file' : `${s.waiting.length} files`}` : 'Up to date',
  offline: 'Offline. It goes on when you are connected again.',
  'signed-out': 'Paused: sign in again',
  error: 'The last sync did not work',
}[s.state]);

export async function syncPanel(root) {
  const cfg = await getSyncConfig();
  if (!cfg) return connectStep(root);

  let remote, user;
  try {
    remote = await getRemote();
    user = await remote.user();
  } catch (e) {
    if (e.kind === 'network' || e.kind === 'paused') return statusStep(root, null, cfg); // signed in, only out of reach
    root.append(h('div', { class: 'stack' },
      h('p', null, e.kind === 'key' ? `Sync is stopped: a secret key was saved here by an older version. ${e.message} Then make a new secret key in Supabase, so the old one stops working.`
        : navigator.onLine ? `Sync could not be opened. ${e.message}` : 'You are offline. Sync opens as soon as you are connected.'),
      e.kind === 'key' ? h('button', { class: 'btn block', onclick: act(async () => { await disconnectSync(); render(); }) }, 'Remove this key') : null));
    return null;
  }
  return user ? statusStep(root, user, cfg) : signInStep(root, remote);
}

/* ---------- 1. connect ---------- */
function connectStep(root) {
  const text = (props) => h('input', { class: 'input', autocapitalize: 'off', autocomplete: 'off', spellcheck: false, ...props });
  const code = text({ placeholder: 'lumen-sync:…' }), url = text({ placeholder: 'https://xxxx.supabase.co', inputmode: 'url' }), key = text({ placeholder: 'sb_publishable_… or eyJ…' });
  const codeField = field('Connection code', code, { hint: 'On your other device: Settings, Sync between devices, “Copy connection code”.' });
  const urlField = field('Project URL', url), keyField = field('Public key (anon or publishable)', key);
  const connect = async (cfg, at) => {
    try {
      await (await createSupabaseRemote(cfg)).ping();
      await setSyncConfig(cfg);
    } catch (e) { (e.kind === 'key' ? (at.key || at.any) : at.any).error(e.message); return; }
    toast('Connected. Now sign in.', 'good');
    render();
  };
  root.append(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, 'The same progress on phone, tablet and laptop, and always a copy online. It uses your own free Supabase project, so your data stays yours.'),
    h('h3', null, 'I already use sync on another device'),
    codeField,
    h('button', { class: 'btn block', onclick: act(async () => {
      codeField.error(null);
      let cfg;
      try { cfg = decodeConnection(code.value); } catch (e) { codeField.error(e.message); return; }
      await connect(cfg, { any: codeField });
    }) }, 'Connect with the code'),
    fold('Set up sync for the first time', {}, h('div', { class: 'stack' },
      h('p', null, 'About 10 minutes, once. Follow the ', link(GUIDE, 'step-by-step guide'), ', then paste the two values here.'),
      urlField, keyField,
      h('button', { class: 'btn block', onclick: act(async () => {
        urlField.error(null); keyField.error(null);
        const u = normalizeUrl(url.value);
        if (!isProjectUrl(u)) { urlField.error('It should look like https://xxxx.supabase.co'); return; }
        try { assertPublicKey(key.value); } catch (e) { keyField.error(e.message); return; }
        await connect({ url: u, key: key.value }, { any: urlField, key: keyField });
      }) }, 'Connect')))));
  return null;
}

/* ---------- 2. sign in ---------- */
function signInStep(root, remote) {
  const email = h('input', { class: 'input', type: 'email', autocomplete: 'email', placeholder: 'you@example.com', autocapitalize: 'off' });
  const pw = h('input', { class: 'input', type: 'password', autocomplete: 'current-password' });
  const emailField = field('Email', email), pwField = field('Password', pw, { hint: 'At least 8 characters.' });
  const msg = messageLine();
  const valid = () => {
    emailField.error(/\S@\S/.test(email.value) ? null : 'Enter your email address.');
    if (!/\S@\S/.test(email.value)) return false;
    pwField.error(pw.value.length >= 8 ? null : 'The password has at least 8 characters.');
    return pw.value.length >= 8;
  };
  const go = (kind) => act(async () => {
    if (!valid()) return;
    if (kind === 'up') {
      const r = await remote.signUp(email.value.trim(), pw.value, location.origin + location.pathname);
      if (r.needsConfirmation) { msg.say('Almost done: we sent you an email. Tap the link in it, then come back here and sign in.', 'good'); return; }
    } else await remote.signIn(email.value.trim(), pw.value);
    msg.say('Signed in. Bringing everything together…', 'good');
    try { await syncNow({ quiet: false }); toast('Signed in, everything is up to date', 'good'); } catch (e) { console.warn(e); } // the status shows it
    render();
  }, msg.say);
  root.append(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, 'Your project is connected. Use the same account on every device. Until you sign in, progress stays on this device.'),
    h('form', { class: 'stack', onsubmit: (e) => { e.preventDefault(); e.currentTarget.querySelector('.primary').click(); } },
      emailField, pwField,
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn primary', type: 'button', onclick: go('in') }, 'Sign in'),
        h('button', { class: 'btn', type: 'button', onclick: go('up') }, 'Create account')),
      h('button', { type: 'submit', class: 'hidden', tabindex: '-1', 'aria-hidden': 'true' })),
    msg,
    h('button', { class: 'btn ghost block', onclick: act(async () => { await disconnectSync(); render(); }) }, 'Use another project')));
  return null;
}

/* ---------- 3. running ---------- */
function statusStep(root, user, cfg) {
  const status = h('div', { class: 'sync-status', role: 'status' }), msg = messageLine();
  const off = onSyncStatus((s) => {
    const mark = s.state === 'syncing' ? h('span', { class: 'spinner' }) : icon({ error: 'alert', offline: 'offline', 'signed-out': 'lock' }[s.state] || 'check');
    const more = s.state === 'error' ? s.error : s.state === 'ok' && s.waiting?.length ? `Still waiting: ${[...new Set(s.waiting)].join(', ')}. Lumen tries again by itself.` : null;
    status.replaceChildren(mark, h('div', { class: 'grow' }, h('div', null, statusText(s)),
      s.state === 'idle' ? '' : h('div', { class: 'small muted' }, `Last sync: ${ago(s.lastSync)}`),
      more ? h('div', { class: 'small' }, more) : '',
      ['paused', 'network'].includes(s.kind) && s.state === 'error' ? h('div', { class: 'small' }, link('https://supabase.com/dashboard', 'Open supabase.com')) : ''));
  });
  const email = user?.email;
  root.append(h('div', { class: 'stack' },
    status,
    email ? h('div', { class: 'small muted' }, `Signed in as ${email}`) : null,
    h('button', { class: 'btn block', onclick: act(async () => {
      const r = await syncNow({ quiet: false });
      if (r) msg.say(r.pulled || r.pushed ? `Done: ${r.pulled} received, ${r.pushed} sent.` : 'Everything was up to date.', 'good');
      else msg.say(navigator.onLine ? 'Sign in first.' : 'You are offline. Try again when you are connected.');
    }, (t) => { if (!t) msg.say(''); }) }, 'Sync now'),
    msg,
    h('h3', null, 'Add another device'),
    h('ol', { class: 'small' }, h('li', null, 'Copy the connection code and send it to the other device, for example with AirDrop.'),
      h('li', null, 'There, open Lumen from its Home Screen icon, then Settings, Sync between devices.'), h('li', null, 'Paste the code and sign in with the same email and password.')),
    copyButton('Copy connection code', () => encodeConnection(cfg), 'Copied. Send it to your other device.'),
    fold('What syncs, and signing out', {}, h('div', { class: 'stack' },
      h('p', { class: 'small muted' }, 'Synced: topics, blocks, your files, progress, exams, the Mega Story with your changes to it, saves, subjects and exam dates, study time. Not synced: your API key, settings and half-finished exams.'),
      h('button', { class: 'btn ghost block', onclick: act(async () => { await signOutSync(); render(); }) }, 'Sign out on this device'),
      h('button', { class: 'btn ghost block', onclick: act(async () => {
        if (!(await confirmDialog('Sign out on all devices?\n\nFor example after losing a phone. You sign in again on each device you still use.', { ok: 'Sign out everywhere' }))) return;
        await signOutSync({ everywhere: true });
        render();
      }, msg.say) }, 'Sign out on all devices'),
      h('button', { class: 'btn ghost danger block', onclick: act(async () => {
        if (!(await confirmDialog('Disconnect sync on this device?\n\nYour data stays on this device and online.', { ok: 'Disconnect' }))) return;
        await disconnectSync();
        render();
      }) }, 'Disconnect this device')))));
  return off;
}
