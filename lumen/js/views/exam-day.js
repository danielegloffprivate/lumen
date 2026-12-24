// One line on the end of a step in the Mega Story: how much of the day is done and how much is left.
import { h, bar } from '../core/ui.js';
import { progressMap, getActivity } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { episodeToday } from '../matura/mega.js';

/** ready = false: only keeps the place, because the finished step isn't in the study log yet. */
export function dayLeft(ready = true) {
  const el = h('div', { class: 'exam-day', role: 'status' });
  if (ready) {
    (async () => {
      const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
      const plan = await computePlan({ config, subjects, prog, activity });
      if (!plan.ready) return;
      const ep = await episodeToday(plan);
      if (ep.state === 'new') return;
      const total = ep.total ?? ep.goal, left = ep.left ?? Math.max(0, ep.goal - ep.progress), leg = ep.leg;
      const day = ep.mini && ep.full ? Math.max(0, ep.full - (total - left)) : left; // on a short day the whole day stays in view
      el.append(bar(total ? 1 - left / total : 1), h('div', { class: 'row spread small' },
        h('b', null, day > 0 ? `${fmtMin(day)} left today` : 'Everything for today is done'),
        leg?.of > 1 && left > 0 ? h('span', { class: 'muted' }, `Leg ${leg.n} of ${leg.of}`) : null));
    })().catch(() => {});
  }
  return el;
}
