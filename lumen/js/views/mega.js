// Mega Story: no hub, no choices. This screen only works out what comes next and opens it.
//   from the home button (?go=1)  → the step you left halfway, else the next step — straight away;
//   back from a finished step     → memory echoes that are due, then the next step, until the episode is done.
import { h, topbar, rich, toast, bar } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { progressMap, getActivity, dayKey, setAiMaster } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { nextStep, startStep, beginEpisode, episodeToday, regionOf, getMega, patchEpisode, saveCliff, cliffhanger, pendingChronicle, markTold, openStep, deferBlock, DEFER_DAYS } from '../matura/mega.js';
import { chartStale, getCourses, courseStale } from '../matura/course.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { readyFor, ensureAllReady, onReady, readyState } from '../matura/readymade.js';
import { dueEchoes, warmupItems } from '../core/memory.js';
import { query, go } from '../core/router.js';
import { echoRound } from './echo.js';

/** "Stuck?" on a failed exam or trainer round: park the block for a few days and go on. */
export const skipButton = (lb) => h('button', { class: 'btn ghost block', onclick: async () => {
  await deferBlock(lb.id);
  toast(`“${lb.title}” comes back in ${DEFER_DAYS} days`);
  go('/mega');
} }, `Skip this block for ${DEFER_DAYS} days`);

export default async function megaView(root) {
  const straight = query().get('go') === '1';
  const stage = h('div', null, h('div', { class: 'opening', role: 'status', 'aria-label': 'Opening your episode' }, [100, 92, 97, 60].map((w) => h('i', { class: 'skeleton line', style: { width: `${w}%` } }))));
  root.append(stage);
  const alive = () => root.isConnected;
  // Replaces this screen in the history, so "back" leads home and not into a loop.
  const open = (href, lead) => {
    if (!alive()) return;
    try { sessionStorage.setItem('lumen-lead', lead || ''); } catch { /* storage blocked */ }
    location.replace(href);
  };

  const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
  const ctx = { config, subjects, prog, activity };
  const plan = await computePlan(ctx);
  if (!alive()) return;
  if (!plan.ready) {
    return message(stage, 'Before the expedition starts', plan.reason === 'setup'
      ? 'Choose your Matura subjects. Each one becomes a region of the story.'
      : 'Enter your exam dates. Lumen plans each day’s episode back from them.',
    h('a', { class: 'btn primary block', href: '#/matura/setup' }, plan.reason === 'setup' ? 'Choose subjects' : 'Enter exam dates'));
  }
  chart(plan);

  if (straight) {
    const left = await openStep();
    if (left) return open(left.href, left.lead);
  }
  const [ep, mega] = await Promise.all([episodeToday(plan), getMega()]);
  const blocks = new Map(plan.subjects.flatMap((s) => s.st.blocks.map((b) => [b.id, b])));

  if (!straight && ep.state === 'complete') return complete(ep);
  if (!straight && ep.state === 'running' && ep.steps > (ep.echoAt || 0) && await echoBreak()) return;
  return advance();

  async function findStep() {
    const prefer = ep.state === 'new' && mega.cliff && mega.cliff.date !== dayKey() ? mega.cliff.slot : null;
    return (await nextStep(ctx, { plan, mini: ep.mini, prefer, material: false })).episode;
  }

  async function advance() {
    const step = await findStep();
    if (!alive()) return;
    if (!step) return nothingReady();
    if (ep.state === 'new') await beginEpisode(ep, plan);
    // A block you just mastered: its last lines come first, then the way into the next one.
    const told = await pendingChronicle(prog, blocks);
    if (told) await markTold(told.id);
    await startStep(step);
    open(step.href, [told?.text, step.intro].filter(Boolean).join(' '));
  }

  // Between steps: after the first one, what you still know from last time; later, questions that are due.
  async function echoBreak() {
    const ask = plan.rhythm.echoes;
    if (!ask) return false;
    const only = new Set(blocks.keys());
    let items = ep.steps === 1 ? (await warmupItems(ep.mini ? Math.min(3, ask) : ask, only)).items : [];
    const lastTime = items.length > 0;
    if (!items.length) items = await dueEchoes({ limit: ep.mini ? Math.min(2, ask) : ask, only });
    await patchEpisode({ echoAt: ep.steps });
    if (!items.length || !alive()) return false;
    const topic = plan.subjects.find((s) => s.st.topics.some((t) => t.id === items[0].lb.topicId));
    echoRound(stage, items, {
      title: 'Echoes',
      intro: lastTime ? 'A minute by the fire. What do you still remember from last time?'
        : `A voice echoes from the ${topic ? regionOf(topic.subject) : 'valley'}. Something you learned is fading. Catch it.`,
      doneLabel: 'Continue',
      onDone: advance,
      onSkip: advance,
    });
    return true;
  }

  async function complete() {
    const step = await findStep();
    const cliff = step ? await saveCliff(cliffhanger({ ...step, n: ep.n })) : null;
    const told = await pendingChronicle(prog, blocks);
    if (told) await markTold(told.id);
    if (!alive()) return;
    stage.replaceChildren(h('div', { class: 'stack fade-in finale' },
      h('h1', null, `Episode ${ep.n} complete`),
      h('p', { class: 'muted' }, `${fmtMin(ep.progress)} today. That is enough to stay on course.`),
      bar(1),
      told ? h('p', { class: 'narration' }, rich(told.text)) : null,
      cliff ? h('p', { class: 'narration lead' }, rich(cliff.text)) : null,
      // An unfinished story starts again tomorrow, so finishing it is the first choice.
      step?.left ? [
        h('button', { class: 'btn primary block', onclick: advance }, `Finish the story: ${step.left.scenes} scene${step.left.scenes === 1 ? '' : 's'}, about ${fmtMin(step.left.min)}`),
        h('a', { class: 'btn ghost block', href: '#/' }, 'Stop and start it again tomorrow'),
      ] : [
        h('a', { class: 'btn primary block', href: '#/' }, 'Done for today'),
        step ? h('button', { class: 'btn ghost block', onclick: advance }, 'One more step') : null,
      ]));
  }

  async function nothingReady() {
    const ready = [];
    for (const s of plan.subjects) if (s.openLz && (await readyFor(s.subject)).size) ready.push(s.subject);
    if (!alive()) return;
    message(stage, 'The map is still blank', ready.length
      ? `There is no material to play yet. Lumen has ready-made blocks for ${ready.length} of your subjects, free of charge.`
      : 'There is no material to play right now. Add some for one of your Matura subjects.',
    ready.length ? h('button', { class: 'btn primary block', onclick: async (e) => {
      e.currentTarget.disabled = true;
      const btn = e.currentTarget; // the button turns into the progress bar
      const fill = h('i');
      const text = h('span', { class: 'num' }, 'Loading blocks…');
      btn.classList.add('progress');
      btn.replaceChildren(fill, text);
      const off = onReady(() => {
        const all = ready.map((s) => readyState(s.slot)).filter(Boolean);
        const total = all.reduce((n, s) => n + s.total, 0), done = all.reduce((n, s) => n + s.done, 0);
        if (total) { fill.style.transform = `scaleX(${done / total})`; text.textContent = `${done} of ${total} blocks`; }
      });
      for (const s of ready) await setAiMaster(s.slot, true);
      try { await ensureAllReady(); } finally { off(); }
      if (alive()) go(`/mega?go=1&t=${Date.now()}`);
    } }, 'Use the ready-made blocks') : null,
    h('a', { class: `btn block ${ready.length ? '' : 'primary'}`, href: '#/matura' }, 'Open my subjects'));
  }
}

function message(stage, title, text, ...actions) {
  stage.replaceChildren(topbar('Mega Story'), h('div', { class: 'stack fade-in finale' }, h('span', { class: 'faint' }, icon('matura', 32)), h('h1', null, title), h('p', { class: 'muted' }, text), actions));
}

// Quietly chart subjects whose learning order / story isn't known yet (one Claude call each).
async function chart(plan) {
  try {
    const courses = await getCourses();
    const entries = plan.subjects.map((s) => ({ subject: s.subject, region: regionOf(s.subject), topics: s.st.topics, blocks: s.st.blocks }));
    if (entries.some((e) => courseStale(courses[e.subject.slot], e.blocks))) await chartStale(entries, courses);
  } catch (e) { console.warn('Course map:', e); }
}
