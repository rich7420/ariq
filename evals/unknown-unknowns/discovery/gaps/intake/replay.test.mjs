import assert from 'node:assert/strict';
import test from 'node:test';
import {read, receipt} from './panel.mjs';
import {loadRun} from './records.mjs';
import {results} from './tables.mjs';

test('a shortened file list cannot silently bypass a launch-time check', () => {
  const partial = read('FROZEN.sha256').replace(/^.*  reference.tsv\n/m, '');
  assert.throws(() => loadRun(null, null, name =>
    name === 'FROZEN.sha256' ? partial : read(name)), /launch digest/);
});

test('even offline, a dependent retry has to repeat the same prompt', () => {
  const rows = read('answers.jsonl').trimEnd().split('\n').map(s => JSON.parse(s));
  const i = rows.findIndex(r => r.id.endsWith('P') && r.attempt === 1 && r.valid);
  assert(i >= 0);
  const first = {...rows[i], valid: false, reason: 'format', text: '{}', response: receipt('{}')};
  rows[i].attempt = 2;
  rows.splice(i,0,first);
  const replay = () => loadRun(null, null, name => name === 'answers.jsonl' ?
    rows.map(r => JSON.stringify(r)).join('\n') + '\n' : read(name));
  replay();
  first.prompt = receipt('different request');
  assert.throws(replay, /retry prompt/);
});

test('a lost coding batch cannot remove an observed read or available gain', () => {
  const base = loadRun();
  const index = base.batches.T09S[0].number - 1;
  const rows = base.codings.slice();
  const batch = rows[index];
  const failed = {...batch, text: '[]', response: receipt('[]'), valid: false, reason: 'format'};
  rows.splice(index - batch.attempt + 1, batch.attempt, {...failed, attempt: 1}, {...failed, attempt: 2});
  const partial = loadRun(null, null, name => name === 'votes.jsonl'
    ? rows.map(r => JSON.stringify(r)).join('\n') + '\n' : read(name));
  assert.equal(partial.votes[14].T09S, null);
  function observed(run) {
    const block = results(run).split('## One additional read')[1];
    const row = block.split('\n').find(s => s.startsWith('| S | 14 |'));
    return row.split(' | ').slice(-3);
  }
  assert.deepEqual(observed(partial), observed(base));
});
