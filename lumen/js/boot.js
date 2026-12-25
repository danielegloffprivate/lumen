// Safe start. A classic script in very plain JavaScript (old browsers must understand it), loaded before app.js.
// app.js calls lumenStarted() once the first screen is up. When that doesn't happen, because a file is broken or
// missing or the browser is too old, a repair screen replaces the skeleton. It only ever touches the stored copy
// of the app, never the learner's data (IndexedDB) and never the ready-made packs.
(function () {
  'use strict';
  // The look chosen in Settings (core/look.js), before anything is painted: its colours, its stylesheet and the colour
  // behind the phone's clock. Written into the page, so the first paint waits for it. The colours are a copy of LOOKS.
  var LOOK_BARS = { daylight: '#24568f', prism: '#000000', timetable: '#2230c9', lamplight: '#3a2434', trail: '#143d30', connection: '#eb0000' };
  var look = 'night';
  try { look = localStorage.getItem('lumen-look') || look; } catch (e) { /* storage blocked */ }
  if (!Object.prototype.hasOwnProperty.call(LOOK_BARS, look)) look = 'night';
  document.documentElement.setAttribute('data-look', look);
  if (look !== 'night') {
    document.querySelector('meta[name="theme-color"]').setAttribute('content', LOOK_BARS[look]);
    document.write('<link rel="stylesheet" href="looks/' + look + '/look.css" data-look-css="' + look + '">');
  }

  var started = false, shown = false, reason = '';
  var FRESH = 'lumen-fresh', WAIT = 8000; // after everything has arrived; a slow download is not a failure

  window.lumenStarted = function () { started = true; };

  // A module that can't be read, or a file that can't be loaded, ends the start at once.
  window.addEventListener('error', function (e) {
    if (started) return;
    var el = e.target;
    if (el && el.tagName === 'SCRIPT') reason = 'A part of Lumen could not be loaded.';
    else if (e.message) reason = String(e.message);
    else return; // an image or a style sheet: the app can start without it
    setTimeout(function () { if (!started) repair(); }, 300);
  }, true);
  window.addEventListener('load', function () { setTimeout(function () { if (!started) repair(); }, WAIT); });
  setTimeout(function () {
    var note = document.getElementById('boot-note');
    if (!started && !shown && note) note.textContent = 'Still loading. The first time takes a little longer.';
  }, 6000);

  // Second half of "without the cache": the browser also keeps its own copies for a few minutes. They can only be
  // refreshed now, on a page that the service worker no longer answers for.
  var list = null;
  try { list = JSON.parse(sessionStorage.getItem(FRESH)); sessionStorage.removeItem(FRESH); } catch (e) { /* storage blocked */ }
  if (list) {
    Promise.all(list.map(function (u) { return fetch(u, { cache: 'reload' }).catch(function () { /* the start will tell */ }); }))
      .then(function () { if (!started) location.reload(); });
  }

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }

  function repair() {
    if (shown) return;
    shown = true;
    var app = document.getElementById('app');
    var box = make('div', 'boot-repair');
    box.setAttribute('role', 'alert');
    var title = make('h1', '', 'Lumen could not start');
    title.tabIndex = -1;
    var status = make('p', 'boot-status');
    status.setAttribute('role', 'status');
    var again = make('button', 'btn primary block', 'Try again');
    var fresh = make('button', 'btn block', 'Reload without the cache');
    again.type = fresh.type = 'button';
    again.onclick = function () { run([again, fresh], status, 'Looking for a repaired version…', tryAgain); };
    fresh.onclick = function () { run([again, fresh], status, 'Loading Lumen again…', reloadFresh); };
    box.appendChild(title);
    box.appendChild(make('p', '', 'Your progress is safe on this device. Nothing here deletes it.'));
    box.appendChild(again);
    box.appendChild(fresh);
    box.appendChild(status);
    if (reason) box.appendChild(make('p', 'boot-reason', reason.slice(0, 200)));
    while (app.firstChild) app.removeChild(app.firstChild);
    app.appendChild(box);
    title.focus();
  }

  function run(buttons, status, text, job) {
    var busy = function (on) { buttons.forEach(function (b) { b.disabled = on; }); };
    busy(true);
    status.textContent = text;
    job(function (problem) { busy(false); status.textContent = problem; });
  }

  // A repaired version may already be waiting: the button that would switch to it is part of the broken app.
  function tryAgain() {
    var reload = once(function () { location.reload(); });
    if (!navigator.serviceWorker) return reload();
    setTimeout(reload, 20000);
    navigator.serviceWorker.addEventListener('controllerchange', reload);
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) return reload();
      return reg.update().catch(function () { /* offline: the stored copy again */ }).then(function () {
        var w = reg.installing || reg.waiting;
        if (!w) return reload();
        var go = function () { w.postMessage('skipWaiting'); };
        if (w.state === 'installed') return go();
        w.addEventListener('statechange', function () {
          if (w.state === 'installed') go();
          if (w.state === 'redundant') reload();
        });
      });
    }).catch(reload);
  }

  // Throws the stored copy of the app away and fetches every file again. Only with a connection: without one,
  // the stored copy is all there is.
  function reloadFresh(fail) {
    if (!window.fetch) { location.reload(); return; }
    // sw.js itself never comes from the stored copy, so this tells whether there is a connection.
    fetch('./sw.js', { cache: 'no-store' }).then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      return navigator.serviceWorker ? navigator.serviceWorker.getRegistrations() : [];
    }).then(function (regs) {
      return Promise.all(regs.map(function (r) { return r.unregister(); }));
    }).then(function () {
      return window.caches ? caches.keys() : [];
    }).then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k === 'files' || k.indexOf('lumen-') === 0; }).map(function (k) { return caches.delete(k); }));
    }).then(function () {
      var seen = {};
      performance.getEntriesByType('resource').forEach(function (r) { if (r.name.indexOf(location.origin) === 0) seen[r.name] = 1; });
      try { sessionStorage.setItem(FRESH, JSON.stringify(Object.keys(seen))); } catch (e) { /* works without, too */ }
    }).then(function () { location.reload(); }, function () {
      fail('There is no connection right now. Your stored copy was kept. Please try again when you are online.');
    });
  }

  function once(fn) { var done = false; return function () { if (!done) { done = true; fn(); } }; }
})();
