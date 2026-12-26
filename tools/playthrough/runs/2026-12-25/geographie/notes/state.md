# State
Day 8 (4.1.27), 11:21, NOT finished (leg 4 of 8, 2 h 12 min of ~4 h 50 done), Mega Story page open. 31 of 82 blocks complete, 31 exams passed, 0 failed. NEXT: `g look`, `last tap 2 / go` = 5 questions that come back, then block 32 "Selbstversorgend oder marktorientiert". Diary first half of day 8 written; second half + sleep still to do.
Start each call with: export PATH=/tmp/claude-0/s/814436315727/scratchpad/geotools:$PATH (in FRONT, or `last` is the system command).
Commands: /tmp/claude-0/s/814436315727/scratchpad/learners/geographie/p with `go`, `pick N`, `answer FIELD VALUE` (they show every screen). Text gaps: field is mostly 3.
Helpers in /tmp/claude-0/s/814436315727/scratchpad/geotools/ (only join taps / hide repeated lines; numbers can shift, check the screen):
- g ... = p with less output (use it for everything: g pick 4, g answer 3 wort, g go)
- last ... = like g, but shows only the final screen: use it for `last tap 2 / go` and `last go` (go prints the same screen twice).
- r N [Sure|Guessing] = recall round "What do you still know?": my choice + how sure + next (gap: g answer 2 WORT)
- xread = in a block exam on question 1: leafs through and prints all questions, answers nothing. Then xans a1 a2 .. an = MY option numbers in question order (=word for a text field), entered from the last question back to the first; ends on the hand-in page: g tap 2. Before xread: from the result page `g tap 2` (Continue), then `g tap 2` (opens the exam).
- o CHECK t1 t2 .. = lay sentence tiles in my order (numbers as first shown)
- guess slider: `g type 3 VALUE` (look at the shown unit, the number can be a step, not the value) then tap 5. Boxes: tap box. Label drawing: take a shot, tap place, tap name.
- explain: g type 2 "..." / think 40 / tap 4, then rate honestly (3 not yet, 4 partly, 5 solid).
Flow per block: story -> last questions -> (explain an old block) -> exercise -> block exam -> (calc blocks: trainer).
RULES (LEARNER.md): a shift = about 2 simulated hours, stop after a block exam, notes, sleep, one line. Knowledge only from the screens, with block number; doubts -> issues.md. baseline.md counts fully but must never be changed. Write the day's diary and state right away.

Chains that worked on day 4: after xans: `g tap 2; g tap 2; g look` (hand in, continue). After an exercise result: `g tap 2; g tap 2 >/dev/null; xread` opens the exam and reads it. Recall round: gap `g answer 2 WORT`, choice `r N`; last one: `g tap 3; g go`. Repair-text exercise: tap weak spot, then version, one by one. Card ordering: tap the slot number.
Last recall question by choice: `Done` has another number than 2 or 3 (5 or 6): read it first. Climate-chart task: month buttons, `Check`, `Next question`; hide months with grep -v '°C, '. Repair text: taking the last weak spot first keeps the numbers of the others.
Decision exercise ("What do you do?"): `g think 5 / tap N / tap 2`. Explain: rate 5 solid, then `last go`, last one `tap 3`. Card ordering: `last think 5 / tap N / look | tail -25`.
Day 6: number gap in recall round: `g think 15 / type 2 VALUE / tap 13; last tap 3 / go`. Find-in-text exercise: tap all places, then Check. Clue exercise: tap 2 = next clue, or tap the answer. `g go` prints the last screen twice, `last go` once (but shows only the final screen: a new block's intro can be hidden).
Card ordering: read the card name too, use `last think 5 / tap N / look | grep -v '^\[1 ' | tail -26` (long lists cut the name off with tail -20).
Day 7: guess slider worked: `last think 15 / type 3 STEP / look` (shows the value in the unit), then tap 5. Chart exercise: tap bar, tap Check (6), tap Next; choice questions are checked at once. After a restart use `g look`; field/option numbers may start at 2 instead of 3. Never list or open the data folder.
Day 7 (2nd half): box exercise (cards to boxes): `last tap BOX / look | tail -7 | head -2` shows only the next card; last card with full look. Explain: g type 2 / think 40 / tap 4, rate 3-5, last one then `last tap 3 / look`, `last tap 2 / look`. After story end: `last tap 2 / look`.

Day 8: after a round of returning questions use `last tap 5 / go; g look` (a scene's first text can be hidden by `last`). Exam: `g tap 2 >/dev/null; xread`, then `xans ...; g tap 2; last tap 2 / look`. "What happens next?" exercise: `last think 6 / tap N / look | tail -9`.