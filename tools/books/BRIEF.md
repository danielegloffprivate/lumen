# Brief: blocks from a book

One pack per Lernziel: `lumen/js/data/found/<option>/<lernziel>.json`. Model to follow in form and tone:
`lumen/js/data/found/geographie/geographie-05.json`. Read it once, then work.

1. **The book decides.** Read the pages first, then write. Nothing goes in that the pages do not say. If the book does
   not cover part of a Lernziel, leave it out and report the gap. Mistakes in the book: correct them and report them.
2. **Own words.** Never copy or closely follow sentences, tasks or pictures. This repository is public. Technical terms,
   formulas, numbers and dates stay exact. A primary source or a law may be quoted in a few words, marked as a quote.
3. **One idea per block.** A new piece of theory is a new block (usually 2 to 7 per Lernziel). Same content in two
   Lernziele: teach it once, where it fits best, and report it.
4. **Block:** `overview` = the theory, 2 to 4 short paragraphs, shown on the first page. `intro.hook` = one line that makes
   curious. `intro.goals` = one goal. No invented characters or plot; `setting` and `ending` stay empty.
5. **Scenes:** 1 to 3. Explain, give an example, then one question and 1 to 3 practice tasks (`gap`, `number`, `choice`).
   Never ask for something no earlier scene or block has taught. Bold 1 to 3 key words per scene.
6. **Tasks** train what the book's tasks train, with other numbers and examples. Calculate every number twice.
   Wrong options are real, typical mistakes. The right answer changes place and is not always the longest.
7. **Source on every block:** `location` = `Seite 64, Geografie – Rotation` or `Seite 64–65, …` (printed page numbers, book
   title, name of the section). `topic.sources[].url` links to the first of these pages.
8. German with Swiss spelling (`ss`, «…»). Short sentences.
9. No personal details, no login data, no page pictures in the repository.
10. Found in checks before: a symbol used but never defined, a question with two defensible answers, a hint that contains the answer,
    a right answer that is clearly the longest (allowed in at most a third of the choice questions: count them), numbers in a drawing that differ from the text, key points that echo the book.

Check: `python3 tools/found/check_pack.py <file>`.
