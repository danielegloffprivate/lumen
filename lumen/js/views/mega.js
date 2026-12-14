// Mega Story hub: the next episode (chosen for you) and the expedition map.
import { h, topbar, bar, rich } from '../core/ui.js';
import { progressMap, getActivity } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { nextEpisode, startEpisode, regionOf, getMega } from '../matura/mega.js';
import { fmtMin } from '../matura/plan.js';
import { daysUntil } from '../data/matura.js';

const KIND = {
  story: { icon: '📖', name: 'Story' }, continue: { icon: '📖', name: 'Story' }, exam: { icon: '🛡️', name: 'Trial of the guardians' }, secure: { icon: '✏️', name: 'Exercises' },
  review: { icon: '🔁', name: 'Review' }, material: { icon: '🗺️', name: 'Uncharted land' },
};

export default async function megaView(root) {
  root.append(topbar('Mega Story', { back: '#/' }));
  const [{ config, subjects }, prog, activity, mega] = await Promise.all([loadMatura(), progressMap(), getActivity(), getMega()]);
  const ctx = { config, subjects, prog, activity };
  const skip = [];
  const stage = h('div', null, h('div', { class: 'card row', style: { gap: '.7rem' } }, h('span', { class: 'spinner' }), 'Planning your next episode…'));
  root.append(stage);

  async function paint() {
    const { plan, episode } = await nextEpisode(ctx, { skip });
    stage.replaceChildren();
    if (!plan.ready) {
      stage.append(h('div', { class: 'card stack' },
        h('h2', null, 'The Matura Expedition'),
        h('p', { class: 'muted' }, plan.reason === 'setup'
          ? 'Set up your Matura subjects first — each one becomes a region of the expedition.'
          : 'Enter your exam date(s) — the exam is the summit, and the route is planned back from it.'),
        h('a', { class: 'btn primary', href: '#/matura/setup' }, 'Open Matura setup')));
      return;
    }

    const days = [config.dates?.part1, config.dates?.part2].map(daysUntil).filter((d) => d != null && d >= 0);
    const summit = days.length ? Math.min(...days) : null;
    const t = plan.today;
    stage.append(h('div', { class: 'card stack fade-in' },
      h('div', { class: 'row spread' }, h('b', null, '⛰️ The Matura Expedition'), summit != null ? h('span', { class: 'chip accent' }, `${summit} days to the summit`) : null),
      h('div', { class: 'small muted' }, `Episode ${mega.episode + 1} · today ${fmtMin(t.done)} of ${fmtMin(t.target)}`),
      bar(t.target ? t.done / t.target : 1, t.done >= t.target ? 'good' : '')));

    if (!episode) {
      stage.append(h('div', { class: 'card stack', style: { marginTop: '.8rem' } },
        h('p', null, skip.length ? 'No other subject has something ready right now.' : 'Every region is still uncharted — add material to a subject to start the expedition.'),
        skip.length ? h('button', { class: 'btn', onclick: () => { skip.length = 0; paint(); } }, 'Show the suggestion again') : h('a', { class: 'btn primary', href: '#/' }, 'Go to your subjects')));
    } else {
      const k = KIND[episode.kind] || KIND.story;
      stage.append(h('div', { class: 'card hero stack fade-in', style: { marginTop: '.8rem' } },
        h('div', { class: 'row spread' }, h('div', { class: 'section-title', style: { margin: 0 } }, `Episode ${episode.n}`), h('span', { class: 'chip' }, `~${episode.min}′`)),
        h('div', { class: 'row', style: { gap: '.7rem' } },
          h('div', { style: { fontSize: '2.2rem', lineHeight: 1 } }, episode.subject.emoji),
          h('div', null, h('h2', null, episode.region), h('div', { class: 'small muted' }, episode.subject.name))),
        h('p', { class: 'narration', style: { margin: '.2rem 0' } }, rich(episode.intro)),
        h('div', { class: 'small' }, `${k.icon} ${episode.label}`),
        h('button', { class: 'btn primary block', style: { minHeight: '56px', fontSize: '1.05rem' }, onclick: async () => {
          await startEpisode(episode);
          location.hash = episode.href.slice(1);
        } }, '▶ Start episode'),
        h('button', { class: 'btn ghost block', onclick: () => { skip.push(episode.subject.slot); paint(); } }, 'Not now — another subject')));
    }

    // The map: every region with its progress.
    const map = h('div', { class: 'grid', style: { gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' } });
    for (const s of plan.subjects) {
      const covered = s.st.total ? s.st.covered / s.st.total : 0;
      const mastered = s.st.total ? s.st.mastered / s.st.total : 0;
      const here = episode && s.subject.slot === episode.subject.slot;
      map.append(h('a', { class: 'tile', href: `#/subject/${s.subject.slot}`, style: { minHeight: 'auto', borderColor: here ? 'var(--accent)' : null } },
        h('div', { class: 'row', style: { gap: '.4rem' } }, h('span', null, s.subject.emoji), h('span', { class: 'small', style: { fontWeight: 600 } }, regionOf(s.subject))),
        h('span', { class: 'td' }, `${s.subject.name} · ${Math.round(mastered * 100)}% conquered`),
        h('div', { style: { display: 'grid', gap: '3px', marginTop: '.2rem' } }, bar(covered), bar(mastered, 'good'))));
    }
    stage.append(h('section', null, h('div', { class: 'section-title' }, 'Expedition map'), map,
      h('p', { class: 'small faint', style: { marginTop: '.8rem' } }, 'Lumen picks every episode for you: the most urgent subject in your study plan first, never the same subject twice in a row, and every third episode a quick review of something you finished a while ago.')));
  }

  await paint();
}
