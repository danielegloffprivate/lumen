import { h, topbar, toast, confirmDialog } from '../core/ui.js';
import { getSettings, setSettings, MODELS } from '../core/store.js';
import { db, STORES } from '../core/db.js';
import { testKey } from '../ai/claude.js';
import { getUsage } from '../core/usage.js';
import { download } from './common.js';
import { loadDemo, loadMathDemo } from './home.js';
import { render } from '../core/router.js';
import { currentVersion } from '../core/update.js';
import { onSyncStatus } from '../sync/service.js';

let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; });

export default async function settingsView(root) {
  const s = await getSettings();
  root.append(topbar('Settings', { back: '#/' }));

  // Sync entry
  const syncLine = h('div', { class: 'small muted' }, '…');
  const offSync = onSyncStatus((st) => {
    syncLine.textContent = { off: 'Off — keep iPad, iPhone and laptop in step', 'signed-out': 'Connected — sign in to start', syncing: 'Syncing…', ok: `On · ${st.email || ''}`, offline: 'Offline — will sync later', error: `Problem: ${st.error || ''}` }[st.state] || '';
  });
  root.append(h('a', { class: 'card link', href: '#/sync' },
    h('div', { class: 'row' }, h('div', { class: 'emoji' }, '☁️'),
      h('div', { class: 'grow' }, h('h3', null, 'Sync between devices'), syncLine),
      h('span', { class: 'faint' }, '→'))));

  const key = h('input', { class: 'input', type: 'password', value: s.apiKey, placeholder: 'sk-ant-…', autocomplete: 'off', spellcheck: false });
  const model = h('select', { class: 'input' }, MODELS.map((m) => h('option', { value: m.id, selected: m.id === s.model }, m.label)));
  const small = h('select', { class: 'input' }, [{ id: '', label: 'Same as above' }, ...MODELS.filter((m) => m.id !== 'claude-opus-5-5')].map((m) => h('option', { value: m.id, selected: m.id === (s.smallModel || '') }, m.label)));
  const via = h('select', { class: 'input' }, [['chat', 'Claude chat — copy & paste, no API cost'], ['api', 'API key — automatic, pay per use']].map(([v, l]) => h('option', { value: v, selected: v === (s.genVia || 'chat') }, l)));
  const pass = h('select', { class: 'input' }, [0.6, 0.7, 0.8, 0.9].map((v) => h('option', { value: v, selected: v === s.passMark }, `${v * 100}%`)));
  const save = async () => { await setSettings({ apiKey: key.value.trim(), model: model.value, smallModel: small.value, genVia: via.value, passMark: Number(pass.value) }); };
  [key, model, small, via, pass].forEach((el) => el.addEventListener('change', async () => { await save(); toast('Saved'); }));
  const { thisMonth: u } = await getUsage();
  const read = u ? u.input + u.cacheRead + u.cacheWrite : 0;
  const usageLine = u
    ? h('div', { class: 'small muted' }, `This month on this device: ≈ $${u.usd.toFixed(2)} · ${u.calls} requests · ${Math.round(read / 1000).toLocaleString()}k tokens read (${Math.round((u.cacheRead / Math.max(1, read)) * 100)}% from cache) · ${Math.round(u.output / 1000).toLocaleString()}k written`,
      h('div', { class: 'faint', style: { marginTop: '.2rem' } }, Object.entries(u.byLabel).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k} $${v.toFixed(2)}`).join(' · ')))
    : h('div', { class: 'small faint' }, 'No Claude requests this month on this device yet.');

  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'AI generation'),
    h('div', { class: 'card stack' },
      h('div', { class: 'field' }, h('label', null, 'Anthropic API key'), key,
        h('div', { class: 'small faint' }, 'Stored only on this device. Get one at console.anthropic.com → API keys. You pay per use; a short article costs cents, a whole book more.')),
      h('div', { class: 'field' }, h('label', null, 'Model'), model, h('div', { class: 'small faint' }, 'Writes your learning blocks, finds sources, checks calculations.')),
      h('div', { class: 'field' }, h('label', null, 'Model for small tasks'), small, h('div', { class: 'small faint' }, 'Grading answers, Teach-it-back and oral checks, the Mega Story map, finding figures. A cheaper model here saves tokens on these short checks.')),
      h('div', { class: 'field' }, h('label', null, '“Generate with Claude” for Lernziele uses'), via, h('div', { class: 'small faint' }, 'Claude chat: Lumen copies a prompt, you paste it into claude.ai and paste the reply back. Uses your Claude subscription instead of the API.')),
      h('div', { class: 'field' }, h('label', null, 'Usage'), usageLine),
      h('button', { class: 'btn', onclick: async (e) => {
        await save(); e.currentTarget.disabled = true;
        try { await testKey(); toast('Key works ✓', 'good'); } catch (err) { toast(err.message, 'bad'); }
        e.currentTarget.disabled = false;
      } }, 'Test key'))));

  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Learning'),
    h('div', { class: 'card' }, h('div', { class: 'field' }, h('label', null, 'Exam pass mark'), pass))));

  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'App'),
    h('div', { class: 'card stack' },
      installPrompt ? h('button', { class: 'btn primary block', onclick: async () => { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; render(); } }, '⤓ Install Lumen on this device') : h('div', { class: 'small muted' }, 'To install: use your browser’s “Install app” / “Add to Home Screen”. Once installed, everything you’ve added works offline.'),
      h('button', { class: 'btn block', onclick: async () => { await loadDemo(); } }, 'Add demo topic'),
      h('button', { class: 'btn block', onclick: async () => { await loadMathDemo(); } }, 'Add math demo (quadratische Gleichungen)'),
      h('button', { class: 'btn block', onclick: async () => {
        const data = {};
        for (const st of STORES.filter((x) => x !== 'sources' && x !== 'tombstones')) data[st] = await db.all(st);
        data.kv = data.kv.filter((k) => !['settings', 'syncConfig', 'syncState'].includes(k.key)); // never export the API key or sync state
        download(`lumen-backup-${new Date().toISOString().slice(0, 10)}.json`, { format: 'lumen-backup', version: 1, data });
      } }, 'Download backup (progress + topics)'),
      h('button', { class: 'btn block', onclick: () => {
        const inp = h('input', { type: 'file', accept: '.json' });
        inp.addEventListener('change', async () => {
          try {
            const b = JSON.parse(await inp.files[0].text());
            if (b.format !== 'lumen-backup') throw new Error('Not a Lumen backup file.');
            for (const [st, rows] of Object.entries(b.data)) if (STORES.includes(st) && st !== 'tombstones') await db.putMany(st, rows);
            toast('Backup restored', 'good');
          } catch (e) { toast(e.message, 'bad'); }
        });
        inp.click();
      } }, 'Restore backup'),
      h('button', { class: 'btn ghost danger block', onclick: async () => {
        if (!(await confirmDialog('Erase ALL topics, progress and settings on THIS device? This cannot be undone here. (If sync is on, your cloud copy stays — connect sync again to get it back.)'))) return;
        for (const st of STORES) await db.clear(st);
        try { localStorage.removeItem('lumen-sync-auth'); } catch { /* ignore */ }
        toast('This device was erased'); location.hash = '/';
      } }, 'Erase data on this device'))));

  const ver = h('span', null, '…');
  currentVersion().then((v) => { ver.textContent = v.replace(/^lumen-/, ''); });
  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Version'),
    h('div', { class: 'card row spread' },
      h('div', null, h('div', null, 'Installed: ', h('b', null, ver)), h('div', { class: 'small faint' }, 'New versions install automatically; you’ll see an “Update” banner.')),
      h('button', { class: 'btn', onclick: async (e) => {
        const reg = await navigator.serviceWorker?.getRegistration();
        if (!reg) return toast('Offline mode is not installed here (local preview).');
        e.currentTarget.disabled = true;
        try { await reg.update(); toast(reg.installing || reg.waiting ? 'Downloading the new version…' : 'You have the newest version ✓', 'good'); } catch { toast('Could not check — are you online?', 'bad'); }
        e.currentTarget.disabled = false;
      } }, 'Check now'))));

  root.append(h('p', { class: 'small faint center', style: { marginTop: '2rem' } }, 'Lumen · works offline · without sync, your data stays on this device (except text sent to Claude when generating).'));
  return offSync;
}
