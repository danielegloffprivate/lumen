// Statistics: study time, accuracy, and Matura readiness — computed from the study log.
import { h } from '../core/ui.js';
import { getActivity, getStats, getTopics, progressMap, getTrials, dayKey, getBlock, hiddenIds } from '../core/store.js';
import { daysUntil } from '../data/matura.js';
import { loadMatura, subjectState, swissGrade } from '../matura/model.js';

const MIN = 60000;
const fmtMin = (ms) => { const m = Math.round(ms / MIN); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
const startOfWeek = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };

// One floating tooltip shared by all charts.
let tip;
function tooltip(el, text) {
  const show = (e) => {
    tip ||= document.body.appendChild(h('div', { class: 'chart-tip' }));
    tip.textContent = text;
    tip.style.display = 'block';
    const r = el.getBoundingClientRect();
    tip.style.left = `${Math.min(window.innerWidth - tip.offsetWidth - 8, Math.max(8, r.left + r.width / 2 - tip.offsetWidth / 2))}px`;
    tip.style.top = `${r.top - tip.offsetHeight - 6}px`;
    e.stopPropagation();
  };
  const hide = () => { if (tip) tip.style.display = 'none'; };
  el.addEventListener('pointerenter', show);
  el.addEventListener('pointerleave', hide);
  el.addEventListener('click', show);
  el.setAttribute('aria-label', text);
  el.tabIndex = 0;
  el.addEventListener('focus', show);
  el.addEventListener('blur', hide);
  return el;
}

export default async function statsView(root) {
  const [activity, stats, topics, prog, { config, subjects }] = await Promise.all([getActivity(), getStats(), getTopics(), progressMap(), loadMatura()]);
  const topicSubject = new Map(topics.map((t) => [t.id, t.subjectId]));
  const subjectOf = (a) => a.subject || topicSubject.get(a.topicId) || null;
  const now = new Date();

  root.append(h('div', { class: 'topbar' }, h('h1', null, 'Statistics')));

  /* ---- tiles ---- */
  const thisWeek = startOfWeek(now).getTime();
  const lastWeek = thisWeek - 7 * 864e5;
  const msIn = (from, to) => activity.filter((a) => a.at >= from && a.at < to).reduce((s, a) => s + a.ms, 0);
  const wk = msIn(thisWeek, Infinity), prev = msIn(lastWeek, thisWeek);
  const scored = (from) => activity.filter((a) => a.at >= from && a.max > 0);
  const acc = (list) => { const m = list.reduce((s, a) => s + a.max, 0); return m ? list.reduce((s, a) => s + a.score, 0) / m : null; };
  const acc7 = acc(scored(Date.now() - 7 * 864e5));
  root.append(h('div', { class: 'grid', style: { gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' } },
    tile(`${stats.streak}🔥`, 'day streak'),
    tile(fmtMin(wk), `this week${prev ? ` · ${wk >= prev ? '▲' : '▼'} vs ${fmtMin(prev)}` : ''}`),
    tile(fmtMin(activity.reduce((s, a) => s + a.ms, 0)), 'studied in total'),
    tile(acc7 == null ? '—' : `${Math.round(acc7 * 100)}%`, 'correct answers, last 7 days')));

  /* ---- Matura ---- */
  if (config.configured) {
    const states = (await Promise.all(subjects.map((s) => subjectState(s, prog).catch(() => null)))).filter(Boolean);
    const sec = h('section', null, h('div', { class: 'section-title' }, 'Matura readiness'));
    const dates = [['1. Teilprüfung', config.dates?.part1], ['2. Teilprüfung', config.dates?.part2]].filter(([, d]) => d);
    if (dates.length) {
      sec.append(h('div', { class: 'row wrap', style: { marginBottom: '.8rem' } }, dates.map(([label, d]) => {
        const n = daysUntil(d);
        return h('span', { class: `chip ${n != null && n < 30 ? 'warn' : 'accent'}` }, `${label}: ${n >= 0 ? `in ${n} days` : 'done'} (${new Date(`${d}T00:00`).toLocaleDateString()})`);
      })));
    }
    const tot = states.reduce((s, x) => s + x.total, 0);
    const cov = states.reduce((s, x) => s + x.covered, 0);
    const mas = states.reduce((s, x) => s + x.mastered, 0);
    sec.append(h('div', { class: 'stats', style: { marginBottom: '.8rem' } },
      h('div', { class: 'stat' }, h('b', null, `${tot ? Math.round((cov / tot) * 100) : 0}%`), h('span', null, `Lernziele covered (${cov}/${tot})`)),
      h('div', { class: 'stat' }, h('b', null, `${tot ? Math.round((mas / tot) * 100) : 0}%`), h('span', null, `mastered (${mas}/${tot})`)),
      h('div', { class: 'stat' }, h('b', null, `${states.filter((x) => x.trialUnlocked).length}/${states.length}`), h('span', null, 'Probeprüfungen unlocked'))));

    // Per-subject bars, weakest first.
    const chart = h('div', { class: 'card' },
      h('div', { class: 'row small muted', style: { gap: '1rem', marginBottom: '.8rem' } },
        h('span', { class: 'row', style: { gap: '.35rem' } }, h('i', { class: 'swatch', style: { background: 'var(--series-1)' } }), 'covered'),
        h('span', { class: 'row', style: { gap: '.35rem' } }, h('i', { class: 'swatch', style: { background: 'var(--series-2)' } }), 'mastered')));
    [...states].sort((a, b) => a.masteredPct - b.masteredPct || a.coveredPct - b.coveredPct).forEach((st) => {
      chart.append(h('a', { href: `#/subject/${st.subject.slot}`, class: 'hbar-row' },
        h('div', { class: 'hbar-label' }, `${st.subject.emoji} ${st.subject.name}`),
        tooltip(h('div', { class: 'hbar-track' },
          h('i', { style: { width: st.covered ? `max(3px, ${st.coveredPct * 100}%)` : '0', background: 'var(--series-1)' } }),
          h('i', { style: { width: st.mastered ? `max(3px, ${st.masteredPct * 100}%)` : '0', background: 'var(--series-2)' } })),
        `${st.subject.name}: ${st.covered}/${st.total} covered, ${st.mastered}/${st.total} mastered, ${st.missing} missing`),
        h('div', { class: 'hbar-val' }, `${Math.round(st.coveredPct * 100)}% · ${Math.round(st.masteredPct * 100)}%`)));
    });
    sec.append(chart);

    // Trial exams
    const trials = (await Promise.all(subjects.map((s) => getTrials(s.slot)))).flat().filter((t) => t.attempts?.length);
    if (trials.length) {
      sec.append(h('div', { class: 'section-title', style: { marginTop: '1.25rem' } }, 'Probeprüfungen'),
        h('div', { class: 'card' }, trials.map((t) => {
          const last = t.attempts[t.attempts.length - 1];
          const best = Math.max(...t.attempts.map((a) => a.score / a.max));
          return h('div', { class: 'row spread small', style: { padding: '.45rem 0', borderBottom: '1px solid var(--line)' } },
            h('span', null, t.title),
            h('span', null, `last: Note ${swissGrade(last.score / last.max)} · best: Note ${swissGrade(best)} · ${t.attempts.length}×`));
        })));
    }
    root.append(sec);
  } else {
    root.append(h('a', { class: 'card link', href: '#/matura/setup', style: { marginTop: '1.25rem' } }, '🎓 Set up your Matura subjects to see your readiness here →'));
  }

  /* ---- Study time heatmap: last 12 weeks ---- */
  const byDay = new Map();
  activity.forEach((a) => byDay.set(a.day, (byDay.get(a.day) || 0) + a.ms));
  const weeks = 12;
  const first = new Date(startOfWeek(now).getTime() - (weeks - 1) * 7 * 864e5);
  const maxDay = Math.max(MIN * 30, ...byDay.values());
  const level = (ms) => (!ms ? 0 : Math.min(4, Math.ceil((ms / maxDay) * 4)));
  const grid = h('div', { class: 'heat' });
  for (let w = 0; w < weeks; w++) {
    const col = h('div', { class: 'heat-col' });
    for (let d = 0; d < 7; d++) {
      const date = new Date(first.getTime() + (w * 7 + d) * 864e5);
      if (date > now) { col.append(h('i', { class: 'heat-cell future' })); continue; }
      const ms = byDay.get(dayKey(date)) || 0;
      col.append(tooltip(h('i', { class: `heat-cell l${level(ms)}` }), `${date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}: ${ms ? fmtMin(ms) : 'no study'}`));
    }
    grid.append(col);
  }
  root.append(h('section', null, h('div', { class: 'section-title' }, 'Study time · last 12 weeks'),
    h('div', { class: 'card' }, grid,
      h('div', { class: 'row small faint', style: { justifyContent: 'flex-end', gap: '4px', marginTop: '.6rem' } },
        'less', ...[0, 1, 2, 3, 4].map((l) => h('i', { class: `heat-cell l${l}`, style: { width: '12px', height: '12px' } })), 'more'))));

  /* ---- Minutes per week ---- */
  const weekBars = Array.from({ length: 8 }, (_, k) => {
    const from = thisWeek - (7 - k) * 7 * 864e5;
    return { from, ms: msIn(from, from + 7 * 864e5) };
  });
  const maxW = Math.max(MIN * 30, ...weekBars.map((w) => w.ms));
  root.append(h('section', null, h('div', { class: 'section-title' }, 'Minutes per week'),
    h('div', { class: 'card' },
      h('div', { class: 'vbars' }, weekBars.map((w, k) => h('div', { class: 'vbar-col' },
        h('div', { class: 'vbar-val small' }, k === 7 || w.ms === Math.max(...weekBars.map((x) => x.ms)) ? Math.round(w.ms / MIN) : ''),
        tooltip(h('div', { class: 'vbar-slot' }, h('i', { style: { height: w.ms ? `max(3px, ${(w.ms / maxW) * 100}%)` : '0' } })),
          `Week of ${new Date(w.from).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}: ${fmtMin(w.ms)}`),
        h('div', { class: 'vbar-label small faint' }, k === 7 ? 'now' : new Date(w.from).toLocaleDateString(undefined, { day: 'numeric', month: 'numeric' }))))))));

  /* ---- Time per subject (30 days) ---- */
  const since = Date.now() - 30 * 864e5;
  const perSubject = new Map();
  activity.filter((a) => a.at >= since).forEach((a) => { const k = subjectOf(a) || 'other'; perSubject.set(k, (perSubject.get(k) || 0) + a.ms); });
  if (perSubject.size) {
    const name = (k) => { const s = subjects.find((x) => x.slot === k); return s ? `${s.emoji} ${s.name}` : '🧩 Other topics'; };
    const rows = [...perSubject.entries()].sort((a, b) => b[1] - a[1]);
    const maxS = rows[0][1] || 1;
    root.append(h('section', null, h('div', { class: 'section-title' }, 'Time per subject · last 30 days'),
      h('div', { class: 'card' }, rows.map(([k, ms]) => h('div', { class: 'hbar-row' },
        h('div', { class: 'hbar-label' }, name(k)),
        tooltip(h('div', { class: 'hbar-track' }, h('i', { style: { width: `${(ms / maxS) * 100}%`, background: 'var(--series-1)' } })), `${name(k)}: ${fmtMin(ms)}`),
        h('div', { class: 'hbar-val' }, fmtMin(ms)))))));
  }

  /* ---- Needs attention ---- */
  const hiddenBlocks = (await hiddenIds()).blocks;
  const weak = [...prog.values()].filter((p) => p.examAttempts && !p.examPassed && !String(p.id).startsWith('topic:') && !hiddenBlocks.has(p.id)).slice(0, 6);
  if (weak.length) {
    const blocks = (await Promise.all(weak.map((p) => getBlock(p.id)))).filter(Boolean);
    root.append(h('section', null, h('div', { class: 'section-title' }, 'Needs attention'),
      h('div', { class: 'card' }, h('div', { class: 'small muted', style: { marginBottom: '.5rem' } }, 'Block exams not passed yet — a minigame round, then retry:'),
        blocks.map((b) => h('a', { class: 'row spread small', href: `#/lb/${b.id}`, style: { padding: '.45rem 0', color: 'inherit', borderBottom: '1px solid var(--line)' } },
          h('span', null, `${b.emoji} ${b.title}`), h('span', { class: 'faint' }, `best ${Math.round((prog.get(b.id).examBest || 0) * 100)}% →`))))));
  }

  if (!activity.length) root.append(h('p', { class: 'muted center', style: { marginTop: '1.5rem' } }, 'Play a story scene or a minigame — your statistics start filling up right away.'));
  return () => { if (tip) tip.style.display = 'none'; };
}

function tile(value, label) {
  return h('div', { class: 'stat' }, h('b', null, value), h('span', null, label));
}
