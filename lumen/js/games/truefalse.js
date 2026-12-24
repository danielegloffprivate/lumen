// Lightning true/false. The clock is a choice (off at the start, the choice is remembered) and never decides anything:
// when it runs out you can still answer. The explanation stays until you go on.
import { recordAnswer, keyFor } from '../core/memory.js';
import { icon } from '../core/icons.js';
import { calm } from '../core/motion.js';
import { roundHead, feedbackBox, nextButton, bring, focusOn, langFor, recap, fitMath } from './frame.js';

const SECONDS = 7, KEY = 'lumen-tf-clock';
const saved = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
const save = (on) => { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* storage blocked */ } };

export default {
  id: 'truefalse',
  name: 'Lightning T/F',
  icon: 'bolt',
  blurb: 'True or false? With or without a clock',
  minutes: 2,
  available: (lb) => lb.facts.length >= 4,

  mount(root, { lb, finish, ui }) {
    const { h, sample, rich, vibrate } = ui;
    const items = sample(lb.facts, 8), lang = langFor(lb.id), head = roundHead(items.length), missed = [];
    let i = 0, score = 0, combo = 0, open = false, timed = saved(), timer = 0, left = 0;

    const bar = h('i'), secs = h('b', { class: 'num' });
    const clock = h('div', { class: 'tf-clock' }, h('div', { class: 'timer', 'aria-hidden': 'true' }, bar), secs);
    const toggle = h('input', { type: 'checkbox', role: 'switch', class: 'switch', checked: timed, onchange: () => {
      timed = toggle.checked; save(timed);
      if (open && timed) run(); else stop();
    } });
    const statement = h('div', { class: 'card tf-statement', lang }), fb = h('div', { class: 'ex-fb', 'aria-live': 'polite' }), foot = h('div');
    const hint = h('div', { class: 'small muted center key-hint' }, h('kbd', null, '←'), ' false · ', h('kbd', null, '→'), ' true');
    const stage = h('div', { class: 'stack' }, h('label', { class: 'row spread small muted tf-switch' }, `Clock, ${SECONDS} seconds`, toggle), clock, statement, fb, foot, hint);
    root.append(head.el, stage);

    function stop() { clearInterval(timer); timer = 0; clock.hidden = true; }
    /** Counts in real time, but stands still while the app is in the background. */
    function run() {
      stop();
      left = SECONDS * 1000; clock.hidden = false;
      let last = performance.now();
      const paint = () => {
        const s = Math.ceil(left / 1000);
        secs.textContent = `${s} s`;
        bar.style.transform = `scaleX(${calm() ? s / SECONDS : left / (SECONDS * 1000)})`; // reduced motion: in steps, but always true
      };
      paint();
      timer = setInterval(() => {
        const now = performance.now();
        if (!document.hidden) left = Math.max(0, left - Math.min(now - last, 1000));
        last = now;
        if (!root.isConnected) return stop();
        paint();
        if (left > 0) return;
        stop(); combo = 0;
        fb.replaceChildren(feedbackBox(null, 'Time is up', 'That is not a wrong answer. Take your time and answer now.'));
      }, 100);
    }

    function show() {
      if (i >= items.length) {
        const end = () => finish({ score, max: items.length, note: missed.length ? '' : 'All of them right' });
        if (!missed.length) return end();
        return recap(stage, missed.map((f) => ({ head: f.statement, text: `${f.isTrue ? 'True' : 'False'}. ${f.explain}` })), lang, end);
      }
      open = true;
      head.set(i, combo >= 3 ? `${combo} right in a row` : '');
      statement.replaceChildren(h('div', { class: 'fade-in' }, rich(items[i].statement)));
      fitMath(statement);
      fb.replaceChildren();
      foot.replaceChildren(h('div', { class: 'btn-row tf-answers' },
        h('button', { class: 'btn', onclick: () => answer(false) }, icon('close', 20), 'False'),
        h('button', { class: 'btn', onclick: () => answer(true) }, icon('check', 20), 'True')));
      window.scrollTo(0, 0);
      if (i) focusOn(statement);
      if (timed) run(); else stop();
    }

    function answer(choice) {
      if (!open) return;
      open = false; stop();
      const f = items[i], ok = choice === f.isTrue;
      recordAnswer({ blockId: lb.id, key: keyFor('f', f.statement), ok, sure: null });
      if (ok) { score++; combo++; vibrate(10); } else { combo = 0; missed.push(f); vibrate([25, 30, 25]); }
      fb.replaceChildren(feedbackBox(ok, `${ok ? 'Correct' : 'Not quite'}: this is ${f.isTrue ? 'true' : 'false'}`, '', f.explain, lang));
      i++;
      const next = nextButton(i < items.length ? 'Next' : 'See result', show);
      foot.replaceChildren(next);
      bring(next); focusOn(next);
    }

    const onKey = (e) => {
      if (!open || e.metaKey || e.ctrlKey || e.altKey || document.body.classList.contains('calc-open')) return;
      if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false);
    };
    document.addEventListener('keydown', onKey);
    if (timed) { // nobody should be surprised by a running clock
      clock.hidden = true;
      head.set(0);
      statement.replaceChildren(`${items.length} statements, ${SECONDS} seconds each. When the time is up, you can still answer.`);
      statement.lang = 'en';
      foot.replaceChildren(h('button', { class: 'btn primary block', onclick: () => { statement.lang = lang; show(); } }, 'Start'));
    } else show();
    return () => { clearInterval(timer); document.removeEventListener('keydown', onKey); };
  },
};
