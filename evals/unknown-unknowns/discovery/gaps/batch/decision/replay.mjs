import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cases, compatible, direct, hash, inputs, prompt, receipt, reference} from './cases.mjs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const manifest = read('FROZEN.sha256');
assert.equal(hash(manifest), '17fad4ef8cad36cb4b890aa040ed917df93c8d2962d7a9f102625e408f065775');
for (const line of manifest.trimEnd().split('\n')) {
  const [digest, file] = line.split('  ');
  assert.equal(hash(read(file)), digest, file);
}
const dispatch = inputs();
assert.deepEqual(dispatch, JSON.parse(read('inputs.json')));
const raw = read('answers.jsonl');
assert.equal(hash(raw), '1e1a0b3112b225a09493b23e0f33e0075c8dbebef6eb5078bbe88da4e105e0b9');
const answers = raw.trimEnd().split('\n').map(line => JSON.parse(line));
assert.equal(answers.length, dispatch.length);
const usage = {promptBytes: 0, responseBytes: 0};
let end = 0;
for (const [i, a] of answers.entries()) {
  assert.deepEqual({id: a.id, ...a.prompt}, dispatch[i]);
  assert.deepEqual(receipt(a.text), a.response);
  assert(Date.parse(a.start) >= end && Date.parse(a.end) >= Date.parse(a.start));
  end = Date.parse(a.end);
  usage.promptBytes += a.prompt.bytes;
  usage.responseBytes += a.response.bytes;
  for (const [key, value] of Object.entries(a.usage)) {
    assert(Number.isSafeInteger(value) && value >= 0);
    usage[key] = (usage[key] ?? 0) + value;
  }
}

const [header, ...marks] = read('judgments.tsv').trimEnd().split('\n');
assert.equal(header, 'id\tanswer\taction\toptional\tcontradiction\tfirst');
assert.equal(marks.length, cases.length);
const detail = cases.map(({id, args}, i) => {
  const fields = marks[i].split('\t');
  assert.equal(fields.length, 6);
  const [key, result, action, optional, contradiction, first] = fields;
  assert.equal(key, id);
  const values = args.goal === 'both' ? ['yes', 'no'] : ['A', 'B', 'AB', 'none'];
  assert([...values, 'open', 'missing'].includes(result));
  assert(['B', 'stop', 'other', 'missing'].includes(action));
  assert(['0', '1'].includes(optional) && ['0', '1'].includes(contradiction));
  assert(optional === '0' || action === 'stop');
  const hidden = args.texts.length === 1;
  assert(hidden ? ['correct', 'wrong', 'omitted'].includes(first) : first === '-');
  assert(first !== 'wrong' || contradiction === '1');
  const expected = reference(args);
  const need = expected === 'open' ? 'B' : 'stop';
  if (process.argv[2] === id) {
    console.log(prompt(args), answers.find(a => a.id === id).text);
    console.log({lines: compatible(args), expected, need, result, action, optional, contradiction, first});
  }
  return {id, expected, need, result, action, first, optional: optional === '1', error: contradiction === '1',
    simple: direct(args) === 'open' ? 'B' : 'stop', checkHidden: hidden ? 'B' : 'stop'};
});
if (process.argv[2]) assert(detail.some(r => r.id === process.argv[2]));
const count = predicate => detail.filter(predicate).length;
const actions = choose => ({
  matched: count(r => choose(r) === r.need),
  unnecessary: count(r => r.need === 'stop' && ['B', 'other'].includes(choose(r))),
  missed: count(r => r.need === 'B' && choose(r) !== 'B')
});
const scores = {
  conclusions: count(r => r.result === r.expected),
  correct: count(r => r.action === r.need && r.result === r.expected && !r.error),
  contradictions: count(r => r.error),
  correctFirstWhenPartial: count(r => r.first === 'correct'),
  required: count(r => r.need === 'B'),
  simple: actions(r => r.simple),
  action: actions(r => r.action),
  includingOptional: actions(r => r.optional ? 'B' : r.action),
  checkHidden: actions(r => r.checkHidden),
  stop: actions(() => 'stop')
};
console.log(JSON.stringify({scores, usage}, null, 2));
