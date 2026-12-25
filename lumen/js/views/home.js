// Home: one thing to do (the next small step of the Mega Story), what is left today in total, and one way to add material.
// Everything else lives in the sidebar.
import { h, menuButton, keepParts } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { slot } from '../core/look.js';
import { dayKey, dateKey } from '../core/store.js';
import { loadPlan, fmtMin } from '../matura/plan.js';
import { episodeToday, nextStep, getMega, growEpisode, MINI_EPISODE } from '../matura/mega.js';
import { onReady } from '../matura/readymade.js';
import { getWins } from '../matura/wins.js';
import { onSyncState } from '../sync/service.js';
import { loadDraft } from '../core/drafts.js';
import { lookNews } from './look-news.js';
import { savedRound } from './echo.js';
import { mark } from './subject-mark.js';
import { ASK, STEPS, isOpen } from './setup-rules.js';
import { describe, describeOpen, stepLine, lessonTitle, dayPart, dayData, winsText, safetyLine, about,
  setupLink, shortLine } from './mega-parts.js';

export default async function home(root) {
  root.classList.add('home');
  const hello = h('h1', { class: 'greeting' }, greeting());
  const where = h('p', { class: 'where muted', hidden: true });
  const kicker = h('span', { class: 'mega-kicker' }, 'Mega Story');
  const title = h('b', null, 'Start');
  const sub = h('span', { class: 'skeleton' }, 'scene 1 of 9 · about 8 min');
  const button = h('a', { class: 'mega-btn', href: '#/mega?go=1' }, kicker, title, sub);
  const today = h('div', { class: 'day-status' }, h('p', { class: 'today-line' }, h('b', { class: 'skeleton' }, '2 h 30 min left today')));
  const small = h('a', { class: 'mini-link', href: '#/mega?go=1&mini=1', hidden: true }, 'Only 5 minutes today');
  const whole = h('button', { class: 'mini-link', hidden: true, onclick: async () => { await growEpisode(); await paint(); } }, 'Do the whole day after all');
  const wins = h('p', { class: 'wins small muted', hidden: true });
  const news = h('div', { hidden: true }); // one line that can be closed: there are other looks
  const safety = h('div', { class: 'safety' }); // sync trouble or a reminder of a backup, below everything else
  // Everything on this screen, ready made. A look places it (slot homeTop) and draws around it; words and states come from here.
  const parts = {
    menu: menuButton(), hello, where, button, today, small, whole, news, wins,
    add: h('a', { class: 'add-btn', href: '#/add' }, icon('plus', 22), 'Add material'), safety,
  };
  const view = { state: 'loading', step: null, day: null, parts };
  const top = keepParts(slot('homeTop', view, nightHome), parts);
  root.append(top.el);
  const tell = (state, step = null, today_ = null) => {
    root.dataset.state = state;
    [root, button].forEach((el) => mark(el, step?.subjectId));
    Object.assign(view, { state, step, day: today_ });
    top.update(view);
  };
  root.dataset.state = view.state;

  const put = (k, t, s) => { kicker.replaceChildren(k); title.replaceChildren(t); sub.classList.remove('skeleton'); sub.replaceChildren(...[s].flat().filter(Boolean)); };
  const fill = (el, ...content) => { el.hidden = !content.length; el.replaceChildren(...content); };

  // The button works right away; the numbers follow. Painted again when you come back to an app that was left open.
  let day = '', seq = 0, gone = false;
  async function paint() {
    const my = ++seq;
    day = dayKey();
    const ctx = await loadPlan();
    const { plan, prog, subjects } = ctx;
    const stale = () => gone || my !== seq;
    if (stale()) return;
    if (!plan.ready) {
      const draft = plan.reason === 'setup' ? await loadDraft('matura-setup').catch(() => null) : null; // the setup, left halfway
      if (!stale()) needsSetup(plan, draft && STEPS.find((s) => isOpen(s, draft)));
      return;
    }
    const ep = await episodeToday(plan);
    const cliff = ep.state === 'new' ? (await getMega()).cliff : null; // last night's teaser comes true
    const { episode: next, reason } = await nextStep(ctx, { plan, mini: ep.mini, prefer: cliff && cliff.date !== day ? cliff.slot : null });
    const [open, round, won] = await Promise.all([
      describeOpen(prog, next, subjects), savedRound(), getWins().then((w) => winsText(w.week)),
    ]);
    if (stale()) return;

    const done = ep.state === 'complete';
    const d = open || (next && describe(next, prog));
    hello.textContent = done ? 'Done for today' : greeting();
    button.classList.toggle('done', done);
    button.href = '#/mega?go=1';
    if (round) put('Continue', round.state.title, `question ${Math.min(round.state.i + 1, round.entries.length)} of ${round.entries.length}`);
    else if (d) put(done ? 'If you like' : d.started ? 'Continue' : 'Next', lessonTitle(d.title), stepLine(d));
    else if (plan.subjects.some((s) => s.st.blocks.length)) {
      put('Mega Story', reason === 'rest' ? 'The rest waits until tomorrow' : 'Everything is done', 'You are free for today');
    } else put('Mega Story', 'Start your first story', navigator.onLine ? 'Your blocks load once, then it opens' : 'Needs the internet once');

    // Before the first blocks are here, the day has no real number yet.
    const blocks = plan.subjects.some((s) => s.st.blocks.length);
    if (blocks) today.replaceChildren(dayPart(ep), shortLine(plan) || '');
    else today.replaceChildren(h('p', { class: 'small muted' }, 'Your time for today is worked out when the blocks are here.'));
    small.hidden = done || ep.mini || !d || ep.left <= MINI_EPISODE;
    whole.hidden = !ep.mini;
    // Below the greeting only at the end of the day: before that, the room belongs to the map.
    fill(where, ...(done ? [ep.mini ? 'A short day counts as well.' : `${fmtMin(plan.today.done)} studied. ${plan.total.short ? 'That is enough for one day.' : 'Enough to stay on course.'}`] : []));
    fill(wins, ...(won.length ? [h('b', null, 'This week: '), won.join(', ')] : []));
    if (blocks && !news.firstChild) fill(news, ...[lookNews()].filter(Boolean));
    const state = done ? 'done' : round ? 'round' : d ? (d.started ? 'resumed' : 'next')
      : blocks ? (reason === 'rest' ? 'rest' : 'all-done') : navigator.onLine ? 'no-blocks' : 'offline';
    tell(state, round ? { kind: 'round', title: round.state.title, min: 0, started: true, subject: '', subjectId: '' } : d || null, dayData(ep));
  }

  function needsSetup({ reason, parts = [] }, asked) {
    button.href = setupLink(reason);
    if (reason === 'setup' && asked) put('Continue', ASK[asked], `Setup: question ${STEPS.indexOf(asked) + 1} of ${STEPS.length}`);
    else if (reason === 'setup') put('Start', 'Choose your subjects', `${about(2)}, then your first story`);
    else if (parts.some((p) => dateKey(p.examDate) === dateKey())) put('Exam day', 'Good luck today', 'After it you can enter a new date here');
    else if (reason === 'past') put('Your exam dates have passed', 'Enter the next date', 'Then the plan starts from there');
    else put('One thing is missing', 'Enter your exam date', 'Lumen plans every day back from it');
    fill(today); fill(where); fill(wins);
    small.hidden = whole.hidden = true;
    tell(reason === 'setup' ? (asked ? 'setup-half' : 'setup') : kicker.textContent === 'Exam day' ? 'exam-day' : reason === 'past' ? 'dates-past' : 'no-dates');
  }

  const offSync = onSyncState(async () => {
    const line = await safetyLine().catch(() => null);
    if (!gone) safety.replaceChildren(line || '');
  });
  const wake = () => { if (!document.hidden) paint().catch(console.warn); };
  const newDay = setInterval(() => { if (!document.hidden && day !== dayKey()) wake(); }, 60000);
  let soon = 0; // blocks that arrive in the background can change the next step
  const offReady = onReady(() => { clearTimeout(soon); soon = setTimeout(wake, 1500); });
  document.addEventListener('visibilitychange', wake);
  window.addEventListener('online', wake);
  await paint();
  return () => {
    gone = true;
    offSync(); offReady(); clearInterval(newDay); clearTimeout(soon);
    document.removeEventListener('visibilitychange', wake);
    window.removeEventListener('online', wake);
  };
}

/** Night map's Home: the map takes the room above, everything else stands below it. */
function nightHome(data) {
  const map = expeditionMap(), el = document.createDocumentFragment();
  const { menu, ...rest } = data.parts;
  el.append(h('div', { class: 'topbar' }, menu), map.el, h('div', { class: 'home-main' }, Object.values(rest)));
  const update = ({ day }) => { if (day) map.progress(day.share); };
  update(data);
  return { el, update };
}

function greeting() {
  const hr = new Date().getHours();
  return hr >= 4 && hr < 12 ? 'Good morning' : hr >= 12 && hr < 18 ? 'Good afternoon' : 'Good evening';
}

// Mira's map: contour lines around the summit, which stands in the middle (212 = 22 + 380 / 2). The trail lights up as today's episode fills.
function expeditionMap() {
  const rings = Array.from({ length: 14 }, (_, k) => { // the outer ones only show where the map is wider than high
    const r = 16 + k * 21;
    const pts = Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * Math.PI * 2;
      const w = 1 + (Math.min(k, 9) / 9) * (0.16 * Math.sin(2 * a + 0.6 + k * 0.12) + 0.1 * Math.sin(3 * a - 1 + k * 0.2) + 0.05 * Math.sin(5 * a + k * 0.35));
      return `${(212 + r * w * 1.12 * Math.cos(a)).toFixed(1)} ${(112 + r * w * Math.sin(a)).toFixed(1)}`;
    });
    return `<path d="M${pts.join('L')}Z" opacity="${Math.max(0.2, 0.95 - k * 0.085).toFixed(2)}"/>`;
  }).join('');
  const trail = 'M28 292C70 286 62 236 104 232S150 262 172 222 128 172 168 160 214 158 212 112';
  const el = h('div', { class: 'map', 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="22 0 380 310" fill="none"><g class="contours">${rings}</g>
    <path class="trail" d="${trail}"/><path class="trail lit" pathLength="1" d="${trail}"/>
    <circle class="summit" cx="212" cy="112" r="5.500"/></svg>`;
  const lit = el.querySelector('.lit');
  return { el, progress: (p) => { lit.style.strokeDashoffset = String(1 - Math.max(0, Math.min(1, p))); } };
}
