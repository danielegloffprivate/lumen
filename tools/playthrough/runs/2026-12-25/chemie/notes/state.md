# State
Day 25, 21.01.27, 11:28, 54 min left today. 69 of 76 blocks complete, 70 stories (39-3 was the last), 69 exams passed, none failed. No story or exam open. Screen: result of the 42-2 chain (repetition, 3/3): `chemie tap 2 / go` = Continue Mega Story (Leg 4 of 5; perhaps more repetitions, then the next new block). D25 so far for the diary (NOT yet written): 38-2 exam 15/15, 39-3 story 36/36, 33 review questions all right, 39-3 swap 3/3, 39-3 exam 16/16, repetitions 29-1, 38-1, 42-1, 42-2 all right; 2 h 21 min done.
Tricks:
- `chemie g WORD` is case sensitive: "ffinit" for "Affinität". Search before a gap-word answer: the exact term counts. `chemie r 363,377` = range (no "-", only one range per call).
- Mega menu, home after `sleep`, after an exam result: `tap 2 / go` (sometimes 3).
- A story has parts of 2 to 10 scenes with menu and review rounds between, 30 min to 1 h 45 min: play on to "Story complete". `go` runs straight into the next step, even an exam, and past "Everything for today is done": near 50 min or the end of the day end with `tap`, not `pick`, `answer` or `go`.
- Story resumed in the middle: `tap 7` = "Read the scene again".
- Trainer "3 in a row": comes after the exam; at the end `tap 7` "Finish, the trainer is done". Two fields: `answer 4 '12;;36'`.
- To stop after an answer: `tap` the option (or `type`), `tap` Check, then in a NEW call `tap` Next/Done.
- `g`, `r`, `i`, `w` cannot be joined with "/": use ";" and a new `chemie`.
- `exam`: give all questions; screen numbers (first option mostly 3 or 4: see `questions`); fields quoted '=4;;3;;2'.
- Powers: '10^(-8)', in exams '=10^(-3)'. lg: python3 -c "import math;print(-math.log10(.04))".
- Several values in one field: `type 3 '2; 3; 5' / tap 15` (Check), then go.
- Number fields "+3", "-2" (also -4). Terms: 5+3x.
- Explain: `type 2 "..." / tap 4`, then NEW call tap 5 solid / 4 partly / 3 not yet, go.
- Gut feeling: `type 4 N` (range field), N = steps from the left end; start value = middle, so step = middle/start (log scale: N = 160·lg(x/min)/lg(max/min)); `tap 6` "That's my guess"; then `pick`.
- Balance / stack ions: tap "+" (numbers stay), solved without Check, go.
- Swap: tap the LAST weak spot first; `tap <version> / tap <spot before>`; go.
- Mark: tap each item (numbers stay), Check, go; add `| tail -22` for short output.
- Clues: tap 2 or 3 = next clue, or `pick`. Chain: `think 5 / pick N`, one step per call.
- Decide: `think 6 / tap N / go`.
- Wrong sentence: `tap <sentence>`, then `tap <correction> / go`.
- Build: placed tiles sit in front; tiles before the tapped one shift +1. Check; go.
- Sort: `think 5 / tap <box>` per card (numbers stay); last `/ go`.
- Label: `chemie shot x`, Read; tap place, tap name; names shrink by 1.
- Order: `think 4 / tap <gap>`, 3 = top, last = bottom; one card per call.
- Chart: tap point, Check, or tap the option; NEW call: tap "Next".
