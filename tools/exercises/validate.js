// Checks the tasks of the hands-on exercises: node tools/exercises/validate.js <file.json …>   (format: FORMAT.md)
const fs = require('fs'), path = require('path');
const FIG = path.resolve(__dirname, '../../lumen/js/data/figures');
const str = (v, max = 400) => typeof v === 'string' && v.trim() && v.length <= max;
const list = (v, a, b, f = () => true) => Array.isArray(v) && v.length >= a && v.length <= b && v.every(f);
const uniq = (l) => new Set(l.map((x) => String(x).trim().toLowerCase())).size === l.length;
const V = {
  sort: (t, e) => { list(t.boxes, 2, 4, (b) => str(b, 22)) || e('boxes'); list(t.cards, 6, 9, (c) => str(c[0], 60) && t.boxes[c[1]] && str(c[2], 220)) || e('cards'); t.boxes?.forEach((b, i) => t.cards?.some((c) => c[1] === i) || e(`box ${b} unused`)); uniq(t.cards.map((c) => c[0])) || e('same card twice'); },
  spot: (t, e) => { list(t.text, 4, 6, (s) => str(s, 150)) || e('text'); t.text?.[t.wrong] || e('wrong'); list(t.fixes, 3, 3, (s) => str(s, 170)) || e('fixes'); str(t.hint) || e('hint'); uniq([...t.fixes, t.text[t.wrong]]) || e('a fix equals another one or the wrong sentence'); },
  chain: (t, e) => { list(t.steps, 4, 6, (s) => list(s.o, 3, 3, (x) => str(x, 80)) && uniq(s.o) && str(s.why)) || e('steps'); },
  timeline: (t, e) => { list(t.items, 6, 8, (i) => str(i[0], 48) && Number.isFinite(i[1]) && str(i[2], 34)) || e('items'); uniq(t.items.map((i) => i[1])) || e('two items share a value'); (str(t.from, 24) && str(t.to, 24)) || e('from/to'); },
  clues: (t, e) => { list(t.clues, 4, 5, (s) => str(s, 200)) || e('clues'); (list(t.answers, 4, 6, (s) => str(s, 44)) && uniq(t.answers)) || e('answers'); t.clues.some((c) => c.toLowerCase().includes(t.answers[0].toLowerCase())) && e('a clue names the answer'); },
  decide: (t, e) => { str(t.role) || e('role'); list(t.steps, 3, 4, (s) => str(s.text) && list(s.o, 3, 3, (o) => str(o[0], 110) && str(o[1], 200)) && uniq(s.o.map((o) => o[0]))) || e('steps'); },
  build: (t, e) => { list(t.tiles, 4, 9, (s) => str(s, 70)) || e('tiles'); list(t.extra, 1, 3, (s) => str(s, 70)) || e('extra'); (t.alt || []).forEach((a) => (a.length === t.tiles.length && uniq(a) && a.every((i) => t.tiles[i] != null)) || e('alt')); t.extra?.some((x) => t.tiles.includes(x)) && e('an extra tile equals a right one'); },
  swap: (t, e) => { const s = t.parts?.filter((p) => typeof p === 'object') || []; list(t.parts, 3, 14, (p) => typeof p === 'string' || (list(p.o, 3, 3, (x) => str(x, 90)) && uniq(p.o) && str(p.why))) || e('parts'); (s.length >= 3 && s.length <= 5) || e('needs 3–5 spots'); },
  mark: (t, e) => { list(t.parts, 6, 60, (p) => typeof p === 'string' && p) || e('parts'); list(t.hits, 2, 10, (i) => t.parts[i] != null && /[\p{L}\d]/u.test(t.parts[i])) || e('hits'); uniq(t.hits) || e('hits twice'); str(t.why) || e('why'); },
  label: (t, e, key, opt) => { const f = figs(opt)[`rm-${key}`]?.[t.fig]; if (!f) return e('no such drawing'); const have = JSON.stringify(f); list(t.hide, 3, 6, (s) => str(s, 60) && s.split(/\s+/).every((w) => have.includes(JSON.stringify(w).slice(1, -1)))) || e(`hide: ${JSON.stringify(t.hide)}`); uniq([...t.hide, ...(t.extra || [])]) || e('same name twice'); },
  gauge: (t, e) => { [t.v, t.min, t.max, t.tol].every(Number.isFinite) || e('numbers'); (t.v > t.min && t.v < t.max && (!t.log || t.min > 0)) || e('range'); (t.tol >= 0.05 && t.tol <= 0.35) || e('tol 0.05–0.35'); str(t.q) || e('q'); (str(t.ask?.q) && list(t.ask.o, 3, 3, (s) => str(s, 120)) && uniq(t.ask.o)) || e('ask'); },
  chart: (t, e) => { str(t.title, 90) || e('title'); const n = { climate: 12, pyramid: t.ages?.length, bars: t.x?.length, line: t.x?.length }[t.kind]; n || e('kind'); const num = (a) => list(a, n, n, Number.isFinite) || e('data length'); if (t.kind === 'climate') { num(t.temp); num(t.rain); } else if (t.kind === 'pyramid') { num(t.m); num(t.f); } else num(t.y); list(t.asks, 2, 3, (a) => str(a.q) && str(a.why) && (a.tap ? list(a.tap, 1, 6, (i) => i >= 0 && i < n) : list(a.o, 3, 3, (s) => str(s, 110)) && uniq(a.o))) || e('asks'); },
  balance: (t, e) => { t.type === 'eq' ? /^[A-Za-z0-9^+\-() ]+ -> [A-Za-z0-9^+\-() ]+$/.test(t.eq) || e('eq') : (t.cat?.[1] > 0 && t.an?.[1] > 0) || e('ions'); str(t.name, 80) || e('name'); },
  genes: (t, e) => { if (t.type === 'cross') { list(t.parents, 2, 2, (p) => /^[A-Za-z]{2}$/.test(p)) || e('parents'); (t.big?.length === 2 && t.small?.length === 2) || e('alleles'); t.mode === 'intermediate' && !str(t.mid) && e('mid'); } else (/^[ACGTU]{9,12}$/.test(t.seq) && t.seq.length % 3 === 0 && !(t.from === 'dna' ? /U/ : /T/).test(t.seq)) || e('seq'); },
  keys: (t, e) => { str(t.goal) || e('goal'); const ok = (n) => Number.isInteger(n) && n >= 36 && n <= 96; if (t.type === 'play') list(t.notes, 1, 8, ok) || e('notes'); else if (t.type === 'hear') { list(t.notes, 1, 16, (b) => list(b, 1, 5, ok)) || e('notes'); list(t.o, 2, 4, (s) => str(s, 60)) || e('o'); } else if (t.type === 'rhythm') list(t.beats, 3, 12, (b) => b > 0) || e('beats'); else e('type'); },
};
const cache = {}, figs = (o) => (cache[o] ??= JSON.parse(fs.readFileSync(`${FIG}/${o}.json`)));
const packs = {};
/** biologie-biologie-21-3: does the lesson biologie-21 have a third block? */
const hasBlock = (opt, key) => {
  const [, lz, b] = key.slice(opt.length + 1).match(/^(.+)-(\d+)$/) || [], f = `${FIG}/../found/${opt}/${lz}.json`;
  packs[f] ??= fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)).groups.flatMap((g) => g.blocks).length : 0;
  return +b >= 1 && +b <= packs[f];
};
let bad = 0, n = 0; const say = (...a) => { if (++bad < 1e9) console.log('PROBLEM', ...a); };
let long = 0, multi = 0, few = 0, short = 0;
for (const f of process.argv.slice(2)) {
  const all = JSON.parse(fs.readFileSync(f)), opt0 = path.basename(f);
  for (const [key, games] of Object.entries(all)) {
    const opt = key.startsWith('ef-pp') ? 'ef-pp' : key.split('-')[0];
    if (!hasBlock(opt, key)) say(opt0, key, 'no such block');
    if (Object.keys(games).length < 3) few++; // no mistake: the block then offers fewer exercises
    for (const [id, tasks] of Object.entries(games)) {
      if (!V[id]) { say(key, 'unknown exercise', id); continue; }
      if (tasks.length < 3) short++; // the game then has fewer rounds
      tasks.forEach((t, i) => {
        n++; const e = (m) => say(key, id, `#${i}`, m);
        try { V[id](t, e, key, opt); } catch (x) { e(x.message); }
        if (!str(t.end)) e('end'); if (['sort', 'spot', 'chain', 'timeline', 'build', 'swap', 'mark'].includes(id) && !str(t.goal, 260)) e('goal');
        const s = JSON.stringify(t); if (/ß|undefined|\bNaN\b|\p{Extended_Pictographic}/u.test(s)) e('ß, emoji or odd text');
        for (const o of [t.ask?.o, t.fixes, ...(t.steps || []).map((x) => x.o.map((y) => (Array.isArray(y) ? y[0] : y))), ...(t.asks || []).map((x) => x.o)].filter(Boolean)) { multi++; if (o[0].length > Math.max(...o.slice(1).map((x) => x.length))) long++; }
      });
    }
  }
}
if (multi > 20 && long / multi > 0.5) say(`the right option is the longest in ${Math.round(100 * long / multi)} % of ${multi} choices; must be ≤ 50 %`);
if (!n) say('no tasks found: give the files to check, e.g. lumen/js/data/exercises/*.json');
if (few || short) console.log(`${few} blocks with fewer than 3 kinds of exercises, ${short} kinds with fewer than 3 tasks (fine, they are just shorter)`);
console.log(n, 'tasks,', bad ? `${bad} problem(s)` : 'all fine'); process.exit(bad ? 1 : 0);
