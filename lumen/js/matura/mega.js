// Mega Story: one campaign through all Matura subjects. You never choose — Lumen does:
//  • the most urgent subject according to your study plan comes first,
//  • subjects alternate (never the same twice in a row — interleaving helps memory),
//  • every 3rd episode is a quick review of something you finished a while ago (spaced repetition),
//  • episodes are short: a few story scenes, an exam, the exercise trainer, or a review round.
import { db } from '../core/db.js';
import { blockDone } from '../core/store.js';
import { gamesFor } from '../core/registry.js';
import { computePlan } from './plan.js';

export const STORY_SCENES_PER_EPISODE = 3;
const REVIEW_AFTER_DAYS = 3;

// Each subject is a region of the expedition map.
const REGIONS = {
  erstsprache: 'Library of Words', landessprache: 'Harbour of Languages', sprache3: 'Tower of Tongues',
  mathematik: 'Citadel of Numbers', biologie: 'Forest of Life', chemie: 'Alchemist’s Workshop', physik: 'Observatory of Forces',
  geschichte: 'Archive of Time', geographie: 'Map Room of the World', kunst: 'Hall of the Arts',
  schwerpunkt: 'Summit Laboratory', ergaenzung: 'Hidden Workshop',
};
export const regionOf = (subject) => REGIONS[subject.slot] || `${subject.name} Valley`;

export async function getMega() {
  return { episode: 0, history: [], ...((await db.get('kv', 'mega'))?.value || {}) };
}
async function recordEpisode(slot) {
  const m = await getMega();
  await db.put('kv', { key: 'mega', value: { episode: m.episode + 1, history: [...m.history, slot].slice(-12) } });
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
export async function nextEpisode(ctx, { skip = [] } = {}) {
  const plan = await computePlan(ctx);
  if (!plan.ready) return { plan, episode: null };
  const mega = await getMega();
  const n = mega.episode + 1;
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

/** Called when you start an episode: counts it and remembers the subject for variety. */
export const startEpisode = (episode) => recordEpisode(episode.subject.slot);
