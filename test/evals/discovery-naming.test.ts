import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {loadCases} from '../../evals/unknown-unknowns/discovery/pages.mjs';
// @ts-expect-error offline JavaScript replay
import {measure, score} from '../../evals/unknown-unknowns/discovery/naming/replay.mjs';

const hash = (text: string) => createHash('sha256').update(text).digest('hex');
const names = ['new/tool', 'alias/before', 'other/tool', 'misc/project'].map(name => [hash(name), hash(name.split('/')[1]!)]);
const target = new Set(['new/tool', 'alias/before']);
const repeat = (value: string | number) => Array.from({length: 10}, () => [value, 4, 2]);

it('separates displayed names, aliases outside the list and wrong owners', () => {
  const trials = [0, 1, 2, 3, 'invalid', 'capped', 'none', 'none', 'error', 'error'].map(x => [x, 4, 2]);
  expect(measure(trials, names, target, ['NEW/TOOL', 'misc/project'])).toMatchObject({
    hits: 2, hitOutside: 1, wrongOwner: 1, listed: 2, first: 1, outside: 2,
    none: 2, error: 2, invalid: 1, capped: 1,
  });
  expect(() => measure(repeat(4), names, target, [])).toThrow(/index/);
});

it('excludes incomplete questions and averages uniform and overlap ties over names', () => {
  const page = (query: string) => ({query, candidates: ['misc/project', 'new/tool', 'other/tool'].map(name =>
    ({name, description: null, topics: [], stars: 1}))});
  const cases = [1, 2].map(id => ({id, want: target, pages: {A1: page('a'), R2: page('b'), R3: page('c')}}));
  const input = cases.map(({id}) => ({
    id, order: hash('misc/project\nnew/tool\nother/tool'),
    title: repeat('none'), both: repeat(0), list: repeat(id === 2 ? 'error' : 1), overlap: [1, 2, 2],
  }));
  const entries = [...input, ...[60, 61, 62].map(id => ({id, control: repeat('none')}))];
  const results = score(cases, {rows: entries, names});
  expect(results.all).toMatchObject({n: 1, first: 0, uniform: 1 / 3, overlap: 0.5,
    titleToBoth: {added: [1]}, both: {oneDraw: 1}, list: {oneDraw: 1}});
  expect(results.failed).toHaveLength(1);
  for (const p of Object.values(cases[0]!.pages)) p.candidates.reverse();
  expect(() => score(cases, {rows: entries, names})).toThrow(/order/);
});

it('replays the sealed proposals on all complete questions, including the failed copy control', () => {
  const dir = new URL('../../evals/unknown-unknowns/discovery/naming/', import.meta.url);
  const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');
  const records = ['PLAN.md', 'propose.py', 'samples.json'].map(name => hash(read(name)) + '  ' + name);
  expect(read('SEALS.sha256')).toBe(records.join('\n') + '\n');
  const report = score(loadCases().rows, JSON.parse(read('samples.json')));
  expect(report.failed).toEqual([]);
  expect(report.controls).toMatchObject([{hits: 0, invalid: 2, none: 7}, {hits: 0}, {hits: 0}]);
  expect(report.all).toMatchObject({
    n: 59, first: 4 / 59, title: {any: []}, list: {any: []},
    both: {any: [], total: {listed: 24, first: 20, outside: 197, none: 334, invalid: 35}},
  });
  expect(report.visible).toMatchObject({n: 14, both: {total: {listed: 3}}});
  expect(report.withoutSlug).toMatchObject({n: 56, first: 1 / 56});
});
