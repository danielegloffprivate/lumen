# State
Day 18 (14.1.27), 12:46, leg 6 of 7, 3 h 28 min done today, 50 min left. 58 of 82 blocks complete, 58 exams passed, 0 failed. Block 58 is completely finished (exam 15/15), notes done.
Screen: result page of exam b58, button 2 "Continue Mega Story".
NEXT: `tap 2 / go`, then probably review rounds, story of block 59. New heading "## 59 ..." in knowledge.
Diary up to day 17 written; day 18 has a running entry up to 12:46: complete it at the day's end.
Per block: story (recall questions, sometimes rounds of 5 old ones) -> last questions -> refreshers -> exercise -> block exam -> review rounds -> next story.
Day end: "Done for today" (can come in the middle of a story) -> diary, `tap 2` (Finish), `sleep`, `tap 2 / go`. "Leg x done" is not the end.
Tricks:
- Story gaps: field 3; "Questions that come back", "What do you still know?": field 2. If `go` stays on an exam result or such a card: `tap 2`.
- Story: `| tail -26`; last questions `| tail -10`, not on the 5th.
- Clues: `tap 2` = next clue, `tap ANSWER / go`.
- "One sentence is wrong": `tap SENTENCE`, then `pick` the correction. Sorting cards, "What happens next?", "What do you do?": just `pick`, one card per call (`| tail -5`).
- Card ordering: `think 8 / tap SLOT / look | tail -36` per card, last card `tap SLOT / go`. Look at the new card before each tap.
- Slider "What does your gut say?": range = POSITION, not value. `type 3 POSITION / look`, `tap 5 / look`, then a question. The guess does not count.
- Explain: `type 2 "..." / think 40 / tap 4`, rate (5 solid, 4 partly), `go`.
- `r 336,347` reads a range (comma, no dash, two numbers only). `g` takes one word.
- Label drawing: `shot NAME` + Read; LAST place first; count names anew after each tap.
- Line from tiles: placed tiles move to the front (from 2): a tile's number = its first number + how many placed tiles stood behind it; all taps in one call, `look`, Check (last number) `/ go`.
- Chart: `tap POINT / tap CHECK / look`, "Next question" by number `/ look`, then `pick N / look`.
- Find-in-text: tap all places, Check, `go`, in one call. Repair text: last spot first: `tap SPOT`, `tap VERSION / tap NEXT SPOT`, at the end `tap VERSION / go`.
- Exam: `questions`, `think 240 / exam ...` (options start at 3), compare, `hand`, `tap 2`.
