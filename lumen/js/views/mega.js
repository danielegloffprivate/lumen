// Mega Story hub: today's episode (enough for the day), its next step (chosen for you), and the map.
import { h, topbar, bar, rich } from '../core/ui.js';
import { progressMap, getActivity } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { nextStep, startStep, beginEpisode, episodeToday, regionOf } from '../matura/mega.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { daysUntil } from '../data/matura.js';

const KIND = {
  story: '📖', continue: '📖', exam: '🛡️', secure: '✏️', review: '🔁', material: '🗺️',
};

export default async function megaView(root) {
  root.append(topbar('Mega Story', { back: '#/' }));
  const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
  const ctx = { config, subjects, prog, activity };
  const skip = [];
  const stage = h('div', null, h('div', { class: 'card row', style: { gap: '.7rem' } }, h('span', { class: 'spinner' }), 'Planning your episode…'));
  root.append(stage);
  const plan = await computePlan(ctx);

  async function go(step, ep) {
    if (ep.state === 'new') await beginEpisode(ep, plan);
    await startStep(step);
    location.hash = step.href.slice(1);
  }

  async function paint() {
    stage.replaceChildren();
    if (!plan.ready) {
      stage.append(h('div', { class: 'card stack' },
        h('h2', null, 'The Matura Expedition'),
        h('p', { class: 'muted' }, plan.reason === 'setup'
          ? 'Set up your Matura subjects first — each one becomes a region of the expedition.'
          : 'Enter your exam date(s) — the exam is the summit, and each day’s episode is planned back from it.'),
        h('a', { class: 'btn primary', href: '#/matura/setup' }, 'Open Matura setup')));
      return;
    }
    const ep = await episodeToday(plan);
    const { episode: step } = await nextStep(ctx, { skip, plan });

    const days = [config.dates?.part1, config.dates?.part2].map(daysUntil).filter((d) => d != null && d >= 0);
    const summit = days.length ? Math.min(...days) : null;
    stage.append(h('div', { class: 'row spread', style: { marginBottom: '.8rem' } },
      h('b', null, '⛰️ The Matura Expedition'), summit != null ? h('span', { class: 'chip accent' }, `${summit} days to the summit`) : null));

    // ---- Today's episode ----
    const pct = ep.goal ? Math.min(1, ep.progress / ep.goal) : 0;
    const card = h('div', { class: 'card hero stack fade-in' },
      h('div', { class: 'row spread' },
        h('div', { class: 'section-title', style: { margin: 0 } }, ep.bonus ? `Episode ${ep.n} · bonus` : `Episode ${ep.n}`),
        h('span', { class: 'chip' }, ep.state === 'complete' ? 'Done ✓' : `${fmtMin(ep.state === 'new' ? ep.goal : Math.max(0, ep.goal - ep.progress))} ${ep.state === 'new' ? '' : 'left'}`.trim())));

    if (ep.state === 'complete') {
      card.append(
        h('div', { class: 'center', style: { fontSize: '2.4rem' } }, '🎉'),
        h('h2', { class: 'center' }, 'Episode complete'),
        h('p', { class: 'center muted' }, ep.bonus ? 'Bonus done — great extra effort.' : `You’ve done enough for today (${fmtMin(ep.progress)} in ${ep.steps} step${ep.steps === 1 ? '' : 's'}). Your plan stays on course.`),
        bar(1, 'good'));
    } else {
      card.append(
        h('div', { class: 'small muted' }, ep.state === 'new'
          ? (ep.bonus ? 'You already reached today’s goal — this is an optional bonus episode.' : `≈ ${fmtMin(ep.goal)} today: today’s minimum from your study plan plus a little extra. Play until the bar is full — then you’ve done enough for today.`)
          : `${fmtMin(ep.progress)} of ${fmtMin(ep.goal)} · step ${ep.steps + 1}`),
        bar(pct));
    }

    if (step) {
      const k = KIND[step.kind] || '📖';
      card.append(h('div', { class: 'stack', style: { marginTop: '.4rem', paddingTop: '.8rem', borderTop: '1px solid var(--line)' } },
        h('div', { class: 'row spread' }, h('div', { class: 'small faint' }, ep.state === 'complete' ? 'Bonus step' : ep.state === 'new' ? 'First step' : 'Next step'), h('span', { class: 'small faint' }, `~${step.min}′`)),
        h('div', { class: 'row', style: { gap: '.7rem' } },
          h('div', { style: { fontSize: '2rem', lineHeight: 1 } }, step.subject.emoji),
          h('div', null, h('h2', null, step.region), h('div', { class: 'small muted' }, step.subject.name))),
        h('p', { class: 'narration', style: { margin: '.2rem 0' } }, rich(step.intro)),
        h('div', { class: 'small' }, `${k} ${step.label}`),
        h('button', { class: `btn ${ep.state === 'complete' ? '' : 'primary'} block`, style: { minHeight: '56px', fontSize: '1.05rem' }, onclick: () => go(step, ep) },
          ep.state === 'new' ? '▶ Start today’s episode' : ep.state === 'complete' ? '＋ Bonus step' : '▶ Continue'),
        h('button', { class: 'btn ghost block', onclick: () => { skip.push(step.subject.slot); paint(); } }, 'Not now — another subject')));
    } else {
      card.append(h('div', { class: 'stack', style: { marginTop: '.4rem' } },
        h('p', null, skip.length ? 'No other subject has something ready right now.' : 'Every region is still uncharted — add material to a subject to start the expedition.'),
        skip.length ? h('button', { class: 'btn', onclick: () => { skip.length = 0; paint(); } }, 'Show the suggestion again') : h('a', { class: 'btn primary', href: '#/' }, 'Go to your subjects')));
    }
    stage.append(card);

    // ---- Map ----
    const map = h('div', { class: 'grid', style: { gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' } });
    for (const s of plan.subjects) {
      const covered = s.st.total ? s.st.covered / s.st.total : 0;
      const mastered = s.st.total ? s.st.mastered / s.st.total : 0;
      const here = step && s.subject.slot === step.subject.slot;
      map.append(h('a', { class: 'tile', href: `#/subject/${s.subject.slot}`, style: { minHeight: 'auto', borderColor: here ? 'var(--accent)' : null } },
        h('div', { class: 'row', style: { gap: '.4rem' } }, h('span', null, s.subject.emoji), h('span', { class: 'small', style: { fontWeight: 600 } }, regionOf(s.subject))),
        h('span', { class: 'td' }, `${s.subject.name} · ${Math.round(mastered * 100)}% conquered`),
        h('div', { style: { display: 'grid', gap: '3px', marginTop: '.2rem' } }, bar(covered), bar(mastered, 'good'))));
    }
    stage.append(h('section', null, h('div', { class: 'section-title' }, 'Expedition map'), map,
      h('p', { class: 'small faint', style: { marginTop: '.8rem' } }, 'One episode a day is enough: it lasts until you’ve done today’s minimum from your study plan plus a little extra. Lumen picks every step — the most urgent subject first, never the same subject twice in a row, and every third step a quick review.')));
  }

  await paint();
}
