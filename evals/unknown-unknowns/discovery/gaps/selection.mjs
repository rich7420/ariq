import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {fit, keyword, parseTrials, read, states} from './controlled.mjs';

const best = scores => scores.indexOf(Math.max(...scores));

export function parseSelections(trials, tsv) {
  const [header, ...lines] = tsv.trimEnd().split(/\r?\n/);
  assert.equal(header, 'case\tstate\tarm\trecorded_reply\tpacket_bytes\tpacket_sha256');
  const choices = new Map();
  for (const [i, line] of lines.entries()) {
    const fields = line.split('\t');
    const [tag, state, arm, reply, bytes, digest] = fields;
    const id = 'P' + String(i + 1).padStart(3, '0');
    assert(fields.length === 6 && /^P\d{3}\|[0-3]$/.test(reply) && reply.startsWith(id), id);
    assert(/^[1-9]\d*$/.test(bytes) && /^[a-f0-9]{64}$/.test(digest), id);
    const key = [tag, state, arm].join('/');
    assert(!choices.has(key), 'Duplicate selection ' + key);
    choices.set(key, {id, arm, choice: Number(reply.at(-1)), bytes: Number(bytes), digest});
  }
  assert.equal(choices.size, trials.length * 2 + trials.length / states.length);
  return trials.map(row => {
    const {c, state, plain, split} = row;
    assert.equal(plain.prediction, split.prediction, 'Cannot share different assessments');
    assert.equal(plain.ready, split.ready, 'Cannot share different decisions');
    assert.equal(c.menu.map(m => m.shows).sort().join(''), '-AB');
    const after = c.menu.map(m => [...state.gold].map((s, i) => m.shows === 'AB'[i] ? 'S' : s).join(''));
    assert.deepEqual(state.after, [state.gold, ...after]);
    const get = arm => {
      const key = [c.tag, arm === 'menu' ? '-' : state.gold, arm].join('/');
      assert(choices.has(key), 'Missing selection ' + key);
      return choices.get(key);
    };
    return {...row, fresh: get('fresh'), shared: get('shared'), menu: get('menu')};
  });
}

export function outcome(row, choice) {
  const {c, state} = row;
  assert(Number.isInteger(choice) && choice >= 0 && choice <= c.menu.length);
  const after = state.after[choice];
  const added = value => [...after].filter((s, i) => s === value && state.gold[i] === 'U').length;
  const gain = added('S'), excluded = added('X');
  return {gain, excluded, completed: Number(state.gold !== 'SS' && after === 'SS'),
    reads: Number(choice > 0), stops: Number(choice === 0), empty: Number(choice > 0 && !gain && !excluded),
    bytes: choice ? c.menu[choice - 1].bytes : 0};
}

function byTitle(state, predicted, counts = state.title) {
  if (predicted === 'SS') return 0;
  return 1 + best(counts.map(pair => pair.reduce((n, v, i) => n + (predicted[i] === 'U' ? v : 0), 0)));
}

const gains = rows => [0, 1, 2, 3].map(j => rows.reduce((n, r) => n + outcome(r, j).gain, 0));
const sum = (items, key) => items.reduce((n, item) => n + item[key], 0);

export function selection(cases, diagnoses, choices) {
  const rows = parseSelections(parseTrials(cases, diagnoses), choices);
  const calls = [...new Set(rows.flatMap(r => [r.menu, r.fresh, r.shared]))];
  const physical = {};
  for (const arm of ['menu', 'fresh', 'shared']) {
    const group = calls.filter(x => x.arm === arm);
    physical[arm] = {calls: group.length, bytes: sum(group, 'bytes')};
  }
  const logical = {fresh: physical.fresh};
  for (const arm of ['plain', 'split']) {
    logical[arm] = {calls: rows.length * 2, bytes: sum(rows.map(r => r[arm]), 'bytes') + physical.shared.bytes};
  }

  const cut = new Map(), fixed = new Map();
  for (const c of cases) {
    cut.set(c, fit(cases, c.tag));
    fixed.set(c, best(gains(rows.filter(r => r.c === c))));
  }
  const fixedGains = gains(rows);
  const policies = {
    stop: () => 0, first: () => 1, bestPosition: () => best(fixedGains),
    bestFixed: r => fixed.get(r.c), menu: r => r.menu.choice,
    top: r => byTitle(r.state, 'UU'),
    half: r => byTitle(r.state, keyword(r.state, 5)),
    heldOut: r => byTitle(r.state, keyword(r.state, cut.get(r.c))),
    halfUnseen: r => byTitle(r.state, keyword(r.state, 5), r.state.unseen),
    heldOutUnseen: r => byTitle(r.state, keyword(r.state, cut.get(r.c)), r.state.unseen),
    fresh: r => r.fresh.choice, plain: r => r.shared.choice, split: r => r.shared.choice,
    ceiling: r => best(gains([r])),
  };
  const totals = {}, switches = {};
  for (const [method, choose] of Object.entries(policies)) {
    const byState = {};
    const singles = new Map(cases.map(c => [c.tag, 0]));
    const results = rows.map(r => {
      const out = outcome(r, choose(r));
      const gold = r.state.gold;
      if (gold === 'SU' || gold === 'US') singles.set(r.c.tag, singles.get(r.c.tag) + out.gain);
      const counts = byState[gold] ??= {};
      for (const [k, v] of Object.entries(out)) counts[k] = (counts[k] ?? 0) + v;
      return out;
    });
    switches[method] = [...singles].filter(([, n]) => n === 2).map(([tag]) => tag);
    const total = Object.fromEntries(Object.keys(results[0]).map(k => [k, sum(results, k)]));
    totals[method] = {...total, paired: switches[method].length, byState};
  }
  const compare = (left, right) => {
    const counts = {win: 0, tie: 0, loss: 0};
    for (const c of cases) {
      const a = switches[left].includes(c.tag), b = switches[right].includes(c.tag);
      counts[a === b ? 'tie' : a ? 'win' : 'loss']++;
    }
    return counts;
  };
  return {physical, logical, fixedGains, totals, paired: {splitPlain: compare('split', 'plain'),
    plainFresh: compare('plain', 'fresh'), splitFresh: compare('split', 'fresh')}};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const {controlled} = JSON.parse(read('cases.json'));
  const result = selection(controlled, read('controlled.tsv'), read('selections.tsv'));
  if (process.argv.includes('--json')) console.log(JSON.stringify(result));
  else {
    console.log('Selector packets', result.physical, '\nWith prior assessments', result.logical);
    console.table(Object.fromEntries(Object.entries(result.totals).map(([name, {byState, ...row}]) =>
      [name, {...row, ...Object.fromEntries(states.map(k => [k, byState[k].gain]))}])));
    console.log('Paired switches', result.paired);
  }
}
