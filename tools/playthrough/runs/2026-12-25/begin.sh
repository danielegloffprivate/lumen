#!/bin/bash
# bash begin.sh <subject>   everything a learner needs at the start of a shift, in one go
L=/tmp/claude-0/s/814436315727/scratchpad/learners; T=/home/user/lumen/tools/playthrough; N=$L/$1/notes
# a server from before the last change of the tool, or none: start it again, everything is kept
pid=$(pgrep -f "server.mjs $L/$1/data" | head -1)
if [ -z "$pid" ] || [ $(( $(date +%s) - $(ps -o etimes= -p $pid) )) -lt $(stat -c %Y $T/server.mjs) ]; then $L/$1/p stop >/dev/null 2>&1; sleep 1; bash $L/start.sh $1 >/dev/null 2>&1; fi
cat $L/LEARNER.md; echo; cat $T/student.md; echo; sed -n '/^| Action/,/^Several/p' $T/README.md
for f in baseline state gaps; do echo; echo "##### notes/$f.md"; tail -c 5000 $N/$f.md; done
echo; echo "##### notes/diary.md (end)"; tail -c 1500 $N/diary.md
echo; echo "##### notes/issues.md: first words of each entry"; cut -c1-90 $N/issues.md | grep -v '^$' | tail -40
echo; echo "##### notes/knowledge/$1.md: headings, then the end"; grep -n '^#' $N/knowledge/$1.md | tail -60; echo ...; tail -c 5000 $N/knowledge/$1.md
echo; echo "##### the screen now"; $L/$1/p look
