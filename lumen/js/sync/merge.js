// How two versions of the same record are combined when both devices changed it.
// Learning progress is never lost: counts and best scores take the maximum,
// "done" flags stay done, attempt lists are combined. The Mega Story keeps the further state, exam dates that are
// filled in are never replaced by empty ones. Everything else: the newer edit wins.

const newer = (a, b) => ((a._mtime || 0) >= (b._mtime || 0) ? a : b);
const maxMap = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] || 0, v || 0);
  return out;
};

const older = (a, b) => (newer(a, b) === a ? b : a);
/** Two sets of settings by name: all entries of both, the newer edit wins where both have one. */
const mergeMap = (a, b, pick) => ({ ...pick(older(a, b)), ...pick(newer(a, b)) });

// Where you are in a block. After a restart (matura/again.js) the later path counts as a whole, not the further one.
const PATH = ['pathAt', 'restartedAt', 'storyOf', 'storyStep', 'storyAt', 'recalledOn', 'storyDone', 'plays', 'examPassed', 'mathSecure', 'mathSecureAt'];
function mergeProgress(a, b) {
  const out = furthest(a, b);
  if ((a.pathAt || 0) === (b.pathAt || 0)) return out;
  const later = (a.pathAt || 0) > (b.pathAt || 0) ? a : b;
  for (const key of PATH) if (later[key] === undefined) delete out[key]; else out[key] = later[key];
  return out;
}
function furthest(a, b) {
  return {
    ...newer(a, b),
    storyOf: Math.max(a.storyOf || 0, b.storyOf || 0) || undefined, // the scene count that storyStep belongs to
    storyStep: Math.max(a.storyStep || 0, b.storyStep || 0), // finished scenes are kept, whichever day they are from
    storyAt: Math.max(a.storyAt || 0, b.storyAt || 0) || undefined,
    recalledOn: [a.recalledOn, b.recalledOn].filter(Boolean).sort().at(-1),
    storyDone: !!(a.storyDone || b.storyDone),
    plays: maxMap(a.plays, b.plays),
    best: maxMap(a.best, b.best),
    lastPlayed: Math.max(a.lastPlayed || 0, b.lastPlayed || 0),
    examBest: Math.max(a.examBest || 0, b.examBest || 0),
    examPassed: !!(a.examPassed || b.examPassed),
    examAttempts: Math.max(a.examAttempts || 0, b.examAttempts || 0),
    mathSecure: !!(a.mathSecure || b.mathSecure),
    mathSecureAt: Math.max(a.mathSecureAt || 0, b.mathSecureAt || 0) || undefined,
  };
}

function mergeTrial(a, b) {
  const base = newer(a, b);
  const seen = new Map();
  [...(a.attempts || []), ...(b.attempts || [])].forEach((x) => seen.set(x.at, x));
  return { ...base, attempts: [...seen.values()].sort((x, y) => x.at - y.at) };
}

const dayNo = (key) => { const [y, m, d] = String(key).split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
// The streak: study days of both devices together, as long as they touch each other.
function mergeStats(a, b) {
  const [last, other] = [a.value || {}, b.value || {}].sort((x, y) => (y.lastDay || '').localeCompare(x.lastDay || ''));
  let streak = last.streak || 0;
  if (last.lastDay && other.lastDay) {
    const end = dayNo(last.lastDay), first = end - streak + 1, otherEnd = dayNo(other.lastDay);
    if (otherEnd >= first - 1) streak = end - Math.min(first, otherEnd - (other.streak || 0) + 1) + 1;
  }
  return { ...newer(a, b), value: { ...last, streak } };
}

// The Mega Story: the further one (more episodes, more steps) is the base, so a device that has just been set up
// can't take you back to episode 1. What both know is put together.
function mergeMega(a, b) {
  const far = (x) => [x.value?.episode || 0, x.value?.legs || 0, x._mtime || 0];
  const [fa, fb] = [far(a), far(b)];
  const k = fa.findIndex((x, i) => x !== fb[i]);
  const [base, rest] = k < 0 || fa[k] > fb[k] ? [a, b] : [b, a];
  const v = base.value || {}, w = rest.value || {}, late = newer(a, b).value || {}, early = older(a, b).value || {};
  const later = (key) => ((w[key]?.date || '') > (v[key]?.date || '') ? w[key] : v[key] ?? w[key] ?? null); // on the same day: the further one
  let episode = Math.max(v.episode || 0, w.episode || 0), current = later('current');
  if (current && current === w.current && current !== v.current) { // today was started on the device that was behind
    episode = Math.max(episode, (v.episode || 0) + 1);
    current = { ...current, n: episode };
  }
  // As a whole from the newer one, so that what was undone or finished there stays undone.
  const whole = Object.fromEntries(['open', 'deferred', 'replay', 'replayDay', 'turn'].filter((key) => key in late || key in early)
    .map((key) => [key, key in late ? late[key] : early[key]]));
  return {
    ...newer(a, b),
    value: {
      ...w, ...v, ...whole, episode, legs: Math.max(v.legs || 0, w.legs || 0), current,
      reviewed: { ...early.reviewed, ...late.reviewed }, weak: { ...early.weak, ...late.weak },
      told: [...new Set([...(w.told || []), ...(v.told || [])])].slice(-200),
    },
  };
}

/** Subjects, levels and exam dates: the newer choice, but what is missing in it comes from the other one. */
function mergeMatura(a, b) {
  let [win, lose] = [newer(a, b), older(a, b)];
  if (lose.value?.configured && !win.value?.configured) [win, lose] = [lose, win];
  const dates = { ...lose.value?.dates };
  for (const [part, date] of Object.entries(win.value?.dates || {})) if (date || !dates[part]) dates[part] = date;
  return { ...newer(a, b), value: { ...lose.value, ...win.value, dates } };
}

const mergeMegaPlan = (a, b) => ({
  ...newer(a, b), value: { ...mergeMap(a, b, (x) => x.value), order: mergeMap(a, b, (x) => x.value?.order) },
});

/** Two versions of the same saved journey: the one with more in it. A save is never replaced by a poorer one. */
function mergeSave(a, b) {
  const size = ({ value }) => [value?.sum?.exams || 0, value?.sum?.stories || 0, value?.data?.activity?.length || 0, value?.savedAt || 0];
  const [x, y] = [size(a), size(b)], k = x.findIndex((n, i) => n !== y[i]);
  return { ...newer(a, b), value: (k < 0 || x[k] > y[k] ? a : b).value };
}

// Memory echoes: per question, the most recently answered version wins.
function mergeMemory(a, b) {
  const ia = a.value?.items || {}, ib = b.value?.items || {};
  const items = { ...ia };
  for (const [k, v] of Object.entries(ib)) if (!items[k] || (v?.last || 0) > (items[k].last || 0)) items[k] = v;
  const base = newer(a, b);
  return { ...base, value: { ...(base.value || {}), items } };
}

/** The last result of an exam: the later try. */
const mergeResult = (a, b) => ({ ...newer(a, b), value: ((a.value?.at || 0) >= (b.value?.at || 0) ? a : b).value });

// "Generate with Claude" switches: per subject the newer master switch wins, per Lernziel the newer switch wins —
// so switches flipped on two devices at the same time don't overwrite each other. A master switch clears the
// Lernziel switches set before it (that is what "all on / all off" means).
export function mergeAiSourceValues(va = {}, vb = {}) {
  const out = {};
  for (const slot of new Set([...Object.keys(va), ...Object.keys(vb)])) {
    const x = va[slot] || {}, y = vb[slot] || {};
    const m = (x.at || 0) >= (y.at || 0) ? x : y;
    const lz = {}, lzAt = {};
    for (const src of [x, y]) {
      for (const [id, on] of Object.entries(src.lz || {})) {
        const t = src.lzAt?.[id] || 0;
        if (t < (m.at || 0) && src !== m) continue; // set before the newer master switch
        if (id in lz && (lzAt[id] || 0) >= t) continue;
        lz[id] = on; lzAt[id] = t;
      }
    }
    out[slot] = { ...m, lz, lzAt };
  }
  return out;
}
const mergeAiSources = (a, b) => ({ ...newer(a, b), value: mergeAiSourceValues(a.value, b.value) });

const KV = { stats: mergeStats, mega: mergeMega, matura: mergeMatura, megaPlan: mergeMegaPlan, aiSources: mergeAiSources };

// Set up again on every new device, so there "newer" says nothing about "better".
const SETUP = ['matura', 'plan', 'megaPlan', 'journey'];
/**
 * A device meets its account (or a backup) for the first time: nothing is wound back, and the subjects, exam dates and
 * journey from there win over what was just tapped together here. Missing dates are still filled in from here.
 */
export function mergeFirst(store, local, incoming) {
  if (!local) return incoming;
  const mine = { ...local, epoch: incoming.epoch };
  if (store !== 'kv' || !SETUP.includes(incoming.key)) return mergeRecord(store, mine, incoming);
  const merged = mergeRecord(store, { ...mine, _mtime: 0 }, { ...incoming, _mtime: Math.max(1, incoming._mtime || 0) });
  return { ...merged, _mtime: incoming._mtime };
}

/** Combine local (a) and remote (b). Both carry _mtime. */
export function mergeRecord(store, a, b) {
  if (!a) return b;
  if (!b) return a;
  // Progress of two different journeys is never mixed: the one started or loaded later wins (matura/journeys.js).
  if ((a.epoch || 0) !== (b.epoch || 0)) return (a.epoch || 0) > (b.epoch || 0) ? a : b;
  if (store === 'progress') return mergeProgress(a, b);
  if (store === 'trials') return mergeTrial(a, b);
  if (store === 'kv' && KV[a.key]) return KV[a.key](a, b);
  if (store === 'kv' && String(a.key).startsWith('save:')) return mergeSave(a, b);
  if (store === 'kv' && String(a.key).startsWith('mem:')) return mergeMemory(a, b);
  if (store === 'kv' && String(a.key).startsWith('result:')) return mergeResult(a, b);
  return newer(a, b);
}
