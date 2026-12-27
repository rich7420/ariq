import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {score} from '../../evals/unknown-unknowns/discovery/note/replay.mjs';

type Pick = [string, number | null] | null;
type Ballot = {marks: string | null; plain: Pick[]; note: Pick[]};
const candidate = (name: string) => [name, 1, 0, 0, null, 0, 0, 0];
const grade = (value: string) => [value, value];

function fixture(n = 1) {
  const tasks = Array.from({length: n}, (_, i) => ({id: i + 1, initial: ['a', 'b', 'c'].map(k => k + i)}));
  const choices: Record<number, Ballot> = {};
  const grades: Record<string, string[]> = {};
  const pages: {query: string; results: string | unknown[][]}[] = [];
  for (const {id, initial} of tasks) {
    const names = ['r/a', 'r/b', 'r/c', 'r/d'];
    initial.forEach((query, i) => pages.push({query, results: i ? [] : names.map(candidate)}));
    choices[id] = {marks: 'NN', plain: [['r/c', 20], ['r/d', 40]], note: [['r/d', 50], ['r/d', 60]]};
    for (const name of names) grades[id + '/' + name] = grade('unshown');
    grades[id + '/r/d'] = ['direct', 'operation'];
  }
  return {tasks, pages, choices, grades};
}

it('averages two gains within a question, retaining the paired sign and both passes', () => {
  const f = fixture();
  f.grades['1/r/b'] = grade('blocked');
  const one = score(f.tasks, f);
  expect(one.n).toBe(1);
  expect(one.methods.plain).toMatchObject({gain: [0.5, 0.5], draws: [[0, 0], [1, 1]]});
  expect(one.methods.note.supported).toEqual([1, 1]);
  expect(one.pairs.note_plain).toMatchObject({wins: [1], net: [0.5, 0.5]});
  expect(one.disagreement).toEqual({plain: 1, note: 0, across: 2});
  expect(score(f.tasks, f, 1).pairs.note_plain.ties).toEqual([1]);
  f.grades['1/r/b'] = grade('direct');
  expect(score(f.tasks, f).methods.note).toMatchObject({gain: [0, 0], total: [1, 1]});
});

it('shares missing outcomes across swapped draws and across an unknown first read', () => {
  const f = fixture();
  f.grades['1/r/c'] = grade('unavailable');
  f.grades['1/r/d'] = grade('unavailable');
  f.choices[1]!.note[1] = ['r/c', 50];
  expect(score(f.tasks, f).pairs.note_plain).toMatchObject({ties: [1], net: [0, 0]});
  f.choices[1]!.note[1] = ['r/d', 80];
  f.grades['1/r/d'] = grade('direct');
  expect(score(f.tasks, f).pairs.note_plain).toMatchObject({unknown: [1], net: [0, 0.5]});
  f.choices[1]!.plain[1] = ['r/bad', 50];
  expect(() => score(f.tasks, f)).toThrow();
  f.choices[1]!.plain[1] = ['r/e', 50];
  (f.pages[0]!.results as unknown[][]).push(candidate('r/e'));
  f.grades['1/r/e'] = grade('operation');
  expect(score(f.tasks, f).pairs.note_plain).toMatchObject({wins: [1], net: [0.5, 1]});
  f.grades['1/r/a'] = grade('unavailable');
  expect(() => score(f.tasks, f)).toThrow();
  f.choices[1]!.marks = '?N';
  const s = score(f.tasks, f);
  expect(s.methods.note).toMatchObject({total: [1, 1], gain: [0, 1], unknownOperation: [0, 1]});
  expect(s.pairs.note_plain.net).toEqual([0, 1]);
});

it('retains empty successes and excludes failed pages and invalid choices symmetrically', () => {
  const f = fixture(4);
  f.pages[0]!.results = [];
  f.pages[3]!.results = 'partial';
  delete f.choices[1];
  delete f.choices[2];
  f.choices[3]!.note[1] = null;
  f.choices[4]!.plain[0] = ['r/c', null];
  for (const k of Object.keys(f.grades)) if (/^[12]\/|^3\/r\/[cd]/.test(k)) delete f.grades[k];
  const s = score(f.tasks, f);
  expect(s).toMatchObject({n: 2, noSlot: [1], excluded: {page: [2], choice: [3]}});
  expect(s.allocation).toMatchObject({n: 0, k: 0, invalid: [4]});
  expect(s.methods.note.gain).toEqual([1, 1]);
  expect(s.disagreement.plain).toBe(1);
});

it('uses a separate cutoff per draw, splits ties and compares weighted shared outcomes', () => {
  const f = fixture(3);
  f.choices[1]!.marks = 'YN';
  f.choices[1]!.note = [['r/d', 100], ['r/d', 0]];
  f.choices[3]!.note = [['r/d', 0], ['r/d', 60]];
  f.grades['1/r/d'] = grade('unshown');
  (f.pages[3]!.results as unknown[][])[3] = candidate('r/x');
  f.choices[2]!.plain[1] = ['r/x', 40];
  f.choices[2]!.note = [['r/x', 0], ['r/x', 80]];
  f.grades['2/r/x'] = grade('unavailable');
  delete f.grades['2/r/d'];
  const a = score(f.tasks, f).allocation;
  expect([a.n, a.k]).toEqual([3, 1]);
  expect(a.gains.note_joint).toEqual([0.25, 1]);
  expect(a.gains.note_confidence).toEqual([0, 0.5]);
  expect(a.net.note_joint_vs_note_confidence).toEqual([0.25, 0.5]);
});

it('allows a shared missing README to meet one task but miss another', () => {
  const f = fixture(2);
  for (const id of [1, 2]) {
    f.grades[id + '/r/c'] = grade('unavailable');
    f.grades[id + '/r/d'] = grade('unshown');
    const c = f.choices[id]!;
    c.note = Array<Pick>(2).fill([id === 1 ? 'r/c' : 'r/d', 50]);
    c.plain = Array<Pick>(2).fill([id === 2 ? 'r/c' : 'r/d', 50]);
  }
  const s = score(f.tasks, f);
  expect(s.methods.rank.gain).toEqual([0, 2]);
  expect(s.pairs.note_plain.net).toEqual([-1, 1]);
  expect(s.pairs.note_rank.net).toEqual([-1, 0]);
});

it('rejects a list of marks instead of silently changing the no-Y priority', () => {
  const f = fixture();
  Object.assign(f.choices[1]!, {marks: ['YN']});
  expect(() => score(f.tasks, f)).toThrow(/initial marks/);
});

it('reserves Standard positions one and two and rejects a choice beyond position fifteen', () => {
  const f = fixture();
  f.pages[0]!.results = ['r/a', 'r/c', 'r/d', ...Array.from({length: 5}, (_, i) => 'p/' + i)].map(candidate);
  f.pages[1]!.results = ['r/b', ...Array.from({length: 6}, (_, i) => 'q/' + i), 'r/hidden'].map(candidate);
  expect(score(f.tasks, f).cases[0]).toMatchObject({first: ['r/a', 'r/b'], picks: {rank: [['r/c', null]]}});
  f.choices[1]!.plain[1] = ['r/hidden', 50];
  f.grades['1/r/hidden'] = grade('direct');
  expect(() => score(f.tasks, f)).toThrow(/menu choice/);
});

const dir = new URL('../../evals/unknown-unknowns/discovery/note/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');

it('checks the note protocol, questions and captured inputs against the published hashes', () => {
  const files = ['PLAN.md', 'queries.json', 'outcomes.json'];
  const seals = files.map(file => createHash('sha256').update(read(file)).digest('hex') + '  ' + file);
  expect(read('SEALS.sha256')).toBe(seals.join('\n') + '\n');
});

it('replays both masked passes on the captured menus and seven-read allocations', () => {
  const tasks = JSON.parse(read('queries.json'));
  const input = JSON.parse(read('outcomes.json'));
  for (const pass of [0, 1]) {
    const result = score(tasks, input, pass);
    expect(result).toMatchObject({
      n: 24, noSlot: [11990], first: [6, 8], excluded: {page: [], choice: []},
      disagreement: {plain: 1, note: 6, across: 16},
      methods: {
        rank: {gain: [0, 0]},
        plain: {gain: [4 + pass, 4.5 + pass], supported: [1, 1]},
        note: {gain: [5.5 + pass, 6 + pass], supported: [1.5, 1.5]},
      },
      pairs: {note_plain: {wins: [30918, 70273], losses: [], unknown: [], net: [1.5, 1.5]}},
      allocation: {n: 23, k: 7, invalid: [], gains: {plain_joint: [2, 2], note_joint: [3.5, 3.5]}},
    });
    expect(result.pairs.note_plain.ties).toHaveLength(22);
  }
});
