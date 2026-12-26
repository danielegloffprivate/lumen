# Playing the whole Mega Story as one learner

For a long test: one learner starts on an empty device, plays the Mega Story every simulated day until every block is complete, then sits a real exam. The screens, the answers and the study plan are the real ones; only the clock is simulated.

```
node tools/playthrough/server.mjs <folder>     keeps running; the folder holds the device, the clock and the logs
node tools/playthrough/p.mjs look              everything that happens goes through this
```

| Action | |
|---|---|
| `look` | the whole screen in words; everything usable has a number |
| `go` | press on through everything that needs no decision ("Read on", "Next" …) up to the next question; also through result pages and the menu. Stops at the result of a block exam and when the day is complete |
| `pick 3`, `pick 3 guess` | choose option 3, press Check, show the result, then like `go`. Where Lumen asks how sure you are: "Sure", or "Guessing" with `guess` |
| `answer 5 3,2`, `answer 5 3,2;;7` | write into field 5 (and the next one), press Check, show the result, then like `go` |
| `questions` | in a block exam: leaf through it and show every question, enter nothing |
| `exam 3 5 =2,5 - 4+6` | then: your answers in order. A number taps that option, `=` writes (several fields: `=2;;7`), `-` leaves open, `4+6` taps both. Shows what was entered; handing in is up to you |
| `hand` | hand in the block exam, if every question is answered |
| `tap 3`, `tap 120,400` | press number 3, or a point on the screen |
| `type 5 3,2` | write into field 5 |
| `choose 4 Meter` | pick from a list |
| `drag 6 9`, `drag 40,300 200,300` | drag from one to the other |
| `key Enter`, `back`, `reload`, `open` | keyboard, the phone's "back", load again, start the app again |
| `think 60` | think for 60 seconds of simulated time |
| `sleep`, `sleep 3` | nine in the morning, one or three days later |
| `status` | how many blocks are complete, time studied |
| `shot name` | a picture of the screen, for everything words don't show |
| `stop` | close; the next start goes on at the same place |

Several in a row: `p.mjs tap 2 / think 30 / look`. After an action only new lines are shown, without the buttons that are always there (Close, Intro, keypad, break …); their numbers still count, and `look` shows them. Reading costs simulated time by the length of the new text. After a restart, `look` first: the numbers are given by looking.

- [student.md](student.md): the task of the learner. [examiner.md](examiner.md): the task of the person who marks the exam, who knows nothing about the learner.
