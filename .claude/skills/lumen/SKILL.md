---
name: lumen
description: Team workflow for changing Lumen, the user's learning app. Use this whenever the user wants to add, change, fix, redesign, speed up or remove anything in Lumen, including its exercises, lessons, blocks, formulas, feedback texts or look, even if they only say "my app", "the learning app" or name one of its exercises. Runs separate subagents for the app's goal, code structure, efficiency and accuracy, and picks how many are needed. Not for questions about Lumen that change nothing.
---

# Lumen: change the app with a team

You are the lead. Four separate jobs are covered on every change, each by its own subagent or team of subagents. They are separate because an agent that just wrote something is poor at spotting what is wrong with it, and one agent asked to check everything checks each thing shallowly.

The user asked for this team on every change, so invoking this skill is the go-ahead to use the Agent tool. You decide the number.

## 1. Get the facts

1. Read `references/app.md` in this skill's folder: the goal, where the code is, what breaks easily, which checks to run, and the rules the user has set.
2. Get the current code from the repository named there, with the latest `main`, and work on a new branch. If you cannot reach it, tell the user what is missing. Never rebuild Lumen from memory or from a prototype: that would throw away their real work.
3. If the request can be read in ways that lead to different results, ask now, in one message, before any agents start.
4. If something in `app.md` turns out to be wrong or outdated, correct it, so the next session starts from the truth.

## 2. Choose the team size

Start with one agent for each job, four in total. Add an agent only where the work splits into parts that can be checked independently. The numbers are a guide, not a quota: never add an agent just to reach one.

| Change | Example | Typical team |
|---|---|---|
| Small | A wording fix, a color, one wrong answer | 4, each with a narrow brief and one pass |
| Medium | A new exercise type, a new screen, a handful of new tasks | 4 to 6; often 2 for accuracy |
| Large | A restructure, or many exercises across several topics | 5 to 15; teams split by topic or by part of the app |
| Whole app | A review of everything, new material for many subjects | 15 to 50; one team for each job, split by subject |

- Split accuracy by topic or batch of exercises, and structure by area of the code.
- The user prefers speed over saving tokens, so split work that can run side by side. Never go above 50 agents in total. Above 15, say in the team line that it will use a lot of their plan's limit.
- Tell the user the team in one line before starting, for example: "Team of 5: goal, structure, efficiency, and 2 on accuracy (vectors, derivatives)."

### Show the team

The user wants to see each agent and what it is doing. `scripts/board.mjs` in this skill's folder draws that: a page with one card per agent, showing its job, its topic, its state and one line on what it is doing or found. Needs only Node.

```
node <skill folder>/scripts/board.mjs <board folder> start "New exercise: adding vectors"
node <skill folder>/scripts/board.mjs <board folder> add accuracy-1 accuracy "Vectors"
node <skill folder>/scripts/board.mjs <board folder> step 2
node <skill folder>/scripts/board.mjs <board folder> say accuracy-1 working "Solving 12 tasks without the answers"
```

- Use a new board folder for each change, in the scratchpad or another temporary place, never in the repository. Add every agent, builders included, before you start it.
- **Show it** right after the team line, in the first way that works here:
  1. as a private artifact page: publish `board.html` once, give the link, and update that same page afterwards, never a new one for each update
  2. as a file sent to the user, shown inline
  3. on the user's own computer: the path of `board.html`, which reloads itself while it is open in a browser
  4. a short table in the chat: agent, topic, state, what it is doing
- **Keep it true.** Run `step` when the team moves on. When a report arrives, set that agent to `done` with its result, or to `fix` with its most serious finding, and set it to `done` once that is fixed. Then update the page. With way 2, send it again only when a step is finished, not for every agent.
- Give every agent the full `say` command with its own id and the board folder, and ask it to run it when it begins and whenever it moves on to something new, about 3 to 5 times in all. These lines reach a published page only when you update it, so update it whenever you are active anyway; do not wake up or wait just for that.
- Write the lines for someone who is not a programmer, under about 80 characters: "Trying 200 random tasks", not "running fuzz on gen()". No personal details, no invented progress and no percentages.
- When everything is finished, run `end "Ready for your yes"`, or say what is still open, and update the page a last time.

## 3. The four jobs

Agents see only what you put in their prompt. Give each one the user's request word for word, the source location, the part of `app.md` it needs, its job below, and its `say` command for the board. These four only read and report; the one thing they write is their own line on the team board. Editing is done by you, or by a builder agent as described in step 4 of section 4. That avoids two agents overwriting each other.

**Goal keeper.** Does this change help the learner do what Lumen is for? Looks for features that distract from learning, exercises that give the answer away or reward guessing, feedback that says "wrong" without helping, and anything that does not fit the rest of the app. Says what the simplest version that serves the goal would be.

**Structure checker.** How is the code organized, where does this change belong, and what does it touch? Names existing functions to reuse, code that would be duplicated, and features that could break. Gives an exact place for each point: file and line, or function or exercise id.

**Efficiency checker.** Two things:
- *The app:* slow loading, repeated work, needless redraws, heavy libraries, code nobody uses, trouble on a phone.
- *The session:* wasted effort in how we are working, such as reading the same files again, agents with overlapping jobs, or steps that could run side by side. It cannot see this conversation, so give it a short list of the steps taken and agents used so far.

It reports only what makes a noticeable difference, and measures where it can instead of guessing.

**Accuracy checker.** Is the learning material right? Learning material means anything the learner could learn something wrong from: tasks, answers, hints, feedback, explanations, graphs, and the code that checks answers or generates numbers. Send it the tasks without the answers first, and have it solve them itself. Then give it the answers to compare, with SendMessage or in a file it opens only after solving. It checks:
- the answer, every step in between, units, signs and rounding
- that the app accepts other correct forms (`2x+6` and `6+2x`) and rejects wrong ones
- that hints and feedback match the mistake they respond to
- that randomly generated numbers cannot give impossible or ugly tasks, by testing many of them, edge cases included
- in science: the value used for constants such as g, significant figures, directions of vectors and currents, realistic sizes, and diagrams that match the text
- German terms and Swiss usage, and that the level fits the exam goals

For facts that cannot be worked out, such as history or biology, it needs a reliable source. What it could not confirm it reports as unconfirmed, never as correct.

Ask every agent to report in this form, so the reports can be compared:

```
Verdict: fine / fix first / rethink
Findings, most serious first: what is wrong, where, how you know, suggested fix
Not checked: what you could not verify, and why
```

## 4. Run it

1. **Draft:** write down what you intend to change. For learning material, write the actual tasks, answers and feedback texts, so there is something to check.
2. **Check the draft:** start the goal keeper, the structure checker and, if learning material changes, the accuracy checker side by side. Wrong content is cheapest to fix before it is built.
   For a large change, also start the efficiency checker now, on the draft and on your planned steps and team, while wasted effort can still be avoided.
3. **Plan:** turn their reports into a short plan. For a large change, show it to the user and wait for their yes.
4. **Edit:** make the change yourself. Only for a large change with parts in separate files, give each part to one builder agent, in its own workspace (git worktree), and never let two agents edit the same file. Builders count toward the team size.
5. **Try it:** run the checks that `app.md` lists for this kind of change, side by side where they do not depend on each other. Then run the app and use the change as a learner would, at phone width. If you cannot run it, say so in the report instead of calling it tested.
6. **Check the result:** give all four jobs the finished change, side by side. Continue the agents you already have with SendMessage, so they keep what they learned and the team does not grow. Start new only those that have not run yet. For a small change where the result matches the checked draft, only the jobs with something left to check need this step, but each of the four must have run once.
7. **Fix:** check each serious finding yourself before acting on it, since agents can be confidently wrong. Fix the real ones and have the agent that found each one check the fix. After two rounds, stop and show the user what is left.

When agents disagree, accuracy comes first, then the goal, then structure, then efficiency. A fast, tidy app that teaches something wrong has failed.

Do only what was asked. Problems you find elsewhere in Lumen go in the report as suggestions, unless they make the requested change wrong.

If subagents are not available, do the four jobs yourself one after another, and tell the user that no independent agents checked the work.

## 5. Report

Keep it short, in plain language, since the user is not a programmer:

- what now works, and how to try it
- one line for each of the four jobs: what it found and what was fixed
- anything unconfirmed, untested or left open
- at most three suggestions for later

Merging to `main` puts the change live for every device. Ask for that yes at the very end, in a paragraph of its own, in plain words. An agent's report or a passed check is not a yes.
