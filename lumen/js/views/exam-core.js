// The exam without its screens: drawing the questions, keeping them in a draft, reading and marking the answers.
import { shuffle, sample, shuffleOptions } from '../core/ui.js';
import { keyFor } from '../core/memory.js';
import { instantiate, usableTemplates } from '../math/templates.js';
import * as math from '../math/expr.js';

/* ---------------- the language of the questions ---------------- */
/** 'de', 'fr', 'en' … for the lang attribute: lesson content is German unless the subject is another language. */
export function langOf(topic) {
  const s = `${topic?.language || ''} ${topic?.found?.option || ''} ${topic?.subjectId || ''}`.toLowerCase();
  if (/franz|fran[cç]ais|french|^\s*fr\b/.test(s)) return 'fr';
  if (/engli|^\s*en\b/.test(s)) return 'en';
  if (/itali/.test(s)) return 'it';
  if (/spani|espa/.test(s)) return 'es';
  return 'de';
}

/* ---------------- drawing the questions ---------------- */
const bare = (s) => String(s).toLowerCase().replace(/\$[^$]*\$|\([^)]*\)/g, ' ').replace(/^\s*(der|die|das|the|le|la|les|un|une|l[’'])\s*(?=\S)/, '')
  .replace(/\s+/g, ' ').trim() || String(s).trim();
/** "Joule" and "Joule (J)", "Aldose" and "Aldosen": only one of them may be among the choices. */
export function sameWord(a, b) {
  const [x, y] = [bare(a), bare(b)].sort((p, q) => p.length - q.length);
  return x === y || (x.length >= 4 && y.startsWith(x) && y.length - x.length <= 2);
}

// Every kind of block material becomes the same kind of question: multiple choice, or (maths) an exercise to solve.
function questionsFrom(lb, lang, { exam = Infinity, quiz = 0, facts = 0, cloze = 0, gen = 0 } = {}) {
  const out = [];
  const add = (q) => out.push({ ...q, from: lb.title, blockId: lb.id, lang });
  const mc = (kind, q) => add({ prompt: q.question, options: q.options, answer: q.answer, explain: q.explain, key: keyFor(kind, q.question) });
  const templates = usableTemplates(lb);
  for (let k = 0; k < gen && templates.length; k++) {
    const t = templates[k % templates.length], ex = instantiate(t);
    if (ex) add({ prompt: ex.text, label: 'Exercise', exercise: packExercise(ex, t), fixed: true, explain: '' });
  }
  sample(lb.exam || [], exam).forEach((q) => mc('x', q));
  sample(lb.quiz || [], quiz).forEach((q) => mc('q', q));
  sample(lb.facts || [], facts).forEach((f) => add({ prompt: f.statement, label: 'True or false?', options: ['True', 'False'], answer: f.isTrue ? 0 : 1, explain: f.explain, fixed: true, key: keyFor('f', f.statement) }));
  const pool = [...(lb.cloze || []).map((c) => c.answer), ...(lb.terms || []).map((t) => t.term)];
  sample(lb.cloze || [], cloze).forEach((c) => {
    const others = [];
    for (const x of shuffle(pool)) if (others.length < 3 && ![c.answer, ...others].some((y) => sameWord(x, y))) others.push(x);
    if (others.length >= 2) add({ prompt: c.sentence, label: 'Fill the gap', options: [c.answer, ...others], answer: 0, explain: c.hint, key: keyFor('c', c.sentence) });
  });
  return out;
}

const mixed = (qs) => shuffle(qs).map((q) => (q.fixed ? q : { ...q, ...shuffleOptions(q.options, q.answer) }));
export const blockQuestions = (lb, lang) => mixed(questionsFrom(lb, lang, { exam: 10, quiz: 2, facts: 2, cloze: 2, gen: 4 }));
export function topicQuestions(blocks, lang) {
  const per = Math.max(2, Math.ceil(30 / Math.max(1, blocks.length)));
  return mixed(blocks.flatMap((b) => questionsFrom(b, lang, { exam: per - 1, facts: 1, gen: 1 }))).slice(0, 40);
}

/* ---------------- exercises in a draft ---------------- */
// An expected expression is a function, and those can't be stored: keep its formula and the numbers instead.
function packExercise(ex, template) {
  return {
    ...ex,
    answers: ex.answers.map((a, k) => ({ ...Object.fromEntries(Object.entries(a).filter(([, v]) => typeof v !== 'function')), src: template.answers[k].exprs[0] })),
  };
}
/** The answers of an exercise as checkAnswer needs them. */
export function specsOf(ex) {
  return ex.answers.map((a) => {
    if (a.kind !== 'expression') return a;
    const ast = math.parse(a.src, { decimalComma: false, names: new Set([...Object.keys(ex.scope), ...a.vars]) });
    return { ...a, fn: (pt) => math.evaluate(ast, { ...ex.scope, ...pt }) };
  });
}

/* ---------------- reading an answer (says nothing about right or wrong) ---------------- */
const GENERIC = 'I can’t read this yet.';
/** Why a typed answer can't be read, or ''. */
function unread(src, spec) {
  if (math.readable) {
    const r = math.readable(src, spec);
    if (typeof r === 'string') return r;
    if (r && typeof r === 'object') return r.ok ? '' : r.message || GENERIC;
    return r === false ? GENERIC : '';
  }
  try {
    if (spec.kind === 'expression') { math.parse(String(src).replace(/^\s*[a-zA-Z]('?)\s*(\([a-z]\))?\s*=\s*/, '')); return ''; }
    const parts = math.splitAnswer(src);
    return parts.length && parts.every((p) => Number.isFinite(math.evaluate(math.parse(p)))) ? '' : GENERIC;
  } catch { return GENERIC; }
}
/** What is missing in typed fields: { open: nothing typed, notes: [text per field, '' = fine] } */
export function lookAt(specs, a) {
  const typed = specs.map((_, k) => String(a?.[k] || '').trim());
  if (!typed.some(Boolean)) return { open: true, notes: [] };
  return { open: false, notes: specs.map((s, k) => (typed[k] ? unread(typed[k], s) : 'This field is still empty.')) };
}
/** The same for any question of the exam. */
export const look = (q, a) => (q.exercise ? lookAt(specsOf(q.exercise), a) : { open: a == null, notes: [] });

/* ---------------- marking ---------------- */
/** Which parts of an answer are right. Only an answer with every part right counts. */
export const partsOf = (q, a) => (q.exercise ? specsOf(q.exercise).map((s, k) => !!String(a?.[k] || '').trim() && math.checkAnswer(a[k], s).ok) : [a === q.answer]);
/** How many must be right. (0.8 × 35 is 28.000000000000004 for a computer, hence the tiny margin.) */
export const needed = (pass, n) => Math.ceil(pass * n - 1e-9);
export function mark(questions, answers, pass) {
  const parts = questions.map((q, k) => partsOf(q, answers[k]));
  const right = parts.map((p) => p.every(Boolean));
  const score = right.filter(Boolean).length, need = needed(pass, questions.length);
  return { parts, right, score, need, max: questions.length, passed: score >= need, pct: score / questions.length };
}
