// Study plan: what today asks for, whether that is enough for the exam, and what you can change about it.
// The number for today is the one Home and the Mega Story show; how it comes about is folded away below.
import { h, topbar, bar, toast, panel } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { dayKey } from '../core/store.js';
import { loadPlan, examParts, setPlanSettings, fmtMin, DEFAULT_LZ_MIN, MAX_DAY } from '../matura/plan.js';
import { episodeToday } from '../matura/mega.js';
import { render } from '../core/router.js';
import { changeText, dayLeft, dayLine, legBar, plural, setupLink, shortLine } from './mega-parts.js';

const DAY = 864e5;
// Changing a date leads back here; what is missing at the very start goes on in the Mega Story (setupLink).
const setup = (step) => `#/matura/setup?from=plan&step=${step}`;
const longDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
const shortDate = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
const german = (text) => h('span', { lang: 'de' }, text);

export default async function planView(root) {
  root.append(topbar('Study plan', { back: '#/matura' }));
  const { plan, config, activity } = await loadPlan();

  if (!plan.ready) {
    const dates = plan.reason !== 'setup';
    root.append(h('div', { class: 'card stack' },
      h('h2', null, plan.reason === 'past' ? 'Your exam dates have passed' : dates ? 'Your exam date is missing' : 'Choose your subjects first'),
      h('p', { class: 'muted' }, plan.reason === 'past' ? 'Taking a part again? Enter the next date and the plan starts from there.'
        : dates ? 'Lumen counts back from it and tells you what is enough for each day. A rough date is fine.'
        : 'Then Lumen knows what there is to learn.'),
      h('a', { class: 'btn primary block', href: setupLink(plan.reason) }, dates ? 'Enter my exam date' : 'Choose subjects')));
    return;
  }

  const ep = await episodeToday(plan);
  const { total, settings } = plan;
  const parts = plan.parts.filter((p) => plan.subjects.some((s) => s.part === p.part));
  const past = parts.filter((p) => p.over);

  root.append(todayCard(plan, ep, activity));
  if (past.length) root.append(pastCard(past[0]));
  root.append(...examPanels(plan, parts, config.assumed), choices(plan, config), howPanel(plan, ep, total), settingsPanel(settings));
}

/* ---- Today ---- */
function todayCard(plan, ep, activity) {
  const left = dayLeft(ep);
  return h('div', { class: 'card hero stack fade-in' },
    h('h2', null, left > 0 ? 'Today' : 'Done for today'),
    h('div', { class: 'day-status' }, dayLine(ep), legBar(ep)),
    h('p', { class: 'plan-say' }, sentence(plan, ep, activity)), shortLine(plan),
    left > 0 ? h('a', { class: 'btn primary block', href: '#/mega?go=1' }, ep.state === 'new' ? 'Start Mega Story' : 'Continue Mega Story') : null);
}

/** One calm sentence: is it enough, and if not, what gets you there. Never a verdict. */
function sentence(plan, ep, activity) {
  const { pace, total, today } = plan;
  const day = fmtMin(ep.full);
  if (pace.status === 'done') return plan.today.target ? 'Every block you have is finished. Until the exam the time goes into repetition, the weakest things first.'
    : 'Every block you have is finished. The time until the exam is for trial exams and repetition.';
  if (today.restart?.day > 1) return `The days grow back step by step: ${day} is enough for today.`;
  if (today.restart) return `Good to have you back. Everything is already spread over the days you have, and today is an easier start: ${day} is enough.`;
  if (pace.status === 'start' || pace.status === 'restart') {
    const last = [...activity].reverse().find((a) => a.day !== dayKey())?.at; // the last study day before today
    return last && Date.now() - last > 2.5 * DAY ? `Good to have you back. Everything is already spread over the days you have: ${day} is enough for today.`
      : `${day} is enough for today. After a few more study days you also see here how your pace fits.`;
  }
  const change = changeText(plan);
  if (pace.status === 'on-track') return `Your pace fits. ${change}`.trim();
  if (total.short) return `${day} is enough for today. A day never gets longer than ${fmtMin(MAX_DAY)}.`;
  const more = Math.round((total.perDay * plan.settings.studyDays) / 7 - pace.avgPerDay);
  if (more < 5) return `You are close to what the plan needs. ${change}`.trim();
  return `In the last 7 days you studied ${fmtMin(pace.avgPerDay)} a day on average. ${fmtMin(more)} more a day gets you there, or change the plan below.`;
}

function pastCard(part) {
  return h('div', { class: 'card stack' },
    h('h2', null, `${part.part === 1 ? 'First' : 'Second'} part: this date has passed`),
    h('p', { class: 'muted' }, 'If you take this part again, enter the next date and the plan starts from there. If it is done, leave everything as it is.'),
    h('a', { class: 'btn block', href: setup(`part${part.part}`) }, 'Enter the next date'));
}

/* ---- Each exam part with its subjects ---- */
function examPanels(plan, parts, assumed = {}) {
  const same = parts.length === 2 && +parts[0].examDate === +parts[1].examDate;
  return (same ? [parts[0]] : parts).map((part) => {
    const list = plan.subjects.filter((s) => same || s.part === part.part).sort((a, b) => b.urgency - a.urgency);
    const days = Math.round((new Date(part.examDate).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY);
    const spare = plan.settings.bufferDays;
    const title = same ? h('span', null, 'Your exam')
      : h('span', null, part.part === 1 ? 'First part ' : 'Second part ',
        h('span', { class: 'muted plan-gloss' }, '(', german(`${part.part}. Teilprüfung`), ')'));
    const el = panel(`plan-part-${part.part}`, '', { open: false, summary: ' ' },
      h('p', { class: 'small muted' }, days <= 0 ? 'This date has passed.'
        : !part.inBuffer ? `All blocks done by ${shortDate(part.deadline)}. Then ${plural(spare, 'day')} just for trial exams and repetition.`
          : `The last days before the exam: repetition and trial exams now help more than new blocks.`),
      assumed?.[`part${part.part}`] ? h('p', { class: 'small muted' }, 'This date is assumed. ',
        h('a', { href: setup(`part${part.part}`) }, 'Enter the real one'), ' as soon as you know it.') : null,
      list.map((s) => subjectRow(s)));
    el.querySelector('h2').replaceChildren(title);
    if (assumed?.[`part${part.part}`]) title.append(' ', h('span', { class: 'chip' }, 'assumed'));
    el.querySelector('summary .small').textContent = `${longDate(part.examDate)}${days > 0 ? `, ${days === 1 ? 'tomorrow' : `${plural(days, 'day')} to use`}` : ''}`;
    return el;
  });
}

function subjectRow(s) {
  const share = s.st.total ? s.st.mastered / s.st.total : 0;
  const done = s.blocks.length - s.blocksLeft;
  const perDay = s.playMinutes / Math.max(1, s.studyDays);
  return h('a', { class: 'list-row plan-row', href: `#/subject/${s.subject.slot}` }, h('div', { class: 'grow' },
    h('div', { class: 'row spread' }, h('b', { lang: 'de' }, s.subject.name),
      h('span', { class: 'small muted num' }, s.over ? '' : s.playMinutes ? `about ${fmtMin(Math.max(1, perDay))} a day`
        : s.readyLz ? 'can be switched on' : s.gapLz ? 'needs material' : 'done')),
    h('div', { class: 'small muted' }, [
      s.blocks.length ? `${done} of ${plural(s.blocks.length, 'block')} done` : '',
      s.gapLz ? `${s.gapLz} ${s.gapLz === 1 ? 'Lernziel' : 'Lernziele'} without a block` : '',
    ].filter(Boolean).join(' · ')),
    bar(share, share >= 1 ? 'good' : '')), icon('next', 18));
}

/* ---- What makes the days shorter ---- */
// Each choice with its effect in minutes a day, so the date becomes something to decide with.
function choices(plan, config) {
  const { settings, total } = plan;
  if (!total.playMinutes) return '';
  const need = (patch) => examParts(config, { ...settings, ...patch })
    .reduce((sum, p, i) => sum + (p.studyDaysLeft ? plan.parts[i].minutes / p.studyDaysLeft : 0), 0);
  const usual = need({}), base = Math.ceil(total.perDay);
  const option = (label, patch) => {
    const min = Math.min(MAX_DAY, Math.ceil((total.needPerDay * need(patch)) / usual));
    if (!Number.isFinite(min) || Math.abs(min - base) < 2) return null;
    return h('button', { class: 'list-row plan-option', onclick: () => apply(patch, settings) },
      h('span', { class: 'grow' }, h('b', null, label),
        h('span', { class: 'small muted num' }, `about ${fmtMin(min)} a day instead of ${fmtMin(base)}`)), icon('next', 18));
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
  const reserve = !ep.fresh;
  // This week's share of the blocks. The number of all blocks until the exam would only put you off.
  const share = plan.subjects.reduce((n, s) => n + (s.over ? 0 : (s.blocksLeft * Math.min(plan.settings.studyDays, s.studyDays)) / s.studyDays), 0);
  const week = Math.ceil(total.short ? Math.min(share, total.blocksPerWeek) : share); // no more than the days can hold
  return panel('plan-how', 'Where this number comes from', { open: false, summary: week ? `This week’s share: about ${plural(week, 'block')}` : 'Every block is done' },
    h('div', { class: 'stack small' },
      week ? h('p', null, 'This week: about ', h('b', { class: 'num' }, plural(week, 'block')), ' in ', h('b', { class: 'num' }, fmtMin(total.perWeek)),
        `. ${total.short ? '' : 'The same each week, and everything is done in time. '}`,
        `About ${Math.round(plan.rhythm.share * 100)} % of it is repetition${plan.speed.repeat ? ', measured on your last weeks' : ''}.`) : null,
      total.gapLz ? h('p', null, h('b', { class: 'num' }, plural(total.gapLz, 'learning goal')), ' (', german('Lernziele'),
        ') without a block yet. They don’t make your days longer. ',
        total.readyLz ? `For ${total.readyLz} of them ready-made blocks are waiting: switch them on in the subject.` : 'You can add material in those subjects.') : null,
      reserve && week && total.perDay >= MAX_DAY ? h('p', null, `A day is never more than ${fmtMin(MAX_DAY)}, however much is left.`)
        : reserve && week ? h('p', null, `Today’s ${fmtMin(ep.full)} has a reserve of 10 % in it, so a slower day does not matter. `,
        `From one day to the next it changes by 10 % at most, and it is never more than ${fmtMin(MAX_DAY)}.`) : null,
      week && total.learnShare < 1 ? h('p', null, `The blocks that are left need about ${fmtMin(total.perDay * total.learnShare)} of it. The rest goes into repetition that is waiting, so you still know it at the exam.`) : null,
      h('p', { class: 'muted' }, 'The time of a block is estimated from what is in it (reading, questions, exercises) and its difficulty.',
        total.openLz > total.estimatedLz ? ` A learning goal without an estimate counts as ${DEFAULT_LZ_MIN} min.` : ''),
      h('p', { class: 'muted' }, speedText(plan.speed))));
}

// Your measured speed (estimate.js): updated once a day from the blocks you finished.
function speedText(sp) {
  if (!sp?.blocks) return 'After your first finished blocks, Lumen compares your real time with the estimate and adjusts the plan to you.';
  const f = sp.global, pct = Math.round(Math.abs(f - 1) * 100);
  const how = pct < 5 ? 'you need about as long as estimated'
    : f > 1 ? `you take about ${pct} % more time than estimated` : `you need about ${pct} % less time than estimated`;
  return `Measured on ${plural(sp.blocks, 'finished block')}: ${how}. The plan already counts with your own speed.`;
}

/* ---- Settings ---- */
function settingsPanel(s) {
  const error = h('p', { class: 'small plan-warn', id: 'plan-buffer-error', role: 'alert' });
  const buffer = h('input', { class: 'input', id: 'plan-buffer', type: 'number', inputmode: 'numeric', min: 0, max: 60,
    value: s.bufferDays, 'aria-describedby': 'plan-buffer-error' });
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
