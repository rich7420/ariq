import {createHash} from 'node:crypto';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript study
import {fit, parseTrials, read, score} from '../../evals/unknown-unknowns/discovery/gaps/controlled.mjs';
// @ts-expect-error optional source audit
import {slices} from '../../evals/unknown-unknowns/discovery/gaps/sources.mjs';

const {controlled} = JSON.parse(read('cases.json'));
const tsv: string = read('controlled.tsv');

it('matches the frozen plan and scores the two reader arms and coverage rules', () => {
  const seals = (read('SEALS.sha256') as string).trim().split('\n');
  for (const line of seals) {
    const [hash, file] = line.split('  ');
    expect(createHash('sha256').update(read(file)).digest('hex')).toBe(hash);
  }
  expect(seals).toContain('da6ac2cd4be62015db56bbef93b34096f931ec8c00c5e407a6d9d9b719a406ec  PLAN.md');
  expect(seals).toContain('3267f1c9c2c776ec92ea8fb74731106650092ec67decfd974c23581d84aa4a08  cases.json');
  const result = score(controlled, tsv);
  const reader = {exact: 44, paired: 11, cited: 44, earlyReady: 0, unnecessaryOpen: 0};
  expect(result).toMatchObject({questions: 11, states: 44, replies: 88, totals: {
    plain: {...reader, bytes: 53858}, split: {...reader, bytes: 68378},
    half: {exact: 23, paired: 2}, heldOut: {exact: 26, paired: 3},
    alwaysOpen: {paired: 0}, alwaysReady: {paired: 0, earlyReady: 33},
  }});
  expect(new Set(Object.values(result.cutoffs))).toEqual(new Set([4]));
});

it('distinguishes named gaps, decisions and citations and rejects missing or repeated slots', () => {
  const run = (reply: string) => score(controlled, tsv.replace('D002|U|S1|OPEN', reply)).totals.plain;
  expect(run('D002|U|S2|OPEN')).toMatchObject({exact: 44, paired: 11, cited: 43});
  expect(run('D002|U|S1|READY')).toMatchObject({exact: 44, earlyReady: 1});
  expect(run('D002|X2|S1|OPEN')).toMatchObject({exact: 43, paired: 10, earlyReady: 0});
  expect(() => run('D002|U|S4|OPEN')).toThrow();
  expect(() => score(controlled, tsv.trim().split('\n').slice(0, -1).join('\n'))).toThrow();
  expect(() => score(controlled, tsv.replace('US\tplain\tD002', 'SS\tplain\tD002'))).toThrow();
});

it('holds out all four states from a question and takes the smallest tied cutoff', () => {
  const make = (tag: string, n: number) => ({tag, states: Array(4).fill({gold: 'SU', coverage: [[10, 10], [n, 10]]})});
  expect(fit([make('a', 8), make('b', 3)], 'a')).toBe(4);
  expect(fit([make('a', 8), make('b', 3)], 'b')).toBe(9);
});

it('matches all 44 rows, source ranges and replies in the public reading table', () => {
  const lines = (read('TRIALS.md') as string).split('\n').filter(line => /^\| [SU]{2} \|/.test(line));
  expect(lines).toHaveLength(44);
  for (const [i, row] of parseTrials(controlled, tsv).entries()) {
    const {doc} = row.c;
    const url = 'https://github.com/' + doc.name + '/blob/' + doc.sha + '/' + doc.path + '#L';
    const spans = slices(row.c, row.state.gold).map((s: string) =>
      s.split(',').map(r => '[' + r + '](' + url + r.replace('-', '-L') + ')').join(', '));
    const votes = [row.plain, row.split].map(v => '`' + v.reply.replaceAll('|', ' ') + '`');
    expect(lines[i]).toBe('| ' + [row.state.gold, ...spans, ...votes].join(' | ') + ' |');
  }
});
