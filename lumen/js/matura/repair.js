// The round before the next exam try: the questions of this block you got wrong and haven't put right yet, then up to two
// calculations of a kind that went wrong, with new numbers.
// It is registered as a game, so views/play.js hosts it (#/play/<block>/repair); it isn't offered in the list of games.
import { registerGame, getGame } from '../core/registry.js';
import { mcCard } from '../core/mc.js';
import { missedItems, itemsOf, recordAnswer } from '../core/memory.js';
import { missedKinds, forgetKind } from '../core/drafts.js';

const NOTE = 'What you got right now comes back in a few days. The block exam is next.';

if (!getGame('repair')) registerGame({
  id: 'repair',
  name: 'Your mistakes',
  icon: 'target',
  blurb: 'The questions you missed, once more',
  minutes: 4,
  available: () => false,

  mount(root, { lb, finish, ui }) {
    const { h, progressSteps, shuffle } = ui;
    const top = h('div', { class: 'repair-top' }), stage = h('div');
    root.append(top, stage);
    let list = [], i = 0, score = 0, gone = false, alike = null;

    function show() {
      if (i >= list.length) { finish({ score, max: list.length, note: NOTE }); return; }
      const item = list[i];
      top.replaceChildren(progressSteps(i, list.length));
      const next = () => { i++; show(); };
      if (item.kind) {
        const el = alike(lb, item.kind, { nextLabel: i + 1 < list.length ? 'Next' : 'Done', onNext: next,
          onAnswer: ({ ok }) => { if (ok) { score++; forgetKind(lb.id, item.kind).catch(() => {}); } } });
        if (!el) { list.splice(i, 1); show(); return; }
        stage.replaceChildren(el);
        window.scrollTo({ top: 0 });
        return;
      }
      stage.replaceChildren(mcCard(item, {
        nextLabel: i + 1 < list.length ? 'Next' : 'Done',
        onAnswer: ({ ok, sure, change }) => { if (ok) score++; recordAnswer({ blockId: lb.id, key: item.key, ok, sure, change }); },
        onNext: next,
      }));
      window.scrollTo({ top: 0 });
    }

    (async () => {
      list = [...await missedItems(lb.id), ...(await missedKinds(lb.id)).map((kind) => ({ kind }))];
      if (list.some((x) => x.kind)) ({ alike } = await import('../math/alike.js'));
      if (!list.length) list = shuffle(itemsOf(lb)).slice(0, 5); // all put right in the meantime: a few others
      if (!gone) show();
    })();
    return () => { gone = true; };
  },
});
