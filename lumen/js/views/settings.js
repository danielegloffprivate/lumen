// The settings on the Settings screen, one function per panel. What you use most comes first, technical things fold away.
import { h, toast, confirmDialog, field, fold } from '../core/ui.js';
import { getSettings, setSettings, MODELS, PASS_MARKS } from '../core/store.js';
import { db, STORES } from '../core/db.js';
import { packStore, onPackStore, storeAllPacks } from '../matura/readymade.js';
import { clearProgress } from '../matura/journeys.js';
import { signOutSync, setSyncConfig } from '../sync/service.js';
import { syncIdle } from '../sync/engine.js';
import { getTextSize, setTextSize, TEXT_SIZES } from '../core/text-size.js';
import { testKey } from '../ai/claude.js';
import { listFlags, flagText, deleteFlags } from '../core/flags.js';
import { getUsage } from '../core/usage.js';
import { render } from '../core/router.js';
import { currentVersion } from '../core/update.js';
import { act, choices, messageLine } from './form.js';

let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; });

/* ---------- learning ---------- */
export async function learningPanel(root) {
  const { passMark } = await getSettings();
  root.append(h('div', { class: 'stack' },
    choices('Pass mark of block exams', PASS_MARKS.map((v) => [v, `${Math.round(v * 100)}%`]), passMark, async (v) => { await setSettings({ passMark: v }); toast(`Block exams: ${Math.round(v * 100)}% to pass`, 'good'); }),
    choices('Text size', TEXT_SIZES, getTextSize(), setTextSize),
    await notesOnMistakes()));
}

// What you marked with "Something is wrong here": to copy, and to delete once it is dealt with.
async function notesOnMistakes() {
  const flags = await listFlags(), msg = messageLine();
  if (!flags.length) return h('p', { class: 'small muted' }, 'Lessons with a mistake: tap “Something is wrong here” below the lesson, and it is listed here.');
  return h('div', { class: 'stack' }, h('b', null, `Marked as wrong: ${flags.length}`),
    h('button', { class: 'btn block', onclick: act(async () => {
      await navigator.clipboard.writeText(flagText(flags));
      msg.say('Copied. Paste it where you want it checked.', 'good');
    }, (t) => msg.say(t && 'The notes could not be copied.')) }, 'Copy the notes'),
    h('button', { class: 'btn ghost block', onclick: act(async () => {
      if (await confirmDialog(`Delete ${flags.length === 1 ? 'this note' : `these ${flags.length} notes`}?`, { ok: 'Delete' })) { await deleteFlags(flags); render(); }
    }) }, 'Delete the notes'), msg);
}

/* ---------- app and offline use ---------- */
export async function appPanel(root) {
  const ver = h('b', null, '…'), msg = messageLine();
  currentVersion().then((v) => { ver.textContent = { 'not installed': 'Running in the browser, not installed', unknown: 'Unknown' }[v] || v.replace(/^lumen-/, ''); });
  const install = installPrompt
    ? h('button', { class: 'btn block', onclick: act(async () => { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; render(); }) }, 'Install Lumen on this device')
    : navigator.standalone === true || matchMedia('(display-mode: standalone)').matches ? null
      : h('p', { class: 'small muted' }, 'To install it: choose “Add to Home Screen” or “Install app” in your browser’s menu.');
  const report = h('button', { class: 'btn ghost block', onclick: act(async () => {
    const text = (await import('../core/errors.js')).errorReport();
    if (!text) { msg.say('No errors noted on this device.', 'good'); return; }
    await navigator.clipboard.writeText(text);
    msg.say('Copied. It contains no answers and no keys.', 'good');
  }, (t) => msg.say(t && 'The report could not be copied.')) }, 'Copy error report');
  root.append(h('div', { class: 'stack' }, offlineLine(), install,
    h('div', null, 'Version: ', ver),
    h('button', { class: 'btn block', onclick: act(async () => {
      const reg = await navigator.serviceWorker?.getRegistration();
      if (!reg) { msg.say('Lumen is not installed for offline use here, so you always have the newest version.', 'good'); return; }
      if (!navigator.onLine) throw new Error('offline');
      await reg.update();
      msg.say(reg.waiting ? 'A new version is ready. Tap “Update” in the line at the bottom.' : reg.installing ? 'A new version is being downloaded. Lumen tells you when it is ready.' : 'You have the newest version.', 'good');
    }, (t) => msg.say(t && 'Could not check. Are you online?')) }, 'Check for updates'),
    report, msg));
}

// What's stored on this device: your data (IndexedDB) and the ready-made packs of all subjects (storeAllPacks).
function offlineLine() {
  const text = h('p', { class: 'muted' }, '…');
  const more = h('button', { class: 'btn block', hidden: true, onclick: act(async () => { await storeAllPacks({ force: true }); }) }, 'Store all subjects now');
  const show = async () => {
    const st = packStore();
    let used = '';
    try { const e = await navigator.storage?.estimate?.(); if (e?.usage) used = ` ${Math.round(e.usage / 1e6)} MB used.`; } catch { /* not supported */ }
    const packs = !st.total ? '' : st.stored >= st.total ? ' The ready-made blocks of all subjects are stored too.'
      : st.running ? ` Storing the ready-made blocks of all subjects: ${st.stored} of ${st.total}.` : ` ${st.stored} of ${st.total} ready-made packs are stored.`;
    text.textContent = `Lumen works without internet. Everything you added and did is on this device.${packs}${used} Only Claude and sync need a connection.`;
    more.hidden = st.running || !('caches' in window) || (st.total > 0 && st.stored >= st.total);
  };
  show();
  const off = onPackStore(() => { if (!text.isConnected) return off(); return show(); });
  return h('div', { class: 'stack' }, text, more);
}

/* ---------- Claude ---------- */
const usageText = ({ thisMonth: u }) => {
  if (!u) return 'Nothing used on this device this month.';
  const read = u.input + u.cacheRead + u.cacheWrite;
  const top = Object.entries(u.byLabel).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k} $${v.toFixed(2)}`).join(', ');
  return `This month on this device: about $${u.usd.toFixed(2)} for ${u.calls} requests. ${Math.round(read / 1000)}k tokens read, ${Math.round(u.output / 1000)}k written.${top ? ` Most for: ${top}.` : ''}`;
};

export async function claudePanel(root) {
  const s = await getSettings(), usage = await getUsage();
  const msg = messageLine();
  const select = (name, list, value) => h('select', { class: 'input', onchange: async (e) => { await setSettings({ [name]: e.target.value }); toast('Saved', 'good'); } },
    list.map(([v, label]) => h('option', { value: v, selected: v === value }, label)));
  const models = MODELS.map((m) => [m.id, m.label]);

  const key = h('input', { class: 'input', type: 'password', value: s.apiKey, placeholder: 'sk-ant-…', autocomplete: 'off', autocapitalize: 'off', spellcheck: false });
  const saveKey = async () => { const apiKey = key.value.trim(); key.value = apiKey; await setSettings({ apiKey }); remove.hidden = !apiKey; };
  const keyField = field('Anthropic API key', key, { hint: 'Stays on this device: not in sync, not in backups. Use a separate key for Lumen and set a monthly limit for it.' });
  const remove = h('button', { class: 'btn danger', hidden: !s.apiKey, onclick: act(async () => { key.value = ''; await saveKey(); msg.say('The key is removed from this device.', 'good'); }) }, 'Remove key');
  key.addEventListener('change', async () => {
    const odd = key.value.trim() && !/^sk-ant-/.test(key.value.trim());
    keyField.error(odd ? 'This does not look like an Anthropic key. It starts with “sk-ant-”.' : null);
    await saveKey();
    if (!odd) toast(key.value ? 'Key saved' : 'Key removed', 'good');
  });

  root.append(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, 'Optional. Claude makes blocks from your own material and checks answers in your own words. The ready-made blocks don’t need it.'),
    field('How to make new blocks', select('genVia', [['chat', 'Claude chat (no extra cost)'], ['api', 'API key (you pay per use)']], s.genVia || 'chat'),
      { hint: 'With Claude chat you copy a text into claude.ai and paste the answer back. With an API key it runs by itself.' }),
    keyField,
    h('div', { class: 'btn-row' }, h('button', { class: 'btn', onclick: act(async () => {
      if (!key.value.trim()) { keyField.error('Enter your key first.'); return; }
      await saveKey();
      msg.say('Asking Claude…', '');
      await testKey();
      msg.say('The key works.', 'good');
    }, msg.say) }, 'Test key'), remove),
    msg,
    h('p', { class: 'small muted' }, h('a', { href: 'https://console.anthropic.com/settings/keys', target: '_blank', rel: 'noopener' }, 'Get a key at console.anthropic.com'), '. An article costs a few cents, a whole book more.'),
    fold('Models and usage', {}, h('div', { class: 'stack' },
      field('Model for writing blocks', select('model', models, s.model)),
      field('Model for small checks', select('smallModel', [['', 'Same as above'], ...models.slice(1)], s.smallModel || ''), { hint: 'For short answers and oral practice. A cheaper one is enough here.' }),
      h('p', { class: 'small muted' }, usageText(usage))))));
}

/* ---------- deleting ---------- */
export async function deletePanel(root) {
  root.append(h('div', { class: 'stack' },
    h('p', { class: 'muted' }, 'To start again and keep what you did, use “Start new journey” on the Matura tab instead.'),
    h('button', { class: 'btn ghost danger block', onclick: async () => {
      if (!(await confirmDialog('Delete the progress of this journey?\n\nStories, exams and study time go back to zero, with sync on your other devices too. Saves, subjects, dates and settings stay.', { ok: 'Delete', hold: true }))) return;
      await clearProgress();
      toast('Progress deleted. You start from zero.', 'good');
      render();
    } }, 'Delete my progress'),
    h('button', { class: 'btn ghost danger block', onclick: async () => {
      if (!(await confirmDialog('Erase everything on this device?\n\nTopics, progress, saves and settings are deleted here. With sync, the copy online stays: connect again to get it back.', { ok: 'Erase', hold: true }))) return;
      await eraseDevice();
    } }, 'Erase this device')));
}

async function eraseDevice() {
  await signOutSync().catch(() => {}); // only this device; the others stay signed in
  await setSyncConfig(null);
  await syncIdle(); // a sync that is still running must not write anything back
  await db.atomic(STORES, (t) => { STORES.forEach((s) => { t.clear(s); }); }, { fromSync: true });
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('lumen')) localStorage.removeItem(k); } catch { /* storage blocked */ }
  try { sessionStorage.clear(); } catch { /* storage blocked */ }
  history.replaceState(null, '', '#/');
  location.reload();
}
