import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {project, unpack} from '../../evals/unknown-unknowns/shortlist/score.mjs';
// @ts-expect-error offline JavaScript replay
import {allocate, difference, score, select} from '../../evals/unknown-unknowns/discovery/third/replay.mjs';

const page = (query: string, ...names: string[]) => ({
  query, candidates: names.map(name => ({name, description: null, stars: 1, topics: []})),
});

it('compares the page with the four-way merge and lets Batch replace the first two', () => {
  const first = [page('a', 'a/a', 'x/x'), page('b', 'b/b', 'y/y'), page('c', 'c/c', 'z/z')];
  const extra = page('d', 'new/n', 'X/X', 'Y/Y', 'Z/Z');
  const result = select(first, {constraint: extra, ordinary: page('e', 'A/A', 'B/B')});
  expect(result.arms).toMatchObject({
    stop: ['a/a', 'b/b', 'c/c'], ordinaryPage: ['a/a', 'b/b', 'c/c'],
    constraintMerge: ['a/a', 'b/b', 'x/x'], constraintPage: ['a/a', 'b/b', 'new/n'],
    constraintBatch: ['x/x', 'y/y', 'z/z'],
  });
  expect(result.fourth).toMatchObject({
    ordinary: {fallback: true, alreadyRetrieved: true}, constraint: {fallback: false, alreadyRetrieved: false},
  });
});

it('leaves short lists short and never treats failure as an empty page', () => {
  const first = [page('a', 'a/a'), page('b'), page('c')];
  const run = select(first, {ordinary: page('d'), constraint: 'partial'});
  expect(run.arms.ordinaryPage).toEqual(['a/a']);
  expect(run.arms.constraintPage).toBeUndefined();
  expect(run.fourth.constraint).toEqual({failure: 'partial'});
  expect(select(first, {constraint: page('e', 'A/A', 'x/x', 'y/y')}).arms.constraintPage)
    .toEqual(['a/a', 'x/x']);
});

it('assigns a shared missing document once even if it can erase a gain', () => {
  const grades = {a: 'unavailable', b: 'partial', c: 'full', d: 'unavailable'};
  expect(difference(['a', 'b'], ['a', 'c'], grades)).toEqual([0, 1]);
  expect(difference(['a', 'b'], ['a'], grades)).toEqual([0, 0]);
  expect(difference(['a'], ['d'], grades)).toEqual([-1, 1]);
  expect(difference(['c'], ['b'], grades)).toEqual([-1, -1]);
  expect(() => difference(['unknown'], [], grades)).toThrow(/grade/);
});

it('keeps the allocation fixed and compares on the same missing outcomes', () => {
  const rows = [[-1, 0], [1, 1], [0, 0]];
  expect(allocate(rows)).toEqual({
    n: 3, k: 1, selected: [-1, 0], uniform: [0, 1 / 3], lift: [-1, -1 / 3],
  });
  expect(allocate([[0, 1], [0, 0], [0, 0]]).lift).toEqual([0, 2 / 3]);
});

it('keeps failures out of dependent pairs and preserves the original allocation denominator', () => {
  const tasks = [1, 2, 3, 4].map(id => ({id, initial: ['a', 'b', 'c'], ordinary: 'd', constraint: 'e' + id}));
  const hit = [['org/one', 1, 0, 0, null, 0, 0, 0]];
  const pages = ['a', 'b', 'c', 'd', 'e1', 'e2', 'e3', 'e4'].map(query =>
    ({query, results: query === 'e1' ? 'failed' : query === 'e2' ? hit : []}));
  const ranking = tasks.map(({id}) => ({id, read: 0}));
  const grades = {'2/org/one': 'full'};
  const run = () => score(tasks, {pages, ranking, grades});
  expect(run()).toMatchObject({
    counts: {constraintPage: {yes: 1, no: 2, missing: 1}},
    pairs: {stop_vs_constraintPage: {wins: [2], excluded: [1], ties: [3, 4]}},
    allocation: {n: 4, k: 1, selected: [0, 1], uniform: [0.25, 0.5], lift: [-0.25, 0.5]},
  });
  ranking.push({id: 1, read: 0});
  expect(run).toThrow(/task/);
});

it('keeps the two new qualifying reads separate from first support on a task', () => {
  const dir = new URL('../../evals/unknown-unknowns/discovery/third/', import.meta.url);
  const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');
  const seals = ['PLAN.md', 'queries.json', 'outcomes.json'].map(file =>
    createHash('sha256').update(read(file)).digest('hex') + '  ' + file);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
  const tasks = JSON.parse(read('queries.json'));
  const input = JSON.parse(read('outcomes.json'));
  const report = score(tasks, input);
  expect(report.pairs.constraintMerge_vs_constraintPage.ties).toHaveLength(10);
  expect(report.counts.stop).toMatchObject({yes: 4, unknown: 1});
  expect(report.allocation).toMatchObject({k: 3, selected: [-1, 0], uniform: [-0.3, 0], lift: [-0.7, 0]});

  const pages = new Map<string, unknown[]>(input.pages.map((p: {query: string; results: unknown[]}) =>
    [p.query, p.results]));
  const batch = (query: string) => ({query, candidates: pages.get(query)!.map<{name: string}>(unpack)});
  const finds = [];
  for (const {id, initial, ordinary, constraint} of tasks) {
    const first = initial.map(batch);
    const {union} = project(first, 'standard');
    const {arms} = select(first, {ordinary: batch(ordinary), constraint: batch(constraint)});
    for (const name of new Set(Object.values(arms).flat())) {
      if (input.grades[id + '/' + name] !== 'full' || union.has(name)) continue;
      for (const query of [ordinary, constraint]) {
        const page = batch(query);
        const rank = page.candidates.findIndex(c => c.name.toLowerCase() === name) + 1;
        if (!rank) continue;
        const {shown} = project([...first, page], 'standard');
        finds.push([id, name, query, rank, [...shown].indexOf(name) + 1]);
      }
    }
  }
  expect(finds).toEqual([
    [84056, 'bkryza/decorest', 'python declarative rest', 1, 4],
    [47773, 'ufoym/html5-svg-viewer', 'zoomable svg viewer', 1, 4],
  ]);
});
