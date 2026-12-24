// What a screen reader says: a button that shows only a formula gets a name in words, and right/wrong marks and the language of
// German texts are exposed, too. Everything is read off the finished page, so the exercises don't have to think of it.

const WORDS = {
  cdot: 'mal', times: 'mal', div: 'durch', pm: 'plus minus', mp: 'minus plus', le: 'kleiner gleich', leq: 'kleiner gleich', ge: 'grösser gleich',
  geq: 'grösser gleich', lt: 'kleiner als', gt: 'grösser als', ne: 'ungleich', neq: 'ungleich', approx: 'ungefähr', to: 'gegen',
  Rightarrow: 'also', Leftrightarrow: 'genau wenn', Longrightarrow: 'also', infty: 'unendlich', int: 'Integral', sum: 'Summe', lim: 'Limes',
  ln: 'Logarithmus', log: 'Logarithmus', lg: 'Logarithmus', sin: 'Sinus', cos: 'Cosinus', tan: 'Tangens', circ: 'Grad', perp: 'senkrecht zu',
  parallel: 'parallel zu', in: 'aus', notin: 'nicht aus', mid: 'unter der Bedingung', cap: 'und', cup: 'oder', cdots: 'und so weiter',
  dots: 'und so weiter', ldots: 'und so weiter', prime: 'Strich', partial: 'd', ell: 'l', varphi: 'phi', varepsilon: 'epsilon',
}; // prettier-ignore
const SIGNS = { '=': 'gleich', '+': 'plus', '-': 'minus', '−': 'minus', '<': 'kleiner als', '>': 'grösser als', '*': 'mal', '/': 'durch', ':': 'geteilt durch',
  '(': 'Klammer auf', ')': 'Klammer zu', '|': 'Betrag', '%': 'Prozent', '!': 'Fakultät', "'": 'Strich', '±': 'plus minus' }; // prettier-ignore
const SILENT = /^(left|right|big|Big|bigl|bigr|displaystyle|textstyle|dfrac|small|footnotesize|limits|quad|qquad|begin|end|,|;|:|!| )$/;

/** LaTeX in German words: "\frac{x}{2} = 3" → "Bruch x durch 2, gleich 3" */
export function spoken(src) {
  const s = String(src);
  let i = 0;
  /** the next group {…}, command or character, as words */
  const one = () => {
    while (s[i] === ' ') i++;
    if (s[i] === '{') {
      i++;
      return run('}');
    }
    if (s[i] === '\\') return command();
    const c = s[i++];
    return SIGNS[c] || c || '';
  };
  /** the raw text of the next {…} */
  const raw = () => {
    while (s[i] === ' ') i++;
    if (s[i] !== '{') return s[i++] || '';
    let depth = 0;
    const from = i + 1;
    do depth += s[i] === '{' ? 1 : s[i] === '}' ? -1 : 0;
    while (i++ < s.length && depth);
    return s.slice(from, i - 1);
  };
  const command = () => {
    const [all, name] = /^\\([a-zA-Z]+|[\s\S]?)/.exec(s.slice(i));
    i += all.length;
    if (/^[dt]?frac$/.test(name)) return `Bruch ${one()} durch ${one()},`;
    if (name === 'sqrt') {
      const [root, n] = /^\[([^\]]*)\]/.exec(s.slice(i)) || [''];
      i += root.length;
      return `${n ? `${n}-te ` : ''}Wurzel aus ${one()},`;
    }
    if (name === 'binom') return `${one()} tief ${one()},`;
    if (name === 'vec') return `Vektor ${one()}`;
    if (name === 'overline' || name === 'bar') return `${one()} quer`;
    if (/^(text|mathrm|operatorname|mathbf|mathbb|textbf)$/.test(name)) return raw().replace(/\$/g, '');
    if (name === 'begin') {
      const kind = raw();
      if (kind === 'array') raw();
      return /matrix/.test(kind) ? 'Vektor' : '';
    }
    if (name === 'end') {
      raw();
      return ',';
    }
    if (name === '\\') return ',';
    if (name === '{' || name === '}' || name === '%') return SIGNS[name] || '';
    if (SILENT.test(name)) {
      if (/^(left|right)$/.test(name) && s[i] === '.') i++;
      return '';
    }
    return WORDS[name] || name;
  };
  const run = (end) => {
    const out = [];
    while (i < s.length && s[i] !== end) {
      const number = /^\d+(?:(?:\{,\}|[.,])\d+)?/.exec(s.slice(i));
      if (number) {
        i += number[0].length;
        out.push(number[0].replace('{,}', ','));
      } else if (s[i] === ' ') i++;
      else if (s[i] === '^') {
        i++;
        const e = one();
        out.push(/^(Strich|Grad)/.test(e) ? e : `hoch ${e}`);
      } else if (s[i] === '_') {
        i++;
        out.push(one());
      } else if (s[i] === '&') i++;
      else out.push(one());
    }
    i++;
    return out.filter(Boolean).join(' ');
  };
  return run('').replace(/\s+/g, ' ').replace(/ ,/g, ',').replace(/,(?=,|$)/g, '').trim();
}

/** The words of an element, formulas included. */
function words(el) {
  let out = '';
  for (const n of el.childNodes) {
    if (n.nodeType === 3) out += n.data;
    else if (n.nodeType !== 1 || n.matches('[aria-hidden="true"], .sr')) continue;
    else if (n.matches('.katex')) out += ` ${spoken(n.querySelector('annotation')?.textContent || n.textContent)} `;
    else out += ` ${n.localName === 'svg' ? n.getAttribute('aria-label') || '' : words(n)} `;
  }
  return out.replace(/\s+/g, ' ').trim();
}

const GERMAN = /[äöüÄÖÜ]|\b(der|das|ist|sind|und|nicht|ein|eine|einen|auf|für|von|zu|im|wie|wird|bei|durch|aus|nach|gibt|dem|den|mit)\b/;
const TEXTS = '.ex-goal, .ex-do, .ex-do > *, .option, .eq-note, .feedback > div';
const own = new WeakMap(); // buttons named here → their name without the mark

function tidy(root) {
  for (const b of root.querySelectorAll('button')) {
    const mark = b.classList.contains('right') ? ', right' : b.classList.contains('wrong') ? ', wrong' : '';
    if (!own.has(b)) {
      if (b.hasAttribute('aria-label') || !(b.querySelector('.katex') || mark)) continue;
    }
    // The formula of a button may be drawn again (a long one breaks in two): keep its first name then.
    if (!own.has(b) || !b.classList.contains('option')) own.set(b, words(b));
    const name = own.get(b) + mark;
    if (b.getAttribute('aria-label') !== name) b.setAttribute('aria-label', name);
  }
  for (const el of root.querySelectorAll(TEXTS)) if (!el.lang && GERMAN.test(el.textContent)) el.lang = 'de';
}

/** Keeps names, marks and languages up to date while an exercise redraws itself. */
export function watch(root) {
  tidy(root);
  new MutationObserver(() => tidy(root)).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
}
