// Mega Story: one campaign through all Matura subjects. You never choose — Lumen does.
//
// One EPISODE per day: it lasts until you've done today's minimum from the study plan, plus a bit
// (EXTRA), so one episode = enough for the day. An episode is a chain of short STEPS:
//  • the most urgent subject according to your study plan comes first,
//  • subjects alternate (never the same twice in a row — interleaving helps memory),
//  • every 3rd step is a quick review of something you finished a while ago (spaced repetition),
//  • now and then: "Teach it back" (explain a concept in 2 sentences) or a short oral exam question,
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
import { blockDone, dayKey } from '../core/store.js';
import { gamesFor } from '../core/registry.js';
import { computePlan } from './plan.js';
import { getSettings } from '../core/store.js';
import { getCourses } from './course.js';

export const STORY_SCENES_PER_EPISODE = 3; // story scenes per step
const REVIEW_AFTER_DAYS = 3;
const EXTRA = 1.1;      // "or even a bit more": +10 % over the daily minimum
const MIN_EPISODE = 10; // minutes
const BONUS_EPISODE = 15;
export const MINI_EPISODE = 5; // low-energy day: warm-up + one scene
const EXPLAIN_EVERY = 5;       // every 5th step: Teach it back
const ORAL_EVERY = 8;          // every 8th step (offset 4): a short oral exam question (needs Claude)

// Each subject is a region of the expedition map.
const REGIONS = {
  erstsprache: 'Library of Words', landessprache: 'Harbour of Languages', sprache3: 'Tower of Tongues',
  mathematik: 'Citadel of Numbers', biologie: 'Forest of Life', chemie: 'Alchemist’s Workshop', physik: 'Observatory of Forces',
  geschichte: 'Archive of Time', geographie: 'Map Room of the World', kunst: 'Hall of the Arts',
  schwerpunkt: 'Summit Laboratory', ergaenzung: 'Hidden Workshop',
};
export const regionOf = (subject) => REGIONS[subject.slot] || `${subject.name} Valley`;

// State: { episode: count of daily episodes, legs: count of steps, history: recent subjects,
//          current: { date, n, goal, startDone, steps, bonus, mini, warmup, echoAt },
//          cliff: { date, n, text, slot } — the teaser shown at the end of an episode, recalled at the next start }
export async function getMega() {
  return { episode: 0, legs: 0, history: [], current: null, cliff: null, ...((await db.get('kv', 'mega'))?.value || {}) };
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
  return { state: progress >= cur.goal ? 'complete' : 'running', n: cur.n, goal: cur.goal, bonus: cur.bonus, progress, steps: cur.steps, mini: !!cur.mini, echoAt: cur.echoAt || 0 };
}

/** Start today's episode (counts it), fixing its goal so it doesn't drift while you play. */
export async function beginEpisode(ep, plan, { mini = false } = {}) {
  const m = await getMega();
  await saveMega({ ...m, episode: m.episode + 1, current: { date: dayKey(), n: m.episode + 1, goal: mini ? MINI_EPISODE : ep.goal, startDone: plan.today.done, steps: 0, bonus: ep.bonus, mini, echoAt: 0 } });
}

/** Low-energy day: shrink today's running episode to 5 minutes. */
export async function shrinkEpisode() {
  const m = await getMega();
  if (m.current?.date !== dayKey()) return;
  await saveMega({ ...m, current: { ...m.current, goal: MINI_EPISODE, mini: true } });
}

/** Small changes to today's episode (e.g. echoAt: the step after which the last echoes were played). */
export async function patchEpisode(patch) {
  const m = await getMega();
  if (m.current?.date !== dayKey()) return;
  await saveMega({ ...m, current: { ...m.current, ...patch } });
}

/** Remember tonight's cliffhanger (once per episode). */
export async function saveCliff(cliff) {
  const m = await getMega();
  if (m.cliff?.date === dayKey() && m.cliff?.n === cliff.n) return m.cliff;
  const c = { ...cliff, date: dayKey() };
  await saveMega({ ...m, cliff: c });
  return c;
}

/** A teaser for the next episode, built from what comes next. */
export function cliffhanger(step) {
  if (!step) return null;
  const { region, title, kind } = step;
  const setting = step.lead || step.block?.story?.setting;
  const text = {
    story: `Tomorrow the path leads into the ${region}. ${setting || `A new story is waiting: “${title}”.`}`,
    continue: step.nextScene ? `The story of “${title}” isn’t over. Tomorrow, back in the ${region}: “${step.nextScene}”…` : `The story of “${title}” isn’t over. What happens next in the ${region}?`,
    exam: `Tomorrow the guardians of the ${region} wait at the gate. They will test you on “${title}”. Will you be ready?`,
    secure: `Tomorrow a fragile bridge in the ${region}: it only holds if your method sits — “${title}”.`,
    review: `Tomorrow an old path in the ${region} needs clearing. Do you still remember “${title}”?`,
    explain: `Tomorrow someone in the ${region} asks you to explain “${title}” — in your own words.`,
    oral: `Tomorrow the examiners of the ${region} want to hear you speak. Get your thoughts in order…`,
    material: `Tomorrow: uncharted land. Nobody has mapped the ${region} yet…`,
  }[kind] || `To be continued in the ${region}…`;
  return { text, slot: step.subject.slot, n: step.n };
}

/** Start one step: remembers the subject (for variety) and counts the step. */
export async function startStep(step) {
  const m = await getMega();
  const current = m.current?.date === dayKey() ? { ...m.current, steps: (m.current.steps || 0) + 1 } : m.current;
  const blocks = step.block?.id ? [...(m.blocks || []).filter((id) => id !== step.block.id), step.block.id].slice(-12) : (m.blocks || []);
  await saveMega({ ...m, legs: (m.legs || 0) + 1, history: [...m.history, step.subject.slot].slice(-12), blocks, current });
}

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
export async function markTold(id) {
  const m = await getMega();
  await saveMega({ ...m, told: [...(m.told || []), id].slice(-200) });
}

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
    secure: [
      `A rope bridge in the ${region}. Mira: “It holds only if your method sits.” Three in a row on “${title}”.`,
      `Pim wobbles on the bridge of the ${region}. Steady it: three exercises in a row on “${title}”.`,
    ],
    review: [
      `Mira frowns: an old path in the ${region} is fading from the map. A quick round on “${title}” keeps it clear.`,
      `Pim scratches his head: “Wait… how did ‘${title}’ go again?” ${extra}`,
    ],
    material: [
      `Mira’s map of the ${region} is still blank: ${extra}. Bring your notes or a chapter — Lumen turns them into new chapters.`,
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
 * Returns { plan, episode } — episode null when nothing can be done (no material at all).
 */
export async function nextStep(ctx, { skip = [], plan: given, mini = false, prefer = null } = {}) {
  const plan = given || await computePlan(ctx);
  if (!plan.ready) return { plan, episode: null };
  const [mega, settings, courses] = await Promise.all([getMega(), getSettings(), getCourses()]);
  const scenesPer = mini ? 1 : STORY_SCENES_PER_EPISODE;
  const n = (mega.legs || 0) + 1; // step counter drives the review rhythm
  const last = mega.history.at(-1), before = mega.history.at(-2);
  // prefer: the subject of last night's cliffhanger, so the teaser comes true.
  const variety = (slot) => (slot === prefer ? 3 : slot === last ? 0.15 : slot === before ? 0.6 : 1);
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
  // Every 3rd episode is a review — from a different subject than the last episode when possible.
  let review = n % 3 === 0 ? (reviews.find((r) => r.x.subject.slot !== last) || (learn.length ? null : reviews[0])) : (!learn.length ? reviews[0] : null);
  // A low-energy day never starts an 8-minute exam if a short review is possible.
  if (!review && mini && learn.length && ['exam', 'secure'].includes(learn[0].x.next.kind)) review = reviews.find((r) => r.x.subject.slot !== last) || reviews[0] || null;
  const ex = !review && !mini && n % EXPLAIN_EVERY === 0 ? explain() : null;
  const or = !review && !ex && !mini && n % ORAL_EVERY === 4 && settings.apiKey && navigator.onLine ? oral() : null;
  if (review) {
    const r = review;
    ep = { kind: 'review', x: r.x, block: r.block, title: r.block.title, label: `Review: ${r.game.icon} ${r.game.name}`, href: `#/play/${r.block.id}/${r.game.id}?mega=1`, min: r.game.minutes || 2, extra: `${Math.round(r.stale)} days since you last practised it.` };
  } else if (or) {
    ep = { kind: 'oral', x: or, title: `${or.subject.name}: oral exam`, label: '🗣️ Oral exam practice: 1 question, speak 2–3 min', href: `#/oral/${or.subject.slot}?mega=1`, min: 7 };
  } else if (ex) {
    ep = { kind: 'explain', x: ex.x, block: ex.block, title: ex.block.title, label: '🗣️ Teach it back: explain in 2 sentences', href: `#/play/${ex.block.id}/explain?mega=1`, min: 3 };
  } else if (learn.length) {
    const { x } = learn[0];
    const s = x.next;
    const isStory = s.kind === 'story';
    const sceneMin = Math.min(scenesPer * 2, s.min);
    const p = ctx.prog.get(s.block.id);
    ep = {
      kind: isStory && !s.label.startsWith('Start') ? 'continue' : s.kind, x, block: s.block, title: s.block.title,
      label: isStory ? (scenesPer === 1 ? 'Story: 1 scene' : `Story: up to ${scenesPer} scenes`) : s.label,
      href: `${s.href}?mega=1${isStory ? `&scenes=${scenesPer}` : ''}`,
      min: isStory ? sceneMin + (s.label.startsWith('Start') ? 3 : 0) : s.min,
      nextScene: isStory ? s.block.story?.scenes?.[p?.storyStep || 0]?.heading || '' : '',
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
      block: ep.block || null, nextScene: ep.nextScene || '',
      intro: storyIntro(ep, region, n, courses[ep.x.subject.slot], ctx.prog),
      lead: ep.block ? courses[ep.x.subject.slot]?.blocks?.[ep.block.id]?.intro || '' : '',
    },
  };
}

