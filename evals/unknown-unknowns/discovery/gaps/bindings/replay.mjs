import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {byName, cases, compatible, decision, hash, inputs, prompt, receipt, reference, visible, worlds} from './cases.mjs';
import {enumerate, fit} from './fit.mjs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const fixed = read('FROZEN.sha256');
assert.equal(hash(fixed), 'f5ee64a48f3af8ff5ddec834d0f7429606f96ea12f8c9e16e9a444dcd3c3158b');
for (const line of fixed.trimEnd().split('\n')) {
  const [digest, file] = line.split('  ');
  assert.equal(hash(read(file)), digest, file);
}
const dispatch = inputs();
assert.deepEqual(dispatch, JSON.parse(read('inputs.json')));
const calls = worlds();
assert.deepEqual(calls, JSON.parse(read('outputs.json')));
const raw = read('answers.jsonl');
assert.equal(hash(raw), '28ac65e6b36fd4401ca8c8cf564c0584a3f0488b8e529e75dd5bdf9776302b28');
const answers = raw.trimEnd().split('\n').map(line => JSON.parse(line));
const usage = {};
let end = 0;
assert.equal(answers.length, dispatch.length);
for (const [i, a] of answers.entries()) {
  assert.deepEqual({id: a.id, ...a.prompt}, dispatch[i]);
  assert.deepEqual(receipt(a.text), a.response);
  assert(Date.parse(a.start) >= end && Date.parse(a.end) >= Date.parse(a.start));
  end = Date.parse(a.end);
  for (const [key, n] of Object.entries(a.usage)) {
    assert(Number.isSafeInteger(n) && n >= 0);
    usage[key] = (usage[key] ?? 0) + n;
  }
  usage.promptBytes = (usage.promptBytes ?? 0) + a.prompt.bytes;
  usage.responseBytes = (usage.responseBytes ?? 0) + a.response.bytes;
}

const marks = read('judgments.tsv').trimEnd().split('\n').slice(1);
assert.equal(marks.length, cases.length);
const scores = {};
function add(name, flag) {
  scores[name] = (scores[name] ?? 0) + Number(flag);
}
for (const [i, {id, args}] of cases.entries()) {
  const [key, pair, verdict, ask, extra, grounded] = marks[i].split('\t');
  assert.equal(key, id);
  assert(/^[SXUM]{2}$/.test(pair) && ['yes', 'no', 'open', 'missing'].includes(verdict));
  assert(/^[01]$/.test(extra) && /^[01]$/.test(grounded));
  const set = compatible(args, calls);
  const expected = reference(set);
  const lookup = byName(args);
  const joint = fit(set);
  add('visiblePairs', visible(args) === expected);
  add('lookupPairs', lookup.pair === expected);
  add('readerPairs', pair === expected);
  add('frozenFit', verdict === decision(expected));
  add('correctedFit', verdict === joint);
  add('grounded', grounded === '1');
  add('extra', extra === '1');
  add('questions', ask !== 'stop');
  add('matchedActions', ask === lookup.ask);
  add('questionsOnSettledFit', ask !== 'stop' && joint !== 'open');
  for (const [j, state] of [...expected].entries()) {
    add('lostSettled', state !== 'U' && state !== pair[j]);
    add('premature', state === 'U' && 'SX'.includes(pair[j]));
    add('omitted', pair[j] === 'M');
  }
  if (process.argv[2] === id) {
    console.log(prompt(args), answers.find(a => a.id === id).text);
    console.log({expected, frozen: decision(expected), joint, ask, pair, verdict});
    console.log(JSON.stringify(set, null, 2));
  }
}

const masks = enumerate(calls);
assert.deepEqual(masks, JSON.parse(read('masks.json')));
if (process.argv[2]) assert(cases.some(c => c.id === process.argv[2]));
const counts = key => masks.reduce((out, r) => {
  out[r[key]] = (out[r[key]] ?? 0) + 1;
  return out;
}, {});
console.log(JSON.stringify({scores, usage, joint: counts('joint'), fitDepth: counts('fitDepth'),
  pairDepth: counts('pairDepth'), depthDiffers: masks.filter(r => r.fitDepth !== r.pairDepth).length,
  changed: masks.filter(r => r.frozen !== r.joint).map(r => r.args)}, null, 2));
