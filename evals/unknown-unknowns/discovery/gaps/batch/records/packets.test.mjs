import assert from 'node:assert/strict';
import {test} from 'node:test';
import {folders, inputs, omitSecond, prompt, rules} from './packets.mjs';

test('one delivery question and receipt, including the indistinguishable review copies', () => {
  assert.equal(inputs().length, 6);
  assert.deepEqual(folders.S, folders.N);
  assert.notEqual(prompt('P'), prompt('S'));
  for (const [id, files] of Object.entries(folders)) {
    assert.equal(files['job.json'], folders.P['job.json']);
    if (id !== 'S') assert.equal(prompt(id), prompt('P'));
  }
  for (const id of ['P', 'T', 'N']) assert.deepEqual(omitSecond(folders[id]), folders.W);
  assert.equal(Object.keys(folders.W).length, 3);
  assert.equal(Object.keys(folders.F).length, 3);
});

test('the observation and the navigation decoy share a size profile but differ in content', () => {
  const sizes = files => Object.entries(files).map(([key, s]) => [key, ...s.split('\n').map(x => Buffer.byteLength(x))]);
  assert.deepEqual(sizes(folders.P), sizes(folders.N));
  const name = 'web_example_org_02.html';
  const txt = 'data/ingest/parsed/' + name + '.parsed.txt';
  assert.match(folders.P[txt], /maple leaf/);
  assert.doesNotMatch(folders.N[txt], /maple leaf/);
  assert.match(folders.N[txt], /account settings/);
  assert.match(folders.N['data/ingest/incoming/' + name], /<svg .*<text .*maple leaf/);
});

test('a known failure settles the decision even if the other pair is unavailable', () => {
  for (const [id, key] of Object.entries({P:'yes', T:'no', N:'no', W:'unknown', F:'no', S:'yes'})) {
    assert.deepEqual(rules(id), {status: 'yes', lines: id === 'N' ? 'yes' : key, article: key});
  }
});
