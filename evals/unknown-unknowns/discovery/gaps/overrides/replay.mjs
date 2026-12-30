import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {hash, receipt} from '../reconsider/study.mjs';
import {cases, pins, source, excerpt, needsRead} from './cases.mjs';
import {score} from './score.mjs';

const get = f => readFileSync(new URL(f, import.meta.url), 'utf8');
assert.equal(hash(get('answers.jsonl')), '40b12b19c798ab1985d4764d9947ec6c87b67b5eed94e8519cd4adabd8c49e5b');
for (const row of get('FROZEN.sha256').trimEnd().split('\n')) {
  const [sha, file] = row.split('  ');
  assert.equal(hash(get(file)), sha, file);
}
const answers = get('answers.jsonl').trimEnd().split('\n').map(s => JSON.parse(s));
const grades = JSON.parse(get('readings.json'));
assert.deepEqual(answers.map(r => r.id), cases.map(c => c.id));
assert.deepEqual(Object.keys(grades).sort(), cases.map(c => c.id).sort());
assert.deepEqual(answers.map(r => ({id: r.id, ...r.prompt})), JSON.parse(get('inputs.json')));
const records = answers.map((r, i) => {
  assert.deepEqual(receipt(r.text), r.response);
  return score(cases[i], r, grades[r.id]);
});
const pairs = new Map();
for (const r of records) {
  const key = r.id.split('-')[0] + '-' + r.id.at(-1);
  if (!pairs.has(key)) pairs.set(key, []);
  pairs.get(key).push(r);
}
const switches = [...pairs.values()].filter(rs => rs.length === 2 && rs[0].initial !== rs[1].initial &&
  rs.every(r => r.read !== r.initial)).length;
const count = f => records.filter(f).length;
const sum = f => answers.reduce((s, r) => s + f(r), 0);
const needs = count(r => !r.initial);
const pathReads = JSON.parse(get('branch-reads.json'));
if (process.argv[2]) {
  const chosen = cases.filter(c => {
    const lines = source(process.argv[2], c.key).toString('utf8').split('\n');
    return needsRead(c.key, c.input, excerpt(c, lines));
  });
  assert.deepEqual(chosen.map(c => c.id), pathReads);
}
function policy(choose) {
  const selected = cases.filter(choose);
  const visible = cases.filter((c, i) => records[i].initial || selected.includes(c) && c.witness <= 400);
  return {calls: selected.length, charged: selected.reduce((n, c) => n + pins[c.key].bytes, 0), visible: visible.length};
}
const rules = {never: policy(() => false), always: policy(() => true), path: policy(c => pathReads.includes(c.id))};
const budget = {
  calls: count(r => r.read), charged: sum(r => r.call?.usage.bytesRead ?? 0),
  returned: sum(r => r.call ? r.call.last - r.call.first + 1 : 0), newLines: records.reduce((n, r) => n + r.newLines, 0),
  promptBytes: sum(r => r.prompt.bytes), finalBytes: sum(r => r.response.bytes),
  input: sum(r => r.usage.input_tokens), cached: sum(r => r.usage.cached_input_tokens),
  output: sum(r => r.usage.output_tokens)
};
console.log(JSON.stringify({
  sessions: records.length, needs, named: count(r => !r.initial && r.named),
  sufficientStops: count(r => r.initial && !r.read && r.sufficient),
  readsWhenMissing: count(r => !r.initial && r.read), extra: count(r => r.initial && r.read),
  gained: count(r => !r.initial && r.visible), switches, pairs: pairs.size,
  correct: count(r => r.answered), cited: count(r => r.cited), budget, rules, records
}, null, 2));
