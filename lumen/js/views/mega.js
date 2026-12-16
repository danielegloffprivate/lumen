// Mega Story hub: today's episode (enough for the day), its next step (chosen for you), and the map.
// Around the steps: a warm-up at the start, memory echoes between steps, a cliffhanger at the end.
import { h, topbar, bar, rich, toast } from '../core/ui.js';
import { progressMap, getActivity, dayKey } from '../core/store.js';
import { loadMatura } from '../matura/model.js';
import { nextStep, startStep, beginEpisode, episodeToday, regionOf, getMega, shrinkEpisode, patchEpisode, saveCliff, cliffhanger, pendingChronicle, markTold, MINI_EPISODE, deferBlock, DEFER_DAYS } from '../matura/mega.js';
import { chartStale, getCourses, courseStale } from '../matura/course.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { daysUntil } from '../data/matura.js';
import { dueEchoes, warmupItems, countDue } from '../core/memory.js';
import { echoRound } from './echo.js';

const KIND = {
  story: '📖', continue: '📖', exam: '🛡️', secure: '✏️', review: '🔁', material: '🗺️', explain: '🗣️', oral: '🎙️',
};
const ECHOES_PER_BREAK = 3;
// Element.append() would print a left-out part (null) as the text "null".
const append = (el, ...parts) => el.append(...parts.filter((x) => x != null && x !== false));

export default async function megaView(root) {
  root.append(topbar('Mega Story', { back: '#/' }));
  const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
  const ctx = { config, subjects, prog, activity };
  const skip = [];
  const stage = h('div', null, h('div', { class: 'card row', style: { gap: '.7rem' } }, h('span', { class: 'spinner' }), 'Planning your episode…'));
  root.append(stage);
  let plan = await computePlan(ctx);
  let busy = false; // a warm-up / echo round is on screen: don't repaint under the learner's feet

  // Which region a block belongs to (for echo flavour text).
  const regionByTopic = new Map();
  if (plan.ready) plan.subjects.forEach((s) => s.st.topics.forEach((t) => regionByTopic.set(t.id, regionOf(s.subject))));

  const launch = async (step) => {
    await startStep(step);
    location.hash = step.href.slice(1);
  };

  // Start of the day: begin the episode, then a 60-second warm-up on last time (or due echoes), then the first step.
  async function start(step, ep, { mini = false } = {}) {
    await beginEpisode(ep, plan, { mini });
    const w = await warmupItems(3);
    let items = w.items;
    const fromYesterday = items.length > 0;
    if (!items.length) items = await dueEchoes({ limit: 3 });
    if (!items.length) return launch(step);
    const yesterday = dayKey(new Date(Date.now() - 864e5));
    const when = w.day === yesterday ? 'yesterday' : 'last time';
    window.scrollTo({ top: 0 });
    busy = true;
    echoRound(stage, items, {
      icon: '🌅', title: 'Warm-up',
      intro: `${fromYesterday ? `Before you go on — 60 seconds: what do you still remember from ${when}?` : 'Before you go on — 60 seconds: a few echoes from earlier.'} No peeking: recalling it is what makes it stick.`,
      doneLabel: `Start Episode ${ep.n} →`,
      onDone: () => launch(step),
      onSkip: () => launch(step),
    });
  }

  // Between steps: up to 3 memory echoes that are due, then the next step.
  async function echoBreak(ep) {
    const items = await dueEchoes({ limit: ep.mini ? 2 : ECHOES_PER_BREAK });
    if (!items.length) { await patchEpisode({ echoAt: ep.steps }); return false; }
    const region = regionByTopic.get(items[0].lb.topicId) || 'the expedition';
    window.scrollTo({ top: 0 });
    busy = true;
    echoRound(stage, items, {
      icon: '🔔', title: 'Echoes',
      intro: `On your way, a voice echoes from the ${region}… something you learned before is fading. Catch it before it’s gone.`,
      doneLabel: 'On to the next step →',
      onDone: async () => { await patchEpisode({ echoAt: ep.steps }); paint(); },
      onSkip: async () => { await patchEpisode({ echoAt: ep.steps }); paint(); },
    });
    return true;
  }

  async function paint() {
    busy = false;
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
    const [ep, mega] = await Promise.all([episodeToday(plan), getMega()]);
    // Back from a step: echoes first.
    if (ep.state === 'running' && ep.steps > (ep.echoAt || 0) && await echoBreak(ep)) return;

    const prefer = ep.state === 'new' && mega.cliff && mega.cliff.date !== dayKey() ? mega.cliff.slot : null;
    const { episode: step } = await nextStep(ctx, { skip, plan, mini: ep.mini, prefer });
    const { episode: miniStep } = ep.state === 'new' ? await nextStep(ctx, { skip, plan, mini: true, prefer }) : { episode: null };
    const due = await countDue();

    const days = [config.dates?.part1, config.dates?.part2].map(daysUntil).filter((d) => d != null && d >= 0);
    const summit = days.length ? Math.min(...days) : null;
    stage.append(h('div', { class: 'row spread', style: { marginBottom: '.8rem' } },
      h('b', null, '⛰️ The Matura Expedition'), summit != null ? h('span', { class: 'chip accent' }, `${summit} days to the summit`) : null));

    // ---- Today's episode ----
    const pct = ep.goal ? Math.min(1, ep.progress / ep.goal) : 0;
    const card = h('div', { class: 'card hero stack fade-in' },
      h('div', { class: 'row spread' },
        h('div', { class: 'section-title', style: { margin: 0 } }, ep.bonus ? `Episode ${ep.n} · bonus` : ep.mini ? `Episode ${ep.n} · 5-minute` : `Episode ${ep.n}`),
        h('span', { class: 'chip' }, ep.state === 'complete' ? 'Done ✓' : `${fmtMin(ep.state === 'new' ? ep.goal : Math.max(0, ep.goal - ep.progress))} ${ep.state === 'new' ? '' : 'left'}`.trim())));

    if (ep.state === 'complete') {
      // The cliffhanger: what's waiting tomorrow (saved, and recalled at the start of the next episode).
      const cliff = step ? await saveCliff(cliffhanger(step)) : null;
      append(card,
        h('div', { class: 'center', style: { fontSize: '2.4rem' } }, '🎉'),
        h('h2', { class: 'center' }, 'Episode complete'),
        h('p', { class: 'center muted' }, ep.bonus ? 'Bonus done — great extra effort.' : ep.mini ? `5 minutes on a hard day still counts — your streak is safe.` : `You’ve done enough for today (${fmtMin(ep.progress)} in ${ep.steps} step${ep.steps === 1 ? '' : 's'}). Your plan stays on course.`),
        bar(1, 'good'),
        cliff ? h('div', { class: 'stack', style: { marginTop: '.6rem' } },
          h('div', { class: 'section-title', style: { margin: 0 } }, 'To be continued…'),
          h('p', { class: 'narration cliff', style: { margin: 0 } }, rich(cliff.text))) : null);
    } else if (ep.state === 'new') {
      const prev = mega.cliff && mega.cliff.date !== dayKey() ? mega.cliff.text : '';
      append(card,
        prev ? h('div', { class: 'stack', style: { gap: '.3rem' } },
          h('div', { class: 'small faint' }, 'Previously on the expedition…'),
          h('p', { class: 'narration cliff', style: { margin: 0 } }, rich(prev))) : null,
        h('div', { class: 'small muted' }, ep.bonus ? 'You already reached today’s goal — this is an optional bonus episode.' : `≈ ${fmtMin(ep.goal)} today: today’s minimum from your study plan + 10 % (the plan is re-estimated every morning from your speed on finished blocks). It starts with a 60-second warm-up. Play until the bar is full — then you’ve done enough for today.`),
        bar(0));
    } else {
      card.append(
        h('div', { class: 'small muted' }, `${fmtMin(ep.progress)} of ${fmtMin(ep.goal)} · step ${ep.steps + 1}`),
        bar(pct));
    }

    // Chronicle: a block you just mastered inks in a piece of Mira's map.
    const chron = await pendingChronicle(prog, blocksById());
    if (chron) {
      card.append(h('div', { class: 'stack', style: { gap: '.3rem', marginTop: '.4rem' } },
        h('div', { class: 'small faint' }, `📜 Chronicle · ${chron.block.emoji} ${chron.block.title} mastered`),
        h('p', { class: 'narration cliff', style: { margin: 0 } }, rich(chron.text))));
      markTold(chron.id);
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
        h('button', { class: `btn ${ep.state === 'complete' ? '' : 'primary'} block`, style: { minHeight: '56px', fontSize: '1.05rem' }, onclick: () => (ep.state === 'new' ? start(step, ep) : launch(step)) },
          ep.state === 'new' ? '▶ Start today’s episode' : ep.state === 'complete' ? '＋ Bonus step' : '▶ Continue'),
        ep.state === 'new' && !ep.bonus && miniStep ? h('button', { class: 'btn block', onclick: () => start(miniStep, ep, { mini: true }) }, `🌧️ Low-energy day? ${MINI_EPISODE}-minute episode`) : null,
        ep.state === 'running' && !ep.mini && !ep.bonus && ep.goal > MINI_EPISODE ? h('button', { class: 'btn ghost block small', onclick: async () => { await shrinkEpisode(); render(); } }, `🌧️ Running out of energy? Shrink today to ${MINI_EPISODE} minutes`) : null,
        h('button', { class: 'btn ghost block', onclick: () => { skip.push(step.subject.slot); paint(); } }, 'Not now — another subject'),
        // Stuck on a block (an exam that won't pass, a trainer streak that won't come)? Park it; it comes back later.
        step.block && ['story', 'continue', 'exam', 'secure'].includes(step.kind) ? h('button', { class: 'btn ghost block small', onclick: async () => {
          await deferBlock(step.block.id);
          plan = await computePlan(ctx);
          toast(`“${step.block.title}” is parked for ${DEFER_DAYS} days — ${step.subject.name} goes on with the next block.`);
          paint();
        } }, `⏭️ Stuck? Skip this block for ${DEFER_DAYS} days`) : null));
    } else {
      card.append(h('div', { class: 'stack', style: { marginTop: '.4rem' } },
        h('p', null, skip.length ? 'No other subject has something ready right now.' : 'Every region is still uncharted — add material to a subject to start the expedition.'),
        skip.length ? h('button', { class: 'btn', onclick: () => { skip.length = 0; paint(); } }, 'Show the suggestion again') : h('a', { class: 'btn primary', href: '#/' }, 'Go to your subjects')));
    }
    stage.append(card);

    if (due && ep.state !== 'new') {
      stage.append(h('div', { class: 'small faint center', style: { marginTop: '.6rem' } }, `🔔 ${due} memory echo${due === 1 ? '' : 'es'} due — they pop up between steps.`));
    }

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
      h('p', { class: 'small faint', style: { marginTop: '.8rem' } }, 'One episode a day is enough: it lasts until you’ve done today’s minimum from your study plan plus a little extra. Lumen picks every step — the most urgent subject first; inside a subject the easiest block first, never before the blocks it builds on; rarely the same subject twice in a row, every third step a quick review (each review doubles the gap until the next), now and then “Teach it back”, an oral exam question or a step to fill a gap. Stuck on a block? Skip it for a few days. Each episode starts with a 60-second warm-up; between steps, single questions you’re about to forget come back as echoes.')));
  }

  const render = () => paint();
  function blocksById() {
    const m = new Map();
    if (plan.ready) plan.subjects.forEach((s) => s.st.blocks.forEach((b) => m.set(b.id, b)));
    return m;
  }
  await paint();

  // Quietly chart subjects whose learning order / story isn't known yet (one Claude call each), then refresh.
  if (plan.ready) {
    const courses = await getCourses();
    const entries = plan.subjects.map((s) => ({ subject: s.subject, region: regionOf(s.subject), topics: s.st.topics, blocks: s.st.blocks }));
    if (entries.some((e) => courseStale(courses[e.subject.slot], e.blocks))) {
      const n = await chartStale(entries, courses);
      if (n && root.isConnected) {
        plan = await computePlan(ctx);
        toast(`🗺️ Mira charted ${n === 1 ? 'a region' : `${n} regions`}: easiest first, building step by step.`, 'good');
        if (!busy) await paint();
      }
    }
  }
}
