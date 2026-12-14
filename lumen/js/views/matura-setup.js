// Choose your Matura subjects, the extended level, and your exam dates.
import { h, topbar, toast } from '../core/ui.js';
import { getMatura, setMatura } from '../core/store.js';
import { SLOTS, DEFAULT_CONFIG, OFFICIAL } from '../data/matura.js';
import { go } from '../core/router.js';

const LEVEL_SLOTS = SLOTS.filter((s) => s.level).map((s) => s.id);

export default async function maturaSetup(root) {
  const saved = await getMatura();
  const config = structuredClone({ ...DEFAULT_CONFIG, ...(saved || {}) });
  root.append(topbar('Your Matura', { back: '#/' }));
  root.append(h('p', { class: 'muted small' }, 'Schweizerische Maturitätsprüfung (SBFI) · 12 subjects in two partial exams. Choose your options — the Lernziele follow from them. Based on the ',
    h('a', { href: OFFICIAL.richtlinien, target: '_blank', rel: 'noopener' }, 'official Richtlinien, valid from 1 Oct 2026'), '.'));

  const form = h('div');
  const paint = () => {
    form.replaceChildren(...[1, 2].map((part) => h('section', null,
      h('div', { class: 'section-title' }, part === 1 ? '1. Teilprüfung' : '2. Teilprüfung'),
      h('div', { class: 'card stack' }, SLOTS.filter((s) => s.part === part).map((slot) => {
        const field = h('div', { class: 'field' }, h('label', null, slot.label));
        if (slot.options.length > 1) {
          const sel = h('select', { class: 'input', onchange: () => { config.choices[slot.id] = sel.value; paint(); } },
            slot.options.map((o) => h('option', { value: o.id, selected: config.choices[slot.id] === o.id }, `${o.emoji} ${o.name}`)));
          field.append(sel);
        } else {
          field.append(h('div', null, `${slot.options[0].emoji} ${slot.options[0].name}`));
        }
        if (slot.level) {
          const ext = config.levels[slot.id] === 'erweitert';
          field.append(h('label', { class: 'row small', style: { gap: '.5rem', cursor: 'pointer', color: 'var(--text)', fontWeight: 500 } },
            h('input', { type: 'checkbox', checked: ext, onchange: (e) => {
              LEVEL_SLOTS.forEach((id) => { delete config.levels[id]; });
              if (e.target.checked) config.levels[slot.id] = 'erweitert';
              paint();
            } }),
            'Erweitertes Niveau (3-fache Wertung)'));
        }
        return field;
      })))));
    form.append(h('p', { class: 'small faint' }, 'Only one of Mathematik, 2. Landessprache or 3. Sprache can be taken on the extended level. A language as Schwerpunktfach is always extended. Schwerpunkt- and Ergänzungsfach must differ.'));
  };
  paint();
  root.append(form);

  const d1 = h('input', { class: 'input', type: 'date', value: config.dates.part1 || '' });
  const d2 = h('input', { class: 'input', type: 'date', value: config.dates.part2 || '' });
  root.append(h('section', null,
    h('div', { class: 'section-title' }, 'Exam dates'),
    h('div', { class: 'card stack' },
      h('div', { class: 'field' }, h('label', null, '1. Teilprüfung (or Gesamtprüfung)'), d1),
      h('div', { class: 'field' }, h('label', null, '2. Teilprüfung'), d2),
      h('div', { class: 'small faint' }, 'Session dates: ', h('a', { href: OFFICIAL.sessions, target: '_blank', rel: 'noopener' }, 'SBFI Anmeldetermine und Sessionsdaten'), '.'))));

  root.append(h('button', { class: 'btn primary block', style: { marginTop: '1.5rem' }, onclick: async () => {
    const sf = config.choices.schwerpunkt, ef = config.choices.ergaenzung;
    if (sf.replace('sf-', '') === ef.replace('ef-', '') || (sf === 'sf-bio-chemie' && ['ef-biologie', 'ef-chemie'].includes(ef))) {
      return toast('Schwerpunktfach and Ergänzungsfach must be different subjects.', 'bad');
    }
    if (config.choices.landessprache === config.choices.sprache3) return toast('2. Landessprache and 3. Sprache must differ.', 'bad');
    config.dates = { part1: d1.value, part2: d2.value };
    config.configured = true;
    await setMatura(config);
    toast('Saved', 'good');
    go('/');
  } }, 'Save'));
}
