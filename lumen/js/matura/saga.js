// The words of the frame story around the steps: Mira's map, one region per subject. They never teach anything.

// Each subject is a region of the expedition map.
const REGIONS = {
  erstsprache: 'Library of Words', landessprache: 'Harbour of Languages', sprache3: 'Tower of Tongues',
  mathematik: 'Citadel of Numbers', biologie: 'Forest of Life', chemie: 'Alchemist’s Workshop', physik: 'Observatory of Forces',
  geschichte: 'Archive of Time', geographie: 'Map Room of the World', kunst: 'Hall of the Arts',
  schwerpunkt: 'Summit Laboratory', ergaenzung: 'Hidden Workshop',
};
export const regionOf = (subject) => REGIONS[subject.slot] || `${subject.name} Valley`;

const INTRO = {
  story: (r, t) => [
    `Mira unrolls her map: the next blank patch lies in the ${r}. “${t}”: that’s where the path goes.`,
    `Pim points ahead into the ${r}. “What’s down there?” Mira only nods: “${t}”. Let’s find out.`,
  ],
  continue: (r, t) => [
    `Back in the ${r}. Pim is already waiting: “Where did we stop in ‘${t}’?”`,
    `You return to the ${r}, Mira’s map half inked. The story of “${t}” continues.`,
  ],
  exam: (r, t) => [
    `The Keeper of the ${r} blocks the way. “Show me what you know about ‘${t}’.” Pim holds his breath.`,
    `A gate in the ${r} only opens for those who pass the Keeper’s test on “${t}”.`,
  ],
  practice: (r, t) => [
    `In a workshop in the ${r}, Mira lays out her tools. “Now you do it”, she says: “${t}”.`,
    `Pim has scratched “${t}” into the sand of the ${r}. “Show me how it works”, he says.`,
  ],
  repair: (r, t) => [
    `Mira spreads the last try on “${t}” out by the fire. “Only the gaps”, she says. “Then the gate.”`,
    `Before the gate in the ${r}, Pim wants one more look at what went wrong with “${t}”.`,
  ],
  secure: (r, t) => [
    `A rope bridge in the ${r}. Mira: “It holds once you know the way by heart.” Three in a row on “${t}”.`,
    `Pim wobbles on the bridge of the ${r}. Steady it: three exercises in a row on “${t}”.`,
  ],
  review: (r, t, extra) => [
    `Mira frowns: an old path in the ${r} is fading from the map. A quick round on “${t}” keeps it clear.`,
    `Pim scratches his head: “Wait… how did ‘${t}’ go again?” ${extra}`,
  ],
  fresh: (r, t) => [
    `The whole map is inked in. Mira smiles: “Let’s walk an old path again, so it stays clear.” Today: “${t}”.`,
    `Every patch is drawn. Pim still wants to go back to the ${r}: “Tell me about ‘${t}’ once more?”`,
  ],
  explain: (r, t) => [
    `Pim missed the lesson on “${t}”. By the campfire in the ${r}, he asks you to explain it in your own words.`,
    `Mira hands you her pen: “Explain ‘${t}’ so Pim understands it. Two sentences.”`,
  ],
  oral: (r) => [
    `The Keeper of the ${r} invites you in. One question, two minutes to think, then you speak.`,
    `A council in the ${r} wants to hear you: one oral exam question, answered out loud. Pim crosses his fingers.`,
  ],
};
const introFor = (kind, region, title, n, extra = '') => {
  const lines = (INTRO[kind] || INTRO.review)(region, title, extra);
  return lines[Math.abs(n) % lines.length];
};

/** The lead-in of a step: Claude's or the course map's for a new block (with the region's opening the first time), else one of the lines above. */
export function stepIntro(step, region, n, course, prog) {
  const beat = step.block && course?.blocks?.[step.block.id];
  if (step.kind !== 'story' || !beat?.intro) return introFor(step.kind, region, step.title, n, step.extra);
  const entered = step.x.st.blocks.some((b) => { const p = prog.get(b.id); return p && (p.storyStep > 0 || p.storyDone); });
  return `${!entered && course.opening ? `${course.opening} ` : ''}${beat.intro}`;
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
    repair: `Tomorrow by the fire in the ${region}: a short look at what went wrong with “${title}”, then the gate.`,
    secure: `Tomorrow a fragile bridge in the ${region}: it holds once you know “${title}” by heart.`,
    review: `Tomorrow an old path in the ${region} needs clearing. Do you still remember “${title}”?`,
    fresh: 'The whole map is drawn. Tomorrow Mira walks one of the old paths with you.',
    explain: `Tomorrow someone in the ${region} asks you to explain “${title}” in your own words.`,
    oral: `Tomorrow the examiners of the ${region} want to hear you speak. Get your thoughts in order…`,
  }[kind] || `To be continued in the ${region}…`;
  return { text, slot: step.subject.slot, n: step.n, of: `${kind}|${step.block?.id || ''}` };
}
