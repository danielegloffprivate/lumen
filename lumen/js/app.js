// Entry point: register plugins, define routes, start.
import './games/index.js';
import './sources/index.js';
import { route, render } from './core/router.js';
import { setupUpdates } from './core/update.js';
import home from './views/home.js';
import topic from './views/topic.js';
import block from './views/block.js';
import story from './views/story.js';
import play from './views/play.js';
import exam from './views/exam.js';
import add from './views/add.js';
import profile, { settingsView, syncView } from './views/profile.js';
import matura from './views/matura.js';
import knowledge from './views/knowledge.js';
import { setupSidebar } from './core/sidebar.js';
import { setupMotion } from './core/motion.js';
import { setupCalculator } from './core/calculator.js';
import maturaSetup from './views/matura-setup.js';
import subject from './views/subject.js';
import trial from './views/trial.js';
import plan from './views/plan.js';
import mega from './views/mega.js';
import megaEdit from './views/mega-edit.js';
import oral from './views/oral.js';
import { startAutoSync, onSyncedData } from './sync/service.js';
import { toast } from './core/ui.js';
import { purgeClaudeWritten } from './core/store.js';
import { ensureAllReady, storeAllPacks } from './matura/readymade.js';

setupSidebar();
setupMotion();
setupCalculator();

route('/', home);
route('/profile', profile);
route('/matura', matura);
route('/knowledge', knowledge);
route('/matura/setup', maturaSetup);
route('/matura/mega', megaEdit);
route('/subject/:slot', subject);
route('/trial/:id', trial, { immersive: true });
route('/stats', matura); // old address
route('/topic/:id', topic);
route('/lb/:id', block);
route('/story/:id', story, { immersive: true });
route('/play/:id/:game', play, { immersive: true });
route('/exam/:kind/:id', exam, { immersive: true });
route('/add', add);
route('/settings', settingsView);
route('/sync', syncView);
route('/plan', plan);
route('/mega', mega, { immersive: true });
route('/oral/:slot', oral, { immersive: true });

// Coming back from the "confirm your email" link: the account is confirmed; continue on the sync screen.
if (/access_token=|type=signup|error_description=/.test(location.hash)) {
  history.replaceState(null, '', `${location.pathname}#/sync`);
  setTimeout(() => toast('Email confirmed — now sign in here.', 'good'), 600);
}

purgeClaudeWritten().catch(() => 0).then(() => render());
// Ready-made packs that are switched on: add missing ones, update outdated ones, move old copies to fixed ids.
let readyTimer = null;
const syncReady = () => { clearTimeout(readyTimer); readyTimer = setTimeout(() => { ensureAllReady().then(() => storeAllPacks()); }, 1500); };
syncReady();

setupUpdates();
startAutoSync();
// New data from another device: refresh the screen — but never in the middle of a story, game or exam.
onSyncedData(async () => {
  syncReady(); // switches may have changed on another device
  if (await purgeClaudeWritten().catch(() => 0)) return render();
  const base = (location.hash.slice(1) || '/').split('/')[1] || '';
  if (['', 'profile', 'stats', 'subject', 'topic', 'lb', 'settings', 'sync', 'matura', 'knowledge', 'plan'].includes(base.split('?')[0])) render();
  else toast('Synced new data from another device');
});
// Ask the browser not to evict our offline data.
navigator.storage?.persist?.();
