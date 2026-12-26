import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {loadCases, menu} from '../../evals/unknown-unknowns/discovery/pages.mjs';
// @ts-expect-error offline JavaScript replay
import {coverage, evaluate, outcomes} from '../../evals/unknown-unknowns/discovery/next.mjs';
// @ts-expect-error offline JavaScript replay
import {readingReport} from '../../evals/unknown-unknowns/discovery/reading.mjs';
// @ts-expect-error offline JavaScript replay
import {continuation} from '../../evals/unknown-unknowns/discovery/continue.mjs';
// @ts-expect-error offline JavaScript replay
import {gainRange, termReport} from '../../evals/unknown-unknowns/discovery/terms.mjs';
// @ts-expect-error offline JavaScript replay
import {score} from '../../evals/unknown-unknowns/discovery/live/score.mjs';

const base = new URL('../../evals/unknown-unknowns/discovery/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, base), 'utf8');
const json = (file: string) => JSON.parse(read(file));

it('checks every public protocol and recorded input against the same manifest', () => {
  const files = ['PLAN.md', 'CONFIDENCE.md', 'READING.md', 'RECEIPTS.md', 'CONTINUE.md',
    'queries.json', 'answers.json',
    'pages-1.json', 'pages-2.json', 'pages-3.json', 'orders.json', 'predictions.json',
    'grades.json', 'continuations.json', 'TERMS.md', 'terms.json',
    'live/PLAN.md', 'live/inputs.json', 'live/pages.json'];
  const seals = files.map(file => createHash('sha256').update(read(file)).digest('hex') + '  ' + file);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
});

it('pairs model records with complete search blocks and reproduces the recorded allocation', () => {
  const {rows, excluded} = loadCases();
  expect(excluded).toEqual([{id: 45721, key: 'R1', status: 'failed'}]);
  const orders: Record<string, {order: string; first: string}[]> = json('orders.json');
  const ids = (cases: {id: number}[]) => cases.map(r => String(r.id)).sort();
  expect(Object.keys(orders).sort()).toEqual(ids(rows));
  expect(Object.keys(json('predictions.json')).sort()).toEqual(ids(rows.filter((r: unknown) => outcomes(r).eligible)));
  const schedule = [...menu].sort();
  for (const runs of Object.values(orders)) {
    expect(runs).toHaveLength(10);
    for (const {order, first} of runs) {
      expect(order.match(/../g)?.sort()).toEqual(schedule);
      expect(first.match(/../g)?.sort()).toEqual(schedule);
    }
  }
  expect(evaluate(rows)).toMatchObject({
    complete: 59, eligible: 58, ordinaryHits: 10, matchedRetries: 1, retryGains: [],
    primary: {budget: 19, total: 2, tied: 32, expected: 19 / 32, wins: 0, losses: 0},
    decision: 'threshold_not_met',
  });
  expect(coverage(rows)).toMatchObject({
    filled30: {n: 51, ordinary: 9, recoveredByAny: 8},
    nonempty: {n: 58, ordinary: 10, recoveredByAny: 10},
    mixed: {top15: {both: 7, added: 7, lost: 2, neither: 43}},
  });
  expect(readingReport(rows, json('grades.json')).skipped).toEqual([]);
});

it('keeps all eight evidence decisions and counts gains only beyond the original pair', () => {
  const {rows} = loadCases();
  const report = continuation(rows, json('grades.json'), json('continuations.json'));
  expect(report.rows).toHaveLength(8);
  expect(report.allocation).toMatchObject({
    ranked: {pairs: 1, gains: [0, 0]},
    uniform: {pairs: 28, gains: [0, 0]},
    best: [0, 0],
  });
});

it('bounds different missing reads separately and cancels one shared missing read', () => {
  const before = {query: 'one', name: 'a/b', gain: null};
  const after = {query: 'two', name: 'c/d', gain: null};
  expect(gainRange([{before, after}])).toEqual({before: [0, 1], after: [0, 1], difference: [-1, 1]});
  expect(gainRange([{before, after: {...after, name: before.name}}]).difference).toEqual([0, 0]);
  expect(gainRange([{before, after: {...after, gain: 1}}]).difference).toEqual([0, 1]);
});

it('replays the paired terms and the four desktop queries', () => {
  const report = termReport(loadCases().rows, json('grades.json'), json('continuations.json'), json('terms.json'));
  expect(report.gains).toEqual({before: [1, 2], after: [1, 2], difference: [0, 0]});
  expect(report.palette.map((p: {rank: number}) => p.rank)).toEqual([0, 0, 0, 1]);
  expect(report.palette[3].read).toBe('demol1shed/palettemaker');
  expect(report.gaps).toHaveLength(5);
  expect(report.gaps.find((r: {id: number}) => r.id === 32246)).toMatchObject({
    before: {pageChoiceRank: 6, grade: 'partial'},
    after: {pageChoiceRank: 6, grade: 'partial'},
  });
  expect(report.thirdLinks.R3).toMatchObject({
    eligible: 58, next: [24824, 3343], pageFirst: [91162, 49232], mergedFirst: [],
  });
});

it('keeps fresh starts separate and accounts for the live pairs', () => {
  const tasks = json('live/inputs.json');
  const ids = new Set(json('queries.json').map((t: {id: number}) => t.id));
  expect(tasks.some((t: {id: number}) => ids.has(t.id))).toBe(false);
  const live = json('live/pages.json');
  const report = score(tasks, live.runs);
  expect(live.runs).toHaveLength(60);
  expect(report.failures).toHaveLength(0);
  expect(report).toMatchObject({
    planned: 264, sends: 264, modelSends: 228, fixedSends: 36,
    union: {both: 1, neither: 9, modelOnly: 0, fixedOnly: 2},
    top15: {both: 1, neither: 9, modelOnly: 0, fixedOnly: 2},
  });
});
