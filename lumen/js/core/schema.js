// The learning-block data format. One schema is shared by:
//  - the AI generator (sent as a structured-output JSON schema),
//  - the "import pack" route (manual / free path),
//  - export & backup.
// To add a new minigame that needs new data, add a field here and in the prompt.
import { uid } from './ui.js';
import { parse, calc } from '../math/expr.js';
import { instantiate } from '../math/templates.js';

const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const mc = obj({ question: str, options: strArr, answer: { type: 'integer' }, explain: str });
// Where a block's content comes from. `source` is the 1-based number of the source material.
const sourceRefs = { type: 'array', items: obj({ source: { type: 'integer' }, location: str }) };
const num = { type: 'number' };
// A typed answer (math): kind none = no input; exprs = exact answer(s) as plain math ("-3", "sqrt(2)/2", "6*x-4").
const answerSpec = obj({ kind: { type: 'string', enum: ['none', 'number', 'set', 'expression'] }, exprs: strArr, vars: strArr });
export const WORKED_SCHEMA = obj({ title: str, problem: str, steps: { type: 'array', items: obj({ explain: str, work: str, check: obj({ prompt: str, kind: { type: 'string', enum: ['none', 'number', 'set', 'expression'] }, exprs: strArr, vars: strArr }) }) }, result: str });
const MATH_SCHEMA = obj({
  formulas: { type: 'array', items: obj({ name: str, latex: str, explain: str }) },
  workedExamples: { type: 'array', items: WORKED_SCHEMA },
  templates: {
    type: 'array',
    items: obj({
      id: str, title: str, skill: str, difficulty: { type: 'integer' }, text: str,
      params: { type: 'array', items: obj({ name: str, min: num, max: num, step: num, exclude: { type: 'array', items: num } }) },
      derived: { type: 'array', items: obj({ name: str, expr: str }) },
      constraints: strArr,
      answers: { type: 'array', items: obj({ label: str, kind: { type: 'string', enum: ['number', 'set', 'expression'] }, exprs: strArr, vars: strArr, display: str }) },
      hint: str, steps: strArr,
    }),
  },
});

export const OUTLINE_SCHEMA = obj({
  title: str,
  summary: str,
  language: str,
  groups: {
    type: 'array',
    items: obj({
      title: str,
      blocks: { type: 'array', items: obj({ title: str, scope: str, sources: sourceRefs, lernziele: strArr }) },
    }),
  },
  // Matura only: time an average candidate needs per Lernziel of the subject (covered or not) — feeds the study plan.
  lernzielEstimates: { type: 'array', items: obj({ id: str, minutes: { type: 'integer' }, difficulty: { type: 'integer' } }) },
});

export const BLOCK_SCHEMA = obj({
  title: str,
  // The block's introduction, shown before its story starts: a hook, why it matters, what you'll be able to do.
  intro: obj({ hook: str, why: str, goals: strArr }),
  overview: strArr,
  keyPoints: strArr,
  // Concrete examples that make the key ideas tangible (from the material wherever it has them).
  examples: { type: 'array', items: obj({ concept: str, example: str }) },
  sources: sourceRefs,
  lernziele: strArr, // ids of the Matura Lernziele this block teaches (empty outside the Matura section)
  story: obj({
    title: str,
    setting: str,
    scenes: {
      type: 'array',
      items: obj({ heading: str, narration: strArr, figure: { type: 'integer' }, challenge: obj({ prompt: str, options: strArr, answer: { type: 'integer' }, explain: str, exercise: answerSpec }) }),
    },
    ending: str,
  }),
  terms: { type: 'array', items: obj({ term: str, definition: str }) },
  facts: { type: 'array', items: obj({ statement: str, isTrue: { type: 'boolean' }, explain: str }) },
  quiz: { type: 'array', items: mc },
  cloze: { type: 'array', items: obj({ sentence: str, answer: str, hint: str }) },
  sequences: { type: 'array', items: obj({ prompt: str, items: strArr }) },
  exam: { type: 'array', items: mc },
  math: MATH_SCHEMA, // empty arrays for blocks without calculations
  // Figures from the source material worth showing (diagrams, maps, charts…); located and cut out afterwards.
  figures: { type: 'array', items: obj({ source: { type: 'integer' }, page: { type: 'integer' }, description: str, caption: str }) },
  // How hard and how long: lets the study plan weigh difficulty and size, not just counts.
  effort: obj({ difficulty: { type: 'integer' }, minutes: { type: 'integer' } }),
});

/* ---------- normalisation: never trust input, AI or pasted ---------- */
// Shared normalisers for untrusted input (also used by matura/model.js).
export const s = (v, d = '') => (typeof v === 'string' ? v.trim() : v == null ? d : String(v).trim());
export const arr = (v) => (Array.isArray(v) ? v : []);
const paras = (v) => (Array.isArray(v) ? v.map((x) => s(x)).filter(Boolean) : s(v).split(/\n{2,}/).map((x) => x.trim()).filter(Boolean));

function normMC(q) {
  const options = arr(q?.options).map((o) => s(o)).filter(Boolean);
  const answer = Number.isInteger(q?.answer) ? q.answer : parseInt(q?.answer, 10);
  if (!s(q?.question ?? q?.prompt) || options.length < 2 || !(answer >= 0 && answer < options.length)) return null;
  return { question: s(q.question ?? q.prompt), options, answer, explain: s(q.explain) };
}

// Practice tasks of a scene (see core/task.js); a broken one is left out.
function normTask(t) {
  const prompt = s(t?.prompt), explain = s(t?.explain);
  if (!prompt) return null;
  if (t.type === 'choice') { const q = normMC(t); return q && { type: 'choice', prompt, options: q.options, answer: q.answer, explain }; }
  if (t.type === 'gap') {
    const answers = arr(t.answers).map((x) => s(x)).filter(Boolean);
    return answers.length && prompt.split('___').length === 2 ? { type: 'gap', prompt, answers, hint: s(t.hint), explain, ...(t.exact === true && { exact: true }) } : null;
  }
  const spec = t.type === 'number' ? normSpec(t) : null;
  return spec && { type: 'number', prompt, ...spec, explain };
}

/* ---------- sources ----------
   topic.sources = [{ id, kind, name, url, hasFile }]
   block.sources = [{ source: <0-based index into topic.sources>, location }]
   In packs and AI output `source` is 1-based (humans count from 1).
   Older data had a single topic.source / block.sourceLocation — the helpers below read both. */
export function topicSources(topic) {
  if (Array.isArray(topic?.sources) && topic.sources.length) return topic.sources;
  return topic?.source ? [{ id: 'legacy', ...topic.source }] : [];
}
export function blockSources(lb) {
  if (Array.isArray(lb?.sources) && lb.sources.length) return lb.sources;
  return [{ source: 0, location: lb?.sourceLocation || '' }];
}
// 1-based refs from a pack / Claude -> clean 0-based refs (deduplicated, clamped to known sources).
export function normSourceRefs(refs, sourceCount = 1, legacyLocation = '') {
  const seen = new Set();
  const out = arr(refs).map((r) => {
    const n = typeof r === 'number' ? r : parseInt(r?.source, 10);
    const idx = Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), Math.max(sourceCount - 1, 0)) : 0;
    return { source: idx, location: s(r?.location) };
  }).filter((r) => { const k = `${r.source}|${r.location}`; if (seen.has(k)) return false; seen.add(k); return true; });
  if (!out.length) out.push({ source: 0, location: s(legacyLocation) });
  return out;
}
function normSource(src, i) {
  const url = /^https?:\/\/\S+$/i.test(s(src?.url)) ? s(src?.url) : null; // only web links (no javascript:, data: …)
  return { id: s(src?.id) || `s${i + 1}`, kind: s(src?.kind, 'import'), name: s(src?.name) || url || `Source ${i + 1}`, url, hasFile: false };
}

// A typed-answer spec is usable if every expression parses (and evaluates, for numbers).
export function normSpec(x) {
  const kind = ['number', 'set', 'expression'].includes(x?.kind) ? x.kind : 'none';
  if (kind === 'none') return null;
  const exprs = arr(x.exprs).map((e) => s(e)).filter(Boolean);
  const vars = arr(x.vars).map((v) => s(v)).filter((v) => /^[a-z]$/i.test(v));
  if (!exprs.length) return null;
  try {
    if (kind === 'expression') { parse(exprs[0], { decimalComma: false }); return { kind, exprs: [exprs[0]], vars: vars.length ? vars : ['x'] }; }
    if (exprs.some((e) => !Number.isFinite(calc(e)))) return null;
    return { kind, exprs: kind === 'number' ? [exprs[0]] : exprs, vars: [], ...(kind === 'set' && x.ordered ? { ordered: true } : {}) };
  } catch { return null; }
}

function normMath(m) {
  const formulas = arr(m?.formulas).map((f) => ({ name: s(f?.name), latex: s(f?.latex), explain: s(f?.explain) })).filter((f) => f.latex);
  const workedExamples = arr(m?.workedExamples).map(normWorked).filter(Boolean);
  const list = (from, id) => arr(from).map((t, i) => ({
    id: s(t?.id) || `${id}${i + 1}`, title: s(t?.title), skill: s(t?.skill), difficulty: Math.min(3, Math.max(1, parseInt(t?.difficulty, 10) || 2)),
    text: s(t?.text), hint: s(t?.hint), steps: arr(t?.steps).map((x) => s(x)).filter(Boolean),
    params: arr(t?.params).filter((p) => /^[a-zA-Z]\w*$/.test(s(p?.name)) && Number.isFinite(+p.min) && Number.isFinite(+p.max))
      .map((p) => ({ name: s(p.name), min: +p.min, max: +p.max, step: +p.step > 0 ? +p.step : 1, exclude: arr(p.exclude).map(Number).filter(Number.isFinite) })),
    derived: arr(t?.derived).filter((d) => s(d?.name) && s(d?.expr)).map((d) => ({ name: s(d.name), expr: s(d.expr) })),
    constraints: arr(t?.constraints).map((c) => s(c)).filter(Boolean),
    answers: arr(t?.answers).map((a) => ({ label: s(a?.label), kind: ['number', 'set', 'expression'].includes(a?.kind) ? a.kind : 'number', exprs: arr(a?.exprs).map((e) => s(e)).filter(Boolean), vars: arr(a?.vars).map((v) => s(v)).filter(Boolean), display: s(a?.display), ...(a?.ordered ? { ordered: true } : {}) })).filter((a) => a.exprs.length),
  })).filter((t) => t.text && t.answers.length && templateSound(t)); // drop templates that can't produce valid exercises
  const templates = list(m?.templates, 't'), hard = list(m?.hard, 'h'); // hard: exam-level problems (trainer)
  return { formulas, workedExamples, templates, ...(hard.length ? { hard } : {}) };
}

export function normWorked(w) {
  const out = {
    title: s(w?.title), problem: s(w?.problem), result: s(w?.result),
    steps: arr(w?.steps).map((st) => ({ explain: s(st?.explain), work: s(st?.work), check: st?.check ? (normSpec(st.check) ? { prompt: s(st.check.prompt), ...normSpec(st.check) } : null) : null })).filter((st) => st.explain || st.work),
  };
  return out.problem && out.steps.length ? out : null;
}

// A template is sound if it reliably produces exercises whose text and steps are fully filled in
// (no "{=…}" left over because a computed value failed).
function templateSound(t) {
  let ok = 0;
  for (let k = 0; k < 8; k++) {
    const x = instantiate(t);
    if (!x) continue;
    const text = [x.text, x.hint, ...x.steps].join('\n');
    if (/\{=[^{}]*\}/.test(text)) return false;
    ok++;
  }
  return ok >= 6;
}

function normIntro(x) {
  const intro = { hook: s(x?.hook), why: s(x?.why), goals: arr(x?.goals).map((g) => s(g)).filter(Boolean) };
  return intro.hook || intro.why || intro.goals.length ? intro : null;
}

export const isMathBlock = (lb) => !!(lb?.math && (lb.math.templates?.length || lb.math.workedExamples?.length));

export function normalizeBlock(raw, extra = {}, { sourceCount = 1 } = {}) {
  const r = raw || {};
  const story = r.story || {};
  const scenes = arr(story.scenes).map((sc) => {
    const c = sc?.challenge || {};
    const exercise = normSpec(c.exercise);
    const ch = exercise ? null : normMC({ ...c, question: c.prompt ?? c.question });
    const narration = paras(sc?.narration);
    if (!narration.length) return null;
    const challenge = exercise ? { prompt: s(c.prompt ?? c.question), options: [], answer: -1, explain: s(c.explain), exercise }
      : ch ? { prompt: ch.question, options: ch.options, answer: ch.answer, explain: ch.explain } : null;
    if (challenge && c.guess === true) challenge.guess = true; // asked before it is explained: a wrong answer is no mistake
    const figure = Number.isInteger(sc.figure) && sc.figure >= 0 ? sc.figure : -1;
    const practice = arr(sc.practice).map(normTask).filter(Boolean);
    return { heading: s(sc.heading), narration, challenge, figure, ...(practice.length ? { practice } : {}) };
  }).filter(Boolean);

  // Figures: stored ones have an id (already cut out); fresh ones from Claude are requests (source/page/description).
  const figIn = arr(r.figures);
  const figures = figIn.filter((f) => f?.id).map((f) => ({ id: s(f.id), caption: s(f.caption), alt: s(f.alt || f.description) }));
  const figureRequests = figIn.filter((f) => !f?.id && Number.isInteger(+f?.page) && s(f?.description))
    .map((f) => ({ source: Math.max(0, (parseInt(f.source, 10) || 1) - 1), page: Math.max(1, parseInt(f.page, 10)), description: s(f.description), caption: s(f.caption) }));
  const eff = r.effort || {};
  const effort = Number.isFinite(+eff.minutes) && +eff.minutes > 0
    ? { difficulty: Math.min(5, Math.max(1, parseInt(eff.difficulty, 10) || 3)), minutes: Math.min(240, Math.max(5, Math.round(+eff.minutes))) }
    : null;

  const lb = {
    id: extra.id || r.id || uid(),
    title: s(r.title, 'Untitled block'),
    intro: normIntro(r.intro),
    overview: paras(r.overview),
    keyPoints: arr(r.keyPoints).map((x) => s(x)).filter(Boolean),
    examples: arr(r.examples).map((e) => ({ concept: s(e?.concept), example: s(e?.example) })).filter((e) => e.example),
    sources: normSourceRefs(r.sources, sourceCount, r.sourceLocation),
    ...(s(r.beyond) && { beyond: s(r.beyond) }), // what its sources do not say
    lernziele: [...new Set(arr(r.lernziele).map((x) => s(x)).filter(Boolean))],
    story: { title: s(story.title, s(r.title)), setting: s(story.setting), scenes, ending: s(story.ending) },
    terms: arr(r.terms).map((t) => ({ term: s(t?.term), definition: s(t?.definition) })).filter((t) => t.term && t.definition),
    facts: arr(r.facts).map((f) => ({ statement: s(f?.statement), isTrue: f?.isTrue === true || f?.isTrue === 'true', explain: s(f?.explain) })).filter((f) => f.statement),
    quiz: arr(r.quiz).map(normMC).filter(Boolean),
    cloze: arr(r.cloze).map((c) => ({ sentence: s(c?.sentence), answer: s(c?.answer), hint: s(c?.hint), ...(c?.exact === true && { exact: true }) })).filter((c) => c.answer && c.sentence.includes('___')),
    sequences: arr(r.sequences).map((q) => ({ prompt: s(q?.prompt), items: arr(q?.items).map((x) => s(x)).filter(Boolean) })).filter((q) => q.items.length >= 3),
    exam: arr(r.exam).map(normMC).filter(Boolean),
    math: normMath(r.math),
    figures,
    effort,
  };
  if (figureRequests.length) lb._figureRequests = figureRequests; // consumed by the generator, never stored
  return { ...lb, ...extra, id: lb.id };
}

/* ---------- packs (import / export) ---------- */
// { format: 'lumen-pack', version: 2,
//   topic: { title, summary, sources: [ { kind, name, url } ] },
//   groups: [ { title, blocks: [ <BLOCK_SCHEMA objects, with sources: [{ source: 1, location }]> ] } ] }
// Version-1 packs (topic.source + block.sourceLocation) still import.
const hasContent = (lb) => lb.story.scenes.length > 0 || lb.exam.length > 0 || lb.quiz.length > 0 || lb.math.templates.length > 0;
export function packToTopic(pack) {
  if (!pack || typeof pack !== 'object') throw new Error('This is not a Lumen pack. Copy the whole answer, from the first { to the last }.');
  const t = pack.topic || pack;
  const groupsIn = arr(pack.groups ?? t.groups);
  if (!groupsIn.length) throw new Error('The pack has no "groups", so there are no blocks in it. Copy the whole answer once more.');
  const sourcesIn = arr(t.sources).length ? arr(t.sources) : [t.source || {}];
  const sources = sourcesIn.map(normSource);
  if (t.aiAuthored || sources.some((x) => x.kind === 'claude')) throw new Error('This pack was written by Claude without your own material. Lumen only uses blocks made from your material.');
  const topicId = uid();
  const blocks = [], skipped = [];
  const groups = groupsIn.map((g) => {
    const gid = uid();
    const ids = arr(g?.blocks).map((b) => {
      const lb = normalizeBlock(b, { topicId, groupId: gid, order: blocks.length, id: uid() }, { sourceCount: sources.length });
      if (!hasContent(lb)) { skipped.push(lb.title); return null; }
      blocks.push(lb);
      return lb.id;
    }).filter(Boolean);
    return { id: gid, title: s(g?.title, 'Group'), blockIds: ids };
  }).filter((g) => g.blockIds.length);
  if (!blocks.length) throw new Error('The pack contains no blocks with something to learn (a story, questions or exercises).');
  const topic = {
    id: topicId,
    title: s(t.title, 'Imported topic'),
    summary: s(t.summary),
    sources,
    subjectId: s(t.subjectId) || null,
    groups,
    createdAt: Date.now(),
  };
  return { topic, blocks, skipped }; // skipped: titles of blocks without anything to learn
}

export function topicToPack(topic, blocks) {
  const byId = new Map(blocks.map((b) => [b.id, b]));
  const strip = ({ id, topicId, groupId, order, sourceLocation, sources, ...rest }) => ({
    ...rest,
    sources: blockSources({ sources, sourceLocation }).map((r) => ({ source: r.source + 1, location: r.location })),
  });
  return {
    format: 'lumen-pack',
    version: 2,
    topic: { title: topic.title, summary: topic.summary, subjectId: topic.subjectId || undefined, sources: topicSources(topic).map(({ kind, name, url }) => ({ kind, name, url })) },
    groups: topic.groups.map((g) => ({ title: g.title, blocks: g.blockIds.map((id) => byId.get(id)).filter(Boolean).map(strip) })),
  };
}
