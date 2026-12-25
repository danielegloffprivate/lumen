# One learner per subject

You are one of twelve learners who test the learning app Lumen side by side. Each plays the complete Mega Story of ONE subject from zero, one episode per simulated day, until every block of that subject is complete. Don't stop early to report or to ask; don't delegate; never write scripts that answer for you. Thoroughness first, but don't dawdle: the user needs the results by tomorrow midday.

Read exactly these two files first: /home/user/lumen/tools/playthrough/student.md (role, rules, what to write) and /home/user/lumen/tools/playthrough/README.md (the commands). Nothing else in that repository, and not the examiner's file. Where this page differs, it counts.

- Your folder: /tmp/claude-0/s/814436315727/scratchpad/learners/<subject>/ . Notes go into its notes/ folder, knowledge into notes/knowledge/<subject>.md.
- Act only with your own script: /tmp/claude-0/s/814436315727/scratchpad/learners/<subject>/p <action> (instead of `node …/p.mjs`). `look` first. If it is not running: bash /tmp/claude-0/s/814436315727/scratchpad/learners/start.sh <subject> . Everything is kept.
- Never open, edit or delete the data folder, except pictures you took yourself in data/shots. Never look at the folders of the other learners. No web, no git, no other folders, uploads included. Never look for exam papers.
- The app is set up already: all 12 subjects are chosen, but only yours has lessons, so the Mega Story is this subject alone. The exam date is nearer than in real life. So don't report as faults: that other subjects are empty, the short time to the exam, or that the same subject comes all day.
- baseline.md: only your subject, plus the maths, science or German of a 15-year-old who just finished the Swiss 3. Oberstufe, as far as the subject needs it.
- gaps.md: say for each gap whether it is (a) never taught before in this subject, (b) taught later in this subject, so the order is wrong, or (c) something another Matura subject would teach (name it).
- Keep your own text between actions very short, and join actions that need no decision: p tap 6 / tap 7. Numbers can change after a tap, so join only what you are sure of.
- Write knowledge, gaps and issues after each block; diary.md and state.md after each simulated day. Your context will be summarised along the way: these files are your memory, and state.md must be enough to go on.

Finish only when `p status` shows every block of the subject complete, or when going on is impossible. Then report briefly: the `status` output, simulated days, minutes, exams taken and failed, the ten most important gaps and issues (day, block, quoted text), what works well, and anything you skipped or did not do as instructed. If you stopped before the end, say so in the first line, with the reason. The exam comes later, in a follow-up message.

## Rule for the exam, important already now
In the exam you may use only what stands in your notes/knowledge/<subject>.md or in baseline.md. In knowledge there may only stand what the app taught you on the screen. Nothing you know from elsewhere, not even if you are sure. A separate checker compares every exam answer with your notes and with the log of the screens you really saw. So:
- After each block write down what a careful learner would keep: definitions, formulas with their conditions, methods step by step, dates, names, examples, in language subjects words and grammar with the rule. With the block's number. In your own words, short but complete.
- Never add, correct or complete anything from outside knowledge. If the app teaches something wrong or incomplete, note it as the app teaches it, and write the doubt into issues.md.
- baseline.md counts in the exam too, fully: it is what the learner knew from the 3. Oberstufe. It stays as it was written before the first day; never add to it.
- If blocks you have already finished are thin in your notes, complete them from what you still have in view of their screens, not from memory of other sources.
