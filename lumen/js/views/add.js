// Add material: pick one or more sources, then let Claude make blocks from them, with an API key or in a free chat.
// Everything entered is kept as a draft until the blocks are saved, so no error, "back" or closed app loses it.
import { icon } from '../core/icons.js';
import { h, topbar, bar, toast, copyButton, field, fold } from '../core/ui.js';
import { listSources } from '../core/registry.js';
import { getSettings, setSettings, saveTopic, progressMap, getActivity } from '../core/store.js';
import { saveDraft, loadDraft, clearDraft } from '../core/drafts.js';
import { db } from '../core/db.js';
import { computePlan, fmtMin, mergeLzEstimates } from '../matura/plan.js';
import { packToTopic } from '../core/schema.js';
import { buildTopic } from '../ai/pipeline.js';
import { fetchUrlText, friendlyError } from '../ai/claude.js';
import { GRANULARITY, manualPrompt } from '../ai/prompts.js';
import { withFileData, readReply } from '../sources/index.js';
import { go, query, render } from '../core/router.js';
import { loadMatura } from '../matura/model.js';
import { lernzieleFor } from '../data/matura.js';

let running = null; // survives navigation so a long generation isn't lost
const ICON = { pdf: 'file', image: 'file', url: 'link', text: 'text' };
const CHAT = 'chat'; // the tab for the free way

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

/** What is half-finished on this page: `typed` changes with every key, `files` only when a source comes or goes. */
async function openDraft(place) {
  const names = { typed: `add:${place}`, files: `add-files:${place}` };
  const typed = { tab: null, url: '', text: null, focus: '', reply: '', ...(await loadDraft(names.typed)) };
  const files = { sources: [], file: null, ...(await loadDraft(names.files)) };
  let timer = 0;
  const flush = () => { clearTimeout(timer); timer = 0; return saveDraft(names.typed, typed); };
  // Kept in memory always; without storage it still works until the page is closed.
  return {
    typed, files,
    save() { clearTimeout(timer); timer = setTimeout(() => flush().catch(() => {}), 400); },
    flush: () => (timer ? flush().catch(() => {}) : null),
    saveFiles: () => saveDraft(names.files, files).catch(() => toast('This file could not be kept for later. The storage of this device may be full.', 'bad')),
    async clear() { clearTimeout(timer); timer = 0; await Promise.all([clearDraft(names.typed), clearDraft(names.files)]); },
  };
}

export default async function addView(root) {
  const subject = await subjectFromQuery();
  root.append(topbar(subject ? ['Add material: ', h('span', { lang: 'de' }, subject.name)] : 'Add material', { back: subject ? `#/subject/${subject.slot}` : '#/knowledge' }));
  if (running) return showRunning(root);

  const [settings, draft] = await Promise.all([getSettings(), openDraft(subject?.slot || 'free')]);
  const { typed, files } = draft;
  const tabs = [...listSources().map((s) => ({ id: s.id, label: s.label })), { id: CHAT, label: 'Free chat' }];
  let current = null;
  let source = null; // the source in the open tab, not yet in the list

  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'How to add material' });
  const panel = h('div', { class: 'add-panel' });
  const list = h('div', { class: 'stack' });
  const more = h('button', { class: 'btn ghost block', hidden: true, onclick: () => { take(); select(current); } }, icon('plus', 18), 'Add another source to this topic');
  const makeBtn = h('button', { class: 'btn primary block' });
  const say = h('p', { class: 'say-error', role: 'alert' });

  const size = h('select', { class: 'input' }, Object.entries(GRANULARITY).map(([k, v]) =>
    h('option', { value: k, selected: k === (typed.granularity || settings.granularity) }, `${v.label} (about ${v.minutes} min each)`)));
  size.addEventListener('change', () => { typed.granularity = size.value; draft.save(); });
  const focus = h('input', { class: 'input', value: typed.focus, autocomplete: 'off' });
  focus.addEventListener('input', () => { typed.focus = focus.value; draft.save(); });

  const make = h('div', { class: 'stack' }, list, more, settings.apiKey ? [makeBtn, say] : withoutKey());
  const options = fold('Options', { open: !!typed.focus }, h('div', { class: 'stack' },
    field('Size of the blocks', size), field('Focus (optional)', focus, { hint: 'For example: only chapters 3 to 5' })));

  function withoutKey() {
    return h('div', { class: 'card stack' }, h('h2', null, 'Claude makes the blocks'),
      h('p', { class: 'small muted' }, 'The free way takes a claude.ai chat and some copying. With an API key it runs by itself and costs a little. What you entered here stays.'),
      h('div', { class: 'btn-row' },
        h('a', { class: 'btn', href: '#/settings?open=claude', onclick: draft.flush }, 'Add an API key'),
        h('button', { class: 'btn primary', onclick: () => { take(); select(CHAT); } }, 'Use a free chat')));
  }

  const paint = () => {
    list.replaceChildren(...(files.sources.length ? [
      h('h2', null, 'In this topic'),
      ...files.sources.map((src, i) => h('div', { class: 'card row source-row' }, h('span', { class: 'faint' }, icon(ICON[src.kind] || 'file', 18)),
        h('div', { class: 'grow' }, src.name),
        h('button', { class: 'iconbtn', 'aria-label': `Remove ${src.name}`, onclick: () => { files.sources.splice(i, 1); draft.saveFiles(); paint(); } }, icon('close', 20)))),
    ] : []));
    more.hidden = !source;
    const total = files.sources.length + (source ? 1 : 0);
    makeBtn.disabled = !total;
    makeBtn.textContent = total > 1 ? `Make blocks from ${total} sources` : 'Make blocks';
  };
  /** The source in the open tab moves into the list, and its tab is empty again. */
  function take() {
    if (!source) return;
    files.sources.push({ ...source, id: `s${1 + Math.max(0, ...files.sources.map((s) => +s.id.slice(1) || 0))}` });
    if (current === 'file') files.file = null; else typed[current] = current === 'url' ? '' : null;
    source = null;
    draft.saveFiles(); draft.save();
  }

  function select(id) {
    current = id; source = null;
    typed.tab = id; draft.save();
    seg.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b.dataset.id === id); b.setAttribute('aria-pressed', String(b.dataset.id === id)); });
    panel.replaceChildren();
    say.textContent = '';
    [make, options].forEach((el) => el.classList.toggle('hidden', id === CHAT));
    if (id === CHAT) return renderChat(panel, { subject, draft, size, settings });
    listSources().find((s) => s.id === id).render(panel, (src) => {
      source = src;
      if (id === 'file' && files.file !== src) { files.file = src; draft.saveFiles(); }
      paint();
    }, { value: id === 'file' ? files.file : typed[id], onInput: (v) => { typed[id] = v; draft.save(); } });
    paint();
  }
  tabs.forEach((t) => seg.append(h('button', { 'data-id': t.id, onclick: () => select(t.id) }, t.label)));

  makeBtn.addEventListener('click', async () => {
    say.textContent = '';
    if (!navigator.onLine) { say.textContent = 'You are offline. Everything stays here until you are connected.'; return; }
    take();
    if (!files.sources.length) return;
    await setSettings({ granularity: size.value });
    await draft.flush();
    start([...files.sources], { granularity: size.value, focus: focus.value.trim(), subject }, draft);
    render();
    window.scrollTo(0, 0);
  });

  root.append(h('p', { class: 'small muted' }, subject
    ? `Lumen makes blocks from your chapters, scripts or articles, aimed at the ${subject.lernziele.length} official Lernziele.`
    : 'A chapter, a transcript, an article: Lumen makes one topic from it.'),
  seg, panel, make, options);
  select(tabs.some((t) => t.id === typed.tab) ? typed.tab : tabs[0].id);
  return draft.flush;
}

/* ---------------- making the blocks ---------------- */
function start(sources, opts, draft) {
  const ctrl = new AbortController();
  const job = { now: 'Starting…', log: [], progress: 0, done: null, error: null, ctrl, listeners: new Set(), again: () => start(sources, opts, draft) };
  running = job;
  const emit = () => job.listeners.forEach((fn) => fn());
  const step = (m) => { job.now = m.replace(/^\s*[↳✓✗]\s*/, ''); job.log.push(m.trim()); emit(); };

  (async () => {
    try {
      const ready = [];
      for (const s of sources) {
        let src = await withFileData(s);
        if (src.needsFetch) {
          step(`Reading ${src.url}…`);
          const page = await fetchUrlText(src.url, { signal: ctrl.signal, onStep: step });
          src = { id: s.id, kind: 'url', name: page.title || src.url, url: src.url, text: page.text };
        }
        if (src.text && !src.blob && !src.url) src.blob = new Blob([src.text], { type: 'text/plain' });
        ready.push(src);
      }
      const before = await dailyEffort();
      const { topic, blocks, media, lernzielEstimates, failed } = await buildTopic(ready, {
        ...opts, signal: ctrl.signal, onStep: step,
        onProgress: (p) => { job.progress = p; emit(); },
      });
      // Keep the original files on the device so every source opens offline.
      const files = ready.filter((s) => s.blob && !s.url).map((s) => ({ sourceId: s.id, blob: s.blob, name: s.name, type: s.blob.type || (s.pdfBase64 ? 'application/pdf' : 'text/plain') }));
      topic.sources.forEach((ts) => { ts.hasFile = files.some((f) => f.sourceId === ts.id); });
      if (media.length) await db.putMany('media', media);
      await saveTopic(topic, blocks, files);
      await draft.clear(); // only now: until here "back" brings everything back
      if (opts.subject) await mergeLzEstimates(opts.subject.slot, lernzielEstimates);
      const after = await dailyEffort();
      job.done = { topic, failed, blocks: blocks.length, figures: media.length, effort: before != null && after != null ? { before, after } : null };
    } catch (e) {
      job.error = ctrl.signal.aborted ? 'You stopped it.' : friendlyError(e).message;
    }
    emit();
  })();
}

function showRunning(root) {
  const r = running;
  const leave = () => { running = null; };
  const title = h('h2');
  const now = h('p', { class: 'small muted', role: 'status' });
  const meter = h('div', { role: 'progressbar', 'aria-label': 'Making the blocks', 'aria-valuemin': 0, 'aria-valuemax': 100 });
  const log = h('div', { class: 'log' });
  const details = fold('Details', {}, log);
  const actions = h('div', { class: 'stack' });
  root.append(h('div', { class: 'card stack' }, title, meter, now, actions), details);

  let state = null;
  const paint = () => {
    if (!root.isConnected) { r.listeners.delete(paint); return; }
    meter.replaceChildren(bar(r.progress));
    meter.setAttribute('aria-valuenow', String(Math.round(r.progress * 100)));
    log.replaceChildren(...r.log.map((m) => h('div', null, m)));
    log.scrollTop = log.scrollHeight;
    const next = r.done ? 'done' : r.error ? 'error' : 'busy';
    if (next === 'busy') now.textContent = r.now;
    if (next === state) return; // the buttons stay the same while only the text moves
    state = next;
    meter.hidden = next !== 'busy';
    if (r.done) {
      const { topic, failed, blocks, figures, effort } = r.done;
      const change = effort ? Math.round(effort.after) - Math.round(effort.before) : 0;
      title.replaceChildren(topic.title);
      now.textContent = `${blocks} block${blocks === 1 ? '' : 's'}${figures ? ` and ${figures} picture${figures === 1 ? '' : 's'}` : ''} saved. They work offline.`;
      actions.replaceChildren(...[
        failed.length ? h('p', { class: 'small' }, `${failed.length === 1 ? 'One block' : `${failed.length} blocks`} could not be made: ${failed.join(', ')}.`) : null,
        change ? h('p', { class: 'small muted' }, `Your study plan counts the new topic: ${fmtMin(effort.after)} per study day (${fmtMin(effort.before)} before). `, h('a', { href: '#/plan', onclick: leave }, 'Study plan')) : null,
        h('button', { class: 'btn primary block', onclick: () => { leave(); go(`/topic/${topic.id}`); } }, 'Open the topic'),
        topic.subjectId ? h('button', { class: 'btn ghost block', onclick: () => { leave(); go(`/subject/${topic.subjectId}`); } }, 'Back to the subject') : null,
      ].filter(Boolean));
    } else if (r.error) {
      title.textContent = 'No blocks were made';
      now.textContent = 'Your material is still here.';
      actions.replaceChildren(h('p', { class: 'say-error', role: 'alert' }, r.error),
        h('button', { class: 'btn primary block', onclick: () => { r.again(); render(); } }, 'Try again'),
        h('button', { class: 'btn block', onclick: () => { leave(); render(); } }, 'Back to my material'));
    } else {
      title.textContent = 'Making your blocks';
      actions.replaceChildren(h('p', { class: 'small muted' }, 'A chapter takes a few minutes, a book longer. You can use Lumen meanwhile, but keep it open.'),
        h('button', { class: 'btn ghost block', onclick: () => r.ctrl.abort() }, 'Stop'));
    }
  };
  r.listeners.add(paint);
  paint();
}

/* ---------------- the free way ---------------- */
function renderChat(panel, { subject, draft, size }) {
  const { typed, files } = draft;
  // What was already entered goes along: texts and links in the prompt, files have to be attached in the chat.
  const texts = [...files.sources, typed.text?.text?.trim() ? { kind: 'text', name: typed.text.title || 'Pasted text', text: typed.text.text } : null].filter((s) => s?.text);
  const links = [...files.sources.filter((s) => s.url).map((s) => s.url), typed.url?.trim()].filter(Boolean);
  const attach = [...files.sources, files.file].filter((s) => s?.blob && !s.text).map((s) => s.name);
  const prompt = () => [
    manualPrompt(size.value, subject),
    typed.focus?.trim() ? `Focus: ${typed.focus.trim()}` : '',
    ...links.map((u) => `Read this page: ${u}`),
    ...texts.map((s) => `--- ${s.name} ---\n${s.text}`),
  ].filter(Boolean).join('\n\n');
  const along = [texts.length ? 'your text' : '', links.length ? `your link${links.length > 1 ? 's' : ''}` : ''].filter(Boolean).join(' and ');

  const area = h('textarea', { class: 'input', placeholder: 'Paste the whole reply here' });
  area.value = typed.reply;
  area.addEventListener('input', () => { typed.reply = area.value; draft.save(); });
  const box = field('Claude’s reply', area);
  const file = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden', 'aria-label': 'Topic file' });
  file.addEventListener('change', async () => {
    if (!file.files[0]) return;
    area.value = await file.files[0].text();
    typed.reply = area.value; draft.save();
    add();
  });

  let adding = false; // a double tap must not make the topic twice
  async function add() {
    if (adding) return;
    adding = true;
    try {
      const { topic, blocks } = packToTopic(readReply(area.value));
      if (subject) {
        topic.subjectId = subject.slot;
        const known = new Set(subject.lernziele.map((x) => x.id));
        blocks.forEach((b) => { b.lernziele = b.lernziele.filter((x) => known.has(x)); });
      }
      await saveTopic(topic, blocks);
      await draft.clear();
      toast(`“${topic.title}” added with ${blocks.length} block${blocks.length === 1 ? '' : 's'}`, 'good');
      go(`/topic/${topic.id}`);
    } catch (e) { box.error(friendlyError(e).message); adding = false; }
  }

  panel.append(h('div', { class: 'stack' },
    h('ol', { class: 'plain-steps' },
      h('li', null, along ? `Copy the prompt. It already contains ${along}.` : 'Copy the prompt.'),
      h('li', null, 'Paste it into a new chat on claude.ai', attach.length ? ` and attach ${attach.join(', ')}.` : along ? '.' : ' and add your material there: a file, a photo or text.'),
      h('li', null, 'Copy the whole reply and paste it here.')),
    h('div', { class: 'btn-row' }, copyButton('Copy prompt', prompt, 'Prompt copied'),
      h('a', { class: 'btn', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener' }, 'Open claude.ai')),
    box,
    h('button', { class: 'btn primary block', onclick: add }, 'Make the topic'),
    h('p', { class: 'small muted' }, 'For a book, use one chapter per chat.'),
    h('button', { class: 'btn ghost block', onclick: () => file.click() }, 'Open a saved topic file (.json)'), file));
}
