// Take a Probeprüfung (past Matura exam): write answers, then compare with model answers and grade
// yourself — or let Claude grade (online). Works offline except for Claude grading.
import { icon } from '../core/icons.js';
import { h, rich, toast, dots } from '../core/ui.js';
import { getTrial, saveTrial, getSettings, logActivity } from '../core/store.js';
import { db } from '../core/db.js';
import { loadMatura, subjectState, swissGrade } from '../matura/model.js';
import { gradeAnswer } from '../matura/ai.js';
import { go } from '../core/router.js';

export default async function trialView(root, { id }) {
  const trial = await getTrial(id);
  if (!trial) return go('/');
  const { subjects } = await loadMatura();
  const subject = subjects.find((s) => s.slot === trial.subject);
  const back = `#/subject/${trial.subject}?tab=trial`;
  if (!subject || !(await subjectState(subject)).trialUnlocked) { toast('This Probeprüfung is still locked.', 'bad'); return go(`/subject/${trial.subject}?tab=trial`); }

  const qs = trial.questions;
  const maxPts = qs.reduce((s, q) => s + q.points, 0);
  const answers = qs.map(() => '');
  const grades = qs.map(() => null); // { points, feedback }
  let i = 0, startedAt = 0, timer = null, useTimer = !!trial.durationMinutes;

  const clock = h('div', { class: 'small muted', style: { fontVariantNumeric: 'tabular-nums' } });
  root.append(h('div', { class: 'topbar' },
    h('a', { class: 'iconbtn', href: back, 'aria-label': 'Quit' }, icon('close', 20)),
    h('div', { class: 'grow' }, h('div', { style: { fontWeight: 650 } }, 'Probeprüfung'), h('div', { class: 'small muted' }, trial.title)),
    clock));
  const stage = h('div');
  root.append(stage);

  const tick = () => {
    const ms = Date.now() - startedAt;
    if (useTimer) {
      const left = trial.durationMinutes * 60000 - ms;
      const m = Math.floor(Math.abs(left) / 60000), s = Math.floor((Math.abs(left) % 60000) / 1000);
      clock.textContent = `${left < 0 ? '+' : ''}${m}:${String(s).padStart(2, '0')}`;
      clock.style.color = left < 0 ? 'var(--bad)' : left < 300000 ? 'var(--warn)' : '';
    } else {
      clock.textContent = `${Math.floor(ms / 60000)} min`;
    }
  };

  const openPdf = async (page) => {
    const f = await db.get('sources', `trial:${trial.id}`);
    if (!f) return toast('The original PDF is not stored.', 'bad');
    const url = URL.createObjectURL(new Blob([f.blob], { type: 'application/pdf' })) // trial exams are PDFs: always open as one;
    window.open(page ? `${url}#page=${page}` : url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };

  function intro() {
    const tToggle = h('input', { type: 'checkbox', checked: useTimer, disabled: !trial.durationMinutes, onchange: (e) => { useTimer = e.target.checked; } });
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('h1', null, trial.title),
      h('p', { class: 'muted' }, `${qs.length} tasks · ${maxPts} points${trial.durationMinutes ? ` · ${trial.durationMinutes} minutes` : ''}. Answer like in the real exam — on screen, or on paper and note the key points here. Afterwards you compare with model answers.`),
      trial.durationMinutes ? h('label', { class: 'row', style: { cursor: 'pointer' } }, tToggle, `Exam timer (${trial.durationMinutes} min)`) : null,
      trial.hasFile ? h('button', { class: 'btn', onclick: () => openPdf(0) }, 'Open original paper (for figures)') : null,
      h('button', { class: 'btn primary block', onclick: () => { startedAt = Date.now(); tick(); timer = setInterval(tick, 1000); show(); } }, 'Start')));
  }

  function show() {
    const q = qs[i];
    const input = q.type === 'mc'
      ? h('div', { class: 'options' }, q.options.map((o, k) => h('button', { class: `option ${answers[i] === String(k) ? 'picked' : ''}`, onclick: (e) => {
        answers[i] = String(k);
        e.currentTarget.parentElement.querySelectorAll('.option').forEach((b) => b.classList.remove('picked'));
        e.currentTarget.classList.add('picked');
      } }, rich(o))))
      : h('textarea', { class: 'input', placeholder: 'Your answer…', style: { minHeight: '180px' }, oninput: (e) => { answers[i] = e.target.value; } }, answers[i]);
    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      qs.length <= 30 ? dots(qs.length, i, i) : h('div', { class: 'small muted' }, `${i + 1} / ${qs.length}`),
      h('div', { class: 'row spread' }, h('div', { class: 'section-title', style: { margin: 0 } }, `Aufgabe ${q.number}`), h('span', { class: 'chip' }, `${q.points} P.`)),
      q.context ? h('div', { class: 'card small', style: { whiteSpace: 'pre-wrap' } }, q.context) : null,
      h('div', { style: { whiteSpace: 'pre-wrap', fontSize: '1.05rem', lineHeight: 1.6 } }, q.prompt),
      trial.hasFile && q.page ? h('button', { class: 'btn ghost', style: { alignSelf: 'flex-start' }, onclick: () => openPdf(q.page) }, `Original, page ${q.page}`) : null,
      input,
      h('div', { class: 'btn-row' },
        i > 0 ? h('button', { class: 'btn', onclick: () => { i--; show(); } }, 'Back') : null,
        h('button', { class: 'btn primary', onclick: () => { if (++i < qs.length) show(); else review(); } }, i + 1 < qs.length ? 'Next' : 'Hand in'))));
    window.scrollTo({ top: 0 });
  }

  async function review() {
    clearInterval(timer);
    const ms = Date.now() - startedAt;
    const settings = await getSettings();
    qs.forEach((q, k) => { if (q.type === 'mc' && q.answer >= 0) grades[k] = { points: answers[k] === String(q.answer) ? q.points : 0, feedback: '' }; });
    const painters = [];

    const total = h('div', { class: 'card hero center', style: { position: 'sticky', top: '.5rem', zIndex: 3 } });
    const paintTotal = () => {
      const graded = grades.filter(Boolean).length;
      const pts = grades.reduce((s, g) => s + (g?.points || 0), 0);
      total.replaceChildren(
        h('div', { style: { fontSize: '1.6rem', fontWeight: 700 } }, `${pts} / ${maxPts} P.`),
        h('div', { class: 'small muted' }, `${graded} of ${qs.length} graded${graded === qs.length ? ` · ${Math.round((pts / maxPts) * 100)}% · Note ≈ ${swissGrade(pts / maxPts)}` : ''}`));
      saveBtn.disabled = graded < qs.length;
    };
    const saveBtn = h('button', { class: 'btn primary block', disabled: true, onclick: async () => {
      const score = grades.reduce((s, g) => s + (g?.points || 0), 0);
      trial.attempts = [...(trial.attempts || []), { at: Date.now(), ms, score, max: maxPts, perQuestion: grades.map((g) => g.points) }];
      await saveTrial(trial);
      await logActivity({ type: 'trial', ms, score, max: maxPts, subject: trial.subject, trialId: trial.id });
      toast(`Saved · Note ≈ ${swissGrade(score / maxPts)}`, 'good');
      go(back.slice(1));
    } }, 'Save result');

    const cards = qs.map((q, k) => {
      const gradeRow = h('div', { class: 'row wrap' });
      const fb = h('div', { class: 'small muted' });
      const paint = () => {
        fb.textContent = grades[k]?.feedback || '';
        const g = grades[k];
        fb.textContent = g?.feedback || '';
        gradeRow.replaceChildren(...[
          ...[0, q.points / 2, q.points].filter((v, idx, a) => a.indexOf(v) === idx).map((v) => h('button', {
            class: `pill ${g && g.points === v ? 'right' : ''}`,
            onclick: () => { grades[k] = { points: v, feedback: g?.feedback || '' }; paint(); paintTotal(); },
          }, v === 0 ? '0 P.' : v === q.points ? `${v} P. ✓` : `${v} P.`)),
          q.type === 'open' && settings.apiKey ? h('button', { class: 'pill', onclick: async (e) => {
            e.currentTarget.disabled = true; e.currentTarget.textContent = '…';
            try { grades[k] = await gradeAnswer(subject.name, q, answers[k]); } catch (err) { toast(err.message, 'bad'); }
            paint(); paintTotal();
          } }, 'Claude grades') : null].filter(Boolean));
      };
      paint();
      painters.push(paint);
      return h('div', { class: 'card stack' },
        h('div', { class: 'row spread' }, h('b', null, `Aufgabe ${q.number}`), h('span', { class: 'chip' }, `${q.points} P.`)),
        h('div', { class: 'small', style: { whiteSpace: 'pre-wrap' } }, q.prompt),
        h('div', { class: 'small' }, h('div', { class: 'section-title', style: { margin: '.4rem 0 .2rem' } }, 'Your answer'),
          h('div', { style: { whiteSpace: 'pre-wrap' } }, q.type === 'mc' ? (answers[k] ? q.options[+answers[k]] : '—') : (answers[k] || '—'))),
        h('div', { class: 'small' }, h('div', { class: 'section-title', style: { margin: '.4rem 0 .2rem', color: 'var(--good)' } }, 'Musterlösung (AI-written)'),
          h('div', { style: { whiteSpace: 'pre-wrap' } }, q.type === 'mc' && q.answer >= 0 ? q.options[q.answer] : (q.solution || '—'))),
        gradeRow, fb);
    });

    const gradeAll = settings.apiKey ? h('button', { class: 'btn block', onclick: async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      for (let k = 0; k < qs.length; k++) {
        if (grades[k] || qs[k].type !== 'open') continue;
        btn.textContent = `Grading ${k + 1} / ${qs.length}…`;
        try { grades[k] = await gradeAnswer(subject.name, qs[k], answers[k]); } catch (err) { toast(err.message, 'bad'); break; }
        painters[k](); paintTotal();
      }
      btn.textContent = 'Done';
    } }, 'Let Claude grade all open answers') : null;

    stage.replaceChildren(h('div', { class: 'stack fade-in' },
      h('h1', null, 'Correction'),
      h('p', { class: 'muted small' }, 'Compare each answer with the model answer and give yourself points — be as strict as an examiner.'),
      total, gradeAll, ...cards, saveBtn));
    paintTotal();
    window.scrollTo({ top: 0 });
  }

  intro();
  return () => clearInterval(timer);
}
