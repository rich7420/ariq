import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript scorer
import {allocate, archives, original, replay, signals, weights} from '../../evals/unknown-unknowns/discovery/replay.mjs';
// @ts-expect-error offline JavaScript scheduler
import {schedule, study} from '../../evals/unknown-unknowns/discovery/study.mjs';

const row = (id: number, target = 'x/y') => ({
  id, A: [['a/b'], ['a/c'], ['a/b', 'd/e']], R: [['x/y'], ['x/y'], []], want: new Set([target]),
});

it('distinguishes retrying an empty query from repeating a whole task and counts each answer once', () => {
  const {dev, holdout, shortlist} = archives();
  const d = replay(dev), h = replay(holdout), s = replay(shortlist);
  expect(d.audit).toContainEqual({id: 'D04', ordinaryLengths: [0, 8, 10], readmeRanks: [0, 0, 7]});
  expect(d.audit).toContainEqual({id: 'D16', ordinaryLengths: [7, 10, 10], readmeRanks: [3, 1, 0]});
  expect(d.retries.anyEmpty.gained).toEqual(['D04', 'D18', 'D35']);
  expect(h.retries.anyEmpty.gained).toEqual(['H39']);
  expect([d, h, s].map(x => [x.n, x.retries.matched.requests, x.retries.matched.gained,
    x.depth[9].A, x.depth[9].R.wins, x.depth[9].R.losses])).toEqual([
    [50, 18, [], 10, 5, 0], [50, 6, [], 9, 9, 5], [93, 3, [], 27, 11, 11],
  ]);
  expect(h.depth[8].R.hits).toBe(11);
  expect(h.extra.R2.gained).toEqual(h.retries.all.gained);
});

it('rejects unusable or mismatched pages and matches renamed repositories case insensitively', () => {
  const A = ['one', 'two', 'three'], R = A.map(x => x + ' in:name,description,topics,readme');
  const tasks = {a: {A, R}}, plan = [{task: 'a', arms: {A}}];
  const searches = Object.fromEntries([...A, ...R].map(q => [q, {status: 'ok', repos: [{name: 'Old/Name'}]}]));
  const load = () => original(plan, {tasks, searches}, [{task: 'a', repo: 'new/name', linkedAs: 'old/name'}]);
  expect(replay(load()).depth[0].A).toBe(1);
  searches.one!.status = 'partial';
  expect(load).toThrow(/Invalid page/);
  searches.one!.status = 'ok';
  R.reverse();
  expect(load).toThrow(/Invalid page/);
});

it('allocates from the ordinary prefix only, sharing ties and charging already solved questions', () => {
  expect(weights([3, 2, 1, 2, 2], 2)).toEqual([1, 1 / 3, 0, 1 / 3, 1 / 3]);
  expect(weights([], 0)).toEqual([]);
  const rows = [row(1), row(2, 'a/b'), row(3, 'absent/target')];
  const {gates, budget, possible} = allocate(rows);
  expect([budget, possible]).toEqual([1, 1]);
  expect(gates.uniform.uniform.gained).toBeCloseTo(2 / 9);
  expect(gates.first.uniform.gained).toBeCloseTo(2 / 3);
  expect(gates.disagreement.R1.newNames).toBeCloseTo(1);
  const changed = {...row(1, 'a/b'), R: [[], [], ['a/c']]};
  expect(signals(changed.A)).toEqual(signals(rows[0]!.A));
  expect(signals(changed.A)).toMatchObject({
    pages: {shortest: 0, longest: 2, mostShared: 0, leastShared: 1},
    scores: {fewNames: -3, repeats: 1, disagreement: 0.75, ownerShare: 2 / 3},
  });
});

it('caps and validates the public menu before a journal can be started', () => {
  const {tasks, pages} = study();
  expect(pages).toHaveLength(600);
  expect(new Set(pages.map((p: {id: number; key: string}) => p.id + '/' + p.key)).size).toBe(600);
  expect(pages.slice(0, 2).map((p: {key: string}) => p.key)).toEqual(['A1', 'R1']);
  expect(pages.slice(10, 12).map((p: {key: string}) => p.key)).toEqual(['R1', 'A1']);
  expect(() => schedule([...tasks, tasks[0]])).toThrow(/60/);
  expect(() => schedule([tasks[0], tasks[0]])).toThrow(/repeated/);
  expect(() => schedule([{id: 1, queries: Array(5).fill('one query')}])).toThrow(/distinct/);
  expect(() => schedule([{id: 1, queries: ['bad/path name', ...tasks[0].queries.slice(1)]}])).toThrow(/terms/);
});
