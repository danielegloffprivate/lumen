import { h, toast, confirmDialog } from '../core/ui.js';
import { getSettings, setSettings, MODELS } from '../core/store.js';
import { db, STORES, keyOf, isReadyMade } from '../core/db.js';
import { packStore, onPackStore, storeAllPacks } from '../matura/readymade.js';
import { mergeRecord } from '../sync/merge.js';
import { clearProgress } from '../matura/journeys.js';
import { testKey } from '../ai/claude.js';
import { getUsage } from '../core/usage.js';
import { download } from './common.js';
import { loadDemo, loadMathDemo } from './knowledge.js';
import { render } from '../core/router.js';
import { currentVersion } from '../core/update.js';

let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; });

/** Settings, rendered into the Profile screen. */
export async function settingsPanel(root) {
  const s = await getSettings();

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
    h('div', { class: 'card' }, h('div', { class: 'field' }, h('label', null, 'Exam pass mark'), pass)),
    h('div', { class: 'card stack', style: { marginTop: '.6rem' } },
      h('div', { class: 'small muted' }, 'Deletes the progress of the journey you are playing for good. To start again and keep it, use “Start new journey” on the Matura tab. Other saves, subjects, dates and settings stay.'),
      h('button', { class: 'btn ghost danger block', onclick: async () => {
        if (!(await confirmDialog('Delete the progress of this journey?\n\nThis cannot be undone. If sync is on, it is deleted on your other devices too.', { ok: 'Delete', hold: true }))) return;
        await clearProgress();
        toast('Progress deleted. You start from zero.', 'good');
        render();
      } }, 'Delete my progress'))));

  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'App'),
    h('div', { class: 'card stack' },
      offlineLine(),
      installPrompt ? h('button', { class: 'btn primary block', onclick: async () => { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; render(); } }, 'Install Lumen on this device') : h('div', { class: 'small muted' }, 'To install: use your browser’s “Install app” / “Add to Home Screen”. Once installed, everything you’ve added works offline.'),
      h('button', { class: 'btn block', onclick: async () => { await loadDemo(); } }, 'Add demo topic'),
      h('button', { class: 'btn block', onclick: async () => { await loadMathDemo(); } }, 'Add the math demo'),
      h('button', { class: 'btn block', onclick: async () => {
        const data = {};
        for (const st of STORES.filter((x) => x !== 'sources' && x !== 'tombstones')) data[st] = await db.all(st);
        data.kv = data.kv.filter((k) => !['settings', 'syncConfig', 'syncState'].includes(k.key)); // never export the API key or sync state
        // Ready-made packs are rebuilt from the app's own files; your progress on them is in 'progress'.
        data.topics = data.topics.filter((t) => !isReadyMade(t.id));
        data.blocks = data.blocks.filter((b) => !isReadyMade(b.id));
        // Figures: a Blob doesn't survive JSON — store it as a data URL.
        data.media = await Promise.all(data.media.map(async (m) => (m.blob instanceof Blob ? { ...m, blob: undefined, blobData: await blobToDataUrl(m.blob) } : { ...m, blob: undefined })));
        download(`lumen-backup-${new Date().toISOString().slice(0, 10)}.json`, { format: 'lumen-backup', version: 2, data });
      } }, 'Download a backup'),
      h('button', { class: 'btn block', onclick: () => {
        const inp = h('input', { type: 'file', accept: '.json' });
        inp.addEventListener('change', async () => {
          try {
            const b = JSON.parse(await inp.files[0].text());
            if (b.format !== 'lumen-backup') throw new Error('Not a Lumen backup file.');
            const n = await restoreBackup(b.data);
            toast(n ? `Backup restored (${n} record${n > 1 ? 's' : ''} updated)` : 'Nothing to restore — this device is already up to date', 'good');
          } catch (e) { toast(e.message, 'bad'); }
        });
        inp.click();
      } }, 'Restore backup'),
      h('button', { class: 'btn ghost danger block', onclick: async () => {
        if (!(await confirmDialog('Erase ALL topics, progress and settings on THIS device?\n\nThis cannot be undone here. (If sync is on, your cloud copy stays — connect sync again to get it back.)', { ok: 'Erase', hold: true }))) return;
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
}

const blobToDataUrl = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
const dataUrlToBlob = async (url) => (await fetch(url)).blob();

/**
 * Restore a backup WITHOUT winding anything back: each record is combined with the one on this device
 * the same way sync combines two devices (progress keeps the best of both; otherwise the newer edit wins).
 * Only records that actually change are written. Returns how many changed.
 */
export async function restoreBackup(data) {
  let n = 0;
  for (const [st, rows] of Object.entries(data || {})) {
    if (!STORES.includes(st) || st === 'tombstones' || !Array.isArray(rows)) continue;
    const out = [];
    for (let row of rows) {
      const key = keyOf(st, row);
      if (key == null || ((st === 'topics' || st === 'blocks') && isReadyMade(key))) continue;
      if (st === 'kv' && ['settings', 'syncConfig', 'syncState'].includes(key)) continue;
      if (st === 'media') {
        const { blobData, ...rest } = row;
        row = rest;
        if (blobData) row.blob = await dataUrlToBlob(blobData);
        else delete row.blob; // old backups stored figures as {} — useless
        if (!(row.blob instanceof Blob)) continue;
      }
      const local = await db.get(st, key);
      const merged = local ? mergeRecord(st, local, { ...row, _mtime: row._mtime || 0 }) : row;
      if (local && JSON.stringify(strip(merged)) === JSON.stringify(strip(local))) continue;
      const { _dirty, _mtime, ...clean } = merged;
      out.push(clean);
    }
    if (out.length) { await db.putMany(st, out); n += out.length; }
  }
  return n;
}
const strip = (r) => { const { _dirty, _mtime, blob, ...rest } = r || {}; return rest; };

// What's stored on this device: your data (IndexedDB) + every ready-made pack (storeAllPacks).
function offlineLine() {
  const el = h('div', { class: 'small muted' }, '…');
  const show = async () => {
    const st = packStore();
    let used = '';
    try { const e = await navigator.storage?.estimate?.(); if (e?.usage) used = ` · ${Math.round(e.usage / 1e6)} MB used`; } catch { /* ignore */ }
    let persisted = false;
    try { persisted = await navigator.storage?.persisted?.(); } catch { /* ignore */ }
    const packs = !st.total ? 'the ready-made packs (checking…)'
      : st.stored >= st.total ? `all ${st.total} ready-made packs ✓`
        : st.running ? `the ready-made packs (storing… ${st.stored}/${st.total})`
          : `${st.stored} of ${st.total} ready-made packs (the rest follow when you’re online)`;
    el.textContent = `Stored on this device: everything you add, your progress and ${packs}${used}. Lumen works without internet — only Claude (generating) and sync need a connection.${persisted ? '' : ' Your browser may clear stored data when space runs low; installing the app protects it.'}`;
  };
  show();
  const off = onPackStore(() => { if (!el.isConnected) return off(); show(); });
  storeAllPacks();
  return el;
}
