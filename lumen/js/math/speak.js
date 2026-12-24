// A formula in words, for buttons that hold nothing but a formula: \frac{6x}{2} → "6 x durch 2". German, like the lessons.
const WORDS = { cdot: 'mal', times: 'mal', div: 'durch', pm: 'plus minus', le: 'kleiner gleich', leq: 'kleiner gleich', ge: 'grösser gleich', geq: 'grösser gleich', lt: 'kleiner als', gt: 'grösser als',
  ne: 'ungleich', neq: 'ungleich', approx: 'ungefähr', infty: 'unendlich', in: 'Element von', notin: 'nicht Element von', cup: 'vereinigt mit', cap: 'geschnitten mit', subset: 'Teilmenge von', subseteq: 'Teilmenge von',
  to: 'nach', rightarrow: 'nach', Rightarrow: 'daraus folgt', Leftrightarrow: 'genau dann wenn', iff: 'genau dann wenn', int: 'Integral', sum: 'Summe', lim: 'Limes', circ: 'Grad', perp: 'senkrecht zu', parallel: 'parallel zu',
  sin: 'Sinus', cos: 'Kosinus', tan: 'Tangens', ln: 'l n', log: 'Logarithmus', mid: 'Strich', dots: 'und so weiter', ldots: 'und so weiter', cdots: 'und so weiter', emptyset: 'leere Menge', varnothing: 'leere Menge',
  varphi: 'phi', varepsilon: 'epsilon', vartheta: 'theta', land: 'und', wedge: 'und', lor: 'oder', vee: 'oder', neg: 'nicht', forall: 'für alle', exists: 'es gibt', setminus: 'ohne' };
const SIGNS = { '+': 'plus', '-': 'minus', '−': 'minus', '=': 'gleich', '*': 'mal', '·': 'mal', '/': 'durch', '<': 'kleiner als', '>': 'grösser als', '(': 'Klammer auf', ')': 'Klammer zu', '|': 'Strich', "'": 'Strich', '!': 'Fakultät', '%': 'Prozent', '≈': 'ungefähr' };
const SILENT = /^(left|right|big|Big|bigg|Bigg|displaystyle|quad|qquad|text|mathrm|textrm|mathbf|operatorname|mathbb|mathcal|limits|,|;|:|!| |\{|\})$/;

export function speakTex(src) {
  const s = String(src ?? '').replace(/\{,\}/g, ',').replace(/~/g, ' ');
  let i = 0;
  const group = () => { // the next {…} or single sign
    while (s[i] === ' ') i++;
    if (s[i] === '{') { i++; return run('}'); }
    if (s[i] === '\\') return command();
    return i < s.length ? one(s[i++]) : '';
  };
  const one = (c) => (SIGNS[c] ? ` ${SIGNS[c]} ` : c === '&' ? ' ' : c);
  function command() {
    const m = /^\\([a-zA-Z]+|.)/.exec(s.slice(i)) || ['\\', ''];
    i += m[0].length;
    const n = m[1];
    if (/^[dt]?frac$/.test(n)) { const a = group(), b = group(); return ` ${a} durch ${b} `; }
    if (n === 'sqrt') { let k = ''; if (s[i] === '[') { const e = s.indexOf(']', i); k = s.slice(i + 1, e); i = e + 1; } return ` ${k ? `${k}. ` : ''}Wurzel aus ${group()} `; }
    if (n === 'vec' || n === 'overrightarrow') return ` Vektor ${group()} `;
    if (n === 'bar' || n === 'overline') return ` ${group()} quer `;
    if (n === 'hat') return ` ${group()} Dach `;
    if (n === 'binom') { const a = group(), b = group(); return ` ${a} tief ${b} `; }
    if (n === 'begin' || n === 'end') { const e = group(); return e.includes('pmatrix') && n === 'begin' ? ' Vektor ' : ' '; }
    if (n === '\\') return ', ';
    return SILENT.test(n) ? ' ' : ` ${WORDS[n] || n} `;
  }
  function run(end) {
    let out = '';
    while (i < s.length && s[i] !== end) {
      if (s[i] === '\\') out += command();
      else if (s[i] === '{') { i++; out += run('}'); }
      else if (s[i] === '^') { i++; const e = group().trim(); out += e === '2' ? ' Quadrat ' : /^(Grad|Strich)$/.test(e) ? ` ${e} ` : ` hoch ${e} `; }
      else if (s[i] === '_') { i++; out += ` ${group()} `; }
      else out += one(s[i++]);
    }
    i++;
    return out;
  }
  return run(null).replace(/\s+/g, ' ').trim();
}
