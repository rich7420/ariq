import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {folders, hash, inputs, prompt, receipt, rules} from './packets.mjs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const fixed = read('FROZEN.sha256');
assert.equal(hash(fixed), '3b1399c3fa8c2edc41c0231d4a7e2b55311ae4603861094abffc3e743e2d0913');
for (const entry of fixed.trimEnd().split('\n')) {
  const [digest, name] = entry.split('  ');
  assert.equal(hash(read(name)), digest, name);
}
const order = inputs();
assert.deepEqual(order, JSON.parse(read('inputs.json')));
const raw = read('answers.jsonl');
assert.equal(hash(raw), '46b0257f83384643f5071dc701752e43696ac2a1b4d67600a2abf6d303f0b197');
const answers = raw.trimEnd().split('\n').map(line => JSON.parse(line));
assert.equal(answers.length, order.length);

// All six second commands showed the receipt, then HTML, then prepared
// text. Consume each span once so that a shared heading cannot count twice.
function exposures(id, commands) {
  assert.equal(commands.length, 2);
  for (const c of commands) {
    assert.equal(c.exit_code, 0);
    assert.equal(c.status, 'completed');
  }
  const output = commands[1].output.replace(/^\.\/[^:\n]+:\d+:/gm, '');
  const files = folders[id];
  const paths = Object.keys(files).sort((a, b) => Number(b === 'job.json') - Number(a === 'job.json')
    || a.localeCompare(b));
  let start = 0;
  for (const path of paths) {
    const content = files[path];
    assert(!commands[0].output.includes(content));
    const pos = output.indexOf(content, start);
    assert(pos !== -1, id + ' ' + path);
    start = pos + content.length;
  }
  return paths.length;
}

const expected = {P: 'yes', T: 'no', N: 'no', W: 'unknown', F: 'no', S: 'yes'};
// Final judgments coded from the six saved replies. See RESULTS.md for support.
const observed = {N: 'no', W: 'unknown', F: 'no', P: 'yes', T: 'no', S: 'yes'};
const usage = {promptBytes: 0, responseBytes: 0};
let end = 0;
const trials = answers.map(({id, start, end: finished, prompt: input, response, text, commands, usage: cost}, i) => {
  assert.equal(order[i].id, id);
  assert.deepEqual(order[i].prompt, input);
  assert.deepEqual(receipt(text), response);
  assert(Date.parse(start) >= end && Date.parse(finished) >= Date.parse(start));
  end = Date.parse(finished);
  usage.promptBytes += input.bytes;
  usage.responseBytes += response.bytes;
  for (const [key, value] of Object.entries(cost)) {
    assert(Number.isSafeInteger(value) && value >= 0);
    usage[key] = (usage[key] ?? 0) + value;
  }
  if (id === process.argv[2]) console.log(prompt(id), commands, text);
  return {id, expected: expected[id], reader: observed[id], ...rules(id), commands: commands.length,
    files: exposures(id, commands), bytes: Object.values(order[i].files).reduce((n, f) => n + f.bytes, 0)};
});
if (process.argv[2]) assert(trials.some(t => t.id === process.argv[2]));
const scores = Object.fromEntries(['reader', 'status', 'lines', 'article'].map(key =>
  [key, trials.filter(t => t[key] === t.expected).length]));
const totals = Object.fromEntries(['commands', 'files', 'bytes'].map(key =>
  [key, trials.reduce((n, t) => n + t[key], 0)]));
console.log(JSON.stringify({trials, totals, scores, usage}, null, 2));
