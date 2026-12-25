# State
Day 4 (31.12.26) finished, slept. 17 of 82 blocks complete, 17 exams passed, 0 failed. NEXT: day 5 (1.1.27) = `p look`, press the main button; block 18 begins (new story: sailing from the Äquator north, wind and weather).
Commands: /tmp/claude-0/s/814436315727/scratchpad/learners/geographie/p with `go`, `pick N`, `answer FIELD VALUE` (they show every screen). Text gaps: field is mostly 3.
Helpers in /tmp/claude-0/s/814436315727/scratchpad/geotools/ (only join taps / hide repeated lines; numbers can shift, check the screen):
- g ... = p with less output (use it for everything: g pick 4, g answer 3 wort, g go)
- r N [Sure|Guessing] = recall round "What do you still know?": my choice + how sure + next (gap: g answer 2 WORT)
- xread = in a block exam on question 1: leafs through and prints all questions, answers nothing. Then xans a1 a2 .. an = MY option numbers in question order (=word for a text field), entered from the last question back to the first; ends on the hand-in page: g tap 2.
- o CHECK t1 t2 .. = lay sentence tiles in my order (numbers as first shown)
- guess slider: `g type 3 VALUE` (look at the shown unit, the number can be a step, not the value) then tap 5. Boxes: tap box. Label drawing: take a shot, tap place, tap name.
- explain: g type 2 "..." / think 40 / tap 4, then rate honestly (3 not yet, 4 partly, 5 solid).
Flow per block: story -> last questions -> (explain an old block) -> exercise -> block exam -> (calc blocks: trainer).
RULES (LEARNER.md): one simulated day per run, notes, sleep, one line. Knowledge only from the screens, with block number; doubts -> issues.md. baseline.md counts fully but must never be changed. Write the day's diary and state right away.

Chains that worked on day 4: after xans: `g tap 2; g tap 2; g look` (hand in, continue). After an exercise result: `g tap 2; g tap 2 >/dev/null; xread` opens the exam and reads it. Recall round: gap `g answer 2 WORT`, choice `r N`; last one: `g tap 3; g go`. Repair-text exercise: tap weak spot, then version, one by one. Card ordering: tap the slot number.