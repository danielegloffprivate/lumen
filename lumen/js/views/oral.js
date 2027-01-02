// Oral exam practice: one question, a short time to prepare, a spoken answer. With a Claude key and a connection,
// Claude asks in the subject's real oral format and grades like an examiner. Without them the question comes from your
// blocks and you tick the points you said. Question, notes and answer are saved (draft 'oral:<slot>').
import { h, rich, sample, bar, toast, missing } from '../core/ui.js';
import { icon } from '../core/icons.js';
import { getSettings, logActivity, progressMap } from '../core/store.js';
import { db } from '../core/db.js';
import { loadMatura, subjectState } from '../matura/model.js';
import { oralQuestion, gradeOral } from '../ai/coach.js';
import { micButton, speechLang } from '../core/speech.js';
import { goBack, query } from '../core/router.js';
import { stepDone } from '../matura/mega.js';
import { activeTimer } from '../core/active-time.js';
import { autosave } from '../core/autosave.js';
import { loadDraft } from '../core/drafts.js';
import { megaLink, dayLine } from './common.js';
import { langOf } from './exam-core.js';
import { mark, subjectData } from './subject-mark.js';
import { examHead, toTop } from './exam-parts.js';

const PREP_SECONDS = 120;
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

// Questions for a round without Claude, in the language of the exam. X = the block's title.
const ASK = {
  de: ['Erklären Sie das Thema «X» so, dass jemand ohne Vorwissen es versteht.', 'Geben Sie einen Überblick über «X» und nennen Sie ein Beispiel.', 'Was muss man über «X» wissen? Nennen Sie die wichtigsten Punkte und zeigen Sie, wie sie zusammenhängen.'],
  fr: ['Expliquez le thème « X » à quelqu’un qui ne le connaît pas.', 'Présentez « X » dans ses grandes lignes et donnez un exemple.'],
  en: ['Explain “X” to somebody who has never heard of it.', 'Give an overview of “X” and add an example.'],
  it: ['Spieghi il tema «X» a qualcuno che non lo conosce.', 'Presenti «X» nelle sue linee generali e faccia un esempio.'],
  es: ['Explique el tema «X» a alguien que no lo conoce.', 'Presente «X» en líneas generales y dé un ejemplo.'],
};

/** A question about one of the blocks; its key points are what a good answer covers. */
export function ownQuestion(blocks, lang, avoid = []) {
  const usable = blocks.filter((b) => (b.keyPoints || []).length >= 3);
  const unseen = usable.filter((b) => !avoid.some((q) => q.includes(b.title)));
  const [b] = sample(unseen.length ? unseen : usable, 1);
  if (!b) return null;
  return { question: sample(ASK[lang] || ASK.de, 1)[0].replace('X', () => b.title), context: '', expected: b.keyPoints.slice(0, 6), own: true };
}

export default async function oralView(root, { slot }) {
  const { subjects } = await loadMatura();
  const subject = subjects.find((s) => s.slot === slot);
  const mega = query().get('mega') === '1', back = mega ? '/' : `/subject/${slot}?tab=trial`;
  const alarm = h('div'), stage = h('div');
  if (!subject) return missing(root, 'This subject does not exist', 'It is not one of your 12 Matura subjects. You find them all under “Matura” in the menu.');
  mark(root, subjectData(subject)?.id);
  root.append(examHead({ kind: 'oral', title: 'Oral exam practice', sub: subject.name, back, subject: subjectData(subject) }).el, alarm, stage);

  const [prog, settings] = await Promise.all([progressMap(), getSettings()]);
  const st = await subjectState(subject, prog);
  const format = st.syllabus.exam?.oral || '';
  const lang = langOf({ subjectId: subject.optionId });
  const key = `oral:${slot}`;
  const history = (await db.get('kv', key))?.value || [];
  const claude = () => !!settings.apiKey && navigator.onLine;
  const ctrl = new AbortController();
  let clockTimer = null, mic = null;

  // What to ask about: what you have covered; if nothing yet, everything.
  const covered = st.items.filter((x) => x.status === 'covered');
  const lz = (covered.length ? covered : st.items).slice(0, 80);
  const passed = st.blocks.filter((b) => prog.get(b.id)?.examPassed), learnt = passed.length ? passed : st.blocks.filter((b) => prog.get(b.id)?.storyDone);
  const digest = (learnt.length ? learnt : st.blocks).slice(0, 25).map((b) => `- ${b.title}: ${(b.keyPoints || []).slice(0, 3).join(' | ')}`).join('\n');

  // phase: prep → answer → check (tick the points yourself). ms = study time not yet logged.
  let state = await loadDraft(key).catch(() => null);
  let timer = activeTimer(state?.ms || 0);
  let saver = null;
  const keep = () => {
    saver?.stop();
    saver = autosave(key, () => ({ ...state, ms: timer.ms() }));
    alarm.replaceChildren(saver.note);
    saver.now();
  };
  const halt = () => { clearInterval(clockTimer); mic?.stop(); };
  const screen = (...content) => { stage.replaceChildren(h('div', { class: 'stack fade-in' }, ...content)); toTop(stage); };

  /* ---------------- start ---------------- */
  function intro() {
    halt();
    const some = learnt.length || st.blocks.length;
    screen(
      h('h1', { class: 'exam-focus', tabindex: '-1' }, state ? 'Your question is waiting' : 'One question'),
      h('p', { class: 'muted' }, state ? 'Your notes and your answer are saved.'
        : `${PREP_SECONDS / 60} minutes to prepare, then speak for 2 to 3 minutes. ${claude() ? 'Claude grades your answer and gives feedback.' : 'Then you compare with the points a good answer covers.'}`),
      state ? h('button', { class: 'btn primary block', onclick: resume }, 'Continue') : null,
      claude() || some ? h('button', { class: `btn block ${state ? '' : 'primary'}`, onclick: ask }, state ? 'Take another question' : 'Give me a question')
        : h('p', null, 'There are no blocks in this subject yet. The question comes from your blocks, so switch some on first.'),
      !claude() && !state && some ? h('p', { class: 'small muted' }, settings.apiKey ? 'You are offline, so the question comes from your blocks.' : 'Works without Claude. With an API key in Settings, Claude asks in the real exam format and grades you.') : null,
      claude() && !covered.length ? h('p', { class: 'small muted' }, 'You have not covered any Lernziele (learning goals) yet, so the question can come from the whole syllabus.') : null,
      h('details', { class: 'panel' }, h('summary', null, h('b', { class: 'grow' }, 'What the real oral exam is like'), icon('down', 20)),
        h('div', { class: 'panel-body' }, format ? h('p', { lang: 'de' }, format) : h('p', null, `${subject.name} has no oral exam. Explaining out loud is still one of the best ways to remember.`))));
  }
  function resume() {
    keep();
    ({ prep, answer, check })[state.phase]?.();
  }

  async function ask() {
    halt();
    let q = null;
    if (claude()) {
      screen(h('div', { class: 'card row', role: 'status' }, h('span', { class: 'spinner' }), ' The examiner picks a question…'));
      try {
        q = await oralQuestion({ subject: subject.name, format, lernziele: lz, digest, avoid: history.slice(-8), signal: ctrl.signal });
      } catch (e) {
        if (ctrl.signal.aborted) return;
        toast(`Claude did not answer (${e.message}). The question comes from your blocks instead.`);
      }
    }
    q ||= ownQuestion(learnt.length ? learnt : st.blocks, lang, history.slice(-8));
    if (!q) return intro();
    history.push(q.question);
    db.put('kv', { key, value: history.slice(-20) }).catch(() => {});
    state = { q, phase: 'prep', left: PREP_SECONDS, notes: '', text: '', secs: 0, ticks: [] };
    keep();
    prep();
  }

  const qCard = () => h('div', { class: 'card stack' },
    h('h1', { class: 'exam-focus as-h2', tabindex: '-1', lang }, rich(state.q.question)),
    state.q.context ? h('div', { class: 'exam-original', lang }, rich(state.q.context)) : null);

  /* ---------------- prepare, answer ---------------- */
  function prep() {
    halt();
    const clock = h('b', { class: 'num oral-clock' }), hint = h('div', { class: 'small muted' });
    const paint = () => {
      clock.textContent = fmt(state.left);
      hint.textContent = state.left > 0 ? 'Note 3 to 5 keywords: what you say first, second, third.' : 'The time to prepare is over. Start speaking when you are ready.';
    };
    paint();
    screen(qCard(), h('div', { class: 'card center' }, h('div', { class: 'small muted' }, 'Time to prepare'), clock, hint),
      h('textarea', { class: 'input', rows: 3, lang, 'aria-label': 'Your keywords', placeholder: 'Keywords (optional)', oninput: (e) => { state.notes = e.target.value; saver.soon(); } }, state.notes),
      h('button', { class: 'btn primary block', onclick: () => { state.phase = 'answer'; saver.now(); answer(); } }, 'I’m ready, answer now'));
    clockTimer = setInterval(() => {
      if (state.left <= 0) return clearInterval(clockTimer);
      state.left--;
      if (state.left % 5 === 0) saver.soon();
      paint();
    }, 1000);
  }

  function answer(problem = '') {
    halt();
    const byClaude = () => !state.q.own && claude();
    const clock = h('span', { class: 'num' }, fmt(state.secs));
    const area = h('textarea', { class: 'input exam-text', lang, 'aria-label': 'Your answer', placeholder: byClaude() ? 'Speak or type your answer' : 'Speak out loud. Typing or dictating is optional' }, state.text);
    mic = micButton(area, speechLang({ fr: 'French', en: 'English', it: 'Italian', es: 'Spanish' }[lang] || 'German'));
    const isBtn = mic.el.tagName === 'BUTTON';
    const done = h('button', { class: 'btn primary', onclick: () => { mic.stop(); if (byClaude()) grade(); else toCheck(); } }, byClaude() ? 'Done, grade me' : 'Done, compare');
    const paint = () => { done.disabled = byClaude() && state.text.trim().length < 20; };
    area.addEventListener('input', () => { state.text = area.value; saver.soon(); paint(); });
    paint();
    screen(qCard(),
      state.notes ? h('p', { class: 'small muted' }, 'Your keywords: ', h('span', { lang }, state.notes)) : null,
      problem ? h('div', { class: 'feedback bad', role: 'alert' }, h('div', null, h('b', null, 'Not graded'), problem)) : null,
      h('div', { class: 'row spread small muted' }, h('span', null, 'Aim for 2 to 3 minutes, in full sentences.'), clock),
      area,
      h('div', { class: 'btn-row' }, isBtn ? mic.el : null, done),
      problem ? h('button', { class: 'btn block', onclick: toCheck }, 'Check it yourself instead') : null,
      isBtn ? null : mic.el);
    clockTimer = setInterval(() => { state.secs++; clock.textContent = fmt(state.secs); if (state.secs % 5 === 0) saver.soon(); }, 1000);
  }

  /* ---------------- after the answer ---------------- */
  /** Log and close the round. When saving fails the answer stays in the draft. */
  async function close(entry) {
    try {
      if (!state.logged) await logActivity({ ...entry, ms: timer.ms(), subject: slot });
      state.logged = true; // a second try must not count twice
      if (mega) await stepDone();
      await saver.clear();
      timer.reset(); state = null; saver = null;
      return true;
    } catch (e) {
      console.error(e);
      toast('The result could not be saved on this device. Your answer is still here: try again.', 'bad');
      return false;
    }
  }
  const onward = () => [
    mega ? [dayLine(), megaLink()] : null,
    h('button', { class: `btn block ${mega ? '' : 'primary'}`, onclick: ask }, 'Another question'),
    mega ? null : h('button', { class: 'btn block', onclick: () => goBack(back) }, 'Done')];

  function toCheck() { state.phase = 'check'; saver.now(); check(); }
  function check() {
    halt();
    const points = state.q.expected || [];
    screen(h('h1', { class: 'exam-focus', tabindex: '-1' }, 'What did you say?'),
      h('p', { class: 'muted' }, 'Tick the points your answer covered. Be as strict as an examiner: a word alone is not enough.'),
      h('p', { class: 'small', lang }, rich(state.q.question)),
      state.text.trim() ? h('details', { class: 'panel' }, h('summary', null, h('b', { class: 'grow' }, 'Your answer'), icon('down', 20)), h('div', { class: 'panel-body exam-original', lang }, state.text)) : null,
      h('div', { class: 'options', role: 'group', 'aria-label': 'Points of a good answer', lang }, points.map((p, k) => h('button', {
        class: `option oral-tick ${state.ticks.includes(k) ? 'picked' : ''}`, 'aria-pressed': String(state.ticks.includes(k)),
        onclick: (e) => {
          const on = !state.ticks.includes(k);
          state.ticks = on ? [...state.ticks, k] : state.ticks.filter((x) => x !== k);
          e.currentTarget.classList.toggle('picked', on);
          e.currentTarget.setAttribute('aria-pressed', String(on));
          saver.now();
        },
      }, rich(p)))),
      h('button', { class: 'btn primary block', onclick: async (e) => {
        const btn = e.currentTarget, ticks = [...state.ticks];
        btn.disabled = true;
        if (!await close({ type: 'oral-self', score: ticks.length, max: points.length })) { btn.disabled = false; return; }
        const missing = points.filter((_, k) => !ticks.includes(k));
        screen(h('h1', { class: 'center exam-focus', tabindex: '-1' }, `${ticks.length} of ${points.length} points`),
          bar(points.length ? ticks.length / points.length : 0),
          h('p', { class: 'center muted' }, missing.length ? 'Say the missing points out loud once now. That is the quickest way to keep them.' : 'You covered everything.'),
          missing.length ? h('div', { class: 'card' }, h('ul', { class: 'keypoints', lang }, missing.map((p) => h('li', null, rich(p))))) : null,
          onward());
      } }, 'See the result'));
  }

  async function grade() {
    halt();
    const { q, text } = state;
    screen(h('div', { class: 'card row', role: 'status' }, h('span', { class: 'spinner' }), ' The examiner is grading…'));
    let r;
    try { r = await gradeOral({ subject: subject.name, q, answer: text.trim(), signal: ctrl.signal }); } catch (e) {
      return ctrl.signal.aborted ? null : answer(`${e.message} Your answer is saved.`);
    }
    if (!await close({ type: 'oral', score: r.grade, max: 6 })) return answer('The result could not be saved on this device.');
    const list = (title, items) => (items.length ? h('div', { class: 'card' }, h('h2', { class: 'section-title' }, title), h('ul', { class: 'keypoints', lang }, items.map((x) => h('li', null, rich(String(x).replace(/^\s*[•–-]\s+/, '')))))) : null);
    return screen(
      h('h1', { class: 'center exam-focus', tabindex: '-1' }, `Grade ≈ ${r.grade.toFixed(1)}`),
      h('p', { class: 'center small muted' }, 'An estimate for a short answer of 2 to 3 minutes.'),
      onward(), list('Good', r.good), list('Missing', r.missing), list('A strong answer would', r.outline),
      r.tip ? h('div', { class: 'card' }, h('h2', { class: 'section-title' }, 'Tip for the exam'), h('div', { lang }, rich(r.tip))) : null);
  }

  if (mega && !state && (claude() || learnt.length || st.blocks.length)) ask(); else intro();
  return () => {
    halt();
    ctrl.abort();
    if (saver && state) {
      const ms = timer.ms();
      if (ms > 20000) { logActivity({ type: 'oral-self', ms, subject: slot }).catch(() => {}); timer.reset(); }
      toast('Your answer is saved');
      saver.now(); saver.stop();
    }
    timer.stop();
  };
}
