// Matura: all subjects on top, your statistics below. Both fold away.
import { h, topbar, panel, mark, empty } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { getTopics, progressMap, getActivity, getTrials } from '../core/store.js';
import { loadMatura, subjectState } from '../matura/model.js';
import { performance, ranking, MIN_ANSWERS } from '../matura/performance.js';
import { fmtMin } from '../matura/plan.js';
import { journeyBar } from './journeys.js';
import { daysUntil } from '../data/matura.js';

const pct = (x) => `${Math.round(x * 100)}%`;

export default async function maturaView(root) {
  root.append(topbar('Matura', { back: null }));
  const [topics, prog, activity, { config, subjects }] = await Promise.all([getTopics({ includeHidden: true }), progressMap(), getActivity(), loadMatura()]);
  if (!config.configured) {
    root.append(empty('matura', 'Set up your Matura', 'Choose your 12 subjects and exam dates. Lumen loads the official Lernziele for each.', h('a', { class: 'btn primary', href: '#/matura/setup' }, 'Choose subjects')));
    return;
  }
  const states = (await Promise.all(subjects.map((s) => subjectState(s, prog).catch(() => null)))).filter(Boolean);
  const trials = (await Promise.all(subjects.map((s) => getTrials(s.slot)))).flat();
  const days = [config.dates?.part1, config.dates?.part2].map(daysUntil).filter((d) => d != null && d >= 0);

  // The same subject can be both a Grundlagenfach and your Ergänzungsfach: say which is which.
  for (const st of states) {
    const twice = states.filter((x) => x.subject.name.split(' (')[0] === st.subject.name.split(' (')[0]).length > 1;
    const tag = { schwerpunkt: 'SF', ergaenzung: 'EF' }[st.subject.slot];
    if (twice && tag) st.subject.name += ` (${tag})`;
  }

  root.append(await journeyBar());

  /* ---- Subjects ---- */
  const list = h('div');
  for (const part of [1, 2]) {
    list.append(h('h3', { class: 'group' }, `${part}. Teilprüfung`), h('div', { class: 'rows' }, states.filter((s) => s.subject.part === part).map((st) =>
      h('a', { class: 'list-row', href: `#/subject/${st.subject.slot}` }, mark(st.subject),
        h('div', { class: 'grow' },
          h('div', { class: 'row spread' }, h('b', { class: 'ellipsis' }, st.subject.name), h('span', { class: 'small muted num' }, `${st.mastered} / ${st.total}`)),
          h('div', { class: 'bar two', role: 'img', 'aria-label': `${st.mastered} of ${st.total} Lernziele mastered, ${st.covered} covered` },
            h('i', { class: 'soft', style: { width: pct(st.coveredPct) } }), h('i', { style: { width: pct(st.masteredPct) } }))),
        icon('next', 18)))));
  }
  list.append(
    h('div', { class: 'row small muted legend' }, h('i', { class: 'swatch' }), 'mastered', h('i', { class: 'swatch soft' }), 'covered by your blocks'),
    h('div', { class: 'btn-row' }, h('a', { class: 'btn', href: '#/plan' }, 'Study plan'), h('a', { class: 'btn', href: '#/matura/setup' }, 'Edit subjects')));
  root.append(panel('subjects', 'Subjects', { summary: days.length ? `${Math.min(...days)} days to your next exam` : 'No exam date set' }, list));

  /* ---- Statistics ---- */
  const total = activity.length ? performance({ states, activity, topics, trials }) : [];
  root.append(panel('stats', 'Statistics', { summary: total.length ? `${fmtMin(total.reduce((s, r) => s + r.ms, 0) / 6e4)} studied so far` : 'Starts with your first episode' },
    total.length ? [strengths(total), time(states, activity, topics), results(total)] : h('p', { class: 'muted' }, 'Play a story scene and your results appear here.')));
}

function strengths(rows) {
  const { strongest, weakest } = ranking(rows);
  const col = (title, items) => h('div', null, h('h3', { class: 'group' }, title), items.map((r) =>
    h('a', { class: 'rank', href: `#/subject/${r.subject.slot}` }, h('span', { class: 'ellipsis' }, r.subject.name), h('b', { class: 'num' }, pct(r.accuracy)))));
  return strongest.length ? h('div', { class: 'two-col' }, col('Strongest', strongest), col('Weakest', weakest))
    : h('div', null, h('h3', { class: 'group' }, 'Strongest and weakest'), h('p', { class: 'small muted' }, `Shown once you have answered ${MIN_ANSWERS} questions in at least two subjects.`));
}

const RANGES = [['7 days', 7], ['30 days', 30], ['All time', 0]];
function time(states, activity, topics) {
  const body = h('div');
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Time range' });
  const show = (n) => {
    seg.querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', RANGES[k][1] === n); b.setAttribute('aria-pressed', String(RANGES[k][1] === n)); });
    const rows = performance({ states, activity, topics, since: n ? Date.now() - n * 864e5 : 0 }).sort((a, b) => b.recentMs - a.recentMs);
    const max = Math.max(1, ...rows.map((r) => r.recentMs));
    body.replaceChildren(...rows.map((r) => meter(r.subject, r.recentMs / max, r.recentMs ? fmtMin(Math.max(1, r.recentMs / 6e4)) : '–')));
  };
  RANGES.forEach(([label, n]) => seg.append(h('button', { onclick: () => show(n) }, label)));
  show(30);
  return h('div', null, h('h3', { class: 'group' }, 'Time studied'), seg, body);
}

function results(rows) {
  const sorted = [...rows].sort((a, b) => (b.answers > 0) - (a.answers > 0) || (b.accuracy || 0) - (a.accuracy || 0));
  return h('div', null, h('h3', { class: 'group' }, 'Your performance'), h('p', { class: 'small muted' }, 'Share of questions you answered correctly.'),
    sorted.map((r) => meter(r.subject, r.accuracy || 0, r.accuracy == null ? '–' : pct(r.accuracy),
      [r.answers ? `${Math.round(r.right)} of ${r.answers} correct` : 'No answers yet', r.grade ? `Probeprüfung: Note ${r.grade}` : '', r.oral ? `Oral: Note ${r.oral.toFixed(1)}` : ''].filter(Boolean).join(', '))));
}

const meter = (subject, share, value, note) => h('div', { class: 'meter' },
  h('div', { class: 'row spread' }, h('span', { class: 'ellipsis' }, subject.name), h('b', { class: 'num' }, value)),
  h('div', { class: 'bar', 'aria-hidden': 'true' }, h('i', { style: { width: share ? `max(4px, ${share * 100}%)` : '0' } })),
  note ? h('div', { class: 'small muted' }, note) : null);
