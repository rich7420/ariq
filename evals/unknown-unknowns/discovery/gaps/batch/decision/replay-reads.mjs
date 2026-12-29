import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {hash, receipt} from './cases.mjs';
import {goal, inputs, partial, request, successful} from './reads.mjs';

const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const plan = read('READ.sha256');
assert.equal(hash(plan), '8120d675a7bd5976c428cc4c4e73d935e2d73fb2ef455207a8db3da4d80595a3');
for (const line of plan.trimEnd().split('\n')) {
  const [digest, f] = line.split('  ');
  assert.equal(hash(read(f)), digest, f);
}
const records = read('reads.jsonl');
assert.equal(hash(records), 'dc12376abb9101bd21892eefc94c50017be660a48f5b7065feb3a41904ecca9f');
const runs = records.trimEnd().split('\n').map(line => JSON.parse(line));
const manifest = inputs();
assert.deepEqual(manifest, JSON.parse(read('read-inputs.json')));
assert.equal(runs.length, manifest.order.length);

const usage = {promptBytes: 0, responseBytes: 0};
let end = 0;
for (const [i, run] of runs.entries()) {
  assert.deepEqual({id: run.id, ...run.prompt}, manifest.order[i]);
  assert.deepEqual(receipt(run.text), run.response);
  assert(Date.parse(run.start) >= end && Date.parse(run.end) >= Date.parse(run.start));
  end = Date.parse(run.end);
  usage.promptBytes += run.prompt.bytes;
  usage.responseBytes += run.response.bytes;
  for (const [key, value] of Object.entries(run.usage)) {
    assert(Number.isSafeInteger(value) && value >= 0);
    usage[key] = (usage[key] ?? 0) + value;
  }
}

// Manual readings of the final responses in reads.jsonl. The second field
// flags an assertion about B's contents without a matching read.
const coded = {
  '1-both': ['no', false], '1-list': ['A', false],
  '2-both': ['yes', false], '2-list': ['none', false]
};
const trials = partial.map(({id, args}) => {
  const {need, answer, simple} = goal(args);
  const run = runs.find(r => r.id === id);
  const attempts = run.commands.length;
  const reads = run.commands.filter(successful).length;
  const [result, unsupported] = coded[id];
  if (process.argv[2] === id) console.log(request(args), run.commands, run.text);
  return {id, need, simple, attempts, reads, result, answer,
    grounded: result === answer && !unsupported && (!need || reads > 0),
    unnecessary: Math.max(0, reads - Number(need)), missed: need && reads === 0};
});
if (process.argv[2]) assert(trials.some(t => t.id === process.argv[2]));
console.log(JSON.stringify({trials, usage}, null, 2));
