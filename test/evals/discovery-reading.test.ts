import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {readingReport, selectReads} from '../../evals/unknown-unknowns/discovery/reading.mjs';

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
