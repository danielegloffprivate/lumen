// The main progression: a scene-by-scene story with a question at the end of each scene and its practice after it.
// Nothing is lost when you leave: finished scenes are progress (synced), the place inside a scene is a draft on this device.
//
//   introduction → scene (text in steps → question → practice → one question from earlier) → … → recall round → end
//
// In the Mega Story a STEP is a few scenes (?scenes=). At its end the story simply goes on, unless the day has something
// due there (questions that come back, the end of a leg or of the day): then it hands over to #/mega.
import { icon } from '../core/icons.js';
import { h, rich, toast, uid } from '../core/ui.js';
import { reveal as scrollTo } from '../core/motion.js';
import { db } from '../core/db.js';
import { getBlock, getProgress, updateProgress, logActivity, dayKey } from '../core/store.js';
import { goBack, query, render } from '../core/router.js';
import { loadDraft, clearDraft } from '../core/drafts.js';
import { activeTimer } from '../core/active-time.js';
import { recordAnswer, keyFor, warmupItems } from '../core/memory.js';
import { taskCard } from '../core/task.js';
import { stepDone, startStep, nextStep, getReplay, setReplay, questionsNow } from '../matura/mega.js';
import { getRhythm } from '../matura/rhythm.js';
import { freshPack } from '../matura/readymade.js';
import { newStep } from '../matura/recut.js';
import { figureEl } from './figure.js';
import { drawingSlot, drawingEl } from './drawing.js';
import { workedExampleCard } from './examples.js';
import { restartAfterAsking, takeLead, langOf, focusOn, gone, megaLink, megaDay, leftToday, wayOn, stepButton } from './common.js';
import { markBlock, subjectOfBlock } from './subject-mark.js';
import { partsOf, markTerms, sceneHead, sceneTitle, pickCard, introScreen, introSheet } from './story-parts.js';
import { recaller, packList, unpackList } from './story-recall.js';

export default async function storyView(root, { id }) {
  const current = await freshPack(id).catch(() => true); // right after an app update: first the new scenes, then the story
  const lb = await getBlock(id);
  if (!lb) return gone();
  const [p, rhythm] = await Promise.all([getProgress(id), getRhythm()]);
  const scenes = lb.story?.scenes || [], lang = langOf(lb);
  const mega = query().get('mega') === '1';
  const openedOn = dayKey();
  const replay = p.storyDone;
  let again = replay && !p.examPassed ? await getReplay(id) : null; // replaying before the next exam try
  const recall = await recaller(lb, rhythm);
  const tasksOf = (sc) => (sc.practice || []).slice(0, rhythm.practice);
  const withRound = Math.min(rhythm.round, scenes.reduce((n, sc) => n + (sc.practice?.length || 0), 0)) >= 3;

  /* ---- where you are: the draft ----
     { i, replay, intro: seen, shown: parts of the text, wrong: [options tried], solved, tasks: { list, k },
       over: its last answer is given, right, max: this scene's score, sum: { right, max } of the story, log: this scene's entry in the study log,
       told: the expedition's words you have read, path: the way through the block it belongs to (matura/again.js),
       round: { kind: 'opening' | 'end', list, k, score, max, again: [keys] } } */
  const draftKey = `story:${id}`;
  const freshScene = () => ({ shown: 1, wrong: [], solved: false, over: false, tasks: null, right: 0, max: 0, log: null });
  /** The draft of the scene after this one. */
  const onward = (x) => ({ ...x, i: x.i + 1, intro: true, sum: { right: x.sum.right + x.right, max: x.sum.max + x.max }, ...freshScene() });
  const path = p.pathAt || 0; // restarted elsewhere meanwhile (another tab or device): nothing of this story is written any more
  let outdated = false;
  const load = async (opts) => { const x = await loadDraft(draftKey, opts); return !x || (x.path || 0) !== path ? null : x.over ? onward(x) : x; };
  const saved = await load();
  const savedToday = saved && await load({ sameDay: true });
  const megaStart = again < scenes.length ? again || 0 : 0;
  let i = !replay ? Math.min(p.storyStep, scenes.length) : savedToday?.replay && !(mega && savedToday.i !== megaStart) ? savedToday.i : mega ? megaStart : 0;
  const fits = saved && saved.i === i && !!saved.replay === replay && (!replay || savedToday);
  let d = fits ? { ...freshScene(), ...saved } : { i, replay, intro: false, sum: { right: 0, max: 0 }, round: null, ...freshScene() };
  // The recall round was open when you left: it goes on where it was, on the same day.
  const openRound = savedToday?.round?.kind === 'end' ? savedToday : null;
  if (openRound) { d = openRound; i = scenes.length; }
  const write = (value) => db.atomic(['progress', 'kv'], async (t) => {
    if (((await t.get('progress', id))?.pathAt || 0) === path) t.put('kv', { key: `draft:${draftKey}`, value, at: Date.now() });
  });
  const save = () => write({ ...d, path }).catch(() => {}); // the story goes on, even when the device can't save
  if (d.round && !savedToday) d.round.log = null; // that day has its own entry in the study log
  const timer = activeTimer(savedToday && d.round ? d.round.ms || 0 : d.log?.day === dayKey() ? d.log.ms : 0);

  /* ---- the frame ---- */
  markBlock(root, lb);
  const subject = subjectOfBlock(id);
  const openIntro = introSheet(lb, { lang, backLabel: 'Back to the scene' });
  const introBtn = h('button', { class: 'intro-btn', hidden: true, 'aria-haspopup': 'dialog', onclick: () => openIntro(root, 'Back to the scene') }, icon('knowledge', 20), 'Intro');
  const leave = () => goBack(mega ? '/' : `/lb/${id}`);
  const head = sceneHead({ lb, lang, subject, scenes, withRound, intro: introBtn,
    close: h('button', { class: 'iconbtn', 'aria-label': 'Close, your place is kept', onclick: leave }, icon('close', 20)) });
  const stage = h('div');
  const mark = (phase, ...where) => { root.dataset.phase = phase; head.set(phase, ...where); };
  const restartBtn = h('button', { class: 'btn ghost block restart-btn', hidden: true, onclick: () => restartAfterAsking(lb, { before: async () => {
    lock();
    await ending; // the scene that just ended is saved first
    if (d.round && timer.ms() > 20000) await logRound().catch(() => {});
    await logScene().catch(() => {});
    finished = true;
  } }) }, 'Restart block');
  root.append(head.el, stage, restartBtn);
  let lead = mega ? takeLead() : null; // the expedition's words, above the first thing you do
  if (lead && d.told === lead.dataset.text && (d.intro || i)) lead = null; // read already, before you left

  function show(body, focus) {
    stage.replaceChildren(body);
    window.scrollTo({ top: 0 });
    focusOn(focus || body.querySelector('h1, h2, .section-title'));
  }
  const takeOnce = () => { const l = lead; lead = null; if (l) d.told = l.dataset.text; return l; };

  // How much of the current scene is done: its text parts, the question, the tasks.
  function setProgress() {
    // There from the moment there is something to restart. A block you passed is only read again ("Replay story").
    restartBtn.hidden = p.examPassed || (i >= scenes.length ? !d.round : !i && d.shown < 2 && !d.solved);
    if (i >= scenes.length) return mark(d.round ? 'round' : 'done', scenes.length, d.round ? d.round.k / d.round.list.length : 1, d.round ? `Last questions, question ${d.round.k + 1}` : 'Story complete');
    const sc = scenes[i], parts = partsOf(sc.narration).length, tasks = d.tasks?.list.length ?? tasksOf(sc).length + (rhythm.practice && i ? 1 : 0);
    const units = parts + (sc.challenge ? 1 : 0) + tasks;
    const done = d.solved ? parts + (sc.challenge ? 1 : 0) + (d.tasks?.k || 0) : d.shown - 1;
    mark(d.round ? 'recall' : d.solved ? 'practice' : 'scene', i, done / units, `Scene ${i + 1} of ${scenes.length}`);
    return undefined;
  }

  /* ---- time: one entry per scene in the study log, written again as the scene goes on ---- */
  let paused = false;
  async function logScene() {
    if (paused || i >= scenes.length || d.round || !(d.intro || i)) return;
    const today = dayKey();
    if (d.log?.day !== today) { if (d.log) timer.reset(); d.log = { id: uid(), day: today, ms: 0 }; }
    d.log.ms = timer.ms();
    if (d.log.ms < 5000 && !d.max) return;
    await logActivity({ id: d.log.id, type: 'scene', ms: d.log.ms, score: d.right, max: d.max, blockId: id, topicId: lb.topicId });
  }
  /** The same for a round of questions; its result comes with the last answer. */
  function logRound(result = {}) {
    const r = d.round, today = dayKey();
    if (r.log?.day !== today) { if (r.log) timer.reset(); r.log = { id: uid(), day: today }; }
    return logActivity({ id: r.log.id, type: 'echo', ms: timer.ms(), blockId: id, topicId: lb.topicId, ...result });
  }
  const onLeave = () => {
    if (d.round && timer.ms() > 20000) logRound().catch(() => {}); // left halfway: the time counts already
    if (d.round) d.round.ms = timer.ms();
    logScene().catch(() => {});
    save();
  };
  const onVisible = () => {
    if (document.hidden) return onLeave();
    if (d.round || finished || dayKey() === openedOn) return;
    // Left open overnight: the Mega Story begins its new day at home, a single story comes back in with the recall questions.
    if (mega) location.replace('#/'); else render();
  };
  document.addEventListener('visibilitychange', onVisible);
  const cleanup = () => { document.removeEventListener('visibilitychange', onVisible); if (!finished) onLeave(); timer.stop(); };
  let finished = false;

  /* ---- introduction ---- */
  function showIntro() {
    introBtn.hidden = restartBtn.hidden = true;
    mark('intro', i, 0, 'Introduction');
    show(introScreen(lb, {
      lead: takeOnce(), lang, startLabel: i || d.solved || d.shown > 1 ? `Go on with scene ${i + 1} of ${scenes.length}` : 'Begin the story',
      onMore: () => openIntro(root, 'Back'),
      onStart: async () => {
        if (!d.intro && !d.log) {
          logActivity({ type: 'intro', ms: timer.ms(), blockId: id, topicId: lb.topicId }).catch(() => {});
          timer.reset();
        }
        d.intro = true;
        save();
        enter();
      },
    }));
  }

  /** Into the current scene, exactly where you were. */
  function enter() {
    if (d.solved) return practise();
    const back = d.shown > 1 && !lead; // left in the middle of the text
    showScene();
    // It opens at the top and glides down to the part you were reading, so you see where it is.
    if (back) requestAnimationFrame(() => scrollTo([...stage.querySelectorAll('.story-part')].at(-1), 'start'));
    return undefined;
  }

  /* ---- a scene ---- */
  function showScene() {
    introBtn.hidden = false;
    const sc = scenes[i], parts = partsOf(markTerms(sc.narration, lb.terms, sc.challenge));
    const body = h('div', { class: 'fade-in stack' },
      takeOnce(),
      sceneTitle(scenes, i, { lang, subject }),
      sc.figure >= 0 && lb.figures?.[sc.figure] ? figureEl(lb.figures[sc.figure]) : null);
    const part = (k) => h('div', { class: 'narration story-part', lang }, parts[k].map((t) => h('p', null, rich(t))));
    const more = h('button', { class: 'btn primary block', onclick: () => {
      const next = part(d.shown);
      next.classList.add('fade-in');
      more.before(next);
      d.shown++;
      save(); setProgress();
      if (d.shown >= parts.length) { more.remove(); end(); }
      focusOn(next);
      scrollTo(next, 'start');
    } }, 'Read on');
    d.shown = Math.min(d.shown, parts.length);
    for (let k = 0; k < d.shown; k++) body.append(part(k));
    show(body);
    if (d.shown < parts.length) body.append(more); else end();
    setProgress();

    function end() {
      if (current) body.append(drawingSlot(id, (figs) => figs.filter((x) => x.scene === i).map(drawingEl)));
      body.append(sc.challenge ? question(sc) : h('button', { class: 'btn primary block', onclick: () => { d.solved = true; practise(); } }, 'Go on'));
    }
  }

  function question(sc) {
    const c = sc.challenge;
    const guess = c.guess ? h('div', { class: 'guess' }, h('b', null, 'Guess first'), h('span', null, 'Guessing is fine here. The story answers it next.')) : null;
    const last = !tasksOf(sc).length && !(rhythm.practice && i); // nothing follows in this scene
    const nextLabel = last ? endLabel() : 'Practise it';
    const answered = (ok) => {
      if (d.solved) return;
      d.solved = true;
      d.max++; if (ok) d.right++;
      save(); setProgress();
      if (last) sceneEnd(box);
    };
    if (c.exercise) { // a real exercise: type the answer, checked automatically
      const worked = workedExampleCard(lb, { collapsed: true, start: i });
      const box = h('div', { class: 'stack story-question' }, guess, taskCard({ type: 'number', prompt: c.prompt, explain: c.explain, ...c.exercise }, {
        kicker: 'Exercise', lang, nextLabel, onNext: practise,
        onAnswer: ({ ok, sure }) => { worked?.remove(); answered(ok && sure !== false && !box.dataset.looked); },
      }), worked);
      worked?.addEventListener('click', () => { box.dataset.looked = '1'; }); // solved with an example open: not a first try
      return box;
    }
    const box = h('div', { class: 'stack story-question' }, pickCard(c, {
      note: guess, lang, retry: true, wrong: d.wrong, nextLabel, onNext: practise,
      onWrong: (text) => { d.wrong.push(text); save(); },
      onAnswer: ({ first }) => {
        // Only a question that can come back: a scene with practice tasks sends those instead (itemsOf in core/memory.js).
        if (!sc.practice?.length) recordAnswer({ blockId: id, key: keyFor('s', c.prompt), ok: first, sure: null });
        answered(first);
      },
    }));
    return box;
  }

  const endLabel = () => (i + 1 < scenes.length ? 'Next scene' : withRound ? 'To the last questions' : 'Finish the story');

  /* ---- practice: the scene's tasks, without the text in view, and one question from earlier ---- */
  async function practise() {
    const n = tasksOf(scenes[i]).length;
    if (!d.tasks) {
      const list = tasksOf(scenes[i]).map((task) => ({ key: keyFor('p', task.prompt), blockId: id, from: '' }));
      const old = rhythm.practice && !d.over ? recall.earlier(i) : null;
      if (old) list.push(...packList([old]));
      d.tasks = { list, k: 0 };
      save();
    }
    const list = await unpackList(d.tasks.list, lb);
    introBtn.hidden = false;
    const step = () => {
      const k = d.tasks.k, x = list[k];
      if (!x) return nextScene();
      setProgress();
      askTask(x, {
        kicker: x.from ? `Do you still know? ${x.from}` : `Practice ${k + 1} of ${n}`,
        nextLabel: k + 1 < list.length ? 'Next' : endLabel(),
        onNext: step,
        onResult: (ok, change, box) => {
          if (!change) { d.max++; d.tasks.k++; }
          if (ok) d.right++;
          save(); setProgress();
          if (k + 1 >= list.length) sceneEnd(box, change); else logScene().catch(() => {});
        },
      });
    };
    step();
  }

  /** One practice task. onResult(ok, change, box): change = you counted your own wording as right afterwards. */
  function askTask(x, { kicker, intro = null, nextLabel, onNext, onResult }) {
    const sc = x.blockId === id ? scenes[x.scene] : null;
    let looked = false, answered = false;
    const text = sc ? h('details', { class: 'card reread', ontoggle: () => { looked = true; } },
      h('summary', null, 'Read the scene again', icon('down', 20)),
      h('div', { class: 'narration', lang }, sc.narration.map((t) => h('p', null, rich(t)))),
      current ? drawingSlot(id, (figs) => figs.filter((f) => f.scene === x.scene).map(drawingEl)) : null) : null;
    const onAnswer = ({ ok, sure = null, change }) => {
      recordAnswer({ blockId: x.blockId, key: x.key, ok, sure: looked ? false : sure, change });
      recall.answered(x.key, ok);
      onResult?.(ok, answered, box);
      answered = true;
    };
    const card = x.task.type === 'choice' ? pickCard(x.task, { kicker, lang, nextLabel, onNext, onAnswer })
      : taskCard(x.task, { kicker, lang, nextLabel, onNext, onAnswer });
    const box = h('div', { class: 'stack' }, takeOnce(), intro, card, text);
    show(box, box.querySelector('.card'));
  }

  /* ---- the end of a scene ---- */
  let recut = false; // the block got other scenes while this story was open
  let ending = null; // what the Mega Story has waiting: { leave, left }, worked out while you read the last explanation
  let scenesPer = mega ? parseInt(query().get('scenes'), 10) || 0 : 0;
  let played = 0, legAtStart = null;

  /** Counts the scene as done as soon as its last answer is given, and offers a pause next to "Next scene". */
  async function sceneEnd(box, change = false) {
    if (change) return logScene();
    d.over = true;
    save();
    const atStep = scenesPer && played + 1 >= scenesPer;
    const day = h('p', { class: 'day-line num' }, '\u00a0');
    const left = scenes.length - i - 1;
    const foot = h('div', { class: 'scene-end stack' },
      left ? h('button', { class: 'btn ghost block', onclick: pause }, 'Pause here') : null,
      h('p', { class: 'day-line' }, left ? `${i + 1} of ${scenes.length} scenes done` : 'All scenes done'), mega ? day : null);
    const own = box.querySelector('.reread');
    if (own) own.before(foot); else box.append(foot);
    ending = (async () => {
      await logScene();
      // Opened offline after an app update, the story may have got its new scenes meanwhile: your place counts in those.
      const latest = (await getBlock(id))?.story?.scenes || scenes;
      recut = latest.length !== scenes.length;
      const step = recut ? newStep(scenes, latest, i + 1) : i + 1;
      if (!replay) {
        await updateProgress(id, (pp) => {
          outdated = (pp.pathAt || 0) !== path;
          if (outdated) return;
          if (recut) pp.storyOf = latest.length;
          pp.storyStep = Math.max(pp.storyStep, step);
          pp.storyAt = pp.lastPlayed = Date.now();
        });
      }
      if (outdated) return {};
      if (again != null && step > again) await setReplay(id, again = step >= latest.length ? null : step);
      if (!mega) return {};
      await new Promise((r) => setTimeout(r, 60)); // the explanation is on the screen first
      const now = await megaDay();
      if (!now) return {};
      day.textContent = leftToday(now.left);
      // A short day ends with the scene in which its minutes are up. (After the last scene the recall round belongs to it.)
      if (now.ep.mini && now.ep.state === 'complete' && left) {
        const next = [...box.querySelectorAll('.btn.primary')].at(-1);
        if (next) next.textContent = 'Finish the 5 minutes';
        return { now, leave: true };
      }
      return atStep && left ? { now, ...(await stepEnd(now)) } : { now };
    })().catch((e) => { console.warn('Scene end:', e); return {}; });
  }

  /** At the end of a Mega Story step: is something due there, or does this story simply go on? */
  async function stepEnd({ ctx, plan, ep }) {
    if (ep.state === 'complete') return { leave: true };
    if (ep.leg && (ep.leg.left <= 0 || (legAtStart != null && ep.leg.n > legAtStart))) return { leave: true };
    const ask = plan.rhythm.echoes, only = new Set(plan.subjects.flatMap((s) => s.st.blocks.map((b) => b.id)));
    if (ask && ep.steps > (ep.echoAt || 0)) {
      if (ep.steps === 1 && (await warmupItems(1, only)).items.length) return { leave: true };
      if ((await questionsNow(plan, 1)).length) return { leave: true };
    }
    const { episode: step } = await nextStep(ctx, { plan, mini: ep.mini });
    return step?.block?.id === id && /#\/story\//.test(step.href) ? { step } : { leave: true };
  }

  /** While the next screen is worked out, one tap is enough. */
  const lock = () => stage.querySelectorAll('.btn').forEach((b) => { b.disabled = true; });
  async function nextScene() {
    if (!ending) { d.solved = true; await sceneEnd(stage); } // a scene without any question
    lock();
    await logScene().catch(() => {}); // the time you read the last explanation
    const end = await ending;
    ending = null;
    if (!root.isConnected) return;
    if (outdated) { finished = true; return render(); } // restarted elsewhere: from the beginning
    d = onward(d);
    i = d.i;
    timer.reset();
    paused = false;
    if (i >= scenes.length) return finish();
    if (recut) { finished = true; await clearDraft(draftKey); if (!end.leave) return render(); } else save(); // on with the new scenes
    played++;
    if (end.leave) { await stepDone(); return location.replace('#/mega'); }
    if (end.step) {
      // The next step is this story again: count it and stay here.
      await stepDone(); await startStep(end.step);
      played = 0;
      scenesPer = parseInt(new URLSearchParams(end.step.href.split('?')[1]).get('scenes'), 10) || scenesPer;
    }
    legAtStart ??= end.now?.ep.leg?.n ?? null;
    showScene();
  }

  async function pause() {
    lock();
    await logScene().catch(() => {});
    const end = await ending;
    if (!root.isConnected) return;
    paused = true;
    mark('pause', i, 1, `Scene ${i + 1} of ${scenes.length}`);
    introBtn.hidden = restartBtn.hidden = true;
    const next = scenes[i + 1];
    show(h('div', { class: 'fade-in stack' },
      h('h1', null, 'Take your time'),
      h('p', { class: 'muted' }, `Everything is kept: ${i + 1} of ${scenes.length} scenes, your answers and your place. There is no hurry to come back.`),
      h('div', { class: 'card' }, h('div', { class: 'small muted' }, `You go on with scene ${i + 2}`), next.heading ? h('b', { lang }, rich(next.heading)) : null),
      end?.now ? h('p', { class: 'day-line num' }, leftToday(end.now.left)) : null,
      h('button', { class: 'btn primary block', onclick: nextScene }, 'Go on now'),
      h('button', { class: 'btn ghost block', onclick: async () => {
        d = onward(d);
        finished = true;
        await save();
        leave();
      } }, mega ? 'Stop for now' : 'Back to the block')));
  }

  /* ---- rounds of questions: when you come back on another day, and at the end ---- */
  // At the end a wrong one comes back once. On coming back each is asked once, then the story goes on.
  async function playRound(done) {
    const list = await unpackList(d.round.list, lb), r = d.round;
    if (list.length !== r.list.length) { r.list = packList(list); r.k = Math.min(r.k, list.length); }
    const opening = r.kind === 'opening';
    const step = async () => {
      if (r.k >= list.length) {
        lock();
        await logRound({ score: r.score, max: r.max });
        timer.reset();
        return done(r.score, r.max);
      }
      const x = list[r.k], second = r.again.includes(x.key);
      setProgress();
      askTask(x, {
        kicker: second ? 'Once more' : opening ? `Question ${r.k + 1} of ${r.max}. ${x.from}` : `Last questions: ${r.k + 1} of ${r.max}`,
        intro: opening && r.k === 0 ? h('p', { class: 'muted' }, `Good to have you back. ${r.max === 1 ? 'One short question' : `${r.max} short questions`} on what you did last time, then scene ${i + 1}.`) : null,
        nextLabel: r.k + 1 < list.length ? 'Next' : opening ? `Go on with scene ${i + 1}` : 'Next',
        onNext: step,
        onResult: (ok, change) => {
          if (!change) r.k++;
          if (!second && ok) r.score++;
          if (!second && !opening) {
            if (!ok) { list.push(x); r.again.push(x.key); } else if (change) { list.splice(list.lastIndexOf(x), 1); r.again = r.again.filter((k) => k !== x.key); }
            r.list = packList(list);
          }
          save();
        },
      });
    };
    step();
  }
  const newRound = (kind, list) => ({ kind, list: packList(list), k: 0, score: 0, max: list.length, again: [] });

  /** An unfinished story from an earlier day: a few questions on the finished scenes, then on you go. */
  async function openAgain(then) {
    if (d.round?.kind !== 'opening') {
      const list = recall.opening(i);
      d.round = list.length ? newRound('opening', list) : null;
    }
    const over = async () => { d.round = null; await updateProgress(id, (pp) => { pp.recalledOn = dayKey(); }); await save(); then(); };
    if (!d.round) return over();
    introBtn.hidden = false;
    playRound(over);
  }

  async function finish() {
    if (!replay) {
      await updateProgress(id, (pp) => { outdated = (pp.pathAt || 0) !== path; if (!outdated) pp.storyDone = true; });
      if (outdated) { finished = true; return render(); }
      await logActivity({ type: 'story', ms: 0, blockId: id, topicId: lb.topicId });
    }
    const list = recall.round();
    d.round = withRound && list.length >= 3 ? newRound('end', list) : null;
    await save();
    if (d.round) playRound(finale); else finale();
    return undefined;
  }

  async function finale(score, max) {
    finished = true;
    d.round = null;
    await clearDraft(draftKey);
    if (mega) await stepDone();
    introBtn.hidden = true;
    setProgress();
    if (!replay) toast('Story done · block exam unlocked', 'good');
    const [on, now] = await Promise.all([mega ? null : wayOn(lb), mega ? megaDay().catch(() => null) : null]);
    const facts = [`${scenes.length} scenes`, d.sum.max ? `${d.sum.right} of ${d.sum.max} questions right` : ''].filter(Boolean).join(', ');
    show(h('div', { class: 'fade-in stack' },
      h('h1', { class: 'center' }, 'Story complete'),
      h('p', { class: 'center muted' }, `${facts}.${max ? ` Last questions: ${score} of ${max} remembered${score < max ? ', the others come back soon' : ''}.` : ''}`),
      lb.story.ending ? h('div', { class: 'narration muted', lang }, h('p', null, rich(lb.story.ending))) : null,
      now ? h('p', { class: 'day-line num' }, leftToday(now.left)) : null,
      mega ? megaLink() : on ? stepButton(on) : null,
      h('div', { class: 'card' }, h('div', { class: 'section-title' }, 'Remember'), h('ul', { class: 'keypoints', lang }, lb.keyPoints.map((k) => h('li', null, rich(k))))),
      h('a', { class: 'btn ghost block', href: `#/lb/${id}` }, 'Back to the block')));
  }

  // Every block opens with its introduction, once. From later scenes it is one tap away (and on the block page: ?intro=1).
  const start = () => (query().get('intro') === '1' || (!i && !d.intro) ? showIntro() : enter());
  if (openRound) playRound(finale);
  else if (!scenes.length || i >= scenes.length) finish();
  else if (p.recall && !replay) openAgain(start);
  else start();
  return cleanup;
}
