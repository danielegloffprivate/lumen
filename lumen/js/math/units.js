// Units: what a unit means (dimension and size), which one a task asks for, and which one was typed after a number.
//   readUnit('km/h') → { dim: 'm1s-1', f: 0.2777… }, null when it is not a unit

const BASE = {}; // symbol → [{ m, kg, s, … }, size in base units, prefixes allowed]
const def = (names, dim, f = 1, prefix = false) => names.split(' ').forEach((n) => { BASE[n] = [dim, f, prefix]; });
def('m', { m: 1 }, 1, true); def('g', { kg: 1 }, 1e-3, true); def('s', { s: 1 }, 1, true); def('A', { A: 1 }, 1, true);
def('K', { K: 1 }, 1, true); def('mol', { mol: 1 }, 1, true); def('t', { kg: 1 }, 1e3); def('u', { kg: 1 }, 1.66054e-27);
def('N', { kg: 1, m: 1, s: -2 }, 1, true); def('J', { kg: 1, m: 2, s: -2 }, 1, true); def('W', { kg: 1, m: 2, s: -3 }, 1, true);
def('Wh', { kg: 1, m: 2, s: -2 }, 3600, true); def('eV', { kg: 1, m: 2, s: -2 }, 1.602177e-19, true); def('cal', { kg: 1, m: 2, s: -2 }, 4.184, true);
def('Pa', { kg: 1, m: -1, s: -2 }, 1, true); def('bar', { kg: 1, m: -1, s: -2 }, 1e5, true); def('atm', { kg: 1, m: -1, s: -2 }, 101325);
def('C', { A: 1, s: 1 }, 1, true); def('V', { kg: 1, m: 2, s: -3, A: -1 }, 1, true); def('Ω Ohm', { kg: 1, m: 2, s: -3, A: -2 }, 1, true);
def('F', { kg: -1, m: -2, s: 4, A: 2 }, 1, true); def('T', { kg: 1, s: -2, A: -1 }, 1, true); def('H', { kg: 1, m: 2, s: -2, A: -2 }, 1, true);
def('Hz', { s: -1 }, 1, true); def('Bq', { bq: 1 }, 1, true); def('Gy', { m: 2, s: -2 }, 1, true); def('Sv', { sv: 1 }, 1, true);
def('l L', { m: 3 }, 1e-3, true); def('M', { mol: 1, m: -3 }, 1e3, false); def('min', { s: 1 }, 60); def('h', { s: 1 }, 3600); def('d', { s: 1 }, 86400);
def('a', { s: 1 }, 31557600); def('ha', { m: 2 }, 1e4); def('dB', { dB: 1 }); def('Å', { m: 1 }, 1e-10); def('dpt', { m: -1 });
def('rad', { rad: 1 }); def('° Grad', { deg: 1 }); def('°C', { C: 1 }); def('%', { pct: 1 }); def('‰ Promille', { pct: 1 }, 0.1); def('Bit bit', { bit: 1 });
def('CHF Fr Fr. Franken', { chf: 1 }); def('Rp Rp. Rappen', { chf: 1 }, 0.01); def('€ Euro EUR', { eur: 1 }); def('$ Dollar USD', { usd: 1 });
def('Prozent', { pct: 1 }); def('Prozentpunkte', { pct: 1 });
const WORDS = { Meter: 'm', Kilometer: 'km', Zentimeter: 'cm', Millimeter: 'mm', Gramm: 'g', Kilogramm: 'kg', Tonnen: 't', Tonne: 't', Liter: 'l', Milliliter: 'ml',
  Sekunden: 's', Sekunde: 's', Minuten: 'min', Minute: 'min', Stunden: 'h', Stunde: 'h', Std: 'h', Tage: 'd', Tagen: 'd', Tag: 'd', Jahre: 'a', Jahren: 'a', Jahr: 'a',
  Newton: 'N', Joule: 'J', Kilojoule: 'kJ', Watt: 'W', Kilowatt: 'kW', Volt: 'V', Ampere: 'A', Pascal: 'Pa', Kelvin: 'K', Kilowattstunden: 'kWh' };
const ENGLISH = { m: 'metres', km: 'kilometres', cm: 'centimetres', mm: 'millimetres', g: 'grams', kg: 'kilograms', t: 'tonnes', l: 'litres', ml: 'millilitres',
  s: 'seconds', min: 'minutes', h: 'hours', d: 'days', a: 'years', N: 'newtons', J: 'joules', kJ: 'kilojoules', W: 'watts', kW: 'kilowatts', V: 'volts', A: 'amperes',
  Pa: 'pascals', K: 'kelvins', kWh: 'kilowatt hours' };
const PREFIX = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, h: 1e2, d: 0.1, c: 0.01, m: 1e-3, 'µ': 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/** A unit in an English message: Meter → metres; m/s stays. */
export const unitName = (text) => (own(WORDS, text) ? ENGLISH[WORDS[text]] : text === 'Prozent' ? '%' : text);

/** One symbol, also with a prefix or written together with others (kWh, Nm, kgm). */
function symbol(s) {
  if (own(WORDS, s)) return symbol(WORDS[s]);
  if (own(BASE, s)) return { dim: { ...BASE[s][0] }, f: BASE[s][1] };
  if (own(PREFIX, s[0]) && own(BASE, s.slice(1)) && BASE[s.slice(1)][2]) { const [dim, f] = BASE[s.slice(1)]; return { dim: { ...dim }, f: f * PREFIX[s[0]] }; }
  for (let i = s.length - 1; i > 0; i--) {
    const a = own(WORDS, s.slice(0, i)) ? null : symbol(s.slice(0, i)), b = a && own(BASE, s.slice(i)) ? symbol(s.slice(i)) : null;
    if (a && b) return times(a, b, 1);
  }
  return null;
}
function times(a, b, n) {
  const dim = { ...a.dim };
  for (const [k, v] of Object.entries(b.dim)) { dim[k] = (dim[k] || 0) + v * n; if (!dim[k]) delete dim[k]; }
  return { dim, f: a.f * b.f ** n };
}

const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-', '⁺': '' };
/** LaTeX or typed → plain unit text: \mathrm{kg\,m^2\,s^{-3}} → "kg m^2 s^-3" */
export const plainUnit = (s) => String(s ?? '').replace(/\$/g, '')
  .replace(/\^\s*\{?\s*\\circ\s*\}?/g, '°').replace(/\\circ/g, '°').replace(/\\(?:text|mathrm|textrm|operatorname|rm)\b\s*/g, '')
  .replace(/\\cdot|[·×*∙⋅]/g, '·').replace(/\\[,;:! ]|~/g, ' ').replace(/\\(?:Omega|ohm)\b\s*/g, 'Ω').replace(/\\mu\b\s*/g, 'µ').replace(/μ/g, 'µ')
  .replace(/\\(?=[%$])/g, '').replace(/[{}]/g, '').replace(/[⁰¹²³⁴-⁹⁻⁺]+/g, (m) => `^${[...m].map((c) => SUP[c]).join('')}`).replace(/−/g, '-').replace(/\s+/g, ' ').trim();

export function readUnit(src) {
  let s = plainUnit(src).replace(/\s*\bpro\b\s*/g, '/').replace(/°\s+C\b/g, '°C');
  if (!s) return null;
  let u = { dim: {}, f: 1 }, power = 0, sign = 1, depth = 0, found = false;
  const TOK = /\s*(?:(10)\^(-?\d+)|([a-zA-ZäöüµΩ°%‰€$Å]+\.?)(?:\^\(?(-?\d+)\)?|(\d)(?!\d))?|([/·()])|(1)(?=\s*\/))\s*/y;
  while (TOK.lastIndex < s.length) {
    const m = TOK.exec(s);
    if (!m) return null;
    if (m[1]) { u.f *= 10 ** +m[2]; power += +m[2]; continue; }
    if (m[7]) continue;
    if (m[6]) {
      if (m[6] === '/') sign = -1; else if (m[6] === '(') depth++; else if (m[6] === ')') { depth--; sign = 1; } else if (!depth) sign = 1;
      continue;
    }
    const one = symbol(m[3]) || symbol(m[3].replace(/\.$/, ''));
    if (!one) return null;
    u = times(u, one, sign * +(m[4] || m[5] || 1));
    found = true;
    if (!depth && sign < 0) sign = 1; // J/kg K is read as (J/kg)·K only when brackets are missing
  }
  if (!found || depth) return null;
  return { dim: Object.keys(u.dim).sort().map((k) => k + u.dim[k]).join(' '), f: u.f, power, text: s.replace(/\^(-?\d+)/g, (_, d) => [...d].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻').join('')) };
}
export const sameUnit = (a, b) => a.dim === b.dim && Math.abs(a.f / b.f - 1) < 0.02;
/** kJ/kg K and kJ/(kg K), typed carelessly, are the same thing */
const loose = (s) => plainUnit(s).replace(/[\s·().*]/g, '').toLowerCase();
export const looksSame = (a, b) => loose(a) === loose(b);

/** The unit an answer is wanted in: from its label ("b) Zeit in s", "M (10^24 kg)"), its shown form or the question ("… in km/h?"). */
export function askedUnit({ label = '', display = '', text = '' } = {}) {
  const lab = label.replace(/^[a-z]\)\s*/, '');
  for (const re of [/\bin (.+)$/, /\((?:in )?([^()]*(?:\([^()]*\)[^()]*)?)\)\s*$/, /\[([^\]]+)\]\s*$/]) {
    const u = readUnit(re.exec(plainUnit(lab))?.[1]);
    if (u) return u;
  }
  const d = /(?:\d|\})\s*((?:\\,|\\;|\\ |~|\s|\$)*(?:\\(?:text|mathrm)\{.*|\^\{?\\circ.*|\\%|[a-zA-ZµΩ°%][^{}=]*))$/.exec(display.trim());
  const shown = d && readUnit(d[1]);
  if (shown) return shown;
  const formulas = [...text.matchAll(/(?:^|[\s(,])in (?:Einheiten )?\$([^$]+)\$/g)].map((m) => readUnit(m[1])).filter(Boolean);
  const all = [...formulas, ...[...plainUnit(text.replace(/(^|[\s(,])in \$[^$]+\$/g, '$1')).matchAll(/(?:^|[\s(,])(?:in|In) ((?:10\^-?\d+ )?[a-zA-ZµΩ°%€$][^\s,;:?!)]*(?: ?· ?[a-zA-ZµΩ][^\s,;:?!)]*)*(?:\/\([^)]*\))?)/g)]
    .map((m) => readUnit(m[1].replace(/\.$/, ''))).filter(Boolean)];
  // Two different units in one question say nothing about which one is meant.
  return all.length && all.every((u) => sameUnit(u, all[0])) ? all[0] : null;
}
