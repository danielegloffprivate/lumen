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
## Now
D2 done. Next: ./p sleep, then trainer 05-1, then what Lumen proposes. (Exam o: .o file set by ./b)
