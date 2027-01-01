// The building blocks of the story screen (story.js): introduction, text in steps, key words, progress, the pick-then-check question.
import { icon } from '../core/icons.js';
import { reveal as scrollTo } from '../core/motion.js';
import { h, rich, feedback, shuffleOptions, vibrate, keepParts } from '../core/ui.js';
import { openLayer } from '../core/layers.js';
import { slot } from '../core/look.js';
import { tex } from '../math/render.js';
import { drawingSlot, drawingEl, formulaDrawings } from './drawing.js';
import { workedExampleCard, symbolCard, exampleList } from './examples.js';
import { fold, sourceLine } from './common.js';

/* ---------------- text ---------------- */
const words = (t) => String(t).split(/\s+/).filter(Boolean).length;
const even = (t, sign) => t.split(sign).length % 2 === 1; // no $ or ** left open

/** One long paragraph (own material) in sentences; formulas and bold words are never cut. */
function sentences(t) {
  if (!window.Intl?.Segmenter) return [t];
  const out = [];
  for (const { segment } of new Intl.Segmenter('de', { granularity: 'sentence' }).segment(t)) {
    const last = out.at(-1);
    const joined = last != null && (!even(last, '$') || !even(last, '**') || words(last) < 4); // "z. B." is no sentence
    if (joined) out[out.length - 1] += segment; else out.push(segment);
  }
  return out.map((x) => x.trim());
}

/** A scene over 80 words in 2 or 3 parts of similar length: [[paragraph, …], …]. Shorter ones stay in one part. */
export function partsOf(narration) {
  const total = words(narration.join(' '));
  if (total <= 80) return [narration];
  const paras = narration.length > 1 ? narration : sentences(narration[0]);
  const n = Math.min(3, paras.length, Math.max(2, Math.ceil(total / 65)));
  if (n < 2) return [narration];
  // Every way to cut the paragraphs into n runs; the one whose longest run is shortest.
  const w = paras.map(words), sum = (a, b) => w.slice(a, b).reduce((x, y) => x + y, 0);
  let best = null;
  for (let a = 1; a < paras.length; a++) {
    for (let b = n === 3 ? a + 1 : paras.length; b <= (n === 3 ? paras.length - 1 : paras.length); b++) {
      const most = Math.max(sum(0, a), sum(a, b), sum(b));
      if (!best || most < best.most) best = { most, a, b };
    }
  }
  return [paras.slice(0, best.a), paras.slice(best.a, best.b), paras.slice(best.b)].filter((p) => p.length)
    .map((p) => (narration.length > 1 ? p : [p.join(' ')]));
}

const MARKED = /(\$\$[^$]+\$\$|\$[^$\n]+\$|\*[^*\n]+\*)/; // formulas and italics stay as they are
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** What a term may be called in the text: its full name, else its main noun ("Mittelpunkt" for "Mittelpunkt einer Strecke"). */
function namesOf(term) {
  const full = String(term).replace(/\$[^$]*\$|\([^)]*\)/g, ' ').split(/[/;,]/)[0].replace(/\s+/g, ' ').trim();
  const [a = '', b = ''] = full.split(' ');
  const noun = !b || /^\p{Ll}/u.test(b) ? a : /(e|er|es|en)$/.test(a) ? b : '';
  return [...new Set([full, /^\p{Lu}/u.test(noun) ? noun : ''])].filter((x) => x.length > 3);
}
/** A scene that marks no key word gets its first mention of up to three of the block's terms in bold, the question's own first. */
export function markTerms(narration, terms = [], challenge = null) {
  if (narration.some((p) => p.includes('**'))) return narration;
  const asked = challenge ? [challenge.prompt, ...(challenge.options || []), challenge.explain].join(' ').toLowerCase() : '';
  const list = terms.flatMap((t) => { const names = namesOf(t.term); return names.length ? [{ names, asked: names.some((x) => asked.includes(x.toLowerCase())) }] : []; })
    .sort((a, b) => b.asked - a.asked);
  const out = [...narration];
  let n = 0;
  for (const { names } of list) {
    if (n >= 3) break;
    const re = new RegExp(`(?<![\\p{L}\\p{N}-])(${names.map(esc).join('|')})(e|en|er|es|n|s)?(?![\\p{L}\\p{N}])`, 'iu');
    find: for (let k = 0; k < out.length; k++) {
      const bits = out[k].split(/(\*\*[^*]+\*\*)/).flatMap((x, i) => (i % 2 ? [x, ''] : x.split(MARKED))); // odd = leave alone
      for (let j = 0; j < bits.length; j++) {
        if (/^(\$|\*)/.test(bits[j]) || !re.test(bits[j])) continue;
        bits[j] = bits[j].replace(re, '**$&**');
        out[k] = bits.join('');
        n++;
        break find;
      }
    }
  }
  return out;
}

/* ---------------- progress ---------------- */
/** One segment per scene, plus a last one for the recall round. set(scene, part of it that is done, text). */
export function storyProgress(scenes, withRound) {
  const segs = Array.from({ length: scenes + (withRound ? 1 : 0) }, () => h('i', null, h('b')));
  const el = h('div', { class: 'story-bar', role: 'progressbar', 'aria-label': 'Story progress', 'aria-valuemin': '0', 'aria-valuemax': '100' }, segs);
  return {
    el,
    set(k, part, text) {
      segs.forEach((s, j) => { s.firstChild.style.transform = `scaleX(${j < k ? 1 : j === k ? Math.max(0.04, Math.min(1, part)) : 0})`; });
      el.setAttribute('aria-valuenow', String(Math.round(((k + Math.min(1, part)) / segs.length) * 100)));
      el.setAttribute('aria-valuetext', text);
    },
  };
}

/**
 * The head of a story: X, progress, "Intro". set(phase, at, part, text) goes to the bar and to the look.
 * phase: intro, scene, practice, recall (questions on coming back), pause, round (the last questions), done.
 */
export function sceneHead({ lb, lang, subject, scenes, withRound, close, intro }) {
  const progress = storyProgress(scenes.length, withRound);
  const data = {
    phase: 'intro', at: 0, part: 0, text: '', scenes: scenes.length, steps: scenes.length + (withRound ? 1 : 0), heading: '',
    title: lb.title, lang, subject, parts: { close, progress: progress.el, intro },
  };
  const head = keepParts(slot('sceneHead', data, nightScene), data.parts);
  return {
    el: head.el,
    set(phase, at, part, text) {
      progress.set(at, part, text);
      Object.assign(data, { phase, at, part: Math.max(0, Math.min(1, part)), text, heading: scenes[at]?.heading || '' });
      head.update(data);
    },
  };
}
const nightScene = ({ parts }) => ({ el: h('div', { class: 'topbar story-head' }, parts.close, h('div', { class: 'grow' }, parts.progress), parts.intro), update() {} });

/** "Scene 3 of 14" and its heading, at the top of each scene's text. */
export function sceneTitle(scenes, at, { lang, subject }) {
  const sc = scenes[at], parts = {
    kicker: h('div', { class: 'section-title' }, `Scene ${at + 1} of ${scenes.length}`),
    heading: sc.heading ? h('h2', { lang }, rich(sc.heading)) : null,
  };
  return keepParts(slot('sceneTitle', { at, scenes: scenes.length, before: scenes[at - 1]?.heading || '', lang, subject, parts }, nightTitle), parts).el;
}
const nightTitle = ({ parts }) => ({ el: h('div', { class: 'stack scene-title' }, parts.kicker, parts.heading), update() {} });

/* ---------------- the question with options ---------------- */
/**
 * Pick, change your mind, then "Check": a slip of the thumb never counts.
 * @param q    { prompt, options, answer, explain }
 * @param opts { kicker, note, lang, retry (try until it is right), wrong (texts already tried), nextLabel, onNext,
 *               onWrong(text), onAnswer({ ok, first }) }
 */
export function pickCard(q, { kicker, note, lang, retry = false, wrong = [], nextLabel, onNext, onWrong, onAnswer } = {}) {
  const { options, answer } = shuffleOptions(q.options, q.answer);
  let picked = -1, done = false, first = !wrong.length;
  const fb = h('div', { 'aria-live': 'polite' });
  const check = h('button', { class: 'btn primary block', disabled: true, onclick: () => submit() }, 'Check');
  const skip = retry ? null : h('button', { class: 'btn ghost', onclick: () => finish(false, 'That’s fine. This is the answer:') }, 'I don’t know');
  const btns = options.map((text, k) => h('button', { class: 'option', lang, 'aria-pressed': 'false', onclick: () => {
    if (done) return;
    picked = k;
    btns.forEach((b, j) => { b.classList.toggle('picked', j === k); b.setAttribute('aria-pressed', String(j === k)); });
    if (check.disabled) { check.disabled = false; reveal(check); }
  } }, rich(text)));
  const mark = (k, cls, say) => {
    btns[k].classList.remove('picked'); btns[k].classList.add(cls); btns[k].disabled = true;
    btns[k].append(h('span', { class: 'sr-only', lang: 'en' }, ` (${say})`));
  };
  options.forEach((text, k) => { if (wrong.includes(text)) mark(k, 'wrong', 'wrong'); });

  function submit() {
    if (done || picked < 0) return;
    if (picked === answer) return finish(true, 'Right!');
    first = false;
    vibrate([25, 30, 25]);
    mark(picked, 'wrong', 'your answer, wrong');
    btns[picked].classList.add('shake');
    if (!retry) return finish(false, 'Not quite');
    onWrong?.(options[picked]);
    picked = -1; check.disabled = true;
    fb.replaceChildren(feedback(false, 'Not quite. Try again.', null));
    reveal(fb);
  }
  function finish(ok, title) {
    done = true;
    if (ok) vibrate(12);
    btns.forEach((b) => { b.disabled = true; b.classList.remove('picked'); });
    mark(answer, 'right', 'right answer');
    check.remove(); skip?.remove();
    const say = feedback(ok, title, q.explain ? h('div', { lang }, rich(q.explain)) : null);
    const next = h('button', { class: 'btn primary block', onclick: onNext }, nextLabel);
    fb.replaceChildren(h('div', { class: 'stack' }, say, next));
    next.focus({ preventScroll: true });
    onAnswer?.({ ok, first: ok && first });
    reveal(fb);
  }
  return h('div', { class: 'stack fade-in' },
    kicker ? h('div', { class: 'section-title' }, kicker) : null, note,
    h('div', { class: 'card question', lang }, rich(q.prompt)),
    h('div', { class: 'options' }, btns), check, skip, fb);
}

/** Scrolls just enough that it can be seen, clear of the edge. */
export function reveal(el) {
  requestAnimationFrame(() => scrollTo(el, 'nearest'));
}

/* ---------------- the introduction ---------------- */
const goalsOf = (lb) => (lb.intro?.goals?.length ? lb.intro.goals : lb.keyPoints.slice(0, 3));
const hookOf = (lb) => lb.intro?.hook || lb.overview[0] || '';

/** One screen: what it is about, one picture, start. Everything else is one tap away ("Look at the whole introduction"). */
export function introScreen(lb, { lang, startLabel, onStart, onMore }) {
  const goal = goalsOf(lb)[0];
  return h('div', { class: 'fade-in stack intro-screen' },
    h('h1', { lang }, lb.story.title || lb.title),
    hookOf(lb) ? h('p', { class: 'narration', lang }, rich(hookOf(lb))) : null,
    sourceLine(lb) ? h('div', { class: 'narration theory', lang }, lb.overview.map((t) => h('p', null, rich(t)))) : null,
    lb.bookUrl ? h('a', { class: 'btn block', href: lb.bookUrl, target: '_blank', rel: 'noopener' }, icon('external', 18), 'Open the book') : null,
    goal ? h('p', { class: 'intro-goal', lang }, h('b', { lang: 'en' }, lb.intro?.goals?.length ? 'Goal: ' : 'In short: '), rich(goal)) : null,
    h('div', { class: 'intro-picture' }, drawingSlot(lb.id, (figs) => {
      const d = figs.find((x) => x.scene === 'intro') || figs.find((x) => x.scene === 0);
      return d ? drawingEl({ ...d, cap: '', alt: d.alt || d.cap }) : null;
    })),
    h('div', { class: 'intro-actions stack' },
      h('button', { class: 'btn primary block', onclick: onStart }, startLabel),
      h('button', { class: 'btn ghost block', onclick: onMore }, 'Look at the whole introduction')));
}

/** The whole introduction: hook, picture, goals, and (folded, built when opened) symbols, formulas, examples and the pictures of every scene. */
function wholeIntro(lb, lang) {
  const goals = goalsOf(lb), formulas = lb.math?.formulas || [];
  const worked = workedExampleCard(lb, { collapsed: true, label: 'See a worked example' });
  const pictures = h('div');
  drawingSlot(lb.id, (figs) => {
    const list = figs.filter((d) => Number.isInteger(d.scene)).sort((a, b) => a.scene - b.scene);
    if (list.length) {
      pictures.append(fold('Pictures', `From the scenes, ${list.length} in all`, () => h('div', { class: 'drawings', lang }, list.map(drawingEl))));
    }
  });
  return [
    hookOf(lb) ? h('p', { class: 'narration', lang }, rich(hookOf(lb))) : null,
    lb.story.setting ? h('p', { class: 'muted', lang }, rich(lb.story.setting)) : null,
    drawingSlot(lb.id, (figs) => figs.filter((d) => d.scene === 'intro').map(drawingEl)),
    lb.intro?.why ? h('p', { class: 'muted', lang }, rich(lb.intro.why)) : null,
    goals.length ? h('section', null, h('div', { class: 'section-title' }, lb.intro?.goals?.length ? 'After this block you can' : 'In this block'),
      h('ul', { class: 'keypoints', lang }, goals.map((g) => h('li', null, rich(g))))) : null,
    h('div', { class: 'folds' },
      formulas.length ? fold('Symbols and formulas', `${formulas.length} formula${formulas.length === 1 ? '' : 's'}`, () => formulaSheet(lb, lang)) : null,
      lb.examples?.length || worked ? fold('Examples', lb.examples?.length ? `${lb.examples.length} from this block` : 'Worked step by step',
        () => h('div', { class: 'stack' }, h('div', { lang }, exampleList(lb)), worked)) : null,
      pictures),
  ];
}

/** Symbols, then every formula with its drawing. Also on the block page. */
export const formulaSheet = (lb, lang) => h('div', { class: 'stack formula-sheet', lang },
  symbolCard(lb, { h, rich }),
  h('div', null, lb.math.formulas.map((f, k) => h('div', { class: 'formula' },
    f.name ? h('div', { class: 'small muted' }, rich(f.name)) : null,
    tex(f.latex, true),
    drawingSlot(lb.id, (figs) => formulaDrawings(figs, k)),
    f.explain ? h('div', { class: 'small muted' }, rich(f.explain)) : null))));

/** The whole introduction in a sheet. It is built once and only hidden, so it opens again where you left it. */
export function introSheet(lb, { lang, backLabel }) {
  let el = null, release = null;
  const close = () => { el.close(); };
  return function open(root, label = backLabel) {
    if (!el) {
      const back = h('button', { class: 'btn primary block', onclick: close }, label);
      el = h('dialog', { class: 'sheet tall', 'aria-label': `Introduction: ${lb.title}` },
        h('div', { class: 'sheet-head' },
          h('div', { class: 'grow' }, h('div', { class: 'section-title' }, 'Introduction'), h('h2', { lang }, lb.title)),
          h('button', { class: 'iconbtn', 'aria-label': 'Close introduction', autofocus: '', onclick: close }, icon('close', 20))),
        h('div', { class: 'stack sheet-body' }, wholeIntro(lb, lang), back));
      el.addEventListener('click', (e) => { if (e.target === el) close(); });
      el.addEventListener('close', () => { release?.(); release = null; });
      root.append(el);
    }
    el.querySelector('.sheet-body > .btn:last-child').textContent = label;
    el.showModal();
    release = openLayer(close);
  };
}
