// Mega Story: one campaign through all Matura subjects. You never choose — Lumen does.
//
// One EPISODE per day: it lasts until you've done today's minimum from the study plan, plus a bit
// (EXTRA), so one episode = enough for the day. An episode is a chain of short STEPS:
//  • the most urgent subject according to your study plan comes first,
//  • subjects alternate (never the same twice in a row — interleaving helps memory),
//  • every 3rd step is a quick review of something you finished a while ago (spaced repetition),
//  • steps are short: a few story scenes, an exam, the exercise trainer, or a review round.
import { db } from '../core/db.js';
import { blockDone, dayKey } from '../core/store.js';
import { gamesFor } from '../core/registry.js';
import { computePlan } from './plan.js';

export const STORY_SCENES_PER_EPISODE = 3; // story scenes per step
const REVIEW_AFTER_DAYS = 3;
const EXTRA = 1.1;      // "or even a bit more": +10 % over the daily minimum
const MIN_EPISODE = 10; // minutes
const BONUS_EPISODE = 15;

// Each subject is a region of the expedition map.
const REGIONS = {
  erstsprache: 'Library of Words', landessprache: 'Harbour of Languages', sprache3: 'Tower of Tongues',
  mathematik: 'Citadel of Numbers', biologie: 'Forest of Life', chemie: 'Alchemist’s Workshop', physik: 'Observatory of Forces',
  geschichte: 'Archive of Time', geographie: 'Map Room of the World', kunst: 'Hall of the Arts',
  schwerpunkt: 'Summit Laboratory', ergaenzung: 'Hidden Workshop',
};
export const regionOf = (subject) => REGIONS[subject.slot] || `${subject.name} Valley`;

// State: { episode: count of daily episodes, legs: count of steps, history: recent subjects,
//          current: { date, n, goal, startDone, steps, bonus } }
export async function getMega() {
  return { episode: 0, legs: 0, history: [], current: null, ...((await db.get('kv', 'mega'))?.value || {}) };
}
const saveMega = (m) => db.put('kv', { key: 'mega', value: m });
const roundUp5 = (m) => Math.ceil(m); // whole minutes — rounding to 5 inflated small goals far beyond "+10 %"

/** Today's episode: not started yet / running / complete — with its goal in minutes. */
export async function episodeToday(plan) {
  const m = await getMega();
  const done = plan.today.done;
  const cur = m.current?.date === dayKey() ? m.current : null;
  if (!cur) {
    const remaining = plan.today.target - done;
    const bonus = remaining <= 0;
    const goal = bonus ? BONUS_EPISODE : Math.max(MIN_EPISODE, roundUp5(remaining * EXTRA));
    return { state: 'new', n: m.episode + 1, goal, bonus, progress: 0, steps: 0 };
  }
  const progress = Math.max(0, done - cur.startDone);
  return { state: progress >= cur.goal ? 'complete' : 'running', n: cur.n, goal: cur.goal, bonus: cur.bonus, progress, steps: cur.steps };
}

/** Start today's episode (counts it), fixing its goal so it doesn't drift while you play. */
export async function beginEpisode(ep, plan) {
  const m = await getMega();
  await saveMega({ ...m, episode: m.episode + 1, current: { date: dayKey(), n: m.episode + 1, goal: ep.goal, startDone: plan.today.done, steps: 0, bonus: ep.bonus } });
}

/** Start one step: remembers the subject (for variety) and counts the step. */
export async function startStep(step) {
  const m = await getMega();
  const current = m.current?.date === dayKey() ? { ...m.current, steps: (m.current.steps || 0) + 1 } : m.current;
  await saveMega({ ...m, legs: (m.legs || 0) + 1, history: [...m.history, step.subject.slot].slice(-12), current });
}

const pickOne = (arr, seed) => arr[Math.abs(seed) % arr.length];

function introFor(kind, region, title, n, extra = '') {
  const lines = {
    story: [
      `You enter the ${region}. A new chapter of “${title}” is waiting.`,
      `The path leads into the ${region}. Someone there needs your help with “${title}”.`,
    ],
    continue: [
      `Back in the ${region} — the story of “${title}” continues.`,
      `You return to the ${region}. Where were we in “${title}”?`,
    ],
    exam: [
      `The guardians of the ${region} block the way: prove you know “${title}”.`,
      `A gate in the ${region} only opens for those who pass the test on “${title}”.`,
    ],
    secure: [
      `To secure the ${region}, solve three exercises in a row on “${title}”.`,
      `The bridge in the ${region} holds only if your method sits: three in a row on “${title}”.`,
    ],
    review: [
      `An old path in the ${region} is getting overgrown — a quick round on “${title}” keeps it clear.`,
      `Echoes from the ${region}: do you still remember “${title}”? ${extra}`,
    ],
    material: [
      `The map of the ${region} is still blank: ${extra}. Bring your notes or a chapter — Lumen turns them into new chapters.`,
    ],
  };
  return pickOne(lines[kind], n);
}

/**
 * The next episode. ctx = { config, subjects, prog, activity }. skip = subject slots to leave out this time.
 * Returns { plan, episode } — episode null when nothing can be done (no material at all).
 */
export async function nextStep(ctx, { skip = [], plan: given } = {}) {
  const plan = given || await computePlan(ctx);
  if (!plan.ready) return { plan, episode: null };
  const mega = await getMega();
  const n = (mega.legs || 0) + 1; // step counter drives the review rhythm
  const last = mega.history.at(-1), before = mega.history.at(-2);
  const variety = (slot) => (slot === last ? 0.15 : slot === before ? 0.6 : 1);
  const allowed = (x) => !skip.includes(x.subject.slot);

  // 1) Learning steps: urgency from the plan, damped for subjects you just did.
  const learn = plan.subjects.filter((x) => x.next && allowed(x))
    .map((x) => ({ x, score: (x.urgency + 0.01) * variety(x.subject.slot) }))
    .sort((a, b) => b.score - a.score);

  // 2) Reviews: finished blocks you haven't touched for a few days (stalest first).
  const now = Date.now();
  const reviews = [];
  for (const x of plan.subjects.filter(allowed)) {
    for (const b of x.st.blocks) {
      const p = ctx.prog.get(b.id);
      if (!blockDone(p, b)) continue;
      const stale = (now - (p?.lastPlayed || 0)) / 864e5;
      if (stale < REVIEW_AFTER_DAYS) continue;
      const games = gamesFor(b);
      if (games.length) reviews.push({ x, block: b, stale, game: pickOne(games, n + b.title.length) });
    }
  }
  reviews.sort((a, b) => (b.stale * variety(b.x.subject.slot)) - (a.stale * variety(a.x.subject.slot)));

  // 3) Subjects without material.
  const material = plan.subjects.filter((x) => !x.next && x.openLz && allowed(x)).sort((a, b) => b.urgency - a.urgency);

  let ep = null;
  // Every 3rd episode is a review — from a different subject than the last episode when possible.
  const review = n % 3 === 0 ? (reviews.find((r) => r.x.subject.slot !== last) || (learn.length ? null : reviews[0])) : (!learn.length ? reviews[0] : null);
  if (review) {
    const r = review;
    ep = { kind: 'review', x: r.x, title: r.block.title, label: `Review: ${r.game.icon} ${r.game.name}`, href: `#/play/${r.block.id}/${r.game.id}?mega=1`, min: r.game.minutes || 2, extra: `${Math.round(r.stale)} days since you last practised it.` };
  } else if (learn.length) {
    const { x } = learn[0];
    const s = x.next;
    const isStory = s.kind === 'story';
    const sceneMin = Math.min(STORY_SCENES_PER_EPISODE * 2, s.min);
    ep = {
      kind: isStory && !s.label.startsWith('Start') ? 'continue' : s.kind, x, title: s.block.title,
      label: isStory ? `Story: up to ${STORY_SCENES_PER_EPISODE} scenes` : s.label,
      href: `${s.href}?mega=1${isStory ? `&scenes=${STORY_SCENES_PER_EPISODE}` : ''}`,
      min: isStory ? sceneMin + (s.label.startsWith('Start') ? 3 : 0) : s.min,
    };
  } else if (material.length) {
    const x = material[0];
    ep = { kind: 'material', x, title: x.subject.name, label: 'Add material', href: `#/add?subject=${x.subject.slot}`, min: 10, extra: `${x.openLz} Lernziele have no material yet` };
  }
  if (!ep) return { plan, episode: null };

  const region = regionOf(ep.x.subject);
  return {
    plan,
    episode: {
      n, kind: ep.kind, subject: ep.x.subject, region, title: ep.title, label: ep.label, href: ep.href, min: ep.min,
      intro: introFor(ep.kind, region, ep.title, n, ep.extra),
    },
  };
}

