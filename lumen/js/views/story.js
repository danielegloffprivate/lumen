// The main progression: a scene-by-scene story with a decision at the end of each scene.
// Progress is saved after every scene, so it's fine to stop any time.
import { icon } from '../core/icons.js';
import { h, dots, rich, feedback, shuffleOptions, vibrate, toast } from '../core/ui.js';
import { getBlock, getProgress, updateProgress, logActivity } from '../core/store.js';
import { go, query } from '../core/router.js';
import { mathInput } from '../math/input.js';
import { figureEl } from './figure.js';
import { drawingsFor, drawingEl, formulaDrawings } from './drawing.js';
import { stepDone } from '../matura/mega.js';
import { takeLead } from './common.js';
import { checkAnswer, calc, parse, toTex } from '../math/expr.js';
import { localDecimals, isGerman } from '../math/decimals.js';
import { recordAnswer, keyFor } from '../core/memory.js';
import { workedExampleCard, symbolCard } from './examples.js';
import { tex } from '../math/render.js';

export default async function storyView(root, { id }) {
  const lb = await getBlock(id);
  if (!lb) return go('/');
  const p = await getProgress(id);
  const scenes = lb.story.scenes;
  const drawings = await drawingsFor(id);
  const introDrawing = () => drawings.filter((d) => d.scene === 'intro').map(drawingEl);
  let i = p.storyDone ? 0 : Math.min(p.storyStep, scenes.length - 1);
  const replay = p.storyDone;
  let sceneStart = Date.now();
  let firstTry = true;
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
  // open: the hook and the opening drawing already stand above (Mega Story), so leave them out here.
  // again: looked up from a later scene, so the wording fits and the opening setting is left out.
  function introParts(open = false, again = false) {
    const intro = lb.intro || {};
    const hook = intro.hook || lb.overview[0] || '';
    const goals = intro.goals?.length ? intro.goals : lb.keyPoints.slice(0, 3);
    const formulas = (lb.math?.formulas || []).slice(0, 3);
    const example = lb.examples?.[0];
    return [
      !open && hook ? h('p', { class: 'narration', style: { margin: 0, fontSize: '1.08rem' } }, rich(hook)) : null,
      open ? null : introDrawing(),
      intro.why ? h('div', { class: 'small muted' }, '', rich(intro.why)) : null,
      goals.length ? h('div', { class: 'card' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, intro.goals?.length ? 'After this block you can' : 'In this block'),
        h('ul', { class: 'keypoints' }, goals.map((g) => h('li', null, rich(g))))) : null,
      formulas.length ? symbolCard(lb, { h, rich }) : null,
      formulas.length ? h('div', { class: 'card' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, 'Key formulas'),
        formulas.map((f, k) => h('div', { class: 'formula' }, f.name ? h('div', { class: 'small muted' }, f.name) : null, tex(f.latex, true), formulaDrawings(drawings, k)))) : null,
      example ? h('div', { class: 'card' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, `Example${example.concept ? ` · ${example.concept}` : ''}`),
        h('div', { style: { lineHeight: 1.55 } }, rich(example.example))) : null,
      workedExampleCard(lb, { collapsed: true, label: again ? 'See a worked example' : 'See a worked example before you start' }),
      lb.story.setting && !again ? h('div', { class: 'narration muted' }, h('p', null, rich(lb.story.setting))) : null,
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
        h('div', { class: 'stack sheet-body' }, introParts(false, true), h('button', { class: 'btn primary block', onclick: close }, 'Back to the scene')));
      introSheet.addEventListener('click', (e) => { if (e.target === introSheet) close(); });
      root.append(introSheet);
    }
    introSheet.showModal();
  }

  function showIntro() {
    const introStart = Date.now();
    stage.replaceChildren(h('div', { class: 'fade-in stack' },
      h('div', { class: 'section-title' }, lb.title),
      h('h1', null, lb.story.title || lb.title),
      introParts(),
      h('button', { class: 'btn primary block', style: { minHeight: '54px' }, onclick: () => {
        logActivity({ type: 'intro', ms: Date.now() - introStart, blockId: id, topicId: lb.topicId });
        showScene();
      } }, 'Begin the story')));
  }

  function showScene() {
    setDots();
    head.lastChild.hidden = false;
    const sc = scenes[i];
    const body = h('div', { class: 'fade-in stack' },
      mega ? takeLead() : null,
      mega && i === 0 && introDrawing().length ? h('div', { class: 'stack' },
        h('div', { class: 'section-title' }, lb.title),
        lb.intro?.hook ? h('p', { class: 'narration', style: { margin: 0 } }, rich(lb.intro.hook)) : null,
        introDrawing()) : null,
      mega && i === 0 ? h('details', { class: 'card' }, h('summary', null, `About “${lb.title}”`), h('div', { class: 'stack' }, introParts(introDrawing().length > 0 && !!lb.intro?.hook))) : null,
      h('div', { class: 'section-title' }, `Scene ${i + 1} of ${scenes.length}`),
      sc.heading ? h('h2', null, sc.heading) : null,
      sc.figure >= 0 && lb.figures?.[sc.figure] ? figureEl(lb.figures[sc.figure]) : null,
      h('div', { class: 'narration' }, sc.narration.map((t) => h('p', null, rich(t)))),
      drawings.filter((d) => d.scene === i).map(drawingEl));
    stage.replaceChildren(body);
    window.scrollTo({ top: 0 });
    sceneStart = Date.now();
    firstTry = true;

    if (!sc.challenge) { body.append(h('button', { class: 'btn primary block', onclick: advance }, 'Continue')); return; }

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
            h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: advance }, i + 1 < scenes.length ? 'Next scene' : 'Finish story'));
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
            h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: advance }, i + 1 < scenes.length ? 'Next scene' : 'Finish story'));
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

  async function advance() {
    const hadChallenge = !!scenes[i].challenge;
    i++;
    await logActivity({ type: 'scene', ms: Date.now() - sceneStart, score: hadChallenge && firstTry ? 1 : 0, max: hadChallenge ? 1 : 0, blockId: id, topicId: lb.topicId });
    if (!replay) {
      await updateProgress(id, (pp) => { pp.storyStep = Math.max(pp.storyStep, i); pp.lastPlayed = Date.now(); });
    }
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
      h('p', { class: 'muted' }, `${scenes.length - i === 1 ? 'One more scene' : `${scenes.length - i} more scenes`} of “${lb.story.title || lb.title}” ${scenes.length - i === 1 ? 'is' : 'are'} waiting for a later step.`),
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
      toast('Story done · block exam unlocked', 'good');
    }
    stage.replaceChildren(h('div', { class: 'fade-in stack' },
      h('h1', { class: 'center' }, 'Story complete'),
      lb.story.ending ? h('div', { class: 'narration muted' }, h('p', null, rich(lb.story.ending))) : null,
      h('div', { class: 'card' }, h('div', { class: 'section-title' }, 'Remember'), h('ul', { class: 'keypoints' }, lb.keyPoints.map((k) => h('li', null, rich(k))))),
      mega ? h('a', { class: 'btn primary block', href: '#/mega' }, 'Continue Mega Story') : null,
      h('a', { class: `btn block ${mega ? '' : 'primary'}`, href: `#/exam/lb/${id}${mega ? '?mega=1' : ''}` }, 'Take the block exam'),
      h('a', { class: 'btn block', href: `#/lb/${id}` }, 'Back to block')));
  }

  // In the Mega Story you land in the scene itself; the introduction is one tap away above it.
  if (i === 0 && !mega) showIntro(); else showScene();
}
