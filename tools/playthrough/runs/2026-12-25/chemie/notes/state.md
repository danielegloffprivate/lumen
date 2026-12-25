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
D1 done. Next: sleep, then 04-2 scene 8.
## Rule for the exam (LEARNER.md, last section): notes/knowledge/chemie.md is the ONLY source later; contains only what the screen taught, nothing from outside. Per block: definitions, formulas+conditions, methods, examples, block number. If app is wrong, note as taught + doubt in issues.md. baseline.md counts fully in the exam too, but never add to it.
More wrappers: ./b 0|1 begin story (1 = calculator button), ./v <opt> <n options> = "What do you still know" round (says Sure), ./h hand in+continue+next, ./t <value> trainer, ./tl <value> last trainer exercise + continue.
