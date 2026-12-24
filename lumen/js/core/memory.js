// Memory echoes: spaced repetition for SINGLE questions (not whole blocks).
//
// Every question you answer — in the story, a quiz, Lightning T/F, an exam, an echo — is remembered
// per block in kv `mem:<blockId>` (synced). A Leitner box decides when it comes back:
//   wrong            → box 0, back tomorrow
//   right, guessing  → stays in its box, back tomorrow-ish (a lucky guess isn't knowledge yet)
//   right, sure      → one box up: back in 3, 7, 14, 30, 60 days
// "Sure but wrong" is flagged as a surprise: those come back first (hypercorrection effect).
import { db } from './db.js';
import { getBlock, getActivity, dayKey, hiddenIds, progressMap } from './store.js';
import { sample, shuffle } from './ui.js';

const DAY = 864e5;
export const INTERVALS = [1, 3, 7, 14, 30, 60]; // days until the next echo, per box
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

export function hashText(s) {
  let x = 5381;
  for (const c of String(s || '')) x = ((x << 5) + x + c.charCodeAt(0)) | 0;
  return (x >>> 0).toString(36);
}
// Stable keys: kind + hash of the question text. Kinds: s story, p practice, q quiz, x exam, f fact, c cloze, t term.
export const keyFor = (kind, text) => `${kind}:${hashText(text)}`;

/** The practice tasks of a story with their scene: [{ scene, task, key }]. */
export const practiceOf = (lb) => (lb?.story?.scenes || []).flatMap((sc, scene) => (sc.practice || []).map((task) => ({ scene, task, key: keyFor('p', task.prompt) })));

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
  const pool = [...new Set([...(lb.cloze || []).map((c) => c.answer), ...(lb.terms || []).map((t) => t.term)])];
  (lb.cloze || []).forEach((c) => {
    const distract = sample(pool.filter((x) => x.toLowerCase() !== c.answer.toLowerCase()), 3);
    if (distract.length >= 2) add('c', c.sentence, { prompt: c.sentence, options: [c.answer, ...distract], answer: 0, explain: c.hint, label: 'Fill the gap' });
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

function next(s, ok, sure, now) {
  const r = { box: 0, n: 0, wrong: 0, ...s, n: (s?.n || 0) + 1, last: now, ok: !!ok };
  // Again on the same day: right doesn't move it further up. Knowing it minutes later says little about next week.
  if (ok && s?.due && dayKey(new Date(s.last)) === dayKey(new Date(now))) return r;
  if (!ok) {
    r.box = 0; r.wrong++; r.flag = sure === true ? 'surprise' : null;
    r.due = startOfDay(now) + INTERVALS[0] * DAY;
  } else if (sure === false) {
    r.flag = null; // right, but guessed: not knowledge yet
    r.due = startOfDay(now) + INTERVALS[Math.min(r.box, 1)] * DAY;
  } else {
    r.flag = null;
    r.box = Math.min(INTERVALS.length - 1, r.box + 1);
    r.due = startOfDay(now) + INTERVALS[r.box] * DAY;
  }
  return r;
}

/** Record answers: [{ blockId, key, ok, sure }] (sure: true | false | null = not asked). */
export async function recordAnswers(list) {
  const now = Date.now();
  const byBlock = new Map();
  for (const a of list || []) {
    if (!a?.blockId || !a.key) continue;
    if (!byBlock.has(a.blockId)) byBlock.set(a.blockId, []);
    byBlock.get(a.blockId).push(a);
  }
  for (const [blockId, answers] of byBlock) {
    const m = await getMem(blockId);
    for (const a of answers) m.items[a.key] = next(m.items[a.key], !!a.ok, a.sure ?? null, now);
    await db.put('kv', { key: memKey(blockId), value: m });
  }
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
 * remembered from the old wording to the new one, question by question. Lists that changed length are left alone.
 * The old key stays as an empty marker without a due date, so a sync with another device can't bring it back.
 */
export async function carryMemory(oldLb, newLb) {
  if (!oldLb || !newLb) return 0;
  const row = await db.get('kv', memKey(newLb.id));
  if (!row?.value?.items) return 0;
  const before = row.value.items, items = { ...before };
  const now = textsOf(newLb);
  const kept = new Set(now.flatMap(([kind, list]) => list.map((t) => keyFor(kind, t))));
  let moved = 0;
  textsOf(oldLb).forEach(([kind, list], k) => {
    const fresh = now[k][1];
    if (fresh.length !== list.length) return;
    list.forEach((text, i) => {
      const from = keyFor(kind, text), to = keyFor(kind, fresh[i]);
      const s = before[from];
      if (from === to || kept.has(from) || !s?.due) return;
      if (!before[to]) items[to] = s;
      items[from] = { ...s, due: null, flag: null, last: (s.last || 0) + 1 };
      moved++;
    });
  });
  if (moved) await db.put('kv', { key: memKey(newLb.id), value: { ...row.value, items } });
  return moved;
}

/** Only blocks whose story you finished get refreshers: an unfinished one starts again anyway. */
const finishedIds = async () => new Set([...(await progressMap()).values()].filter((p) => p.storyDone || p.examPassed).map((p) => p.id));

/** Memory of every finished block you can see (blocks whose "Generate with Claude" switch is off are left out). */
export async function allMemory() {
  const [rows, hidden, finished] = await Promise.all([db.all('kv'), hiddenIds(), finishedIds()]);
  return rows.filter((r) => String(r.key).startsWith('mem:') && finished.has(r.key.slice(4)) && !hidden.blocks.has(r.key.slice(4)))
    .map((r) => ({ blockId: r.key.slice(4), items: r.value?.items || {} }));
}

/** Echoes due now, most important first (surprises, then the most overdue), spread over different blocks. */
export async function dueEchoes({ limit = 3, now = Date.now(), skipBlocks = [], only = null } = {}) {
  const due = [];
  for (const { blockId, items } of await allMemory()) {
    if (skipBlocks.includes(blockId) || (only && !only.has(blockId))) continue;
    for (const [key, s] of Object.entries(items)) if (s.due && s.due <= now) due.push({ blockId, key, s });
  }
  due.sort((a, b) => (b.s.flag === 'surprise') - (a.s.flag === 'surprise') || a.s.due - b.s.due || b.s.wrong - a.s.wrong);
  return resolve(due, limit);
}
export async function countDue(now = Date.now()) {
  let n = 0;
  for (const { items } of await allMemory()) for (const s of Object.values(items)) if (s.due && s.due <= now) n++;
  return n;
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

/** Warm-up: questions about what you did on your last study day before today (yesterday, usually). */
export async function warmupItems(limit = 3, only = null) {
  const today = dayKey();
  const [{ blocks: hidden }, finished] = await Promise.all([hiddenIds(), finishedIds()]);
  const log = (await getActivity()).filter((a) => a.day < today && a.blockId && finished.has(a.blockId) && !hidden.has(a.blockId) && (!only || only.has(a.blockId)));
  if (!log.length) return { day: null, items: [] };
  const lastDay = log[log.length - 1].day;
  const blockIds = [...new Set(log.filter((a) => a.day === lastDay).map((a) => a.blockId))];
  const mem = new Map((await allMemory()).map((m) => [m.blockId, m.items]));
  const picks = [];
  for (const blockId of shuffle(blockIds)) {
    const lb = await getBlock(blockId);
    const items = itemsOf(lb);
    if (!items.length) continue;
    const seen = mem.get(blockId) || {};
    // Prefer questions you met that day (recall, not first exposure); else anything from the block.
    const met = items.filter((x) => seen[x.key] && dayKey(new Date(seen[x.key].last)) === lastDay);
    picks.push({ lb, pool: shuffle(met.length ? met : items) });
  }
  const out = [];
  for (let round = 0; out.length < limit && picks.some((p) => p.pool.length); round++) {
    for (const p of picks) {
      if (out.length >= limit) break;
      const item = p.pool.shift();
      if (item) out.push({ item, lb: p.lb });
    }
  }
  return { day: lastDay, items: out };
}
