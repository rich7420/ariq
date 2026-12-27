import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

export const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
export const arms = ['plain', 'split'];
export const states = ['UU', 'SU', 'US', 'SS'];
const validCode = /^(?:U|[SX](?:1|2|3|12|13|23|123))$/;

export function parseTrials(cases, tsv) {
  const [header, ...lines] = tsv.trimEnd().split(/\r?\n/);
  assert.equal(header, 'case\tstate\tarm\trecorded_reply\tpacket_bytes\tpacket_sha256');
  assert.equal(new Set(cases.map(c => c.tag)).size, cases.length);
  assert.equal(new Set(cases.map(c => c.doc.id)).size, cases.length);
  const trials = new Map();
  for (const [i, line] of lines.entries()) {
    const fields = line.split('\t');
    const [tag, gold, arm, reply, bytes, digest] = fields;
    const [id, a, b, decision] = reply.split('|');
    assert(fields.length === 6 && reply === [id, a, b, decision].join('|'));
    assert.equal(id, 'D' + String(i + 1).padStart(3, '0'));
    assert(validCode.test(a) && validCode.test(b) && ['OPEN', 'READY'].includes(decision), id);
    assert(/^[1-9]\d*$/.test(bytes) && /^[a-f0-9]{64}$/.test(digest), id);
    const key = [tag, gold, arm].join('/');
    assert(!trials.has(key), 'Duplicate trial ' + key);
    trials.set(key, {id, reply, arm, bytes: Number(bytes), digest, codes: [a, b],
      prediction: a[0] + b[0], ready: decision === 'READY'});
  }
  assert.equal(trials.size, cases.length * states.length * arms.length);
  return cases.flatMap(c => {
    assert.equal([...c.order].sort().join(''), 'ABC');
    assert.deepEqual(c.states.map(s => s.gold), states);
    return c.states.map(state => {
      const responses = {};
      for (const arm of arms) {
        const key = [c.tag, state.gold, arm].join('/');
        assert(trials.has(key), 'Missing trial ' + key);
        responses[arm] = trials.get(key);
      }
      return {c, state, ...responses};
    });
  });
}

export function keyword(state, tenths) {
  return state.coverage.map(([n, d]) => n * 10 >= d * tenths ? 'S' : 'U').join('');
}

export function fit(cases, heldOut) {
  const train = cases.filter(c => c.tag !== heldOut).flatMap(c => c.states);
  const scores = Array.from({length: 12}, (_, t) => train.filter(s => keyword(s, t) === s.gold).length);
  return scores.indexOf(Math.max(...scores));
}

export function score(cases, tsv) {
  const trials = parseTrials(cases, tsv);
  const cutoffs = Object.fromEntries(cases.map(c => [c.tag, fit(cases, c.tag)]));
  const totals = {};
  for (const method of [...arms, 'half', 'heldOut', 'alwaysOpen', 'alwaysReady']) {
    const byState = {UU: 0, SU: 0, US: 0, SS: 0};
    const matched = new Set();
    let exact = 0, earlyReady = 0, unnecessaryOpen = 0, cited = 0, bytes = 0;
    for (const row of trials) {
      const {c, state} = row;
      const vote = row[method];
      const answer = vote?.prediction ?? ({alwaysOpen: 'UU', alwaysReady: 'SS'}[method]
        ?? keyword(state, method === 'half' ? 5 : cutoffs[c.tag]));
      const ready = vote?.ready ?? (answer === 'SS');
      if (ready && state.gold !== 'SS') earlyReady++;
      if (!ready && state.gold === 'SS') unnecessaryOpen++;
      if (answer === state.gold) {
        exact++;
        byState[state.gold]++;
        matched.add(c.tag + '/' + state.gold);
      }
      if (vote) {
        bytes += vote.bytes;
        for (const [i, code] of vote.codes.entries()) {
          const required = String(1 + c.order.indexOf('AB'[i]));
          if (state.gold[i] === 'S' && code[0] === 'S' && code.includes(required)) cited++;
        }
      }
    }
    const paired = cases.filter(c => matched.has(c.tag + '/SU') && matched.has(c.tag + '/US')).length;
    totals[method] = {exact, paired, byState, earlyReady, unnecessaryOpen, ...(bytes && {cited, bytes})};
  }
  return {questions: cases.length, states: trials.length, replies: trials.length * 2, cutoffs, totals};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const {controlled} = JSON.parse(read('cases.json'));
  console.log(JSON.stringify(score(controlled, read('controlled.tsv')), null, 2));
}
