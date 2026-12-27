import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript diagnostic
import {score, selection} from '../../evals/unknown-unknowns/discovery/combination/replay.mjs';

const names = ['a/one', 'a/two', 'a/u', 'a/v', 'a/w'];
const tasks = Array.from({length: 24}, (_, i) => ({id: i + 1, initial: ['a', 'b', 'c'].map(x => x + i)}));
type Pick = [string, number | null];
const pick = (n: number): Pick => [names[n]!, null];
const split = () => ({plain: [pick(2), pick(2)], combination: [pick(3), pick(3)]});

function sample() {
  const pages = tasks.flatMap(t => t.initial.map(query => ({
    query, results: names.map(n => [n, 1, 1, 0, 5, 0, 0, 0]),
  })));
  const choices = Object.fromEntries(tasks.map(t => [t.id, {
    plain: [pick(2), pick(3)], combination: [pick(3), pick(2)],
  }]));
  const grades: Record<string, string[]> = {};
  for (const id of [1, 2]) {
    choices[id] = split();
    for (const name of names.slice(0, 4)) grades[id + '/' + name] = ['operation', 'operation'];
    grades[id + '/a/v'] = ['direct', 'direct'];
  }
  return {pages, choices, grades};
}

it('cancels reversed draws, opens at two and requires two gains in each pass', () => {
  const data = sample();
  const first = score(tasks, data);
  expect(first).toMatchObject({
    gate: 'read', maximum: 2, meetsThreshold: true,
    disagreement: {menus: 24, sameCounts: 22, plain: 22, combination: 22, cross: [24, 2, 2, 24]},
    reads: [1, 2].map(id => ({id, names: names.slice(0, 4)})),
  });
  expect(first.passes[0].all).toMatchObject({n: 24, wins: [1, 2], losses: [], net: [2, 2]});
  data.grades['2/a/two'] = ['blocked', 'direct'];
  const next = score(tasks, data);
  expect(next.meetsThreshold).toBe(false);
  expect(next.passes[0].byInitial.supported.net).toEqual([2, 2]);
  expect(next.passes[1].byInitial.direct).toMatchObject({ties: [2], net: [0, 0]});
  expect(next.passes[1].all.net).toEqual([1, 1]);
});

it('stops before reading under the bound, including when a common third project cancels', () => {
  const data = sample();
  data.choices[1]!.combination[0] = pick(2);
  expect(score(tasks, {...data, grades: {}})).toMatchObject({gate: 'below_two', maximum: 1.5, reads: []});
  expect(() => score(tasks, data)).toThrow(/after stop/);
  data.choices[3] = split();
  expect(selection(tasks, data).reads[0].names).toEqual(names.slice(0, 4));
  data.choices[1] = {plain: [pick(2), pick(4)], combination: [pick(3), pick(4)]};
  expect(selection(tasks, data).reads[0].names).toEqual(names.slice(0, 4));
});

it('shares missing labels and distinguishes gains, displaced hits and unresolved tasks', () => {
  const data = sample();
  data.choices[1]!.plain[0] = pick(3);
  data.choices[3] = split();
  for (const n of names.slice(0, 4)) data.grades['3/' + n] = ['unshown', 'unshown'];
  data.grades['3/a/u'] = ['direct', 'direct'];
  for (const i of [1, 2, 3]) data.grades[i + '/a/v'] = ['unavailable', 'unavailable'];
  data.grades['2/a/one'] = ['direct', 'direct'];
  data.grades['1/a/two'] = ['unavailable', 'unavailable'];
  data.grades['2/a/two'] = ['unavailable', 'unavailable'];
  data.grades['3/a/two'] = ['unavailable', 'unavailable'];
  data.pages[0]!.results = [];
  const result = score(tasks, data).passes[0];
  expect(result.cases[0]).toMatchObject({initial: 'missing', net: [0, 0.5]});
  expect(result.cases[1]).toMatchObject({initial: 'direct', net: [0, 0]});
  expect(result.cases[2].net).toEqual([-1, 0]);
  expect(result.all).toMatchObject({net: [-1, 0.5], unresolved: [1, 3]});
  expect(result.nonempty).toMatchObject({n: 23, net: [-1, 0]});
  for (const key of Object.keys(data.grades)) {
    if (data.grades[key]![0] === 'unavailable') data.grades[key] = ['unshown', 'unshown'];
  }
  expect(score(tasks, data).passes[0].all).toMatchObject({losses: [3], unresolved: [], net: [-1, -1]});
});

it('retains empty pages and no-choice tasks but excludes failures and invalid votes from both arms', () => {
  const data = sample();
  for (const p of data.pages.slice(6, 9)) p.results = [];
  const {3: skipped, ...choices} = data.choices;
  expect(skipped).toBeDefined();
  expect(selection(tasks, {...data, choices})).toMatchObject({gate: 'read', noSlot: [3]});
  for (const failure of ['failed', 'missing', 'interrupted', 'partial']) {
    const pages = data.pages.map((p, i) => i === 7 ? {...p, results: failure} : p);
    expect(selection(tasks, {pages, choices})).toMatchObject({
      gate: 'incomplete', maximum: 2, reads: [], noSlot: [], excluded: {search: [3]},
    });
  }
  const bad = {...choices, 4: {...split(), plain: [null, pick(2)]}};
  expect(selection(tasks, {...data, choices: bad})).toMatchObject({
    gate: 'incomplete', reads: [], excluded: {choice: [4]},
  });
});

it('checks schedule, menu membership, grade coverage and consistent availability', () => {
  const data = sample();
  expect(() => selection(tasks.slice(1), data)).toThrow(/schedule/);
  expect(() => selection(tasks, {...data, pages: [...data.pages].reverse()})).toThrow(/schedule/);
  data.choices[1]!.plain[0] = pick(0);
  expect(() => selection(tasks, data)).toThrow(/choice/);
  data.choices[1] = split();
  data.grades['1/a/one'] = ['unavailable', 'direct'];
  expect(() => score(tasks, data)).toThrow(/availability/);
  data.grades['1/a/one'] = ['unavailable', 'unavailable'];
  expect(() => score(tasks, data)).toThrow(/availability/);
  delete data.grades['1/a/one'];
  expect(() => score(tasks, data)).toThrow(/grades/);
});

it('uses the first occurrence for demotion and keeps rank 15 but excludes rank 16', () => {
  const data = sample();
  for (const [i, p] of data.pages.slice(0, 3).entries()) {
    p.results = Array.from({length: 10}, (_, j) => ['r/p' + i + j, 1, 1, 0, 7, 0, 0, 0]);
  }
  data.pages[0]!.results[0] = ['r/old', 1, 1, 0, 0, 0, 0, 0];
  data.pages[1]!.results[0] = ['R/Old', 1, 1, 0, 7, 0, 0, 0];
  const twice = (name: string): Pick[] => [[name, 0], [name, 100]];
  data.choices[1] = {plain: twice('r/p11'), combination: twice('r/p15')};
  expect(selection(tasks, data).reads[0].names).toEqual(['r/p20', 'r/p01', 'r/p11', 'r/p15']);
  data.choices[1]!.combination = twice('r/p25');
  expect(() => selection(tasks, data)).toThrow(/choice/);
});

const dir = new URL('../../evals/unknown-unknowns/discovery/combination/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');

it('matches the frozen plan, ordered queries and compact replay inputs', () => {
  const files = ['PLAN.md', 'queries.json', 'outcomes.json'];
  const seals = files.map(f => createHash('sha256').update(read(f)).digest('hex') + '  ' + f);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
  expect(createHash('sha256').update(read('PLAN.md')).update(read('queries.json')).digest('hex'))
    .toBe('db6e5d1e5cf75fcb3d98f63fc5313cebc8e9075f07f5c69cb07c5be5b57c2097');
});

it('replays both passes and distinguishes a different qualifying document from the first one', () => {
  const questions = JSON.parse(read('queries.json')), data = JSON.parse(read('outcomes.json'));
  const result = score(questions, data);
  expect(result).toMatchObject({
    maximum: 3, gate: 'read', meetsThreshold: false, noSlot: [], excluded: {search: [], choice: []},
    disagreement: {menus: 24, plain: 5, combination: 5, cross: [5, 6, 2, 5], sameCounts: 19},
  });
  expect(result.reads.map((r: {id: number}) => r.id)).toEqual([84363, 56615, 75875, 3511, 46891]);
  expect(Object.keys(data.grades)).toHaveLength(20);
  for (const pass of result.passes) {
    expect(pass.all).toMatchObject({n: 24, wins: [], losses: [], unresolved: [], net: [0, 0]});
    expect(pass.nonempty).toMatchObject({n: 20, net: [0, 0]});
    expect(pass.byInitial).toMatchObject({
      direct: {ties: [56615, 3511]}, supported: {ties: [84363, 46891]},
      unshown: {ties: [75875]}, missing: {n: 0},
    });
  }
  data.grades['3511/harshsinghsv/swiftdl'] = ['operation', 'operation'];
  expect(score(questions, data).passes).toEqual(result.passes);
});
