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
  return {
    ...base,
    storyStep: Math.max(a.storyStep || 0, b.storyStep || 0),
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

/** Combine local (a) and remote (b). Both carry _mtime. */
export function mergeRecord(store, a, b) {
  if (!a) return b;
  if (!b) return a;
  if (store === 'progress') return mergeProgress(a, b);
  if (store === 'trials') return mergeTrial(a, b);
  if (store === 'kv' && a.key === 'stats') return mergeStats(a, b);
  if (store === 'kv' && String(a.key).startsWith('mem:')) return mergeMemory(a, b);
  return newer(a, b);
}
