// The team board: one picture of every agent and what it is doing. Writes <folder>/board.html, a page without outside parts.
//
//   node board.mjs <folder> start "What is being changed"
//   node board.mjs <folder> add <id> <goal|structure|efficiency|accuracy|builder> ["Topic"]
//   node board.mjs <folder> step <1-7>                                   where the whole team is
//   node board.mjs <folder> say <id> <waiting|working|done|fix> "Text"   what one agent is doing, or what it found
//   node board.mjs <folder> end "Result"
//
// Each agent has a file of its own, so agents that run side by side can report at the same time.
import fs from 'node:fs';
import path from 'node:path';

const STEPS = ['Draft', 'Check the draft', 'Plan', 'Edit', 'Try it out', 'Check the result', 'Fix'];
const STATES = { working: 'Working', fix: 'Found something', waiting: 'Waiting', done: 'Done' };
const JOBS = {
  goal: ['Goal keeper', 'Does it help you learn?', '#f2b84b', '<path d="M4 40 18 16l8 12 6-9 12 21z"/><path d="M18 16V5l9 4-9 4"/>'],
  structure: ['Structure checker', 'Does it fit into the app?', '#7fb8e6', '<path d="M5 29h17v13H5zM26 29h17v13H26zM15 12h17v13H15z"/>'],
  efficiency: ['Efficiency checker', 'Is it fast, without wasted work?', '#8fd0a4', '<path d="M6 36a19 19 0 1 1 36 0"/><path d="m24 31 9-13"/><path d="M12 36h24"/>'],
  accuracy: ['Accuracy checker', 'Is every answer right?', '#e79a86', '<path d="M8 5h24v18M8 5v38h15"/><path d="M14 14h12M14 22h8"/><path d="m24 34 6 7 13-15"/>'],
  builder: ['Builder', 'Makes the change', '#c3aee8', '<path d="m6 42 22-22"/><path d="m21 11 8-6 14 14-7 7z"/>'],
};

const [dir, command, ...rest] = process.argv.slice(2);
const stop = (text) => { console.error(text); process.exit(1); };
if (!dir || !command) stop('Usage: node board.mjs <folder> start|add|step|say|end …  (see the top of this file)');

const agentsDir = path.join(dir, 'agents'), main = path.join(dir, 'team.json');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
/** Never leaves half a file for someone else to read. */
const write = (file, text) => { const temp = `${file}.${process.pid}`; fs.writeFileSync(temp, text); fs.renameSync(temp, file); };
const save = (file, data) => write(file, JSON.stringify(data));
const fileOf = (id) => (/^[a-z0-9-]+$/.test(id || '') ? path.join(agentsDir, `${id}.json`) : stop('An id has only small letters, digits and hyphens.'));

if (command === 'start') {
  if (fs.existsSync(main)) stop('This folder already has a board. Use a new folder for each change.');
  fs.mkdirSync(agentsDir, { recursive: true });
  save(main, { title: rest[0] || 'A change to Lumen', step: 1 });
} else if (!fs.existsSync(main)) {
  stop('No board here yet: begin with "start".');
} else if (command === 'add') {
  const [id, job, topic = ''] = rest;
  if (!JOBS[job]) stop(`The job is one of: ${Object.keys(JOBS).join(', ')}`);
  save(fileOf(id), { id, job, topic, state: 'waiting', text: 'Starts soon', at: Date.now() });
} else if (command === 'say') {
  const [id, state, text = ''] = rest, file = fileOf(id);
  if (!STATES[state]) stop(`The state is one of: ${Object.keys(STATES).join(', ')}`);
  if (!fs.existsSync(file)) stop(`No agent "${id}" on this board.`);
  save(file, { ...read(file), state, text });
} else if (command === 'step') {
  const step = Number(rest[0]);
  if (!STEPS[step - 1]) stop(`The step is a number from 1 to ${STEPS.length}.`);
  save(main, { ...read(main), step });
} else if (command === 'end') {
  save(main, { ...read(main), step: STEPS.length + 1, result: rest[0] || 'Finished' });
} else stop(`Unknown command "${command}".`);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const team = read(main), order = Object.keys(JOBS);
const agents = fs.readdirSync(agentsDir).filter((f) => f.endsWith('.json')).map((f) => read(path.join(agentsDir, f)))
  .sort((a, b) => order.indexOf(a.job) - order.indexOf(b.job) || a.at - b.at || a.id.localeCompare(b.id, 'en', { numeric: true }));
const count = (state) => agents.filter((a) => a.state === state).length;
const summary = ['working', 'fix', 'waiting', 'done'].filter(count).map((s) => `${count(s)} ${STATES[s].toLowerCase()}`).join(' · ');

const card = (a) => {
  const [name, question, color, icon] = JOBS[a.job];
  return `<li class="card ${a.state}" style="--job:${color}">
  <div class="icon"><svg viewBox="0 0 48 48" aria-hidden="true">${icon}</svg></div>
  <div class="who"><h2>${name}</h2><p>${esc(a.topic || question)}</p></div>
  <p class="state">${STATES[a.state]}</p>
  <p class="text">${esc(a.text)}</p>
</li>`;
};

write(path.join(dir, 'board.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lumen team</title>
<style>
*{box-sizing:border-box;margin:0}
:root{color-scheme:dark}
body{background:#182326;color:#eef1ea;font:16px/1.45 system-ui,-apple-system,sans-serif;padding:24px 18px 40px}
main{max-width:1000px;margin:auto}
h1{font:700 28px/1.2 ui-serif,Georgia,serif;text-wrap:balance;overflow-wrap:anywhere}
.sum{color:#aebbb8;margin:6px 0 20px}
.steps{display:flex;gap:4px;height:8px}
.steps i{flex:1;background:#3a4a4c}
.steps .past{background:#f2b84b}
.steps .now{background:linear-gradient(90deg,#f2b84b 50%,#3a4a4c 50%)}
.at{margin:10px 0 24px;font-weight:600}
ul{list-style:none;padding:0;display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}
.card{background:#243235;box-shadow:0 8px 20px #0007;padding:16px;display:grid;grid-template-columns:48px 1fr;gap:4px 14px;align-content:start}
.icon{width:48px;height:48px;padding:9px;background:color-mix(in srgb,var(--job) 18%,#182326)}
.icon svg{display:block;width:100%;height:100%;fill:none;stroke:var(--job);stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round}
.who{min-width:0}
h2{font-size:17px;line-height:1.3}
.who p{color:#aebbb8;font-size:14px;overflow-wrap:anywhere}
.state{grid-column:1/-1;margin-top:10px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:8px;color:#aebbb8}
.state::before{content:"";width:10px;height:10px;background:#6d7e7e}
.text{grid-column:1/-1;overflow-wrap:anywhere}
.working .state{color:var(--job)}.working .state::before{background:var(--job);animation:beat 1.4s ease-in-out infinite}
.fix .state{color:#ffb09c}.fix .state::before{background:#ffb09c;transform:rotate(45deg)}
.done .state{color:#8fd0a4}.done .state::before{width:12px;height:6px;background:none;border:solid #8fd0a4;border-width:0 0 3px 3px;transform:rotate(-45deg) translate(1px,-2px)}
.waiting .text{color:#aebbb8}
@keyframes beat{50%{opacity:.3;transform:scale(.7)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body><main>
<h1>${esc(team.title)}</h1>
<p class="sum">${agents.length === 1 ? '1 agent' : `${agents.length} agents`}${summary ? `: ${summary}` : ''}</p>
<div class="steps" aria-hidden="true">${STEPS.map((_, i) => `<i class="${i + 1 < team.step ? 'past' : i + 1 === team.step ? 'now' : ''}"></i>`).join('')}</div>
<p class="at">${team.result ? esc(team.result) : `Step ${team.step} of ${STEPS.length}: ${STEPS[team.step - 1]}`}</p>
<ul>
${agents.map(card).join('\n')}
</ul>
</main><script>if (location.protocol === 'file:') setTimeout(() => location.reload(), 5000); // opened on a computer: keeps itself up to date</script></body></html>
`);
console.log(path.resolve(dir, 'board.html'));
