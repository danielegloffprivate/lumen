// How two versions of the same record are combined when both devices changed it.
// Learning progress is never lost: counts and best scores take the maximum,
// "done" flags stay done, attempt lists are combined. Everything else: the newer edit wins.

const newer = (a, b) => ((a._mtime || 0) >= (b._mtime || 0) ? a : b);
const maxMap = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] || 0, v || 0);
  return out;
};

function mergeProgress(a, b) {
  const base = newer(a, b);
  // An unfinished story starts again the next day: scenes from an earlier day don't count (see freshProgress).
  const storyAt = Math.max(a.storyAt || 0, b.storyAt || 0);
  const day = (t) => new Date(t).toDateString();
  const step = (p) => (storyAt && day(p.storyAt || 0) !== day(storyAt) ? 0 : p.storyStep || 0);
  return {
    ...base,
    storyStep: Math.max(step(a), step(b)),
    storyAt: storyAt || undefined,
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

function mergeStats(a, b) {
  const va = a.value || {}, vb = b.value || {};
  const pick = (va.lastDay || '') >= (vb.lastDay || '') ? va : vb;
  return { ...newer(a, b), value: { ...pick, streak: pick.streak || 0 } };
}

// Memory echoes: per question, the most recently answered version wins.
function mergeMemory(a, b) {
  const ia = a.value?.items || {}, ib = b.value?.items || {};
  const items = { ...ia };
  for (const [k, v] of Object.entries(ib)) if (!items[k] || (v?.last || 0) > (items[k].last || 0)) items[k] = v;
  const base = newer(a, b);
  return { ...base, value: { ...(base.value || {}), items } };
}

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

/** Combine local (a) and remote (b). Both carry _mtime. */
export function mergeRecord(store, a, b) {
  if (!a) return b;
  if (!b) return a;
  // Progress of two different journeys is never mixed: the one started or loaded later wins (matura/journeys.js).
  if ((a.epoch || 0) !== (b.epoch || 0)) return (a.epoch || 0) > (b.epoch || 0) ? a : b;
  if (store === 'progress') return mergeProgress(a, b);
  if (store === 'trials') return mergeTrial(a, b);
  if (store === 'kv' && a.key === 'stats') return mergeStats(a, b);
  if (store === 'kv' && String(a.key).startsWith('mem:')) return mergeMemory(a, b);
  if (store === 'kv' && a.key === 'aiSources') return mergeAiSources(a, b);
  return newer(a, b);
}
