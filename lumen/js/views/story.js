// The main progression: a scene-by-scene story with a decision at the end of each scene.
// Progress is saved after every scene, so it's fine to stop any time.
import { icon } from '../core/icons.js';
import { h, dots, rich, feedback, shuffleOptions, shuffle, vibrate, toast } from '../core/ui.js';
import { getBlock, getBlocks, getProgress, updateProgress, logActivity } from '../core/store.js';
import { go, query } from '../core/router.js';
import { mathInput } from '../math/input.js';
import { figureEl } from './figure.js';
import { drawingsFor, drawingEl, formulaDrawings } from './drawing.js';
import { stepDone, getReplay, setReplay } from '../matura/mega.js';
import { takeLead } from './common.js';
import { checkAnswer, calc, parse, toTex } from '../math/expr.js';
import { localDecimals, isGerman } from '../math/decimals.js';
import { recordAnswer, keyFor, getMem, practiceOf } from '../core/memory.js';
import { taskCard } from '../core/task.js';
import { getRhythm } from '../matura/rhythm.js';
import { workedExampleCard, symbolCard } from './examples.js';
import { tex } from '../math/render.js';

export default async function storyView(root, { id }) {
  const lb = await getBlock(id);
  if (!lb) return go('/');
  const p = await getProgress(id);
  const scenes = lb.story.scenes;
  const drawings = await drawingsFor(id);
  const introDrawing = () => drawings.filter((d) => d.scene === 'intro').map(drawingEl);
  let again = p.storyDone && !p.examPassed ? await getReplay(id) : null; // replaying before the next exam try
  let i = p.storyDone ? (query().get('mega') === '1' && again < scenes.length ? again || 0 : 0) : Math.min(p.storyStep, scenes.length - 1);
  const replay = p.storyDone;
  let sceneStart = Date.now();
  let firstTry = true;
  let right = 0, tasks = 0; // practice in this scene
  const rhythm = await getRhythm(); // how much practice (Edit Mega Story)
  const tasksOf = (sc) => (sc.practice || []).slice(0, rhythm.practice);
  const recall = await recaller(lb, rhythm);
  // Mega Story episode: play a few scenes, then hand back to the campaign.
  const mega = query().get('mega') === '1';
  const episodeScenes = mega ? parseInt(query().get('scenes'), 10) || 0 : 0;
  let playedThisEpisode = 0;
  const exit = mega ? '#/' : `#/lb/${id}`;

  const head = h('div', { class: 'topbar story-head' },
    h('a', { class: 'iconbtn', href: exit, 'aria-label': 'Close' }, icon('close', 20)),
    h('div', { class: 'grow' }),
    h('button', { class: 'intro-btn', hidden: '', 'aria-haspopup': 'dialog', onclick: () => openIntro() }, icon('knowledge', 20), 'Intro'));
  const stage = h('div');
  root.append(head, stage);

  const setDots = () => head.children[1].replaceChildren(dots(scenes.length, i, i));

  // The block's introduction: why it's worth it, what you'll be able to do, a first example — then the story.
  // Blocks made before intros existed fall back to their overview and key points.
  // lookup: opened from a later scene, so the wording fits and the opening setting is left out.
  function introParts(lookup = false) {
    const intro = lb.intro || {};
    const hook = intro.hook || lb.overview[0] || '';
    const goals = intro.goals?.length ? intro.goals : lb.keyPoints.slice(0, 3);
    const formulas = lb.math?.formulas || [];
    const example = lb.examples?.[0];
    return [
      hook ? h('p', { class: 'narration', style: { margin: 0, fontSize: '1.08rem' } }, rich(hook)) : null,
      introDrawing(),
      intro.why ? h('div', { class: 'small muted' }, '', rich(intro.why)) : null,
      goals.length ? h('div', { class: 'card' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, intro.goals?.length ? 'After this block you can' : 'In this block'),
        h('ul', { class: 'keypoints' }, goals.map((g) => h('li', null, rich(g))))) : null,
      formulas.length ? symbolCard(lb, { h, rich }) : null,
      formulas.length ? h('div', { class: 'card' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, 'Key formulas'),
        formulas.map((f, k) => h('div', { class: 'formula' }, f.name ? h('div', { class: 'small muted' }, f.name) : null, tex(f.latex, true), formulaDrawings(drawings, k), f.explain ? h('div', { class: 'small faint' }, rich(f.explain)) : null))) : null,
      example ? h('div', { class: 'card' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, `Example${example.concept ? ` · ${example.concept}` : ''}`),
        h('div', { style: { lineHeight: 1.55 } }, rich(example.example))) : null,
      workedExampleCard(lb, { collapsed: true, label: lookup ? 'See a worked example' : 'See a worked example before you start' }),
      lb.story.setting && !lookup ? h('div', { class: 'narration muted' }, h('p', null, rich(lb.story.setting))) : null,
    ];
  }

  // The introduction in a sheet over any scene. It is built once and only hidden, so the scene below keeps its
  // answers and the sheet opens again where you left it.
  let introSheet = null;
  function openIntro() {
    if (!introSheet) {
      const close = () => introSheet.close();
      introSheet = h('dialog', { class: 'sheet tall', 'aria-label': `Introduction: ${lb.title}` },
        h('div', { class: 'sheet-head' },
          h('div', { class: 'grow' }, h('div', { class: 'section-title', style: { margin: 0 } }, 'Introduction'), h('h2', null, lb.title)),
          h('button', { class: 'iconbtn', 'aria-label': 'Close introduction', autofocus: '', onclick: close }, icon('close', 20))),
        h('div', { class: 'stack sheet-body' }, introParts(true), h('button', { class: 'btn primary block', onclick: close }, 'Back to the scene')));
      introSheet.addEventListener('click', (e) => { if (e.target === introSheet) close(); });
      root.append(introSheet);
    }
    introSheet.showModal();
  }

  function showIntro() {
    const introStart = Date.now();
    stage.replaceChildren(h('div', { class: 'fade-in stack' },
      mega ? takeLead() : null,
      h('div', { class: 'section-title' }, lb.title),
      h('h1', null, lb.story.title || lb.title),
      introParts(),
      h('button', { class: 'btn primary block', style: { minHeight: '54px' }, onclick: () => {
        logActivity({ type: 'intro', ms: Date.now() - introStart, blockId: id, topicId: lb.topicId });
        showScene();
      } }, i ? `Continue — scene ${i + 1} of ${scenes.length}` : 'Begin the story')));
    window.scrollTo({ top: 0 });
  }

  function showScene() {
    setDots();
    head.lastChild.hidden = false;
    const sc = scenes[i];
    const body = h('div', { class: 'fade-in stack' },
      mega ? takeLead() : null,
      h('div', { class: 'section-title' }, `Scene ${i + 1} of ${scenes.length}`),
      sc.heading ? h('h2', null, sc.heading) : null,
      sc.figure >= 0 && lb.figures?.[sc.figure] ? figureEl(lb.figures[sc.figure]) : null,
      h('div', { class: 'narration' }, sc.narration.map((t) => h('p', null, rich(t)))),
      drawings.filter((d) => d.scene === i).map(drawingEl));
    stage.replaceChildren(body);
    window.scrollTo({ top: 0 });
    sceneStart = Date.now();
    firstTry = true;
    right = tasks = 0;

    if (!sc.challenge) { body.append(h('button', { class: 'btn primary block', onclick: practise }, 'Continue')); return; }

    if (sc.challenge.exercise) {
      // A real exercise: type the answer, checked automatically.
      const ex = sc.challenge.exercise;
      const spec = ex.kind === 'expression' ? { kind: 'expression', vars: ex.vars, fn: (pt) => calc(ex.exprs[0], pt) }
        : ex.kind === 'set' ? { kind: 'set', values: ex.exprs.map((e) => calc(e)) } : { kind: 'number', value: calc(ex.exprs[0]) };
      const fb = h('div');
      let tries = 0, done = false;
      const inp = mathInput({ kind: ex.kind, vars: ex.vars, onSubmit: () => check() });
      const btn = h('button', { class: 'btn primary block', onclick: () => check() }, 'Check');
      function check() {
        if (done) return;
        const r = checkAnswer(inp.value(), spec);
        if (!r.ok && r.message) { fb.replaceChildren(h('div', { class: 'small', style: { color: 'var(--warn)' } }, r.message)); return; }
        tries++;
        inp.mark(r.ok);
        if (r.ok || tries >= 3) {
          done = true;
          if (!r.ok) firstTry = false;
          inp.disable(); btn.remove();
          vibrate(r.ok ? 15 : [30, 40, 30]);
          let answerTex = ex.exprs.map((e) => { try { return toTex(parse(e, { decimalComma: false })); } catch { return e; } }).join(';\\ ');
          if (isGerman(sc.narration.join(' '))) answerTex = localDecimals(answerTex, true);
          fb.replaceChildren(feedback(r.ok, r.ok ? 'Right!' : 'Not this time — here’s the answer:', `${r.ok ? '' : `$${answerTex}$ — `}${sc.challenge.explain}`),
            h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: practise }, nextLabel()));
        } else {
          firstTry = false;
          vibrate([30, 40, 30]);
          fb.replaceChildren(feedback(false, tries === 1 ? 'Not quite — check your calculation.' : 'Still not right. Look at the example in the text above — last try.', null));
        }
      }
      body.append(h('div', { class: 'stack', style: { marginTop: '1.5rem' } },
        h('div', { class: 'card' }, h('div', { class: 'small faint', style: { marginBottom: '.3rem' } }, 'Exercise'), h('b', null, rich(sc.challenge.prompt))),
        workedExampleCard(lb, { collapsed: true, start: i }),
        inp.el, btn, fb));
      return;
    }

    const { options, answer } = shuffleOptions(sc.challenge.options, sc.challenge.answer);
    const box = h('div', { class: 'stack', style: { marginTop: '1.5rem' } });
    const opts = h('div', { class: 'options' });
    const fb = h('div');
    let solved = false;
    options.forEach((text, k) => {
      const btn = h('button', { class: 'option', onclick: () => {
        if (solved) return;
        if (k === answer) {
          solved = true;
          recordAnswer({ blockId: id, key: keyFor('s', sc.challenge.prompt), ok: firstTry, sure: null });
          btn.classList.add('right', 'pop'); vibrate(15);
          opts.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          fb.replaceChildren(feedback(true, 'Right!', sc.challenge.explain),
            h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: practise }, nextLabel()));
          fb.lastChild.focus();
        } else {
          firstTry = false;
          btn.classList.add('wrong', 'shake'); btn.disabled = true; vibrate([30, 40, 30]);
          fb.replaceChildren(feedback(false, 'Not quite — try again.', null));
        }
      } }, rich(text));
      opts.append(btn);
    });
    box.append(h('div', { class: 'card' }, h('b', null, rich(sc.challenge.prompt))), opts, fb);
    body.append(box);
  }

  const nextLabel = () => (tasksOf(scenes[i]).length ? 'Practise it' : i + 1 < scenes.length ? 'Next scene' : 'Finish story');

  // After the scene's own question: its practice tasks, without the text in view, and one question from earlier.
  function practise() {
    const list = tasksOf(scenes[i]).map((task) => ({ task, key: keyFor('p', task.prompt), blockId: id, scene: i }));
    const old = rhythm.practice ? recall.earlier(i) : null;
    if (old) list.push(old);
    let k = 0;
    const show = () => {
      if (k >= list.length) return advance();
      const x = list[k++];
      askTask(x, {
        kicker: x === old ? `Do you still know? ${x.from}` : `Practice ${k} of ${tasksOf(scenes[i]).length}`,
        nextLabel: k < list.length ? 'Next' : i + 1 < scenes.length ? 'Next scene' : 'Finish story',
        onNext: show,
        onResult: (ok, change) => { if (!change) tasks++; if (ok) right++; },
      });
    };
    show();
  }

  function askTask(x, { kicker, nextLabel: label, onNext, onResult }) {
    const sc = x.blockId === id ? scenes[x.scene] : null;
    let looked = false, answered = false;
    const text = sc ? h('details', { class: 'card', ontoggle: () => { looked = true; } },
      h('summary', { class: 'small muted' }, 'Read the scene again'),
      h('div', { class: 'narration', style: { marginTop: '.8rem' } }, sc.narration.map((t) => h('p', null, rich(t)))),
      drawings.filter((d) => d.scene === x.scene).map(drawingEl)) : null;
    stage.replaceChildren(h('div', { class: 'stack' },
      mega ? takeLead() : null,
      taskCard(x.task, { kicker, nextLabel: label, onNext, onAnswer: ({ ok, sure }) => {
        recordAnswer({ blockId: x.blockId, key: x.key, ok, sure: looked ? false : sure });
        recall.answered(x.key, ok);
        onResult?.(ok, answered);
        answered = true;
      } }),
      text));
    window.scrollTo({ top: 0 });
  }

  // The end of a story: questions from all its scenes, first the ones you got wrong. A wrong one comes back once.
  function recallRound(done) {
    const list = recall.round();
    if (list.length < 3) return done();
    const startedAt = Date.now(), max = list.length, again2 = new Set();
    let k = 0, score = 0;
    const show = async () => {
      if (k >= list.length) {
        await logActivity({ type: 'echo', ms: Date.now() - startedAt, score, max, blockId: id, topicId: lb.topicId });
        return done(score, max);
      }
      const x = list[k++];
      const second = again2.has(x.key);
      askTask(x, {
        kicker: second ? 'Once more' : `Recall round: ${k} of ${max}`,
        nextLabel: 'Next',
        onNext: () => show(),
        onResult: (ok) => {
          if (second) return;
          if (ok) { score++; const j = list.lastIndexOf(x); if (j >= k) list.splice(j, 1); again2.delete(x.key); } else { list.push(x); again2.add(x.key); }
        },
      });
    };
    show();
  }

  async function advance() {
    const hadChallenge = !!scenes[i].challenge;
    i++;
    await logActivity({ type: 'scene', ms: Date.now() - sceneStart, score: right + (hadChallenge && firstTry ? 1 : 0), max: tasks + (hadChallenge ? 1 : 0), blockId: id, topicId: lb.topicId });
    if (!replay) {
      await updateProgress(id, (pp) => { pp.storyStep = Math.max(pp.storyStep, i); pp.storyAt = pp.lastPlayed = Date.now(); });
    }
    if (again != null && i > again) await setReplay(id, again = i >= scenes.length ? null : i);
    if (i >= scenes.length) return finish();
    playedThisEpisode++;
    if (episodeScenes && playedThisEpisode >= episodeScenes) return episodeBreak();
    showScene();
  }

  async function episodeBreak() {
    await stepDone();
    stage.replaceChildren(h('div', { class: 'fade-in stack center', style: { paddingTop: '1rem' } },
      h('h1', null, 'Step complete'),
      scenes[i]?.heading ? h('div', { class: 'card', style: { textAlign: 'left' } },
        h('div', { class: 'small faint' }, 'Coming up next…'),
        h('div', { class: 'narration hang', style: { fontWeight: 600 } }, `“${scenes[i].heading}”`)) : null,
      h('p', { class: 'muted' }, `${scenes.length - i === 1 ? 'One more scene' : `${scenes.length - i} more scenes`} of “${lb.story.title || lb.title}” left. Finish today: tomorrow an unfinished story starts again from the beginning.`),
      h('a', { class: 'btn primary block', href: '#/mega' }, 'Continue Mega Story'),
      h('button', { class: 'btn ghost block', onclick: () => { playedThisEpisode = -Infinity; showScene(); } }, 'Keep going with this story')));
  }

  async function finish() {
    if (mega) await stepDone();
    head.lastChild.hidden = true;
    head.children[1].replaceChildren(dots(scenes.length, scenes.length));
    if (!replay) {
      await updateProgress(id, (pp) => { pp.storyDone = true; });
      await logActivity({ type: 'story', ms: 0, blockId: id, topicId: lb.topicId });
    }
    recallRound((score, max) => finale(score, max));
  }

  function finale(score, max) {
    if (!replay) toast('Story done · block exam unlocked', 'good');
    window.scrollTo({ top: 0 });
    stage.replaceChildren(h('div', { class: 'fade-in stack' },
      h('h1', { class: 'center' }, 'Story complete'),
      max ? h('p', { class: 'center muted' }, `${score} of ${max} remembered in the recall round.${score < max ? ' The others come back tomorrow.' : ''}`) : null,
      lb.story.ending ? h('div', { class: 'narration muted' }, h('p', null, rich(lb.story.ending))) : null,
      h('div', { class: 'card' }, h('div', { class: 'section-title' }, 'Remember'), h('ul', { class: 'keypoints' }, lb.keyPoints.map((k) => h('li', null, rich(k))))),
      mega ? h('a', { class: 'btn primary block', href: '#/mega' }, 'Continue Mega Story') : null,
      h('a', { class: `btn block ${mega ? '' : 'primary'}`, href: `#/exam/lb/${id}${mega ? '?mega=1' : ''}` }, 'Take the block exam'),
      h('a', { class: 'btn block', href: `#/lb/${id}` }, 'Back to block')));
  }

  // Every block opens with its introduction; from later scenes it is one tap away (and on the block page: ?intro=1).
  if (i === 0 || query().get('intro') === '1') showIntro(); else showScene();
}

/** Picks what to ask again: wrong answers first, then what you haven't been asked for the longest time. */
async function recaller(lb, rhythm) {
  const mem = (await getMem(lb.id)).items;
  // Only tasks you meet in the scenes (all of them when the practice in the scenes is off).
  const shown = new Set((lb.story.scenes || []).flatMap((sc) => (sc.practice || []).slice(0, rhythm.practice || undefined).map((t) => keyFor('p', t.prompt))));
  const all = practiceOf(lb).filter((x) => shown.has(x.key)).map((x) => ({ ...x, blockId: lb.id, from: `From scene ${x.scene + 1}` }));
  const missed = new Set(all.filter((x) => mem[x.key]?.ok === false).map((x) => x.key));
  const last = new Map(all.map((x) => [x.key, mem[x.key]?.last || 0]));
  const asked = new Map(); // key → how often it was repeated in this sitting
  const order = (list) => shuffle(list).sort((a, b) => missed.has(b.key) - missed.has(a.key) || (asked.get(a.key) || 0) - (asked.get(b.key) || 0) || last.get(a.key) - last.get(b.key));
  const take = (x) => { if (x) asked.set(x.key, (asked.get(x.key) || 0) + 1); return x || null; };

  // The first scene has nothing earlier: ask about the block before it, if you have done its story.
  let before = null;
  const row = await getBlocks(lb.topicId);
  const prev = row[row.findIndex((b) => b.id === lb.id) - 1];
  if (prev && (await getProgress(prev.id)).storyDone) {
    const m = (await getMem(prev.id)).items;
    before = shuffle(practiceOf(prev)).sort((a, b) => (m[b.key]?.ok === false) - (m[a.key]?.ok === false) || (m[a.key]?.last || 0) - (m[b.key]?.last || 0))[0];
    if (before) before = { ...before, blockId: prev.id, from: `From “${prev.title}”` };
  }
  return {
    earlier: (scene) => (scene === 0 ? before : take(order(all.filter((x) => x.scene < scene))[0])),
    round: () => order(all).slice(0, rhythm.round),
    answered: (key, ok) => { if (ok) missed.delete(key); else missed.add(key); last.set(key, Date.now()); },
  };
}
