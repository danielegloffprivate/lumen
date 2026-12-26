# state
Day 9 (05.01.27) begins, 09:00: 20/78 complete, 0 exams failed. 36-1 complete; 47-1 (Greedy) exam passed, only its trainer (3 in a row) is open. Next: ./q look, ./q tap 2. After about 4 h 20-30 min Lumen says "Done for today": write diary, ./q sleep, ./q look, ./q tap 2.
Diary is complete up to the end of day 8.

How to play: ./q (own output filter with typing shorthand) in the subject folder; it hides buttons, ./q look shows the screen (also without the hidden ones).
- Story and trainer: ./q think 15 / answer 4 VALUE (numbers, words), ./q think 5 / pick N; both go on to the next question. Trainer: add "/ tap 5" for the next one; two fields: ./q x2 A B; three: ./q x3 A B C; at the end tap 7, tap 3.
- Mega menu: ./q tap 2 goes on. Story end: tap 3, then tap 2.
- Review ("Questions that come back"): number: ./q think 10 / answer 2 VALUE; choice: ./q tap X / think 4 / tap SURE / go (SURE = 7 with 4 options, 6 with 3). At the end tap 3 / tap 2, then tap 2 only if the menu shows.
- Explain: ./q ex "TEXT", then tap 5 (solid) or 4 (partly) / tap 3; at the end / tap 2.
- Mistake exercise: tap the line, type N "4*5-4*7" / tap N+8 / tap N (N = 8 with 5 lines, 7 with 4).
- Vector route (grid): arrows 3 left, 4 right, 5 up, 6 down, check 8; then type 3 / type 4 / tap 6; Next 3. Take a shot to see the arrows.
- Proof exercise: ONE tap per call, the kind of question changes. Guess game: type 3 POS / tap 4 / type 3 RESULT / tap 17 / tap 3; slider 0-160 is logarithmic, middle 80. Curve game: type 4 K0 / type 7 p / tap 10.
- Block exam: ./q questions, then ./q think 240 / exam ... (two fields "=3,62;;13,52"), then ./q look: tap "Next" (number 9 if the last question is a choice, 16 if it is a number field - do not tap 9 there, it types ^), tap 3 (hand in), tap 3 (continue).
- If the calculator opens (a tap too many): ./q key Escape.
- Calculator for sums only: python3 -c.
- "Next line" exercise: type 3 "F*a/G=b" / tap 13, then tap 3. Curve game: after "Check" (tap 10, or 7 with one slider) do NOT join another tap: a question may follow. New story: tap 3 begins (the introduction, tap 4, can be closed with tap 1), then ./q go.
- Review, last question of a round: do not join; then ./q tap 5 (after 3 options; 6 after 4; 3 after a number field) / tap 2. If a story comes next, tap 2 shows its first scene, go on with ./q go.
- Guess game slider: 0-200, linear with the scale shown (middle 100) in 36-1 (120 of 240 for another scale: compare number and shown value).
- "Do this on both sides" (solve for a letter): tap operation (6 = divide, 4 = minus, 5 = times), tap the term, tap Apply; the hidden buttons and new numbers: ./p look | tail -16 after each step.
- "Which line comes first" : one tap per call, then ./q look (numbers move up after each line).
- Two values in one field: answer 4 "4;10". NEVER ./p tap 1 (= Close).
