// The app without a screen: a small browser stand-in, a database in memory, and fetch() that reads the app's own files.
import fs from 'node:fs/promises';
import './browser-stub.mjs';
import { installIndexedDB } from './fake-indexeddb.mjs';
import { allPacks } from './server.mjs';

const APP = new URL('../lumen/', import.meta.url);
installIndexedDB();
// The older packs count as switched on here (allPacks), unless a test asks for the list as it is: packs.asShipped = true.
export const packs = { asShipped: false };
globalThis.fetch = async (url) => {
  const path = String(url).replace(/^https?:\/\/localhost\//, '').split('?')[0];
  if (/^\w+:/.test(path)) throw new TypeError('Tests have no internet');
  try {
    const data = await fs.readFile(new URL(path, APP));
    return new Response(path.endsWith('found-index.json') && !packs.asShipped ? allPacks(data) : data);
  } catch { return new Response('', { status: 404 }); }
};

/** Loads a module of the app: await app('core/store.js') */
export const app = (path) => import(new URL(`js/${path}`, APP));
export const readJson = async (path) => JSON.parse(await fs.readFile(new URL(path, APP), 'utf8'));

const { db, STORES } = await app('core/db.js');
export { db };
export async function emptyDevice() { for (const s of STORES) await db.clear(s); }

/** A learner who has set up the Matura, with the ready-made blocks of these subjects. Returns what the plan needs. */
export async function student(options = ['chemie'], dates = { part1: '2027-08-20', part2: '2028-01-20' }, choices = {}) {
  const [store, { DEFAULT_CONFIG }, model, ready] = await Promise.all(['core/store.js', 'data/matura.js', 'matura/model.js', 'matura/readymade.js'].map(app));
  await store.setMatura({ ...structuredClone(DEFAULT_CONFIG), choices: { ...DEFAULT_CONFIG.choices, ...choices }, configured: true, dates });
  const { subjects } = await model.loadMatura();
  for (const s of subjects.filter((x) => options.includes(x.optionId))) {
    await store.setAiMaster(s.slot, true);
    await ready.ensureReady(s, (await model.subjectState(s)).syllabus.lernziele);
  }
  return context();
}
/** Everything computePlan() and nextStep() ask for, as it is now. */
export async function context() {
  const [store, model, planner] = await Promise.all(['core/store.js', 'matura/model.js', 'matura/plan.js'].map(app));
  const [prog, activity, { config, subjects }] = await Promise.all([store.progressMap(), store.getActivity(), model.loadMatura()]);
  const ctx = { config, subjects, prog, activity };
  return { ...ctx, plan: await planner.computePlan(ctx) };
}
