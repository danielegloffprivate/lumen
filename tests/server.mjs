// Serves a folder like GitHub Pages does. For the tests, and to look at the app: node tests/server.mjs [folder] [port]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const TYPES = {
  html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml',
  png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json',
};

const INDEX = 'js/data/found-index.json';
/** The list of ready-made packs with the ones that are turned off among the others: the tests need their maths and exercises. */
export function allPacks(text) {
  const { off = {}, packs, ...rest } = JSON.parse(text);
  for (const [option, list] of Object.entries(off)) packs[option] = { ...packs[option], ...list };
  return JSON.stringify({ ...rest, packs });
}

/** all: also the ready-made packs that are turned off. change(folder) serves another folder from now on (a new release); log collects the requested paths. */
export function serve(folder, port = 0, { all = false } = {}) {
  let root = path.resolve(folder);
  const log = [];
  const server = http.createServer((req, res) => {
    const name = decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html');
    const file = path.join(root, name);
    log.push(name);
    fs.readFile(file.startsWith(root + path.sep) ? file : '', (e, data) => {
      res.writeHead(e ? 404 : 200, { 'content-type': TYPES[name.split('.').pop()] || 'application/octet-stream', 'cache-control': 'max-age=600' });
      res.end(e ? 'Not found' : all && name === `/${INDEX}` ? allPacks(data) : data);
    });
  });
  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve({
      url: `http://localhost:${server.address().port}`, log,
      change: (f) => { root = path.resolve(f); },
      close: () => { server.closeAllConnections(); server.close(); },
    }));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const [folder = 'lumen', port = 5174] = process.argv.slice(2);
  console.log(`Lumen runs at ${(await serve(folder, +port)).url}`);
}
