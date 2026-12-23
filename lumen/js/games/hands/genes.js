// Gene lab: type "cross" = put the alleles on the edges, fill the Punnett square, then name the ratio;
// type "strand" = build the matching strand base by base, or read codons in the code table and grow the protein.
import { exercise, h, rich, vibrate, shuffle, options, markOption } from './kit.js';

/* ---------------- the standard genetic code ---------------- */
const B = 'UCAG', NAMES = { Phe: 'Phenylalanin', Leu: 'Leucin', Ile: 'Isoleucin', Met: 'Methionin', Val: 'Valin', Ser: 'Serin', Pro: 'Prolin', Thr: 'Threonin', Ala: 'Alanin', Tyr: 'Tyrosin', His: 'Histidin', Gln: 'Glutamin', Asn: 'Asparagin', Lys: 'Lysin', Asp: 'Asparaginsäure', Glu: 'Glutaminsäure', Cys: 'Cystein', Trp: 'Tryptophan', Arg: 'Arginin', Gly: 'Glycin', Stopp: 'Stopp' };
const ONE = { F: 'Phe', L: 'Leu', I: 'Ile', M: 'Met', V: 'Val', S: 'Ser', P: 'Pro', T: 'Thr', A: 'Ala', Y: 'Tyr', H: 'His', Q: 'Gln', N: 'Asn', K: 'Lys', D: 'Asp', E: 'Glu', C: 'Cys', W: 'Trp', R: 'Arg', G: 'Gly', '*': 'Stopp' };
const CODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'; // order U C A G for each base
export const amino = (c) => ONE[CODE[B.indexOf(c[0]) * 16 + B.indexOf(c[1]) * 4 + B.indexOf(c[2])]];
/** partner of a base in a strand of DNA or mRNA */
export const partner = (b, to) => ({ A: to === 'dna' ? 'T' : 'U', T: 'A', U: 'A', G: 'C', C: 'G' })[b];

const moves = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop = (el, from = 'translateY(14px)') => { if (moves()) el.animate([{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.22, 1, .36, 1)' }); };
const way = (text, onclick) => h('button', { class: 'btn ghost block', onclick }, text);
const text = { hyphens: 'auto', overflowWrap: 'anywhere' };
/** many small steps: the first miss is free */
const misses = (ctx, stage) => { let n = 0; return (hint) => { if (n++) ctx.slip(hint); else { vibrate([25, 30, 25]); ctx.say(false, hint); } seen(stage); }; };
/** the feedback stands under the stage: bring it into view */
const seen = (stage) => stage.nextElementSibling?.scrollIntoView({ block: 'nearest', behavior: moves() ? 'smooth' : 'auto' });

/* ---------------- cross ---------------- */
const COLOURS = [['rot', '#c8443c'], ['wei(?:ss|ß)', '#f3f1ea'], ['rosa', '#eba0b2'], ['gelb', '#e8c53f'], ['grün', '#5f9e52'], ['schwarz', '#101010'], ['braun', '#80522f'], ['blau', '#4a7fc4'], ['violett|lila|purpurn?', '#8a56a8'], ['orange', '#e58b36'], ['grau', '#8d9494']];
const colour = (look) => COLOURS.find(([w]) => new RegExp(`(^|\\s)(${w})(e[rsnm]?)?(?=$|[\\s,])`, 'i').test(look))?.[1];
/** What the cross gives: genotypes [big big, big small, small small], looks per genotype, children (rows = parent 2, columns = parent 1) */
export function crossOf(t) {
  const [A, a] = [t.big[0], t.small[0]], join = (x, y) => (x === a && y === A ? A + a : x + y), kinds = [A + A, A + a, a + a];
  const parents = t.parents.map((p) => join(p[0], p[1])), looks = { [kinds[0]]: t.big[1], [kinds[1]]: t.mode === 'intermediate' ? t.mid : t.big[1], [kinds[2]]: t.small[1] };
  return { A, a, join, kinds, parents, looks, kids: [0, 1, 2, 3].map((i) => join(parents[0][i % 2], parents[1][i >> 1])) };
}
const count = (list, x) => list.filter((y) => y === x).length;
const ratio = (pairs) => { const p = pairs.filter(([n]) => n), g = p.every(([n]) => n % 2 === 0) ? 2 : 1; return p.length === 1 ? `all ${p[0][1]}` : p.map(([n, w]) => `${n / g} ${w}`).join(' : '); };
/** the right ratio first, then three wrong ones that other crosses would give */
function ratios(t, c) {
  const pheno = t.ask !== 'genotype', names = pheno ? [...new Set(c.kinds.map((k) => c.looks[k]))] : c.kinds, of = (k) => (pheno ? c.looks[k] : k);
  const say = (kids) => ratio(names.map((w) => [count(kids.map(of), w), w])), right = say(c.kids), pairs = [];
  for (const p of c.kinds) for (const q of c.kinds) pairs.push(say([p[0] + q[0], p[1] + q[0], p[0] + q[1], p[1] + q[1]].map((x) => c.join(x[0], x[1]))));
  const typical = names.length === 2 ? [ratio([[3, names[0]], [1, names[1]]]), ratio([[1, names[0]], [1, names[1]]]), ratio([[1, names[0]], [3, names[1]]])] : [ratio([[1, names[0]], [2, names[1]], [1, names[2]]]), ratio([[3, names[0]], [1, names[2]]])];
  return [right, ...[...new Set([...typical, ...shuffle(pairs)])].filter((x) => x !== right).slice(0, 3)];
}

function playCross(stage, t, ctx) {
  const c = crossOf(t), miss = misses(ctx, stage), pheno = t.ask !== 'genotype';
  const swatch = (look) => { const f = Object.values(c.looks).every(colour) ? colour(look) : null; return f ? h('i', { 'aria-hidden': 'true', style: { display: 'inline-block', width: '.8em', height: '.8em', marginRight: '.4em', verticalAlign: '-.06em', background: f, boxShadow: '0 0 0 1px rgb(255 255 255 / .35)' } }) : null; };
  const look = (k) => h('span', null, swatch(c.looks[k]), rich(c.looks[k]));
  // slots 0–3: alleles (two of parent 1 on top, two of parent 2 at the side), 4–7: children
  const got = Array(8).fill(null);
  let now = 0;
  const slots = got.map((_, i) => h('button', { onclick: () => pick(i), style: { border: 0, minWidth: '44px', minHeight: '44px', padding: '.3rem', color: 'var(--text)', cursor: 'pointer', transition: 'background .2s', ...(i > 3 ? { background: 'var(--card)', minHeight: '78px', boxShadow: 'var(--lift-s)' } : { background: 'none', fontSize: '1.35rem', fontWeight: 700 }) } }));
  const parent = (i) => h('div', { class: 'card', style: { flex: 1, minWidth: 0, margin: 0, padding: '.55rem .7rem', lineHeight: 1.4 } }, h('div', { class: 'small muted' }, i ? 'Parent 2, left side' : 'Parent 1, on top'), h('b', { style: { fontSize: '1.2rem' } }, c.parents[i]), h('div', { class: 'small', style: text }, look(c.parents[i])));
  const square = h('div', { style: { display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) minmax(0, 1fr)', gap: '.45rem' } }, h('span'), slots[0], slots[1], slots[2], slots[4], slots[5], slots[3], slots[6], slots[7]);
  const ask = h('p', { style: { margin: '0 0 .5rem' } }), keys = h('div', { class: 'pick-row' }), dock = h('div', { class: 'ex-do', 'aria-live': 'polite' }, ask, keys);
  const help = way('Show me this one', () => { ctx.slip(); if (now < 8) put(now, need(now)); else end(); });
  const legend = h('p', { class: 'small muted', style: { margin: '.35rem 0 0', ...text } }, h('b', null, c.A), ` = ${t.big[1]}, `, h('b', null, c.a), ` = ${t.small[1]}. `, t.mode === 'intermediate' ? ['Neither wins: ', h('b', null, c.kinds[1]), ` = ${t.mid}.`] : [h('b', null, c.A), ' is dominant.']);
  const kidKeys = shuffle(c.kinds);

  const other = (i) => i ^ 1, need = (i) => { if (i > 3) return c.kids[i - 4]; const p = c.parents[i >> 1]; return got[other(i)] == null ? p[i % 2] : p[0] === got[other(i)] ? p[1] : p[0]; };
  const fits = (i, v) => (i > 3 ? v === c.kids[i - 4] : got[other(i)] == null ? c.parents[i >> 1].includes(v) : v === need(i));
  const edges = (i) => [got[(i - 4) % 2], got[2 + ((i - 4) >> 1)]]; // above, left
  function pick(i) { if (got[i] != null || now > 7 || (i > 3) !== (now > 3)) return; now = i; ctx.say(); paint(); }
  function put(i, v) {
    got[i] = v; vibrate(6);
    if (i === 3 || (i < 4 && got.slice(0, 4).every(Boolean))) { c.kids = [0, 1, 2, 3].map((k) => c.join(got[k % 2], got[2 + (k >> 1)])); }
    now = got.findIndex((x) => x == null); if (now < 0) now = 8;
    paint(); pop(slots[i].firstChild, i > 3 ? 'scale(.7)' : 'translateY(-12px)');
  }
  function tap(v) {
    if (fits(now, v)) { ctx.say(); return put(now, v); }
    if (now < 4) { const p = c.parents[now >> 1]; return miss(p.includes(v) ? `One ${v} is on the edge already. ${p} has one of each, so the other one is missing.` : `Parent ${(now >> 1) + 1} is ${p}. It has no ${v} to pass on.`); }
    const [u, l] = edges(now); miss(`The child gets one allele from above (${u}) and one from the left (${l}).`);
  }
  function paint() {
    slots.forEach((s, i) => {
      const v = got[i], on = i === now, name = i < 4 ? `Parent ${(i >> 1) + 1}, allele ${(i % 2) + 1}` : `Child ${i - 3}`;
      if (v && s.dataset.v !== v) { s.dataset.v = v; s.replaceChildren(h('div', { style: { lineHeight: 1.35 } }, h('b', { style: i > 3 ? { fontSize: '1.25rem' } : null }, v), i > 3 ? h('div', { class: 'small', lang: 'de', style: text }, look(v)) : null)); }
      if (!v) s.replaceChildren(h('b', { style: { fontSize: '1.3rem', color: on ? 'var(--accent)' : 'var(--faint)' } }, on ? '?' : '·'));
      s.style.background = on ? 'oklch(.82 .14 80 / .2)' : i > 3 ? 'var(--card)' : 'none'; s.disabled = !!v || now > 7 || (i > 3 && now < 4);
      s.setAttribute('aria-label', `${name}: ${v ? v + (i > 3 ? `, ${c.looks[v]}` : '') : on ? 'marked' : 'empty'}`);
    });
    if (now > 7) return question();
    ask.replaceChildren(now < 4 ? rich(`Parent ${(now >> 1) + 1} is **${c.parents[now >> 1]}**. Which allele goes to the marked place?`) : 'Which child stands in the marked square?');
    const list = now < 4 ? [c.A, c.a] : kidKeys;
    if (keys.dataset.k !== list.join()) { keys.dataset.k = list.join(); keys.replaceChildren(...list.map((v) => h('button', { class: 'btn', 'data-v': v, style: { fontSize: '1.15rem', textTransform: 'none' }, onclick: () => tap(v) }, v))); }
  }
  function question() {
    ask.textContent = pheno ? 'What do you expect among many children, by look?' : 'What do you expect among many children, by genotype?';
    const list = ratios(t, c), el = options(list, 0, (ok, i, b) => {
      markOption(el, b, ok); if (ok) return end();
      miss(pheno ? 'Count the looks in the four squares, not the letters.' : 'Count how often each pair of letters stands in the four squares.');
    });
    Object.assign(el.style, { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '.5rem' }); el.lang = 'de';
    el.querySelectorAll('.option').forEach((b) => Object.assign(b.style, { padding: '.65rem .7rem', lineHeight: 1.4, wordSpacing: '.12em', ...text }));
    keys.replaceWith(el); help.textContent = 'Show me the ratio'; if (moves()) pop(el);
    dock.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function end() {
    const of = (k) => (pheno ? c.looks[k] : k), names = [...new Set(c.kinds.map(of))], all = c.kids.map(of);
    const bars = names.filter((w) => all.includes(w)).map((w) => { const n = count(all, w), i = h('i', { style: { display: 'block', height: '100%', width: `${n * 25}%`, background: 'var(--accent)' } });
      return h('div', null, h('div', { class: 'row spread', style: { alignItems: 'baseline' } }, h('span', { lang: 'de', style: { minWidth: 0, ...text } }, pheno ? swatch(w) : null, pheno ? rich(w) : h('b', null, w)), h('b', { class: 'num', style: { whiteSpace: 'nowrap' } }, `${n} of 4 = ${n * 25} %`)), h('div', { 'aria-hidden': 'true', style: { height: '8px', marginTop: '.25rem', background: 'var(--bg-2)' } }, i)); });
    const card = h('div', { class: 'card', 'data-result': ratios(t, c)[0], style: { display: 'grid', gap: '.65rem' } }, h('b', { lang: 'de', style: { wordSpacing: '.12em', ...text } }, ratios(t, c)[0]), bars);
    dock.replaceWith(card); help.remove(); pop(card); ctx.done(true, t.end);
  }
  stage.append(h('div', { lang: 'de' }, h('p', { class: 'ex-goal', style: text }, h('b', null, rich(t.trait))), legend), h('div', { lang: 'de', style: { display: 'flex', gap: '.5rem' } }, parent(0), parent(1)), square, dock, help);
  paint();
}

/* ---------------- strand ---------------- */
const mark = (el, on) => { el.style.background = on ? 'oklch(.82 .14 80 / .25)' : 'var(--card-2)'; el.style.color = on ? 'var(--accent)' : 'var(--text)'; };
const NAME = { dna: 'DNA', mrna: 'mRNA' };

function playCopy(stage, t, ctx) {
  const miss = misses(ctx, stage), seq = [...t.seq], n = seq.length, ends = t.from === 'dna' ? ["3'", "5'"] : ["5'", "3'"];
  let i = 0;
  const cell = (k, more) => ({ minWidth: 0, display: 'grid', placeItems: 'center', height: '2.3rem', fontWeight: 700, gridColumn: k + 2 + Math.floor(k / 3), transition: 'background .2s', ...more });
  const tops = seq.map((b, k) => h('div', { style: cell(k, { background: 'var(--card-2)' }) }, b)), lows = seq.map((_, k) => h('div', { style: cell(k, { background: 'var(--bg-2)' }) }));
  const bonds = seq.map((b, k) => h('div', { 'aria-hidden': 'true', style: cell(k, { height: '18px', display: 'flex', gap: '2px', justifyContent: 'center', visibility: 'hidden' }) }, Array.from({ length: 'GC'.includes(b) ? 3 : 2 }, () => h('i', { style: { width: '2px', height: '100%', background: 'var(--muted)' } }))));
  const end = (x, right) => h('span', { class: 'small muted', style: { gridColumn: right ? '-2' : '1', alignSelf: 'center', textAlign: 'center' } }, x);
  const grid = h('div', { role: 'img', style: { display: 'grid', gridTemplateColumns: `1.1rem ${Array(n / 3).fill('repeat(3, minmax(0, 1fr))').join(' 2px ')} 1.1rem`, gap: '2px', margin: '.35rem 0' } }, end(ends[0]), tops, end(ends[1], true), bonds, end(ends[1]), lows, end(ends[0], true));
  const from = t.from === 'dna' && t.to === 'mrna' ? 'DNA template strand' : NAME[t.from], label = h('p', { style: { margin: '0 0 .5rem' } });
  const keys = h('div', { class: 'pick-row' }, [...'ACGTU'].map((b) => h('button', { class: 'btn', 'data-v': b, style: { fontSize: '1.2rem' }, onclick: () => tap(b) }, b)));
  const dock = h('div', { class: 'ex-do' }, label, keys), help = way('Show me this base', () => { const b = seq[i], p = partner(b, t.to); ctx.slip(`Opposite **${b}** stands **${p}**.`); put(); seen(stage); });
  function tap(b) {
    const want = partner(seq[i], t.to);
    if (b === want) { ctx.say(); return put(); }
    miss('TU'.includes(b) && 'TU'.includes(want) ? (want === 'U' ? 'RNA has no T. It uses U instead.' : 'DNA has no U. It uses T instead.') : b === seq[i] ? 'You need the partner of the base, not the same one again.' : `The pairs are A with ${t.to === 'dna' && t.from === 'dna' ? 'T' : t.to === 'dna' ? 'U or T' : 'T or U'} and G with C.`);
  }
  function put() { const b = h('span', null, partner(seq[i], t.to)); lows[i].replaceChildren(b); bonds[i].style.visibility = 'visible'; pop(b); vibrate(6); i++; paint(); }
  function paint() {
    seq.forEach((_, k) => { mark(tops[k], k === i); mark(lows[k], k === i); if (k > i) lows[k].style.background = 'var(--bg-2)'; if (k === i) lows[k].textContent = '?'; });
    const built = seq.slice(0, i).map((b) => partner(b, t.to)).join('');
    grid.setAttribute('aria-label', `${NAME[t.from]} ${t.seq}, new strand ${built || 'empty'}`);
    if (i < n) return label.replaceChildren(rich(`Base ${i + 1} of ${n}: what pairs with **${seq[i]}**?`));
    grid.dataset.result = built; dock.remove(); help.remove(); ctx.done(true, t.end);
  }
  stage.append(h('p', { class: 'ex-goal' }, `Build the ${t.to === 'dna' ? 'matching DNA strand' : 'mRNA'} base by base.`),
    h('div', { class: 'card', style: { padding: '.8rem .6rem' } }, h('div', { class: 'small muted' }, `${from}, ${ends.join(' → ')}`), grid, h('div', { class: 'small muted' }, `New ${NAME[t.to]}, ${[...ends].reverse().join(' → ')}`)), dock, help);
  paint();
}

function playProtein(stage, t, ctx) {
  const miss = misses(ctx, stage), codons = t.seq.match(/.../g), stop = codons.findIndex((c) => amino(c) === 'Stopp'), last = stop < 0 ? codons.length - 1 : stop;
  let i = 0;
  const beads = codons.map(() => h('div', { style: { height: '2.3rem', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '.95rem', position: 'relative' } }));
  const words = codons.map((c) => h('div', { class: 'num', style: { height: '2.4rem', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '.06em', transition: 'background .2s', boxShadow: 'var(--lift-s)' } }, c));
  const strip = h('div', { role: 'img', style: { display: 'grid', gridTemplateColumns: `repeat(${codons.length}, minmax(0, 1fr))`, gap: '.35rem', margin: '.35rem 0 0' } }, words, beads);
  // the whole code as a 4 × 4 table: row = 1st base, column = 2nd base, inside: 3rd base(s) and amino acid
  const groups = (a, b) => { const out = []; for (const z of B) { const w = amino(a + b + z), g = out.find((x) => x[1] === w); if (g) g[0] += z; else out.push([z, w]); } return out; };
  const boxes = {}, head = (x) => h('b', { 'aria-hidden': 'true', style: { display: 'grid', placeItems: 'center', color: 'var(--muted)' } }, x);
  const table = h('div', { style: { display: 'grid', gridTemplateColumns: '1.1rem repeat(4, minmax(0, 1fr))', gap: '3px' } }, h('span'), [...B].map(head), [...B].map((a) => [head(a), [...B].map((b) => (boxes[a + b] = h('button', { 'data-v': a + b, 'aria-label': `${a}${b}: ${groups(a, b).map(([z, w]) => `${[...z].join(' ')} ${w}`).join(', ')}`, onclick: () => tapBox(a + b), style: { border: 0, padding: '.2rem 0 .2rem .2rem', minHeight: '46px', textAlign: 'left', background: 'var(--card)', color: 'var(--text)', cursor: 'pointer', fontSize: '.72rem', lineHeight: 1.3, transition: 'background .2s' } },
    groups(a, b).map(([z, w]) => h('div', { style: { whiteSpace: 'nowrap' } }, h('span', { class: 'muted' }, z), ' ', h('b', null, w))))))]));
  const label = h('p', { style: { margin: 0 } }), keys = h('div', { class: 'pick-row', style: { marginTop: '.5rem' } }), dock = h('div', { class: 'ex-do', 'aria-live': 'polite', style: { padding: '.7rem .9rem' } }, label, keys);
  const lab = h('div', null, h('div', { class: 'small muted', style: { marginBottom: '.3rem' } }, 'Row = 1st base, column = 2nd base, grey letters = 3rd base'), table);
  const help = way('Show me this one', () => { ctx.slip(`**${codons[i]}** stands for **${amino(codons[i])}**.`); put(); seen(stage); });
  let open = false;
  function tapBox(ab) {
    const c = codons[i]; if (i > last) return;
    if (ab !== c.slice(0, 2)) return miss(ab === c[1] + c[0] ? `Row and column are swapped. The 1st base ${c[0]} picks the row.` : `Go to row ${c[0]} on the left, then to column ${c[1]}.`);
    ctx.say(); if (groups(...ab).length === 1) return put();
    open = true; paint();
  }
  function tapAmino(w) { const c = codons[i]; if (w === amino(c)) { ctx.say(); return put(); } miss(`The 3rd base is ${c[2]}. Which line in the box has a ${c[2]}?`); }
  function put() {
    const w = amino(codons[i]), end = w === 'Stopp', bead = h('span', { style: { position: 'relative', zIndex: 1, width: '100%', maxWidth: '4.2rem', textAlign: 'center', padding: '.25rem 0', borderRadius: end ? 0 : '1rem', background: end ? 'var(--bg-2)' : 'var(--accent)', color: end ? 'var(--text)' : 'var(--accent-ink)' } }, w);
    beads[i].replaceChildren(i && !end ? h('i', { 'aria-hidden': 'true', style: { position: 'absolute', right: '50%', width: '100%', height: '3px', background: 'var(--accent)' } }) : '', bead);
    pop(bead, 'translateY(-12px)'); vibrate(6); i++; open = false; paint();
  }
  function paint() {
    const c = codons[i], done = i > last;
    words.forEach((el, k) => { mark(el, !done && k === i); if (k > last && done) { el.style.opacity = 0.45; beads[k].replaceChildren(h('span', { class: 'small muted', style: { fontWeight: 400 } }, 'not read')); } });
    if (!done) beads[i].textContent = '?';
    const chain = codons.slice(0, i).map(amino);
    strip.setAttribute('aria-label', `mRNA ${codons.join(' ')}, protein so far: ${chain.join(', ') || 'empty'}`);
    for (const [ab, el] of Object.entries(boxes)) el.style.background = open && ab === c.slice(0, 2) ? 'oklch(.82 .14 80 / .25)' : 'var(--card)';
    if (done) {
      strip.dataset.result = chain.join(' '); dock.remove(); lab.remove(); help.remove();
      const names = h('div', { class: 'small', style: { marginTop: '.7rem', lineHeight: 1.6 } }, h('span', { class: 'muted' }, 'Chain: '), chain.filter((w) => w !== 'Stopp').map((w) => NAMES[w]).join(' – ')); strip.after(names);
      return ctx.done(true, t.end);
    }
    label.replaceChildren(rich(open ? `**${c}**: the 3rd base is **${c[2]}**. Which one is it?` : `Find **${c}** in the table and tap its box.`));
    keys.style.display = open ? '' : 'none';
    keys.replaceChildren(...(open ? [...new Set(groups(...c.slice(0, 2)).map((g) => g[1]))].map((w) => h('button', { class: 'btn', 'data-w': w, onclick: () => tapAmino(w) }, w)) : []));
    if (open) keys.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  stage.append(h('p', { class: 'ex-goal' }, 'Read the mRNA like a ribosome and grow the protein.'),
    h('div', { class: 'card', style: { padding: '.8rem .7rem' } }, h('div', { class: 'small muted' }, "mRNA, 5' → 3'"), strip), lab, dock, help);
  paint();
}

export default exercise({
  id: 'genes', name: 'Gene lab', icon: 'link', blurb: 'Cross, copy and translate',
  play(stage, t, ctx) { (t.type === 'cross' ? playCross : t.to === 'protein' ? playProtein : playCopy)(stage, t, ctx); },
  verify(t) {
    const bad = []; if (!t.end) bad.push('no end');
    if (t.type === 'cross') {
      const [A, L] = t.big || [], [a, l] = t.small || [];
      if (!t.trait) bad.push('no trait');
      if (!/^[A-Za-z]$/.test(A) || !/^[A-Za-z]$/.test(a) || A === a) return [...bad, 'alleles must be two different single letters'];
      if (!L || !l || L === l) bad.push('looks must be there and different');
      if (t.parents?.length !== 2 || !t.parents.every((p) => p?.length === 2 && [...p].every((x) => x === A || x === a))) return [...bad, `parents must be made of ${A} and ${a}`];
      if (!['dominant', 'intermediate'].includes(t.mode)) bad.push(`mode ${t.mode}`);
      if (t.mode === 'intermediate' && (!t.mid || t.mid === L || t.mid === l)) bad.push('mid must be a third look');
      if (!['phenotype', 'genotype'].includes(t.ask)) bad.push(`ask ${t.ask}`);
      if (t.mode === 'dominant' && A !== A.toUpperCase()) bad.push('the dominant allele needs a capital letter');
      if (!bad.length && new Set(ratios(t, crossOf(t))).size !== 4) bad.push('too few different ratios');
    } else if (t.type === 'strand') {
      const ok = { dna: ['dna', 'mrna'], mrna: ['dna', 'protein'] }[t.from];
      if (!ok) return [...bad, `from ${t.from}`]; if (!ok.includes(t.to)) bad.push(`${t.from} to ${t.to} is not possible here`);
      if (!(t.from === 'dna' ? /^[ACGT]+$/ : /^[ACGU]+$/).test(t.seq || '')) return [...bad, `seq ${t.seq}`];
      if (![9, 12].includes(t.seq.length)) bad.push('9 or 12 bases');
      if (t.to === 'protein' && amino(t.seq.slice(0, 3)) === 'Stopp') bad.push('starts with a stop codon');
    } else bad.push(`unknown type ${t.type}`);
    return bad;
  },
});
