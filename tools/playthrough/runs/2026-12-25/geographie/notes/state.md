# State
Day 13 (9.1.27), 10:15, day NOT finished (3 h 48 min left, leg 2 of 8). 44 of 82 blocks complete, 44 exams passed, 0 failed. Screen: exam result of block 44 (100 %), button "Continue Mega Story".
NEXT: `geographie tap 2`, then `geographie go`, follow Lumen (block 45 expected). Day 13 has no diary yet: write it when Lumen says done for today (so far: exercises b44 charts, b08 clues, b43 explain Isotache + Isobare (both Solid), b35 charts; 5 old rounds, all right; exam 44 100 %; felt safe, a lot of repetition), then `geographie tap 2` (Finish), `geographie sleep`, on the home screen `geographie tap 2` = Next/Continue. Day 12 diary is written.
Flow per block: story (cut by recall questions, 5 or 10 old questions before every two scenes) -> last questions -> repair, sorting, chain, chart, clues or explain -> block exam. The exam can come only the next day (b42, b44).
Tricks:
- `pick`/`answer` already go on to the next question. Story gaps: field 3; "Questions that come back": field 2. `go` can stay on the exam result or a "/ What do you still know? /" card: use `tap 2`.
- Add `| tail -14` to pick/answer to keep the output short, but NOT on the 5th question of a round (new scene follows).
- Sorting cards, "What happens next?" and "What do you do?": just `pick` ("no Check to press" is normal). "One sentence is wrong": pick the sentence, then the correction.
- Explain: `type 2 "..." / think 40 / tap 4`, then rate (3 not yet, 4 partly, 5 solid), then `go`.
- `r` takes a range (`r 336,347`), not a list.
- Label drawing: `shot NAME` + Read; place the LAST place first; after each name the numbers shrink (places from 2 up, names right after them), so with 3 places: tap 4 / tap NAME / tap 3 / tap NAME / tap 2 / tap NAME, count the names anew each time.
- Building a line from tiles: placed tiles move to the front (from 2), the rest keeps its order behind; read the last screen, then Check.
- Chart exercise: tap the points/months, tap Check (last number), then the number of "Next question" (`go` does not press it); the second question is a normal `pick`. With `tail` the question text is cut: use `look | head -12`.
- Guess slider: `type 3 NUMBER` then `tap 5`; the number is a step (100 = middle or as shown), look at the unit printed.
- Clue exercise: `tap 2` = next clue (sometimes 3), or `tap ANSWER`, then `go`. Find-in-text: tap all places, then Check. Card ordering: tap the slot number. Repair text: tap the weak spot, then the version, last spot first.
- Exam: `questions`, then `think 240 / exam ...`, compare, `hand`.
