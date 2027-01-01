// Blocks from a book that Lumen may not read: the learner types the page and their own notes, fixed rules do the rest
// (book/rules.js). No AI sees any of it. To offer another Lernziel, add a line here; `tasks` names a file with patterns
// of number tasks in js/data/booktasks/.
const klett = (id) => `https://lernen.klett.ch/deeplink?ri=${id}&rt=4&qp=`;
export const BOOKS = {
  'mathematik-02': { option: 'mathematik', title: 'Die Auflösungsformel der quadratischen Gleichung', book: 'Lambacher Schweizer 9/10', url: klett(152), tasks: 'mathematik-02' },
  'biologie-09': { option: 'biologie', title: 'Zellzyklus und Mitose', book: 'Natura 9–12', url: klett(127) },
};
/** The Lernziele of a subject that can be made from a book this way. */
export const bookLernziele = (optionId) => Object.keys(BOOKS).filter((id) => BOOKS[id].option === optionId);
export const bookTopicId = (lzId) => `book-${lzId}`;
