import {expect, it} from 'vitest';
import {mergeResults, type Candidate} from '../../src/domain/candidate.ts';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {compareOwners, diversify} from '../../evals/unknown-unknowns/shortlist/owners.mjs';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {readStudy} from '../../evals/unknown-unknowns/shortlist/study.mjs';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {pairedCases, readRecords} from '../../evals/unknown-unknowns/shortlist/score.mjs';

const repo = (name: string, stars = 1): Candidate => ({
  name, stars, description: 'useful', topics: [], archived: false, url: '', pushedAt: '', license: null, language: null,
});
const ranked = (name: string, ...matchedQueries: string[]) => ({...repo(name), matchedQueries, matchCount: matchedQueries.length});
const names = (items: Candidate[]) => items.map(c => c.name);

it('keeps the first repo per owner, exchanges the lowest repeat first and restores original order', () => {
  const candidates = ['Org/one', 'org/two', 'org/three', 'b/top', 'org/four', 'c/tool', 'c/more', 'd/last']
    .map(n => repo(n, n === 'c/tool' ? 0 : 10));
  const batches = [{query: 'editor', candidates}];
  const result = diversify(mergeResults(batches, Infinity), 4);
  expect(names(result.candidates)).toEqual(['Org/one', 'b/top', 'c/tool', 'd/last']);
  expect(result.swaps).toEqual([
    {deferred: 'org/three', fromRank: 3, promoted: 'c/tool', atRank: 6, reason: 'repeated_owner'},
    {deferred: 'org/two', fromRank: 2, promoted: 'd/last', atRank: 8, reason: 'repeated_owner'},
  ]);
  expect(names(mergeResults(batches, 4))).toEqual(['Org/one', 'org/two', 'org/three', 'b/top']);
});

it('protects the last representative of each query even when a replacement covers a new query', () => {
  const list = [ranked('a/x', 'first'), ranked('a/y', 'second'), ranked('b/z', 'new')];
  expect(diversify(list, 2).swaps).toEqual([]);
  expect(diversify([...list, ranked('c/w', 'second')], 2).swaps[0].promoted).toBe('c/w');
});

it('updates coverage after every swap so two repeats cannot both give up the same query', () => {
  const list = [ranked('a/first', 'x'), ranked('a/second', 'y'), ranked('a/third', 'y'),
    ranked('b/tool', 'x'), ranked('c/tool', 'x')];
  const result = diversify(list, 3);
  expect(result.swaps).toHaveLength(1);
  expect(names(result.candidates)).toEqual(['a/first', 'a/second', 'b/tool']);
});

it('does not trade a consensus hit or a non-demoted result for a weaker match', () => {
  const list = [ranked('a/x', 'x', 'y'), ranked('a/y', 'x', 'y'), ranked('b/z', 'x')];
  expect(diversify(list, 2).swaps).toEqual([]);
  const candidates = [repo('a/x'), repo('a/y', 0), {...repo('b/template'), sizeKb: 0}];
  const merged = mergeResults([{query: 'zip', candidates}], Infinity);
  expect(merged[2]!.demotedFor).toEqual(['zero_size']);
  expect(diversify(merged, 2).swaps).toEqual([]);
});

it('shows the cost when one owner publishes both a library and the requested narrow tool', () => {
  const batches = {A: [
    {query: 'format', candidates: ['a/library', 'c/x', 'a/cli'].map(n => repo(n))},
    {query: 'cli', candidates: ['b/x', 'e/y', 'g/y'].map(n => repo(n))},
    {query: 'writer', candidates: ['d/x', 'f/y', 'h/new'].map(n => repo(n))},
  ]};
  const cases = ['a/cli', 'h/new'].map((target, id) => ({id, want: new Set([target]), batches}));
  expect(compareOwners(cases, 'A', 'quick')).toMatchObject({duplicates: [0, 1], extraOwners: 2, losses: [0], wins: [1]});
  expect(compareOwners(cases, 'A', 'standard')).toMatchObject({duplicates: [0, 1], changes: [], wins: [], losses: []});
});

it('shows which page mix drops the linked CLI on the recorded screenshot question', () => {
  const study = readStudy();
  const {cases} = pairedCases(study, readRecords(study.seal));
  const ordinary = compareOwners(cases, 'A', 'standard');
  expect(ordinary).toMatchObject({extraOwners: 26, wins: [], losses: [16422]});
  expect(ordinary.changes).toContainEqual({id: 16422, swaps: expect.arrayContaining([{
    deferred: 'sindresorhus/pageres-cli', fromRank: 12, promoted: 'swizec/lambda-screenshot-as-a-service',
    atRank: 16, reason: 'repeated_owner',
  }])});
  expect(compareOwners(cases, 'Mixed', 'standard')).toMatchObject({extraOwners: 37, wins: [], losses: []});
  expect(compareOwners(cases, 'R', 'quick')).toMatchObject({extraOwners: 13, wins: [], losses: [16422]});
});
