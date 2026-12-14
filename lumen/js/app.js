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
import quick from './views/quick.js';
import add from './views/add.js';
import settings from './views/settings.js';
import maturaSetup from './views/matura-setup.js';
import subject from './views/subject.js';
import trial from './views/trial.js';
import stats from './views/stats.js';

route('/', home);
route('/matura/setup', maturaSetup);
route('/subject/:slot', subject);
route('/trial/:id', trial, { immersive: true });
route('/stats', stats);
route('/topic/:id', topic);
route('/lb/:id', block);
route('/story/:id', story, { immersive: true });
route('/play/:id/:game', play, { immersive: true });
route('/exam/:kind/:id', exam, { immersive: true });
route('/quick', quick);
route('/add', add);
route('/settings', settings);

render();

setupUpdates();
// Ask the browser not to evict our offline data.
navigator.storage?.persist?.();
