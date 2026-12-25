#!/bin/bash
# bash start.sh <subject>   starts (or restarts) that learner's playthrough; the device and the clock go on where they were
declare -A P=([deutsch]=5201 [franzoesisch]=5202 [englisch]=5203 [mathematik]=5204 [biologie]=5205 [chemie]=5206 [physik]=5207 [geschichte]=5208 [geographie]=5209 [musik]=5210 [sf-physik-am]=5211 [ef-pp]=5212)
D=/tmp/claude-0/s/814436315727/scratchpad/learners/$1; mkdir -p $D/notes/knowledge $D/notes/exam
cd /home/user/lumen
(PLAY_PORT=${P[$1]} PLAY_SUBJECT=$1 setsid nohup node --no-warnings tools/playthrough/server.mjs $D/data >> $D/server.log 2>&1 &)
printf '#!/bin/bash\nPLAY_PORT=%s exec node /home/user/lumen/tools/playthrough/p.mjs "$@"\n' ${P[$1]} > $D/p; chmod +x $D/p
for i in $(seq 30); do sleep 0.7; $D/p status 2>/dev/null | grep -q complete && break; done; cat $D/server.log
