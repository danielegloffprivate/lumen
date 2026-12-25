# State (read after memory loss)
Rules: /tmp/.../learners/LEARNER.md + /home/user/lumen/tools/playthrough/student.md. Subject chemie, 76 blocks.
Dir: /tmp/claude-0/s/814436315727/scratchpad/learners/chemie . Helper wrappers around ./p (only join/trims, answers are mine):
- ./q <p-actions> trims output. File .o = 1 if a Calculator button is on the page (all numbers +1), else 0.
- ./m <option nr> [nr of options=3|4] [think] -> choose, Check, Next (story questions)
- ./w <word> -> write, check, next. ./c <number> [think] -> number field, check, next.
- Exam: read ahead with ./n 6 9 9 9 ... (page turning, "Skip": first MC question 7+o, later MC 8+o, T/F 6+o, number field 15+o), do NOT press skip on last question; then ./r <all answers q1 first> (4 = option [4], 4t true/false, =2.5 number) walks backwards, opens overview; then hand in ([2+o]).
- Story begin: ./q tap 4 / tap 1 / tap 3 (o=1) or 3/1/2 (o=0). Recall questions come in same order as the practice questions were; the 5 "last questions" are the next five in this queue.
- After story: tap 2+o Continue, tap 2 next.
Daily routine: play until "Everything for today is done"/"Nothing left today", close with tap 1, write notes, ./p sleep.
- Better than m/w/c in stories (D3): `./q think 5 / pick <nr>` and `./q think 5 / answer <field nr> <text>`: show result and next question. Range slider: `./p type <nr> <value>`. Explain: ./ex "text", then tap 5 solid / 4 partly / 3 not yet, tap 3 next.
- Exam reading, Skip numbers: MC 8+o (first question 7+o), true/false 6+o (first 5+o), number field 15+o. After reading ./r, then hand in with ./p tap 2+o.
- New D4: ./k <nr> = think+pick; ./a <nr> <text> [think] = think+answer; ./vn <number> = number field in review rounds. o=1 (echo 1 > .o) when a Calculator button is on the page: story options start at 4 (else 3), text field at 4 (else 3).
- Exam reading with ./n: number for Skip = 8+o (first 7+o), true/false 6+o; it stops at true/false, look and go on.
- New D5: ./bg <nr of "Look at the whole introduction"> = read introduction, begin, first scene; ./vl <option> [n=4], ./vwl <word>, ./vnl <number> = last question of a review round (goes on to the next step). ./r codes: two number fields 2+3. In exams number field Skip = 15+o, with two fields 16+o; pressing 8+o there only types ^ (r overwrites it).
- Sort/decide/clue exercises: ./q think 5 / tap <nr>.
## Now
D5 done (01.01.27), 17 of 76 blocks complete, 0 exams failed, slept (now 02.01.27 09:00). Next: D6: ./p look, take what Lumen proposes (16-1 goes on at scene 3 of 9: Phosphat).
