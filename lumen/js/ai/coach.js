// Short Claude checks for active recall: "Teach it back" (explain a concept in 2 sentences)
// and oral exam practice (one question, spoken answer, graded like a Matura examiner).
import { generateJSON } from './claude.js';
import { getSettings } from '../core/store.js';

const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

/** Claude can be used right now (key set, online). */
export async function canAsk() {
  return !!(await getSettings()).apiKey && navigator.onLine;
}

const EXPLAIN_SCHEMA = obj({ verdict: { type: 'string', enum: ['solid', 'partly', 'off'] }, feedback: str, missing: str });

/** Check a 2-sentence explanation. Returns { verdict: solid|partly|off, feedback, missing }. */
export async function checkExplanation({ concept, reference, context = [], answer, language = 'German', signal }) {
  const { data } = await generateJSON({
    system: `You are a warm, precise tutor for a Swiss Matura student. Keep it short and concrete. The student explained a concept in their own words (it may be dictated, so ignore typos and missing punctuation). Judge only whether the MEANING is right and complete enough for the Matura.
verdict: "solid" = correct and covers the core; "partly" = right direction but something important is missing or vague; "off" = wrong or confused.
feedback: ONE short, encouraging sentence (max 20 words) that names what was good or what is wrong.
missing: the one most important thing missing or wrong, in max 15 words, or "" if solid.
Write feedback and missing in ${language}.`,
    content: [{ type: 'text', text: `Concept: ${concept}
Reference (from the student's learning block): ${reference}
${context.length ? `Context: ${context.join(' | ')}\n` : ''}
Student's explanation:
${answer || '(nothing)'}` }],
    schema: EXPLAIN_SCHEMA,
    effort: 'low',
    task: 'small', label: 'teach-back check',
    maxTokens: 2000,
    signal,
  });
  return { verdict: ['solid', 'partly', 'off'].includes(data.verdict) ? data.verdict : 'partly', feedback: String(data.feedback || ''), missing: String(data.missing || '') };
}

const ORAL_Q_SCHEMA = obj({ question: str, context: str, expected: strArr, lernziele: strArr });

/** One oral exam question in the official format, based on what the student has covered. */
export async function oralQuestion({ subject, format, lernziele, digest, avoid = [], signal }) {
  const { data } = await generateJSON({
    system: 'You are an experienced examiner of the Swiss Matura (Schweizerische Maturitätsprüfung). You write realistic oral exam questions. Write in the language the subject is examined in (German unless it is a language subject such as French, English or Italian).',
    content: [{ type: 'text', text: `Subject: ${subject}
Official oral exam format: ${format || 'This subject has no oral exam — write a question in the style of a 15-minute oral Matura exam anyway (as speaking practice).'}

Lernziele the student has studied:
${lernziele.map((x) => `${x.id}: ${x.text}`).join('\n')}
${digest ? `\nWhat their learning material covers:\n${digest}\n` : ''}${avoid.length ? `\nDo not repeat these earlier questions:\n${avoid.map((q) => `- ${q}`).join('\n')}\n` : ''}
Write ONE oral exam question that the student can answer by speaking for 2–3 minutes (a short practice round, not the full 15 minutes). Start with a concrete task ("Erklären Sie…", "Vergleichen Sie…", "Analysieren Sie…"), Matura level, testing understanding rather than isolated facts.
- question: the task as the examiner would say it.
- context: a short text excerpt, data, a scenario or a description of a figure the question refers to, or "" if none is needed.
- expected: 3–6 bullet points a very good answer covers (in the exam language).
- lernziele: ids from the list above that the question tests.` }],
    schema: ORAL_Q_SCHEMA,
    effort: 'medium',
    task: 'small', label: 'oral question',
    maxTokens: 4000,
    signal,
  });
  return { question: String(data.question || ''), context: String(data.context || ''), expected: (data.expected || []).map(String), lernziele: (data.lernziele || []).map(String) };
}

const ORAL_GRADE_SCHEMA = obj({ grade: { type: 'number' }, good: strArr, missing: strArr, outline: strArr, tip: str });

/** Grade a spoken (transcribed) answer like a Matura examiner. grade: Swiss 1–6 in half steps. */
export async function gradeOral({ subject, q, answer, signal }) {
  const { data } = await generateJSON({
    system: 'You are a fair, encouraging Swiss Matura examiner. The answer was spoken and transcribed automatically: ignore transcription errors, filler words and missing punctuation, and judge the content, structure and use of technical terms. Write in the language of the question. Keep every bullet short (max 15 words).',
    content: [{ type: 'text', text: `Subject: ${subject}
Question: ${q.question}
${q.context ? `Context: ${q.context}\n` : ''}A very good answer covers: ${q.expected.join(' | ')}

Student's spoken answer (transcript):
${answer || '(no answer)'}

Return:
- grade: Swiss grade 1–6 in half steps (6 = excellent, 4 = sufficient), judged for a 2–3 minute answer.
- good: 1–3 things that were good.
- missing: 0–3 important things missing or wrong.
- outline: 3–6 bullets — how a strong answer would be structured.
- tip: one concrete tip for speaking in the oral exam next time.` }],
    schema: ORAL_GRADE_SCHEMA,
    effort: 'medium',
    task: 'small', label: 'oral grading',
    maxTokens: 4000,
    signal,
  });
  const grade = Math.min(6, Math.max(1, Math.round((+data.grade || 1) * 2) / 2));
  return { grade, good: data.good || [], missing: data.missing || [], outline: data.outline || [], tip: String(data.tip || '') };
}
