// Turns a book page and the learner's own notes into a block. Fixed rules only: no AI, nothing is made up.
//   notes: { book, pages, chapter, link, terms: [{ term, meaning }], steps: { title, items: [text] } }
//   tasks: patterns of number tasks (js/data/booktasks), or null: { scenes: [{ heading, look, templates: [id] }], templates }
// The wrong answers are the learner's other terms, meanings and steps, so they are realistic and come from the same topic.
import { instantiate } from '../math/templates.js';
import { fold } from '../games/gaps.js';

export const MIN_TERMS = 4, PER_SCENE = 3;
const clean = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const NUMBERED = /^(?:\(?\d{1,2}[.):]|[-–•*])\s+/; // "1. ", "2) ", "- ": would give the order away
const PAGES = /^(\d{1,4})(?:\s*[-–]\s*(\d{1,4}))?$/;

/** "132-135" → "132–135"; null when it is no page. */
export function pagesOf(text) {
  const m = PAGES.exec(clean(text));
  if (!m || +m[1] < 1 || (m[2] && +m[2] <= +m[1])) return null;
  return m[2] ? `${m[1]}–${m[2]}` : m[1];
}

const isLink = (s) => { try { return new URL(s).protocol === 'https:'; } catch { return false; } };

/** The notes without empty rows, spare spaces and numbers in front of the steps. */
export function tidy(notes) {
  const items = (notes?.steps?.items || []).map(clean).filter(Boolean);
  return {
    book: clean(notes?.book), pages: clean(notes?.pages), chapter: clean(notes?.chapter), link: clean(notes?.link),
    terms: (notes?.terms || []).map((t) => ({ term: clean(t?.term), meaning: clean(t?.meaning) })).filter((t) => t.term || t.meaning),
    steps: { title: clean(notes?.steps?.title), items: items.every((x) => NUMBERED.test(x)) ? items.map((x) => x.replace(NUMBERED, '')) : items },
  };
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** The names a term goes by: "die DNA (Desoxyribonukleinsäure)" → the whole, "DNA" and "Desoxyribonukleinsäure". */
function namesOf(term) {
  const bare = (x) => x.trim().replace(/^(?:der|die|das|ein|eine)\s+(?=\S)/i, '');
  const m = /^(.+?)\s+\(([^()]+)\)$/.exec(term);
  return [...new Set([bare(term), ...(m ? [bare(m[1]), bare(m[2])] : [])])];
}
/** Does the meaning use its own term? Then every question about it would give the answer away. */
const tellsItself = ({ term, meaning }) => namesOf(term).some((x) => (x.includes('$') ? meaning.includes(x)
  : new RegExp(`(?<![\\p{L}\\p{N}])${esc(x)}${x.length > 3 ? '(?:e|en|er|es|n|s)?' : ''}(?![\\p{L}\\p{N}])`, x.length > 3 ? 'iu' : 'u').test(meaning)));

/** What is still missing or unclear: { field: text }. Nothing in it = the block can be made. */
export function problems(notes, { tasks = null } = {}) {
  const n = tidy(notes), out = {};
  if (!n.book) out.book = 'Type the title of the book.';
  if (!pagesOf(n.pages)) out.pages = 'Type a page, such as 132 or 132–135.';
  if (n.link && !isLink(n.link)) out.link = 'A link starts with https://';
  const half = n.terms.find((t) => !t.term || !t.meaning);
  const twice = (key) => n.terms.find((t, i) => n.terms.some((u, j) => j < i && fold(u[key]) === fold(t[key])));
  const own = n.terms.find((t) => t.term && t.meaning && tellsItself(t));
  if (half) out.terms = `“${half.term || half.meaning}” needs both: the term and what it means.`;
  else if (own) out.terms = `“${own.term}”: say what it means without using the word itself. Otherwise the questions give the answer away.`;
  else if (twice('term')) out.terms = `“${twice('term').term}” is there twice.`;
  else if (twice('meaning')) out.terms = `“${twice('meaning').term}” means the same as another term. Say what is different.`;
  else if ((!tasks || n.terms.length) && n.terms.length < MIN_TERMS) out.terms = `At least ${MIN_TERMS} terms, so that there are wrong answers to choose from. You have ${n.terms.length}.`;
  const items = n.steps.items.map(fold);
  if (items.length && items.length < 3) out.steps = 'At least 3 steps, or none.';
  else if (new Set(items).size < items.length) out.steps = 'One step is there twice.';
  return out;
}

/** Up to three others, the ones after it first, so a question is the same each time the block is made. */
const others = (list, i, n = 3) => Array.from({ length: Math.min(n, list.length - 1) }, (_, k) => list[(i + k + 1) % list.length]);

function fromTerms(terms) {
  const whole = terms.map((t) => `${t.term}: ${t.meaning}`);
  const which = terms.map((t, i) => ({ question: `Welcher Begriff ist gemeint? «${t.meaning}»`, options: [t, ...others(terms, i)].map((x) => x.term), answer: 0, explain: whole[i] }));
  const what = terms.map((t, i) => ({ question: `Was bedeutet «${t.term}»?`, options: [t, ...others(terms, i)].map((x) => x.meaning), answer: 0, explain: whole[i] }));
  const facts = terms.flatMap((t, i) => {
    const wrong = others(terms, i, 1)[0];
    return [{ statement: `${t.term}: ${t.meaning}`, isTrue: true, explain: '' },
      { statement: `${t.term}: ${wrong.meaning}`, isTrue: false, explain: whole[i] }];
  });
  const cloze = terms.map((t) => ({ sentence: `___: ${t.meaning}`, answer: t.term, hint: '' }));
  return { which, what, facts, cloze };
}

function fromSteps({ title, items }) {
  const prompt = title || 'Der Ablauf', name = `«${prompt}»`;
  const after = items.slice(0, -1).map((x, i) => {
    const right = items[i + 1], wrong = items.filter((y) => y !== x && y !== right);
    return { question: `${name}: Was kommt direkt nach «${x}»?`, options: [right, ...others([right, ...wrong], 0)], answer: 0, explain: `«${x}» → «${right}»` };
  });
  return { sequence: { prompt, items }, after };
}

const asChoice = ({ question, ...q }) => ({ type: 'choice', prompt: question, ...q });
const groups = (list, n) => { // never a single one left over
  const out = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  if (out.length > 1 && out.at(-1).length === 1) out.at(-2).push(...out.pop());
  return out;
};

/** The term is typed; its short and its long name both count. Nobody can type a formula, so that gets no such task. */
const typedTerm = (t) => (t.term.includes('$') ? null
  : { type: 'gap', prompt: `Welcher Begriff ist gemeint? ___: ${t.meaning}`, answers: [t.term, ...namesOf(t.term).filter((x) => x !== t.term)], hint: '', explain: `${t.term}: ${t.meaning}` });

function termScenes(terms, q) {
  let at = 0;
  const parts = groups(terms, PER_SCENE);
  return parts.map((list, k) => {
    const from = at;
    at += list.length;
    return {
      heading: parts.length > 1 ? `Deine Notizen, Teil ${k + 1}` : 'Deine Notizen',
      narration: [`Was weisst du noch über diese Begriffe: ${list.map((t) => `**${t.term}**`).join(', ')}?`, 'Antworte aus dem Kopf. Unsicher? Schau zuerst im Buch nach.'],
      challenge: (({ question, ...rest }) => ({ prompt: question, ...rest }))(q.which[from]),
      practice: [asChoice(q.what[from + 1]), typedTerm(terms[at - 1]) || asChoice(q.which[at - 1])],
    };
  });
}

function stepScene({ items, title }, s) {
  return {
    heading: title || 'Der Ablauf', narration: [`Geh die ${items.length} Schritte zuerst im Kopf durch.`, 'Unsicher? Schau im Buch nach.'],
    challenge: (({ question, ...rest }) => ({ prompt: question, ...rest }))(s.after[0]),
    practice: s.after.slice(1, 3).map(asChoice),
  };
}

/** One pattern with numbers in it, as a typed task of a story. Only for results that are plain numbers. */
function typed(template) {
  for (let i = 0; i < 40; i++) {
    const ex = instantiate(template), a = ex?.answers[0];
    const values = a?.kind === 'set' ? a.values : [a?.value];
    if (!ex || ex.answers.length !== 1 || !values.every((v) => Number.isInteger(v))) continue;
    return { prompt: ex.text, kind: a.kind, exprs: values.map(String), vars: [], explain: ex.steps.join(' ') };
  }
  return null;
}
function taskScenes(tasks) {
  const byId = new Map(tasks.templates.map((t) => [t.id, t]));
  return tasks.scenes.map(({ heading, look, templates }) => {
    const [first, ...rest] = templates.map((id) => typed(byId.get(id))).filter(Boolean);
    const { prompt, explain, ...exercise } = first;
    return { heading, narration: look, challenge: { prompt, explain, exercise }, practice: rest.map((t) => ({ type: 'number', ...t })) };
  });
}

/** The pack of one block, ready for packToTopic(). Ask problems() first. */
export function buildPack({ lz, title, url = null }, notes, tasks = null) {
  const n = tidy(notes), pages = pagesOf(n.pages), many = pages.includes('–');
  const place = `${many ? 'Seiten' : 'Seite'} ${pages}`;
  const q = n.terms.length ? fromTerms(n.terms) : { which: [], what: [], facts: [], cloze: [] };
  const s = n.steps.items.length ? fromSteps(n.steps) : null;
  const block = {
    title,
    intro: { hook: `Lies zuerst im Buch: ${n.book}, ${place}.`, why: '', goals: [lz.text] },
    overview: [tasks ? 'Komm danach hierher zurück. Lumen stellt dir Aufgaben dazu, jedes Mal mit neuen Zahlen.' : 'Komm danach hierher zurück. Lumen fragt dich nach dem, was du notiert hast.'],
    keyPoints: [], examples: [],
    sources: [{ source: 1, location: `${place}, ${n.book} – ${n.chapter || title}` }],
    lernziele: [lz.id],
    story: { title, setting: '', ending: '', scenes: [...(tasks ? taskScenes(tasks) : []), ...termScenes(n.terms, q), ...(s ? [stepScene(n.steps, s)] : [])] },
    terms: n.terms.map((t) => ({ term: t.term, definition: t.meaning })),
    facts: q.facts, quiz: q.which, cloze: q.cloze, exam: [...q.what, ...(s?.after || [])],
    sequences: s ? [s.sequence] : [],
    math: { formulas: [], workedExamples: [], templates: tasks?.templates || [] },
  };
  return { format: 'lumen-pack', version: 2, topic: { title, summary: `Aus deinem Buch: ${n.book}, ${place}.`, sources: [{ kind: url ? 'url' : 'text', name: n.book, url }] }, groups: [{ title, blocks: [block] }] };
}
