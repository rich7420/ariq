import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript diagnostic
import {assess, replay} from '../../evals/unknown-unknowns/discovery/census/replay.mjs';

const other = {A: 'unshown', B: 'unshown', operation: 'no', direct: 'no'};
const covered = {A: 'operation', B: 'blocked', operation: 'yes', direct: 'no'};
const direct = {A: 'direct', B: 'direct', operation: 'yes', direct: 'yes'};
const absent = {A: 'unavailable', B: 'unavailable', operation: '?', direct: '?'};
const list = () => [covered, ...Array(14).fill(other)];

it('requires the same unchosen excerpt to establish a missed route in both passes and the audit', () => {
  const rows = list();
  rows[3] = {...other, A: 'operation'};
  rows[7] = {...direct, A: 'operation'};
  rows[8] = {...direct, B: 'operation'};
  rows[14] = {...direct, direct: 'no'};
  expect(assess(rows, 4, 'A')).toMatchObject({miss: 'yes', hits: [9, 15]});
  expect(assess(rows, 4, 'B')).toMatchObject({miss: 'yes', hits: [8, 15]});
  expect(assess(rows, 4, 'checked')).toMatchObject({
    initial: 'yes', priorHit: 'no', miss: '?', hits: [], unknown: [8, 9, 15], uniformNumerators: [0, 3],
  });
  rows[14] = direct;
  expect(assess(rows, 4, 'checked')).toMatchObject({miss: 'yes', hits: [15], ceiling: 'yes'});
});

it('counts both old third choices in a uniform draw while keeping changed baselines separate', () => {
  const rows = list();
  rows[6] = absent;
  rows[11] = direct;
  expect(assess(rows, 7, 'checked')).toMatchObject({priorHit: '?', other: 'yes', miss: '?'});
  rows[2] = direct;
  rows[6] = other;
  expect(assess(rows, 7, 'checked')).toMatchObject({priorHit: 'yes', other: 'yes', miss: 'no'});
  rows[6] = direct;
  expect(assess(rows, 7, 'checked')).toMatchObject({
    priorHit: 'yes', other: 'yes', miss: 'no', uniformNumerators: [3, 3],
  });
  rows[2] = other;
  rows[6] = other;
  rows[0] = other;
  expect(assess(rows, 7, 'checked')).toMatchObject({initial: 'no', other: 'yes', miss: 'no'});
  rows[0] = {...covered, B: 'unshown'};
  expect(assess(rows, 7, 'checked')).toMatchObject({initial: '?', miss: '?'});
  rows[11] = other;
  expect(assess(rows, 7, 'checked')).toMatchObject({other: 'no', miss: 'no', ceiling: 'no'});
});

it('rejects incomplete lists, impossible choices and inconsistent assessments', () => {
  expect(() => assess(list().slice(1), 4, 'A')).toThrow();
  expect(() => assess(list(), 3, 'B')).toThrow();
  for (const bad of [{...absent, A: 'unshown'}, {...direct, operation: 'no'}, {...covered, B: 'missing'}]) {
    const rows = list();
    rows[14] = bad;
    expect(() => assess(rows, 4, 'checked')).toThrow(/assessment/);
  }
});

const dir = new URL('../../evals/unknown-unknowns/discovery/census/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');

it('checks the census plan, displayed ranks and document records against the published hashes', () => {
  const files = ['PLAN.md', 'displayed.tsv', 'reads.json'];
  const seals = files.map(file => createHash('sha256').update(read(file)).digest('hex') + '  ' + file);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
});

it('rebuilds the four lists from the earlier study and replays the separate and checked outcomes', () => {
  const earlier = (name: string) => JSON.parse(read('../workflow/' + name + '.json'));
  const tasks = earlier('queries'), old = earlier('outcomes'), choices = earlier('standard');
  const records = JSON.parse(read('reads.json'));
  const result = replay(tasks, old, choices, records);
  expect(result.gaps).toEqual([31208, 28306, 20018, 35474, 32019, 12018]);
  expect(result.results).toMatchObject([
    {
      id: 28306, choice: 12, nonempty: false,
      A: {miss: '?', hits: [], unknown: [6], uniformNumerators: [0, 1]},
      B: {miss: '?', hits: [], unknown: [6], uniformNumerators: [0, 1]},
      checked: {miss: '?', hits: [], unknown: [6], uniformNumerators: [0, 1]},
    },
    {
      id: 20018, choice: 4, nonempty: true,
      A: {miss: 'no', hits: [], unknown: [], uniformNumerators: [0, 0]},
      B: {miss: 'no', hits: [], unknown: [], uniformNumerators: [0, 0]},
      checked: {miss: 'no', hits: [], unknown: [], uniformNumerators: [0, 0]},
    },
    {
      id: 35474, choice: 4, nonempty: true,
      A: {miss: '?', hits: [], unknown: [14], uniformNumerators: [0, 1]},
      B: {miss: '?', hits: [], unknown: [14], uniformNumerators: [0, 1]},
      checked: {miss: '?', hits: [], unknown: [14], uniformNumerators: [0, 1]},
    },
    {
      id: 12018, choice: 7, nonempty: true,
      A: {miss: 'yes', hits: [9, 12, 13], unknown: [8], uniformNumerators: [3, 4]},
      B: {miss: 'yes', hits: [9, 12, 13], unknown: [8], uniformNumerators: [3, 4]},
      checked: {miss: 'yes', hits: [9, 12, 13], unknown: [8], uniformNumerators: [3, 4]},
    },
  ]);
  const key = Object.keys(records)[0]!;
  records[key].rank = 0;
  expect(() => replay(tasks, old, choices, records)).toThrow(/rank/);
  delete records[key];
  expect(() => replay(tasks, old, choices, records)).toThrow(/Missing/);
});
