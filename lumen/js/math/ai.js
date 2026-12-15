// Claude for math: check a photo of handwritten work, and generate harder exam-style problems.
import { generateJSON } from '../ai/claude.js';

const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

const PHOTO_SCHEMA = obj({
  readable: { type: 'boolean' },
  verdict: { type: 'string', enum: ['correct', 'partly', 'incorrect'] },
  firstMistake: str,
  feedback: str,
});

/** Check a photo of a handwritten solution. image = { data (base64), mediaType }. */
export async function checkHandwritten({ problem, solution, image }, { signal } = {}) {
  const { data } = await generateJSON({
    system: 'You are a patient Swiss Matura maths teacher. You check a photo of a student\'s handwritten solution. Read every line. Find the FIRST real mistake (calculation, sign, method, missing step) and explain it briefly and concretely. Praise what is right. Never just give the full solution. Use LaTeX in $…$ for formulas. Answer in the language of the problem.',
    content: [
      { type: 'image', source: { type: 'base64', media_type: image.mediaType, data: image.data } },
      { type: 'text', text: `Problem:\n${problem}\n\nReference solution (for you, do not copy it out):\n${solution}\n\nCheck the student's handwritten work in the photo. readable = false if you can't read it. verdict: correct / partly / incorrect. firstMistake: the line/step and what is wrong ("" if none). feedback: 2–4 short sentences.` },
    ],
    schema: PHOTO_SCHEMA,
    effort: 'medium',
    label: 'check handwriting',
    signal,
  });
  return data;
}

const PROBLEM_SCHEMA = obj({
  problem: str,
  answers: { type: 'array', items: obj({ label: str, kind: { type: 'string', enum: ['number', 'set', 'expression'] }, exprs: strArr, vars: strArr, display: str }) },
  hint: str,
  steps: strArr,
});

/** A fresh, harder (Matura exam level) problem for this block, with exact answers and a worked solution. */
export async function harderProblem(lb, { signal } = {}) {
  const formulas = (lb.math?.formulas || []).map((f) => `${f.name}: ${f.latex}`).join('\n');
  const skills = (lb.math?.templates || []).map((t) => t.skill || t.title).filter(Boolean).join('; ');
  const { data } = await generateJSON({
    system: 'You write Swiss Matura exam problems with exact, verified answers. Solve the problem yourself carefully before giving the answers.',
    content: [{ type: 'text', text: `Topic: ${lb.title}
Key points: ${lb.keyPoints.join(' | ')}
Formulas: ${formulas || '-'}
Skills practised so far: ${skills || '-'}

Write ONE new exam-level problem that combines these skills (harder than routine drill, like a real Matura task, possibly in a short real-world context). Use the language of the topic. LaTeX in $…$.
answers: one entry per thing to compute. kind number | set | expression; exprs = exact answers in plain calculator syntax ("sqrt(3)/2", "-1", "2*x+1"; "." for decimals); vars = ["x"] for expressions; display = the answer as LaTeX.
hint: the first step. steps: the complete worked solution, LaTeX in $…$.` }],
    schema: PROBLEM_SCHEMA,
    effort: 'high',
    label: 'exam problems',
    signal,
  });
  return data;
}
