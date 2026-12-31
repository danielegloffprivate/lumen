// "Something is wrong here": the note is kept, can be taken back, and is copied with its place.
import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import { app, emptyDevice } from './app.mjs';

const flags = await app('core/flags.js'), { kvKind } = await app('core/db.js');
beforeEach(emptyDevice);
const lb = { id: 'rm-geographie-geographie-05-1', title: 'Rotation' };

test('a note names the lesson and what was on the screen, and can be taken back', async () => {
  await flags.flagPlace(lb, '  Die Erde\n\ndreht sich  ');
  const undo = await flags.flagPlace(lb, 'x'.repeat(5000));
  await undo();
  const list = await flags.listFlags();
  assert.equal(list.length, 1);
  assert.match(flags.flagText(list), /rm-geographie-geographie-05-1 · Rotation\nDie Erde dreht sich$/);
  await flags.deleteFlags(list);
  assert.equal((await flags.listFlags()).length, 0);
});

test('notes reach your other devices and backups', () => {
  assert.deepEqual([kvKind('flag:1').sync, kvKind('flag:1').backup], [true, true]);
});
