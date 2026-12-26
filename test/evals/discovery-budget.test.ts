import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {blocks, menu, mixed} from '../../evals/unknown-unknowns/discovery/pages.mjs';
// @ts-expect-error offline JavaScript replay
import {allocation, coverage, evaluate, outcomes} from '../../evals/unknown-unknowns/discovery/next.mjs';
// @ts-expect-error offline JavaScript replay
import {analyze, chance, uniform} from '../../evals/unknown-unknowns/discovery/depth.mjs';
// @ts-expect-error offline JavaScript replay
import {auc, diagnose} from '../../evals/unknown-unknowns/discovery/confidence.mjs';

const target = 'org/wanted';
const item = (name: string) => ({name, stars: 1, topics: [], description: null});
function task(id: number, hits: string[], rank = 1) {
  const pages = Object.fromEntries(menu.map((key: string) => [key, {query: key, candidates:
    Array.from({length: 10}, (_, i) => item(hits.includes(key) && i + 1 === rank ? target : key + '/repo' + i))}]));
  return {id, want: new Set([target]), pages};
}

it('separates rank cutoffs, overlapping recoveries and short ordinary pages', () => {
  const short = task(2, ['A5']), empty = task(4, []);
  short.pages.A1.candidates.pop();
  empty.pages.A3.candidates.length = 0;
  const result = coverage([task(1, ['R3'], 10), short, task(3, ['A2']), empty]);
  expect(result.complete).toEqual({n: 4, ordinary: 1, recoveredByR: 1, recoveredByAny: 2, never: 1});
  expect(result.nonempty).toMatchObject({n: 3, recoveredByAny: 2, never: 0});
  expect(result.filled30).toMatchObject({n: 2, recoveredByAny: 1});
  expect(result.mixed).toEqual({
    union: {both: 0, added: 1, lost: 1, neither: 2},
    top15: {both: 0, added: 0, lost: 1, neither: 3},
  });
});

it('keeps a successful empty page but excludes incomplete blocks without replacement', () => {
  const answers = [1, 2, 3].map(id => ({id, repo: target + id}));
  const pages = answers.flatMap(({id}) => menu.map((key: string) => ({id, key, query: key})));
  const records = pages.slice(0, -1).map(p => ({...p, items: [], status: p.id === 2 && p.key === 'A2' ? 'partial' : 'ok', http: 200}));
  const result = blocks({answers, pages}, records);
  expect(result.rows).toHaveLength(1);
  expect(result.counts).toMatchObject({partial: 1, missing: 1, empty: 28});
  expect(evaluate(result.rows)).toMatchObject({eligible: 0, decision: 'inconclusive', matchedRetries: 3});
  expect(() => blocks({answers, pages}, [...records, records[0]])).toThrow(/Duplicate/);
  expect(() => blocks({answers, pages}, [...records, {id: 99, key: 'R1'}])).toThrow(/Unscheduled/);
});

it('uses only R2 gains in the gate and charges a hit that drops out of the top 15', () => {
  const rows = [task(1, ['A1'], 5), task(2, ['A2', 'R2']), task(3, ['R1']), task(4, ['R2']), task(5, ['A4']), task(6, [])];
  const value = evaluate(rows);
  expect(value.primary).toMatchObject({total: 1, budget: 2, slots: 2, tied: 6, lift: 0, tail: 1});
  expect(value.table.R2).toMatchObject({gained: [4], wins: [4], losses: [1]});
  expect(value.ceiling.unionGains).toEqual([3, 4, 5]);
  expect(value.uniform.gained).toBe(0.75);
  const future = task(4, ['R3', 'A4']);
  future.want.clear();
  future.pages.A4.query = 'different';
  expect(outcomes(future).scores).toEqual(outcomes(rows[3]).scores);
});

it('counts the exact tie-averaged reference tail and the full range of tie outcomes', () => {
  const r = allocation([2, 1, 1, 1, 0, 0], [1, 1, 0, 0, 0, 0], 2);
  expect(r).toMatchObject({min: 1, max: 2, expected: 4 / 3, tail: 3 / 15, uniform: 2 / 3});
  expect(allocation([2, 2], [0, 0], 1).tail).toBe(1);
  expect(allocation([], [], 0).tail).toBeNull();
  expect(() => allocation([NaN], [1], 1)).toThrow(/Invalid/);
});

it('distinguishes a long search from duplicate fresh starts and visibility from raw exposure', () => {
  const r = task(1, ['A1'], 6);
  expect(chance(1, 10, false)).toBe(1);
  expect(chance(1, 10, true)).toBeCloseTo(1 - 0.9 ** 10);
  expect(uniform(r).permutation.shown).toBe(0);
  expect(uniform(task(2, ['A1'])).permutation.shown).toBe(0.3);
  const trace = {order: menu.join(''), first: mixed.join(''), tokens: Array(9).fill(3), choices: Array(9).fill(0)};
  const a = analyze([r, task(2, [])], {1: Array(10).fill(trace)});
  expect(a.excluded).toEqual([2]);
  expect(a.estimates.model.points[3]).toMatchObject({hit: 1, pages: 10, names: 100});
  expect(a.estimates.fresh.points[3]).toMatchObject({hit: 1, pages: 1, names: 10});
  expect(a.contrast).toMatchObject({difference: 0, lower: 0, upper: 0});
  expect(() => analyze([r], {1: Array(10).fill({...trace, order: 'A1'.repeat(10)})})).toThrow(/trajectory/);
});

it('distinguishes a miss detector from a detector of recoverable misses and shares the scoring denominator', () => {
  const pred = (x: number) => ({miss: [x, x], gain: [0, 0], tokens: [1, 2, 3, 4]});
  const cases = [task(1, ['A2', 'R2']), task(2, ['R2']), task(3, ['R3']), task(4, ['R1'])];
  const result = diagnose(cases, {1: pred(0), 2: pred(1), 3: pred(1)});
  expect(result).toMatchObject({eligible: 4, n: 3, budget: 1, excluded: [4], inputTokens: 30});
  expect(result.results.modelMiss).toMatchObject({miss: {auc: 1}, gain: {auc: 0.75}, withinMiss: {auc: 0.5}});
  expect(result.results.constant.lift).toBe(0);
  expect(auc([1, 1], [false, false])).toEqual({yes: 0, no: 2, auc: null});
  expect(() => diagnose(cases, {1: pred(Infinity)})).toThrow(/Invalid/);
});

it('advances an exact zero net when six tied wins each receive one third of a slot', () => {
  const rows = Array.from({length: 60}, (_, i) => {
    if (i < 16) return task(i, ['R2'], 10);
    if (i < 18) return task(i, ['A1'], 5);
    const row = task(i, i < 24 ? ['R2'] : []);
    row.pages.A3.candidates[0] = row.pages.A1.candidates[0];
    if (i >= 24) row.pages.A3.candidates[1] = row.pages.A1.candidates[1];
    return row;
  });
  expect(evaluate(rows)).toMatchObject({
    decision: 'follow_up', primary: {above: 18, tied: 6, slots: 2, wins: 2, losses: 2},
  });
});
