import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript diagnostic
import {replay} from '../../evals/unknown-unknowns/discovery/combination/agreement/replay.mjs';

const tasks = Array.from({length: 24}, (_, i) => ({id: i + 1, initial: ['a', 'b', 'c'].map(s => s + i)}));
const names = ['a/first', 'a/second', 'a/pick', 'a/next'];
const pick = (name: string) => [name, 80];
const draws = (a: string, b: string) => ({plain: [pick(a), pick(b)], combination: [pick(b), pick(a)]});
const doc = (a: string, b = a) => ({
  commit: 'a'.repeat(40), path: 'README.md', truncated: false, length: 3, grades: [a, b],
  lines: [a, b].map(g => g === 'unavailable' ? '' : '2-3'),
});
const start = () => ({
  pages: tasks.flatMap(t => t.initial.map(query => ({
    query, results: names.map(n => [n, 1, 1, 0, 10, 0, 0, 0]),
  }))),
  choices: Object.fromEntries(tasks.map(t => [t.id, draws('a/pick', t.id === 1 ? 'a/pick' : 'a/next')])),
});
const first = () => ({
  '1/a/first': doc('operation'), '1/a/second': doc('unshown'), '1/a/pick': doc('operation'),
});

it('excludes split choices with identical frequencies and forecasts only the third excerpt', () => {
  const reads = {...first(), '1/a/first': doc('direct'), '1/a/pick': doc('direct', 'blocked')};
  const data = start();
  data.pages[0]!.results = [];
  const result = replay(tasks, data, {reads, follow: {}});
  expect(result.eligible).toEqual([]);
  const [a, b] = result.passes;
  expect(a.all).toMatchObject({ids: [1], bounds: {third: [1, 1], firstGain: [0, 0], alreadyCovered: [1, 1]}});
  expect(a.nonempty).toMatchObject({ids: [], thirdForecast: {n: 0}});
  expect(a.all.thirdForecast.brier).toBeCloseTo(.04);
  expect(b.all.thirdForecast.brier).toBeCloseTo(.64);
  expect(() => replay(tasks, data, {reads: {...reads, '2/a/first': doc('direct')}, follow: {}})).toThrow();
});

it('keeps a missing earlier label unknown and excludes the question from follow-up', () => {
  const reads = {...first(), '1/a/first': doc('unavailable'), '1/a/pick': doc('direct', 'operation')};
  const result = replay(tasks, start(), {reads, follow: {}});
  expect(result.eligible).toEqual([]);
  expect(result.passes[0].all.bounds).toMatchObject({byThree: [1, 1], firstGain: [0, 1], alreadyCovered: [0, 1]});
  expect(result.passes[1].all.bounds).toMatchObject({byThree: [0, 1], firstGain: [0, 0]});
});

it('requires joint operation, the same commit and a reference to new lines for a first gain', () => {
  const reads = {...first(), '1/a/pick': doc('operation', 'blocked'), '1/a/next': doc('documented')};
  const inside = {...doc('old_only', 'implemented'), path: 'examples.md', earlier: ['2', '1']};
  const follow = {1: {anchor: 'a/first', choice: 'a/next', inside}};
  const result = replay(tasks, start(), {reads, follow});
  expect(result.eligible).toEqual([{id: 1, nonempty: true, anchor: 'a/first', joint: true}]);
  expect(result.passes[0].follow.all.bounds).toMatchObject({inside: [0, 0], vsRank: [-1, -1], vsChoice: [-1, -1]});
  expect(result.passes[1].follow.all.bounds).toMatchObject({inside: [1, 1], vsRank: [0, 0]});
  for (const invalid of [{commit: 'b'.repeat(40)}, {lines: ['1', '']}, {earlier: ['4', '1']}, {path: 'README.md'}]) {
    const row = {...follow[1], inside: {...inside, ...invalid}};
    expect(() => replay(tasks, start(), {reads, follow: {1: row}})).toThrow();
  }
  follow[1].anchor = 'a/pick';
  expect(() => replay(tasks, start(), {reads, follow})).toThrow();
});

it('shares a missing breadth read, distinguishes no slot from unknown and checks the remaining menu', () => {
  const reads = {...first(), '1/a/next': doc('unavailable')};
  const follow = {1: {anchor: 'a/pick', choice: 'a/next', inside: 'noSlot'}};
  const run = () => replay(tasks, start(), {reads, follow}).passes[0].follow.all;
  expect(run()).toMatchObject({bounds: {rank: [0, 1], choice: [0, 1], inside: [0, 0], vsRank: [-1, 0], vsChoice: [-1, 0]}});
  follow[1].inside = 'unknown';
  expect(run().bounds.vsChoice).toEqual([-1, 1]);
  for (const name of ['a/pick', 'a/first', 'a/other', 'noSlot']) {
    follow[1].choice = name;
    expect(run).toThrow();
  }
});

it('omits unavailable thirds from the forecast and leaves out one whole question at a time', () => {
  const data = start();
  for (const id of [2, 3]) data.choices[id] = draws('a/pick', 'a/pick');
  const reads: Record<string, ReturnType<typeof doc>> = {};
  for (const [i, g] of ['direct', 'operation', 'unavailable'].entries()) {
    reads[i + 1 + '/a/first'] = doc('direct');
    reads[i + 1 + '/a/second'] = doc('unshown');
    reads[i + 1 + '/a/pick'] = doc(g);
  }
  const {all} = replay(tasks, data, {reads, follow: {}}).passes[0];
  expect(all.bounds).toMatchObject({firstGain: [0, 0], third: [1, 2]});
  expect(all.thirdForecast).toMatchObject({n: 2, observed: .5, otherRateBrier: 1, leaveOutRate: [0, 1]});
  expect(all.thirdForecast.brier).toBeCloseTo(.34);
  expect(all.thirdForecast.leaveOutBrier[0]).toBeCloseTo(.04);
  expect(all.thirdForecast.leaveOutBrier[1]).toBeCloseTo(.64);
});

it('replays the locked choices and compares the same unresolved questions in both passes', () => {
  const dir = new URL('../../evals/unknown-unknowns/discovery/combination/agreement/', import.meta.url);
  const read = (name: string) => readFileSync(new URL(name, dir), 'utf8');
  const files = ['PLAN.md', 'evidence.json', 'costs.tsv'];
  const seals = files.map(f => createHash('sha256').update(read(f)).digest('hex') + '  ' + f);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
  expect(seals[0]).toBe('cb27c00daf491e605b4a975ec28fc250eb711b6e8a1dfed9c2fb4d64f8e84e9f  PLAN.md');

  const load = (file: string) => JSON.parse(read(file + '.json'));
  const {passes} = replay(load('../queries'), load('../outcomes'), load('evidence'));
  expect(passes[0].all.bounds).toMatchObject({third: [5, 6], firstGain: [2, 3]});
  expect(passes[1].all.bounds).toMatchObject({third: [4, 5], firstGain: [1, 2]});
  for (const {all, nonempty, follow} of passes) {
    expect(all).toMatchObject({n: 16, thirdForecast: {n: 15}, bounds: {alreadyCovered: [3, 3]}});
    expect(nonempty).toMatchObject({n: 13, thirdForecast: {n: 12, observed: 4 / 12}, bounds: {firstGain: [1, 2]}});
    expect(nonempty.thirdForecast.brier).toBeCloseTo(.3141171875, 9);
    expect(follow.all).toMatchObject({
      ids: [19804, 3425, 68908, 55714, 54826, 37190, 13496],
      bounds: {rank: [0, 0], choice: [1, 1], inside: [1, 1]},
      paired: {
        vsRank: {wins: [55714], losses: [], unresolved: []},
        vsChoice: {wins: [55714], losses: [68908], unresolved: []},
      },
    });
    expect(follow.nonempty).toMatchObject({n: 6, bounds: follow.all.bounds});
    expect(follow.joint).toMatchObject({n: 4, bounds: {choice: [0, 0], inside: [0, 0]}});
  }
});
