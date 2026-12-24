// Structure of the Schweizerische Maturitätsprüfung (SMP), per the
// "Richtlinien für die schweizerische Maturitätsprüfung, Erstsprache Deutsch, gültig ab 1. Oktober 2026" (SMK/SBFI).
// 12 exam subjects (+ Maturaarbeit) in two Teilprüfungen. Some slots are the candidate's choice.
// Each option points to a Lernziele file in js/data/lernziele/<syllabus>.json.

export const OFFICIAL = {
  richtlinien: 'https://www.sbfi.admin.ch/dam/de/sd-web/Va-9z939LA-y/Richtlinien_schweizerische_Maturit%C3%A4tspr%C3%BCfung_01.10.2026_DEF.pdf',
  overview: 'https://www.sbfi.admin.ch/de/schweizerische-maturitaetspruefung',
  pastExams: 'https://www.sbfi.admin.ch/de/aufgaben-frueherer-schweizerischer-maturitaetspruefungen',
  pastExamsAccess: 'https://www.sbfi.admin.ch/de/antragsformular-fuer-den-zugang-zu-frueheren-aufgaben-der-schweizerischen-maturitaetspruefung',
  sessions: 'https://www.sbfi.admin.ch/dam/de/sd-web/10wlrmOddhie/2027-2028_Sessionstermine_de_2026-11-12.pdf',
  literatureLists: 'https://www.sbfi.admin.ch/dam/de/sd-web/peu3-YRvdkRb/literaturlisten_imbereichsprachenab2015.pdf',
};

const o = (id, name, emoji, syllabus, extra = {}) => ({ id, name, emoji, syllabus, ...extra });

// part: 1 = erste Teilprüfung, 2 = zweite Teilprüfung. level: can be taken on "erweitertes Niveau".
export const SLOTS = [
  { id: 'erstsprache', label: 'Erstsprache', part: 2, options: [o('deutsch', 'Deutsch', '📖', 'deutsch')] },
  { id: 'landessprache', label: 'Zweite Landessprache', part: 2, level: true, options: [
    o('franzoesisch', 'Französisch', '🥐', 'zweitsprache'), o('italienisch', 'Italienisch', '🍝', 'zweitsprache')] },
  { id: 'sprache3', label: 'Dritte Sprache', part: 2, level: true, options: [
    o('englisch', 'Englisch', '🇬🇧', 'zweitsprache'), o('franzoesisch', 'Französisch', '🥐', 'zweitsprache'), o('italienisch', 'Italienisch', '🍝', 'zweitsprache'),
    o('griechisch', 'Griechisch', '🏛️', 'griechisch'), o('latein', 'Latein', '🏺', 'latein')] },
  { id: 'mathematik', label: 'Mathematik', part: 2, level: true, options: [o('mathematik', 'Mathematik', '📐', 'mathematik')] },
  { id: 'biologie', label: 'Biologie', part: 1, options: [o('biologie', 'Biologie', '🧬', 'biologie')] },
  { id: 'chemie', label: 'Chemie', part: 1, options: [o('chemie', 'Chemie', '⚗️', 'chemie')] },
  { id: 'physik', label: 'Physik', part: 1, options: [o('physik', 'Physik', '🧲', 'physik')] },
  { id: 'geschichte', label: 'Geschichte', part: 1, options: [o('geschichte', 'Geschichte', '🏰', 'geschichte')] },
  { id: 'geographie', label: 'Geographie', part: 1, options: [o('geographie', 'Geographie', '🌍', 'geographie')] },
  { id: 'kunst', label: 'Bildnerisches Gestalten oder Musik', part: 1, options: [
    o('bg', 'Bildnerisches Gestalten', '🎨', 'bg'), o('musik', 'Musik', '🎵', 'musik')] },
  { id: 'schwerpunkt', label: 'Schwerpunktfach', part: 2, options: [
    o('sf-bio-chemie', 'Biologie und Chemie', '🔬', 'sf-bio-chemie'),
    o('sf-physik-am', 'Physik und Anwendungen der Mathematik', '🛰️', 'sf-physik-am'),
    o('sf-wr', 'Wirtschaft und Recht', '⚖️', 'sf-wr'),
    o('sf-ppp', 'Philosophie und Pädagogik/Psychologie', '🧠', 'sf-ppp'),
    o('sf-bg', 'Bildnerisches Gestalten', '🎨', 'bg-sf'),
    o('sf-musik', 'Musik', '🎵', 'musik-sf'),
    o('sf-englisch', 'Englisch', '🇬🇧', 'zweitsprache', { forceExt: true }),
    o('sf-franzoesisch', 'Französisch', '🥐', 'zweitsprache', { forceExt: true }),
    o('sf-italienisch', 'Italienisch', '🍝', 'zweitsprache', { forceExt: true }),
    o('sf-spanisch', 'Spanisch', '💃', 'zweitsprache', { forceExt: true }),
    o('sf-russisch', 'Russisch', '🪆', 'zweitsprache', { forceExt: true }),
    o('sf-griechisch', 'Griechisch', '🏛️', 'griechisch', { forceExt: true }),
    o('sf-latein', 'Latein', '🏺', 'latein', { forceExt: true })] },
  { id: 'ergaenzung', label: 'Ergänzungsfach', part: 2, options: [
    o('ef-biologie', 'Biologie', '🧬', 'ef-biologie'), o('ef-chemie', 'Chemie', '⚗️', 'ef-chemie'), o('ef-physik', 'Physik', '🧲', 'ef-physik'),
    o('ef-am', 'Anwendungen der Mathematik', '📊', 'ef-am'), o('ef-geschichte', 'Geschichte', '🏰', 'ef-geschichte'),
    o('ef-geographie', 'Geographie', '🌍', 'ef-geographie'), o('ef-wr', 'Wirtschaft und Recht', '⚖️', 'ef-wr'),
    o('ef-philosophie', 'Philosophie', '🤔', 'ef-philosophie'), o('ef-pp', 'Pädagogik/Psychologie', '🧑‍🏫', 'ef-pp'),
    o('ef-bg', 'Bildnerisches Gestalten', '🎨', 'bg'), o('ef-musik', 'Musik', '🎵', 'musik')] },
];

export const DEFAULT_CONFIG = {
  choices: { erstsprache: 'deutsch', landessprache: 'franzoesisch', sprache3: 'englisch', mathematik: 'mathematik', biologie: 'biologie', chemie: 'chemie', physik: 'physik', geschichte: 'geschichte', geographie: 'geographie', kunst: 'bg', schwerpunkt: 'sf-wr', ergaenzung: 'ef-geschichte' },
  levels: {},             // slotId -> 'erweitert'  (only one of Mathematik / 2. Landessprache / 3. Sprache)
  dates: { part1: '', part2: '' },
  configured: false,
};

/** The candidate's 12 subjects, resolved from the config. */
export function subjectsFor(config) {
  const c = { ...DEFAULT_CONFIG, ...(config || {}) };
  return SLOTS.map((slot) => {
    const opt = slot.options.find((x) => x.id === c.choices[slot.id]) || slot.options[0];
    const extended = !!opt.forceExt || c.levels?.[slot.id] === 'erweitert';
    const name = slot.options.length > 1 && !['kunst'].includes(slot.id) ? `${opt.name}` : opt.name;
    return { slot: slot.id, slotLabel: slot.label, part: slot.part, name, emoji: opt.emoji, syllabus: opt.syllabus, extended, optionId: opt.id };
  });
}

const cache = new Map();
/** Lernziele of one subject, filtered to its level. */
export async function lernzieleFor(subject) {
  if (!cache.has(subject.syllabus)) {
    cache.set(subject.syllabus, fetch(`js/data/lernziele/${subject.syllabus}.json`).then((r) => {
      if (!r.ok) throw new Error(`Lernziele for ${subject.name} are missing.`);
      return r.json();
    }).catch((e) => { cache.delete(subject.syllabus); throw e; }));
  }
  const data = await cache.get(subject.syllabus);
  return { ...data, lernziele: data.lernziele.filter((lz) => subject.extended || !lz.ext) };
}

export const daysUntil = (iso) => {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00`);
  return Math.round((d - new Date(new Date().toDateString())) / 864e5);
};
