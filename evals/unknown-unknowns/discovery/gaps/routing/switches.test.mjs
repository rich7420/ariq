import assert from 'node:assert/strict';
import {test} from 'node:test';
import {read} from './panel.mjs';
import {compare, report} from './switches.mjs';

const row = (id, eligible) => ({id, eligible, direct: 'README', cue: eligible[0] ?? 'STOP'});

test('opposing action types count only within the same group', () => {
  const rows = [row('a', ['README']), row('b', ['CODE']), row('c', ['CODE'])];
  const together = compare(rows, () => 'one path');
  assert.deepEqual(together.opposite, [['a', 'b'], ['a', 'c']]);
  assert.equal(together.fixed, 2);
  assert.equal(together.any, 3);
  assert.deepEqual(together.changes, [0, 2]);
  const apart = compare(rows, r => r.id === 'a');
  assert.equal(apart.fixed, 3);
  assert.equal(apart.opposite.length, 0);
});

test('unresolved checks and shared sources do not force a change', () => {
  const rows = [row('a', ['README', 'CODE']), row('b', ['CODE']), row('c', [])];
  const r = compare(rows, () => 'one path');
  assert.equal(r.pairs, 3);
  assert.deepEqual(r.covered, [['a', 'b']]);
  assert.deepEqual(r.opposite, []);
  assert.equal(r.fixed, 2);
  assert.equal(r.any, 2);
  assert.deepEqual(r.changes, [0, 3]);
});

test('saved counts match the frozen readings and assignments', () => {
  assert.equal(report(), read('SWITCHES.md'));
});
