// One Matura subject: Material (your sources → blocks), Lernziele (coverage), Probeprüfung (trial exams).
import { icon } from '../core/icons.js';
import { h, topbar, bar, toast, confirmDialog, uid } from '../core/ui.js';
import { getSettings, setCoverage, getTrials, saveTrial, deleteTrial, progressMap, blockPct, blockDone, getBlocks, getAiSources, setAiMaster, restoreAiSlot, setAiLz, aiOn, isFound } from '../core/store.js';
import { foundBySubject, queueLernziele, cancelJob, clearError, jobOf, onJobs, importChatPack, subjectLanguage } from '../matura/autosource.js';
import { readyFor, ensureReady, wantedLernziele, onReady, readyState } from '../matura/readymade.js';
import { chatSourcesPrompt } from '../ai/prompts.js';
import { lernzielEstimate } from '../core/usage.js';
import { listSources } from '../core/registry.js';
import { db } from '../core/db.js';
import { loadMatura, subjectState, normalizeTrial, swissGrade, topicBlocks } from '../matura/model.js';
import { checkCoverage, extractTrial, manualTrialPrompt } from '../matura/ai.js';
import { OFFICIAL } from '../data/matura.js';
import { go, query, render } from '../core/router.js';

const TABS = [['material', 'Material'], ['lernziele', 'Lernziele'], ['trial', 'Probeprüfung']];
const STATUS = {
  covered: { icon: '✓', color: 'var(--good)', label: 'Covered' },
  partial: { icon: '◐', color: 'var(--warn)', label: 'Partly covered' },
  missing: { icon: '○', color: 'var(--faint)', label: 'Not covered' },
};

export default async function subjectView(root, { slot }) {
  const { subjects } = await loadMatura();
  const subject = subjects.find((s) => s.slot === slot);
  if (!subject) return go('/');
  const prog = await progressMap();
  const st = await subjectState(subject, prog);
  const tab = query().get('tab') || 'material';

  root.append(topbar(`${subject.name}`, { back: '#/matura' }));
  root.append(h('div', { class: 'card hero fade-in' },
    h('div', { class: 'row spread small muted' }, h('span', null, `${subject.slotLabel}${subject.extended ? ' · erweitertes Niveau' : ''} · ${subject.part}. Teilprüfung`)),
    h('div', { class: 'row spread', style: { margin: '.7rem 0 .35rem' } }, h('span', { class: 'small' }, 'Lernziele covered'), h('b', { class: 'small' }, `${st.covered} / ${st.total}`)),
    bar(st.coveredPct),
    h('div', { class: 'row spread', style: { margin: '.7rem 0 .35rem' } }, h('span', { class: 'small' }, 'Lernziele mastered (blocks completed)'), h('b', { class: 'small' }, `${st.mastered} / ${st.total}`)),
    bar(st.masteredPct, 'good')));

  const seg = h('div', { class: 'seg', style: { marginTop: '1rem' } }, TABS.map(([id, label]) =>
    h('button', { class: tab === id ? 'on' : '', onclick: () => go(`/subject/${slot}?tab=${id}`) }, id === 'trial' && !st.trialUnlocked ? [icon('lock', 14), ' ', label] : label)));
  root.append(seg);
  const body = h('div', { style: { marginTop: '1rem' } });
  root.append(body);

  VIA = (await getSettings()).genVia || 'chat';
  if (tab === 'lernziele') { READY = await readyFor(subject); return lernzieleTab(body, subject, st, await getAiSources(), await foundBySubject(slot)); }
  if (tab === 'trial') return trialTab(body, subject, st);
  return materialTab(body, subject, st, prog);
}

/* ---------------- Material ---------------- */
async function materialTab(body, subject, st, prog) {
  body.append(h('a', { class: 'btn primary block', href: `#/add?subject=${subject.slot}` }, `Add sources for ${subject.name}`));
  if (!st.topics.length) {
    body.append(h('div', { class: 'card center muted', style: { marginTop: '1rem', padding: '2rem 1rem' } },
      h('p', null, 'No material yet. Add your textbook chapters, scripts, documentaries or articles for this subject — Lumen turns them into learning blocks aimed at the official Lernziele.')));
    return;
  }
  const own = st.topics.filter((t) => !isFound(t));
  const found = st.topics.filter(isFound);
  const sec = h('section', null, h('div', { class: 'section-title' }, 'Your material'));
  if (!own.length) sec.append(h('p', { class: 'small muted' }, 'None yet — only blocks from sources Claude found (below).'));
  const foundSec = h('section', { style: { marginTop: '1.25rem' } }, h('div', { class: 'section-title' }, 'From sources Claude found'),
    h('p', { class: 'small faint', style: { margin: '-.2rem 0 .6rem' } }, 'Switch them on or off per Lernziel in the Lernziele tab. Switched off, they are hidden everywhere.'));
  for (const t of [...own, ...found]) {
    const blocks = (await topicBlocks(t.id)) || await getBlocks(t.id);
    const pct = blocks.length ? blocks.reduce((s, b) => s + blockPct(prog.get(b.id) || { storyStep: 0 }, b), 0) / blocks.length : 0;
    sec.append(h('a', { class: 'card link', href: `#/topic/${t.id}` },
      h('div', { class: 'row' },         h('div', { class: 'grow' }, h('h3', null, t.title),
          h('div', { class: 'small muted', style: { margin: '.2rem 0 .6rem' } }, `${blocks.length} blocks · ${blocks.filter((b) => blockDone(prog.get(b.id), b)).length} complete · ${(t.sources || [t.source]).filter(Boolean).length} source(s)`),
          bar(pct, pct >= 1 ? 'good' : '')))));
    if (isFound(t)) foundSec.append(sec.lastChild);
  }
  body.append(sec);
  if (found.length) body.append(foundSec);
  if (st.missing + st.partial > 0) {
    body.append(h('a', { class: 'card link', href: `#/subject/${subject.slot}?tab=lernziele&filter=open`, style: { marginTop: '1rem' } },
      h('div', { class: 'row' }, h('div', { class: 'emoji' }, icon('target')),
        h('div', { class: 'grow' }, h('b', null, `${st.missing + st.partial} Lernziele not covered yet`), h('div', { class: 'small muted' }, 'See which ones, and what material you still need.')),
        h('span', { class: 'faint' }, icon('next', 18)))));
  }
}

/* ---------------- Lernziele ---------------- */
function lernzieleTab(body, subject, st, aiCfg, found) {
  const settingsP = getSettings(); // read once, awaited only when the check runs
  body.append(generateCard(subject, st, aiCfg, found));
  // Ready-made packs for the Lernziele that are switched on (missing ones are added, outdated ones updated).
  const want = wantedLernziele(subject, st, aiCfg).filter((x) => READY.has(x.id));
  if (want.length) {
    ensureReady(subject, want).then((r) => {
      if (!body.isConnected) return;
      const n = r.added + r.updated;
      if (r.offline) toast('Offline — the ready-made blocks are added as soon as you’re online.');
      else if (r.failed) toast(`${r.failed} ready-made Lernziel${r.failed > 1 ? 'e' : ''} could not be added — try again later.`, 'bad');
      if (n) { toast(r.added ? `Added ${r.added} ready-made Lernziel${r.added > 1 ? 'e' : ''}${r.updated ? ` · ${r.updated} updated` : ''}` : `${r.updated} ready-made Lernziel${r.updated > 1 ? 'e' : ''} updated`, 'good'); render(); }
    });
  }
  const filter = query().get('filter') || 'all';
  const blockById = new Map(st.blocks.map((b) => [b.id, b]));

  // Coverage check
  const checkBtn = h('button', { class: 'btn block', disabled: !st.blocks.length }, 'Check my sources against the Lernziele');
  const checkInfo = h('div', { class: 'small faint' }, !st.blocks.length
    ? 'Add material first — then Lumen can check it against every Lernziel.'
    : st.coverage.checkedAt ? `Last checked ${new Date(st.coverage.checkedAt).toLocaleString()}. Blocks made for this subject are matched automatically; the check also finds Lernziele your blocks only partly cover.` : 'Blocks made for this subject are matched automatically. Run the check to also find Lernziele your material only partly covers.');
  checkBtn.addEventListener('click', async () => {
    if (!(await settingsP).apiKey) return toast('The check uses Claude — add your API key in Settings.', 'bad');
    checkBtn.disabled = true;
    checkBtn.replaceChildren(h('span', { class: 'spinner' }), ' Checking…');
    try {
      const results = await checkCoverage(subject.name, st.syllabus.lernziele, st.blocks);
      const map = Object.fromEntries(results.map((r) => [r.id, { status: r.status, blocks: r.blocks, note: r.note }]));
      await setCoverage(subject.slot, { ...st.coverage, checkedAt: Date.now(), results: map });
      toast('Coverage updated', 'good');
      render();
    } catch (e) {
      toast(e.message, 'bad');
      checkBtn.disabled = false;
      checkBtn.textContent = 'Check my sources against the Lernziele';
    }
  });
  body.append(h('div', { class: 'stack' }, checkBtn, checkInfo));

  // Summary + filter
  const counts = { all: st.total, open: st.missing + st.partial, covered: st.covered, mastered: st.mastered };
  body.append(h('div', { class: 'seg', style: { marginTop: '1rem' } }, [['all', 'All'], ['open', 'Not covered'], ['covered', 'Covered'], ['mastered', 'Mastered']].map(([id, label]) =>
    h('button', { class: filter === id ? 'on' : '', onclick: () => go(`/subject/${subject.slot}?tab=lernziele&filter=${id}`) }, `${label} ${counts[id]}`))));

  const shown = st.items.filter((x) => filter === 'all' || (filter === 'open' ? x.status !== 'covered' : filter === 'covered' ? x.status === 'covered' : x.mastered));
  if (!shown.length) body.append(h('p', { class: 'muted center', style: { marginTop: '1.5rem' } }, filter === 'open' ? 'Everything is covered.' : 'Nothing here yet.'));
  const areas = [...new Set(shown.map((x) => x.area))];
  for (const area of areas) {
    const sec = h('section', { style: { marginTop: '1.25rem' } }, h('div', { class: 'section-title' }, area));
    for (const lz of shown.filter((x) => x.area === area)) {
      const s = STATUS[lz.status];
      const details = h('div', { class: 'hidden small stack', style: { marginTop: '.6rem', paddingLeft: '1.9rem' } },
        h('div', { style: { color: s.color } }, lz.mastered ? 'Mastered' : s.label, lz.manual ? ' (marked by you)' : ''),
        lz.note ? h('div', { class: 'muted' }, lz.note) : null,
        lz.covering.length ? h('div', null, 'Taught in: ', ...lz.covering.map((id, k) => [k ? ', ' : '', h('a', { href: `#/lb/${id}` }, blockById.get(id)?.title || 'block')])) : null,
        h('button', { class: 'btn ghost', style: { minHeight: '36px', padding: '.4rem .8rem', alignSelf: 'flex-start' }, onclick: async (e) => {
          e.stopPropagation();
          const manual = { ...st.coverage.manual };
          if (manual[lz.id]) delete manual[lz.id]; else manual[lz.id] = true;
          await setCoverage(subject.slot, { ...st.coverage, manual });
          render();
        } }, lz.manual ? 'Unmark' : 'Mark as covered (I learned it elsewhere)'));
      sec.append(h('div', { class: 'card', style: { padding: '.75rem .9rem', cursor: 'pointer' }, onclick: () => details.classList.toggle('hidden') },
        h('div', { class: 'row', style: { alignItems: 'flex-start' } },
          h('span', { style: { color: lz.mastered ? 'var(--good)' : s.color, fontWeight: 700, width: '1.3rem', flex: 'none' } }, lz.mastered ? icon('award', 18) : s.icon),
          h('div', { class: 'grow small' }, lz.text, lz.ext ? h('span', { class: 'chip', style: { marginLeft: '.4rem' } }, 'erweitert') : null,
            lzAiLine(subject, lz, aiCfg, found)),
          lzSwitch(subject, lz, aiCfg, found)),
        details));
    }
    body.append(sec);
  }
  body.append(h('p', { class: 'small faint', style: { marginTop: '1.5rem' } }, `Lernziele summarised from the ${st.syllabus.source}. `,
    h('a', { href: OFFICIAL.richtlinien, target: '_blank', rel: 'noopener' }, 'Official document'), '.'));
}

/* ---------------- Generate with Claude ---------------- */
// 'chat' = copy a prompt into claude.ai and paste the reply (no API), 'api' = automatic with the API key.
let VIA = 'chat';
// Lernziele of this subject with a ready-made pack shipped in the app (free, instant).
let READY = new Set();
// A switch = an <input type="checkbox" role="switch">; clicks must not open the Lernziel's details.
function switchEl(on, label, onchange) {
  const input = h('input', { type: 'checkbox', role: 'switch', class: 'switch', checked: on, 'aria-label': label });
  input.addEventListener('click', (e) => e.stopPropagation());
  input.addEventListener('change', () => onchange(input.checked, input));
  return input;
}

const money = (usd) => (usd < 0.1 ? '< $0.10' : `≈ $${usd.toFixed(usd < 10 ? 2 : 0)}`);

async function confirmCost(n) {
  const { apiKey, model } = await getSettings();
  if (!apiKey) { toast('Generating uses Claude — add your API key in Settings.', 'bad'); return false; }
  const each = lernzielEstimate(model);
  return confirmDialog(`Claude searches the web for the best sources on ${n === 1 ? 'this Lernziel' : `${n} Lernziele`} and turns them into learning blocks (every calculation is double-checked).\n\nRough cost with your API key: ${money(each * n)}${n > 1 ? ` (${money(each)} per Lernziel)` : ''}. Takes a few minutes per Lernziel; keep Lumen open.\n\nSwitch it off any time — then everything made this way is hidden.`);
}

function generateCard(subject, st, aiCfg, found) {
  const slot = subject.slot;
  const allOn = !!aiCfg[slot]?.all;
  // The master switch only generates for Lernziele your own material doesn't cover yet.
  const foundBlocks = new Set([...found.values()].flat().flatMap((t) => (t.groups || []).flatMap((g) => g.blockIds || [])));
  const ownCovered = (x) => x.status === 'covered' && (x.manual || x.covering.some((id) => !foundBlocks.has(id)));
  const todo = st.items.filter((x) => !ownCovered(x) && !found.has(x.id));
  const nFound = [...found.values()].flat().length;
  const sw = switchEl(allOn, 'Generate with Claude for the whole subject', async (on, el) => {
    const rest = todo.filter((x) => !READY.has(x.id));
    if (on && rest.length && VIA === 'api' && !(await confirmCost(rest.length))) { el.checked = false; return; }
    const prev = await setAiMaster(slot, on);
    if (on && VIA === 'api') queueLernziele(subject, rest);
    else st.items.forEach((x) => cancelJob(slot, x.id));
    const hadOwn = Object.keys(prev?.lz || {}).length > 0;
    if (!on || hadOwn) {
      toast(on ? 'On for the whole subject' : 'Hidden: everything from found sources in this subject', '', { label: 'Undo', onclick: async () => { await restoreAiSlot(slot, prev); render(); } });
    }
    render();
  });
  return h('div', { class: 'card', style: { marginBottom: '1rem' } },
    h('div', { class: 'row', style: { alignItems: 'flex-start' } },
      h('div', { class: 'emoji' }, icon('search')),
      h('div', { class: 'grow' },
        h('h3', null, 'Generate with Claude'),
        h('div', { class: 'small muted', style: { marginTop: '.25rem' } }, allOn
          ? (VIA === 'chat'
            ? `On for all Lernziele${todo.filter((x) => !READY.has(x.id)).length ? ` · ${todo.filter((x) => !READY.has(x.id)).length} without a ready-made pack: under each one, copy the prompt into a claude.ai chat and paste the reply back` : ''}.`
            : `On for all Lernziele${todo.length ? ` · ${todo.length} still to find` : ''}. Claude finds the best sources for each Lernziel your material doesn't cover and makes blocks from them.`)
          : 'Off. Claude can find the best sources for each Lernziel (whole subject here, or one by one below) and make blocks from them. Switched off, all of it is hidden.'),
        h('div', { class: 'small faint', style: { marginTop: '.25rem' } }, READY.size ? `${READY.size} Lernziele are ready-made (free, instant). Others: ` : '', VIA === 'chat' ? 'via a claude.ai chat — no API cost. ' : 'via your API key. ', h('a', { href: '#/settings' }, 'Change')),
        nFound ? h('div', { class: 'small faint', style: { marginTop: '.3rem' } }, (() => {
          const shown = [...found.entries()].filter(([id]) => aiOn(aiCfg, slot, id)).reduce((n, [, l]) => n + l.length, 0);
          return `${nFound} topic${nFound > 1 ? 's' : ''} from found sources: ${shown} shown, ${nFound - shown} hidden.`;
        })()) : null),
      sw));
}

function lzSwitch(subject, lz, aiCfg, found) {
  const on = aiOn(aiCfg, subject.slot, lz.id);
  return h('div', { style: { flex: 'none', paddingTop: '.1rem' } }, switchEl(on, `Generate with Claude: ${lz.text}`, async (now, el) => {
    const needs = VIA === 'api' && now && !READY.has(lz.id) && !found.has(lz.id) && !jobOf(subject.slot, lz.id);
    if (needs && !(await confirmCost(1))) { el.checked = false; return; }
    const was = aiOn(await getAiSources(), subject.slot, lz.id);
    await setAiLz(subject.slot, lz.id, now);
    if (needs) queueLernziele(subject, [lz]);
    if (!now) {
      cancelJob(subject.slot, lz.id);
      if (was && found.has(lz.id)) toast('Hidden', '', { label: 'Undo', onclick: async () => { await setAiLz(subject.slot, lz.id, true); render(); } });
    }
    render();
  }));
}

// One line under a Lernziel: what Claude is doing for it, or what it found.
function lzAiLine(subject, lz, aiCfg, found) {
  const line = h('div', { class: 'small', style: { marginTop: '.35rem' } });
  const paint = () => {
    const j = jobOf(subject.slot, lz.id);
    const topics = found.get(lz.id) || [];
    line.replaceChildren();
    if (j?.state === 'error') {
      line.append(h('span', { style: { color: 'var(--bad)' } }, `${j.msg} `),
        h('button', { class: 'btn ghost', style: { minHeight: '30px', padding: '.2rem .6rem' }, onclick: (e) => { e.stopPropagation(); clearError(subject.slot, lz.id); queueLernziele(subject, [lz]); } }, 'Retry'));
    } else if (j) {
      line.append(h('span', { class: 'spinner', style: { width: '.8rem', height: '.8rem', marginRight: '.4rem', verticalAlign: '-1px' } }), h('span', { class: 'muted' }, j.msg));
    } else if (topics.length && aiOn(aiCfg, subject.slot, lz.id)) {
      line.append(h('span', { class: 'faint' }, '', ...topics.map((t, k) => [k ? ', ' : '', h('a', { href: `#/topic/${t.id}`, onclick: (e) => e.stopPropagation() }, t.title)])));
    } else if (wanted(subject, lz, aiCfg) && READY.has(lz.id)) {
      const rs = readyState(subject.slot);
      line.append(rs?.offline
        ? h('span', { class: 'muted' }, 'Offline — added as soon as you’re online')
        : h('span', { class: 'muted' }, 'Adding the ready-made blocks…', rs ? ` (${rs.done}/${rs.total})` : ''));
    } else if (VIA === 'chat' && wanted(subject, lz, aiCfg)) {
      line.append(chatControls(subject, lz));
    }
  };
  paint();
  const offReady = onReady(() => { if (!line.isConnected) return offReady(); paint(); });
  let had = !!jobOf(subject.slot, lz.id);
  const off = onJobs(() => {
    if (!line.isConnected) return off();
    const has = !!jobOf(subject.slot, lz.id);
    if (had && !has) { off(); return render(); } // finished (or cancelled): refresh coverage and lists
    had = has;
    paint();
  });
  return line;
}

// Switched on, and not already covered by your own material (unless switched on for this Lernziel itself).
const wanted = (subject, lz, aiCfg) => aiOn(aiCfg, subject.slot, lz.id) && (lz.status !== 'covered' || aiCfg[subject.slot]?.lz?.[lz.id] === true);

// The free route for one Lernziel: copy prompt → claude.ai → paste the reply here.
function chatControls(subject, lz) {
  const stop = (e) => e.stopPropagation();
  const small = { minHeight: '32px', padding: '.25rem .7rem' };
  const area = h('textarea', { class: 'input', placeholder: 'Paste Claude’s whole reply here…', style: { minHeight: '90px', marginTop: '.5rem' }, onclick: stop });
  const importBtn = h('button', { class: 'btn primary', style: small }, 'Import');
  const paste = h('div', { class: 'hidden', onclick: stop }, area, h('div', { class: 'btn-row', style: { marginTop: '.4rem' } }, importBtn));
  importBtn.addEventListener('click', async (e) => {
    stop(e);
    importBtn.disabled = true;
    try {
      const t = await importChatPack(subject, lz, area.value);
      toast(`Imported “${t.title}”`, 'good');
      render();
    } catch (err) { toast(err.message, 'bad'); importBtn.disabled = false; }
  });
  return h('div', { onclick: stop },
    h('div', { class: 'faint', style: { marginBottom: '.35rem' } }, '1. Copy the prompt · 2. paste it into a new claude.ai chat (web search on) · 3. paste Claude’s reply back here'),
    h('div', { class: 'btn-row', style: { flexWrap: 'wrap', gap: '.4rem' } },
      h('button', { class: 'btn', style: small, onclick: async (e) => {
        stop(e);
        try { await navigator.clipboard.writeText(chatSourcesPrompt(subject, lz, subjectLanguage(subject.optionId))); toast('Prompt copied — paste it into claude.ai', 'good'); } catch { toast('Could not access the clipboard', 'bad'); }
      } }, 'Copy prompt'),
      h('a', { class: 'btn', style: small, href: 'https://claude.ai/new', target: '_blank', rel: 'noopener', onclick: stop }, 'Open claude.ai'),
      h('button', { class: 'btn', style: small, onclick: (e) => { stop(e); paste.classList.toggle('hidden'); if (!paste.classList.contains('hidden')) area.focus(); } }, 'Paste reply')),
    paste);
}

/* ---------------- Probeprüfung ---------------- */
async function trialTab(body, subject, st) {
  const trials = await getTrials(subject.slot);
  const exam = st.syllabus.exam || {};
  body.append(h('div', { class: 'card small' },
    h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, 'Real exam format'),
    exam.written ? h('div', null, 'Schriftlich: ', exam.written) : null,
    exam.oral ? h('div', { style: { marginTop: '.3rem' } }, 'Mündlich: ', exam.oral) : null));
  // Oral practice is always open — speaking about a topic helps long before the Probeprüfung unlocks.
  body.append(h('a', { class: 'card link', href: `#/oral/${subject.slot}`, style: { marginTop: '.75rem' } },
    h('div', { class: 'row' }, h('div', { class: 'emoji' }, icon('speak')),
      h('div', { class: 'grow' }, h('h3', null, 'Oral exam practice'),
        h('div', { class: 'small muted' }, exam.oral ? '1 question in the real oral format · speak 2–3 min · grade and feedback' : 'No oral exam here — but answering out loud makes it stick. 1 question, 2–3 min.')),
      h('span', { class: 'faint' }, icon('next', 18)))));

  if (!st.trialUnlocked) {
    const left = st.total - st.mastered;
    body.append(h('div', { class: 'card locked', style: { marginTop: '.75rem', opacity: 1 } },
      h('div', { class: 'row', style: { alignItems: 'flex-start' } }, h('div', { class: 'emoji' }, icon('lock')),
        h('div', { class: 'grow' },
          h('h3', null, 'Probeprüfung locked'),
          h('p', { class: 'small muted', style: { margin: '.3rem 0 .7rem' } }, `Unlocks when all ${st.total} Lernziele are mastered — covered by your blocks, and those blocks completed (block exam passed). ${left} to go.`),
          bar(st.masteredPct, 'good'),
          h('div', { class: 'row wrap', style: { marginTop: '.8rem' } },
            h('a', { class: 'btn', href: `#/subject/${subject.slot}?tab=lernziele&filter=open` }, `${st.missing + st.partial} not covered`),
            h('a', { class: 'btn', href: `#/subject/${subject.slot}?tab=material` }, 'Continue learning'))))));
  }

  if (trials.length) {
    const sec = h('section', null, h('div', { class: 'section-title' }, 'Your past exams'));
    for (const t of trials) {
      const best = t.attempts?.length ? Math.max(...t.attempts.map((a) => a.score / a.max)) : null;
      const pts = t.questions.reduce((s, q) => s + q.points, 0);
      sec.append(h('div', { class: 'card' },
        h('div', { class: 'row' },
          h('div', { class: 'emoji' }, icon('exam')),
          h('div', { class: 'grow' }, h('h3', null, t.title),
            h('div', { class: 'small muted' }, `${t.questions.length} tasks · ${pts} points${t.durationMinutes ? ` · ${t.durationMinutes} min` : ''}${best != null ? ` · best ${Math.round(best * 100)}% (Note ≈ ${swissGrade(best)})` : ''}`)),
          h('button', { class: 'iconbtn', 'aria-label': 'Delete', onclick: async () => {
            if (await confirmDialog(`Delete “${t.title}” and its results?`)) { await deleteTrial(t.id); await db.del('sources', `trial:${t.id}`); render(); }
          } }, icon('trash', 20))),
        st.trialUnlocked ? h('a', { class: 'btn primary block', href: `#/trial/${t.id}`, style: { marginTop: '.8rem' } }, t.attempts?.length ? 'Take again' : 'Start Probeprüfung') : null));
    }
    body.append(sec);
  }

  body.append(h('section', null, h('div', { class: 'section-title' }, 'Add a past exam'), importTrial(subject, st)));
}

function importTrial(subject, st) {
  const box = h('div', { class: 'stack' });
  box.append(h('div', { class: 'card small' },
    h('p', { style: { margin: 0 } }, 'Real tasks from past sessions are published by the SBFI, but they are password-protected. Request access as an exam candidate, download the ZIP for your subject, then add the PDF here — Lumen turns it into a Probeprüfung with model answers.'),
    h('div', { class: 'row wrap', style: { marginTop: '.7rem' } },
      h('a', { class: 'btn', href: OFFICIAL.pastExamsAccess, target: '_blank', rel: 'noopener' }, 'Request access'),
      h('a', { class: 'btn', href: OFFICIAL.pastExams, target: '_blank', rel: 'noopener' }, 'Past exams (SBFI)'))));

  let source = null;
  const panel = h('div');
  const convert = h('button', { class: 'btn primary block', disabled: true }, 'Convert to Probeprüfung');
  const sources = listSources().filter((s) => s.id !== 'url');
  const seg = h('div', { class: 'seg' });
  const select = (id) => {
    source = null; convert.disabled = true;
    seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.id === id));
    panel.replaceChildren();
    sources.find((s) => s.id === id).render(panel, (src) => { source = src; convert.disabled = !src; });
  };
  sources.forEach((s) => seg.append(h('button', { 'data-id': s.id, onclick: () => select(s.id) }, s.label)));
  const known = new Set(st.syllabus.lernziele.map((x) => x.id));

  const store = async (raw, src) => {
    const t = { ...normalizeTrial(raw, subject, known), id: uid(), attempts: [], createdAt: Date.now(), sourceName: src?.name || '', hasFile: !!src?.blob };
    await saveTrial(t);
    if (src?.blob) await db.put('sources', { id: `trial:${t.id}`, blob: src.blob, name: src.name, type: src.blob.type || 'application/pdf' });
    toast(`Added ${t.questions.length} tasks`, 'good');
    render();
  };
  convert.addEventListener('click', async () => {
    if (!(await getSettings()).apiKey) return toast('Converting uses Claude — add your API key in Settings, or use the free route below.', 'bad');
    convert.disabled = true;
    convert.replaceChildren(h('span', { class: 'spinner' }), ' Reading the exam… (1–3 min)');
    try { await store(await extractTrial(source, subject.name, st.syllabus.lernziele), source); } catch (e) {
      toast(e.message, 'bad'); convert.disabled = false; convert.textContent = 'Convert to Probeprüfung';
    }
  });

  const area = h('textarea', { class: 'input', placeholder: 'Paste the JSON Claude gave you…', style: { minHeight: '110px' } });
  box.append(seg, panel, convert,
    h('details', { class: 'card' },
      h('summary', null, 'No API key? Use a Claude chat'),
      h('ol', { class: 'small muted', style: { paddingLeft: '1.2rem' } },
        h('li', null, 'Copy the prompt, open claude.ai, paste it and attach the exam PDF.'),
        h('li', null, 'Paste Claude’s JSON reply below.')),
      h('div', { class: 'stack' },
        h('button', { class: 'btn block', onclick: async () => {
          try { await navigator.clipboard.writeText(manualTrialPrompt(subject.name, st.syllabus.lernziele)); toast('Prompt copied', 'good'); } catch { toast('Could not access clipboard', 'bad'); }
        } }, 'Copy prompt'),
        area,
        h('button', { class: 'btn primary block', onclick: async () => {
          try { await store(JSON.parse(area.value.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '')), null); } catch (e) { toast(e instanceof SyntaxError ? 'That is not valid JSON.' : e.message, 'bad'); }
        } }, 'Import'))));
  select(sources[0].id);
  return box;
}
