// Mega Story: one campaign through all Matura subjects. You never choose — Lumen does.
//
// One EPISODE per day: it lasts until you've done today's minimum from the study plan, plus a bit
// (EXTRA), so one episode = enough for the day. An episode is a chain of short STEPS:
//  • the most urgent subject according to your study plan comes first,
//  • a story you started is finished first, because an unfinished one starts again the next day (see freshProgress),
//  • otherwise subjects alternate (never the same twice in a row — interleaving helps memory),
//  • at the latest every 3rd step (but never inside a story) is a quick review of something you finished a while ago (spaced repetition: a block comes back
//    after 3 days, then 6, 12, 24, 30 — each review doubles the gap),
//  • now and then: "Teach it back" (at least 5 steps apart) or a short oral exam question (at least 8 apart) — each
//    one waits for the next free step instead of being lost when a review takes its turn,
//  • every 10th step, if a subject still has Lernziele without blocks: a step to fill that gap,
//  • a block you're stuck on can be skipped for now ("Skip for now": it comes back in 2 days),
//  • after a failed exam you can choose to play the block's story again before the next try,
//  • steps are short: a few story scenes, an exam, the exercise trainer, or a review round.
// Around the steps (views/mega.js): a 60-second warm-up on what you did last time, memory echoes
// (single questions that are due) between steps, and a cliffhanger for tomorrow when the episode is done.
// A low-energy day can shrink the episode to 5 minutes: warm-up + one scene.
//
// ONE story: the whole campaign is one expedition with a fixed cast (Mira the cartographer, Pim her apprentice,
// the Keepers of the regions — see THE_SAGA in course.js). Inside a subject, blocks come in learning order
// (easiest first, prerequisites before what builds on them). Claude's course map adds a lead-in per block,
// an opening for each region and an outro when a block is mastered (shown as the "chronicle").
import { db } from '../core/db.js';
import { blockDone, dayKey, addDays, getActivity, getSettings, DAY_STARTS } from '../core/store.js';
import { gamesFor, handsOnFor } from '../core/registry.js';
import { computePlan, maturaOnly, replayStep } from './plan.js';
import { getCourses } from './course.js';
import { readyFor } from './readymade.js';
import { getRhythm } from './rhythm.js';

export const STORY_SCENES_PER_EPISODE = 2; // story scenes per step, each with its practice
const REVIEW_AFTER_DAYS = 3;   // first review after 3 days; each review doubles the gap (max 30)
const REVIEW_MAX_DAYS = 30;
const MATERIAL_EVERY = 10;     // every 10th step: fill a gap (Lernziele without blocks), if there is one
export const DEFER_DAYS = 2;   // "Skip for now": the block comes back after this
export const EXTRA = 1.1;      // "or even a bit more": +10 % over the daily minimum
export const MIN_EPISODE = 10; // minutes
const BONUS_EPISODE = 15;
const FRESH_EPISODE = 15;      // everything is done: a short day to keep it fresh
const LEG_MIN = 38;            // a leg of the day: about 30 to 45 minutes
export const MINI_EPISODE = 5; // low-energy day: warm-up + one scene
// How often reviews, "Teach it back" and oral questions come: rhythm.js (the learner can change it).

// Each subject is a region of the expedition map.
const REGIONS = {
  erstsprache: 'Library of Words', landessprache: 'Harbour of Languages', sprache3: 'Tower of Tongues',
  mathematik: 'Citadel of Numbers', biologie: 'Forest of Life', chemie: 'Alchemist’s Workshop', physik: 'Observatory of Forces',
  geschichte: 'Archive of Time', geographie: 'Map Room of the World', kunst: 'Hall of the Arts',
  schwerpunkt: 'Summit Laboratory', ergaenzung: 'Hidden Workshop',
};
export const regionOf = (subject) => REGIONS[subject.slot] || `${subject.name} Valley`;

// State (kv `mega`): { episode: count of daily episodes, legs: count of steps, history: recent subjects,
//          current: { date, n, goal, startDone, steps, bonus, mini, miniAt, echoAt },
//          cliff: { date, n, text, slot, of } — the teaser shown at the end of an episode, recalled at the next start }
const blankMega = () => ({ episode: 0, legs: 0, history: [], current: null, cliff: null });
export async function getMega() {
  return { ...blankMega(), ...((await db.get('kv', 'mega'))?.value || {}) };
}
// Changes wait for each other: two quick ones (a replay choice and "Skip") would otherwise overwrite each other.
let saving = Promise.resolve();
/** Change the state: fn gets the current one and returns the new one (or nothing, to leave it). Resolves to the new state. */
function updateMega(fn) {
  const run = saving.then(async () => {
    const m = await getMega();
    const next = await fn(m);
    if (next) await db.put('kv', { key: 'mega', value: next });
    return next || m;
  });
  saving = run.catch(() => {});
  return run;
}
const isToday = (m) => m.current?.date === dayKey();
const doneToday = async () => (await maturaOnly(await getActivity())).filter((a) => a.day === dayKey()).reduce((s, a) => s + (a.ms || 0), 0) / 60000;

/** The day in legs of about 30 to 45 minutes; what you studied today fills them one after the other. */
export function legsOf(total, done) {
  const n = Math.max(1, Math.round(total / LEG_MIN));
  let from = 0;
  const legs = Array.from({ length: n }, (_, k) => {
    const to = Math.round((total * (k + 1)) / n);
    const goal = to - from;
    const leg = { goal, done: Math.max(0, Math.min(goal, done - from)) };
    from = to;
    return leg;
  });
  const at = legs.findIndex((l) => l.done < l.goal);
  const cur = legs[at < 0 ? n - 1 : at];
  return { legs, leg: { n: (at < 0 ? n - 1 : at) + 1, of: n, goal: cur.goal, done: cur.done, left: Math.max(0, cur.goal - cur.done) } };
}

/**
 * Today's episode. Minutes throughout:
 *   state 'new' | 'running' | 'complete', n, bonus, steps, mini, echoAt
 *   goal, progress — since the episode began
 *   total, left    — the whole study day (also what you did before the episode) and what is left of it
 *   full           — the normal day, also while the short one (mini) is on
 *   legs: [{ goal, done }], leg: { n, of, goal, done, left } — the leg you are in
 *   fresh          — everything is done: a short day to keep it fresh
 */
export async function episodeToday(plan) {
  const m = await getMega();
  const done = plan.today.done;
  const cur = isToday(m) ? m.current : null;
  const fresh = !!plan.allDone;
  const target = fresh ? FRESH_EPISODE : plan.today.target * EXTRA;
  const start = cur ? cur.startDone || 0 : done;
  const bonus = cur ? !!cur.bonus : !fresh && target - done <= 0;
  const mini = !!cur?.mini;
  const progress = Math.max(0, done - start);
  // A normal episode follows the plan as it is now, so it always matches the home screen.
  const normal = bonus ? (cur?.goal || BONUS_EPISODE) : Math.max(MIN_EPISODE, Math.ceil(target - start));
  const goal = mini ? Math.ceil((cur.miniAt ?? start) - start) + MINI_EPISODE : normal;
  const out = {
    state: !cur ? 'new' : progress >= goal ? 'complete' : 'running',
    n: cur ? cur.n : m.episode + 1, goal, bonus, fresh, progress, steps: cur?.steps || 0, mini, echoAt: cur?.echoAt || 0,
    total: Math.ceil(start + goal), full: Math.ceil(start + normal), left: Math.max(0, goal - progress),
  };
  // The short day and a bonus stand on their own: one leg, counted from where they began.
  if (mini) return { ...out, ...legsOf(MINI_EPISODE, Math.max(0, done - (cur.miniAt ?? start))) };
  if (bonus) return { ...out, ...legsOf(goal, progress) };
  return { ...out, ...legsOf(out.total, done) };
}

/** Start today's episode (counts it). mini: "5 minutes today". */
export async function beginEpisode(ep, plan, { mini = false } = {}) {
  const startDone = plan.today.done;
  await updateMega((m) => ({
    ...m, episode: m.episode + 1,
    current: { date: dayKey(), n: m.episode + 1, goal: ep.goal, startDone, steps: 0, bonus: ep.bonus, mini, echoAt: 0, ...(mini ? { miniAt: startDone } : {}) },
  }));
}

/** "5 minutes today": five more minutes from now, then the day is complete. Needs a running episode (else: beginEpisode). */
export async function shrinkEpisode() {
  const miniAt = await doneToday();
  await updateMega((m) => (isToday(m) ? { ...m, current: { ...m.current, mini: true, miniAt } } : null));
}
/** Back to the normal day; everything you did so far counts. */
export async function growEpisode() {
  await updateMega((m) => {
    if (!isToday(m)) return null;
    const { miniAt, ...current } = m.current;
    return { ...m, current: { ...current, mini: false } };
  });
}

/** Small changes to today's episode (e.g. echoAt: the step after which the last questions were asked). */
export async function patchEpisode(patch) {
  await updateMega((m) => (isToday(m) ? { ...m, current: { ...m.current, ...patch } } : null));
}

/** Remember tonight's cliffhanger. The same next step keeps its teaser; when something else comes next, it is replaced. */
export async function saveCliff(cliff) {
  const m = await updateMega((x) => {
    const c = x.cliff;
    if (c?.date === dayKey() && c.n === cliff.n && c.of === cliff.of) return null;
    return { ...x, cliff: { ...cliff, date: dayKey() } };
  });
  return m.cliff;
}

/** A teaser for the next episode, built from what comes next. */
export function cliffhanger(step) {
  if (!step) return null;
  const { region, title, kind } = step;
  const setting = step.lead || step.block?.story?.setting;
  const text = {
    story: `Tomorrow the path leads into the ${region}. ${setting || `A new story is waiting: “${title}”.`}`,
    continue: `The story of “${title}” waits in the ${region}. Tomorrow it goes on where you stopped.`,
    exam: `Tomorrow the guardians of the ${region} wait at the gate. They will test you on “${title}”. Will you be ready?`,
    practice: `Tomorrow a workshop in the ${region}: there you try out “${title}” with your own hands.`,
    secure: `Tomorrow a fragile bridge in the ${region}: it only holds if your method sits — “${title}”.`,
    review: `Tomorrow an old path in the ${region} needs clearing. Do you still remember “${title}”?`,
    explain: `Tomorrow someone in the ${region} asks you to explain “${title}” — in your own words.`,
    oral: `Tomorrow the examiners of the ${region} want to hear you speak. Get your thoughts in order…`,
    material: `Tomorrow: uncharted land. Nobody has mapped the ${region} yet…`,
  }[kind] || `To be continued in the ${region}…`;
  return { text, slot: step.subject.slot, n: step.n, of: `${kind}|${step.block?.id || ''}` };
}

/** Start one step: remembers the subject (for variety) and counts the step. */
export async function startStep(step) {
  await updateMega((m) => {
    const n = (m.legs || 0) + 1;
    const id = step.block?.id || null;
    const last = { review: 'lastReview', explain: 'lastExplain', oral: 'lastOral' }[step.kind];
    return {
      ...m, legs: n,
      open: { date: dayKey(), at: Date.now(), kind: step.kind, href: step.href, blockId: id, lead: step.intro },
      history: [...m.history, step.subject.slot].slice(-12),
      blocks: id ? [...(m.blocks || []).filter((x) => x !== id), id].slice(-12) : m.blocks || [],
      current: isToday(m) ? { ...m.current, steps: (m.current.steps || 0) + 1 } : m.current,
      ...(last ? { [last]: n } : {}),
      ...(step.kind === 'review' && id ? { reviewed: { ...(m.reviewed || {}), [id]: (m.reviewed?.[id] || 0) + 1 } } : {}),
    };
  });
}

/** A step was finished (or given up): the next tap on Mega Story brings a new one instead of reopening it. */
export async function stepDone() {
  await updateMega((m) => (m.open ? { ...m, open: null } : null));
}
/** The step you left halfway today, if it can still be opened. */
export async function openStep() {
  const { open } = await getMega();
  if (open?.date !== dayKey()) return null;
  return !open.blockId || await db.get('blocks', open.blockId) ? open : null;
}

/** "Skip for now": leave this block out for DEFER_DAYS study days (the subject goes on with its next block). */
export async function deferBlock(blockId) {
  const now = Date.now();
  const back = new Date(`${addDays(dayKey(), DEFER_DAYS)}T00:00:00`).setHours(DAY_STARTS);
  await updateMega((m) => {
    const deferred = Object.fromEntries(Object.entries(m.deferred || {}).filter(([, until]) => until > now));
    return { ...m, deferred: { ...deferred, [blockId]: back } };
  });
}
/** Take "Skip for now" back. */
export async function undoDefer(blockId) {
  await updateMega((m) => {
    if (!m.deferred?.[blockId]) return null;
    const { [blockId]: _, ...deferred } = m.deferred;
    return { ...m, deferred };
  });
}

/** After a failed exam: play the block's story again before the next try ({ replay: { blockId: scenes replayed } }). */
export async function setReplay(blockId, step) {
  await updateMega((m) => {
    const replay = { ...(m.replay || {}) };
    if (step == null) { if (!(blockId in replay)) return null; delete replay[blockId]; } else replay[blockId] = step;
    return { ...m, replay, replayDay: { ...(m.replayDay || {}), [blockId]: dayKey() } };
  });
}
export const getReplay = async (blockId) => replayStep(await getMega(), blockId);

/** Chronicle: the outro of a recently played block that is now mastered and hasn't been told yet. */
export async function pendingChronicle(prog, blocksById) {
  const m = await getMega();
  const told = new Set(m.told || []);
  const courses = await getCourses();
  for (const id of [...(m.blocks || [])].reverse()) {
    const b = blocksById.get(id);
    if (!b || told.has(id) || !blockDone(prog.get(id), b)) continue;
    const beat = Object.values(courses).map((c) => c?.blocks?.[id]).find(Boolean);
    if (beat?.outro) return { id, text: beat.outro, block: b };
  }
  return null;
}
export const markTold = (id) => updateMega((m) => ({ ...m, told: [...(m.told || []), id].slice(-200) }));

const pickOne = (arr, seed) => arr[Math.abs(seed) % arr.length];

function introFor(kind, region, title, n, extra = '') {
  const lines = {
    story: [
      `Mira unrolls her map: the next blank patch lies in the ${region}. “${title}” — that’s where the path goes.`,
      `Pim points ahead into the ${region}. “What’s down there?” Mira only nods: “${title}”. Let’s find out.`,
    ],
    continue: [
      `Back in the ${region}. Pim is already waiting: “Where did we stop in ‘${title}’?”`,
      `You return to the ${region}, Mira’s map half inked. The story of “${title}” continues.`,
    ],
    exam: [
      `The Keeper of the ${region} blocks the way. “Show me what you know about ‘${title}’.” Pim holds his breath.`,
      `A gate in the ${region} only opens for those who pass the Keeper’s test on “${title}”.`,
    ],
    practice: [
      `In a workshop in the ${region}, Mira lays out her tools. “Now you do it”, she says: “${title}”.`,
      `Pim has scratched “${title}” into the sand of the ${region}. “Show me how it works”, he says.`,
    ],
    secure: [
      `A rope bridge in the ${region}. Mira: “It holds only if your method sits.” Three in a row on “${title}”.`,
      `Pim wobbles on the bridge of the ${region}. Steady it: three exercises in a row on “${title}”.`,
    ],
    review: [
      `Mira frowns: an old path in the ${region} is fading from the map. A quick round on “${title}” keeps it clear.`,
      `Pim scratches his head: “Wait… how did ‘${title}’ go again?” ${extra}`,
    ],
    material: [
      `Mira’s map of the ${region} still has blank patches: ${extra}. Fill them in — then the path goes on.`,
    ],
    explain: [
      `Pim missed the lesson on “${title}”. By the campfire in the ${region}, he asks you to explain it — in your own words.`,
      `Mira hands you her pen: “Explain ‘${title}’ so Pim understands it. Two sentences.”`,
    ],
    oral: [
      `The Keeper of the ${region} invites you in. One question, two minutes to think, then you speak.`,
      `A council in the ${region} wants to hear you: one oral exam question — answer out loud. Pim crosses his fingers.`,
    ],
  };
  return pickOne(lines[kind], n);
}

// The frame story: Claude's lead-in for a new block (plus the region's opening the first time you enter it);
// the offline lines otherwise.
function storyIntro(ep, region, n, course, prog) {
  const beat = ep.block && course?.blocks?.[ep.block.id];
  if (ep.kind === 'story' && beat?.intro) {
    const entered = ep.x.st.blocks.some((b) => { const p = prog.get(b.id); return p && (p.storyStep > 0 || p.storyDone); });
    return `${!entered && course.opening ? `${course.opening} ` : ''}${beat.intro}`;
  }
  return introFor(ep.kind, region, ep.title, n, ep.extra);
}

/**
 * The next episode. ctx = { config, subjects, prog, activity }. skip = subject slots to leave out this time.
 * mega, now: another state and time than the saved one, to look ahead (preview.js).
 * Returns { plan, episode } — episode null when nothing can be done (no material at all).
 */
export async function nextStep(ctx, { skip = [], plan: given, mini = false, prefer = null, material: withMaterial = true, mega: state = null, now = Date.now() } = {}) {
  const plan = given || await computePlan(ctx);
  if (!plan.ready) return { plan, episode: null };
  const [mega, settings, courses, rhythm] = await Promise.all([state || getMega(), ctx.settings || getSettings(), ctx.courses || getCourses(), plan.rhythm || getRhythm()]);
  const scenesPer = mini ? 1 : STORY_SCENES_PER_EPISODE;
  const n = (mega.legs || 0) + 1; // step counter drives the review rhythm
  const last = mega.history.at(-1), before = mega.history.at(-2);
  // prefer: the subject of last night's cliffhanger, so the teaser comes true.
  const variety = (slot) => (slot === prefer ? 3 : slot === last ? 0.15 : slot === before ? 0.6 : 1);
  const allowed = (x) => !skip.includes(x.subject.slot);

  // 1) Learning steps: urgency from the plan, damped for subjects you just did.
  const learn = plan.subjects.filter((x) => x.next && allowed(x))
    .map((x) => ({ x, score: (x.urgency + 0.01) * variety(x.subject.slot) }))
    .sort((a, b) => !!b.x.next.open - !!a.x.next.open || b.score - a.score);
  const inStory = !!learn[0]?.x.next.open;

  // 2) Reviews: finished blocks you haven't touched for a few days (stalest first).
  const reviews = [];
  for (const x of rhythm.review ? plan.subjects.filter(allowed) : []) {
    for (const b of x.st.blocks) {
      const p = ctx.prog.get(b.id);
      if (!blockDone(p, b)) continue;
      const stale = (now - (p?.lastPlayed || 0)) / 864e5;
      const gap = Math.min(REVIEW_MAX_DAYS, REVIEW_AFTER_DAYS * 2 ** (mega.reviewed?.[b.id] || 0));
      if (stale < gap) continue;
      const games = gamesFor(b);
      if (games.length) reviews.push({ x, block: b, stale, game: handsOnFor(b, p)[0] || pickOne(games, n + b.title.length) });
    }
  }
  reviews.sort((a, b) => (b.stale * variety(b.x.subject.slot)) - (a.stale * variety(a.x.subject.slot)));

  // 3) Subjects with Lernziele that have no blocks yet (most urgent first; ones with nothing else to do first).
  const material = !withMaterial ? [] : plan.subjects.filter((x) => x.openLz && allowed(x)).sort((a, b) => (!a.next - !b.next) * -1 || b.urgency - a.urgency);
  const materialDue = !mini && n - (mega.lastMaterial || 0) >= MATERIAL_EVERY;

  // 4) Teach it back: a block whose story you've done, not touched today, explained the fewest times.
  const explain = () => {
    const cands = [];
    for (const x of plan.subjects.filter(allowed)) {
      for (const b of x.st.blocks) {
        const p = ctx.prog.get(b.id);
        if (!p?.storyDone || !gamesFor(b).some((g) => g.id === 'explain')) continue;
        if (now - (p.lastPlayed || 0) < 864e5 / 2) continue;
        cands.push({ x, block: b, times: p.plays?.explain || 0, score: variety(x.subject.slot) });
      }
    }
    cands.sort((a, b) => a.times - b.times || b.score - a.score);
    return cands.find((c) => c.x.subject.slot !== last) || cands[0];
  };
  // 5) Oral exam practice: a subject with an oral exam and something covered (needs Claude).
  const oral = () => plan.subjects.filter((x) => allowed(x) && x.st.covered > 0 && x.st.syllabus?.exam?.oral && x.subject.slot !== last)
    .sort((a, b) => b.urgency - a.urgency)[0];

  let ep = null;
  // Every 3rd step (rhythm.review) is a review — from a different subject than the last episode when possible.
  let review = inStory ? null : (mega.lastReview ? n - mega.lastReview >= rhythm.review : n >= rhythm.review) ? (reviews.find((r) => r.x.subject.slot !== last) || (learn.length ? null : reviews[0])) : (!learn.length ? reviews[0] : null);
  // A low-energy day never starts an 8-minute exam if a short review is possible.
  if (!review && mini && !inStory && learn.length && ['exam', 'secure'].includes(learn[0].x.next.kind)) review = reviews.find((r) => r.x.subject.slot !== last) || reviews[0] || null;
  // Due by distance from the last one, so a review taking a step doesn't cancel them — they move to the next step.
  const gapStep = !review && !inStory && materialDue && learn.length && material.length ? material[0] : null;
  const ex = !review && !inStory && !gapStep && !mini && rhythm.explain && n - (mega.lastExplain || 0) >= rhythm.explain ? explain() : null;
  const or = !review && !inStory && !gapStep && !ex && !mini && rhythm.oral && n - (mega.lastOral ?? (4 - rhythm.oral)) >= rhythm.oral && settings.apiKey && navigator.onLine ? oral() : null;
  if (review) {
    const r = review;
    ep = { kind: 'review', x: r.x, block: r.block, title: r.block.title, label: `Review: ${r.game.name}`, href: `#/play/${r.block.id}/${r.game.id}?mega=1`, min: r.game.minutes || 2, extra: `${Math.round(r.stale)} days since you last practised it.` };
  } else if (or) {
    ep = { kind: 'oral', x: or, title: `${or.subject.name}: oral exam`, label: 'Oral exam practice: 1 question, speak 2–3 min', href: `#/oral/${or.subject.slot}?mega=1`, min: 7 };
  } else if (ex) {
    ep = { kind: 'explain', x: ex.x, block: ex.block, title: ex.block.title, label: 'Teach it back: explain in 2 sentences', href: `#/play/${ex.block.id}/explain?mega=1`, min: 3 };
  } else if (gapStep) {
    const x = gapStep;
    const ready = (await readyFor(x.subject)).size > 0;
    ep = ready
      ? { kind: 'material', x, title: x.subject.name, label: 'Switch on the ready-made blocks for its open Lernziele', href: `#/subject/${x.subject.slot}?tab=lernziele&filter=open`, min: 3, extra: `${x.openLz} Lernziele have no blocks yet` }
      : { kind: 'material', x, title: x.subject.name, label: 'Add material', href: `#/add?subject=${x.subject.slot}`, min: 10, extra: `${x.openLz} Lernziele have no material yet` };
  } else if (learn.length) {
    const { x } = learn[0];
    const s = x.next;
    const isStory = s.kind === 'story';
    const p = ctx.prog.get(s.block.id);
    const scenesLeft = (s.block.story?.scenes?.length || 0) - (s.scene ?? p?.storyStep ?? 0);
    ep = {
      kind: isStory && !s.label.startsWith('Start') ? 'continue' : s.kind, x, block: s.block, title: s.block.title,
      label: isStory ? (scenesPer === 1 ? 'Story: 1 scene' : `Story: up to ${scenesPer} scenes`) : s.label,
      href: `${s.href}?mega=1${isStory ? `&scenes=${scenesPer}` : ''}`,
      min: isStory ? Math.max(2, Math.round((s.min * Math.min(scenesPer, scenesLeft)) / Math.max(1, scenesLeft))) : s.min,
      left: s.open ? { scenes: scenesLeft, min: s.min } : null,
      nextScene: isStory ? s.block.story?.scenes?.[s.scene ?? p?.storyStep ?? 0]?.heading || '' : '',
    };
  } else if (material.length) {
    const x = material.find((m) => !m.next) || material[0];
    ep = { kind: 'material', x, title: x.subject.name, label: 'Add material', href: `#/add?subject=${x.subject.slot}`, min: 10, extra: `${x.openLz} Lernziele have no material yet` };
  }
  if (!ep) return { plan, episode: null };

  const region = regionOf(ep.x.subject);
  return {
    plan,
    episode: {
      n, kind: ep.kind, subject: ep.x.subject, region, title: ep.title, label: ep.label, href: ep.href, min: ep.min,
      block: ep.block || null, left: ep.left || null, nextScene: ep.nextScene || '',
      intro: storyIntro(ep, region, n, courses[ep.x.subject.slot], ctx.prog),
      lead: ep.block ? courses[ep.x.subject.slot]?.blocks?.[ep.block.id]?.intro || '' : '',
    },
  };
}

