// The rules behind the Matura setup, without any screen: what is asked, which choices clash, which dates are possible,
// and what happens to material when a subject is swapped.
import { SLOTS, DEFAULT_CONFIG, subjectsFor } from '../data/matura.js';
import { dateKey, getAiSources, getCoverage } from '../core/store.js';
import { db } from '../core/db.js';

const slotOf = (id) => SLOTS.find((s) => s.id === id);
export const optionOf = (slotId, optionId) => slotOf(slotId)?.options.find((o) => o.id === optionId) || null;

/** The real decisions, in the order they are asked. */
export const CHOICES = [
  { id: 'kunst', ask: 'Music or visual arts?', name: 'Kunst', gloss: 'music or visual arts' },
  { id: 'landessprache', ask: 'Which second national language?', name: 'Zweite Landessprache', gloss: 'second national language' },
  { id: 'sprache3', ask: 'Which third language?', name: 'Dritte Sprache', gloss: 'third language' },
  { id: 'schwerpunkt', ask: 'What is your main elective?', name: 'Schwerpunktfach', gloss: 'main elective' },
  { id: 'ergaenzung', ask: 'What is your second elective?', name: 'Ergänzungsfach', gloss: 'second elective' },
];
export const STEPS = [...CHOICES.map((c) => c.id), 'level', 'part1', 'part2'];
/** Every question in words, also for Home when the setup was left halfway. */
export const ASK = {
  ...Object.fromEntries(CHOICES.map((c) => [c.id, c.ask])),
  level: 'One subject on the extended level?', part1: 'When is your first exam part?', part2: 'And the second part?',
};
export const FIXED = SLOTS.filter((s) => s.options.length === 1).map((s) => s.options[0].name);
export const LEVELS = SLOTS.filter((s) => s.level).map((s) => s.id);

/* ---------- choices that clash ---------- */
const base = (id = '') => id.replace(/^(sf|ef)-/, '');
const PARTS = { 'bio-chemie': ['biologie', 'chemie'], 'physik-am': ['physik', 'am'], ppp: ['philosophie', 'pp'] };
const ARTS = ['musik', 'bg'];

/** Does this option clash with another choice? { slot, hard, text } or null. hard = not possible, otherwise: worth a check. */
export function clash(slotId, optionId, choices) {
  if (!optionId) return null;
  const say = (slot, hard, text) => ({ slot, hard, text });
  const label = (id) => CHOICES.find((c) => c.id === id).name;
  const pair = { landessprache: 'sprache3', sprache3: 'landessprache' }[slotId];
  if (pair && choices[pair] === optionId) return say(pair, true, `Already your ${label(pair)}`);
  const other = { schwerpunkt: 'ergaenzung', ergaenzung: 'schwerpunkt' }[slotId];
  if (other && choices[other]) {
    const [sf, ef] = (slotId === 'schwerpunkt' ? [optionId, choices[other]] : [choices[other], optionId]).map(base);
    if (sf === ef || (sf === 'bio-chemie' && PARTS[sf].includes(ef))) return say(other, true, `Same subject as your ${label(other)}`);
    if (PARTS[sf]?.includes(ef) || (ARTS.includes(sf) && ARTS.includes(ef))) {
      return say(other, false, `Close to your ${label(other)}: check that this pair is allowed`);
    }
  }
  if (slotId === 'schwerpunkt') {
    const same = ['landessprache', 'sprache3'].find((id) => choices[id] === base(optionId));
    if (same) return say(same, false, `Also your ${label(same)}: check that this is allowed`);
  }
  return null;
}
export const hardClash = (slotId, choices) => { const c = clash(slotId, choices[slotId], choices); return c?.hard ? c : null; };

/* ---------- dates ---------- */
// Sessions are held twice a year. The exact days change, so these are the earliest usual ones.
const SESSIONS = [[1, 15], [8, 20]];
const sessions = (year) => SESSIONS.map(([m, d]) => `${year}-${String(m).padStart(2, '0')}-${d}`);
const allSessions = (today) => { const y = +today.slice(0, 4); return [y - 1, y, y + 1, y + 2, y + 3].flatMap(sessions); };
const inDays = (today, n) => { const [y, m, d] = today.split('-').map(Number); return dateKey(new Date(y, m - 1, d + n, 12)); };

/** A sensible date for somebody who doesn't know it yet: at least half a year to learn; part 2 one session after part 1. */
export function assumedDate(part, part1 = '', today = dateKey()) {
  const half = inDays(today, 182);
  const first = allSessions(today).find((x) => x >= half);
  if (part === 1) return first;
  return part1 && part1 >= today ? allSessions(part1).find((x) => x > inDays(part1, 60)) : first;
}
/** The last session that is over: for a part that was already taken. */
export const lastSession = (today = dateKey()) => allSessions(today).filter((x) => x < today).at(-1);

/** With both parts in one session, the second one may begin a few days before the first (summer 2027: 12 and 16 August). */
const ONE_SESSION = 30;
const tooEarly = (part1, part2) => !!part1 && !!part2 && part2 < inDays(part1, -ONE_SESSION);

/** What is wrong with a date, in words for the field, or '' when it is fine. */
export function dateProblem(part, iso, dates, today = dateKey()) {
  if (!iso) return 'Enter the whole date, or use one of the buttons below.';
  if (iso < today) return 'This day has already passed. Enter a day from today on.';
  if (+iso.slice(0, 4) > +today.slice(0, 4) + 6) return 'That is more than six years away. Check the year.';
  if (part === 2 && tooEarly(dates.part1, iso)) return `This is before your first part (${niceDate(dates.part1)}).`;
  return '';
}
export const niceDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* ---------- the draft ----------
   { choices, level: 'none' | slot, dates: { part1, part2 }, same: both parts in one session, assumed: { part1, part2 } } */
export function draftFrom(config) {
  if (!config?.configured) return { choices: {}, level: null, dates: {}, assumed: {}, same: false };
  const { part1 = '', part2 = '' } = config.dates || {};
  return {
    choices: Object.fromEntries(CHOICES.map(({ id }) => [id, config.choices[id]])),
    level: LEVELS.find((id) => config.levels?.[id] === 'erweitert') || 'none',
    dates: { part1, part2 }, assumed: { ...(config.assumed || {}) }, same: !!part1 && !part2,
  };
}
export function isOpen(step, d) {
  if (step === 'level') return !d.level;
  if (step === 'part1') return !d.dates.part1;
  if (step === 'part2') return !d.dates.part2 && !d.same;
  return !d.choices[step] || !!hardClash(step, d.choices);
}
/** Part 2 a session before part 1 can only happen when part 1 is changed afterwards. */
export const datesClash = (d) => !d.same && tooEarly(d.dates.part1, d.dates.part2);
export const isComplete = (d) => STEPS.every((s) => !isOpen(s, d)) && !datesClash(d);

export function configFrom(d, saved) {
  return {
    ...DEFAULT_CONFIG, ...(saved || {}),
    choices: { ...DEFAULT_CONFIG.choices, ...(saved?.choices || {}), ...d.choices },
    levels: d.level && d.level !== 'none' ? { [d.level]: 'erweitert' } : {},
    dates: { part1: d.dates.part1 || '', part2: d.same ? '' : d.dates.part2 || '' },
    assumed: { ...(d.assumed.part1 && { part1: true }), ...(d.assumed.part2 && !d.same && { part2: true }) },
    configured: true,
  };
}
const facts = (c) => JSON.stringify([c.choices, c.levels, c.dates, c.assumed || {}]);
export const isChanged = (d, saved) => !saved?.configured || facts(configFrom(d, saved)) !== facts(configFrom(draftFrom(saved), saved));

/* ---------- swapping a subject ----------
   Topics, coverage and switches belong to a place ("Schwerpunktfach"), so a swap has to put them aside. They come back
   when you swap back. Ready-made topics stay where they are; matura/model.js only shows those of the chosen subject. */
const swaps = (saved, next) => (saved?.configured ? CHOICES.map((c) => c.id) : [])
  .filter((slot) => saved.choices[slot] && saved.choices[slot] !== next.choices[slot])
  .map((slot) => ({ slot, was: saved.choices[slot], is: next.choices[slot] }));

/** Your own topics (not ready-made, not found by Claude) that a swap would leave without a subject. */
export async function ownTopics(slot) { return (await db.all('topics')).filter((t) => t.subjectId === slot && !t.found); }

export async function saveSetup(d, saved) {
  const next = configFrom(d, saved);
  const changed = swaps(saved, next);
  const topics = changed.length ? await db.all('topics') : [];
  const touched = [], records = [{ key: 'matura', value: next }];
  const cfg = await getAiSources();
  for (const { slot, was, is } of changed) {
    for (const t of topics) {
      const { filed, ...rest } = t;
      if (t.subjectId === slot && !t.found) touched.push({ ...rest, subjectId: null, filed: { slot, option: was } });
      else if (filed?.slot === slot && filed.option === is) touched.push({ ...rest, subjectId: slot });
      else if (t.found?.slot === slot && !t.found.option) touched.push({ ...t, found: { ...t.found, option: was } });
      // The same language moved from one place to the other: its ready-made topics move along.
      else if (t.found?.option === is && t.found.slot !== slot && next.choices[t.found.slot] !== is) {
        touched.push({ ...t, subjectId: slot, found: { ...t.found, slot } });
      }
    }
    const aside = await getCoverage(`${slot}@${is}`);
    records.push({ key: `coverage:${slot}@${was}`, value: await getCoverage(slot) }, { key: `coverage:${slot}`, value: aside });
    const now = Date.now();
    const old = cfg[slot];
    if (old) cfg[`${slot}@${was}`] = { ...old, at: now };
    const back = cfg[`${slot}@${is}`];
    const on = Object.fromEntries(Object.keys(back?.lz || {}).map((id) => [id, now]));
    cfg[slot] = back ? { ...back, at: now, lzAt: on } : { all: old ? !!old.all : true, at: now, lz: {}, lzAt: {} };
  }
  // The first setup brings the ready-made blocks along; they can be switched off per subject.
  if (!saved?.configured) for (const s of subjectsFor(next)) cfg[s.slot] ||= { all: true, at: Date.now(), lz: {}, lzAt: {} };
  records.push({ key: 'aiSources', value: cfg });
  if (touched.length) await db.putMany('topics', touched);
  await db.putMany('kv', records);
  return next;
}
