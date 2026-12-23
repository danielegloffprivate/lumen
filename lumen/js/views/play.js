// Hosts any minigame plugin: header, results screen, progress and the study log.
import { icon } from '../core/icons.js';
import * as ui from '../core/ui.js';
import { h, scoreRing } from '../core/ui.js';
import { getBlock, updateProgress, logActivity } from '../core/store.js';
import { getGame, gamesFor } from '../core/registry.js';
import { go, query } from '../core/router.js';
import { stepDone } from '../matura/mega.js';
import { takeLead } from './common.js';
import { skipButton } from './mega.js';

export default async function playView(root, { id, game }) {
  const lb = await getBlock(id);
  const g = getGame(game);
  if (!lb || !g) return go('/');
  const mega = query().get('mega') === '1'; // started from Mega Story
  const exit = mega ? '#/' : `#/lb/${id}`;

  root.append(h('div', { class: 'topbar' },
    h('a', { class: 'iconbtn', href: exit, 'aria-label': 'Close' }, icon('close', 20)),
    h('div', { class: 'grow' }, h('div', { style: { fontWeight: 650 } }, `${g.name}`), h('div', { class: 'small muted' }, `${lb.title}`))));
  const stage = h('div', { class: 'fade-in' });
  if (mega) root.append(takeLead() || '');
  root.append(stage);

  let cleanup = null;
  let finished = false;
  let startedAt = Date.now();
  const start = () => {
    if (typeof cleanup === 'function') cleanup();
    finished = false;
    startedAt = Date.now();
    stage.replaceChildren();
    cleanup = g.mount(stage, { lb, finish, ui });
  };

  async function finish({ score = 0, max = 1, note, secure = false } = {}) {
    if (finished) return;
    finished = true;
    if (typeof cleanup === 'function') { cleanup(); cleanup = null; }
    const pct = max ? score / max : 0;
    await updateProgress(id, (p) => {
      p.plays[g.id] = (p.plays[g.id] || 0) + 1;
      p.best[g.id] = Math.max(p.best[g.id] || 0, pct);
      p.lastPlayed = Date.now();
      if (secure) { p.mathSecure = true; p.mathSecureAt = Date.now(); } // exercise trainer: 3 in a row
    });
    await logActivity({ type: 'game', game: g.id, ms: Date.now() - startedAt, score, max, blockId: id, topicId: lb.topicId });
    if (mega) await stepDone();
    const all = gamesFor(lb).filter((x) => x.id !== g.id), same = all.filter((x) => x.maths);
    const others = g.maths && same.length ? same : all;
    const other = others[Math.floor(Math.random() * others.length)];
    stage.replaceChildren(h('div', { class: 'stack center fade-in', style: { paddingTop: '1rem' } },
      scoreRing(score, max),
      h('h2', null, pct >= 0.9 ? 'Brilliant!' : pct >= 0.7 ? 'Nice work!' : pct >= 0.4 ? 'Getting there.' : 'Good warm-up — again?'),
      h('div', { class: 'muted' }, `${score} / ${max} correct`),
      note ? h('div', { class: 'small muted' }, note) : null,
      h('div', { class: 'stack', style: { marginTop: '1.25rem', textAlign: 'left' } },
        mega ? h('a', { class: 'btn primary block', href: '#/mega' }, 'Continue Mega Story') : null,
        mega && g.id === 'drill' && !secure ? skipButton(lb) : null,
        h('button', { class: `btn block ${mega ? '' : 'primary'}`, onclick: start }, 'Play again'),
        !mega && other ? h('a', { class: 'btn block', href: `#/play/${id}/${other.id}` }, `Try ${other.name}`) : null,
        mega ? null : h('a', { class: 'btn ghost block', href: exit }, 'Done'))));
  }

  start();
  return () => { if (typeof cleanup === 'function') cleanup(); };
}
