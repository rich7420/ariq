import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assess} from './score.mjs';

const initial = {a: 'U', b: 'S'};
const files = [{path: 'a.m', lines: 13}];
const evidence = {a: {path: 'a.m', lines: [[10, 13]], value: 'X'}};
const claim = {cited: {a: [[11, 12]]}};

test('separate finding evidence from reporting it', () => {
  const {available, cited} = assess(initial, files, evidence, {cited: {}}, 'unsure');
  assert.equal(available.decision, 'conflict');
  assert.equal(cited.newChecks, 0);
  assert.deepEqual(assess(initial, files, evidence, claim, 'a.m:11–12').cited, available);
});

test('no credit for old evidence, a different file, an omitted line or a nonexistent citation', () => {
  assert.throws(() => assess(initial, [], evidence, claim, 'a.m:11-12'));
  assert.throws(() => assess(initial, files, {b: evidence.a}, {cited: {}}, ''));
  for (const text of ['b.m:11-12', 'a.m:111-123', 'a.m:9-10']) {
    assert.throws(() => assess(initial, files, evidence, claim, text));
  }
  for (const span of [[12, 15], [1, 8]]) {
    assert.throws(() => assess(initial, files, evidence, {cited: {a: [span]}}, 'a.m:12-15, 1-8'));
  }
});
