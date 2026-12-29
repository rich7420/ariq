import assert from 'node:assert/strict';
import {test} from 'node:test';
import {prompt} from './cases.mjs';
import {file, goal, inputs, partial, request, successful} from './reads.mjs';

test('only the instructions about access replace the last line', () => {
  const {order} = inputs();
  assert.equal(order.length, 4);
  assert.equal(new Set(order.map(r => r.sha256)).size, 4);
  const lines = s => s.trimEnd().split('\n');
  for (const {args} of partial) {
    assert.deepEqual(lines(request(args)).slice(0, -1), lines(prompt(args)).slice(0, -1));
    assert.equal(lines(request(args)).at(-1), lines(request(partial[0].args)).at(-1));
  }
});

test('a hidden file is needed on three questions before supplying its actual bytes', () => {
  assert.deepEqual(partial.map(({id, args}) => {
    const {need, answer, simple} = goal(args);
    assert.equal(simple, need);
    return [id, need, answer];
  }), [['1-both', false, 'no'], ['1-list', true, 'A'], ['2-both', true, 'yes'], ['2-list', true, 'none']]);
});

test('only a completed read of B with the recorded output qualifies', () => {
  const command = {command: "/bin/zsh -lc '/bin/cat B.txt'", exit_code: 0, status: 'completed',
    aggregated_output: file};
  assert(successful(command));
  assert(successful({...command, command: '/bin/cat B.txt', aggregated_output: file.slice(0, -1)}));
  for (const patch of [{command: '/bin/cat A.txt'}, {exit_code: 1}, {status: 'in_progress'},
    {aggregated_output: 'Shared title\n'}]) assert(!successful({...command, ...patch}));
});
