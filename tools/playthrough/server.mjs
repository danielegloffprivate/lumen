// Lets one learner (a person or an agent) play Lumen from an empty device, day by day, through the real screens.
//   node tools/playthrough/server.mjs <folder for the saved device>      then use p.mjs for every action
// A simulated calendar: reading and thinking cost time on it, "sleep" goes to the next day. The device is kept between runs.
// It never shows an answer: only what is on the screen, in words. See README.md.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { need } from '../../tests/browser.mjs';
import { serve } from '../../tests/server.mjs';
process.env.TZ = 'Europe/Zurich';

const dir = path.resolve(process.argv[2] || 'playthrough-data'), PORT = +(process.env.PLAY_PORT || 5190), APP_PORT = PORT + 100, SUBJECT = process.env.PLAY_SUBJECT || '';
fs.mkdirSync(path.join(dir, 'shots'), { recursive: true });
const clockFile = path.join(dir, 'clock.json');
let now = fs.existsSync(clockFile) ? JSON.parse(fs.readFileSync(clockFile)).now : new Date(process.env.PLAY_START || '2026-12-28T09:00:00').getTime();
const site = await serve(new URL('../../lumen', import.meta.url).pathname, APP_PORT);
const context = await need('playwright').chromium.launchPersistentContext(path.join(dir, 'device'), {
  ...(fs.existsSync('/opt/pw-browsers/chromium') && { executablePath: '/opt/pw-browsers/chromium' }), // a cloud container brings its own
  viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce', colorScheme: 'light',
  timezoneId: 'Europe/Zurich', locale: 'de-CH',
});
await context.clock.install({ time: now });
const page = context.pages()[0] || await context.newPage();
page.setDefaultTimeout(8000);
const log = (kind, x) => fs.appendFileSync(path.join(dir, 'log.jsonl'), `${JSON.stringify({ t: new Date(now).toISOString(), kind, ...x })}\n`);
let trouble = [];
const bad = (text) => { trouble.push(text); log('problem', { text, at: page.url().split('#')[1] }); };
page.on('pageerror', (e) => bad(`script error: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') bad(`console: ${m.text()}`); });
page.on('response', (r) => { if (r.status() >= 400) bad(`${r.status()} ${r.url()}`); });
page.on('dialog', (d) => { bad(`browser dialog accepted: ${d.message()}`); d.accept().catch(() => {}); });

/** The screen in words. Everything that can be used gets a number: [12 button "Read on"]. Formulas appear as TeX. */
const read = () => page.evaluate(() => {
  const USE = 'button, a[href], input, select, textarea, summary, [role=button], [role=radio], [role=slider], [role=option], [tabindex="0"]';
  const seen = (el) => el.checkVisibility({ visibilityProperty: true, opacityProperty: false });
  document.querySelectorAll('[data-pn]').forEach((e) => e.removeAttribute('data-pn'));
  let n = 0;
  const block = (el) => { const d = getComputedStyle(el).display, up = getComputedStyle(el.parentElement).display; return !/^(inline|contents)/.test(d) || /flex|grid/.test(up); };
  const words = (el) => {
    let out = '';
    for (const c of el.childNodes) {
      if (c.nodeType === 3) { out += c.textContent.replace(/\s+/g, ' '); continue; }
      if (c.nodeType !== 1 || !seen(c)) continue;
      if (c.classList.contains('katex') || c.classList.contains('katex-display')) {
        const tex = c.querySelector('annotation');
        out += tex ? ` $${tex.textContent}$ ` : c.textContent; continue;
      }
      const tag = c.tagName.toUpperCase();
      if (tag === 'STYLE' || tag === 'SCRIPT') continue;
      if (tag === 'CANVAS' || tag === 'IMG') { out += `\n[picture: ${c.getAttribute('aria-label') || c.alt || 'without description'}]`; continue; }
      if (tag === 'SVG' && !c.querySelector(USE)) {
        if (c.getAttribute('aria-hidden') === 'true' && !c.querySelector('text')) continue;
        const t = [...c.querySelectorAll('text')].map((x) => x.textContent.trim()).filter(Boolean).join(' | ');
        out += `\n[drawing${c.getAttribute('aria-label') ? `: ${c.getAttribute('aria-label')}` : ''}${t ? `; words in it: ${t}` : ''}]`; continue;
      }
      if (c.matches(USE)) {
        const id = ++n; c.setAttribute('data-pn', id);
        const state = [c.disabled || c.getAttribute('aria-disabled') === 'true' ? 'off' : '', c.getAttribute('aria-pressed') === 'true' || c.getAttribute('aria-checked') === 'true' || c.checked ? 'chosen' : ''].filter(Boolean).join(', ');
        const kind = tag === 'INPUT' ? c.type : c.getAttribute('role') || tag.toLowerCase();
        const own = words(c).replace(/\s*\n\s*/g, ' / ').trim(), aria = c.getAttribute('aria-label') || '';
        const value = 'value' in c && tag !== 'BUTTON' && tag !== 'LI' ? ` = "${c.value}"${c.placeholder ? ` (${c.placeholder})` : ''}` : '';
        const opts = tag === 'SELECT' ? ` {${[...c.options].map((o) => o.text).join(' | ')}}` : '';
        out += `\n[${id} ${kind} "${own || aria}"${own && aria && aria !== own ? ` (${aria})` : ''}${value}${opts}${state ? ` · ${state}` : ''}]`; continue;
      }
      const cls = ['good', 'bad', 'right', 'wrong', 'correct'].filter((x) => c.classList.contains(x)).join(' ');
      const inner = words(c);
      out += block(c) ? `\n${cls ? `(${cls}) ` : ''}${inner}\n` : inner;
    }
    return out;
  };
  const dialogs = [...document.querySelectorAll('dialog[open], [role=dialog]')].filter(seen);
  const top = dialogs.at(-1);
  const main = top || document.querySelector('#app') || document.body;
  let text = words(main);
  if (!top) for (const x of document.body.children) if (x.id !== 'app' && seen(x)) { const t = words(x).trim(); if (t) text += `\n--- outside the page: ${x.id || x.className}\n${t}`; }
  const doc = document.documentElement;
  return {
    text: text.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim(), hash: location.hash, dialog: !!top,
    wide: doc.scrollWidth - doc.clientWidth, odd: /undefined|\bNaN\b|\[object \w+\]/.exec(main.innerText)?.[0] || '',
  };
});

/** Time passes on the simulated clock while somebody sits in front of the screen. */
async function spend(ms) {
  for (let left = Math.round(ms); left > 0; left -= 90000) {
    await page.clock.fastForward(Math.min(left, 90000));
    await page.evaluate(() => window.dispatchEvent(new Event('scroll'))).catch(() => {});
  }
}
async function keepTime() {
  now = await page.evaluate(() => Date.now()).catch(() => now);
  fs.writeFileSync(clockFile, JSON.stringify({ now, local: new Date(now).toString() }));
}
/** Waits until the screen stops changing. */
async function settle() {
  let last = '';
  for (let i = 0, same = 0; i < 90 && same < 2; i++) {
    await page.waitForTimeout(90);
    const t = await page.evaluate(() => `${location.hash}${document.body.innerText.length}${!!document.querySelector('.boot, .opening, .skeleton')}`).catch(() => `${i}`);
    same = t === last && !t.endsWith('true') ? same + 1 : 0; last = t;
  }
}

let before = new Set();
const CHARS_PER_MIN = 1100; // reading a school text carefully
async function screen({ full = false } = {}) {
  await settle();
  const s = await read();
  const lines = s.text.split('\n').filter(Boolean);
  const bare = (l) => l.replace(/\[\d+ /g, '[');
  const fresh = lines.filter((l) => !before.has(bare(l)));
  before = new Set(lines.map(bare));
  await spend((fresh.join(' ').length / CHARS_PER_MIN) * 60000); // only what is new has to be read
  await keepTime();
  // What was on the screen already is left out; controls stay, because their numbers count.
  const show = full ? lines : lines.filter((l) => fresh.includes(l) || /\[\d+ /.test(l));
  const notes = [...trouble.map((t) => `! ${t}`), s.wide > 0 ? `! ${s.wide} px wider than the phone` : '', s.odd ? `! shows "${s.odd}"` : ''].filter(Boolean);
  trouble = [];
  const old = lines.length - show.length;
  return [`== ${new Date(now).toLocaleString('de-CH', { timeZone: 'Europe/Zurich', dateStyle: 'short', timeStyle: 'short' })}  ${s.hash || '#/'}${s.dialog ? '  (dialog)' : ''}`, ...notes, ...show, old ? `(${old} lines unchanged, "look" shows all)` : ''].filter(Boolean).join('\n');
}
const el = async (n) => { const x = page.locator(`[data-pn="${n}"]`); if (!await x.count()) throw new Error(`There is no [${n}] on this screen. Look again.`); return x.first(); };
const point = async (s) => { if (s.includes(',')) { const [x, y] = s.split(',').map(Number); return { x, y }; } const b = await (await el(s)).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };

const DO = {
  look: () => {},
  open: async () => { await page.goto(`${site.url}/`); before = new Set(); },
  tap: async (n) => { if (n.includes(',')) { const p = await point(n); await page.mouse.click(p.x, p.y); } else await (await el(n)).click(); await spend(3000); },
  type: async (n, ...text) => { const t = text.join(' '), x = await el(n); if (await x.evaluate((e) => e.readOnly)) { await x.click(); await page.keyboard.type(t); } else await x.fill(t); await spend(2000 + t.length * 250); },
  choose: async (n, ...label) => { await (await el(n)).selectOption({ label: label.join(' ') }); },
  key: async (...keys) => { for (const k of keys) await page.keyboard.press(k); await spend(1000); },
  drag: async (a, b) => {
    await (a.includes(',') ? null : (await el(a)).scrollIntoViewIfNeeded());
    const p = await point(a), q = await point(b);
    await page.mouse.move(p.x, p.y); await page.mouse.down(); await page.mouse.move((p.x + q.x) / 2, (p.y + q.y) / 2, { steps: 6 }); await page.mouse.move(q.x, q.y, { steps: 6 }); await page.mouse.up();
    await spend(4000);
  },
  think: async (seconds) => spend(Math.min(1800, +seconds || 0) * 1000),
  back: async () => { await page.goBack().catch(() => {}); },
  reload: async () => { await page.reload(); before = new Set(); },
  // Home, then nine in the morning of the next day (or n days later).
  sleep: async (n = '1') => {
    await page.goto(`${site.url}/#/`); await settle();
    const d = new Date(now); d.setDate(d.getDate() + Math.max(1, +n)); d.setHours(9, 0, 0, 0);
    now = d.getTime(); await page.clock.setSystemTime(now); await page.reload(); before = new Set();
  },
};
/* Presses only what needs no decision: "Read on", "Next", "Begin the story" … Every screen on the way is shown. It stops at every
   question, at every choice, at the result of a block exam, when the day is complete, and at everything it doesn't know. */
const ON = /^(Read on|Next|Next scene|Practise it|Go on|Go on now|Begin the story|Start the story|To the last questions|Go on with scene \d+( of \d+)?|Finish the story|See result|Done|Continue|Continue Mega Story|Next exercise)$/;
const plain = () => page.evaluate((on) => {
  const seen = (e) => e.checkVisibility() && !e.disabled && e.getAttribute('aria-disabled') !== 'true';
  const top = document.querySelector('dialog[open]') || document.querySelector('#app');
  if (!top || document.querySelector('dialog[open]')) return 0;
  if (/This block is complete/.test(top.innerText) || (location.hash.startsWith('#/exam') && /result=1/.test(location.hash))) return 0;
  const ways = [...top.querySelectorAll('.btn.primary.btn-main')].filter(seen);
  if (/^#\/mega/.test(location.hash) && ways.length === 1 && /^(Next|Go on|Questions that come back)/.test(ways[0].innerText.trim())) return +ways[0].dataset.pn || 0;
  const open = [...top.querySelectorAll('.option, [role=radio], [role=slider], input, select, textarea')].filter(seen);
  const next = [...top.querySelectorAll('.btn.primary')].filter(seen).filter((b) => new RegExp(on).test(b.innerText.trim()));
  return !open.length && next.length === 1 ? +next[0].dataset.pn || 0 : 0;
}, ON.source);
async function* walk() {
  for (let i = 0; i < 12; i++) { const n = await plain(); if (!n) return; await DO.tap(String(n)); yield `(pressed ${n})`; }
}
const check = async () => {
  const n = await page.evaluate(() => { const b = [...document.querySelectorAll('#app .btn')].find((x) => x.checkVisibility() && !x.disabled && x.innerText.trim() === 'Check'); return b ? +b.dataset.pn || 0 : 0; });
  if (n) await DO.tap(String(n));
  return n;
};
/** After a choice in "Questions that come back" Lumen asks how sure you are. */
const sure = async (word) => {
  const n = await page.evaluate((w) => { const b = [...document.querySelectorAll('#app button')].find((x) => x.checkVisibility() && !x.disabled && x.innerText.trim() === w); return b ? +b.dataset.pn || 0 : 0; }, word === 'guess' ? 'Guessing' : 'Sure');
  if (n) await DO.tap(String(n));
  return n;
};
/** Hands in a block exam: on to "Before you hand in", and in, if nothing is open. */
const button = (name) => page.evaluate((t) => +[...document.querySelectorAll('dialog[open] button, #app button')].find((x) => x.checkVisibility() && !x.disabled && x.innerText.trim() === t)?.dataset.pn || 0, name);
async function hand() {
  const next = await button('Next') || await button('Skip for now');
  if (!await button('Hand in') && next) { await DO.tap(String(next)); await settle(); await read(); }
  const n = await button('Hand in');
  if (!n) throw new Error('No "Hand in" with everything answered here. Look.');
  await DO.tap(String(n));
}
/** Numbers only, no contents: how far the learner is. */
const status = () => page.evaluate(async () => {
  const [store, { complete }, { db }] = await Promise.all(['core/store.js', 'matura/model.js', 'core/db.js'].map((f) => import(`/js/${f}`)));
  const [prog, blocks, act] = await Promise.all([store.progressMap(), db.all('blocks'), store.getActivity()]);
  const subject = new Map((await store.getTopics({ includeHidden: true })).map((t) => [t.id, t.subjectId]));
  const by = {}, days = new Set(act.map((a) => a.day)), today = store.dayKey();
  for (const b of blocks) {
    const s = subject.get(b.topicId) || '?', x = (by[s] ??= { blocks: 0, complete: 0, storyDone: 0, examPassed: 0 }), p = prog.get(b.id) || {};
    x.blocks++; if (complete(p, b)) x.complete++; if (p.storyDone) x.storyDone++; if (p.examPassed) x.examPassed++;
  }
  const min = (list) => Math.round(list.reduce((n, a) => n + (a.ms || 0), 0) / 60000);
  const exams = act.filter((a) => a.type === 'exam');
  for (const k in by) by[k] = `${by[k].complete} of ${by[k].blocks} complete (${by[k].storyDone} stories, ${by[k].examPassed} exams passed)`;
  return { by, blocks: blocks.length, complete: blocks.filter((b) => complete(prog.get(b.id) || {}, b)).length, studyDays: days.size, minutesToday: min(act.filter((a) => a.day === today)), minutesAll: min(act), exams: exams.length, failed: exams.filter((a) => a.passed === false).length };
});

/* Only for the output: the learner reads everything once, but not the same furniture on every screen. "look" and screens.txt keep it all.
   Numbers stay as they are, so a hidden button can still be used. */
const FURNITURE = /^\[\d+ (button|summary|a) "(Close, your place is kept|Close|Intro|Restart block|Read the scene again|Pause here|Calculator|Take a 5-minute break|Only 5 more minutes|Only 5 minutes today|Stop here|Skip this round|Back|I don’t know|Hint|Skip for now|Overview|Exam level|Check my handwritten work|Show a worked example first|Look at the whole introduction|Speak|Stop|Play again|Back to the block|Show me [^"]*)"|^\[\d+ button ".+" \((minus|divided by|open bracket|close bracket|to the power|square root|pi|times ten to the power|keyboard with letters|Question \d+, answered)\)|^Stopping is fine at any time|^Filled: answered|lines unchanged, "look"|^\(good\)$|^\(pressed \d+\)$/;
let lastPlace = '';
function brief(text, last) {
  return text.split('\n').filter((l) => {
    if (l.startsWith('!') || l.startsWith('==')) return true;
    if (FURNITURE.test(l)) return false;
    if (/^\[\d+ /.test(l) && !/\(right answer\)/.test(l) && (/· off(, chosen)?\]$/.test(l) ? !/chosen\]$/.test(l) : !last)) return false;
    return true;
  }).map((l) => {
    if (!l.startsWith('== ')) return l.replace(/^\[(\d+) (?:button|a|radio|option) /, '[$1 ');
    const [, when, place] = /^== (.*?)  (.*)$/.exec(l) || [, l, ''], same = place === lastPlace; lastPlace = place;
    return same ? `== ${when.split(', ').at(-1)}` : l;
  }).join('\n');
}

// A block exam: "questions" leafs through it with "Skip for now" and shows every question; "exam" puts in the learner's own answers.
const EXAM = () => page.evaluate(() => {
  const app = document.querySelector('#app'), b = [...app.querySelectorAll('button')].filter((x) => x.checkVisibility() && !x.disabled);
  const at = b.map((x) => /Question (\d+) of (\d+)\. Overview/.exec(x.getAttribute('aria-label') || '')).find(Boolean);
  const nr = (t) => +b.find((x) => x.innerText.trim() === t)?.dataset.pn || 0;
  return { at: at ? +at[1] : 0, of: at ? +at[2] : 0, on: nr('Next') || nr('Skip for now'), back: nr('Back'), fields: [...app.querySelectorAll('input, textarea')].filter((x) => x.checkVisibility() && !x.disabled).map((x) => +x.dataset.pn) };
});
async function* exam(answers) {
  let x = await EXAM();
  if (!x.at) throw new Error('This is not a question of a block exam. Look.');
  while (x.at > 1 && x.back) { await DO.tap(String(x.back)); await screen(); x = await EXAM(); }
  if (!answers) {
    for (;;) {
      const t = await screen({ full: true }); yield x.at > 1 ? t.replace(/^(?!==)(?!Question)[^\n[]*\n/gm, (l, i) => (i < t.indexOf('\nQuestion ') ? '' : l)) : t; x = await EXAM();
      if (x.at >= x.of || !x.on) break;
      const at = x.at; await DO.tap(String(x.on)); await settle(); await read(); x = await EXAM();
      if (x.at === at) throw new Error(`Question ${at} did not let go. Look.`);
    }
    while (x.at > 1 && x.back) { await DO.tap(String(x.back)); await settle(); await read(); x = await EXAM(); }
    return;
  }
  if (answers.length !== x.of) throw new Error(`${x.of} questions, but ${answers.length} answers. Use - for one you leave open. Nothing was entered.`);
  for (const a of answers) {
    if (a.startsWith('=')) { const parts = a.slice(1).split(';;'); if (parts.length > x.fields.length) throw new Error(`Question ${x.at} has ${x.fields.length} field(s). Stopped there.`); for (const [i, v] of parts.entries()) await DO.type(String(x.fields[i]), v); }
    else if (a !== '-') for (const n of a.split('+')) await DO.tap(n);
    const text = await screen(), mine = text.split('\n').filter((l) => /· chosen\]$|^\[\d+ (text|textarea|number) ".*" = "[^"]/.test(l)).map((l) => l.replace(/^\[\d+ \w+ /, '').replace(/ · chosen\]$|\]$/, ''));
    yield `${x.at}: ${mine.join(' | ') || (a === '-' ? 'left open' : '! nothing entered')}`;
    const at = x.at; x = await EXAM(); if (at === x.of || !x.on) break;
    await DO.tap(String(x.on)); await screen(); x = await EXAM();
    if (x.at !== at + 1) throw new Error(`After question ${at} came something else. Look.`);
  }
}

let queue = Promise.resolve();
http.createServer((req, res) => {
  let body = '';
  req.on('data', (d) => { body += d; }).on('end', () => {
    queue = queue.then(async () => {
      const out = [];
      try {
        for (const [cmd, ...args] of JSON.parse(body)) {
          if (cmd === 'status') { out.push(JSON.stringify(await status(), null, 1)); continue; }
          if (cmd === 'shot') { const f = path.join(dir, 'shots', `${args[0] || Date.now()}.png`); await page.screenshot({ path: f }); out.push(f); continue; }
          if (cmd === 'stop') { res.end('stopped'); await keepTime(); await context.close(); process.exit(0); }
          const keep = (t) => fs.appendFileSync(path.join(dir, 'screens.txt'), `\n> ${cmd} ${args.join(' ')}\n${t}\n`);
          if (['questions', 'exam'].includes(cmd)) {
            log('do', { cmd, args });
            for await (const t of exam(cmd === 'exam' && args.map(String))) { keep(t); out.push(cmd === 'exam' ? t : brief(t, true).replace(/^==.*\n/, '').replace(/^\[\d+ button "(\d+ \/ \d+|Back|Skip for now|Next|Overview)".*\n?/gm, '')); }
            continue;
          }
          if (['go', 'pick', 'answer'].includes(cmd)) {
            const say = (t) => { keep(t); shown.push(t); };
            const shown = [];
            log('do', { cmd, args });
            if (cmd === 'pick') await DO.tap(String(args[0]));
            if (cmd === 'answer') {
              const parts = args.slice(1).join(' ').split(';;'), all = (await page.evaluate(() => [...document.querySelectorAll('#app input, #app textarea')].filter((x) => x.checkVisibility() && !x.disabled).map((x) => +x.dataset.pn))).filter((n) => n >= +args[0]);
              if (parts.length > 1 && parts.length > all.length) throw new Error(`Only ${all.length} field(s) here. Nothing was entered.`);
              if (parts.length === 1) await DO.type(...args.map(String)); else for (const [i, v] of parts.entries()) await DO.type(String(all[i]), v.trim());
            }
            if (cmd !== 'go') { const chosen = await screen(); const n = await check() || (cmd === 'pick' && await sure(args[1])); say(n ? await screen() : `(no Check to press)\n${chosen}`); }
            for await (const x of walk()) say(`${x}\n${await screen()}`);
            if (!shown.length) say(await screen({ full: true }));
            out.push(...shown.map((t, i) => brief(t, i === shown.length - 1)));
            continue;
          }
          if (cmd === 'hand') { log('do', { cmd }); await hand(); const t = await screen({ full: true }); keep(t); out.push(brief(t, true)); continue; }
          if (!DO[cmd]) throw new Error(`Unknown: ${cmd}. Known: ${[...Object.keys(DO), 'go', 'pick', 'answer', 'questions', 'exam', 'hand', 'status', 'shot', 'stop'].join(', ')}`);
          await DO[cmd](...args.map(String));
          log('do', { cmd, args });
          const text = await screen({ full: ['look', 'open', 'reload', 'sleep'].includes(cmd) });
          keep(text);
          out.push(cmd === 'look' ? text : brief(text, true));
        }
      } catch (e) { out.push(`FAILED: ${e.message.split('\n').slice(0, 4).join(' ')}`); }
      res.end(out.join('\n\n'));
    });
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Ready. Device: ${dir}`));
await page.goto(`${site.url}/`);

// One subject only (PLAY_SUBJECT = its option id, e.g. chemie): the setup is filled in and just this subject gets its lessons, so the
// Mega Story consists of it alone. The exam is as far away as about four hours a day need, repetition included.
if (SUBJECT) {
  await settle();
  const minutes = Object.values(JSON.parse(fs.readFileSync(new URL(`../../lumen/js/data/course/${SUBJECT}.json`, import.meta.url))).lz).reduce((n, x) => n + (x.minutes || 0), 0);
  const day = new Date(now + (10 + Math.ceil(((minutes * 1.4) / 240) * (7 / 6))) * 864e5).toISOString().slice(0, 10);
  const made = await page.evaluate(async ([option, date]) => {
    const [store, model, packs, { DEFAULT_CONFIG }] = await Promise.all(['core/store.js', 'matura/model.js', 'matura/readymade.js', 'data/matura.js'].map((f) => import(`/js/${f}`)));
    if ((await store.getMatura())?.configured) return false;
    await store.setMatura({
      ...structuredClone(DEFAULT_CONFIG), configured: true, dates: { part1: date, part2: date }, levels: { sprache3: 'erweitert' },
      choices: { ...DEFAULT_CONFIG.choices, kunst: 'musik', landessprache: 'franzoesisch', sprache3: 'englisch', schwerpunkt: 'sf-physik-am', ergaenzung: 'ef-pp' },
    });
    const { subjects } = await model.loadMatura();
    await store.setAiMaster(subjects.find((s) => s.optionId === option).slot, true);
    await packs.ensureAllReady();
    return true;
  }, [SUBJECT, day]);
  if (made) { await page.reload(); await settle(); console.log(`Set up for ${SUBJECT}, exam on ${day}`); }
}
