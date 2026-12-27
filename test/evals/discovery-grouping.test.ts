import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {history, rotate, summarize} from '../../evals/unknown-unknowns/discovery/workflow/grouping.mjs';

it('takes one unseen card per call per round and continues past duplicates', () => {
  expect(rotate([['a', 'b', 'x'], ['a', 'c', 'd'], [], ['c', 'z']])).toEqual(['a', 'c', 'z', 'b', 'd', 'x']);
  expect(rotate([[], [], []])).toEqual([]);
});

it('separates cards returned, distinct names reviewed and a target missing from every page', () => {
  const pages = ['a', 'b', 'c'].map(query => ({
    query, candidates: Array.from({length: 10}, (_, i) => ({name: query + '/p' + i, stars: 1, description: null, topics: []})),
  }));
  const input = [new Set(['was/old', 'c/p5']), new Set(['d/unseen'])].map((want, id) => ({id, want, pages}));
  const report = summarize(input);
  expect(report.n).toBe(2);
  expect(report.ranks).toEqual({0: 18, 1: null});
  expect(report.byCall.standard).toMatchObject({positions: 30, distinct: 30, shown: {hits: 0}});
  expect(report.byCall.deep).toMatchObject({positions: 50, shown: {hits: 1}, reviewed: {hits: 0}});
  expect(report.byCall['2+1']).toMatchObject({
    positions: 50, distinct: 50, shown: {hits: 1, gained: [0], lost: []}, reviewed: {hits: 1, gained: [0]},
  });
  expect(report.byCall['1+1+1']).toMatchObject({positions: 60, shown: {hits: 1}, reviewed: {hits: 0}});
});

it('keeps the two historical cohorts separate and counts both directions at the 15-name limit', () => {
  const {shortlist, discovery, excluded} = history();
  expect(excluded).toEqual({missing: [], unusable: [], later: [{id: 45721, key: 'R1', status: 'failed'}]});
  const earlier = summarize(shortlist.A);
  const later = summarize(discovery.A);
  expect(earlier.n).toBe(93);
  expect(later.n).toBe(59);
  expect(Object.keys(earlier.ranks).some(id => id in later.ranks)).toBe(false);
  expect(earlier.byCall['1+2'].reviewed).toEqual({hits: 25, gained: [33756], lost: [19731]});
  expect(earlier.byCall['2+1'].reviewed).toEqual({hits: 22, gained: [], lost: [16422, 37511, 19731]});
  expect(later.byCall['2+1'].reviewed).toEqual({hits: 9, gained: [], lost: []});
  for (const sample of [earlier, later]) {
    expect(sample.byCall.deep.reviewed).toEqual(sample.byCall.standard.reviewed);
    expect(sample.byCall['1+1+1'].shown.hits).toBe(Object.values(sample.ranks).filter(Boolean).length);
  }
});
