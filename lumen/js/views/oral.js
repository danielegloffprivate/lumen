// Oral exam practice: one question in the subject's real oral format, a short prep, a spoken answer
// (transcribed, or typed / dictated), then feedback and a grade from Claude acting as the examiner.
import { icon } from '../core/icons.js';
import { h, rich, toast } from '../core/ui.js';
import { getSettings, logActivity, progressMap } from '../core/store.js';
import { db } from '../core/db.js';
import { loadMatura, subjectState } from '../matura/model.js';
import { oralQuestion, gradeOral } from '../ai/coach.js';
import { micButton, speechLang } from '../core/speech.js';
import { query } from '../core/router.js';
import { stepDone } from '../matura/mega.js';
import { takeLead } from './common.js';

const PREP_SECONDS = 120;
// Language subjects are examined (and spoken) in their own language.
const subjectLanguage = (id = '') => (/englisch/.test(id) ? 'English' : /franzoesisch/.test(id) ? 'French' : /italienisch/.test(id) ? 'Italian' : /spanisch/.test(id) ? 'Spanish' : 'German');
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

export default async function oralView(root, { slot }) {
  const { subjects } = await loadMatura();
  const subject = subjects.find((s) => s.slot === slot);
  const mega = query().get('mega') === '1';
  const exit = mega ? '#/' : `#/subject/${slot}?tab=trial`;
  root.append(h('div', { class: 'topbar' },
    h('a', { class: 'iconbtn', href: exit, 'aria-label': 'Close' }, icon('close', 20)),
    h('div', { class: 'grow' }, h('div', { style: { fontWeight: 650 } }, 'Oral exam practice'), h('div', { class: 'small muted' }, subject ? `${subject.name}` : ''))));
  const stage = h('div', { class: 'fade-in' });
  if (mega) root.append(takeLead() || '');
  root.append(stage);
  if (!subject) { stage.append(h('p', null, 'Subject not found.')); return; }

  const st = await subjectState(subject, await progressMap());
  const format = st.syllabus.exam?.oral || '';
  const settings = await getSettings();
  const lang = speechLang(subjectLanguage(subject.optionId));
  const startedAt = Date.now();
  let timer = null, mic = null;
  const ctrl = new AbortController();
  const histKey = `oral:${slot}`;
  const history = (await db.get('kv', histKey))?.value || [];

  // What to ask about: Lernziele you have covered; if none yet, all of them.
  const covered = st.items.filter((x) => x.status === 'covered');
  const lz = (covered.length ? covered : st.items).slice(0, 80);
  const digest = st.blocks.slice(0, 25).map((b) => `- ${b.title}: ${(b.keyPoints || []).slice(0, 3).join(' | ')}`).join('\n');

  function intro() {
    stage.replaceChildren(h('div', { class: 'stack' },
      h('div', { class: 'card small' },
        h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, 'Real oral exam'),
        format ? h('div', null, format) : h('div', { class: 'muted' }, `${subject.name} has no oral exam — but explaining out loud is still one of the best ways to remember.`)),
      h('div', { class: 'card stack' },
        h('h2', null, 'Short round'),
        h('div', { class: 'small muted' }, `1 question · ${PREP_SECONDS / 60} min to prepare · speak for 2–3 min · then a grade and feedback.`),
        !covered.length ? h('div', { class: 'small', style: { color: 'var(--warn)' } }, 'You haven’t covered any Lernziele yet, so the question can come from the whole syllabus.') : null,
        settings.apiKey ? h('button', { class: 'btn primary block', style: { minHeight: '56px' }, onclick: ask }, 'Give me a question')
          : h('div', { class: 'small' }, 'This needs Claude — add your API key in ', h('a', { href: '#/settings' }, 'Settings'), '.'))));
  }

  async function ask() {
    if (!navigator.onLine) return toast('You are offline — oral practice needs Claude.', 'bad');
    stage.replaceChildren(h('div', { class: 'card row' }, h('span', { class: 'spinner' }), ' The examiner picks a question…'));
    try {
      const q = await oralQuestion({ subject: subject.name, format, lernziele: lz, digest, avoid: history.slice(-8), signal: ctrl.signal });
      await db.put('kv', { key: histKey, value: [...history, q.question].slice(-20) });
      prep(q);
    } catch (e) { toast(e.message, 'bad'); intro(); }
  }

  const qCard = (q) => h('div', { class: 'card stack' },
    h('div', { class: 'section-title', style: { margin: 0 } }, 'Question'),
    h('h2', { style: { lineHeight: 1.4 } }, rich(q.question)),
    q.context ? h('div', { class: 'narration small' }, rich(q.context)) : null);

  function prep(q) {
    let left = PREP_SECONDS;
    const clock = h('b', { style: { fontSize: '1.6rem' } }, fmt(left));
    const notes = h('textarea', { class: 'input', rows: 3, placeholder: 'Keywords for your answer (optional)…' });
    stage.replaceChildren(h('div', { class: 'stack' }, qCard(q),
      h('div', { class: 'card stack center' }, h('div', { class: 'small faint' }, 'Preparation'), clock,
        h('div', { class: 'small muted' }, 'Jot down 3–5 keywords: what you’ll say first, second, third.')),
      notes,
      h('button', { class: 'btn primary block', style: { minHeight: '56px' }, onclick: () => answer(q, notes.value) }, 'I’m ready — answer now')));
    clearInterval(timer);
    timer = setInterval(() => {
      left--;
      clock.textContent = fmt(left);
      if (left <= 0) { clearInterval(timer); answer(q, notes.value); }
    }, 1000);
  }

  function answer(q, notesText, prefill = '') {
    clearInterval(timer);
    let secs = 0;
    const clock = h('span', { class: 'chip accent' }, '0:00');
    const area = h('textarea', { class: 'input', rows: 7, placeholder: 'Speak or type your answer…', style: { minHeight: '180px', fontSize: '1.02rem' } });
    area.value = prefill;
    mic = micButton(area, lang);
    const done = h('button', { class: 'btn primary', style: { flex: 1, minHeight: '52px' }, disabled: prefill.length < 20, onclick: () => grade(q, area.value.trim(), notesText) }, '✓ Done — grade me');
    area.addEventListener('input', () => { done.disabled = area.value.trim().length < 20; });
    stage.replaceChildren(h('div', { class: 'stack' }, qCard(q),
      notesText ? h('div', { class: 'small muted' }, 'Your notes: ', notesText) : null,
      h('div', { class: 'row spread' }, h('span', { class: 'small faint' }, 'Aim for 2–3 minutes. Speak in full sentences, use the technical terms.'), clock),
      area,
      h('div', { class: 'btn-row' }, mic.el.tagName === 'BUTTON' ? mic.el : null, done),
      mic.el.tagName === 'BUTTON' ? null : mic.el));
    timer = setInterval(() => { secs++; clock.textContent = fmt(secs); }, 1000);
  }

  async function grade(q, text, notesText) {
    clearInterval(timer);
    mic?.stop();
    stage.replaceChildren(h('div', { class: 'card row' }, h('span', { class: 'spinner' }), ' The examiner is grading…'));
    try {
      const r = await gradeOral({ subject: subject.name, q, answer: text, signal: ctrl.signal });
      await logActivity({ type: 'oral', ms: Date.now() - startedAt, score: r.grade, max: 6, subject: slot });
      if (mega) await stepDone();
      const list = (title, items, icon) => (items.length ? h('div', { class: 'card' }, h('div', { class: 'section-title', style: { marginBottom: '.4rem' } }, title), h('ul', { class: 'keypoints' }, items.map((x) => h('li', null, icon, ' ', rich(x))))) : null);
      stage.replaceChildren(h('div', { class: 'stack fade-in' },
        h('h1', { class: 'center' }, `Note ≈ ${r.grade.toFixed(1)}`),
        h('p', { class: 'center small muted' }, 'Estimated for a short 2–3 minute answer.'),
        list('Good', r.good, '✓'),
        list('Missing', r.missing, ''),
        list('A strong answer would…', r.outline, '•'),
        r.tip ? h('div', { class: 'feedback good' }, h('b', null, 'Tip for the exam'), rich(r.tip)) : null,
        mega ? h('a', { class: 'btn primary block', href: '#/mega' }, 'Continue Mega Story') : null,
        h('button', { class: `btn block ${mega ? '' : 'primary'}`, onclick: ask }, 'Another question'),
        mega ? null : h('a', { class: 'btn ghost block', href: exit }, 'Done')));
    } catch (e) { toast(e.message, 'bad'); answer(q, notesText, text); }
  }

  if (mega && settings.apiKey && navigator.onLine) ask(); else intro();
  return () => { clearInterval(timer); mic?.stop(); ctrl.abort(); };
}
