// "From my book": the page, your own notes, and Lumen makes the block by fixed rules (js/book). No AI is involved.
import { icon } from '../core/icons.js';
import { h, field, topbar, toast } from '../core/ui.js';
import { loadDraft } from '../core/drafts.js';
import { autosave } from '../core/autosave.js';
import { go } from '../core/router.js';
import { lernzieleFor } from '../data/matura.js';
import { loadMatura } from '../matura/model.js';
import { BOOKS } from '../book/books.js';
import { problems, MIN_TERMS } from '../book/rules.js';
import { saveBookBlock, savedNotes, tasksFor } from '../book/save.js';
import { act, messageLine } from './form.js';
import { mark, subjectKey } from './subject-mark.js';

export default async function bookView(root, { lz: lzId }) {
  const entry = BOOKS[lzId];
  const subject = entry && (await loadMatura()).subjects.find((s) => s.optionId === entry.option);
  if (!subject) { toast('There is no book for this yet.'); return location.replace('#/matura'); }
  const lz = (await lernzieleFor(subject)).lernziele.find((x) => x.id === lzId);
  const key = `book:${lzId}`;
  const [saved, draft, tasks] = await Promise.all([savedNotes(lzId), loadDraft(key), tasksFor(lzId)]);
  // What you typed here counts, unless another device has saved newer notes since.
  const newer = draft && draft.at === (saved?.at || 0);
  const notes = { book: entry.book, pages: '', chapter: '', link: '', terms: [], steps: { title: '', items: [] }, ...(saved?.notes || {}), ...(newer ? draft.notes : {}) };
  while (notes.terms.length < (tasks ? 1 : MIN_TERMS)) notes.terms.push({ term: '', meaning: '' });

  const saver = autosave(key, () => ({ notes, at: saved?.at || 0 })), keep = saver.soon;
  const input = (value, set, props = {}) => h('input', { class: 'input', type: 'text', lang: 'de', autocomplete: 'off', value, ...props, oninput: (e) => { set(e.target.value); keep(); } });

  mark(root, subjectKey(subject.optionId));
  root.append(topbar('From my book', { back: `#/subject/${subject.slot}?tab=lernziele` }));

  const book = field('Book', input(notes.book, (v) => { notes.book = v; }));
  const pages = field('Page', input(notes.pages, (v) => { notes.pages = v; }, { inputmode: 'text', placeholder: '132 or 132–135' }));
  const chapter = field('Chapter (optional)', input(notes.chapter, (v) => { notes.chapter = v; }));

  const link = field('Link to this page (optional)', input(notes.link || '', (v) => { notes.link = v; }, { type: 'url', inputmode: 'url', lang: null, placeholder: 'https://' }),
    { hint: 'If your book can copy a link to a page, paste it here. “Open the book” then goes straight there.' });

  /* ---- terms ---- */
  const rows = h('div', { class: 'stack' }), termsSay = messageLine();
  const termRow = (t) => {
    const n = () => notes.terms.indexOf(t) + 1;
    const el = h('div', { class: 'card book-term' },
      input(t.term, (v) => { t.term = v; }, { placeholder: 'Term', 'aria-label': 'Term' }),
      h('textarea', { class: 'input', rows: 3, lang: 'de', placeholder: 'What it means, in your own words', 'aria-label': 'What it means', oninput: (e) => { t.meaning = e.target.value; keep(); } }, t.meaning),
      h('button', { class: 'btn ghost small', type: 'button', 'aria-label': `Remove term ${n()}`, onclick: () => { notes.terms.splice(notes.terms.indexOf(t), 1); el.remove(); keep(); } }, 'Remove'));
    return el;
  };
  rows.append(...notes.terms.map(termRow));
  const addTerm = h('button', { class: 'btn block', type: 'button', onclick: () => {
    const t = { term: '', meaning: '' };
    notes.terms.push(t);
    const el = termRow(t);
    rows.append(el);
    el.querySelector('input').focus();
  } }, icon('plus', 18), 'Another term');

  /* ---- steps ---- */
  const stepsTitle = field('What happens here? (optional)', input(notes.steps.title, (v) => { notes.steps.title = v; }));
  const steps = field('The steps in order, one per line', h('textarea', { class: 'input', rows: 5, lang: 'de', oninput: (e) => { notes.steps.items = e.target.value.split('\n'); keep(); } }, notes.steps.items.join('\n')));

  const say = messageLine();
  const make = h('button', { class: 'btn primary block', type: 'submit' }, saved ? 'Save the changes' : 'Make the block');
  const submit = act(async () => {
    const wrong = problems(notes, { tasks });
    termsSay.say(wrong.terms || '');
    steps.error(wrong.steps); link.error(wrong.link); pages.error(wrong.pages); book.error(wrong.book); // the first field with a problem gets the cursor last
    if (Object.keys(wrong).length) {
      if (!wrong.book && !wrong.pages && !wrong.link && wrong.terms) termsSay.scrollIntoView({ block: 'center' });
      say.say('Something is still missing above.');
      return;
    }
    const { id, again } = await saveBookBlock(subject, lz, notes);
    await saver.clear();
    toast(!saved ? 'Your block is ready' : again ? 'Changed. The story starts again with your new notes' : 'Changed. Your progress stays', 'good');
    go(`/lb/${id}`);
  }, (t) => say.say(t));
  make.type = 'button';
  make.addEventListener('click', submit);

  const notesPart = [
    h('p', { class: 'small muted' }, tasks ? 'The number tasks are ready. Notes are extra: they become flashcards and questions.'
      : `Read the page, then write ${MIN_TERMS} or more terms. Lumen turns them into flashcards, questions and an exam.`),
    rows, termsSay, addTerm];
  const stepsPart = [h('p', { class: 'small muted' }, 'For anything that happens in an order. Lumen then asks what comes next.'), stepsTitle, steps];
  const part = (title, ...body) => h('section', { class: 'stack' }, h('h2', null, title), ...body);
  root.append(h('div', { class: 'stack book-form' },
    h('p', { lang: 'de' }, h('b', null, lz.text)),
    part('Where it is', book, pages, chapter, link,
      entry.url ? h('a', { class: 'btn block', href: entry.url, target: '_blank', rel: 'noopener' }, icon('external', 18), 'Open the book') : null),
    part(tasks ? 'Your notes (optional)' : 'Your notes', ...notesPart),
    tasks ? null : part('An order of steps (optional)', ...stepsPart),
    h('p', { class: 'small muted' }, 'Write in your own words. What you type stays in your own Lumen data, and no AI reads it.'),
    make, say, saver.note));
  return () => saver.stop();
}
