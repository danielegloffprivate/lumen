import { h, bar, empty, toast } from '../core/ui.js';
import { getTopics, progressMap, getBlocks, blockPct, blockDone, saveTopic, getActivity } from '../core/store.js';
import { packToTopic } from '../core/schema.js';
import { DEMO_PACK } from '../data/demo.js';
import { DEMO_MATH_PACK } from '../data/demo-math.js';
import { daysUntil } from '../data/matura.js';
import { loadMatura, subjectState, topicBlocks } from '../matura/model.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { episodeToday } from '../matura/mega.js';
import { render } from '../core/router.js';

export async function loadDemo() {
  const { topic, blocks } = packToTopic(DEMO_PACK);
  await saveTopic(topic, blocks);
  toast('Demo topic added', 'good');
  return topic;
}

// Math demo: filed under Mathematik when the Matura is set up, otherwise under "Other topics".
export async function loadMathDemo() {
  const { topic, blocks } = packToTopic(DEMO_MATH_PACK);
  const { config } = await loadMatura();
  if (config.configured) topic.subjectId = 'mathematik';
  else blocks.forEach((b) => { b.lernziele = []; });
  await saveTopic(topic, blocks);
  toast(config.configured ? 'Math demo added to Mathematik' : 'Math demo added', 'good');
  return topic;
}

export default async function home(root) {
  const [topics, prog, activity, { config, subjects }] = await Promise.all([getTopics(), progressMap(), getActivity(), loadMatura()]);
  const examDays = [config.dates?.part1, config.dates?.part2].map(daysUntil).filter((d) => d != null && d >= 0);
  const nextExam = examDays.length ? Math.min(...examDays) : null;

  root.append(h('div', { style: { marginBottom: '1rem' } }, h('h1', null, 'Lumen'), h('div', { class: 'muted small' }, greeting())));

  /* ---- Quick play (link) ---- */
  if (topics.length) {
    root.append(h('a', { class: 'card link', href: '#/quick', style: { padding: '.7rem 1rem' } },
      h('div', { class: 'row', style: { gap: '.6rem' } },
        h('span', { style: { fontSize: '1.2rem' } }, '⚡'),
        h('div', { class: 'grow' }, h('b', null, 'Quick play'), h('span', { class: 'small muted' }, ' · 2-minute minigame')),
        h('span', { class: 'faint' }, '→'))));
  }

  /* ---- Today (study plan) ---- */
  const plan = await computePlan({ config, subjects, prog, activity });
  root.append(await todayCard(plan));

  /* ---- Matura ---- */
  const matura = h('section', null, h('div', { class: 'row spread' },
    h('div', { class: 'section-title', style: { margin: 0 } }, 'Matura'),
    h('a', { class: 'small', href: '#/matura/setup' }, config.configured ? 'Edit subjects' : '')));
  if (config.configured) {
    matura.append(h('a', { class: 'card link', href: '#/matura/setup', style: { marginTop: '.7rem', padding: '.75rem 1rem' } },
      h('div', { class: 'row', style: { gap: '.7rem' } },
        h('span', { style: { fontSize: '1.3rem' } }, '⛰️'),
        nextExam != null
          ? h('div', { class: 'grow' }, h('b', { style: { fontSize: '1.15rem' } }, `${nextExam} days`), h('span', { class: 'muted' }, ' to Matura'))
          : h('div', { class: 'grow' }, h('b', null, 'Set your exam date'), h('div', { class: 'small muted' }, 'The countdown and your study plan need it.')),
        h('span', { class: 'faint' }, '→'))));
  }
  if (!config.configured) {
    matura.append(h('a', { class: 'card link hero', href: '#/matura/setup', style: { marginTop: '.7rem' } },
      h('div', { class: 'row' }, h('div', { class: 'emoji' }, '🎓'),
        h('div', { class: 'grow' }, h('h2', null, 'Set up your Matura'), h('div', { class: 'small muted' }, 'Pick your 12 subjects (Schwerpunkt-, Ergänzungsfach, languages). Lumen loads the official Lernziele for each.')),
        h('span', { class: 'faint' }, '→'))));
  } else {
    // Reuse what the plan already computed; only compute subjects it didn't cover.
    const fromPlan = new Map((plan.subjects || []).map((x) => [x.subject.slot, x.st]));
    const states = await Promise.all(subjects.map((s) => fromPlan.get(s.slot) || subjectState(s, prog).catch(() => null)));
    const all = states.filter(Boolean);
    const tot = all.reduce((s, x) => s + x.total, 0);
    const cov = all.reduce((s, x) => s + x.covered, 0);
    const mas = all.reduce((s, x) => s + x.mastered, 0);
    matura.append(h('div', { class: 'card hero', style: { marginTop: '.7rem' } },
      h('div', { class: 'row spread small' }, h('span', null, 'Lernziele covered by your material'), h('b', null, `${cov} / ${tot}`)),
      h('div', { style: { margin: '.35rem 0 .7rem' } }, bar(tot ? cov / tot : 0)),
      h('div', { class: 'row spread small' }, h('span', null, 'Lernziele mastered'), h('b', null, `${mas} / ${tot}`)),
      h('div', { style: { marginTop: '.35rem' } }, bar(tot ? mas / tot : 0, 'good'))));
    for (const part of [1, 2]) {
      matura.append(h('div', { class: 'small faint', style: { margin: '1rem 0 .4rem' } }, `${part}. Teilprüfung`));
      subjects.forEach((s, k) => {
        if (s.part !== part) return;
        const st = states[k];
        matura.append(h('a', { class: 'card link', href: `#/subject/${s.slot}`, style: { padding: '.8rem 1rem' } },
          h('div', { class: 'row' },
            h('div', { class: 'emoji', style: { fontSize: '1.3rem' } }, s.emoji),
            h('div', { class: 'grow', style: { minWidth: 0 } },
              h('div', { class: 'row spread' }, h('b', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, s.name),
                st ? h('span', { class: `chip ${st.trialUnlocked ? 'good' : ''}` }, st.trialUnlocked ? 'Probeprüfung ✓' : `${st.covered}/${st.total}`) : h('span', { class: 'chip' }, '?')),
              st ? h('div', { style: { marginTop: '.5rem', display: 'grid', gap: '3px' } }, bar(st.coveredPct), bar(st.masteredPct, 'good')) : null))));
      });
    }
    matura.append(h('div', { class: 'row small faint', style: { marginTop: '.6rem', gap: '1rem' } },
      h('span', null, h('span', { style: { color: 'var(--accent)' } }, '▬'), ' covered'),
      h('span', null, h('span', { style: { color: 'var(--good)' } }, '▬'), ' mastered')));
  }
  root.append(matura);

  /* ---- Other topics (not linked to a Matura subject) ---- */
  const others = topics.filter((t) => !t.subjectId);
  const sec = h('section', null, h('div', { class: 'section-title' }, 'Other topics'));
  if (!others.length) {
    sec.append(empty('🧩', 'No other topics', 'Material for a Matura subject goes into that subject. Anything else — a documentary, a book — can live here.',
      h('a', { class: 'btn', href: '#/add' }, '＋ Add material'),
      h('button', { class: 'btn ghost', onclick: async () => { await loadDemo(); render(); } }, 'Try a demo topic'),
      h('button', { class: 'btn ghost', onclick: async () => { await loadMathDemo(); render(); } }, 'Try the math demo')));
  }
  for (const t of others) {
    const blocks = (await topicBlocks(t.id)) || await getBlocks(t.id);
    const pct = blocks.length ? blocks.reduce((s, b) => s + blockPct(prog.get(b.id) || { storyStep: 0 }, b), 0) / blocks.length : 0;
    const complete = blocks.filter((b) => blockDone(prog.get(b.id), b)).length;
    sec.append(h('a', { class: 'card link fade-in', href: `#/topic/${t.id}` },
      h('div', { class: 'row', style: { alignItems: 'flex-start' } },
        h('div', { class: 'emoji' }, t.emoji),
        h('div', { class: 'grow' },
          h('h3', null, t.title),
          h('div', { class: 'small muted', style: { margin: '.2rem 0 .7rem' } }, `${blocks.length} blocks · ${complete} complete`),
          bar(pct, pct >= 1 ? 'good' : '')))));
  }
  root.append(sec);
}

export const PACE = {
  start: { label: 'Getting started', cls: 'accent' },
  'on-track': { label: 'On track', cls: 'good' },
  'slightly-behind': { label: 'A bit behind', cls: 'warn' },
  behind: { label: 'Behind', cls: 'warn' },
  overdue: { label: 'Deadline passed', cls: 'warn' },
  done: { label: 'All done 🎉', cls: 'good' },
};

async function todayCard(plan) {
  if (!plan.ready) {
    return h('section', null, h('a', { class: 'card link', href: '#/matura/setup' },
      h('div', { class: 'row' }, h('div', { class: 'emoji' }, '🗓️'),
        h('div', { class: 'grow' }, h('h3', null, 'Your study plan'),
          h('div', { class: 'small muted' }, plan.reason === 'setup' ? 'Set up your Matura subjects and exam dates — Lumen then tells you exactly how much to do each day.' : 'Enter your exam dates — Lumen then tells you exactly how much to do each day.')),
        h('span', { class: 'faint' }, '→'))));
  }
  const { today, pace } = plan;
  const ep = await episodeToday(plan);
  // One number: what's left of today's Mega Story episode (daily minimum + 10 %, or the 5-minute / bonus size).
  const reached = ep.state === 'complete' || !!ep.bonus;
  const left = reached ? 0 : Math.max(0, ep.state === 'new' ? ep.goal : ep.goal - ep.progress);
  const p = PACE[pace.status] || PACE['on-track'];
  return h('section', null,
    h('div', { class: 'row spread' }, h('div', { class: 'section-title', style: { margin: 0 } }, 'Today'), h('a', { class: 'small', href: '#/plan' }, 'Full plan →')),
    h('div', { class: 'card hero stack', style: { marginTop: '.7rem' } },
      h('div', { class: 'row spread' },
        h('b', null, reached ? 'Today’s goal reached ✓' : `${fmtMin(left)} to go today`),
        h('span', { class: `chip ${p.cls}` }, p.label)),
      bar(reached ? 1 : today.done / Math.max(1, today.done + left), reached ? 'good' : ''),
      h('div', { class: 'small muted' }, `Your daily minimum + 10 % — keeps you on course to finish ${plan.settings.bufferDays} days before your exam`),
      h('a', { class: `btn ${ep.state === 'complete' ? '' : 'primary'} block`, href: '#/mega', style: { minHeight: '54px', fontSize: '1.05rem', marginTop: '.3rem' } },
        ep.state === 'new' ? (ep.bonus ? '▶ Mega Story — bonus episode' : '▶ Start today’s Mega Story episode')
          : ep.state === 'running' ? '▶ Continue Mega Story'
            : '✓ Today’s episode done · bonus?'),
      today.tasks.length ? h('div', { class: 'small faint center' }, 'or pick a step yourself:') : null,
      today.tasks.length ? h('div', { class: 'stack', style: { marginTop: '.3rem' } }, today.tasks.map((t) => h('a', { class: 'row', href: t.href, style: { color: 'inherit', padding: '.55rem .7rem', borderRadius: '12px', background: 'var(--bg-2)', border: '1px solid var(--line)' } },
        h('span', { style: { fontSize: '1.2rem' } }, t.subject.emoji),
        h('div', { class: 'grow', style: { minWidth: 0 } },
          h('div', { style: { fontWeight: 600 } }, t.label),
          h('div', { class: 'small muted', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, `${t.subject.name} · ${t.sub}`)),
        h('span', { class: 'small faint', style: { whiteSpace: 'nowrap' } }, `~${t.min}′`)))) : null,
      reached && today.tasks.length ? h('div', { class: 'small faint' }, 'Anything more today is a bonus.') : null));
}

function greeting() {
  const hr = new Date().getHours();
  return `${hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening'}.`;
}
