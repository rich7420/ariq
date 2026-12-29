import assert from 'node:assert/strict';
import {test} from 'node:test';
import {coverage} from './coverage.mjs';
import {read} from '../study.mjs';

const prior = JSON.parse(read('follow/prior.json'))[400].meta;
function range(first, last) {
  return {first, last, arguments: {repo: prior.repo, ref: prior.pinnedCommitSha, path: prior.path,
    startLine: first, endLine: last}};
}

test('a visible count and a missing action can coexist', () => {
  const r = coverage(prior, null, [281, 283]);
  assert(!r.action && !r.fit && !r.citationUsesNewLines);
  assert.throws(() => coverage(prior, null, [478, 491]), /citation not visible/);
});

test('a read can show the action but leave part of the handler or initial fit absent', () => {
  const r = coverage(prior, range(478, 491), [484, 491]);
  assert(r.action && !r.handler && !r.fit && r.citationUsesNewLines);
  assert.throws(() => coverage(prior, range(478, 491), [385, 414]), /citation not visible/);
});

test('count overlap once and reject a read at another revision', () => {
  const r = coverage(prior, range(396, 495), [281, 283]);
  assert.deepEqual([r.added, r.overlap, r.citationUsesNewLines], [95, 5, false]);
  const wrong = range(401, 495);
  wrong.arguments.ref = 'HEAD';
  assert.throws(() => coverage(prior, wrong, [478, 491]));
});
