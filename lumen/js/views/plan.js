// Study plan: what today asks for, whether that is enough for the exam, and what you can change about it.
// The number for today is the one Home and the Mega Story show; how it comes about is folded away below.
import { h, topbar, bar, toast, panel } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { progressMap, getActivity, dayKey } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { computePlan, setPlanSettings, fmtMin, DEFAULT_LZ_MIN } from '../matura/plan.js';
import { episodeToday } from '../matura/mega.js';
import { render } from '../core/router.js';
import { dayLeft, dayLine, legBar, plural } from './mega-parts.js';

const DAY = 864e5;
const setup = (step = '') => `#/matura/setup?from=plan${step ? `&step=${step}` : ''}`;
const longDate = (d) => d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
const shortDate = (d) => d.toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
const german = (text) => h('span', { lang: 'de' }, text);

export default async function planView(root) {
  root.append(topbar('Study plan', { back: '#/matura' }));
  const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
  const plan = await computePlan({ config, subjects, prog, activity });

  if (!plan.ready) {
    const dates = plan.reason !== 'setup';
    root.append(h('div', { class: 'card stack' },
      h('h2', null, dates ? 'Your exam date is missing' : 'Choose your subjects first'),
      h('p', { class: 'muted' }, dates ? 'Lumen counts back from it and tells you what is enough for each day. A rough date is fine.'
        : 'Then Lumen knows what there is to learn.'),
      h('a', { class: 'btn primary block', href: setup(dates ? 'dates' : '') }, dates ? 'Enter my exam date' : 'Choose subjects')));
    return;
  }

  const ep = await episodeToday(plan);
  const { total, settings } = plan;
  const now = new Date();
  const parts = plan.parts.filter((p) => plan.subjects.some((s) => s.part === p.part));
  const past = parts.filter((p) => new Date(p.examDate).setHours(24) <= now && p.minutes > 0);

  root.append(todayCard(plan, ep, activity));
  if (past.length) root.append(pastCard(past, parts));
  root.append(...examPanels(plan, parts), choices(plan, ep, parts), howPanel(plan, ep, total), settingsPanel(settings));
}

/* ---- Today ---- */
function todayCard(plan, ep, activity) {
  const left = dayLeft(ep);
  return h('div', { class: 'card hero stack fade-in' },
    h('h2', null, left > 0 ? 'Today' : 'Done for today'),
    h('div', { class: 'day-status' }, dayLine(ep), legBar(ep)),
    h('p', { class: 'plan-say' }, sentence(plan, ep, activity)),
    left > 0 ? h('a', { class: 'btn primary block', href: '#/mega?go=1' }, ep.state === 'new' ? 'Start Mega Story' : 'Continue Mega Story') : null);
}

/** One calm sentence: is it enough, and if not, what gets you there. Never a verdict. */
function sentence(plan, ep, activity) {
  const { pace, total } = plan;
  if (!total.minutes) return 'Every block is finished. The time until the exam is for trial exams and repetition.';
  const day = fmtMin(ep.full);
  const last = [...activity].reverse().find((a) => a.day !== dayKey())?.at; // the last study day before today
  if (pace.status === 'start') {
    return last && Date.now() - last > 2.5 * DAY ? `Good to have you back. The plan has already spread everything over the days you have: ${day} is enough for today.`
      : `${day} is enough for today. After a few more study days you also see here how your pace fits.`;
  }
  const done = pace.finishDate && plan.parts.some((p) => p.minutes > 0) ? Math.round((lastDeadline(plan) - pace.finishDate) / DAY) : -1;
  if (done >= 0) return `Your pace fits: at the speed of the last 7 days you finish everything around ${longDate(pace.finishDate)}.`;
  const more = Math.max(0, Math.round(plan.today.target * plan.settings.studyDays / 7 - pace.avgPerDay));
  return more >= 5 ? `In the last 7 days you studied ${fmtMin(pace.avgPerDay)} a day on average. ${fmtMin(more)} more a day gets you there, or change the plan below.`
    : 'You are close to what the plan needs. Keep going like this.';
}
const lastDeadline = (plan) => new Date(Math.max(...plan.parts.filter((p) => p.minutes > 0).map((p) => +p.deadline)));

function pastCard(past, parts) {
  const names = past.map((p) => `${p.part}. Teilprüfung`);
  return h('div', { class: 'card stack' },
    h('h2', null, past.length === parts.length ? 'Your exam date has passed' : [german(names[0]), ': this date has passed']),
    h('p', { class: 'muted' }, 'If you take it again, enter the next date and the plan starts from there. If it is done, you can leave everything as it is.'),
    h('a', { class: 'btn block', href: setup('dates') }, 'Enter the next date'));
}

/* ---- Each exam part with its subjects ---- */
function examPanels(plan, parts) {
  const same = parts.length === 2 && +parts[0].examDate === +parts[1].examDate;
  return (same ? [parts[0]] : parts).map((part) => {
    const list = plan.subjects.filter((s) => same || s.part === part.part).sort((a, b) => b.urgency - a.urgency);
    const days = Math.round((new Date(part.examDate).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY);
    const spare = plan.settings.bufferDays;
    const title = same ? 'Your exam' : h('span', null, part.part === 1 ? 'First part ' : 'Second part ', h('span', { class: 'muted plan-gloss' }, '(', german(`${part.part}. Teilprüfung`), ')'));
    const el = panel(`plan-part-${part.part}`, '', { open: false, summary: ' ' },
      h('p', { class: 'small muted' }, days <= 0 ? 'This date has passed.'
        : part.daysLeft > 0 ? `All blocks done by ${shortDate(part.deadline)}. Then ${plural(spare, 'day')} just for trial exams and repetition.`
          : `The last days before the exam: repetition and trial exams now help more than new blocks.`),
      list.map((s) => subjectRow(s)));
    el.querySelector('h2').replaceChildren(title);
    el.querySelector('summary .small').textContent = `${longDate(part.examDate)}${days > 0 ? `, ${days === 1 ? 'tomorrow' : `${plural(days, 'day')} to use`}` : ''}`;
    return el;
  });
}

function subjectRow(s) {
  const share = s.st.total ? s.st.mastered / s.st.total : 0;
  const done = s.blocks.length - s.blocksLeft;
  const perDay = s.minutes / Math.max(1, s.studyDays);
  return h('a', { class: 'list-row plan-row', href: `#/subject/${s.subject.slot}` }, h('div', { class: 'grow' },
    h('div', { class: 'row spread' }, h('b', { lang: 'de' }, s.subject.name),
      h('span', { class: 'small muted num' }, !s.minutes ? 'done' : perDay >= 1 ? `about ${fmtMin(perDay)} a day` : 'under a minute a day')),
    h('div', { class: 'small muted' }, [
      s.blocks.length ? `${done} of ${plural(s.blocks.length, 'block')} done` : '',
      s.openLz ? `${plural(s.openLz, 'learning goal')} without a block` : '',
    ].filter(Boolean).join(' · ')),
    bar(share, share >= 1 ? 'good' : '')), icon('next', 18));
}

/* ---- What makes the days shorter ---- */
// Each choice with its effect in minutes a day, so the date becomes something to decide with.
function choices(plan, ep, parts) {
  const { settings } = plan;
  const perDay = ({ bufferDays, studyDays }) => parts.reduce((sum, p) => {
    const days = p.daysLeft + settings.bufferDays - bufferDays;
    return days > 0 ? sum + p.minutes / Math.max(1, Math.round((days * studyDays) / 7)) : sum;
  }, 0);
  const usual = perDay(settings);
  if (!usual || !plan.total.minutes) return '';
  const base = ep.full;
  const option = (label, patch) => {
    const min = Math.ceil((base * perDay({ ...settings, ...patch })) / usual);
    if (Math.abs(min - base) < 2) return null;
    return h('button', { class: 'list-row plan-option', onclick: () => apply(patch, settings) },
      h('span', { class: 'grow' }, h('b', null, label), h('span', { class: 'small muted num' }, `about ${fmtMin(min)} a day instead of ${fmtMin(base)}`)), icon('next', 18));
  };
  const { studyDays: d, bufferDays: b } = settings;
  const list = [
    d < 7 ? option(`Study ${d + 1} days a week`, { studyDays: d + 1 }) : null,
    d > 3 ? option(`Study ${d - 1} days a week`, { studyDays: d - 1 }) : null,
    b >= 5 ? option(`Finish ${plural(b - 5, 'day')} before the exam`, { bufferDays: b - 5 }) : null,
  ].filter(Boolean);
  return list.length ? panel('plan-choices', 'Change the days', { open: false, summary: 'Longer or shorter days, and what each choice means' }, list,
    h('p', { class: 'small muted plan-note' }, 'A later exam date makes the days shorter too: ', h('a', { href: setup('dates') }, 'change the date'), '.')) : '';
}

async function apply(patch, before) {
  await setPlanSettings({ ...before, ...patch });
  toast('Plan updated', 'good', { label: 'Undo', onclick: async () => { await setPlanSettings(before); render(); } });
  render();
}

/* ---- Where the number comes from ---- */
function howPanel(plan, ep, total) {
  const reserve = !ep.bonus && !ep.fresh;
  return panel('plan-how', 'Where this number comes from', { open: false, summary: `${plural(total.blocksLeft, 'block')} left, spread over your study days` },
    h('div', { class: 'stack small' },
      h('p', null, h('b', { class: 'num' }, fmtMin(total.minutes - total.openMinutes)), ` for ${plural(total.blocksLeft, 'block')}, repetition included.`),
      total.openLz ? h('p', null, h('b', { class: 'num' }, plural(total.openLz, 'learning goal')), ' (', german('Lernziele'),
        ') have no block yet. Switch on the ready-made blocks or add material in those subjects.') : null,
      reserve ? h('p', null, `Today’s ${fmtMin(ep.full)} has a reserve of 10 % in it, so a slower day does not matter.`) : null,
      h('p', { class: 'muted' }, 'The time of a block is estimated from what is in it (reading, questions, exercises) and its difficulty.',
        total.openLz > total.estimatedLz ? ` A learning goal without an estimate counts as ${DEFAULT_LZ_MIN} min.` : ''),
      h('p', { class: 'muted' }, speedText(plan.speed))));
}

// Your measured speed (estimate.js): updated once a day from the blocks you finished.
function speedText(sp) {
  if (!sp?.blocks) return 'After your first finished blocks, Lumen compares your real time with the estimate and adjusts the plan to you.';
  const f = sp.global, pct = Math.round(Math.abs(f - 1) * 100);
  const how = pct < 5 ? 'you need about as long as estimated' : f > 1 ? `you take about ${pct} % more time than estimated` : `you need about ${pct} % less time than estimated`;
  return `Measured on ${plural(sp.blocks, 'finished block')}: ${how}. The plan already counts with your own speed.`;
}

/* ---- Settings ---- */
function settingsPanel(s) {
  const error = h('p', { class: 'small plan-warn', id: 'plan-buffer-error', role: 'alert' });
  const buffer = h('input', { class: 'input', id: 'plan-buffer', type: 'number', inputmode: 'numeric', min: 0, max: 60, value: s.bufferDays, 'aria-describedby': 'plan-buffer-error' });
  const days = h('select', { class: 'input', id: 'plan-days' }, [3, 4, 5, 6, 7].map((n) => h('option', { value: n, selected: n === s.studyDays }, `${n} days`)));
  buffer.addEventListener('change', () => {
    const n = Number(buffer.value);
    const bad = buffer.value === '' || !Number.isInteger(n) || n < 0 || n > 60;
    error.textContent = bad ? 'Enter a whole number of days from 0 to 60.' : '';
    buffer.setAttribute('aria-invalid', String(bad));
    if (!bad) apply({ bufferDays: n }, s);
  });
  days.addEventListener('change', () => apply({ studyDays: +days.value }, s));
  return panel('plan-settings', 'Plan settings', { open: false, summary: `${s.studyDays} days a week, done ${plural(s.bufferDays, 'day')} before the exam` },
    h('div', { class: 'plan-set' }, h('label', { for: 'plan-days' }, 'Study days per week'), days,
      h('label', { for: 'plan-buffer' }, 'Days to spare before the exam'), buffer), error,
    h('p', { class: 'small muted plan-note' }, 'The spare days are for trial exams and repetition. ', h('a', { href: setup('dates') }, 'Change the exam dates'), '.'));
}
