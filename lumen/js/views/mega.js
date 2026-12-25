// Mega Story: no hub, no choices. This screen works out what comes next, and shows the day between two steps.
//   from the home button (?go=1)     → the round or step you left halfway, else the next step, straight away
//   "Only 5 minutes today" (&mini=1) → the same, but the day is done after about 5 minutes
//   opened without go=1              → the step you left halfway if there is one (the one Home shows), else:
//   back from a finished step        → what you did, the leg, the total left today, and one button that goes on
//   at the end of a leg              → a finish with an offered break; at the end of the day a finish that doesn't push on
import { h, topbar, rich, toast } from '../core/ui.js';
import { getAiSources, setAiMaster, dayKey } from '../core/store.js';
import { subjectBlocks } from '../matura/model.js';
import {
  nextStep, startStep, beginEpisode, episodeToday, regionOf, getMega, patchEpisode, saveCliff, cliffhanger, questionsNow, timeToRepeat, pendingChronicle, markTold,
  openStep, shrinkEpisode, growEpisode, MINI_EPISODE,
} from '../matura/mega.js';
import { chartStale, getCourses, courseStale } from '../matura/course.js';
import { loadPlan, fmtMin } from '../matura/plan.js';
import { readyFor, ensureAllReady, onReady, readyProgress } from '../matura/readymade.js';
import { warmupItems } from '../core/memory.js';
import { query } from '../core/router.js';
import { echoRound, savedRound } from './echo.js';
import { whoIs } from './common.js';
import { describe, describeOpen, stepLine, lessonTitle, dayPart, legDone, facts, factList, safetyLine, focusHeading, plural, setupLink } from './mega-parts.js';

/** Works this screen out again and goes straight to the next step; the history doesn't grow. */
const reopen = () => location.replace(`#/mega?go=1&t=${Date.now()}`);

const BREAK_MIN = 5;
const MORE_ROUNDS = 2; // of questions, right after the first one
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
  // moment: which of these screens it is, for looks: step, leg-end, break, done, empty, offline, loading or rest.
  const show = (moment, ...parts) => {
    stage.replaceChildren(topbar('Mega Story'), h('div', { class: 'stack fade-in mega-stage', 'data-moment': moment }, parts));
    window.scrollTo({ top: 0 });
    focusHeading(stage.lastChild);
  };

  // A step or round left halfway opens at once, before anything is worked out.
  const round = await savedRound();
  if (straight && !wantsMini && !round) {
    const left = await openStep();
    if (left) { open(left.href, left.lead); return undefined; }
  }

  let rounds = 0; // of questions, one after the other
  let ctx, plan, ep, mega, blocks, why = ''; // why: when there is no next step
  let opening = null; // the next step that is just being opened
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
  else if (straight || ep.state === 'new') await resumeOrAdvance();
  else if (ep.state === 'complete') await dayDone();
  else await between();
  return () => tidy.forEach((fn) => fn());

  async function load() {
    ctx = await loadPlan();
    plan = ctx.plan;
    if (!plan.ready) return;
    [ep, mega] = await Promise.all([episodeToday(plan), getMega()]);
    blocks = new Map(plan.subjects.flatMap((s) => s.st.blocks.map((b) => [b.id, b])));
  }

  async function findStep() {
    const prefer = ep.state === 'new' && mega.cliff && mega.cliff.date !== dayKey() ? mega.cliff.slot : null;
    const { episode, reason } = await nextStep(ctx, { plan, mini: ep.mini, prefer });
    why = reason || '';
    return episode;
  }

  /** Opens the next step. `step`: the one already shown on the button. A double tap opens (and counts) it once. */
  function advance(step = null) {
    opening ||= openNext(step).catch((e) => { opening = null; throw e; });
    return opening;
  }
  async function openNext(step) {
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
    const left = await openStep(); // the same one as on Home
    const [questions, step] = await Promise.all([left ? null : dueQuestions(), findStep()]);
    const halfway = left && await describeOpen(ctx.prog, step, plan.subjects.map((s) => s.subject));
    if (!alive()) return undefined;
    if (!left && !step && !questions) return nothingReady();
    const next = halfway ? bigButton('Go on', halfway, () => open(left.href, left.lead)) : questions ? h('button', { class: 'btn primary block btn-main', onclick: () => startQuestions(questions) },
      h('b', null, questions.title), h('span', null, `${plural(questions.items.length, 'question')} · about ${fmtMin(Math.ceil(questions.items.length / 2))}`))
      : stepButton(step, legEnd || !since().length ? 'Go on' : 'Next');
    const pauseBtn = h('button', { class: `btn block ${legEnd ? '' : 'ghost'}`, onclick: () => pause() }, `Take a ${BREAK_MIN}-minute break`);
    return show(legEnd ? 'leg-end' : 'step',
      h('h1', null, legEnd ? `Leg ${legsDone} of ${ep.legs.length} done` : !left && since().length ? 'Step done' : 'Your next step'),
      factList(facts(since())),
      dayStatus(),
      next,
      pauseBtn,
      questions && step ? h('p', { class: 'small muted center' }, 'After that: ', lessonTitle(step.title)) : null,
      h('div', { class: 'quiet-row' },
        ep.mini ? h('button', { class: 'btn ghost block', onclick: wholeDay }, 'Do the whole day after all') : ep.left <= MINI_EPISODE ? null : h('button', { class: 'btn ghost block', onclick: async () => { await shrinkEpisode(); reopen(); } }, 'Only 5 more minutes'),
        h('a', { class: 'btn ghost block', href: '#/' }, 'Stop here')),
      h('p', { class: 'small muted center' }, 'Stopping is fine at any time. Your place is saved.'));
  }

  /** The short day was enough of a start: the normal one is back, and nothing opens by itself. */
  async function wholeDay() {
    await growEpisode();
    await load();
    if (alive()) await (ep.state === 'complete' ? dayDone() : between());
  }

  /** Everything logged since the last step was opened. */
  function since() {
    const from = mega.current?.shownAt || 0;
    return from ? ctx.activity.filter((a) => a.at > from && a.type !== 'restart') : [];
  }
  function dayStatus() {
    return h('div', { class: 'day-status' }, dayPart(ep),
      plan.today.done >= 1 ? h('p', { class: 'small muted num' }, `${fmtMin(plan.today.done)} done today`) : null);
  }
  function stepButton(step, kicker, kind = 'primary') {
    return bigButton(kicker, describe(step, ctx.prog), () => advance(step), kind);
  }
  function bigButton(kicker, d, onclick, kind = 'primary') {
    return h('button', { class: `btn ${kind} block btn-main next-step`, 'data-subject': d.subjectId || null, 'data-kind': d.kind, onclick }, h('b', null, `${kicker}: `, lessonTitle(d.title)), h('span', null, stepLine(d)));
  }

  /* ---- Questions that come back ---- */
  // After the first step what you still know from last time, later questions that are due: mistakes always, the others
  // as long as there is room for them. With time left for repetition, up to MORE_ROUNDS short rounds follow each other.
  async function dueQuestions(more = false) {
    const ask = plan.rhythm.echoes;
    if (!ask || (!more && ep.steps <= (ep.echoAt || 0))) return null;
    const only = new Set(blocks.keys());
    let items = ep.steps === 1 && !more ? (await warmupItems(ep.mini ? Math.min(3, ask) : ask, only)).items : [];
    const lastTime = items.length > 0;
    if (!lastTime) items = await questionsNow(plan, ep.mini ? Math.min(2, ask) : ask);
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
    const box = h('div');
    stage.replaceChildren(topbar('Mega Story'), box); // the way out, as on every other screen; the round is kept
    const on = echoRound(box, items, {
      title, intro, start: state,
      onDone: async () => { await load(); if (ep.state === 'complete') await dayDone(); else if (!await anotherRound()) await resumeOrAdvance(); },
      onSkip: async (undo) => {
        toast('Round skipped', '', { label: 'Undo', onclick: async () => { await undo(); reopen(); } });
        await resumeOrAdvance();
      },
    });
    tidy.push(on.stop);
  }
  async function anotherRound() {
    if (ep.mini || ++rounds > MORE_ROUNDS || !timeToRepeat(plan) || await openStep()) return false;
    const questions = await dueQuestions(true);
    if (questions && alive()) startQuestions(questions);
    return !!questions;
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
    show('break', title, word, track, dayStatus(),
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
    const safety = await safetyLine().catch(() => null);
    if (!alive()) return;
    const today = ctx.activity.filter((a) => a.day === dayKey());
    const min = today.reduce((s, a) => s + a.ms, 0) / 60000;
    show('done',
      h('h1', null, ep.mini ? 'Your 5 minutes are done' : 'Done for today'),
      h('p', { class: 'muted' }, ep.mini ? 'A short day counts as well. Everything is saved, and the plan spreads the rest over the coming days.'
        : `${fmtMin(min)} studied. ${ep.fresh ? 'All your blocks are done, and this keeps them fresh.' : 'That is enough to stay on course.'}`),
      factList(facts(today)),
      dayPart(ep, ep.mini ? { legs: false } : { line: false }),
      told ? [h('p', { class: 'narration' }, rich(told.text)), whoIs(told.text)] : null,
      cliff ? [h('p', { class: 'narration lead' }, rich(cliff.text)), whoIs(cliff.text)] : null,
      h('a', { class: 'btn primary block btn-main', href: '#/' }, 'Finish'),
      ep.mini ? h('button', { class: 'btn ghost block', onclick: wholeDay }, 'Do the whole day after all')
        : step ? h('button', { class: 'btn ghost block', onclick: () => advance(step) }, 'One more step') : null,
      safety);
  }

  /* ---- Nothing to play: load the blocks, or everything is done ---- */
  async function nothingReady() {
    if (blocks.size) return restToday(why);
    const cfg = await getAiSources();
    const ready = [];
    for (const s of plan.subjects) if ((await readyFor(s.subject)).size) ready.push(s.subject);
    if (!alive()) return undefined;
    if (!navigator.onLine) return offline();
    // Never decided about a subject: its free blocks are simply loaded. Switched off on purpose: ask first.
    const fresh = ready.filter((s) => !cfg[s.slot] || cfg[s.slot].all);
    if (fresh.length) return loadBlocks(fresh);
    return show('empty', h('h1', null, 'There is nothing to play yet'),
      h('p', { class: 'muted' }, ready.length
        ? `The free, ready-made blocks of ${plural(ready.length, 'subject')} are switched off. Switch them on, or add your own material.`
        : 'Add material for one of your Matura subjects, and Lumen makes the first story from it.'),
      ready.length ? h('button', { class: 'btn primary block btn-main', onclick: () => loadBlocks(ready) }, 'Use the ready-made blocks') : null,
      h('a', { class: `btn block ${ready.length ? '' : 'primary'}`, href: ready.length ? '#/matura' : '#/add' }, ready.length ? 'Open my subjects' : 'Add material'));
  }

  function offline() {
    window.addEventListener('online', reopen, { once: true });
    tidy.push(() => window.removeEventListener('online', reopen));
    show('offline', h('h1', null, 'You’re offline'),
      h('p', { class: 'muted' }, 'Lumen needs the internet once to load your blocks. After that it works without a connection.'),
      h('p', { class: 'muted' }, 'As soon as you’re connected, your first story opens by itself.'),
      h('button', { class: 'btn primary block btn-main', onclick: reopen }, 'Try again'),
      h('a', { class: 'btn ghost block', href: '#/' }, 'Back home'));
  }

  // One bar, only up to the moment the first story can open: when every subject has its first blocks. The rest follows by itself.
  async function loadBlocks(list) {
    const fill = h('i'), text = h('span', { class: 'num' }, 'Starting…');
    const track = h('div', { class: 'load-bar', role: 'progressbar', 'aria-label': 'Loading your first blocks', 'aria-valuemin': 0, 'aria-valuemax': 100 }, fill);
    show('loading', h('h1', null, 'Your first blocks are loading'),
      h('p', { class: 'muted' }, 'This happens once. Your first story opens by itself; everything else loads in the background.'), track, text);
    const cfg = await getAiSources();
    for (const s of list) if (!cfg[s.slot]?.all) await setAiMaster(s.slot, true);
    let opened = false, best = 0;
    const openIfReady = async () => {
      if (opened || !alive()) return opened;
      const have = await Promise.all(list.map(async (s) => (await subjectBlocks(s.slot)).blocks.length));
      if (opened || !alive() || !have.some(Boolean)) return opened;
      opened = true;
      off();
      reopen();
      return true;
    };
    const paint = () => {
      const { total, done } = readyProgress(), enough = Math.min(total, list.length);
      if (!enough) return;
      best = Math.max(best, Math.min(1, done / enough)); // never runs backwards
      text.textContent = `${Math.min(done, enough)} of ${enough}`;
      fill.style.transform = `scaleX(${best})`;
      track.setAttribute('aria-valuenow', Math.round(best * 100));
      if (done >= enough) openIfReady();
    };
    const off = onReady(paint);
    tidy.push(off);
    await ensureAllReady();
    if (await openIfReady() || !alive()) return;
    off();
    if (!navigator.onLine) { offline(); return; }
    show('offline', h('h1', null, 'The blocks didn’t load'),
      h('p', { class: 'muted' }, 'The connection dropped or is very slow. Nothing is lost; Lumen goes on where it stopped.'),
      h('button', { class: 'btn primary block btn-main', onclick: () => loadBlocks(list) }, 'Try again'),
      h('a', { class: 'btn ghost block', href: '#/' }, 'Back home'));
  }

  /** There are blocks, but none to play now: a failed exam waits for tomorrow, or all of it is done. */
  function restToday(reason) {
    const rest = reason === 'rest';
    show('rest', h('h1', null, rest ? 'The rest waits until tomorrow' : 'Everything you have is done'),
      h('p', { class: 'muted' }, rest ? 'An exam you didn’t pass yet comes back on your next study day, after a short round on what you missed.'
        : 'You are free until something comes back.'),
      plan.total.gapLz ? h('p', { class: 'small muted' },
        `${plural(plan.total.gapLz, 'learning goal')} (Lernziele) without a block yet. You can add material in your subjects.`) : null,
      h('a', { class: 'btn primary block btn-main', href: '#/' }, 'Finish'),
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
