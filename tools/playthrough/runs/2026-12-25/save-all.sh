#!/bin/bash
# Saves all learners and pushes the copy (without exams) to the branch.
cd /home/user/lumen; L=/tmp/claude-0/s/814436315727/scratchpad/learners; T=tools/playthrough/runs/2026-12-25
declare -A P=([deutsch]=5301 [franzoesisch]=5302 [englisch]=5303 [mathematik]=5304 [biologie]=5305 [chemie]=5306 [physik]=5307 [geschichte]=5308 [geographie]=5309 [musik]=5310 [sf-physik-am]=5311 [ef-pp]=5312)
for x in "${!P[@]}"; do timeout 40 node --no-warnings tools/playthrough/save.mjs $L/$x ${P[$x]} $T/$x || echo "NOT SAVED: $x"; done
mkdir -p $T/mixed-day-1; cp -r /tmp/claude-0/s/814436315727/scratchpad/run-mixed/notes $T/mixed-day-1/ ; rm -rf $T/mixed-day-1/notes/exam
cp $L/LEARNER.md $L/start.sh $L/save-all.sh $T/
git add tools/playthrough && git commit -qm "Playthrough: saved progress and notes of the learners [skip ci]

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01UMc6qs8T6cYLMfVzD2UyY1" && git push -q 2>&1 | tail -1
git status -sb | head -1
