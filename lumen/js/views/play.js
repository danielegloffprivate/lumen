// Hosts any minigame plugin: header, results screen, progress and the study log.
import { icon } from '../core/icons.js';
import * as ui from '../core/ui.js';
import { h, scoreRing, toast } from '../core/ui.js';
import { getBlock, updateProgress, logActivity } from '../core/store.js';
import { getGame, gamesFor } from '../core/registry.js';
import { goBack, query } from '../core/router.js';
import { activeTimer } from '../core/active-time.js';
import { markBlock } from './subject-mark.js';
import { stepDone } from '../matura/mega.js';
import { langOf, takeLead, focusOn, gone, megaLink, megaDay, dayLine, wayOn, stepButton, skipButton } from './common.js';

export default async function playView(root, { id, game }) {
  const lb = await getBlock(id);
  const g = getGame(game);
  if (!lb || !g) return gone(lb ? 'game' : 'block');
  const mega = query().get('mega') === '1'; // started from Mega Story
  markBlock(root, lb);
  const leave = () => goBack(mega ? '/' : `/lb/${id}`);

  root.append(h('div', { class: 'topbar' },
    h('button', { class: 'iconbtn', 'aria-label': 'Close', onclick: leave }, icon('close', 20)),
    h('div', { class: 'grow play-title' }, h('h1', null, g.name), h('div', { class: 'small muted', lang: langOf(lb) }, lb.title))));
  const stage = h('div', { class: 'fade-in' });
  if (mega) root.append(takeLead() || '');
  root.append(stage);

  let cleanup = null;
  let finished = false;
  const timer = activeTimer();
  const start = () => {
    if (typeof cleanup === 'function') cleanup();
    finished = false;
    timer.reset();
    stage.replaceChildren();
    cleanup = g.mount(stage, { lb, finish, ui });
  };

  async function finish({ score = 0, max = 1, note, secure = false } = {}) {
    if (finished) return;
    finished = true;
    if (typeof cleanup === 'function') { cleanup(); cleanup = null; }
    const pct = max ? score / max : 0, ms = timer.ms();
    // The result is shown first and saved right after, so a full phone can never swallow it.
    const saving = save();
    const all = gamesFor(lb).filter((x) => x.id !== g.id), same = all.filter((x) => x.hands);
    const others = g.hands && same.length ? same : all;
    const other = others[Math.floor(Math.random() * others.length)];
    const onward = h('div', { class: 'stack' });
    const unsaved = h('div', { 'aria-live': 'assertive' });
    const again = h('button', { class: `btn block ${mega ? '' : 'primary'}`, onclick: start }, 'Play again');
    const title = h('h2', null, pct >= 0.9 ? 'Brilliant!' : pct >= 0.7 ? 'Nice work!' : pct >= 0.4 ? 'Getting there' : 'A good start');
    stage.replaceChildren(h('div', { class: 'stack center fade-in play-result' },
      scoreRing(score, max),
      title,
      h('div', { class: 'muted' }, `${score} of ${max} right`),
      note ? h('div', { class: 'small muted' }, note) : null,
      unsaved,
      h('div', { class: 'stack play-actions' },
        mega ? [dayLine(saving.then(megaDay)), megaLink()] : null,
        onward, again,
        mega && g.id === 'drill' && !secure ? skipButton(lb) : null,
        !mega && other ? h('a', { class: 'btn ghost block', href: `#/play/${id}/${other.id}` }, `Try ${other.name}`) : null,
        mega ? null : h('button', { class: 'btn ghost block', onclick: leave }, 'Done'))));
    window.scrollTo({ top: 0 });
    focusOn(title);
    if (mega) return;
    // Outside the Mega Story: the block's next step, or the next block. Gold when this step is finished for good.
    await saving;
    const on = await wayOn(lb).catch(() => null);
    if (!on || !onward.isConnected || on.href === `#/play/${id}/${g.id}`) return;
    const gold = secure || pct >= 0.7;
    onward.append(stepButton(on, { primary: gold }));
    if (gold) again.classList.remove('primary');

    async function save(todo = [
      () => updateProgress(id, (p) => {
        p.plays[g.id] = (p.plays[g.id] || 0) + 1;
        p.best[g.id] = Math.max(p.best[g.id] || 0, pct);
        p.lastPlayed = Date.now();
        if (secure) { p.mathSecure = true; p.mathSecureAt = Date.now(); } // exercise trainer: 3 in a row
      }),
      () => logActivity({ type: 'game', game: g.id, ms, score, max, blockId: id, topicId: lb.topicId }),
      () => (mega ? stepDone({ blockId: id, game: g.id, score, max }) : null),
    ]) {
      try {
        while (todo.length) { await todo[0](); todo.shift(); } // what is saved is not saved again by "Try again"
        if (unsaved.firstChild) { unsaved.replaceChildren(); toast('Saved', 'good'); }
      } catch (e) {
        console.warn('Saving the result:', e);
        unsaved.replaceChildren(h('div', { class: 'feedback bad' }, h('b', null, 'Not saved yet'), 'Your device could not store the result. Free some space, then try again.',
          h('button', { class: 'btn block', onclick: (e) => { e.currentTarget.disabled = true; save(todo); } }, 'Try again')));
      }
    }
  }

  start();
  return () => {
    // Left before the end: the time was study time all the same, but it is no play and no result.
    const ms = timer.ms();
    if (!finished && ms > 20000) logActivity({ type: 'game-part', game: g.id, ms, blockId: id, topicId: lb.topicId }).catch(() => {});
    timer.stop();
    if (typeof cleanup === 'function') cleanup();
  };
}
