// Study plan: how much per day/week so all blocks are done `bufferDays` before each exam.
import { h, topbar, bar, toast } from '../core/ui.js';
import { progressMap, getActivity } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { computePlan, setPlanSettings, fmtMin, DEFAULT_LZ_MIN } from '../matura/plan.js';
import { render } from '../core/router.js';

const PACE = {
  start: { label: 'Getting started', cls: 'accent' },
  'on-track': { label: 'On track', cls: 'good' },
  'slightly-behind': { label: 'A bit behind', cls: 'warn' },
  behind: { label: 'Behind', cls: 'warn' },
  overdue: { label: 'Deadline passed', cls: 'warn' },
  done: { label: 'All done', cls: 'good' },
};
const fmtDate = (d) => d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

export default async function planView(root) {
  root.append(topbar('Study plan', { back: '#/matura' }));
  const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
  const plan = await computePlan({ config, subjects, prog, activity });

  if (!plan.ready) {
    root.append(h('div', { class: 'card stack' },
      h('p', null, plan.reason === 'setup' ? 'Set up your Matura subjects first.' : 'Enter your exam date(s) first — the plan counts back from them.'),
      h('a', { class: 'btn primary', href: '#/matura/setup' }, 'Open Matura setup')));
    root.append(settingsCard(plan.settings));
    return;
  }

  const { total, pace, parts, settings } = plan;
  const p = PACE[pace.status] || PACE['on-track'];
  const activeParts = parts.filter((x) => x.minutes > 0 || x.daysLeft > 0);
  const lastDeadline = new Date(Math.max(...activeParts.map((x) => x.deadline)));

  // Headline
  root.append(h('div', { class: 'card hero stack fade-in' },
    h('div', { class: 'row spread' }, h('div', { class: 'small muted' }, `Goal: every block done ${settings.bufferDays} days before the exam`), h('span', { class: `chip ${p.cls}` }, p.label)),
    h('div', { class: 'stats' },
      h('div', { class: 'stat' }, h('b', null, `≈ ${fmtMin(total.perDay)}`), h('span', null, `per study day (${settings.studyDays} days/week)`)),
      h('div', { class: 'stat' }, h('b', null, `≈ ${fmtMin(total.perWeek)}`), h('span', null, 'per week')),
      h('div', { class: 'stat' }, h('b', null, `≈ ${Math.max(0, total.blocksPerWeek).toFixed(1)}`), h('span', null, 'blocks per week'))),
    h('div', { class: 'small' }, paceText(pace, total, lastDeadline)),
    plan.overdue ? h('div', { class: 'feedback bad small' }, 'A deadline (exam date minus buffer) has already passed. Lower the buffer below, or focus on the subjects of the next exam.') : null));

  // Total work
  root.append(h('section', null, h('div', { class: 'section-title' }, 'What’s left'),
    h('div', { class: 'card small stack' },
      h('div', null, h('b', null, `${total.blocksLeft} blocks`), ` to finish (≈ ${fmtMin(total.minutes - total.openMinutes)})`),
      total.openLz ? h('div', null, h('b', null, `${total.openLz} Lernziele`), ` without blocks yet (≈ ${fmtMin(total.openMinutes)}) — switch on their ready-made blocks (or add material) in those subjects.`) : null,
      h('div', { class: 'faint' }, `Estimated from what's in each block (reading, questions, exercises), weighted by its difficulty (1–5), plus time for reviews.${total.openLz > total.estimatedLz ? ` Lernziele without an estimate: ≈ ${DEFAULT_LZ_MIN} min.` : ''}`),
      h('div', { class: 'faint' }, speedText(plan.speed)))));

  // Per Teilprüfung
  for (const part of activeParts) {
    const subs = plan.subjects.filter((s) => s.part === part.part).sort((a, b) => b.urgency - a.urgency);
    const sameDates = parts[0].examDate.getTime() === parts[1].examDate.getTime();
    if (sameDates && part.part === 2 && activeParts.length === 2) continue; // one exam date: show one list
    const list = sameDates ? plan.subjects.sort((a, b) => b.urgency - a.urgency) : subs;
    root.append(h('section', null,
      h('div', { class: 'section-title' }, sameDates ? 'All subjects' : `${part.part}. Teilprüfung`),
      h('div', { class: 'card stack' },
        h('div', { class: 'row spread small' },
          h('span', null, `Exam ${fmtDate(part.examDate)}`),
          h('span', { class: 'muted' }, `done by ${part.deadline.toLocaleDateString()}`)),
        h('div', { class: 'small muted' }, part.daysLeft > 0
          ? `${part.daysLeft} days left (${part.studyDaysLeft} study days) · ≈ ${fmtMin(sameDates ? total.perDay : part.perDay)} per study day`
          : 'Deadline passed'),
        ...list.map((s) => {
          const perDay = s.minutes / Math.max(1, (sameDates ? parts[0] : part).studyDaysLeft);
          const doneShare = s.st.total ? s.st.mastered / s.st.total : 0;
          return h('a', { href: `#/subject/${s.subject.slot}`, style: { color: 'inherit', display: 'block', padding: '.55rem 0', borderTop: '1px solid var(--line)' } },
            h('div', { class: 'row spread' },
              h('span', null, `${s.subject.name}`),
              h('span', { class: 'small muted' }, s.minutes ? `≈ ${fmtMin(perDay)}/day` : '✓ done')),
            h('div', { class: 'small faint', style: { margin: '.2rem 0 .35rem' } },
              s.minutes ? [s.blocksLeft ? `${s.blocksLeft} blocks left` : '', s.openLz ? `${s.openLz} Lernziele without blocks (≈ ${fmtMin(s.openMinutes)})` : '', speedChip(s.pace)].filter(Boolean).join(' · ') : 'All Lernziele mastered'),
            bar(doneShare, doneShare >= 1 ? 'good' : ''));
        }))));
  }

  root.append(settingsCard(settings));
}

// Your measured speed (estimate.js): updated once a day from the blocks you finished.
function speedText(sp) {
  if (!sp?.blocks) return 'Your speed: not measured yet — after your first finished blocks, Lumen compares your real time with the estimate every day and adjusts the plan.';
  const f = sp.global;
  return `Your speed (updated today, from ${sp.blocks} finished block${sp.blocks === 1 ? '' : 's'}): ${Math.abs(f - 1) < 0.05 ? 'about as estimated' : f > 1 ? `you take about ${Math.round((f - 1) * 100)} % longer than estimated` : `you're about ${Math.round((1 - f) * 100)} % faster than estimated`} — the plan already counts with that, per subject.`;
}
const speedChip = (f) => (f && Math.abs(f - 1) >= 0.1 ? `your speed ×${f.toFixed(1)}` : '');

// Encouraging, concrete wording: a daily target to aim for, never a scary far-away date.
function paceText(pace, total, deadline) {
  const aim = `≈ ${fmtMin(total.perDay)} on study days`;
  if (pace.status === 'done') return 'Every block is complete — use the time for Probeprüfungen and revision. ';
  if (pace.status === 'start') return `Build the habit first: aim for ${aim}. The pace check starts after a few study days.`;
  const early = pace.finishDate ? Math.round((deadline - pace.finishDate) / 864e5) : -1;
  if (early >= 0) return `Last 7 days: ≈ ${fmtMin(pace.avgPerDay)} per day. At this pace you’re done on ${fmtDate(pace.finishDate)} — ${early ? `${early} days before your goal` : 'right on your goal'} ✓`;
  return `Last 7 days: ≈ ${fmtMin(pace.avgPerDay)} per day. Aim for ${aim} to get there in time — the home screen shows exactly what to do today.`;
}

function settingsCard(s) {
  const buffer = h('input', { class: 'input', type: 'number', min: 0, max: 60, value: s.bufferDays, style: { width: '6rem' } });
  const days = h('select', { class: 'input', style: { width: '9rem' } }, [3, 4, 5, 6, 7].map((n) => h('option', { value: n, selected: n === s.studyDays }, `${n} days`)));
  const save = async () => {
    const b = Math.min(60, Math.max(0, parseInt(buffer.value, 10) || 0));
    await setPlanSettings({ bufferDays: b, studyDays: +days.value });
    toast('Plan updated', 'good');
    render();
  };
  buffer.addEventListener('change', save);
  days.addEventListener('change', save);
  return h('section', null, h('div', { class: 'section-title' }, 'Plan settings'),
    h('div', { class: 'card stack' },
      h('div', { class: 'row spread' }, h('label', null, 'Finish all blocks … days before the exam'), buffer),
      h('div', { class: 'row spread' }, h('label', null, 'Study days per week'), days),
      h('div', { class: 'small faint' }, 'The remaining days before the exam are for revision and Probeprüfungen. Exam dates: ', h('a', { href: '#/matura/setup' }, 'Matura setup'), '.')));
}
