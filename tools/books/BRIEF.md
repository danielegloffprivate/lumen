# Brief: blocks from a book or a free textbook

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
    a right answer that is clearly the longest (allowed in at most a third of the choice questions: count them), numbers in a drawing that differ from the text, key points that echo the book,
    a question that only makes sense after the one before it (the app shuffles the tasks later).

Check: `python3 tools/found/check_pack.py <file>`.

## From a free textbook

Used as long as the publishers of the books have not given permission: Serlo (CC BY-SA 4.0), Grund-Wissen
(CC BY-NC-SA 3.0), German Wikibooks and Wikipedia (CC BY-SA 4.0; Wikipedia only where the textbooks have nothing). The rules above stay, with these differences:

1. Write a short text file, not JSON: `python3 tools/found/write.py` explains the format at the top of the file and turns
   it into the lesson. Model: `tools/books/texts/mathematik-02.txt`.
2. Source of a block: `SRC Serlo – <title of the page> | <address>` and `LIC CC BY-SA 4.0`. One Lernziel uses pages with
   the same licence only. If a Lernziel needs both, each block names pages of one licence, with `FROM 1 @ <place>, <licence>`.
3. A free page is often short. Short steps in between, an own example or a usual rule may be added when they can be
   worked out or are common knowledge. Everything else that the sources lack is left out and reported as a gap.
4. Number tasks and drawings of the former lesson can be taken over (`TPL`, `FIG`, see `write.py show <lernziel>`) when the
   block teaches all they need and their text has no character of an old story in it.
5. When permission for a book arrives, the lessons stay. Add the pages in `tools/books/refs/<option>.json` (format in
   `tools/found/build_index.py`) and run that script: every block then shows its page of the book first.
