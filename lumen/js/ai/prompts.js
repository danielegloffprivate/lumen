// All prompt text in one place, so it can be tuned without touching logic.

const LEARNER = `The learner works best in short, clear steps. Design for that:
- Short, concrete sentences. One idea per sentence. No filler, no throat-clearing.
- Vivid examples and analogies beat abstract definitions.
- Bold (**like this**) only the 1–3 words per paragraph that carry the key fact.
- Everything must be accurate to the source material. Never invent facts that are not supported by it.
- Be precise: every definition, name, date, number and formula must be exactly right. If you are not sure something is correct, leave it out.
- Write in the same language as the source material (if the sources use different languages, use the language of source 1).`;

export const GRANULARITY = {
  small: { label: 'More, smaller blocks', minutes: '5–8', hint: 'Prefer many narrow blocks.' },
  balanced: { label: 'Balanced', minutes: '10–15', hint: 'Balance breadth and depth.' },
  large: { label: 'Fewer, bigger blocks', minutes: '20–25', hint: 'Prefer fewer, broader blocks.' },
};

export const OUTLINE_SYSTEM = `You turn study material into a course of small "learning blocks".
${LEARNER}`;

const sourceList = (names) => names.map((n, i) => `  ${i + 1}. ${n}`).join('\n');

const multiSourceRules = (names) => (names.length < 2 ? '' : `
The material consists of ${names.length} sources, attached in this order:
${sourceList(names)}
Build ONE course from all of them. Organise by topic, not by source: when sources cover the same idea, merge them into the same block and combine their details. If sources contradict each other, say so in the block and name both views.
`);

export const lernzieleList = (lz) => lz.map((x) => `${x.id}: [${x.area}] ${x.text}`).join('\n');

const lernzieleRules = (subject) => (!subject ? '' : `
This course prepares for the Swiss Matura exam (Schweizerische Maturitätsprüfung) in "${subject.name}". The official learning goals (Lernziele) are:
${lernzieleList(subject.lernziele)}
Prioritise what these Lernziele require. In each block's "lernziele" list the ids of every Lernziel the block fully teaches from the material (only ids from the list above). Material that serves no Lernziel may be covered briefly or skipped.
`);

export function outlinePrompt({ granularity = 'balanced', focus = '', names = [], subject = null }) {
  const g = GRANULARITY[granularity] || GRANULARITY.balanced;
  return `Read the attached source material and plan a course.
${multiSourceRules(names)}${lernzieleRules(subject)}
Split it into learning blocks. Each block covers ONE coherent idea and takes about ${g.minutes} minutes to learn. ${g.hint}
Group related blocks (usually following the material's own chapters or themes). Use 1–8 groups with 1–8 blocks each; a short article may need only 1 group with 2–4 blocks, a whole book may need 30+ blocks.
Together the blocks must cover everything exam-relevant in the material, without overlap.
${focus ? `\nThe learner asked to focus on: ${focus}\n` : ''}
Fields:
- title: the topic's name. emoji: one fitting emoji. summary: 2–3 sentences on what the learner will know afterwards.
- language: the language of the material, e.g. "English".
- groups[].blocks[].scope: 2–4 sentences listing exactly which facts, concepts, names, dates and arguments this block must teach.
- groups[].blocks[].sources: every source this block draws on. source = the source's number (1-based, in the order attached); location = where in that source (chapter, section heading, page range, or timestamp).
- lernzielEstimates: ${subject ? `for EVERY Lernziel in the list above (whether this material covers it or not), estimate how many minutes an average Matura candidate needs to master it to exam level — learning, practice and a first review — and its difficulty 1 (easy, mostly facts) to 5 (hard: abstract, many steps, lots of practice). Judge difficulty and size realistically: a broad or abstract Lernziel takes far longer than a narrow factual one. Use this material to calibrate how deep the exam goes.` : 'return an empty array.'}`;
}

// Figures: Claude names them (source + page + description); the app finds and cuts them out afterwards.
export const FIGURE_RULES = `
FIGURES: The attached material contains images (diagrams, charts, maps, photos, schematic drawings, tables set as graphics). Where a figure really helps understanding, use it:
- figures: up to 4 figures from the material that belong to THIS block. source = the source's number (1-based); page = the page number in that PDF (1 for a photo); description = what the figure shows and where it sits on the page, precise enough to find it (e.g. "line chart of the forgetting curve, upper half of the page"); caption = a short caption for the learner in the material's language.
- story.scenes[].figure: the index (0-based) of the figure in "figures" to show with that scene, or -1. Refer to the figure in the narration ("Look at the diagram: …").
- Do not invent figures; use only images that really exist in the material. If there are none for this block, return an empty array and -1 everywhere.
`;
const NO_FIGURES = '\nFIGURES: return "figures": [] and story.scenes[].figure = -1 (this material has no images).\n';

const EFFORT_RULES = `
- effort: difficulty 1–5 (1 = easy facts, 5 = hard: abstract, many steps, needs lots of practice) and minutes = realistic total time an average Matura candidate needs to really learn this block (reading, story, exercises, exam, first review). Base it on the difficulty and the amount of content, not on the number of questions.
`;

// Instructions for blocks that involve calculation (maths, physics, chemistry calculations, statistics…).
export const MATH_RULES = `
MATH / CALCULATION (fill "math" only if the scope involves formulas, calculations or procedures — maths, physics, chemistry calculations, statistics, finance; otherwise return empty arrays for formulas, workedExamples and templates, and exercise.kind "none" everywhere):
- PRECISION COMES FIRST. Before you write any worked example, exercise, answer key or numeric example, solve it completely yourself and verify the result a second way (substitute back, estimate, or recompute differently). Every number in a step must follow exactly from the step before. Use exact values (fractions, roots, π) unless the task asks for decimals; when you round, say to how many places. Worked examples taken from the material keep its numbers — check them too, and if the material has an error, correct it and say so in that step's explain. (The app double-checks every calculation afterwards; anything wrong is replaced or removed.)
- Write ALL mathematics in every text field as LaTeX inside $…$ (inline) or $$…$$ (display), e.g. "$f'(x) = 3x^2$". JSON-escape backslashes.
- The learner must be able to SOLVE exercises, not only recognise facts. Teach the method explicitly: when to use it, the steps, typical mistakes.
- math.formulas: every key formula/rule of the block. latex WITHOUT $; explain = when to use it, in one sentence.
- math.workedExamples: 3–5 fully solved exercises, starting with a very easy one and building up step by step to Matura level. problem = the task (LaTeX in $…$). steps (3–8): explain = what is done and why (one sentence); work = the calculation as LaTeX WITHOUT $; check = for each important step a question that makes the learner do that step: kind "number" | "set" (several solutions) | "expression" (a formula in a variable), exprs = the exact correct answer in plain calculator syntax (e.g. "-3", "sqrt(2)/2", "6*x-4"), vars = ["x"] for expressions; use kind "none" (exprs []) for steps without a check. result = the final answer.
- math.templates: 4–8 exercise templates that together drill EVERY procedure of the block, difficulty 1 (basic) to 3 (Matura exam level) — include at least one easy entry-level template (difficulty 1) per procedure. Every template's steps must be a complete worked solution (the app also shows them as worked examples with fresh numbers). The app fills in random numbers, so one template = unlimited fresh exercises:
  - text: the task with placeholders, LaTeX in $…$. Placeholders: {p} value · {p:+} signed ("+ 3"/"- 3") · {p:c} coefficient (1 → "", -1 → "-") · {p:c+} signed coefficient ("+ ", "- 3") · {p:frac} as fraction · {=expr} computed from parameters. Example: "Löse $ {a:c}x^2 {b:c+}x {c:+} = 0 $."
  - params: integer ranges (step 1, or 0.5/0.1 when decimals make sense), exclude unwanted values (often 0). Keep numbers exam-like and small.
  - derived: values computed in order from params with plain expressions. Design for NICE results: pick the solutions first as params, then derive the coefficients (e.g. params r1, r2, a; derived b = -a*(r1+r2), c = a*r1*r2).
  - constraints: conditions like "r1 < r2", "a != 0", "isint(x)" — exercises are re-drawn until all hold.
  - answers: label (e.g. "x", "f'(x)", "A"), kind number | set | expression, exprs in terms of params (for expression: in the variable(s) in vars, e.g. "3*a*x^2+2*b*x"), display = the correct answer as LaTeX with placeholders (needed for expression answers).
  - hint: the first step to take. steps: the complete worked solution with placeholders, LaTeX in $…$.
  - Allowed in expressions: + - * / ^ ( ), sqrt, abs, ln, log (base 10) or log(x, b), exp, sin, cos, tan (radians), asin, acos, atan, root(x, n), round(x, d), floor, ceil, min, max, gcd, isint, pi, e. Use "." for decimals. Every name you use must be a param or derived value.
- story: for calculation topics, at least half of the scene challenges are real exercises: set challenge.exercise = { kind, exprs, vars } with the exact answer, options [] and answer -1. The scene's narration first shows the method on a similar example. Other challenges: exercise.kind "none", exprs [], vars [].
`;

const refsText =(refs = [], names = []) => refs.map((r) => `${names[r.source - 1] ? `Source ${r.source} (${names[r.source - 1]})` : `Source ${r.source}`}${r.location ? `: ${r.location}` : ''}`).join('; ');

export const BLOCK_SYSTEM = `You write one "learning block" of a study course: a short overview, a story-driven lesson, and material for review minigames and an exam.
${LEARNER}`;

export function blockPrompt(outline, group, block, index, total, names = [], subject = null, hasVisuals = false) {
  const lz = subject ? subject.lernziele.filter((x) => (block.lernziele || []).includes(x.id)) : [];
  return `Course: "${outline.title}" — ${outline.summary}
Group: "${group.title}"
Write learning block ${index + 1} of ${total}: "${block.title}"
It must teach exactly this scope (from the attached sources): ${block.scope}
Where to find it: ${refsText(block.sources, names) || 'see the attached material'}
${names.length > 1 ? 'Combine what the different sources say about this scope into one coherent lesson.\n' : ''}${lz.length ? `This block prepares for the Swiss Matura in "${subject.name}". It must fully teach these official Lernziele, and the exam questions must test them at Matura level:\n${lernzieleList(lz)}\nIn "lernziele" return the ids of those Lernziele the finished block really teaches.\n` : 'Return an empty "lernziele" array.\n'}
Produce:
- intro: the block's introduction, shown right before its story starts. It must make the learner want to start:
  - hook: 1–2 sentences that spark curiosity — a question, a surprising everyday situation or a problem this block solves (built on the material).
  - why: one sentence on why this matters — for understanding the subject and for the Matura.
  - goals: 2–4 short "You can …" statements: what the learner will be able to do after this block.
- overview: 2–4 short paragraphs. The big picture first, then the details.
- keyPoints: 4–7 one-line takeaways.
- examples: 3–6 concrete examples that make the key ideas tangible. Take them from the material wherever it has them; otherwise use simple, clearly correct everyday or numeric examples that illustrate exactly what the material says — never new facts. concept = the idea it illustrates (a few words); example = the example in 1–3 sentences (for calculations: a short worked mini-example with numbers).
- story: a short narrative that teaches the scope. The learner is the main character ("you") in a concrete situation (a quest, a case to solve, a time-travel visit, a job to do — whatever suits the topic). Every fact of the scope must appear naturally inside the plot.
  - 4–7 scenes. Each scene: heading, narration as 1–3 short paragraphs (max ~120 words total), and a challenge.
  - Every scene's narration shows the idea on at least one concrete example before its challenge — never only abstract explanation.
  - challenge: a multiple-choice question that the narration just taught, framed as a decision in the story. 3–4 options, answer = 0-based index of the correct one, explain = one or two sentences why.
  - setting: one sentence that sets the scene. ending: 2–3 sentences that wrap up the story and recap the lesson.
- terms: 5–10 key terms or names with crisp definitions (max ~20 words each).
- facts: 8–12 statements for a true/false game; about half false. False ones must be plausible, believable mistakes. explain says what is actually true.
- quiz: 6–8 multiple-choice questions (4 options each, plausible distractors, answer = 0-based index).
- cloze: 5–8 sentences, each with the key word or short phrase replaced by "___" (three underscores, exactly once). answer = the missing word(s). hint = a short clue.
- sequences: 0–2 ordering exercises if the scope has a natural order (process steps, timeline, cause→effect), each with 4–6 items listed in the CORRECT order. Use an empty array if nothing has a natural order.
- exam: 8–10 harder multiple-choice questions that test understanding and application, not just recall. Do not repeat quiz questions.
- sources: every source this block actually uses. source = the source's number (1-based); location = as precise as possible (chapter/section/page/timestamp).
${EFFORT_RULES}${hasVisuals ? FIGURE_RULES : NO_FIGURES}${MATH_RULES}
Vary the position of the correct answer across all multiple-choice questions.`;
}

// How a pasted pack must look (used by both chat prompts).
const PACK_REPLY = `Reply with ONLY one JSON code block in exactly this shape:
{
  "format": "lumen-pack", "version": 2,
  "topic": { "title": "", "emoji": "📚", "summary": "",
    "sources": [ { "kind": "text", "name": "name of source 1", "url": "" }, { "kind": "url", "name": "name of source 2", "url": "https://…" } ] },
  "groups": [ { "title": "", "blocks": [ {
    "title": "", "emoji": "",
    "sources": [ { "source": 1, "location": "chapter/section/page/timestamp" }, { "source": 2, "location": "" } ],
    "overview": ["paragraph", "paragraph"],
    "intro": { "hook": "", "why": "", "goals": ["You can …"] },
    "keyPoints": ["", ""],
    "examples": [ { "concept": "", "example": "" } ],
    "story": { "title": "", "setting": "", "ending": "",
      "scenes": [ { "heading": "", "narration": ["paragraph"],
        "challenge": { "prompt": "", "options": ["", "", ""], "answer": 0, "explain": "" } } ] },
    "terms": [ { "term": "", "definition": "" } ],
    "facts": [ { "statement": "", "isTrue": true, "explain": "" } ],
    "quiz": [ { "question": "", "options": ["", "", "", ""], "answer": 0, "explain": "" } ],
    "cloze": [ { "sentence": "Text with ___ as the gap", "answer": "", "hint": "" } ],
    "sequences": [ { "prompt": "", "items": ["first", "second", "third", "fourth"] } ],
    "exam": [ { "question": "", "options": ["", "", "", ""], "answer": 0, "explain": "" } ],
    "math": { "formulas": [ { "name": "", "latex": "", "explain": "" } ],
      "workedExamples": [ { "title": "", "problem": "", "result": "",
        "steps": [ { "explain": "", "work": "", "check": { "prompt": "", "kind": "number", "exprs": ["-3"], "vars": [] } } ] } ],
      "templates": [ { "id": "t1", "title": "", "skill": "", "difficulty": 2, "text": "Löse $ {a:c}x^2 {b:c+}x {c:+} = 0 $.",
        "params": [ { "name": "r1", "min": -6, "max": 6, "step": 1, "exclude": [0] } ],
        "derived": [ { "name": "b", "expr": "-a*(r1+r2)" } ], "constraints": ["r1 < r2"],
        "answers": [ { "label": "x", "kind": "set", "exprs": ["r1", "r2"], "vars": [], "display": "" } ],
        "hint": "", "steps": [""] } ] }
  } ] } ]
}
${MATH_RULES}

Per block: an intro (hook, why it matters, 2–4 goals); 3–6 concrete examples, from the material wherever possible; story with 4–7 scenes where I am the main character, every fact appears in the plot and every scene shows a concrete example, each scene ending in a multiple-choice decision that tests what it just taught; 5–10 terms; 8–12 true/false facts (about half false, plausible); 6–8 quiz questions; 5–8 cloze sentences (exactly one "___"); 0–2 sequences in correct order; 8–10 harder exam questions. "answer" is the 0-based index of the correct option. Vary where the correct answer sits. In each block, "sources" lists every source it draws on: "source" is the 1-based number of the source in topic.sources.`;

// For the free, manual route: paste this into any Claude chat together with the material.
export function manualPrompt(granularity = 'balanced', subject = null) {
  const g = GRANULARITY[granularity] || GRANULARITY.balanced;
  const lz = subject ? `
This is for the Swiss Matura exam in "${subject.name}". Official Lernziele:
${lernzieleList(subject.lernziele)}
Prioritise these. In every block add "lernziele": ["<ids of the Lernziele the block fully teaches>"].
` : '';
  return `${lz}I'm going to give you study material — possibly several sources on the same topic (e.g. a book chapter, a documentary transcript, an article). Turn it into a "Lumen pack": a JSON file for my learning app.

${LEARNER}

Build ONE course from all sources together. Split it into learning blocks of about ${g.minutes} minutes each, grouped by theme. Organise by topic, not by source: if several sources cover the same idea, merge them into one block. Cover everything exam-relevant.

${PACK_REPLY}

Here is the material:
`;
}

// "Generate with Claude" without the API: paste this into a claude.ai chat (web search on).
// Claude finds the best sources for ONE Lernziel and builds the pack only from what they say.
export function chatSourcesPrompt(subject, lz, language = 'German') {
  return `I'm preparing for the Swiss Matura in "${subject.name}". Help me with exactly ONE official Lernziel:
${lz.id}: [${lz.area}] ${lz.text}

Step 1 — find sources. Use web search and read the pages. Pick the 1–3 BEST sources that teach exactly this Lernziel at Matura level: reputable and precise (Swiss or German school/university material, textbooks, Serlo, Studyflix, LEIFI, Wikipedia for facts, official documents). Prefer sources in ${language}. Read each one in full before using it.

Step 2 — build a "Lumen pack" (JSON for my learning app) ONLY from what those sources say. Never add facts that are not in them. Only what this Lernziel requires; skip everything else in the sources. 1–3 blocks in one group, about 10–15 minutes each. Write in ${language}.
In topic.sources list exactly the sources you used, each with "kind": "url", its title as "name" and its full "url". In every block set "lernziele": ["${lz.id}"].
If you have a code or analysis tool, use it to check every number and every worked example before you answer; fix anything that does not check out.

${LEARNER}

${PACK_REPLY}
`;
}
