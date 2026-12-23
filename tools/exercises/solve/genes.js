// Plays "Gene lab": reads the square, the pairs and the code in its own way and taps the buttons.
const CODE = { Phe: 'UU[UC]', Leu: 'UU[AG]|CU.', Ile: 'AU[UCA]', Met: 'AUG', Val: 'GU.', Ser: 'UC.|AG[UC]', Pro: 'CC.', Thr: 'AC.', Ala: 'GC.', Tyr: 'UA[UC]', Stopp: 'UA[AG]|UGA', His: 'CA[UC]', Gln: 'CA[AG]', Asn: 'AA[UC]', Lys: 'AA[AG]', Asp: 'GA[UC]', Glu: 'GA[AG]', Cys: 'UG[UC]', Trp: 'UGG', Arg: 'CG.|AG[AG]', Gly: 'GG.' };
export default async (stage, t, { $, tick }) => {
  const tap = async (s) => { const b = $(s); if (!b || b.disabled) throw new Error(`no ${s}`); b.click(); await tick(3); };
  const result = (want) => { const r = $('[data-result]')?.dataset.result; if (r !== want) throw new Error(`ended with ${r}, not ${want}`); };
  if (t.type === 'cross') {
    const A = t.big[0], [p, q] = t.parents, pair = (x, y) => (y === A ? y + x : x + y);
    for (const v of [...p, ...q]) await tap(`.pick-row [data-v="${v}"]`);
    const kids = [...q].flatMap((y) => [...p].map((x) => pair(x, y)));
    for (const v of kids) await tap(`.pick-row [data-v="${v}"]`);
    const look = (k) => (t.ask === 'genotype' ? k : k[0] !== k[1] && t.mode === 'intermediate' ? t.mid : k.includes(A) ? t.big[1] : t.small[1]);
    const groups = [...new Set([A + A, A + t.small[0], t.small[0].repeat(2)].map(look))].map((w) => [kids.filter((k) => look(k) === w).length, w]).filter(([n]) => n);
    const half = groups.every(([n]) => n % 2 === 0) ? 2 : 1, want = groups.length === 1 ? `all ${groups[0][1]}` : groups.map(([n, w]) => `${n / half} ${w}`).join(' : ');
    const b = [...stage.querySelectorAll('.option')].find((x) => x.textContent === want); if (!b) throw new Error(`"${want}" not offered`);
    b.click(); await tick(3); return result(want);
  }
  if (t.to === 'protein') {
    const chain = [];
    for (const c of t.seq.match(/.../g)) {
      const w = Object.keys(CODE).find((k) => new RegExp(`^(${CODE[k]})$`).test(c)); chain.push(w);
      await tap(`[data-v="${c.slice(0, 2)}"]`); if ($('[data-w]')) await tap(`[data-w="${w}"]`);
      if (w === 'Stopp') break;
    }
    return result(chain.join(' '));
  }
  const want = [...t.seq].map((b) => ({ A: t.to === 'dna' ? 'T' : 'U', T: 'A', U: 'A', C: 'G', G: 'C' })[b]);
  for (const b of want) await tap(`[data-v="${b}"]`);
  result(want.join(''));
};
