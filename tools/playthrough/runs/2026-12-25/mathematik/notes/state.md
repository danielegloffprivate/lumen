# State
Instructions: /tmp/claude-0/s/814436315727/scratchpad/learners/LEARNER.md + /home/user/lumen/tools/playthrough/student.md . Knowledge rule: only what the APP taught goes to notes/knowledge/mathematik.md (complete per block, own words).
## My helper scripts (in /tmp/claude-0/s/814436315727/scratchpad/learners/mathematik; they only click/shorten, never answer)
- ./p = tool; ./q = p with short output ("look" as last action = whole screen). Story numeric keypad hidden.
- Story: ./c <option> <check> [think] ; ./n <number> [think] (field 4, check 15) ; ./f <term> (check 13) ; ./t <check> <text> ; ./w <word> ; "Read on" = ./q tap 4
- Exam: at question 1: ./leaf (leafs through all questions, prints them, back to Q1) → ./ans opt:next =value:next "=2;-6:17" "=x,,y:next" … (next = number of "next" shown by leaf; for Q1 the first screen number) → ./hand (hands in; if passed goes on to trainer)
- Trainer: ./d <value> (check 16) ; ./d2 x y ; ./d3 x y z ; third one: ./fin <check> value [v2 v3] (finishes and opens the next step)
- After story end: ./q tap 3 / tap 2 / look . Warm-up: ./r <number>. Explain exercise: ./x "text" then ./q tap 5 / tap 3 ; end tap 2. Guess exercise: type 3 <slider>, tap 4, type 3 <value>, tap 17, tap 3.
- Mega page: ./q tap 2 = go on. "Done for today" → diary/state, then ./q sleep / look , ./q tap 2
- Best way in the story since day 3: ./q pick <option> ; ./q answer 4 <value> (check, result, on to the next question). Numbers with comma 4,59 work.
- Exercise "Put the proof in order": tap line by line, look after every tap (sometimes it asks for the reason). "Find the mistake": tap the wrong line, type 7 <corrected right side> (if all numbers), tap 15, tap 7; end: tap 3 / tap 2.
- Start a day: ./p look, then ./q tap 2 / look.
- Since day 4: warm-up/"Questions that come back" choice questions: ./s <option> <skip number> (= option, Sure, Next; add g for guessing), numbers: ./q answer 2 <value>; last one: ./q tap 3 / look, then ./q tap 2 / look. (./fin and ./hand already open the next step.) Two values in one field: ./q answer 4 "4; 3".
- After "Continue Mega Story" the go-on button is 2 on the Mega page; don't tap 2 on a story/result page (there it opens the calculator; close = 7 or 6).
- Exercise "Vector route": type r, s, tap Walk it; tap the grid by coordinates after a ./p shot; buttons +a −a +b −b.
## Now
Day 5 finished (01.01.27), 14 of 98 complete, 0 exams failed. Sleep done -> day 6 (02.01.27): goes on with B101-2 "Wahrscheinlichkeit eines Ereignisses" scene 6 of 12 (knowledge for scenes 1-5 is noted), perhaps warm-up first.
More helpers since day 5: ./o <p actions> = do silently, then show whole screen (best for Mega page: ./o tap 2); ./wend = end of a warm-up whose last question was a number/word (Done, Go on, next screen); after ./s as last question use ./o tap 2. Exam: ./leaf | tail -n +4, then ./ans … ; ./hand . "Area fields" exercise (histogram): ./p shot, read areas, type 3/4/5, tap 13, then type 3, tap 11.
"Explain" exercise: ./q type 2 "text" / think 40 / tap 4 ; ./o tap 5 / tap 3 (Solid, next). Day over = "Everything for today is done" during a story: ./o tap 1 closes it.
