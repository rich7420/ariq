import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {standard} from '../../evals/unknown-unknowns/discovery/workflow/standard.mjs';

function fixture(size = 6, choice = 'a/5') {
  const initial = ['a', 'b', 'c'];
  const tasks = [{id: 1, initial, ordinary: 'd', workflow: 'e'}];
  const pages = [...initial, 'd', 'e', 'b in:name,description,topics,readme'].map(query => ({
    query, results: Array.from({length: initial.includes(query) ? size : 0},
      (_, i) => [query + '/' + i, 1, 0, 0, null, 0, 0, 0]),
  }));
  const choices = {1: {stop: choice}};
  const grades = {
    '1/a/0': ['operation', 'unshown'], '1/b/0': ['unshown', 'unshown'], '1/c/0': ['unshown', 'unshown'],
    ['1/' + choice]: ['direct', 'direct'],
  };
  return {tasks, primary: {pages, choices, grades}};
}

it('reserves the first two positions within the cap and compares both passes', () => {
  const {tasks, primary} = fixture();
  const input = {choices: {1: 'c/4'}, grades: {'1/c/4': ['direct', 'blocked']}};
  const a = standard(tasks, primary, input);
  expect(a.rows[0]).toMatchObject({rank: 15, fullVisible: false, initial: {direct: 'no', operation: 'yes'}});
  expect(a.direct.stop).toMatchObject({wins: [1], net: [1, 1]});
  expect(a.direct.stopPick.ties).toEqual([1]);
  const b = standard(tasks, primary, input, 1);
  expect(b.direct.stopPick).toMatchObject({losses: [1], net: [-1, -1]});
  expect(b.operation.stop).toMatchObject({wins: [1], net: [1, 1]});
  for (const name of ['a/0', 'b/0', 'a/5', 'd/0'])
    expect(() => standard(tasks, primary, {choices: {1: name}, grades: {}})).toThrow(/displayed/);
});

it('retains ties on shared missing evidence and never replaces the grade or an identical choice', () => {
  const {tasks, primary} = fixture(4, 'c/2');
  primary.grades['1/c/2'] = ['unavailable', 'unavailable'];
  const input = {choices: {1: 'c/2'}, grades: {}};
  const b = standard(tasks, primary, input, 1);
  expect(b.direct.counts.unknown).toBe(1);
  expect(b.direct.stopPick).toMatchObject({ties: [1], net: [0, 0]});
  expect(() => standard(tasks, primary, {...input, grades: {'1/c/2': ['direct', 'direct']}})).toThrow(/unused/i);
  expect(() => standard(tasks, primary, {...input, choices: {1: 'c/0'}})).toThrow(/reuse/);
});

it('distinguishes an invalid response from an ungraded choice or an incomplete file', () => {
  const {tasks, primary} = fixture(6, 'a/4');
  const input = {choices: {1: null}, grades: {}};
  expect(standard(tasks, primary, input)).toMatchObject({excluded: [1], rows: []});
  expect(() => standard(tasks, primary, {...input, choices: {}})).toThrow(/missing/i);
  expect(() => standard(tasks, primary, {...input, choices: {1: null, 2: 'a/3'}})).toThrow(/unused/i);
  const choices = {1: 'a/3'};
  for (const pair of [undefined, ['direct'], ['unknown', 'blocked'], ['unavailable', 'operation']])
    expect(() => standard(tasks, primary, {choices, grades: {'1/a/3': pair}})).toThrow(/grade/);
  const valid = standard(tasks, primary, {choices, grades: {'1/a/3': ['operation', 'direct']}});
  expect(valid.rows[0].fullVisible).toBe(true);
  expect(valid.direct.stopPick.losses).toEqual([1]);
});
