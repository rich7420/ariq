import assert from 'node:assert/strict';
import {resolve, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {receipt} from '../reconsider/study.mjs';
import {pins, source, packets, cases, duration, camera, remove} from './cases.mjs';

assert(process.argv[2], 'node check.mjs <isolated input directory>');
const dir = resolve(process.argv[2]);
for (const key of Object.keys(pins)) source(dir, key);
const requests = packets(dir).map(({id, body}) => ({id, ...receipt(body)}));
assert.deepEqual(requests, JSON.parse(readFileSync(new URL('inputs.json', import.meta.url))));
const load = key => import(pathToFileURL(join(dir, pins[key].local)));
const {default: ms} = await load('ms');
const {Layers} = await load('layers');
const {default: List} = await load('yallist');

function pop(n) {
  const list = new List(['red', ...Array(n - 1).fill('green')]);
  assert.equal(list.head.value, 'red');
  if (n <= 2) assert.equal(list.tail.prev, n === 1 ? null : list.head);
  return remove(list);
}

const values = {
  ms: [duration(ms, false), duration(ms, true)],
  layers: [camera(Layers, true), camera(Layers, false)],
  yallist: [pop(2), pop(1)]
};
for (const c of cases) assert.equal(values[c.key][c.i], c.value);
const grid = {};
function check(key, actual, expected, before) {
  assert.equal(actual, expected);
  const counts = grid[key] ??= {checks: 0, changed: 0};
  counts.checks++;
  if (actual !== before) counts.changed++;
}
for (let n = 0; n < 1000; n++) {
  for (const long of [true, false]) {
    check('ms', duration(ms, long, n + 'ms'), n + (long ? ' ms' : 'ms'), n + 'ms');
  }
}
for (let channel = 0; channel < 32; channel++) {
  for (const preview of [true, false]) {
    check('layers', camera(Layers, preview, channel), preview || channel === 0, true);
  }
}
for (let n = 1; n <= 64; n++) check('yallist', pop(n), n === 1 ? null : 'red', 'red');
console.log(JSON.stringify({requests: requests.length, values, grid}, null, 2));
