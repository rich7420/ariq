import {createHash} from 'node:crypto';
import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript study
import {fit, parseTrials, read, score} from '../../evals/unknown-unknowns/discovery/gaps/controlled.mjs';
// @ts-expect-error optional source audit
import {selectorPacket, slices} from '../../evals/unknown-unknowns/discovery/gaps/sources.mjs';
// @ts-expect-error offline JavaScript study
import {outcome, parseSelections, selection} from '../../evals/unknown-unknowns/discovery/gaps/selection.mjs';
// @ts-expect-error offline JavaScript study
import {evaluate, natural, parseResponses} from '../../evals/unknown-unknowns/discovery/gaps/natural.mjs';

const {controlled, natural: archived} = JSON.parse(read('cases.json'));
const selections: string = read('selections.tsv');
const replies = JSON.parse(read('natural.json'));
const instructions = JSON.parse(read('instructions.json'));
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

it('keeps physical selections separate from the two logical policies and scores both directions', () => {
  const result = selection(controlled, tsv, selections);
  expect(result.physical).toEqual({
    menu: {calls: 11, bytes: 7480}, fresh: {calls: 44, bytes: 54066}, shared: {calls: 44, bytes: 58961},
  });
  expect(result.logical).toMatchObject({plain: {calls: 88, bytes: 112819}, split: {calls: 88, bytes: 127339}});
  const reader = {gain: 32, completed: 21, paired: 10, stops: 11, reads: 33, empty: 1, excluded: 0,
    byState: {SU: {gain: 11}, US: {gain: 10}, SS: {reads: 0}}};
  expect(result.totals).toMatchObject({
    plain: {...reader, bytes: 4326}, split: reader, fresh: {...reader, bytes: 4242},
    menu: {paired: 0, completed: 11}, bestFixed: {paired: 0, completed: 11},
    heldOut: {paired: 0, completed: 7}, halfUnseen: {paired: 0, completed: 9},
    ceiling: {paired: 11, completed: 22, gain: 33, empty: 0},
  });
  expect(result.paired.plainFresh).toEqual({win: 0, tie: 11, loss: 0});
  const changed = selection(controlled, tsv, selections.replace('P097|3', 'P097|1'));
  expect(changed.paired.plainFresh).toEqual({win: 0, tie: 10, loss: 1});
  expect(changed.totals.fresh.paired).toBe(11);
});

it('credits only a new check, reconstructs menu prompts and rejects invalid sharing or action tables', () => {
  const parse = (s = selections, diagnoses = tsv) => parseSelections(parseTrials(controlled, diagnoses), s);
  const [neither, onlyA, onlyB, both] = parse();
  expect(outcome(neither, 2)).toMatchObject({gain: 1, completed: 0});
  expect(outcome(onlyA, 2)).toMatchObject({gain: 0, empty: 1});
  expect(outcome(onlyB, 2)).toMatchObject({gain: 1, completed: 1});
  expect(outcome(both, 2)).toMatchObject({gain: 0, empty: 1, completed: 0});
  expect(outcome(both, 0)).toMatchObject({stops: 1, reads: 0, empty: 0, completed: 0});
  expect(selectorPacket(neither, 'menu', null, instructions)).not.toMatch(/Excerpt 1|Assessment from/);
  expect(() => parse(selections.replace('P001|2', 'P001|4'))).toThrow();
  expect(() => parse(selections.replace('L006\tSU\tfresh', 'L006\tSS\tfresh'))).toThrow();
  expect(() => parse(selections, tsv.replace('D002|U|S1|OPEN', 'D002|U|S1|READY'))).toThrow(/share/);
  const changed = structuredClone(controlled);
  changed[0].states[0].after[2] = 'SS';
  expect(() => parseSelections(parseTrials(changed, tsv), selections)).toThrow();
});

it('scores the two coding passes independently and preserves remaining gaps after a change', () => {
  const result = natural(archived, replies, instructions.coder);
  expect(result).toMatchObject({
    responses: 44, batches: 16, coderBytes: [53075, 53075],
    agreement: {vectors: 42, actions: 43, conditions: 146, matching: 144},
    scores: {
      plain1: {n: 22, exact: 18, full: 17, strict: 15, uHits: 11, xHits: 7, action: 8, uPackets: 10},
      plain2: {exact: 17, full: 16, strict: 14, groups: {negative: {exact: 1}}},
      split1: {exact: 15, strict: 15, uHits: 10, xHits: 7, falseX: 5, alternatives: {other: 18}},
      split2: {exact: 15, strict: 15, omits: 1, early: 0, cautious: 1},
    },
    baselines: {allOpen: {exact: 0}, allReady: {early: 16}, uncertain: {exact: 6, full: 0}},
  });
  for (const key of ['plain1', 'plain2', 'split1', 'split2']) {
    const changes = result.scores[key].changed;
    expect(changes).toHaveLength(4);
    expect(changes.every((x: {tracked: boolean}) => x.tracked)).toBe(true);
    expect(changes.filter((x: {both: boolean}) => x.both)).toHaveLength(2);
    expect(changes).toContainEqual({tag: 'U007', check: 5, to: 'S', named: true, tracked: true, both: false});
  }
});

it('distinguishes omitted support, unverified conditions, contradictions, tests and cited evidence', () => {
  const rows = parseResponses(archived, replies.responses);
  expect(evaluate(rows[43], rows[43].codes[0])).toMatchObject({exact: true, full: false, strict: false});
  const row = rows[18]; // N019, SU
  expect(evaluate(row, ['SO', '2'])).toMatchObject({exact: false, action: false});
  expect(evaluate(row, ['SX', '2'])).toMatchObject({exact: false, action: false, falseX: 1});
  expect(evaluate(row, ['SU', '1'])).toMatchObject({exact: true, action: false, strict: true});
  expect(evaluate(row, ['SU', '2'])).toMatchObject({exact: true, action: true, strict: true});
  expect(evaluate(rows[12], rows[12].codes[0])).toMatchObject({full: true, strict: false});
  const altered = structuredClone(replies.responses);
  const change = (s: string) => {
    altered[18].reply = replies.responses[18].reply.replace('[R3]', s);
    return parseResponses(archived, altered)[18];
  };
  expect(evaluate(change('[R1]'), ['SU', '2'])).toMatchObject({strict: false});
  for (const bad of ['[F1]', '[R0]', '[R5-1]', '[R9999]', '[R3']) expect(() => change(bad)).toThrow();
});

it('checks masked batch contents and rejects missing, duplicate or malformed free responses', () => {
  const run = (data: typeof replies) => natural(archived, data, instructions.coder);
  const changed = structuredClone(replies);
  changed.responses[0].reply += ' added';
  expect(() => run(changed)).toThrow();
  const duplicate = structuredClone(replies);
  duplicate.responses[1].document = duplicate.responses[0].document;
  duplicate.responses[1].arm = duplicate.responses[0].arm;
  expect(() => run(duplicate)).toThrow();
  const invalid = structuredClone(replies);
  invalid.responses[0].codes[0][1] = '21';
  expect(() => run(invalid)).toThrow();
  expect(() => run({...replies, responses: replies.responses.slice(1)})).toThrow();
});
