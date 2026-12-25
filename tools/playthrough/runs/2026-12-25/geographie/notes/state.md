# State
Day 5 (1.1.27) in the MIDDLE, 11:48, 2 h 34 min done, leg 5 of 7. 19 of 82 blocks complete, 19 exams passed, 0 failed. NEXT: `g look`, `g tap 2` (recall round of 5), then a repetition of b03 Statistiken, then block 20. Play on until the day is complete, then `p sleep`.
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