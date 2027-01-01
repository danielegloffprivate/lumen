// One Matura subject: Topics (what to learn, in order), Lernziele (what the exam asks for), Probeprüfung (trial exams).
import { icon } from '../core/icons.js';
import { h, topbar, bar, percent, toast, confirmDialog, copyButton, uid, missing, field, fold } from '../core/ui.js';
import {
  getSettings, setCoverage, getTrials, saveTrial, deleteTrial, progressMap, blockPct, blockDone,
  getAiSources, setAiMaster, restoreAiSlot, setAiLz, aiOn, isFound,
} from '../core/store.js';
import { foundBySubject, queueLernziele, cancelJob, clearError, jobOf, onJobs, importChatPack, subjectLanguage } from '../matura/autosource.js';
import { readyFor, ensureReady, wantedLernziele, onReady, readyState } from '../matura/readymade.js';
import { chatSourcesPrompt } from '../ai/prompts.js';
import { friendlyError } from '../ai/claude.js';
import { lernzielEstimate } from '../core/usage.js';
import { listSources } from '../core/registry.js';
import { withFileData, readReply } from '../sources/index.js';
import { saveDraft, loadDraft, clearDraft } from '../core/drafts.js';
import { db } from '../core/db.js';
import { loadMatura, subjectState, normalizeTrial, swissGrade, topicBlocks } from '../matura/model.js';
import { checkCoverage, extractTrial, manualTrialPrompt } from '../matura/ai.js';
import { getCourses, orderBlocks } from '../matura/course.js';
import { getRhythm, applyOrder } from '../matura/rhythm.js';
import { subjectWork, fmtMin } from '../matura/plan.js';
import { getMega } from '../matura/mega.js';
import { mark, subjectKey } from './subject-mark.js';
import { OFFICIAL } from '../data/matura.js';
import { BOOKS, bookLernziele, bookTopicId } from '../book/books.js';
import { go, query, render } from '../core/router.js';

// Lessons that Claude makes from web sources, for Lernziele without a pack. Off: only the learner's own books and
// material count. true brings back the switches, the prompt to copy and the API route. Topics made earlier stay.
const WEB_LESSONS = false;
const TABS = [['material', 'Topics'], ['lernziele', 'Lernziele'], ['trial', 'Probeprüfung']];
const STATUS = {
  covered: { icon: 'check', cls: 'is-good', label: 'Covered: you have blocks for it' },
  partial: { icon: 'target', cls: 'is-warn', label: 'Partly covered by your blocks' },
  missing: { icon: 'plus', cls: 'is-open', label: 'No blocks yet' },
};
const CODES = { English: 'en', French: 'fr', Italian: 'it', Spanish: 'es', German: 'de' };
const de = (text, tag = 'span', cls = null) => h(tag, { lang: 'de', class: cls }, text);
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
/** A message next to the button it belongs to. It stays until the next try. */
const errorLine = () => h('p', { class: 'say-error', role: 'alert' });

export default async function subjectView(root, { slot }) {
  const { subjects } = await loadMatura();
  const subject = subjects.find((s) => s.slot === slot);
  if (!subject) return missing(root, 'This subject does not exist', 'It is not one of your 12 Matura subjects. You find them all under “Matura” in the menu.');
  const [prog, settings, ready] = await Promise.all([progressMap(), getSettings(), readyFor(subject)]);
  const st = await subjectState(subject, prog);
  const tab = TABS.some(([id]) => id === query().get('tab')) ? query().get('tab') : 'material';
  const lang = CODES[subjectLanguage(subject.optionId)] || 'de';
  // via: 'chat' = copy a prompt into claude.ai and paste the reply (no API), 'api' = automatic with the API key.
  // ready: Lernziele with a ready-made pack shipped in the app (free, instant).
  const ctx = { subject, st, prog, settings, ready, lang, via: settings.genVia || 'chat' };

  const kind = [subject.slotLabel === subject.name ? '' : subject.slotLabel, subject.extended ? 'extended level' : '', subject.part === 2 ? 'second part' : 'first part'];
  mark(root, subjectKey(subject.optionId));
  root.append(topbar(de(subject.name), { back: '#/matura' }),
    h('p', { class: 'small muted subject-kind' }, kind.filter(Boolean).flatMap((x, i) => [i ? ', ' : '', x === subject.slotLabel ? de(x) : x])),
    h('div', { class: 'row spread small' }, h('span', null, 'Lernziele (learning goals) mastered'), h('b', { class: 'num' }, `${st.mastered} of ${st.total}`)),
    bar(st.masteredPct),
    h('div', { class: 'seg subject-tabs', role: 'group', 'aria-label': 'Parts of this subject' }, TABS.map(([id, text]) =>
      h('button', { class: tab === id ? 'on' : '', 'aria-pressed': String(tab === id), onclick: () => go(`/subject/${slot}?tab=${id}`) },
        id === 'trial' && !st.trialUnlocked ? [icon('lock', 14), ' ', text] : text))));
  const body = h('div', { class: 'subject-body' });
  root.append(body);

  if (tab === 'lernziele') return lernzieleTab(body, { ...ctx, aiCfg: await getAiSources(), found: await foundBySubject(slot) });
  if (tab === 'trial') return trialTab(body, ctx);
  return topicsTab(body, ctx);
}

/* ---------------- Topics ---------------- */
/** The next step here, in the same order as the Mega Story. */
async function nextHere({ subject, st, prog }) {
  if (!st.blocks.length) return null;
  try {
    const [courses, rhythm, mega] = await Promise.all([getCourses(), getRhythm(), getMega()]);
    const blocks = applyOrder(orderBlocks(st.blocks, st.topics, courses[subject.slot]), rhythm.order?.[subject.slot]);
    return subjectWork(blocks, prog, 1, mega, rhythm).next;
  } catch (e) {
    console.warn('next step', e);
    const block = st.blocks.find((b) => !blockDone(prog.get(b.id), b));
    return block ? { block, href: `#/lb/${block.id}`, label: 'Open the block', min: 0 } : null;
  }
}

async function topicsTab(body, ctx) {
  const { subject, st, prog, ready, lang } = ctx;
  const addHref = `#/add?subject=${subject.slot}`;
  if (!st.topics.length) {
    body.append(h('div', { class: 'stack' },
      ready.size ? [
        h('p', null, `Lumen has ready-made blocks for ${ready.size === st.total ? `all ${st.total}` : `${ready.size} of ${st.total}`} Lernziele of this subject, free of charge. They are switched off.`),
        h('button', { class: 'btn primary block', onclick: async (e) => {
          e.currentTarget.disabled = true;
          await setAiMaster(subject.slot, true);
          go(`/subject/${subject.slot}?tab=lernziele`);
        } }, 'Use the ready-made blocks'),
        h('a', { class: 'btn block', href: addHref }, 'Add my own material'),
      ] : [
        h('p', null, 'There are no blocks from your books for this subject yet. You can add a chapter, a script or an article yourself, and Lumen makes blocks from it that follow the official Lernziele.'),
        bookLernziele(subject.optionId).map((id) => h('a', { class: 'btn primary block two-line', href: `#/book/${id}` }, h('b', null, 'Make it from my book'), de(BOOKS[id].title))),
        h('a', { class: `btn block ${bookLernziele(subject.optionId).length ? '' : 'primary'}`, href: addHref }, 'Add my own material'),
      ],
      h('a', { class: 'btn ghost block', href: `#/subject/${subject.slot}?tab=lernziele` }, `See the ${st.total} Lernziele`)));
    return;
  }

  const step = await nextHere(ctx);
  const here = step ? st.topics.find((t) => t.id === step.block.topicId) : null;
  const begun = st.blocks.some((b) => { const p = prog.get(b.id); return p && (p.storyStep || p.storyDone); });
  if (step) {
    body.append(h('a', { class: 'mega-btn go-on', href: step.href }, h('b', null, begun ? 'Continue' : 'Start'),
      h('span', { lang }, step.block.title), h('span', null, `${step.label}${step.min ? `, about ${fmtMin(step.min)}` : ''}`)));
  } else {
    body.append(h('p', { class: 'row' }, icon('award'), 'Every block here is complete. The Mega Story brings the questions back from time to time.'));
  }

  // Ready-made topics in the order of the Lernziele (01, 02, …), your own ones apart, newest first.
  const place = new Map(st.items.map((x, i) => [x.id, i]));
  const own = st.topics.filter((t) => !isFound(t));
  const found = st.topics.filter(isFound).sort((a, b) => (place.get(a.found.lz) ?? 999) - (place.get(b.found.lz) ?? 999));
  const info = new Map();
  for (const t of st.topics) {
    const blocks = (await topicBlocks(t.id)) || [];
    const done = blocks.filter((b) => blockDone(prog.get(b.id), b)).length;
    const pct = blocks.length ? blocks.reduce((s, b) => s + blockPct(prog.get(b.id) || { storyStep: 0 }, b), 0) / blocks.length : 0;
    info.set(t, { n: blocks.length, done, pct, all: blocks.length > 0 && done === blocks.length });
  }
  const row = (t) => {
    const { n, done, pct, all } = info.get(t), now = t === here;
    const nr = t.found ? String((place.get(t.found.lz) ?? 0) + 1).padStart(2, '0') : null;
    return h('a', { class: `list-row topic-row ${now ? 'here' : ''}`, href: `#/topic/${t.id}`, 'aria-current': now ? 'step' : null },
      all ? h('span', { class: 'topic-nr is-good' }, icon('check', 20)) : h('span', { class: 'topic-nr num' }, nr || icon('file', 18)),
      h('div', { class: 'grow' }, h('b', { lang }, t.title),
        h('div', { class: 'small muted' }, now ? 'You are here. ' : '', `${done} of ${plural(n, 'block')} complete`),
        pct > 0 && !all ? bar(pct) : null),
      icon('next', 18));
  };
  const listOf = (topics) => h('div', { class: 'rows' }, topics.map(row));

  if (own.length) body.append(h('section', { class: 'panel topic-list' }, h('h2', null, 'Your own topics'), listOf(own)));
  if (found.length) {
    const areaOf = (t) => st.items[place.get(t.found.lz)]?.area || 'More topics';
    const areas = [...new Set(found.map(areaOf))];
    if (found.length <= 8 || areas.length < 2) {
      body.append(h('section', { class: 'panel topic-list' }, h('h2', null, own.length ? 'Ready-made topics' : 'All topics'), listOf(found)));
    } else {
      // A long course folds into its areas; the one you are in is open.
      const current = here?.found ? areaOf(here) : null;
      body.append(h('section', { class: 'topic-areas' }, h('h2', null, own.length ? 'Ready-made topics' : 'All topics'), areas.map((area) => {
        const topics = found.filter((t) => areaOf(t) === area), complete = topics.filter((t) => info.get(t).all).length;
        return h('details', { class: 'panel', open: area === current },
          h('summary', null, h('div', { class: 'grow' }, de(area, 'h3'),
            h('div', { class: 'small muted' }, area === current ? 'You are here. ' : '', `${complete} of ${plural(topics.length, 'topic')} complete`)), icon('down', 20)),
          h('div', { class: 'panel-body' }, listOf(topics)));
      })));
    }
  }
  const open = st.missing + st.partial;
  body.append(h('div', { class: 'stack subject-more' },
    open ? h('p', { class: 'small muted' }, `${open} of ${st.total} Lernziele have no blocks yet. `,
      h('a', { href: `#/subject/${subject.slot}?tab=lernziele&filter=open` }, 'See which ones')) : null,
    h('a', { class: 'btn ghost block', href: addHref }, icon('plus', 18), 'Add sources')));
}

/* ---------------- Lernziele ---------------- */
const openAreas = new Map(); // subject → the groups you opened or closed, while the app is open
async function lernzieleTab(body, ctx) {
  const { subject, st, aiCfg, ready, settings, lang } = ctx;
  body.append(blocksCard(ctx) || '');
  // Ready-made packs for the Lernziele that are switched on (missing ones are added, outdated ones updated).
  const want = wantedLernziele(subject, st, aiCfg).filter((x) => ready.has(x.id));
  if (want.length) {
    const trouble = errorLine();
    body.append(trouble);
    ensureReady(subject, want).then((r) => {
      if (!body.isConnected) return;
      const n = r.added + r.updated;
      if (n && !r.failed) toast(r.added ? `Blocks for ${plural(r.added, 'Lernziel', 'Lernziele')} added` : `Blocks for ${plural(r.updated, 'Lernziel', 'Lernziele')} updated`, 'good');
      if (r.offline) trouble.textContent = 'You are offline. The missing blocks are added as soon as you are connected.';
      else if (r.failed) trouble.textContent = `The blocks for ${plural(r.failed, 'Lernziel', 'Lernziele')} could not be loaded. Open this page again to try once more.`;
      if (n && !r.failed) render();
    });
  }
  const filter = query().get('filter') || 'all';
  const blockById = new Map(st.blocks.map((b) => [b.id, b]));

  // Summary + filter
  const counts = { all: st.total, open: st.missing + st.partial, covered: st.covered, mastered: st.mastered };
  body.append(h('p', { class: 'small muted lz-help' }, h('b', null, 'Lernziele'), ' are the official learning goals. ', h('b', null, 'Covered'), ': you have blocks for it. ',
    h('b', null, 'Mastered'), ': those blocks are complete, exam passed.'),
  h('div', { class: 'seg four', role: 'group', 'aria-label': 'Show Lernziele' }, [['all', 'All'], ['open', 'No blocks'], ['covered', 'Covered'], ['mastered', 'Mastered']].map(([id, label]) =>
    h('button', { class: filter === id ? 'on' : '', 'aria-pressed': String(filter === id), onclick: () => go(`/subject/${subject.slot}?tab=lernziele&filter=${id}`) }, `${label} ${counts[id]}`))));

  const shown = st.items.filter((x) => filter === 'all' || (filter === 'open' ? x.status !== 'covered' : filter === 'covered' ? x.status === 'covered' : x.mastered));
  if (!shown.length) {
    body.append(h('p', { class: 'muted center subject-more' }, { open: 'Everything has blocks.', mastered: 'Nothing mastered yet. The first one comes with your first complete blocks.' }[filter] || 'Nothing here yet.'));
  }
  // One group per area; the one with your next block is open.
  const next = await nextHere(ctx);
  const current = (next && st.items.find((x) => x.covering.includes(next.block.id))?.area) || st.items[0]?.area;
  for (const area of new Set(shown.map((x) => x.area))) {
    const list = shown.filter((x) => x.area === area), key = `${subject.slot}|${area}`;
    const rows = h('div', { class: 'panel-body' });
    const fill = () => { if (!rows.firstChild) rows.append(...list.map((lz) => lzCard(ctx, lz, blockById))); };
    const el = h('details', { class: 'panel lz-area', open: openAreas.get(key) ?? (shown.length <= 8 || area === current), ontoggle: () => { if (el.open) fill(); } },
    h('summary', { onclick: () => openAreas.set(key, !el.open) }, h('div', { class: 'grow' }, de(area, 'h2'),
      h('div', { class: 'small muted' }, area === current ? 'You are here. ' : '', `${list.filter((x) => x.mastered).length} of ${list.length} mastered`)), icon('down', 20)), rows);
    if (el.open) fill();
    body.append(el);
  }
  if (st.topics.some((t) => !isFound(t) && !t.book)) body.append(coverageCheck(ctx, settings));
  body.append(h('p', { class: 'small muted subject-more' }, `Lernziele summarised from the ${st.syllabus.source}. `,
    h('a', { href: OFFICIAL.richtlinien, target: '_blank', rel: 'noopener' }, 'Official document'), '.'));

  function lzCard(c, lz, blocks) {
    const s = STATUS[lz.status];
    const state = lz.mastered ? 'Mastered' : s.label;
    const details = h('div', { class: 'small stack lz-details', hidden: true },
      h('div', { class: lz.mastered ? 'is-good' : s.cls }, state, lz.manual ? ' (marked by you)' : ''),
      lz.note ? h('div', { class: 'muted' }, lz.note) : null,
      lz.covering.length ? h('div', null, 'Taught in: ', ...lz.covering.map((id, k) => [k ? ', ' : '', h('a', { href: `#/lb/${id}`, lang }, blocks.get(id)?.title || 'block')])) : null,
      h('button', { class: 'btn ghost', onclick: async () => {
        const manual = { ...st.coverage.manual };
        if (manual[lz.id]) delete manual[lz.id]; else manual[lz.id] = true;
        await setCoverage(subject.slot, { ...st.coverage, manual });
        render();
      } }, lz.manual ? 'I still want to learn it here' : 'I learned it elsewhere'));
    const head = h('button', { class: 'lz-head', 'aria-expanded': 'false', onclick: () => {
      details.hidden = !details.hidden;
      head.setAttribute('aria-expanded', String(!details.hidden));
    } }, h('span', { class: lz.mastered ? 'is-good' : s.cls, role: 'img', 'aria-label': state }, icon(lz.mastered ? 'award' : s.icon, 18)),
    h('span', { class: 'grow' }, de(lz.text), lz.ext ? de(' erweitert', 'span', 'chip') : null));
    return h('div', { class: 'card lz' }, h('div', { class: 'row lz-top' }, head, lzSwitch(c, lz)), lzWorkLine(c, lz), bookLink(c, lz), details);
  }
}

/** For a Lernziel that can be made from a page of your book (js/book). */
const bookLink = ({ st }, { id }) => (BOOKS[id] ? h('a', { class: 'btn block', href: `#/book/${id}` }, icon('knowledge', 18),
  st.topics.some((t) => t.id === bookTopicId(id)) ? 'Change page or notes' : 'Make it from my book') : null);

/** Claude compares your own blocks with every Lernziel. Only useful with own material, so it stands at the end. */
function coverageCheck({ subject, st }, settings) {
  const error = errorLine();
  const btn = h('button', { class: 'btn block' }, 'Check my material');
  btn.addEventListener('click', async () => {
    error.textContent = '';
    if (!settings.apiKey) { error.replaceChildren('This check uses Claude and needs an API key. ', h('a', { href: '#/settings?open=claude' }, 'Add it in Settings')); return; }
    btn.disabled = true;
    btn.replaceChildren(h('span', { class: 'spinner' }), ' Checking…');
    try {
      const results = await checkCoverage(subject.name, st.syllabus.lernziele, st.blocks.filter((b) => !b.madeBy));
      const map = Object.fromEntries(results.map((r) => [r.id, { status: r.status, blocks: r.blocks, note: r.note }]));
      await setCoverage(subject.slot, { ...st.coverage, checkedAt: Date.now(), results: map });
      toast('Check finished', 'good');
      render();
    } catch (e) {
      error.textContent = friendlyError(e).message;
      btn.disabled = false;
      btn.textContent = 'Check my material';
    }
  });
  return h('section', null, h('h2', null, 'Does your own material cover it all?'),
    h('p', { class: 'small muted' }, 'Claude compares your blocks with every Lernziel and finds the ones they only partly teach.',
      st.coverage.checkedAt ? ` Last checked on ${new Date(st.coverage.checkedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.` : ''),
    btn, error);
}

/* ---------------- Ready-made blocks, and blocks Claude makes for the rest ---------------- */
function switchEl(on, label, onchange) {
  const input = h('input', { type: 'checkbox', role: 'switch', class: 'switch', checked: on, 'aria-label': label });
  input.addEventListener('change', () => onchange(input.checked, input));
  return input;
}

const money = (usd) => (usd < 0.1 ? 'less than $0.10' : `about $${usd.toFixed(usd < 10 ? 2 : 0)}`);

async function confirmCost({ settings }, n) {
  if (!settings.apiKey) {
    toast('Claude needs an API key for this. Add it in Settings, or switch there to the free claude.ai chat.', 'bad', { label: 'Settings', onclick: () => go('/settings?open=claude') });
    return false;
  }
  const each = lernzielEstimate(settings.model);
  return confirmDialog(`Let Claude make blocks for ${n === 1 ? 'this Lernziel' : `${n} Lernziele`}?\n\nClaude searches the web for the best sources and turns them into blocks. Every calculation is checked twice. That takes a few minutes per Lernziel, and Lumen has to stay open.\n\nEstimated cost with your API key: ${money(each * n)}${n > 1 ? ` (${money(each)} each)` : ''}.`, { ok: 'Make the blocks' });
}

function blocksCard(ctx) {
  const { subject, st, aiCfg, found, ready, via } = ctx;
  const slot = subject.slot;
  const allOn = !!aiCfg[slot]?.all;
  // Claude only makes blocks for Lernziele without a ready-made pack that your own material doesn't cover yet.
  const foundBlocks = new Set([...found.values()].flat().flatMap((t) => (t.groups || []).flatMap((g) => g.blockIds || [])));
  const ownCovered = (x) => x.status === 'covered' && (x.manual || x.covering.some((id) => !foundBlocks.has(id)));
  if (!WEB_LESSONS && !ready.size && !found.size) return null;
  const rest = st.items.filter((x) => WEB_LESSONS && !ready.has(x.id) && !ownCovered(x) && !found.has(x.id));
  const name = ready.size ? 'Ready-made blocks' : 'Blocks made by Claude';
  const sw = switchEl(allOn, `${name} for the whole subject`, async (on, el) => {
    if (on && rest.length && via === 'api' && !(await confirmCost(ctx, rest.length))) { el.checked = false; return; }
    const prev = await setAiMaster(slot, on);
    if (on && via === 'api') queueLernziele(subject, rest);
    else st.items.forEach((x) => cancelJob(slot, x.id));
    if (!on || Object.keys(prev?.lz || {}).length) {
      toast(on ? 'On for the whole subject' : 'These blocks are hidden now. Your progress is kept.', '', { label: 'Undo', onclick: async () => { await restoreAiSlot(slot, prev); render(); } });
    }
    render();
  });
  const hidden = [...found.entries()].filter(([id]) => !aiOn(aiCfg, slot, id)).reduce((n, [, l]) => n + l.length, 0);
  const how = via === 'chat' ? 'with a free claude.ai chat' : 'with your API key';
  return h('div', { class: 'card stack' },
    h('div', { class: 'row lz-top' }, h('div', { class: 'grow' }, h('h2', null, name),
      h('p', { class: 'small muted' }, ready.size
        ? `For ${ready.size >= st.total ? `all ${st.total}` : `${ready.size} of ${st.total}`} Lernziele. Free, and they work offline.`
        : !WEB_LESSONS ? 'You made these earlier. Switch them off here, or single ones below.' : 'Claude looks for good sources on the web and makes blocks from them. Switch it on here or for single Lernziele below.')), sw),
    ready.size && rest.length ? h('p', { class: 'small muted' }, `For the other ${rest.length} Claude can make blocks ${how}. `, h('a', { href: '#/settings?open=claude' }, 'Change')) : null,
    WEB_LESSONS && !ready.size ? h('p', { class: 'small muted' }, `This runs ${how}. `, h('a', { href: '#/settings?open=claude' }, 'Change')) : null,
    hidden ? h('p', { class: 'small muted' }, `${plural(hidden, 'topic is', 'topics are')} hidden because the switch is off.`) : null);
}

function lzSwitch(ctx, lz) {
  const { subject, aiCfg, found, ready, via } = ctx;
  if (!WEB_LESSONS && !ready.has(lz.id) && !found.has(lz.id)) return null; // nothing to switch
  const on = aiOn(aiCfg, subject.slot, lz.id);
  return switchEl(on, `${ready.has(lz.id) ? 'Ready-made blocks' : 'Blocks made by Claude'}: ${lz.text}`, async (now, el) => {
    const needs = via === 'api' && now && !ready.has(lz.id) && !found.has(lz.id) && !jobOf(subject.slot, lz.id);
    if (needs && !(await confirmCost(ctx, 1))) { el.checked = false; return; }
    const was = aiOn(await getAiSources(), subject.slot, lz.id);
    await setAiLz(subject.slot, lz.id, now);
    if (needs) queueLernziele(subject, [lz]);
    if (!now) {
      cancelJob(subject.slot, lz.id);
      if (was && found.has(lz.id)) toast('These blocks are hidden now. Your progress is kept.', '', { label: 'Undo', onclick: async () => { await setAiLz(subject.slot, lz.id, true); render(); } });
    }
    render();
  });
}

// One line under a Lernziel: its topics, or what is being done for it right now.
function lzWorkLine(ctx, lz) {
  const { subject, aiCfg, found, ready, via, lang } = ctx;
  const line = h('div', { class: 'small lz-line' });
  const paint = () => {
    const j = jobOf(subject.slot, lz.id);
    const topics = found.get(lz.id) || [];
    line.replaceChildren();
    if (j?.state === 'error') {
      line.append(h('span', { class: 'say-error' }, `${friendlyError(j.msg).message} `),
        h('button', { class: 'btn ghost', onclick: () => { clearError(subject.slot, lz.id); queueLernziele(subject, [lz]); } }, 'Try again'));
    } else if (j) {
      line.append(h('span', { class: 'row muted' }, h('span', { class: 'spinner' }), j.msg));
    } else if (topics.length && aiOn(aiCfg, subject.slot, lz.id)) {
      line.append(...topics.flatMap((t, k) => [k ? ', ' : '', h('a', { href: `#/topic/${t.id}`, lang }, t.title)]));
    } else if (wanted(ctx, lz) && ready.has(lz.id)) {
      const rs = readyState(subject.slot);
      line.append(h('span', { class: 'muted' }, rs?.offline ? 'Offline. Added as soon as you are connected.' : `Adding the blocks…${rs ? ` (${rs.done} of ${rs.total})` : ''}`));
    } else if (WEB_LESSONS && via === 'chat' && wanted(ctx, lz)) {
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
const wanted = ({ subject, aiCfg }, lz) => aiOn(aiCfg, subject.slot, lz.id) && (lz.status !== 'covered' || aiCfg[subject.slot]?.lz?.[lz.id] === true);

// The free route for one Lernziel: copy prompt → claude.ai → paste the reply here.
function chatControls(subject, lz) {
  const key = `chat:${subject.slot}:${lz.id}`;
  const area = h('textarea', { class: 'input', placeholder: 'Paste the whole reply here', oninput: () => saveDraft(key, area.value) });
  const box = field('Claude’s reply', area);
  const importBtn = h('button', { class: 'btn primary', onclick: async () => {
    importBtn.disabled = true;
    try {
      const t = await importChatPack(subject, lz, area.value);
      await clearDraft(key);
      toast(`“${t.title}” added`, 'good');
      render();
    } catch (err) { box.error(friendlyError(err).message); importBtn.disabled = false; }
  } }, 'Make the topic');
  const paste = h('div', { class: 'stack', hidden: true }, box, importBtn);
  loadDraft(key).then((text) => { if (text) { area.value = text; paste.hidden = false; } });
  return h('div', { class: 'stack' },
    h('div', { class: 'muted' }, 'No blocks yet. 1. Copy the prompt. 2. Paste it into a new claude.ai chat with web search. 3. Paste the reply here.'),
    h('div', { class: 'btn-row' },
      copyButton('Copy prompt', () => chatSourcesPrompt(subject, lz, subjectLanguage(subject.optionId)), 'Prompt copied. Paste it into claude.ai.'),
      h('a', { class: 'btn', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener' }, 'Open claude.ai'),
      h('button', { class: 'btn', onclick: () => { paste.hidden = !paste.hidden; if (!paste.hidden) area.focus(); } }, 'Paste reply')),
    paste);
}

/* ---------------- Probeprüfung (trial exam) ---------------- */
async function trialTab(body, ctx) {
  const { subject, st } = ctx;
  const trials = await getTrials(subject.slot);
  const exam = st.syllabus.exam || {};
  body.append(h('p', { class: 'small muted' }, 'A ', de('Probeprüfung'), ' is a trial exam with real tasks from past sessions.'));

  if (!st.trialUnlocked) {
    const open = st.missing + st.partial, step = await nextHere(ctx);
    body.append(h('div', { class: 'card stack' },
      h('div', { class: 'row' }, icon('lock'), h('h2', { class: 'grow' }, 'Still locked')),
      h('p', { class: 'small muted' }, 'Opens when the block exams of this subject are passed. You get there one block at a time.'),
      bar(st.masteredPct),
      step ? h('a', { class: 'btn block btn-main', href: step.href }, h('b', null, 'Next: ', de(step.block.title)),
        h('span', null, `${step.label}${step.min ? `, about ${fmtMin(step.min)}` : ''}`)) : null,
      h('div', { class: 'btn-row' }, step ? null : h('a', { class: 'btn', href: `#/subject/${subject.slot}` }, 'Go on learning'),
        open ? h('a', { class: 'btn ghost', href: `#/subject/${subject.slot}?tab=lernziele&filter=open` }, `${open} without blocks`) : null)));
  }

  if (trials.length) {
    body.append(h('section', null, h('h2', null, 'Your trial exams'), trials.map((t) => {
      const best = t.attempts?.length ? Math.max(...t.attempts.map((a) => a.score / a.max)) : null;
      const points = t.questions.reduce((s, q) => s + q.points, 0);
      return h('div', { class: 'card stack' },
        h('div', { class: 'row' }, h('div', { class: 'grow' }, de(t.title, 'h3'),
          h('div', { class: 'small muted' }, `${plural(t.questions.length, 'task')}, ${plural(points, 'point')}${t.durationMinutes ? `, ${t.durationMinutes} min` : ''}`,
            best != null ? `. Best: ${percent(best)}, about grade ${swissGrade(best)}` : '')),
        h('button', { class: 'iconbtn', 'aria-label': `Delete ${t.title}`, onclick: async () => {
          if (!(await confirmDialog(`Delete “${t.title}” and its results?`, { ok: 'Delete', hold: true }))) return;
          await deleteTrial(t.id); await db.del('sources', `trial:${t.id}`); render();
        } }, icon('trash', 20))),
        st.trialUnlocked ? h('a', { class: 'btn primary block', href: `#/trial/${t.id}` }, t.attempts?.length ? 'Take it again' : 'Start') : null);
    })));
  }

  // Oral practice is always open: speaking about a topic helps long before the trial exam unlocks.
  body.append(h('a', { class: 'card link subject-more', href: `#/oral/${subject.slot}` }, h('div', { class: 'row' }, icon('speak'),
    h('div', { class: 'grow' }, h('h2', null, 'Oral exam practice'),
      h('div', { class: 'small muted' }, exam.oral ? 'Always open. One question as in the real oral exam, 2 to 3 minutes.' : 'Always open. There is no oral exam here, but saying it out loud makes it stick.')),
    icon('next', 18))));
  if (exam.written || exam.oral) {
    body.append(h('section', null, h('h2', null, 'The real exam'), h('dl', { class: 'exam-facts small' },
      exam.written ? [h('dt', null, 'Written'), de(exam.written, 'dd')] : null, exam.oral ? [h('dt', null, 'Oral'), de(exam.oral, 'dd')] : null)));
  }
  body.append(h('section', null, fold('Add a past exam', { open: st.trialUnlocked && !trials.length }, importTrial(subject, st))));
}

function importTrial(subject, st) {
  const known = new Set(st.syllabus.lernziele.map((x) => x.id));
  const store = async (raw, src) => {
    const t = { ...normalizeTrial(raw, subject, known), id: uid(), attempts: [], createdAt: Date.now(), sourceName: src?.name || '', hasFile: !!src?.blob };
    await saveTrial(t);
    if (src?.blob) await db.put('sources', { id: `trial:${t.id}`, blob: src.blob, name: src.name, type: src.blob.type || 'application/pdf' });
    toast(`Trial exam with ${plural(t.questions.length, 'task')} added`, 'good');
    render();
  };

  let source = null;
  const panel = h('div');
  const error = errorLine();
  const convert = h('button', { class: 'btn primary block', disabled: true }, 'Make a trial exam');
  const sources = listSources().filter((s) => s.id !== 'url');
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Where the exam comes from' });
  const select = (id) => {
    source = null; convert.disabled = true; error.textContent = '';
    seg.querySelectorAll('button').forEach((b) => { b.classList.toggle('on', b.dataset.id === id); b.setAttribute('aria-pressed', String(b.dataset.id === id)); });
    panel.replaceChildren();
    sources.find((s) => s.id === id).render(panel, (src) => { source = src; convert.disabled = !src; error.textContent = ''; });
  };
  sources.forEach((s) => seg.append(h('button', { 'data-id': s.id, onclick: () => select(s.id) }, s.label)));
  convert.addEventListener('click', async () => {
    error.textContent = '';
    if (!(await getSettings()).apiKey) {
      error.replaceChildren('This needs a Claude API key. ', h('a', { href: '#/settings?open=claude' }, 'Add it in Settings'), ', or use the free way below.');
      return;
    }
    convert.disabled = true;
    convert.replaceChildren(h('span', { class: 'spinner' }), ' Reading the exam, 1 to 3 minutes…');
    try { await store(await extractTrial(await withFileData(source), subject.name, st.syllabus.lernziele), source); } catch (e) {
      error.textContent = friendlyError(e).message;
      convert.disabled = false; convert.textContent = 'Make a trial exam';
    }
  });

  const area = h('textarea', { class: 'input', placeholder: 'Paste the whole reply here' });
  const box = field('Claude’s reply', area);
  select(sources[0].id);
  return h('div', { class: 'stack' },
    h('p', { class: 'small muted' }, 'The SBFI publishes real tasks from past sessions, protected with a password. Ask for access as a candidate, download the file for your subject and add the PDF here.'),
    h('div', { class: 'btn-row' },
      h('a', { class: 'btn', href: OFFICIAL.pastExamsAccess, target: '_blank', rel: 'noopener' }, 'Ask for access'),
      h('a', { class: 'btn', href: OFFICIAL.pastExams, target: '_blank', rel: 'noopener' }, 'Past exams')),
    seg, panel, convert, error,
    fold('No API key? Use a free Claude chat', {},
      h('ol', { class: 'small muted plain-steps' },
        h('li', null, 'Copy the prompt, paste it into a claude.ai chat and attach the exam PDF.'),
        h('li', null, 'Paste the whole reply below.')),
      h('div', { class: 'stack' },
        copyButton('Copy prompt', () => manualTrialPrompt(subject.name, st.syllabus.lernziele), 'Prompt copied'),
        box,
        h('button', { class: 'btn block', onclick: async () => {
          try { await store(readReply(area.value), null); } catch (e) { box.error(e.message); }
        } }, 'Make a trial exam'))));
}
