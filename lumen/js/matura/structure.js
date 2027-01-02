// The structure of the Mega Story in one place: which kind of step comes first, and the numbers behind it. Change it here;
// progress and saved data don't depend on it. The rules themselves are in choose.js, one small function per name.
//
// A day is a loop: 1. finish the block you started (and at most RETRIES older ones, so that new ones get their turn), 2. a weak block begins again (at most WEAK.perDay), 3. you choose:
// this Lernziel or another subject, 4. repetition, weak subjects first, 5. the new block. Then from 1 again, until the
// day's goal is reached (it has its 10 % on top already: RESERVE in plan.js). A new day goes on where the last one stopped.
export const ORDER = ['unfinished', 'weak', 'choice', 'repetition', 'newBlock'];

/** When a block counts as weak (weak.js measures it), and how often it may begin again by itself. */
export const WEAK = {
  share: 0.6,       // it remembers less than this share of its questions, asked again on a later day …
  answers: 4,       // … and at least this many were asked
  lzAnswers: 8,     // the same for a whole Lernziel: this many answers, then its blocks below `lzShare` begin again
  lzShare: 0.75,
  fails: 2,         // or its exam was failed this often: the story again instead of one more try
  perDay: 1,        // blocks that begin again per day, as long as there are new ones to learn
  restDays: 7,      // not again for this long
  times: 2,         // after this often its questions keep coming back, but the block doesn't begin again by itself
};

/** Days until the next try after a failed exam: the 1st fail, the 2nd, … since the block last began. Until then other blocks
    have their turn, so nothing you can't do yet fills your days. */
export const RETRY_DAYS = [1, 2, 4, 7];

/** So many older open blocks (mostly exams to try again) come between two new ones, not all of them at once: else a
    morning after a hard day has nothing but yesterday's mistakes. */
export const RETRIES = 2;

/** The repetition between two blocks. */
export const REPETITION = {
  rounds: 1,        // rounds of questions, as long as something is due and there is room for it (rhythm.js: how many questions)
  roundsFree: 4,    // the same when there is time left over, or shortly before an exam
  steps: 1,         // then so many steps of their own: a finished block, explaining, an oral question, by turns
};

/** What is highlighted when you choose: the same Lernziel up to this many minutes in a row, then the subject that needs it most. */
export const SAME_SUBJECT_MIN = 45;
/** From this share of the time left that the subjects of the next exam need, only those are offered. */
export const TIGHT = 0.95;
/** … unless the other exam comes within this many days: then both need the time. */
export const SAME_SESSION_DAYS = 30;
