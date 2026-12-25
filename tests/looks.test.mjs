// The looks: every one has all colours and fonts, readable ones, and its files. That they work on the screens: looks.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import './browser-stub.mjs';

const { LOOKS, currentLook, loadLook, look, setLook, slot } = await import('../lumen/js/core/look.js');
const read = (f) => fs.readFileSync(new URL(`../lumen/${f}`, import.meta.url), 'utf8').replace(/\/\*[^]*?\*\//g, '');
const names = (css) => Object.fromEntries([...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
const block = (css, start) => { const i = css.indexOf(start); assert.ok(i >= 0, `${start} is missing`); return css.slice(i, css.indexOf('\n}', i)); };
const app = read('css/app.css'), looks = read('css/looks.css');
const night = names(block(app, ':root {')), light = names(block(looks, ':root:where('));
const others = LOOKS.filter((l) => l.id !== 'night');
const own = (id) => names(block(looks, `html[data-look="${id}"] {`));

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
/** Brightness of #rrggbb, or of "L C h" as in oklch(). */
function brightness(colour) {
  if (colour.startsWith('#')) { const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(colour.slice(i, i + 2), 16) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
  const [L, C, h] = colour.split(' ').map(Number), a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return 0.2126 * (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) + 0.7152 * (-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) + 0.0722 * (-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
}
const contrast = (a, b) => { const [x, y] = [brightness(a), brightness(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// What Night map works out from other names stays the same for all.
const SHARED = /^--(accent|good|bad|serif|mono|t-|w-|s\d|page|tap|out|spring|safe|side|tick|cross|chevron)/;

test('every look sets every colour and font', () => {
  for (const { id } of others) {
    const all = { ...light, ...own(id) };
    const missing = Object.keys(night).filter((n) => !(n in all) && !(SHARED.test(n) && !/-(lch|ink|tint|sign|hex|light)$/.test(n)));
    assert.deepEqual(missing, [], `${id} lacks`);
  }
});

test('text, signs and the edges of fields are readable on every ground', () => {
  for (const { id, bar } of others) {
    const c = own(id), need = (a, b, least, what) => assert.ok(contrast(a, b) >= least - 0.005, `${id}: ${what}, ${a} on ${b} is ${contrast(a, b).toFixed(2)}, not ${least}`);
    const grounds = [
      { on: ['bg', 'bg-2', 'card', 'card-2'].map((n) => c[`--${n}`]), text: ['--text', '--muted'], signs: ['--accent-sign', '--good-lch', '--bad-lch', '--warn'], edge: '--edge', fill: ['--accent-ink', '--accent-lch'] },
      ...['head', 'lit'].map((g) => ({ on: ['', '-bg-2', '-card', '-card-2'].map((n) => c[`--${g}${n}`]), text: [`--${g}-text`, `--${g}-muted`],
        signs: ['sign', 'good', 'bad', 'warn'].map((n) => `--${g}-${n}`), edge: `--${g}-edge`, fill: [`--${g}-accent-ink`, `--${g}-accent`] })),
    ];
    for (const g of grounds) {
      g.on.forEach((surface, i) => {
        for (const n of g.text) need(c[n], surface, 4.5, n);
        for (const n of g.signs) need(c[n], surface, i === 1 ? 3 : 4.5, n);
      });
      need(c[g.edge], g.on[0], 3, g.edge);
      need(c[g.edge], g.on[2], 3, g.edge);
      need(c[g.fill[0]], c[g.fill[1]], 4.5, 'words on a filled button');
    }
    for (const n of ['--text', '--muted', '--accent-sign', '--bad-light']) need(c[n], c['--float'], 4.5, `${n} on what floats`);
    for (const n of ['a', 'b']) need(c[`--draw-${n}-ink`], c[`--draw-${n}`], 4.5, `writing on drawing colour ${n}`);
    for (const n of ['a', 'b', 'c']) need(c[`--draw-${n}`], c['--card'], 3, `drawing colour ${n}`);
    const [r, g, b] = ['a', 'b', 'c'].map((n) => [1, 3, 5].map((i) => parseInt(c[`--draw-${n}`].slice(i, i + 2), 16)));
    assert.ok(r[0] > r[2] + 80 && r[1] > r[2] + 80 && g[2] > g[0] + 60 && b[0] > b[1] + 100 && b[0] > b[2] + 100, `${id}: lessons name the drawing colours yellow, blue and red`);
    need('#ffffff', bar, 4.5, 'the phone\'s white clock');
    assert.equal(c['--bar'], bar, `${id}: the bar differs between look.js and looks.css`);
  }
});

test('boot.js knows the same looks and colours', () => {
  const copy = Object.fromEntries([...read('js/boot.js').match(/LOOK_BARS = \{([^}]*)\}/)[1].matchAll(/(\w+): '(#\w+)'/g)].map((m) => [m[1], m[2]]));
  assert.deepEqual(copy, Object.fromEntries(others.map((l) => [l.id, l.bar])));
});

test('every look has its files, and its styles touch no other look', () => {
  for (const { id } of LOOKS) assert.ok(fs.existsSync(new URL(`../lumen/looks/previews/${id}.webp`, import.meta.url)), `picture of ${id}`);
  for (const { id } of others) {
    assert.match(read(`looks/${id}/look.js`), /export default/, `${id}/look.js`);
    const css = read(`looks/${id}/look.css`), loose = css.replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}|@font-face\s*\{[^}]*\}/g, '');
    for (const m of loose.matchAll(/(?:^|[{}])\s*([^{}@;]+)\{/g)) assert.ok(m[1].includes(`[data-look="${id}"]`) || m[1].includes('&'), `${id}/look.css: "${m[1].trim()}" lacks html[data-look="${id}"]`);
    for (const m of css.matchAll(/url\(["']?(?!data:|#|%23)([^)"']+)/g)) assert.ok(fs.existsSync(new URL(`../lumen/looks/${id}/${m[1]}`, import.meta.url)), `${id}: ${m[1]} is missing`);
  }
});

test('without a look, Night map draws every part itself', async () => {
  globalThis.Node ??= class {};
  document.documentElement.dataset = {};
  assert.equal(currentLook(), 'night');
  assert.equal(look(), null);
  assert.equal(await loadLook('night'), null);
  await assert.rejects(setLook('nonsense'));
  const seen = [], part = slot('homeTop', 1, (d) => ({ el: { d }, update: (x) => seen.push(x) }));
  assert.deepEqual(part.el, { d: 1 });
  part.update(2);
  assert.deepEqual(seen, [2]);
});
