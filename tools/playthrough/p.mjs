// One or more actions in the running playthrough:  node p.mjs tap 3 / think 40 / tap 5
const actions = [[]];
for (const a of process.argv.slice(2)) if (a === '/') actions.push([]); else actions.at(-1).push(a);
if (!actions[0].length) actions[0].push('look');
const r = await fetch(`http://127.0.0.1:${process.env.PLAY_PORT || 5190}`, { method: 'POST', body: JSON.stringify(actions) }).catch(() => null);
console.log(r ? await r.text() : 'The playthrough is not running. Start tools/playthrough/server.mjs first.');
