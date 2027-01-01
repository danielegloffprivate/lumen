// Teach it back: explain a concept in 2 sentences, typed or spoken. Claude checks it in one line;
// offline (or without an API key) you compare with the block's definition and rate yourself.
// The question and your text are kept for the study day (draft 'explain:<block>').
import { checkExplanation, canAsk } from '../ai/coach.js';
import { micButton, speechLang } from '../core/speech.js';
import { recordAnswer, keyFor } from '../core/memory.js';
import { getTopic } from '../core/store.js';
import { autosave } from '../core/autosave.js';
import { loadDraft } from '../core/drafts.js';
import { langOf } from '../views/exam-core.js';

const ROUND = 2;
const VERDICT = {
  solid: { title: 'Solid', points: 1, ok: true },
  partly: { title: 'Partly there', points: 0.5, ok: false },
  off: { title: 'Not yet', points: 0, ok: false },
};
const LANGUAGE = { de: 'German', fr: 'French', en: 'English', it: 'Italian', es: 'Spanish' };

export default {
  id: 'explain',
  name: 'Teach it back',
  icon: 'speak',
  blurb: 'Explain it in 2 sentences',
  minutes: 3,
  available: (lb) => lb.terms.length >= 2 || lb.keyPoints.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, rich, progressSteps } = ui;
    const draw = () => (lb.terms.length >= 2
      ? sample(lb.terms, ROUND).map((t) => ({ concept: t.term, reference: t.definition, key: keyFor('t', t.term) }))
      : sample(lb.keyPoints, ROUND).map((k) => ({ concept: k, reference: k, key: null })));
    const store = `explain:${lb.id}`;
    let state = { prompts: draw(), i: 0, score: 0, text: '' };
    let mic = null, gone = false, lang = 'de', online = false; // online: Claude may read along (never on notes from a book)
    const saver = autosave(store, () => state);
    const top = h('div', { class: 'exam-line' });
    const stage = h('div');
    root.append(top, saver.note, stage);
    const ctrl = new AbortController();

    async function end() {
      const { score, prompts } = state;
      await saver.clear().catch(() => {});
      finish({ score, max: prompts.length, note: 'Explaining in your own words is one of the strongest ways to remember.' });
    }

    function show() {
      const { prompts, i } = state;
      if (i >= prompts.length) return end();
      const p = prompts[i];
      top.replaceChildren(progressSteps(i, prompts.length));
      const area = h('textarea', { class: 'input', rows: 4, lang, 'aria-label': 'Your explanation', placeholder: 'Type or speak' }, state.text);
      mic?.stop();
      mic = micButton(area, speechLang(LANGUAGE[lang]));
      const isBtn = mic.el.tagName === 'BUTTON';
      const fb = h('div', { 'aria-live': 'polite' });
      const check = h('button', { class: 'btn primary' }, online ? 'Check' : 'Compare');
      const paint = () => { check.disabled = state.text.trim().length < 8; };
      area.addEventListener('input', () => { state.text = area.value; saver.soon(); paint(); });
      paint();
      check.addEventListener('click', async () => {
        saver.now();
        mic.stop();
        if (isBtn) mic.el.remove();
        area.disabled = true; check.remove();
        if (!online) return selfCheck(p, fb);
        fb.replaceChildren(h('div', { class: 'row small muted' }, h('span', { class: 'spinner' }), ' Claude is reading your explanation…'));
        try {
          const r = await checkExplanation({ concept: p.concept, reference: p.reference, context: lb.keyPoints.slice(0, 5), answer: state.text.trim(), language: LANGUAGE[lang], signal: ctrl.signal });
          result(p, fb, VERDICT[r.verdict], h('div', { lang }, rich(r.feedback), r.missing ? h('div', { class: 'small' }, rich(r.missing)) : null));
        } catch {
          if (!gone) selfCheck(p, fb, 'Claude did not answer, so compare it yourself.');
        }
      });
      const term = h('strong', { lang }, rich(p.concept));
      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        p.key ? h('h2', { class: 'exam-focus', tabindex: '-1' }, 'Explain ', term, ' in your own words: 2 sentences, as if to a friend.')
          : h('h2', { class: 'exam-focus', tabindex: '-1' }, 'What does this mean, and why is it so? ', term),
        area,
        h('div', { class: 'btn-row' }, isBtn ? mic.el : null, check),
        isBtn ? null : mic.el,
        fb));
      area.focus({ preventScroll: true });
    }

    // No Claude: show the block's definition and let the learner judge honestly.
    function selfCheck(p, fb, why = '') {
      fb.replaceChildren(h('div', { class: 'card stack fade-in' },
        why ? h('p', { class: 'small muted' }, why) : null,
        h('div', { class: 'small muted' }, 'The block says'),
        h('div', { lang }, rich(p.reference)),
        h('div', { class: 'small muted' }, 'How close were you?'),
        h('div', { class: 'btn-row' },
          ...['off', 'partly', 'solid'].map((k) => h('button', { class: 'btn', onclick: () => result(p, fb, VERDICT[k], null, true) }, VERDICT[k].title)))));
      fb.scrollIntoView({ block: 'nearest' });
    }

    function result(p, fb, v, body, self = false) {
      if (gone) return;
      // The step counts from now on, so a closed app goes on with the next question.
      state = { ...state, score: state.score + v.points, i: state.i + 1, text: '' };
      saver.now();
      if (p.key) recordAnswer({ blockId: lb.id, key: p.key, ok: v.ok, sure: null }).catch(() => {});
      const next = h('button', { class: 'btn primary block', onclick: show }, state.i < state.prompts.length ? 'Next' : 'See result');
      fb.replaceChildren(h('div', { class: 'stack' }, h('div', { class: `feedback ${v.ok ? 'good' : v.points ? '' : 'bad'} fade-in` },
        h('div', null, h('b', null, v.title), body,
          self || !v.ok ? h('div', { class: 'small muted' }, 'The block says: ', h('span', { lang }, rich(p.reference))) : null)), next));
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest' });
    }

    Promise.all([getTopic(lb.topicId), canAsk(), loadDraft(store, { sameDay: true }).catch(() => null)]).then(([topic, ask, draft]) => {
      if (gone) return;
      lang = langOf(topic); online = ask && !lb.madeBy;
      if (draft?.prompts?.length) state = draft;
      show();
      saver.now(); // a reload asks the same question again
    });
    return () => { gone = true; ctrl.abort(); mic?.stop(); saver.stop(); };
  },
};
