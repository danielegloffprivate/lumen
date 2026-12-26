#!/bin/bash
# bash begin.sh <subject>   everything a learner needs at the start of a shift, in one go
L=/tmp/claude-0/s/814436315727/scratchpad/learners; T=/home/user/lumen/tools/playthrough; N=$L/$1/notes; ln -sf $L/w /usr/local/bin/$1
# a server from before the last change of the tool, or none: start it again, everything is kept
pid=$(pgrep -f "server.mjs $L/$1/data" | head -1)
if [ -z "$pid" ] || [ $(( $(date +%s) - $(ps -o etimes= -p $pid) )) -lt $(stat -c %Y $T/server.mjs) ]; then $L/$1/p stop >/dev/null 2>&1; sleep 1; bash $L/start.sh $1 >/dev/null 2>&1; fi
sed "s/\bX\b/$1/g" $L/RULES.md
echo; echo "##### baseline"; cat $N/baseline.md
echo; echo "##### state (older ones may name scripts ./l ./q ./g: use the commands above instead)"; head -c 3300 $N/state.md
echo; echo "##### last gaps"; tail -c 900 $N/gaps.md
echo; echo "##### issues, last ones"; cut -c1-80 $N/issues.md | grep -v '^$' | tail -14
echo; echo "##### knowledge: headings, then the end"; grep -n '^#' $N/knowledge/$1.md | cut -c1-70 | tail -30; echo ...; tail -c 2500 $N/knowledge/$1.md
echo; echo "##### the screen now"; $L/$1/p look
