// Second pass for blocks with calculations: Claude recomputes every worked example, sample exercise and
// answer key independently and returns only what is wrong. Fixes are applied before the block is saved.
// Cheap: it does not re-read the source material, and it writes almost nothing when all is correct.
import { generateJSON } from './claude.js';
import { WORKED_SCHEMA, normWorked, normSpec, isMathBlock } from '../core/schema.js';
import { instantiate, answerText } from '../math/templates.js';

const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const int = { type: 'integer' };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

const VERIFY_SCHEMA = obj({
  worked: { type: 'array', items: obj({ index: int, problem: str, fixed: WORKED_SCHEMA }) },
  templates: { type: 'array', items: obj({ id: str, problem: str }) },
  answers: { type: 'array', items: obj({ where: { type: 'string', enum: ['scene', 'quiz', 'exam'] }, index: int, problem: str, answer: int, exprs: strArr }) },
  examples: { type: 'array', items: obj({ index: int, problem: str, example: str }) },
});

const SYSTEM = `You are a meticulous mathematics and science teacher. Before a learning block reaches students, you check every calculation in it.
For each item: solve it yourself, independently, step by step; then compare with what is written. Check signs, arithmetic, units, rounding, and that every step follows from the one before.
Report ONLY items that contain a real error (a wrong number, sign, step, result or answer key). Do not report style, wording or harmless notation choices. If everything is correct, return empty arrays.`;

const sampleOf = (t) => {
  const x = instantiate(t);
  return x ? { task: x.text, steps: x.steps, answers: x.answers.map(answerText) } : null;
};

function payload(lb) {
  const m = lb.math || {};
  return {
    title: lb.title,
    workedExamples: (m.workedExamples || []).map((w, index) => ({ index, problem: w.problem, steps: w.steps.map((s) => ({ explain: s.explain, work: s.work, check: s.check ? { kind: s.check.kind, exprs: s.check.exprs } : null })), result: w.result })),
    // Two concrete exercises per template, with the steps and answers the app computed.
    templates: (m.templates || []).map((t) => ({ id: t.id, title: t.title, samples: [sampleOf(t), sampleOf(t)].filter(Boolean) })),
    scenes: (lb.story?.scenes || []).map((sc, index) => ({ index, narration: sc.narration.join('\n'), prompt: sc.challenge.prompt, options: sc.challenge.options, answer: sc.challenge.answer, exercise: sc.challenge.exercise })),
    quiz: (lb.quiz || []).map((q, index) => ({ index, question: q.question, options: q.options, answer: q.answer })),
    exam: (lb.exam || []).map((q, index) => ({ index, question: q.question, options: q.options, answer: q.answer })),
    examples: (lb.examples || []).map((e, index) => ({ index, concept: e.concept, example: e.example })),
  };
}

/**
 * Check a block's calculations and fix what is wrong. Mutates and returns `lb`, plus a short report.
 * Blocks without calculations are returned unchanged (no API call).
 */
export async function verifyBlock(lb, { signal } = {}) {
  if (!isMathBlock(lb)) return { lb, fixed: 0 };
  const { data } = await generateJSON({
    system: SYSTEM,
    content: [{ type: 'text', text: `Check this learning block (JSON). LaTeX is used for formulas.

${JSON.stringify(payload(lb))}

Return:
- worked: every worked example with an error: index, problem = what is wrong (one sentence), fixed = the complete corrected worked example (same task unless the task itself is flawed; every step correct; check.exprs = the exact correct value in plain calculator syntax like "-3" or "sqrt(2)/2", kind "none" with exprs [] for steps without a check).
- templates: every template whose sample exercises have a wrong step or a wrong answer: id and problem. (These are removed.)
- answers: every scene challenge, quiz or exam question whose answer key is wrong: where, index, problem, answer = the 0-based index of the correct option (-1 for scene exercises), exprs = for scene exercises the exact correct answer(s), else [].
- examples: every example with a calculation error: index, problem, example = the corrected example text.` }],
    schema: VERIFY_SCHEMA,
    effort: 'high',
    maxTokens: 32000,
    label: 'math check',
    signal,
  });
  let fixed = 0;
  const m = lb.math;
  for (const w of data.worked || []) {
    const ok = normWorked(w.fixed);
    if (ok && m.workedExamples[w.index]) { m.workedExamples[w.index] = ok; fixed++; }
  }
  const bad = new Set((data.templates || []).map((t) => t.id));
  if (bad.size) { const before = m.templates.length; m.templates = m.templates.filter((t) => !bad.has(t.id)); fixed += before - m.templates.length; }
  for (const a of data.answers || []) {
    const list = a.where === 'quiz' ? lb.quiz : a.where === 'exam' ? lb.exam : null;
    if (list) {
      const q = list[a.index];
      if (q && a.answer >= 0 && a.answer < q.options.length && a.answer !== q.answer) { q.answer = a.answer; fixed++; }
      continue;
    }
    const ch = lb.story?.scenes?.[a.index]?.challenge;
    if (!ch) continue;
    if (ch.exercise) {
      const spec = normSpec({ kind: ch.exercise.kind, exprs: a.exprs, vars: ch.exercise.vars });
      if (spec) { ch.exercise = spec; fixed++; }
    } else if (a.answer >= 0 && a.answer < ch.options.length && a.answer !== ch.answer) { ch.answer = a.answer; fixed++; }
  }
  for (const e of data.examples || []) {
    if (lb.examples?.[e.index] && e.example?.trim()) { lb.examples[e.index].example = e.example.trim(); fixed++; }
  }
  return { lb, fixed };
}
