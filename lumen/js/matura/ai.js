// Claude-powered Matura features: coverage check, trial-exam import, answer grading.
import { generateJSON } from '../ai/claude.js';
import { lernzieleList } from '../ai/prompts.js';

const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

const COVERAGE_SCHEMA = obj({
  results: { type: 'array', items: obj({ id: str, status: { type: 'string', enum: ['covered', 'partial', 'missing'] }, blocks: strArr, note: str }) },
});

const TRIAL_SCHEMA = obj({
  title: str,
  session: str,
  durationMinutes: { type: 'integer' },
  questions: {
    type: 'array',
    items: obj({
      number: str, prompt: str, context: str, points: { type: 'number' },
      type: { type: 'string', enum: ['open', 'mc'] }, options: strArr, answer: { type: 'integer' },
      solution: str, page: { type: 'integer' }, lernziele: strArr,
    }),
  },
});

const GRADE_SCHEMA = obj({ points: { type: 'number' }, feedback: str });

const digest = (blocks) => blocks.map((b) => [
  `[${b.id}] ${b.title}`,
  b.keyPoints?.length ? `Key points: ${b.keyPoints.join(' | ')}` : '',
  b.terms?.length ? `Terms: ${b.terms.map((t) => t.term).join(', ')}` : '',
  b.overview?.length ? `Overview: ${b.overview.join(' ').slice(0, 600)}` : '',
].filter(Boolean).join('\n')).join('\n\n');

/** Compare the learning blocks of a subject with its Lernziele. */
export async function checkCoverage(subjectName, lernziele, blocks, { signal } = {}) {
  const { data } = await generateJSON({
    system: 'You check study material against the official learning goals (Lernziele) of the Swiss Matura exam. Be strict: a Lernziel is "covered" only if the material teaches enough to answer Matura exam questions on it; "partial" if it is touched but important parts are missing; otherwise "missing". Answer in German.',
    content: [{ type: 'text', text: `Subject: ${subjectName}

Lernziele:
${lernzieleList(lernziele)}

Learning blocks the student has (id in brackets):
${digest(blocks)}

For EVERY Lernziel return one result: id, status, blocks = ids of the blocks that teach it (empty if missing), note = one short sentence (for partial/missing: what is still missing).` }],
    schema: COVERAGE_SCHEMA,
    effort: 'medium',
    label: 'coverage check',
    signal,
  });
  return data.results;
}

/** Turn a past exam (PDF or text) into a structured trial exam. */
export async function extractTrial(source, subjectName, lernziele, { signal } = {}) {
  const doc = source.pdfBase64
    ? { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: source.pdfBase64 }, title: source.name }
    : { type: 'document', source: { type: 'text', media_type: 'text/plain', data: source.text }, title: source.name };
  const { data } = await generateJSON({
    system: 'You convert past Swiss Matura exam papers into a structured format for a practice app. Keep every question\'s wording exactly as in the paper. Never invent questions.',
    content: [doc, { type: 'text', text: `This is a past exam paper of the Schweizerische Maturitätsprüfung in "${subjectName}".
Extract EVERY task/sub-task as one question, in order:
- number: as in the paper (e.g. "2b"). prompt: the exact task text. context: any text, data, or description of a figure/table/source the task refers to (write "siehe Originalaufgabe S. X" if a figure cannot be described), else "".
- points: the points from the paper (0 if not stated). type: "mc" only for real multiple-choice tasks (then options + answer = 0-based index of the correct option, if you are sure; else -1); otherwise "open" with options [] and answer -1.
- solution: a concise, correct model answer (Musterlösung) at Matura level, written by you, in the paper's language.
- page: page number in the paper (0 if unknown).
- lernziele: ids of the matching Lernziele from this list:
${lernzieleList(lernziele)}
title: e.g. "Biologie Sommer 2025". session: e.g. "Sommer 2025" ("" if unknown). durationMinutes: from the paper, or 0.` }],
    schema: TRIAL_SCHEMA,
    effort: 'high',
    label: 'import exam',
    maxTokens: 64000,
    signal,
  });
  return data;
}

/** Grade one open answer against the model solution. */
export async function gradeAnswer(subjectName, q, answer, { signal } = {}) {
  const { data } = await generateJSON({
    system: 'You are a fair, experienced Swiss Matura examiner. Grade the student\'s answer. Give partial points where earned. Feedback: 1–3 short sentences in German, say what was missing.',
    content: [{ type: 'text', text: `Subject: ${subjectName}
Task ${q.number} (${q.points || 1} points): ${q.prompt}
${q.context ? `Context: ${q.context}\n` : ''}Model answer: ${q.solution}

Student answer:
${answer || '(no answer)'}

Return points (0 to ${q.points || 1}, steps of 0.5) and feedback.` }],
    schema: GRADE_SCHEMA,
    effort: 'low',
    task: 'small', label: 'grade answer',
    signal,
  });
  return { points: Math.max(0, Math.min(q.points || 1, data.points)), feedback: data.feedback };
}

// Free route (no API key): the user pastes this into a Claude chat together with the exam PDF.
export function manualTrialPrompt(subjectName, lernziele) {
  return `I'm attaching a past exam paper of the Swiss Matura (Schweizerische Maturitätsprüfung) in "${subjectName}". Convert it for my practice app.
Extract EVERY task/sub-task in order, keep the wording exactly. Reply with ONLY one JSON code block:
{ "format": "lumen-trial", "title": "${subjectName} Sommer 2025", "session": "Sommer 2025", "durationMinutes": 0,
  "questions": [ { "number": "1a", "prompt": "exact task text", "context": "text/data/figure description the task refers to, or ''",
    "points": 2, "type": "open", "options": [], "answer": -1, "solution": "your concise model answer", "page": 1, "lernziele": ["ids"] } ] }
"type" is "mc" only for multiple choice (then "options" and "answer" = 0-based index). "lernziele" = matching ids from this list:
${lernzieleList(lernziele)}`;
}
