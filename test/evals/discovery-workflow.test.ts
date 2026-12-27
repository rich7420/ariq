import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript diagnostic
import {allocate} from '../../evals/unknown-unknowns/discovery/workflow/allocation.mjs';
// @ts-expect-error offline JavaScript replay
import {metadata} from '../../evals/unknown-unknowns/discovery/workflow/metadata.mjs';
// @ts-expect-error offline JavaScript replay
import {menus, score} from '../../evals/unknown-unknowns/discovery/workflow/replay.mjs';
// @ts-expect-error offline JavaScript replay
import {standard} from '../../evals/unknown-unknowns/discovery/workflow/standard.mjs';

const row = (name: string) => [name, 1, 0, 0, null, 0, 0, 0];
function fixture() {
  const tasks = [{id: 12, initial: ['a', 'b', 'c'], ordinary: 'd', workflow: 'e'}];
  const page = (query: string, ...names: string[]) => ({query, results: names.map(row) as unknown[][] | string});
  const pages = [
    page('a', 'a/a', 'x/x'), page('b', 'b/b'), page('c', 'c/c'),
    page('d', 'B/b', 'X/x'), page('e', 'e/e'), page('b in:name,description,topics,readme'),
  ];
  const choices = {12: {stop: 'x/x', ordinary: 'x/x', workflow: 'e/e', readme: 'x/x'}};
  const grades = {
    '12/a/a': ['blocked', 'unshown'], '12/b/b': ['unshown', 'unshown'], '12/c/c': ['operation', 'operation'],
    '12/x/x': ['direct', 'operation'], '12/e/e': ['operation', 'direct'],
  };
  return {tasks, pages, choices, grades};
}

it('separates a direct route from operation support and identifies earlier exposure', () => {
  const f = fixture();
  const one = score(f.tasks, f);
  expect(one.direct.pairs.ordinary_vs_workflow).toMatchObject({losses: [12], net: [-1, -1]});
  expect(one.operation.pairs.ordinary_vs_workflow.ties).toEqual([12]);
  expect(one.rows[0]).toMatchObject({
    first: ['a/a', 'b/b'], firstStatus: {direct: 'no', operation: 'yes'},
    reads: {ordinary: ['a/a', 'b/b', 'x/x'], readme: ['a/a', 'b/b', 'c/c']},
    origins: {'x/x': true, 'e/e': false},
  });
  const second = score(f.tasks, f, 1);
  expect(second.direct.pairs.ordinary_vs_workflow.wins).toEqual([12]);
  expect(second.rows[0].firstStatus.operation).toBe('no');
});

it('uses one value for a missing document shared by multiple arms', () => {
  const f = fixture();
  f.grades['12/a/a'] = ['unavailable', 'unavailable'];
  const d = score(f.tasks, f).direct;
  expect(d.pairs.ordinary_vs_workflow).toMatchObject({unknown: [12], net: [-1, 0]});
  expect(d.pairs.stop_vs_readme).toMatchObject({ties: [12], net: [0, 0]});
  expect(d.counts.stop).toMatchObject({unknown: 1, no: 0});
});

it('charges page failures only to dependent pairs and keeps an empty successful menu', () => {
  const f = fixture();
  f.pages[4]!.results = 'partial';
  const g = Object.fromEntries(Object.entries(f.grades).filter(([k]) => !k.endsWith('/e/e')));
  const input = {...f, choices: {12: {stop: 'x/x', ordinary: 'x/x', readme: 'x/x'}}, grades: g};
  const out = score(f.tasks, input);
  expect(out.direct.pairs.ordinary_vs_workflow.excluded).toEqual([12]);
  expect(out.direct.pairs.stop_vs_ordinary.wins).toEqual([12]);
  expect(out.direct.counts.workflowPick.missing).toBe(1);
  for (const p of f.pages) p.results = [];
  const empty = score(f.tasks, {pages: f.pages, choices: {}, grades: {}});
  expect(empty.direct.counts.readmePick).toMatchObject({missing: 0, no: 1, used: 0});
  f.pages[0]!.results = 'failed';
  const failed = score(f.tasks, {pages: f.pages, choices: {}, grades: {}});
  expect(failed.excluded).toEqual([12]);
  expect(failed.direct.pairs.ordinary_vs_workflow.excluded).toEqual([12]);
  expect(failed.operation.counts.stop.missing).toBe(1);
});

it('rejects leaked or already-read choices without losing the ranked arm', () => {
  const f = fixture();
  f.choices[12].workflow = 'a/a';
  for (const invalid of ['a/a', 'not/returned', null]) {
    const choices = {12: {...f.choices[12], workflow: invalid}};
    const out = score(f.tasks, {...f, choices});
    expect(out.direct.counts.workflowPick.missing).toBe(1);
    expect(out.direct.counts.workflow.missing).toBe(0);
  }
  f.choices[12].readme = 'c/c';
  expect(() => score(f.tasks, f)).toThrow(/identical/i);
});

it('rejects stale pages and mismatched grading records', () => {
  const f = fixture();
  expect(() => score(f.tasks, {...f, pages: f.pages.slice(1)})).toThrow(/page/i);
  expect(() => score(f.tasks, {...f, pages: f.pages.concat(f.pages)})).toThrow(/page/i);
  expect(() => score(f.tasks, {...f, grades: {}})).toThrow(/grade/i);
  expect(() => score(f.tasks, {...f, grades: {...f.grades, '12/other/name': ['direct', 'direct']}})).toThrow(/grade/i);
  f.grades['12/a/a'] = ['unavailable', 'direct'];
  expect(() => score(f.tasks, f)).toThrow(/grade/i);
});

it('excludes only the absent or invalid pick on a shared menu', () => {
  const f = fixture();
  const picks = {stop: 'x/x', ordinary: 'x/x', workflow: 'e/e'};
  for (const choice of [picks, {...picks, readme: 'other/name'}]) {
    const {direct} = score(f.tasks, {...f, choices: {12: choice}});
    expect(direct.counts.readmePick.missing).toBe(1);
    expect(direct.counts.stopPick.yes).toBe(1);
    expect(direct.counts.ordinaryPick.yes).toBe(1);
    expect(direct.counts.readme.missing).toBe(0);
  }
});

it('rejects malformed records before reconstructing search candidates', () => {
  const f = fixture();
  for (const candidate of ['owner/repo', ['x/x'], row('bad'), ['a/a', -1, 0, 0, null, 0, 1, 0],
    ['a/a', 1, 0, 0, -1, 0, 1, 0], ['a/a', 1, 0, 0, null, 2, 1, 0]]) {
    const pages = [...f.pages.slice(0, 5), {query: f.pages[5]!.query, results: [candidate]}];
    expect(() => score(f.tasks, {...f, pages})).toThrow(/candidate|repository/i);
  }
});

it('keeps candidates below the display limit and reuses the same fourth query', () => {
  const f = fixture();
  f.tasks[0]!.workflow = 'd';
  f.pages.splice(4, 1);
  for (const page of f.pages.slice(0, 3))
    page.results = Array.from({length: 10}, (_, i) => row(page.query + '/p' + i));
  const menu = menus(f.tasks, f.pages).rows[0];
  expect(menu.options.ordinary).toEqual(menu.options.workflow);
  expect(menu.options.stop.unread).toHaveLength(28);
  expect(menu.options.stop.unread).toContain('c/p9');
  expect(menu.options.ordinary.unread).toHaveLength(30);
  expect(menu.options.ordinary.ranked).toEqual(['a/p0', 'b/p0', 'b/b']);
});

it('spends fixed third reads with uniform ties and a shared unknown across allocations', () => {
  const tasks = [1, 2, 3, 4].map(id => ({...fixture().tasks[0]!, id}));
  const f = fixture();
  const choices = Object.fromEntries(tasks.map(t => [t.id, f.choices[12]]));
  const grades = Object.fromEntries(tasks.flatMap(t => Object.entries(f.grades).map(([k, g]) => [t.id + k.slice(2), g])));
  grades['1/x/x'] = ['unavailable', 'unavailable'];
  grades['3/a/a'] = ['direct', 'direct'];
  const out = score(tasks, {...f, grades, choices});
  const forecasts = {1: ['NN', 90, 20], 2: ['NN', 70, 60], 3: ['YN', 60, 60], 4: null};
  expect(allocate(out, forecasts)).toMatchObject({
    n: 3, k: 1, invalid: [4], gains: {joint: [0.5, 0.5], gap: [0, 1], binary: [0.5, 1], uniform: [1 / 3, 2 / 3]},
    jointMinus: {gap: [-0.5, 0.5], binary: [-0.5, 0]}, ceiling: [1, 1],
  });
  forecasts[1] = ['NN', 90, 90];
  const tied = allocate(out, forecasts);
  expect(tied.jointMinus.gap).toEqual([0, 0]);
  expect(() => allocate(out, {...forecasts, 2: ['NN', 20, 40]})).toThrow(/forecast/i);
});

it('compares metadata on the same valid questions with tied ranks and one shared unknown', () => {
  const f = fixture();
  const tasks = [1, 2, 3, 4].map(id => ({...f.tasks[0]!, id}));
  const choices = Object.fromEntries(tasks.map(t => [t.id, f.choices[12]]));
  const grades = Object.fromEntries(tasks.flatMap(t => Object.entries(f.grades).map(([k, g]) => [t.id + k.slice(2), g])));
  grades['1/x/x'] = ['unavailable', 'unavailable'];
  grades['3/a/a'] = ['direct', 'direct'];
  const forecasts = {1: ['NN', 95, 90], 2: ['NN', 70, 50], 3: ['YN', 0, 0], 4: ['NN', 100, 100]};
  const input = {...f, choices, grades, forecasts};
  const predictions = {1: 90, 2: 90, 3: 100, 4: null};
  const result = metadata(tasks, input, predictions);
  expect(result).toMatchObject({
    n: 3, k: 1, invalid: [4],
    gains: {joint: [0, 1], metadata: [0, 0], rank: [1 / 3, 2 / 3], marked: [0.5, 1]},
    minusJoint: {metadata: [-1, 0], marked: [0, 0.5]},
  });
  expect(result.rows[0]).toMatchObject({id: 1, rank: 4, weights: {marked: 0.5, metadata: 0, joint: 1}});
  for (const invalid of [101, -1, 0.5, '50', undefined])
    expect(() => metadata(tasks, input, {...predictions, 1: invalid})).toThrow(/prediction/i);
  expect(() => metadata(tasks, input, {...predictions, 9: 0})).toThrow(/prediction/i);
  expect(() => metadata(tasks, input, {1: 80})).toThrow(/prediction/i);
});

const dir = new URL('../../evals/unknown-unknowns/discovery/workflow/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');

it('checks the workflow plans and captured inputs against the published hashes', () => {
  const files = ['PLAN.md', 'queries.json', 'ALLOCATION.md', 'outcomes.json',
    'STANDARD-PLAN.md', 'standard.json', 'METADATA-PLAN.md', 'relevance.json'];
  const seals = files.map(file => createHash('sha256').update(read(file)).digest('hex') + '  ' + file);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
});

it('replays the original paired outcomes and six-read allocations on both assessment passes', () => {
  const tasks = JSON.parse(read('queries.json'));
  const input = JSON.parse(read('outcomes.json'));
  const predictions = JSON.parse(read('relevance.json'));
  for (const pass of [0, 1]) {
    const result = score(tasks, input, pass);
    expect(result.rows).toHaveLength(20);
    const {ordinary_vs_workflow: comparison, stop_vs_stopPick: pick} = result.direct.pairs;
    expect(comparison).toMatchObject({
      wins: [], losses: [35474, 56703], unknown: [23549, 20120], excluded: [], net: [-3, -1],
    });
    expect(comparison.ties).toHaveLength(16);
    expect(pick).toMatchObject({wins: [84469, 28306, 32019, 12018], losses: [], net: [4, 5]});
    expect(result.operation.counts.stopPick.yes).toBe(pass === 0 ? 16 : 17);
    const budget = allocate(result, input.forecasts);
    expect(budget).toMatchObject({n: 20, k: 6, invalid: [], gains: {joint: [5, 5]}});
    expect(budget.gains.gap[0]).toBeCloseTo(24 / 11);
    expect(metadata(tasks, input, predictions, pass)).toMatchObject({
      n: 20, k: 6, invalid: [], gains: {rank: [2, 2], marked: [5, 6]}, minusJoint: {metadata: [-2, -2]},
    });
  }
});

it('replays the third choices from the displayed list after reserving the first two slots', () => {
  const tasks = JSON.parse(read('queries.json'));
  const input = JSON.parse(read('outcomes.json'));
  const supplement = JSON.parse(read('standard.json'));
  for (const pass of [0, 1]) {
    const result = standard(tasks, input, supplement, pass);
    expect(result.excluded).toEqual([]);
    expect(result.rows).toHaveLength(20);
    for (const row of result.rows) {
      expect(row.rank).toBeGreaterThan(2);
      expect(row.rank).toBeLessThanOrEqual(15);
    }
    expect(result.rows.filter((r: {fullVisible: boolean}) => r.fullVisible)).toHaveLength(13);
    expect(result.rows.filter((r: {same: boolean}) => r.same)).toHaveLength(12);
    expect(result.direct).toMatchObject({
      counts: {yes: 8, no: 10, unknown: 2},
      stop: {wins: [84469, 32019], losses: [], unknown: [23549], net: [2, 3]},
      stopPick: {wins: [], losses: [28306, 12018], unknown: [], net: [-2, -2]},
    });
    expect(result.operation.counts.yes).toBe(pass === 0 ? 16 : 17);
    expect(result.operation.stopPick.ties).toHaveLength(20);
  }
});
