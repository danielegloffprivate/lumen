// Questions that come back: spaced repetition for SINGLE questions (not whole blocks).
//
// Every question you answer — in the story, a quiz, an exam, a warm-up — is remembered per block in
// kv `mem:<blockId>` (synced). A Leitner box decides when it comes back:
//   wrong            → box 0, back on the next study day, before anything else
//   right, guessing  → stays in its box, back soon (a lucky guess isn't knowledge yet)
//   right, sure      → one box up: back in 3, 7, 14, 30, 60 days
//   right, but early → nothing moves: knowing it after one day says little about two weeks
// "Sure but wrong" is flagged as a surprise: those come back first (hypercorrection effect).
//
// Not everything comes back, or the pile would grow without end: a question you get right the first time joins only
// while its block has few waiting (PER_BLOCK). Mistakes always join. item = { box, n, wrong, last, ok, due, flag,
// guess, fixed: when a mistake was put right on a later day, stuck: when it had been right three times, days apart }.
import { db, onAnyChange } from './db.js';
import { getBlock, getActivity, dayKey, addDays, DAY_STARTS, hiddenIds, progressMap } from './store.js';
import { sample, shuffle } from './ui.js';
import { wrongOptions } from '../games/gaps.js';

const DAY = 864e5;
export const INTERVALS = [1, 3, 7, 14, 30, 60]; // days until a question comes back, per box
const PER_BLOCK = 8;  // questions of one block that wait at the same time, not counting mistakes
const STUCK_BOX = 3;  // right three times with days between: it stuck
/** The start of the study day n days after the one `t` belongs to. */
const dayStart = (t, n) => new Date(`${addDays(dayKey(new Date(t)), n)}T00:00:00`).setHours(DAY_STARTS);

export function hashText(s) {
  let x = 5381;
  for (const c of String(s || '')) x = ((x << 5) + x + c.charCodeAt(0)) | 0;
  return (x >>> 0).toString(36);
}
// Stable keys: kind + hash of the question text. Kinds: s story, p practice, q quiz, x exam, f fact, c cloze, t term.
export const keyFor = (kind, text) => `${kind}:${hashText(text)}`;

/** The practice tasks of a story with their scene: [{ scene, task, key }]. */
export const practiceOf = (lb) => (lb?.story?.scenes || []).flatMap((sc, scene) => (sc.practice || []).map((task) => ({ scene, task, key: keyFor('p', task.prompt) })));

/** The answer of a gap (first) and up to three wrong words from the same block, or null if there are too few. */
export function gapOptions(lb, c) {
  const wrong = wrongOptions(lb, c.answer);
  return wrong.length >= 2 ? [c.answer, ...wrong] : null;
}

/** Every question of a block that can come back as an echo: [{ key, blockId, prompt, options, answer, explain, label }].
 *  Typed practice tasks have `task` instead of options (see core/task.js). */
export function itemsOf(lb) {
  if (!lb) return [];
  const out = [];
  const add = (kind, text, q) => out.push({ key: keyFor(kind, text), blockId: lb.id, ...q });
  // A scene's own question often needs the scene's text ("How fast is the drone?"). Its practice tasks stand on
  // their own and come back instead; scenes without practice bring their text along (context).
  (lb.story?.scenes || []).forEach((sc) => {
    const c = sc.challenge;
    if (c && !sc.practice?.length && !c.exercise && c.options?.length) add('s', c.prompt, { context: sc.narration, prompt: c.prompt, options: c.options, answer: c.answer, explain: c.explain });
  });
  practiceOf(lb).forEach(({ task: t }) => add('p', t.prompt, t.type === 'choice' ? { prompt: t.prompt, options: t.options, answer: t.answer, explain: t.explain } : { prompt: t.prompt, task: t, explain: t.explain }));
  (lb.quiz || []).forEach((q) => add('q', q.question, { prompt: q.question, options: q.options, answer: q.answer, explain: q.explain }));
  (lb.exam || []).forEach((q) => add('x', q.question, { prompt: q.question, options: q.options, answer: q.answer, explain: q.explain }));
  (lb.facts || []).forEach((f) => add('f', f.statement, { prompt: f.statement, options: ['True', 'False'], answer: f.isTrue ? 0 : 1, explain: f.explain, label: 'True or false?' }));
  (lb.cloze || []).forEach((c) => {
    if (c.exact) return add('c', c.sentence, { prompt: c.sentence, explain: c.hint, task: { type: 'gap', prompt: c.sentence, answers: [c.answer], hint: c.hint, explain: c.hint, exact: true } });
    const options = gapOptions(lb, c);
    if (options) add('c', c.sentence, { prompt: c.sentence, options, answer: 0, explain: c.hint, label: 'Fill the gap' });
  });
  const terms = lb.terms || [];
  if (terms.length >= 3) terms.forEach((t) => {
    const distract = sample(terms.filter((x) => x.term !== t.term), 3).map((x) => x.definition);
    add('t', t.term, { prompt: `What does **${t.term}** mean?`, options: [t.definition, ...distract], answer: 0, explain: '' });
  });
  return out;
}

const memKey = (blockId) => `mem:${blockId}`;
export async function getMem(blockId) {
  return { items: {}, ...((await db.get('kv', memKey(blockId)))?.value || {}) };
}

/** A mistake that hasn't been put right on a later day yet. */
export const isMissed = (s) => !!s?.due && !s.box && s.wrong > 0;

/** The question's state after an answer. room: may a question that was right the first time join the ones that come back? */
export function nextState(s, ok, sure, now, room = true) {
  const r = { box: 0, n: 0, wrong: 0, ...s, n: (s?.n || 0) + 1, last: now, ok: !!ok, guess: ok && sure === false };
  if (!ok) return { ...r, box: 0, wrong: r.wrong + 1, flag: sure === true ? 'surprise' : null, due: dayStart(now, INTERVALS[0]), fixed: null, stuck: null };
  if (s?.due && s.due > now) return r; // early: right doesn't move it further away
  r.flag = null;
  if (sure === false) return { ...r, due: dayStart(now, INTERVALS[Math.min(r.box, 1)]) };
  if (s && !s.due) return r; // it never joined the ones that come back, and it is still known
  if (isMissed(s)) r.fixed = now;
  r.box = Math.min(INTERVALS.length - 1, r.box + 1);
  if (r.box >= STUCK_BOX) r.stuck ||= now;
  r.due = s || room ? dayStart(now, INTERVALS[r.box]) : null;
  return r;
}

// "My answer means the same" takes the wrong answer back: the state before it, while the question is still on the screen.
const before = new Map();
/** The state after a wrong answer was counted as right: as if it had been right, coming back soon. It is no mistake. */
function corrected(was, now, room) {
  const s = nextState(was, true, false, now, room);
  return isMissed(s) ? { ...s, box: 1, fixed: now, flag: null, due: dayStart(now, INTERVALS[1]) } : s;
}

// Right the first time: the first few of a block join, then every third, so all scenes are represented.
function roomFor(items, key) {
  const waiting = Object.entries(items).filter(([k, s]) => s.due && !k.startsWith('s:') && !isMissed(s)).length; // (older versions kept scene questions that are never asked)
  return waiting < PER_BLOCK / 2 || (waiting < PER_BLOCK && parseInt(key.slice(2), 36) % 3 === 0);
}

/** A question from before the block was restarted: you just read about it again, so it comes back soon, whatever its box was. */
const afterRestart = (s, now) => (s.due ? { ...s, box: 0, wrong: isMissed(s) ? s.wrong : 0, due: now } : undefined);

/** Record answers: [{ blockId, key, ok, sure, change }] (sure: true | false | null = not asked; change: this replaces the last answer). */
export function recordAnswers(list) {
  const now = Date.now();
  const byBlock = new Map();
  for (const a of list || []) {
    if (!a?.blockId || !a.key) continue;
    if (!byBlock.has(a.blockId)) byBlock.set(a.blockId, []);
    byBlock.get(a.blockId).push(a);
  }
  if (!byBlock.size) return Promise.resolve();
  // One step, so two quick answers, another tab and the sync can't overwrite each other.
  return db.atomic(['kv', 'progress'], async (t) => {
    const epoch = (await t.get('kv', 'journey'))?.value?.epoch;
    for (const [blockId, answers] of byBlock) {
      const row = await t.get('kv', memKey(blockId)), items = { ...row?.value?.items };
      const restarted = (await t.get('progress', blockId))?.restartedAt || 0;
      for (const a of answers) {
        const id = `${blockId}|${a.key}`, room = roomFor(items, a.key);
        if (a.change && before.has(id)) { items[a.key] = corrected(before.get(id), now, room); before.delete(id); continue; }
        if (items[a.key]?.last < restarted) items[a.key] = afterRestart(items[a.key], now);
        if (!a.ok) before.set(id, items[a.key]); else before.delete(id);
        items[a.key] = nextState(items[a.key], !!a.ok, a.sure ?? null, now, room);
      }
      const next = { key: memKey(blockId), value: { ...row?.value, items } };
      if (!row && epoch) next.epoch = epoch; // which journey it belongs to (sync/merge.js)
      t.put('kv', next);
    }
  });
}
export const recordAnswer = (a) => recordAnswers([a]);

// Every question text of a block with its kind, by position.
const textsOf = (lb) => [
  ['s', (lb?.story?.scenes || []).map((sc) => sc.challenge?.prompt)],
  ['p', practiceOf(lb).map((x) => x.task.prompt)],
  ['q', (lb?.quiz || []).map((q) => q.question)],
  ['x', (lb?.exam || []).map((q) => q.question)],
  ['f', (lb?.facts || []).map((f) => f.statement)],
  ['c', (lb?.cloze || []).map((c) => c.sentence)],
  ['t', (lb?.terms || []).map((t) => t.term)],
];

/**
 * A block got new wording (an updated ready-made pack). Keys come from the question text, so move what is
 * remembered from the old wording to the new one, question by question. In a list that changed length only the same wording stays.
 * The old key stays as an empty marker without a due date, so a sync with another device can't bring it back.
 */
export async function carryMemory(oldLb, newLb, t = db) {
  if (!oldLb || !newLb) return 0;
  const row = await t.get('kv', memKey(newLb.id));
  if (!row?.value?.items) return 0;
  const before = row.value.items, items = { ...before };
  const now = textsOf(newLb);
  const kept = new Set(now.flatMap(([kind, list]) => list.map((t) => keyFor(kind, t))));
  let moved = 0;
  textsOf(oldLb).forEach(([kind, list], k) => {
    const fresh = now[k][1];
    if (fresh.length !== list.length) { // no telling which became which: what is gone stops coming back
      for (const from of list.map((text) => keyFor(kind, text))) {
        if (kept.has(from) || !before[from]?.due) continue;
        items[from] = { ...before[from], due: null, flag: null, last: (before[from].last || 0) + 1 };
        moved++;
      }
      return;
    }
    list.forEach((text, i) => {
      const from = keyFor(kind, text), to = keyFor(kind, fresh[i]);
      const s = before[from];
      if (from === to || kept.has(from) || !s?.due) return;
      if (!before[to]) items[to] = s;
      items[from] = { ...s, due: null, flag: null, last: (s.last || 0) + 1 };
      moved++;
    });
  });
  if (moved) await t.put('kv', { key: memKey(newLb.id), value: { ...row.value, items } });
  return moved;
}

/** Only blocks whose story you finished: an unfinished one asks about its own scenes when it goes on. */
const finishedIds = async () => [...(await progressMap()).values()].filter((p) => p.storyDone || p.examPassed).map((p) => p.id);

// What really comes back of a block: every mistake, and at most PER_BLOCK others (older versions let everything join).
// A scene's own question comes back only if the scene has no practice tasks (itemsOf): `asked` has the keys of those.
function comingBack(items, asked) {
  const list = Object.entries(items).filter(([k, s]) => s.due && (!k.startsWith('s:') || asked.has(k)));
  const rest = list.filter(([, s]) => !isMissed(s)).sort((a, b) => a[1].due - b[1].due).slice(0, PER_BLOCK);
  return Object.fromEntries([...list.filter(([, s]) => isMissed(s)), ...rest]);
}

// Block → the keys of its scene questions that come back. Worked out once, until the block changes.
const sceneKeys = new Map(), NONE = new Set();
onAnyChange((changes) => {
  if (!Array.isArray(changes)) return sceneKeys.clear();
  for (const { store, key } of changes) if (store === 'blocks') { if (key == null) sceneKeys.clear(); else sceneKeys.delete(key); }
  return undefined;
});
async function askedScenes(blockId, items) {
  if (!Object.entries(items).some(([k, s]) => s.due && k.startsWith('s:'))) return NONE;
  if (!sceneKeys.has(blockId)) {
    const p = getBlock(blockId).then((lb) => new Set(itemsOf(lb).map((x) => x.key).filter((k) => k.startsWith('s:'))));
    sceneKeys.set(blockId, p);
    p.catch(() => { if (sceneKeys.get(blockId) === p) sceneKeys.delete(blockId); });
  }
  return sceneKeys.get(blockId);
}

// What is remembered of these blocks: Map id → items. Many blocks are read in one go, that is much faster on a phone.
async function itemsFor(ids) {
  const want = new Set(ids);
  const rows = ids.length > 20 ? await db.prefix('kv', memKey('')) : await Promise.all(ids.map((id) => db.get('kv', memKey(id))));
  return new Map(rows.filter(Boolean).map((r) => [r.key.slice(4), r.value?.items || {}]).filter(([id]) => want.has(id)));
}

/** What is remembered of every question of the finished blocks, for counting (matura/wins.js). */
export async function allItems() {
  const rows = await Promise.all((await finishedIds()).map((id) => db.get('kv', memKey(id))));
  return rows.flatMap((r) => Object.values(r?.value?.items || {}));
}

/** The questions that come back, per finished block you can see: [{ blockId, items: { key: state } }]. */
export async function allMemory() {
  const [hidden, finished] = await Promise.all([hiddenIds(), finishedIds()]);
  const ids = finished.filter((id) => !hidden.blocks.has(id));
  const all = await itemsFor(ids);
  const list = await Promise.all(ids.map(async (blockId) => {
    const items = all.get(blockId) || {};
    return { blockId, items: comingBack(items, await askedScenes(blockId, items)) };
  }));
  return list.filter((m) => Object.keys(m.items).length);
}

/** Mistakes not put right yet: [{ blockId, key, s }], newest first. only: Set of block ids. */
export async function openMistakes(only = null) {
  return (await allMemory()).filter((m) => !only || only.has(m.blockId))
    .flatMap(({ blockId, items }) => Object.entries(items).filter(([, s]) => isMissed(s)).map(([key, s]) => ({ blockId, key, s })))
    .sort((a, b) => b.s.last - a.s.last);
}
/** The open mistakes of one block as questions to ask, for the round before the next exam. */
export async function missedItems(blockId, limit = 10) {
  const [lb, { items }] = await Promise.all([getBlock(blockId), getMem(blockId)]);
  return itemsOf(lb).filter((x) => isMissed(items[x.key]))
    .sort((a, b) => (items[b.key].flag === 'surprise') - (items[a.key].flag === 'surprise') || items[b.key].last - items[a.key].last).slice(0, limit);
}

// Mistakes first: surprises, then the ones due today (yesterday's), then older ones. After them the youngest: they are
// forgotten the fastest. When more is due than a day can hold, the ones you have known for weeks are the ones that wait.
const youngFirst = (a, b) => (a.s.box || 0) - (b.s.box || 0) || a.s.due - b.s.due;
const mistakesFirst = (now) => (a, b) => (b.s.flag === 'surprise') - (a.s.flag === 'surprise')
  || (now - b.s.due < DAY) - (now - a.s.due < DAY) || a.s.due - b.s.due;

// The keys of a block's questions that can be asked, worked out once per block object.
const keysOf = new WeakMap();
const askable = (lb) => { if (!keysOf.has(lb)) keysOf.set(lb, new Set(itemsOf(lb).map((x) => x.key))); return keysOf.get(lb); };

/**
 * Once more before the exam: every finished block gets up to PER_BLOCK of its questions asked again since `since`.
 * final: [{ lb, since }]. Every block has its weakest question first, then every block its second one, and so on.
 */
async function onceMore(final) {
  if (!final?.length) return [];
  const finished = new Set(await finishedIds()), blocks = final.filter((f) => finished.has(f.lb.id)), out = [];
  const all = await itemsFor(blocks.map((f) => f.lb.id));
  for (const { lb, since } of blocks) {
    const list = Object.entries(all.get(lb.id) || {}).filter(([key]) => askable(lb).has(key));
    const again = list.filter(([, s]) => s.last < since)
      .sort(([, a], [, b]) => isMissed(b) - isMissed(a) || (a.box || 0) - (b.box || 0) || a.last - b.last);
    again.slice(0, Math.max(0, PER_BLOCK - (list.length - again.length))).forEach(([key, s], turn) => out.push({ blockId: lb.id, key, s, turn }));
  }
  return out.sort((a, b) => a.turn - b.turn || (a.s.box || 0) - (b.s.box || 0) || a.s.last - b.s.last);
}

/** How many questions wait now: { all, last }. last: the last round before an exam (final, see onceMore); all: with the ones that are due. */
export async function countWaiting({ now = Date.now(), only = null, final = null } = {}) {
  const ids = new Set((await onceMore(final)).map((d) => `${d.blockId}|${d.key}`)), last = ids.size;
  for (const { blockId, items } of await allMemory()) {
    if (!only || only.has(blockId)) for (const [key, s] of Object.entries(items)) if (s.due <= now) ids.add(`${blockId}|${key}`);
  }
  return { all: ids.size, last };
}

/** Questions to ask now, spread over different blocks: every mistake that is due, then the last round before an exam
    (final, see onceMore), then the rest that is due. mistakesOnly: there is no time for anything else. */
export async function dueEchoes({ limit = 3, now = Date.now(), skipBlocks = [], only = null, final = null, mistakesOnly = false } = {}) {
  const due = [];
  for (const { blockId, items } of await allMemory()) {
    if (skipBlocks.includes(blockId) || (only && !only.has(blockId))) continue;
    for (const [key, s] of Object.entries(items)) if (s.due <= now) due.push({ blockId, key, s });
  }
  const missed = due.filter((d) => isMissed(d.s)).sort(mistakesFirst(now));
  const out = await resolve(missed, limit), has = (d) => out.some((o) => o.lb.id === d.blockId && o.item.key === d.key);
  if (mistakesOnly || out.length >= limit) return out;
  out.push(...await resolve((await onceMore(final)).filter((d) => !has(d)), limit - out.length));
  const rest = due.filter((d) => !isMissed(d.s) && !has(d)).sort(youngFirst);
  return out.length < limit ? [...out, ...await resolve(rest, limit - out.length)] : out;
}
export async function countDue(now = Date.now(), only = null) {
  return (await allMemory()).filter((m) => !only || only.has(m.blockId)).reduce((n, m) => n + Object.values(m.items).filter((s) => s.due <= now).length, 0);
}

// Turn { blockId, key } into playable items, at most `limit`, one per block first (variety), then fill up.
async function resolve(list, limit) {
  const blocks = new Map();
  const out = [];
  const used = new Set();
  for (const pass of [0, 1]) {
    for (const d of list) {
      if (out.length >= limit) break;
      if (used.has(`${d.blockId}|${d.key}`)) continue;
      if (pass === 0 && out.some((o) => o.lb.id === d.blockId)) continue;
      if (!blocks.has(d.blockId)) blocks.set(d.blockId, await getBlock(d.blockId));
      const lb = blocks.get(d.blockId);
      const item = itemsOf(lb).find((x) => x.key === d.key);
      if (!item) continue;
      used.add(`${d.blockId}|${d.key}`);
      out.push({ item, lb, flag: d.s?.flag });
    }
  }
  return out;
}

/**
 * Warm-up: questions about what you did on your last study day before today. Mistakes first, then guesses, then what
 * is due, then anything else you met that day; the blocks take turns inside each group.
 */
export async function warmupItems(limit = 3, only = null) {
  const today = dayKey(), now = Date.now();
  const [{ blocks: hidden }, ids] = await Promise.all([hiddenIds(), finishedIds()]);
  const finished = new Set(ids);
  const log = (await getActivity()).filter((a) => a.day < today && a.blockId && finished.has(a.blockId) && !hidden.has(a.blockId) && (!only || only.has(a.blockId)));
  if (!log.length) return { day: null, items: [] };
  const lastDay = log[log.length - 1].day;
  const blockIds = shuffle([...new Set(log.filter((a) => a.day === lastDay).map((a) => a.blockId))]);
  const groups = [[], [], [], [], []];
  for (const blockId of blockIds) {
    const [lb, { items: seen }] = await Promise.all([getBlock(blockId), getMem(blockId)]);
    let turn = 0;
    for (const item of shuffle(itemsOf(lb))) {
      const s = seen[item.key];
      const g = isMissed(s) ? 0 : s?.guess ? 1 : s?.due && s.due <= now ? 2 : s && dayKey(new Date(s.last)) === lastDay ? 3 : 4;
      groups[g].push({ item, lb, flag: s?.flag, turn: turn++ });
    }
  }
  const items = groups.flatMap((g) => g.sort((a, b) => a.turn - b.turn)).slice(0, limit).map(({ turn, ...x }) => x);
  return { day: lastDay, items };
}
