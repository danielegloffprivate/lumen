// Teach it back: explain a concept in 2 sentences, typed or spoken. Claude checks it in one line;
// offline (or without an API key) you compare with the block's definition and rate yourself.
import { checkExplanation, canAsk } from '../ai/coach.js';
import { micButton, speechLang } from '../core/speech.js';
import { recordAnswer, keyFor } from '../core/memory.js';
import { getTopic } from '../core/store.js';

const ROUND = 2;
const VERDICT = {
  solid: { icon: '✅', title: 'Solid', points: 1, ok: true },
  partly: { icon: '🟡', title: 'Partly there', points: 0.5, ok: false },
  off: { icon: '❌', title: 'Not yet', points: 0, ok: false },
};

export default {
  id: 'explain',
  name: 'Teach it back',
  icon: '🗣️',
  blurb: 'Explain it in 2 sentences',
  minutes: 3,
  available: (lb) => lb.terms.length >= 2 || lb.keyPoints.length >= 3,

  mount(root, { lb, finish, ui }) {
    const { h, sample, rich, dots } = ui;
    const prompts = lb.terms.length >= 2
      ? sample(lb.terms, ROUND).map((t) => ({ concept: t.term, ask: `Explain **${t.term}** in your own words — 2 sentences, as if to a friend.`, reference: t.definition, key: keyFor('t', t.term) }))
      : sample(lb.keyPoints, ROUND).map((k) => ({ concept: k, ask: `Explain this in your own words — what does it mean, and why? “${k}”`, reference: k, key: null }));
    let i = 0, score = 0, mic = null;
    const top = h('div', { style: { marginBottom: '1rem' } });
    const stage = h('div');
    root.append(top, stage);
    const ready = Promise.all([getTopic(lb.topicId), canAsk()]);
    const ctrl = new AbortController();

    async function show() {
      if (i >= prompts.length) return finish({ score, max: prompts.length, note: 'Explaining in your own words is one of the strongest ways to remember.' });
      const [topic, online] = await ready;
      const p = prompts[i];
      top.replaceChildren(dots(prompts.length, i, i));
      const area = h('textarea', { class: 'input', rows: 4, placeholder: 'Type or speak…', style: { minHeight: '120px', fontSize: '1.05rem' } });
      mic?.stop();
      mic = micButton(area, speechLang(topic?.language));
      const fb = h('div');
      const check = h('button', { class: 'btn primary', style: { flex: 1, minHeight: '52px' }, disabled: true }, online ? '✓ Check' : '✓ Compare');
      area.addEventListener('input', () => { check.disabled = area.value.trim().length < 8; });
      check.addEventListener('click', async () => {
        mic.stop();
        if (mic.el.tagName === 'BUTTON') mic.el.remove();
        area.disabled = true; check.remove();
        if (!online) return selfCheck(p, fb);
        fb.replaceChildren(h('div', { class: 'row small muted' }, h('span', { class: 'spinner' }), ' Claude is reading your explanation…'));
        try {
          const r = await checkExplanation({ concept: p.concept, reference: p.reference, context: lb.keyPoints.slice(0, 5), answer: area.value.trim(), language: topic?.language || 'German', signal: ctrl.signal });
          const v = VERDICT[r.verdict];
          result(p, fb, v, h('div', null, rich(r.feedback), r.missing ? h('div', { class: 'small', style: { marginTop: '.3rem' } }, '➕ ', rich(r.missing)) : null));
        } catch { selfCheck(p, fb); }
      });
      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        h('div', { class: 'section-title', style: { margin: 0 } }, '🗣️ Teach it back'),
        h('h2', { style: { lineHeight: 1.4 } }, rich(p.ask)),
        area,
        h('div', { class: 'btn-row' }, mic.el.tagName === 'BUTTON' ? mic.el : null, check),
        mic.el.tagName === 'BUTTON' ? null : mic.el,
        fb));
      area.focus();
    }

    // No Claude: show the block's definition and let the learner judge honestly.
    function selfCheck(p, fb) {
      fb.replaceChildren(h('div', { class: 'card stack fade-in' },
        h('div', { class: 'small faint' }, 'Compare with the block:'),
        h('div', null, rich(p.reference)),
        h('div', { class: 'small faint' }, 'How close were you?'),
        h('div', { class: 'btn-row' },
          ...['off', 'partly', 'solid'].map((k) => h('button', { class: `btn ${k === 'solid' ? 'primary' : ''}`, style: { flex: 1 }, onclick: () => result(p, fb, VERDICT[k], null, true) }, `${VERDICT[k].icon} ${VERDICT[k].title}`)))));
    }

    function result(p, fb, v, body, self = false) {
      score += v.points;
      if (p.key) recordAnswer({ blockId: lb.id, key: p.key, ok: v.ok, sure: null });
      fb.replaceChildren(h('div', { class: `feedback ${v.ok ? 'good' : v.points ? '' : 'bad'} fade-in` },
        h('b', null, `${v.icon} ${v.title}`), body,
        !self && !v.ok ? h('div', { class: 'small muted', style: { marginTop: '.4rem' } }, 'Block says: ', rich(p.reference)) : null),
        h('button', { class: 'btn primary block', style: { marginTop: '.75rem' }, onclick: () => { i++; show(); } }, i + 1 < prompts.length ? 'Next' : 'See result'));
    }

    show();
    return () => { ctrl.abort(); mic?.stop(); };
  },
};
