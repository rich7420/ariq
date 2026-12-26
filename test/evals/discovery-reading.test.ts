import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {readingReport, selectReads} from '../../evals/unknown-unknowns/discovery/reading.mjs';
// @ts-expect-error offline JavaScript replay
import {allocatePair, thirdReads} from '../../evals/unknown-unknowns/discovery/continue.mjs';

const page = (query: string, ...names: string[]) => ({
  query, candidates: names.map(name => ({name, description: null, stars: 1, topics: []})),
});
const pages = {
  A1: page('a', 'one/a', 'three/c'), A2: page('b', 'two/b'), A3: page('c', 'four/d'),
  A4: page('d', 'FOUR/D', 'fresh/e'), R2: page('e', 'THREE/C', 'fresh/f'), R3: page('f', 'one/a'),
};

it('checks all A positions for the first new name and distinguishes an empty page from a repeated one', () => {
  expect(selectReads(pages)).toEqual({
    arms: {A: ['one/a', 'two/b'], mixed: ['one/a', 'three/c'], A4: ['one/a', 'fresh/e'], R2: ['one/a', 'fresh/f']},
    fallback: {},
  });
  expect(selectReads({...pages, A4: page('d'), R2: page('e', 'THREE/C')})).toMatchObject({
    arms: {A4: ['one/a', 'two/b'], R2: ['one/a', 'two/b']}, fallback: {A4: 'empty', R2: 'no_new_name'},
  });
});

it('marks promotions, fresh gains and unresolved reads without requiring the accepted repository', () => {
  const readings = {'69967/one/a': 'partial', '69967/two/b': 'unshown', '69967/three/c': 'full',
    '69967/fresh/e': 'unavailable', '69967/fresh/f': 'full'};
  const run = (grades: Record<string, string>) => readingReport([{id: 69967, pages}], grades);
  const report = run(readings);
  expect(report.skipped).toHaveLength(7);
  expect(report.rows[0].pairs).toMatchObject({
    A_vs_mixed: {result: 'win', evidence: [{name: 'three/c', alreadyRetrieved: true}]},
    A_vs_R2: {result: 'win', evidence: [{name: 'fresh/f', alreadyRetrieved: false}]},
    A4_vs_R2: {result: 'unresolved'},
  });
  expect(run({...readings, '69967/one/a': 'full'}).rows[0].pairs.A4_vs_R2.result).toBe('tie');
  expect(() => run({...readings, '69967/other/x': 'full'})).toThrow(/Unscheduled/);
  expect(() => run({})).toThrow(/Missing/);
});

it('retains both earlier reads and only falls back after a successful search', () => {
  const view = thirdReads(pages, {A4: ['TWO/B', 'three/c'], proposed: 'partial'});
  expect(view.initial).toEqual(['one/a', 'two/b']);
  expect(view.choices).toEqual({
    next: {name: 'four/d', fallback: false, origin: 'shown'},
    R3: {name: 'four/d', fallback: true, origin: 'shown'},
    A4: {name: 'three/c', fallback: false, origin: 'shown'},
    proposed: {status: 'partial'},
  });
  expect(thirdReads(pages, {A4: [], proposed: ['OTHER/X']}).choices).toMatchObject({
    A4: {name: 'four/d', fallback: true}, proposed: {name: 'other/x', origin: 'new'},
  });
});

it('counts a mistaken stop, an unnecessary read and both endpoints of a missing outcome', () => {
  const row = (predicted: boolean, initialFull: boolean, gain: number | null) =>
    ({predicted, initialFull, choices: {R3: {gain}}});
  const result = allocatePair([
    row(false, true, 0), row(false, false, null), row(true, false, 1), row(false, false, 0),
  ]);
  expect(result).toMatchObject({
    ranked: {pairs: 1, gains: [0, 1], forgone: [1, 1], alreadySupported: 1},
    uniform: {pairs: 6, gains: [0.5, 1], forgone: [0.5, 1], alreadySupported: 0.5},
    checklist: {pairs: 3, gains: [0, 2 / 3], forgone: [1, 4 / 3]},
    reference: {pairs: 3, gains: [2 / 3, 4 / 3], alreadySupported: 0},
    best: [1, 2],
  });
});
