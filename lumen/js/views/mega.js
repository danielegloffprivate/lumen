// Mega Story: no hub, no choices. This screen works out what comes next, and shows the day between two steps.
//   from the home button (?go=1)     → the round or step you left halfway, else the next step, straight away
//   "Only 5 minutes today" (&mini=1) → the same, but the day is done after about 5 minutes
//   back from a finished step        → what you did, the leg, the total left today, and one button that goes on
//   at the end of a leg              → a finish with an offered break; at the end of the day a finish that doesn't push on
import { h, topbar, rich, toast } from '../core/ui.js';
import { progressMap, getActivity, getAiSources, setAiMaster, dayKey } from '../core/store.js';
import { loadMatura, subjectBlocks } from '../matura/model.js';
import {
  nextStep, startStep, beginEpisode, episodeToday, regionOf, getMega, patchEpisode, saveCliff, cliffhanger, pendingChronicle, markTold,
  openStep, deferBlock, undoDefer, shrinkEpisode, growEpisode, DEFER_DAYS,
} from '../matura/mega.js';
import { chartStale, getCourses, courseStale } from '../matura/course.js';
import { computePlan, fmtMin } from '../matura/plan.js';
import { readyFor, ensureAllReady, onReady, readyState } from '../matura/readymade.js';
import { dueEchoes, warmupItems } from '../core/memory.js';
import { query, go } from '../core/router.js';
import { echoRound, savedRound } from './echo.js';
import { describe, stepLine, lessonTitle, dayLine, legBar, legDone, facts, factList, focusHeading, plural, setupLink } from './mega-parts.js';

/** "Stuck?" on a failed exam or trainer round: park the block for a few days and go on. */
export const skipButton = (lb) => h('button', { class: 'btn ghost block', onclick: async () => {
  await deferBlock(lb.id);
  go('/mega');
  toast(`“${lb.title}” comes back in ${DEFER_DAYS} days`, '', { label: 'Undo', onclick: async () => {
    await undoDefer(lb.id);
    toast('The block is back in today’s story', 'good');
    if (location.hash.startsWith('#/mega')) location.replace(`#/mega?t=${Date.now()}`); // show the right next step again
  } });
} }, `Skip this block for ${DEFER_DAYS} days`);

/** Works this screen out again and goes straight to the next step; the history doesn't grow. */
const reopen = () => location.replace(`#/mega?go=1&t=${Date.now()}`);

const BREAK_MIN = 5;
const session = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch { /* storage blocked */ } },
};

export default async function megaView(root) {
  const params = query(), straight = params.get('go') === '1', wantsMini = params.get('mini') === '1';
  const lines = [100, 92, 97, 60].map((w) => h('i', { class: 'skeleton line', style: { width: `${w}%` } }));
  const stage = h('div', null, h('div', { class: 'opening', role: 'status', 'aria-label': 'Opening your Mega Story' }, lines));
  root.append(stage);
  const tidy = []; // timers and listeners of this screen
  const alive = () => root.isConnected;
  // Replaces this screen in the history, so "back" leads home and not into a loop.
  const open = (href, lead) => {
    if (!alive()) return;
    session.set('lumen-lead', lead || '');
    location.replace(href);
  };
  const show = (...parts) => {
    stage.replaceChildren(topbar('Mega Story'), h('div', { class: 'stack fade-in mega-stage' }, parts));
    window.scrollTo({ top: 0 });
    focusHeading(stage.lastChild);
  };

  // A step or round left halfway opens at once, before anything is worked out.
  const round = await savedRound();
  if (straight && !wantsMini && !round) {
    const left = await openStep();
    if (left) { open(left.href, left.lead); return undefined; }
  }

  let ctx, plan, ep, mega, blocks;
  await load();
  if (!alive()) return undefined;
  if (!plan.ready) { location.replace(setupLink(plan.reason)); return undefined; }
  chart(plan);

  if (wantsMini) {
    if (ep.state === 'new') await beginEpisode(ep, plan, { mini: true });
    else await shrinkEpisode();
    ep = await episodeToday(plan);
    const left = round ? null : await openStep();
    if (left) { open(left.href, left.lead); return undefined; }
  }
  if (straight) session.set('lumen-break', null); // coming from Home: the break is over
  if (+session.get('lumen-break') > Date.now()) pause(+session.get('lumen-break'));
  else if (round) playRound(round.entries, round.state);
  else if (straight || ep.state === 'new') await advance();
  else if (ep.state === 'complete') await dayDone();
  else await between();
  return () => tidy.forEach((fn) => fn());

  async function load() {
    const [{ config, subjects }, prog, activity] = await Promise.all([loadMatura(), progressMap(), getActivity()]);
    ctx = { config, subjects, prog, activity };
    plan = await computePlan(ctx);
    if (!plan.ready) return;
    [ep, mega] = await Promise.all([episodeToday(plan), getMega()]);
    blocks = new Map(plan.subjects.flatMap((s) => s.st.blocks.map((b) => [b.id, b])));
  }

  async function findStep(opts = {}) {
    const prefer = ep.state === 'new' && mega.cliff && mega.cliff.date !== dayKey() ? mega.cliff.slot : null;
    return (await nextStep(ctx, { plan, mini: ep.mini, prefer, material: false, ...opts })).episode;
  }

  /** Opens the next step. `step`: the one already shown on the button. */
  async function advance(step = null) {
    step ||= await findStep();
    if (!alive()) return undefined;
    if (!step) return nothingReady();
    if (ep.state === 'new') await beginEpisode(ep, plan);
    // A block you just mastered: its last lines come first, then the way into the next one.
    const told = await pendingChronicle(ctx.prog, blocks);
    if (told) await markTold(told.id);
    await startStep(step);
    await patchEpisode({ shownAt: Date.now() }); // "what you just did" counts from here
    return open(step.href, [told?.text, step.intro].filter(Boolean).join(' '));
  }

  /* ---- Between two steps ---- */
  async function between() {
    const legsDone = (ep.legs || []).filter(legDone).length;
    const legEnd = legsDone > (mega.current?.legSeen || 0) && legsDone < (ep.legs?.length || 0);
    if (legEnd) await patchEpisode({ legSeen: legsDone });
    const [questions, step] = await Promise.all([dueQuestions(), findStep()]);
    if (!alive()) return undefined;
    if (!step && !questions) return nothingReady();
    const next = questions ? h('button', { class: 'btn primary block btn-main', onclick: () => startQuestions(questions) },
      h('b', null, questions.title), h('span', null, `${plural(questions.items.length, 'question')} · about ${fmtMin(Math.ceil(questions.items.length / 2))}`))
      : stepButton(step, legEnd || !since().length ? 'Go on' : 'Next');
    const pauseBtn = h('button', { class: `btn block ${legEnd ? '' : 'ghost'}`, onclick: () => pause() }, `Take a ${BREAK_MIN}-minute break`);
    return show(
      h('h1', null, legEnd ? `Leg ${legsDone} of ${ep.legs.length} done` : since().length ? 'Step done' : 'Your next step'),
      factList(facts(since())),
      dayStatus(),
      next,
      pauseBtn,
      questions && step ? h('p', { class: 'small muted center' }, 'After that: ', lessonTitle(step.title)) : null,
      h('div', { class: 'quiet-row' },
        ep.mini ? null : h('button', { class: 'btn ghost block', onclick: async () => { await shrinkEpisode(); reopen(); } }, 'Only 5 more minutes'),
        h('a', { class: 'btn ghost block', href: '#/' }, 'Stop here')),
      h('p', { class: 'small muted center' }, 'Stopping is fine at any time. Your place is saved.'));
  }

  /** Everything logged since the last step was opened. */
  function since() {
    const from = mega.current?.shownAt || 0;
    return from ? ctx.activity.filter((a) => a.at > from) : [];
  }
  function dayStatus() {
    return h('div', { class: 'day-status' }, dayLine(ep), legBar(ep),
      plan.today.done >= 1 ? h('p', { class: 'small muted num' }, `${fmtMin(plan.today.done)} done today`) : null);
  }
  function stepButton(step, kicker, kind = 'primary') {
    const d = describe(step, ctx.prog);
    return h('button', { class: `btn ${kind} block btn-main`, onclick: () => advance(step) }, h('b', null, `${kicker}: `, lessonTitle(d.title)), h('span', null, stepLine(d)));
  }

  /* ---- Questions that come back ---- */
  // After the first step what you still know from last time, later questions that are due.
  async function dueQuestions() {
    const ask = plan.rhythm.echoes;
    if (!ask || ep.steps <= (ep.echoAt || 0)) return null;
    const only = new Set(blocks.keys());
    let items = ep.steps === 1 ? (await warmupItems(ep.mini ? Math.min(3, ask) : ask, only)).items : [];
    const lastTime = items.length > 0;
    if (!lastTime) items = await dueEchoes({ limit: ep.mini ? Math.min(2, ask) : ask, only });
    if (!items.length) return null;
    const topic = plan.subjects.find((s) => s.st.topics.some((t) => t.id === items[0].lb.topicId));
    return {
      items, title: lastTime ? 'What do you still know?' : 'Questions that come back',
      intro: lastTime ? 'A minute by the fire. What do you still remember from last time?'
        : `A voice calls from the ${topic ? regionOf(topic.subject) : 'valley'}. Something you learned is fading. Catch it.`,
    };
  }
  async function startQuestions({ items, title, intro }) {
    await patchEpisode({ echoAt: ep.steps });
    playRound(items, null, title, intro);
  }
  function playRound(items, state, title = state?.title, intro = state?.intro) {
    const on = echoRound(stage, items, {
      title, intro, start: state,
      onDone: async () => { await load(); if (ep.state === 'complete') await dayDone(); else await resumeOrAdvance(); },
      onSkip: async (undo) => {
        toast('Round skipped', '', { label: 'Undo', onclick: async () => { await undo(); reopen(); } });
        await resumeOrAdvance();
      },
    });
    tidy.push(on.stop);
  }
  // A round brought back by "Undo" lies in front of a step that was already opened.
  async function resumeOrAdvance() {
    const left = await openStep();
    return left ? open(left.href, left.lead) : advance();
  }

  /* ---- A break ---- */
  // The time is only a help: it can be hidden, nothing starts by itself, and going on earlier or later is both fine.
  function pause(until = Date.now() + BREAK_MIN * 60000) {
    session.set('lumen-break', String(until));
    let hidden = session.get('lumen-break-quiet') === '1';
    const fill = h('i'), text = h('span', { class: 'num' });
    const track = h('div', { class: 'break-time' }, h('div', { class: 'break-bar', 'aria-hidden': 'true' }, fill), text);
    const title = h('h1', null, 'Break');
    const word = h('p', { class: 'muted', role: 'status' }, 'Stand up, drink something, look out of the window.');
    const toggle = h('button', { class: 'btn ghost block', onclick: () => { hidden = !hidden; session.set('lumen-break-quiet', hidden ? '1' : null); paint(); } });
    const paint = () => {
      const left = until - Date.now();
      track.hidden = hidden || left <= 0;
      toggle.hidden = left <= 0;
      toggle.textContent = hidden ? 'Show the time' : 'Hide the time';
      fill.style.transform = `scaleX(${Math.max(0, left / (BREAK_MIN * 60000))})`;
      text.textContent = left > 60000 ? `about ${plural(Math.round(left / 60000), 'minute')} left` : 'less than a minute left';
      if (left > 0) return;
      clearInterval(tick);
      session.set('lumen-break', null);
      title.textContent = 'Ready when you are';
      word.textContent = 'The break is over. Your next step is waiting, and there is no hurry.';
    };
    const tick = setInterval(paint, 5000);
    tidy.push(() => clearInterval(tick));
    show(title, word, track, dayStatus(),
      h('button', { class: 'btn primary block btn-main', onclick: () => { clearInterval(tick); session.set('lumen-break', null); reopen(); } }, 'Go on'),
      toggle,
      h('a', { class: 'btn ghost block', href: '#/', onclick: () => session.set('lumen-break', null) }, 'Stop here'));
    paint();
  }

  /* ---- The end of the day ---- */
  async function dayDone() {
    const step = await findStep();
    const cliff = step ? await saveCliff(cliffhanger({ ...step, n: ep.n })) : null;
    const told = await pendingChronicle(ctx.prog, blocks);
    if (told) await markTold(told.id);
    if (!alive()) return;
    const today = ctx.activity.filter((a) => a.day === dayKey());
    const min = today.reduce((s, a) => s + a.ms, 0) / 60000;
    show(
      h('h1', null, ep.mini ? 'Your 5 minutes are done' : 'Done for today'),
      h('p', { class: 'muted' }, ep.mini ? 'A short day counts as well. Everything is saved, and the plan spreads the rest over the coming days.'
        : `${fmtMin(min)} studied. That is enough to stay on course.`),
      factList(facts(today)),
      ep.mini ? dayLine(ep) : legBar(ep),
      told ? h('p', { class: 'narration' }, rich(told.text)) : null,
      cliff ? h('p', { class: 'narration lead' }, rich(cliff.text)) : null,
      h('a', { class: 'btn primary block btn-main', href: '#/' }, 'Finish'),
      ep.mini ? h('button', { class: 'btn ghost block', onclick: async () => { await growEpisode(); reopen(); } }, 'I have more energy: back to the normal day')
        : step ? h('button', { class: 'btn ghost block', onclick: () => advance(step) }, 'One more step') : null);
  }

  /* ---- Nothing to play: load the blocks, or everything is done ---- */
  async function nothingReady() {
    if (blocks.size) return allDone();
    const cfg = await getAiSources();
    const ready = [];
    for (const s of plan.subjects) if ((await readyFor(s.subject)).size) ready.push(s.subject);
    if (!alive()) return undefined;
    if (!navigator.onLine) return offline();
    // Never decided about a subject: its free blocks are simply loaded. Switched off on purpose: ask first.
    const fresh = ready.filter((s) => !cfg[s.slot] || cfg[s.slot].all);
    if (fresh.length) return loadBlocks(fresh);
    return show(h('h1', null, 'There is nothing to play yet'),
      h('p', { class: 'muted' }, ready.length
        ? `The free, ready-made blocks of ${plural(ready.length, 'subject')} are switched off. Switch them on, or add your own material.`
        : 'Add material for one of your Matura subjects, and Lumen makes the first story from it.'),
      ready.length ? h('button', { class: 'btn primary block btn-main', onclick: () => loadBlocks(ready) }, 'Use the ready-made blocks') : null,
      h('a', { class: `btn block ${ready.length ? '' : 'primary'}`, href: ready.length ? '#/matura' : '#/add' }, ready.length ? 'Open my subjects' : 'Add material'));
  }

  function offline() {
      window.addEventListener('online', reopen, { once: true });
    tidy.push(() => window.removeEventListener('online', reopen));
    show(h('h1', null, 'You’re offline'),
      h('p', { class: 'muted' }, 'Lumen needs the internet once to load your blocks. After that it works without a connection.'),
      h('p', { class: 'muted' }, 'As soon as you’re connected, your first story opens by itself.'),
      h('button', { class: 'btn primary block btn-main', onclick: reopen }, 'Try again'),
      h('a', { class: 'btn ghost block', href: '#/' }, 'Back home'));
  }

  // One bar, for the first subject only: then the story opens, and the other subjects load in the background.
  async function loadBlocks(list) {
    const fill = h('i'), text = h('span', { class: 'num' }, 'Starting…');
    const track = h('div', { class: 'load-bar', role: 'progressbar', 'aria-label': 'Loading your blocks', 'aria-valuemin': 0, 'aria-valuemax': 100 }, fill);
    show(h('h1', null, 'Your blocks are loading'),
      h('p', { class: 'muted' }, 'This happens once. Your first story opens by itself; the other subjects follow in the background.'), track, text);
    const cfg = await getAiSources();
    for (const s of list) if (!cfg[s.slot]?.all) await setAiMaster(s.slot, true);
    let slot = null, best = 0, opened = false;
    const paint = () => {
      slot ||= list.find((s) => readyState(s.slot)?.total)?.slot || null;
      const st = slot && readyState(slot);
      if (st) best = Math.max(best, Math.min(1, st.done / st.total)); // never runs backwards
      if (st) text.textContent = `${Math.min(st.done, st.total)} of ${st.total} · ${list.find((s) => s.slot === slot).name}`;
      fill.style.transform = `scaleX(${best})`;
      track.setAttribute('aria-valuenow', Math.round(best * 100));
      if (slot && !st) start(); // the first subject is complete
    };
    const start = async () => {
      if (opened || !alive()) return;
      opened = true;
      if (!(await subjectBlocks(slot)).blocks.length) { opened = false; slot = null; return; } // nothing came: wait for the next subject
      off();
      reopen();
    };
    const off = onReady(paint);
    tidy.push(off);
    // The first call may still be running from the start of the app, without these subjects: then a second one brings them.
    for (let k = 0; k < 2 && !opened && alive(); k++) await ensureAllReady();
    if (opened || !alive()) return;
    off();
    for (const s of list) if ((await subjectBlocks(s.slot)).blocks.length) { reopen(); return; }
    if (!navigator.onLine) { offline(); return; }
    show(h('h1', null, 'The blocks didn’t load'),
      h('p', { class: 'muted' }, 'The connection dropped or is very slow. Nothing is lost; Lumen goes on where it stopped.'),
      h('button', { class: 'btn primary block btn-main', onclick: () => loadBlocks(list) }, 'Try again'),
      h('a', { class: 'btn ghost block', href: '#/' }, 'Back home'));
  }

  /** Every block is finished and no repetition is due. */
  async function allDone() {
    const DAY = 864e5, at = (d) => findStep({ now: Date.now() + d * DAY });
    let early = await at(31), lo = 0, hi = 31; // the first day on which something comes back
    if (early) while (hi - lo > 1) { const mid = (lo + hi) >> 1; const s = await at(mid); if (s) { hi = mid; early = s; } else lo = mid; }
    if (!alive()) return;
    const when = new Date(Date.now() + hi * DAY).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
    show(h('h1', null, 'Everything you have is done'),
      h('p', { class: 'muted' }, early ? `The next repetition is planned for ${hi === 1 ? 'tomorrow' : when}. You’re free until then.` : 'There is no repetition planned right now.'),
      plan.total.openLz ? h('p', { class: 'small muted' }, `${plan.total.openLz} Lernziele (learning goals) have no blocks yet. You can add material for them in your subjects.`) : null,
      h('a', { class: 'btn primary block btn-main', href: '#/' }, 'Finish'),
      early ? stepButton(early, 'Repeat something now', '') : null,
      h('a', { class: 'btn ghost block', href: '#/matura' }, 'Open my subjects'));
  }
}

// Quietly chart subjects whose learning order / story isn't known yet (one Claude call each).
async function chart(plan) {
  try {
    const courses = await getCourses();
    const entries = plan.subjects.map((s) => ({ subject: s.subject, region: regionOf(s.subject), topics: s.st.topics, blocks: s.st.blocks }));
    if (entries.some((e) => courseStale(courses[e.subject.slot], e.blocks))) await chartStale(entries, courses);
  } catch (e) { console.warn('Course map:', e); }
}
