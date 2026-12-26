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
- New D6: sort exercises: `./q think 5 / tap <box>` card by card (first card of a task may be cut off by ./q: `./p look`). label: tap place, tap name, numbers shrink by 1 after each. swap: tap spot, tap version. Review round question: ./v <option> [n options], ./vw word, ./vn number; last one ./vl, ./vwl, ./vnl; round starts with `./q tap 2` (never tap "Skip this round"). ./k and ./a in stories; `./p look` first if numbers are unclear.
- EXAM, simplest: `./p questions`, then `./p exam 6 5 '=7;;14;;14' ...` ALL in one go (several fields: TWO semicolons), then ./h (hands in, continues). If exam breaks off: from the overview `./x <answers of the open questions>` (4t true/false, 6+4 two fields).
- Trainer with several fields: ./q think 20 / type 4 a / type 15 b / (type 16 c) / tap 17 (two fields) or 18 (three); then tap 5 next, after the third tap 7 finish.
- After notes, do not tap 2 on the end-of-story page when a Calculator is there (opens calculator); Continue is 3 then.
- balance exercise: `./p tap <nr of +>`; numbers stay as long as the task is open. timeline (put card in order): `./p think 5 / tap <place> / look | tail -26`, one card at a time (places renumber). spot (wrong sentence): ./q tap sentence, tap correct version, tap 3 next (o=1).
- Exam `./p exam`: true/false plain 3 = True, 4 = False. Then ./h (Continue afterwards may already open the next page: ./p look).
- New D7: build (put tiles in order): tap tiles one after the other, placed tiles take the first numbers, so earlier tiles move up; then Check. chart: `./q think 5 / tap <bars> / tap <Check>`, then the Next number is on the screen. "Continue" at the end of exercise with a Calculator = 3, never 2. ./h after `exam` may stop at the overview: then `./q tap 3` = Hand in.
- A trainer (3 in a row) may come after one review round and one exercise; only then the block counts as complete.
- Exam with a Calculator: use the numbers `questions` shows (4 = True, 5 = False). ./h first goes only to the overview: then ./q tap 3 = Hand in. Explain: after the last one "Continue" is 2 (3 = Play again!). Sort: ./q think 5 / tap <box>.
- New D8: gauge (slider): `./p type 3 <slider value>` shows the number it stands for, correct it, then tap 5 = my guess; after it a normal question (tap 2-4), then go. Several of my own taps in stories: ./k <nr>, ./a 3 <text>.
## Now
D8 (04.01.27) at 10:41, day NOT over (about 3 h left). 25 of 76 blocks complete, 0 exams failed. 31-1 and 12-1 done. The screen shows the introduction page of 12-2 (Abweichungen von der Idealgeometrie), not begun: start with ./bg 3. This shift was only 1 h 40 min long (stopped at the block end). .o is 0 (set 1 when a Calculator button is on the page).
