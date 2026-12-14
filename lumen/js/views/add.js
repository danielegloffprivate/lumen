// Add material: pick a source plugin, generate with Claude — or import a pack (free route).
import { h, topbar, bar, toast } from '../core/ui.js';
import { listSources } from '../core/registry.js';
import { getSettings, setSettings, saveTopic, progressMap, getActivity } from '../core/store.js';
import { db } from '../core/db.js';
import { computePlan, fmtMin, mergeLzEstimates } from '../matura/plan.js';
import { packToTopic } from '../core/schema.js';
import { buildTopic, CLAUDE_SOURCE } from '../ai/pipeline.js';
import { fetchUrlText } from '../ai/claude.js';
import { GRANULARITY, manualPrompt } from '../ai/prompts.js';
import { go, query } from '../core/router.js';
import { loadMatura, subjectState } from '../matura/model.js';
import { lernzieleFor } from '../data/matura.js';

let running = null; // survives navigation so a long generation isn't lost

/** Minutes per study day the plan currently asks for (null if no plan yet). */
async function dailyEffort() {
  try {
    const { config, subjects } = await loadMatura();
    const plan = await computePlan({ config, subjects, prog: await progressMap(), activity: await getActivity() });
    return plan.ready ? plan.total.perDay : null;
  } catch { return null; }
}

// ?subject=<slot> → material for a Matura subject: aimed at its Lernziele, filed under it.
async function subjectFromQuery() {
  const slot = query().get('subject');
  if (!slot) return null;
  const s = (await loadMatura()).subjects.find((x) => x.slot === slot);
  if (!s) return null;
  return { ...s, lernziele: (await lernzieleFor(s)).lernziele };
}

export default async function addView(root) {
  const subject = await subjectFromQuery();
  root.append(topbar(subject ? `${query().get('ai') === '1' ? 'Blocks by Claude' : 'Add sources'} · ${subject.name}` : 'Add material', { back: subject ? `#/subject/${subject.slot}` : '#/' }));
  if (running) return showRunning(root);
  if (subject && query().get('ai') === '1') return aiView(root, subject);

  const settings = await getSettings();
  const tabs = [...listSources().map((s) => ({ id: s.id, label: s.label })), { id: 'import', label: 'Import pack' }];
  let current = tabs[0].id;
  let source = null;     // the source currently being entered in the panel
  const added = [];      // sources already added to this topic
  let nextId = 1;

  const seg = h('div', { class: 'seg' });
  const panel = h('div', { style: { marginTop: '1rem' } });
  const list = h('div', { class: 'stack' });
  const addBtn = h('button', { class: 'btn block', disabled: true, style: { marginTop: '.75rem' } }, '＋ Add another source');
  const sourcesBox = h('div', null, list, addBtn);
  const options = h('div', { class: 'stack', style: { marginTop: '1.25rem' } });
  const go_ = h('button', { class: 'btn primary block', disabled: true, style: { marginTop: '1.25rem' } }, '✨ Generate learning blocks');

  const ICON = { pdf: '📕', url: '🔗', text: '📝' };
  const refresh = () => {
    list.replaceChildren(...(added.length ? [
      h('div', { class: 'section-title', style: { margin: '1.25rem 0 0' } }, `Sources in this topic (${added.length})`),
      ...added.map((src, i) => h('div', { class: 'card fade-in', style: { padding: '.7rem .9rem' } },
        h('div', { class: 'row' },
          h('span', { class: 'chip accent' }, i + 1),
          h('span', null, ICON[src.kind] || '📄'),
          h('div', { class: 'grow small', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, src.name),
          h('button', { class: 'iconbtn', style: { width: '32px', height: '32px' }, 'aria-label': `Remove ${src.name}`, onclick: () => { added.splice(i, 1); refresh(); } }, '✕')))),
    ] : []));
    addBtn.disabled = !source;
    addBtn.textContent = added.length ? '＋ Add this source too' : '＋ Add this source, then add more';
    const total = added.length + (source ? 1 : 0);
    go_.disabled = total === 0;
    go_.textContent = total > 1 ? `✨ Generate from ${total} sources` : '✨ Generate learning blocks';
  };
  const takePending = () => {
    if (!source) return;
    added.push({ ...source, id: `s${nextId++}` });
    select(current); // fresh, empty input for the next source
  };
  addBtn.addEventListener('click', takePending);

  const sizeSel = h('select', { class: 'input' }, Object.entries(GRANULARITY).map(([k, v]) => h('option', { value: k, selected: k === settings.granularity }, `${v.label} (~${v.minutes} min each)`)));
  const focus = h('input', { class: 'input', placeholder: 'Optional — e.g. “only chapters 3–5” or “exam focuses on dates”' });
  options.append(
    h('div', { class: 'field' }, h('label', null, 'Block size'), sizeSel),
    h('div', { class: 'field' }, h('label', null, 'Focus'), focus),
    settings.apiKey ? null : h('div', { class: 'card small' }, '🔑 Generating uses your Anthropic API key — add it in ', h('a', { href: '#/settings' }, 'Settings'), '. No key? Use ', h('a', { href: '#', onclick: (e) => { e.preventDefault(); select('import'); } }, 'Import pack'), ' with a free Claude chat instead.'));

  function select(id) {
    current = id; source = null;
    seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.id === id));
    panel.replaceChildren();
    const isImport = id === 'import';
    [options, go_, sourcesBox].forEach((el) => el.classList.toggle('hidden', isImport));
    if (isImport) { renderImport(panel, sizeSel.value, subject); return; }
    listSources().find((s) => s.id === id).render(panel, (src) => { source = src; refresh(); });
    refresh();
  }
  tabs.forEach((t) => seg.append(h('button', { 'data-id': t.id, onclick: () => select(t.id) }, t.label)));

  go_.addEventListener('click', async () => {
    if (source) takePending(); // whatever is still in the input counts too
    if (!added.length) return;
    await setSettings({ granularity: sizeSel.value });
    start(root, added.splice(0), { granularity: sizeSel.value, focus: focus.value.trim(), subject });
  });

  root.append(
    h('p', { class: 'small muted', style: { margin: '-.5rem 0 1rem' } }, subject
      ? `Add your material for ${subject.name} — textbook chapters, scripts, documentaries, articles. Lumen builds learning blocks aimed at the ${subject.lernziele.length} official Lernziele and records which ones each block teaches.`
      : 'Add one or more sources — e.g. a book chapter, a documentary transcript and an article on the same subject. They become one topic, and each block links to the sources it draws on.'),
    seg, panel, sourcesBox, options, go_);
  select(current);
}

const AI_MAX = 12; // Lernziele per run: keeps a run quick and cheap

// No material for some Lernziele: Claude writes the blocks from established knowledge. Always labelled 🤖.
async function aiView(root, subject) {
  const settings = await getSettings();
  const st = await subjectState(subject);
  const open = st.items.filter((x) => x.status !== 'covered');
  if (!open.length) {
    root.append(h('div', { class: 'card center' }, h('div', { style: { fontSize: '2rem' } }, '🎉'), h('p', null, `Every Lernziel of ${subject.name} is covered already.`), h('a', { class: 'btn', href: `#/subject/${subject.slot}` }, 'Back to subject')));
    return;
  }
  const areas = [...new Set(open.map((x) => x.area))];
  let area = areas.includes(query().get('area')) ? query().get('area') : areas[0];
  let chosen = new Set();
  const pick = () => { chosen = new Set(open.filter((x) => x.area === area).slice(0, AI_MAX).map((x) => x.id)); };
  pick();

  const seg = h('div', { class: 'pills' });
  const list = h('div', { class: 'stack', style: { gap: '.4rem' } });
  const count = h('div', { class: 'small muted' });
  const sizeSel = h('select', { class: 'input' }, Object.entries(GRANULARITY).map(([k, v]) => h('option', { value: k, selected: k === settings.granularity }, `${v.label} (~${v.minutes} min each)`)));
  const goBtn = h('button', { class: 'btn primary block', style: { minHeight: '56px' } });
  const selected = () => open.filter((x) => chosen.has(x.id));

  const paint = () => {
    seg.replaceChildren(...areas.map((a) => h('button', { class: `pill ${a === area ? 'on' : ''}`, onclick: () => { area = a; pick(); paint(); } }, `${a} (${open.filter((x) => x.area === a).length})`)));
    list.replaceChildren(...open.filter((x) => x.area === area).map((lz) => {
      const box = h('input', { type: 'checkbox', checked: chosen.has(lz.id), onchange: () => {
        if (box.checked && chosen.size >= AI_MAX) { box.checked = false; return toast(`At most ${AI_MAX} per run — do the rest in the next run.`); }
        if (box.checked) chosen.add(lz.id); else chosen.delete(lz.id);
        paint();
      } });
      return h('label', { class: 'card row', style: { padding: '.6rem .8rem', alignItems: 'flex-start', cursor: 'pointer', margin: 0 } }, box,
        h('span', { class: 'small grow' }, lz.text, lz.status === 'partial' ? h('span', { class: 'chip warn', style: { marginLeft: '.4rem' } }, 'partly covered') : null));
    }));
    count.textContent = `${chosen.size} Lernziele selected (max ${AI_MAX} per run).`;
    goBtn.disabled = !chosen.size;
    goBtn.textContent = `🤖 Write blocks for ${chosen.size} Lernziele`;
  };
  goBtn.addEventListener('click', async () => {
    if (!settings.apiKey) return toast('This needs your API key (Settings) — or use the free route below.', 'bad');
    await setSettings({ granularity: sizeSel.value });
    start(root, [], { granularity: sizeSel.value, focus: '', subject: { ...subject, lernziele: selected() }, aiOnly: true });
  });

  const freePanel = h('div');
  root.append(
    h('div', { class: 'card hero stack' },
      h('div', { class: 'row', style: { gap: '.6rem' } }, h('span', { style: { fontSize: '1.8rem' } }, '🤖'), h('h2', null, 'Let Claude write the blocks')),
      h('p', { class: 'small', style: { margin: 0 } }, `You have no material yet for ${open.length} Lernziele of ${subject.name}. Claude can write learning blocks for them from established textbook knowledge — with story, minigames and exam, like your other blocks.`),
      h('div', { class: 'feedback', style: { margin: 0 } }, h('b', null, 'Clearly labelled'), `These blocks are marked “🤖 Written by Claude” everywhere. They are not from your textbook, and Claude can make mistakes — if a fact surprises you, check it in your textbook or ask your teacher. Your own material always takes priority.`)),
    h('div', { class: 'section-title' }, 'Which Lernziele?'), seg, list, count,
    h('div', { class: 'field', style: { marginTop: '1rem' } }, h('label', null, 'Block size'), sizeSel),
    goBtn,
    settings.apiKey ? null : h('div', { class: 'small faint', style: { marginTop: '.5rem' } }, '🔑 Needs your Anthropic API key — add it in ', h('a', { href: '#/settings' }, 'Settings'), '.'),
    h('details', { class: 'card', style: { marginTop: '1rem' } },
      h('summary', null, '🆓 No API key? Use a Claude chat'),
      h('ol', { class: 'small muted', style: { paddingLeft: '1.2rem' } },
        h('li', null, 'Copy the prompt and paste it into a chat at claude.ai.'),
        h('li', null, 'Paste the JSON Claude replies with below. The blocks are labelled 🤖 too.')),
      h('button', { class: 'btn block', onclick: async () => {
        try { await navigator.clipboard.writeText(manualPrompt(sizeSel.value, { ...subject, lernziele: selected() }, true)); toast('Prompt copied', 'good'); } catch { toast('Could not access clipboard', 'bad'); }
      } }, '📋 Copy prompt'),
      freePanel));
  renderImport(freePanel, sizeSel.value, subject, true);
  paint();
}

function start(root, sources, opts) {
  const ctrl = new AbortController();
  running = { log: [], progress: 0, done: null, error: null, ctrl, listeners: new Set() };
  const emit = () => running?.listeners.forEach((fn) => fn());
  const step = (m) => { running.log.push(m); emit(); };

  (async () => {
    try {
      const ready = [];
      for (const s of sources) {
        let src = s;
        if (src.needsFetch) {
          step(`Fetching ${src.url}…`);
          const page = await fetchUrlText(src.url, { signal: ctrl.signal, onStep: step });
          src = { id: s.id, kind: 'url', name: page.title || src.url, url: src.url, text: page.text };
          step(`Got ${page.text.split(/\s+/).length.toLocaleString()} words from “${src.name}”.`);
        }
        if (src.text && !src.blob && !src.url) src.blob = new Blob([src.text], { type: 'text/plain' });
        ready.push(src);
      }
      const before = await dailyEffort();
      const { topic, blocks, media, lernzielEstimates, failed } = await buildTopic(ready, {
        ...opts, signal: ctrl.signal, onStep: step,
        onProgress: (p) => { running.progress = p; emit(); },
      });
      // Keep the original files on the device so every source opens offline.
      const files = ready.filter((s) => s.blob && !s.url).map((s) => ({ sourceId: s.id, blob: s.blob, name: s.name, type: s.blob.type || (s.pdfBase64 ? 'application/pdf' : 'text/plain') }));
      topic.sources.forEach((ts) => { ts.hasFile = files.some((f) => f.sourceId === ts.id); });
      if (media.length) await db.putMany('media', media);
      await saveTopic(topic, blocks, files);
      if (opts.subject) await mergeLzEstimates(opts.subject.slot, lernzielEstimates);
      const after = await dailyEffort();
      running.done = { topic, failed, effort: before != null && after != null ? { before, after } : null, figures: media.length };
      step(`Done — ${blocks.length} blocks${media.length ? ` and ${media.length} figures` : ''} saved. They now work offline.`);
    } catch (e) {
      running.error = ctrl.signal.aborted ? 'Cancelled.' : e.message;
    }
    emit();
  })();
  showRunning(root);
}

function showRunning(root) {
  const r = running;
  const log = h('div', { class: 'log' });
  const status = h('div', { class: 'row' });
  const prog = h('div');
  const actions = h('div', { class: 'stack' });
  const card = h('div', { class: 'card stack fade-in' }, status, prog, log, actions);
  root.append(card);

  const paint = () => {
    if (!root.isConnected) { r.listeners.delete(paint); return; }
    prog.replaceChildren(bar(r.progress));
    log.replaceChildren(...r.log.map((m) => h('div', null, m)));
    log.scrollTop = log.scrollHeight;
    if (r.done) {
      status.replaceChildren(h('div', { style: { fontSize: '1.4rem' } }, '✅'), h('h2', null, r.done.topic.title));
      const ef = r.done.effort;
      actions.replaceChildren(...[
        ef ? h('div', { class: 'card hero stack' },
          h('div', { class: 'section-title', style: { margin: 0 } }, 'Your study plan was updated'),
          h('div', { style: { fontSize: '1.25rem', fontWeight: 700 } }, `${fmtMin(ef.before)} → ${fmtMin(ef.after)} per study day`),
          h('div', { class: 'small muted' }, Math.round(ef.after) > Math.round(ef.before)
            ? 'This material turned out to be more (or harder) than the rough estimate — the plan now counts it with its real difficulty and size.'
            : Math.round(ef.after) < Math.round(ef.before) ? 'Less than estimated — your daily load went down.' : 'About what the plan expected.'),
          h('a', { class: 'small', href: '#/plan', onclick: () => { running = null; } }, 'See the full plan →')) : null,
        r.done.failed.length ? h('div', { class: 'small', style: { color: 'var(--warn)' } }, `${r.done.failed.length} block(s) failed and were skipped.`) : null,
        h('button', { class: 'btn primary block', onclick: () => { running = null; go(r.done.topic.subjectId ? `/subject/${r.done.topic.subjectId}` : `/topic/${r.done.topic.id}`); } }, r.done.topic.subjectId ? 'Back to subject' : 'Open topic'),
      ].filter(Boolean));
    } else if (r.error) {
      status.replaceChildren(h('div', { style: { fontSize: '1.4rem' } }, '⚠️'), h('h2', null, 'Generation stopped'));
      actions.replaceChildren(h('div', { class: 'feedback bad' }, r.error), h('button', { class: 'btn block', onclick: () => { running = null; go(`/add?t=${Date.now()}`); } }, 'Back'));
    } else {
      status.replaceChildren(h('div', { class: 'spinner' }), h('div', null, h('h2', null, 'Building your learning blocks'), h('div', { class: 'small muted' }, 'A book can take several minutes. You can leave this screen — it keeps running while the app is open.')));
      actions.replaceChildren(h('button', { class: 'btn ghost danger block', onclick: () => r.ctrl.abort() }, 'Cancel'));
    }
  };
  r.listeners.add(paint);
  paint();
}

function renderImport(panel, granularity, subject, aiOnly = false) {
  const area = h('textarea', { class: 'input', placeholder: 'Paste the JSON pack here…' });
  const fileIn = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden' });
  fileIn.addEventListener('change', async () => { area.value = await fileIn.files[0].text(); });

  const doImport = async () => {
    try {
      const raw = area.value.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
      const { topic, blocks } = packToTopic(JSON.parse(raw));
      if (aiOnly) {
        topic.aiAuthored = true;
        topic.sources = [{ ...CLAUDE_SOURCE }];
        blocks.forEach((b) => { b.aiAuthored = true; b.sources = [{ source: 0, location: '' }]; });
      }
      if (subject) {
        topic.subjectId = subject.slot;
        const known = new Set(subject.lernziele.map((x) => x.id));
        blocks.forEach((b) => { b.lernziele = b.lernziele.filter((x) => known.has(x)); });
      }
      await saveTopic(topic, blocks);
      toast(`Imported ${blocks.length} blocks`, 'good');
      go(`/topic/${topic.id}`);
    } catch (e) { toast(e instanceof SyntaxError ? 'That is not valid JSON — copy the whole code block.' : e.message, 'bad'); }
  };

  panel.append(h('div', { class: 'stack' },
    h('details', { class: 'card' },
      h('summary', null, '🆓 No API key? Use a Claude chat (free)'),
      h('ol', { class: 'small muted', style: { paddingLeft: '1.2rem', margin: 0 } },
        h('li', null, 'Copy the prompt below.'),
        h('li', null, 'Open a chat at claude.ai, paste it, then attach or paste your material — several sources are fine.'),
        h('li', null, 'Copy the JSON Claude replies with and paste it here.')),
      h('button', { class: 'btn block', style: { marginTop: '.8rem' }, onclick: async () => {
        try { await navigator.clipboard.writeText(manualPrompt(granularity, subject)); toast('Prompt copied', 'good'); } catch { toast('Could not access clipboard', 'bad'); }
      } }, '📋 Copy prompt'),
      h('div', { class: 'small faint', style: { marginTop: '.5rem' } }, 'Tip: for a whole book, do one chapter per chat and import each as its own pack.')),
    area,
    h('div', { class: 'btn-row' },
      h('button', { class: 'btn', onclick: () => fileIn.click() }, 'Open .json file'),
      h('button', { class: 'btn primary', onclick: doImport }, 'Import')),
    fileIn));
}
