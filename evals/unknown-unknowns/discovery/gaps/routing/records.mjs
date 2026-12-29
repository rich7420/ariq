import assert from 'node:assert/strict';
import {hash, receipt} from '../intake/panel.mjs';
import {order, read} from './panel.mjs';
import {parse, receipts} from './prompts.mjs';

export const freeze = '63280c78f990eec41d2ca89bf8323ad590ae32ccea3fb2eca5bdfe0411c6f205';

export function verifyPlan(load = read) {
  const manifest = load('FROZEN.sha256');
  assert.equal(hash(manifest), freeze, 'Different launch plan');
  for (const row of manifest.trimEnd().split('\n')) {
    const [digest, path] = row.split('  ');
    assert.equal(hash(load(path)), digest, path);
  }
}

export function replay(trials, fixed) {
  const data = {}, lines = {};
  const last = [0,0];
  let index = 0;
  assert.deepEqual(fixed.map(r => r.id), order);
  for (const [i, {id, ...input}] of fixed.entries()) {
    const lane = i % 2;
    data[id] = null;
    lines[id] = [];
    for (let attempt = 1; attempt <= 2; attempt++) {
      const r = trials[index++];
      assert(r && r.id === id && r.attempt === attempt, 'Missing or out of order trial ' + id);
      lines[id].push(index);
      assert.deepEqual(r.prompt, input, id + ' input');
      assert(Date.parse(r.start) >= last[lane] && Date.parse(r.end) >= Date.parse(r.start), id + ' timing');
      last[lane] = Date.parse(r.end);
      if (r.text !== undefined) assert.deepEqual(receipt(r.text), r.response, id + ' output');
      if (r.usage) {
        for (const key of ['input_tokens','cached_input_tokens','output_tokens','reasoning_output_tokens']) {
          assert(Number.isSafeInteger(r.usage[key]) && r.usage[key] >= 0);
        }
        assert(r.usage.cached_input_tokens <= r.usage.input_tokens);
        assert(r.usage.reasoning_output_tokens <= r.usage.output_tokens);
      }
      if (r.valid === false) {
        assert(['execution','format'].includes(r.reason));
        if (r.reason === 'format') {
          assert(r.usage && typeof r.text === 'string');
          assert.throws(() => parse(id, r.text), id + ' invalid retry');
        } else assert.equal(r.text, undefined);
        continue;
      }
      assert(r.valid === true && r.usage && typeof r.text === 'string');
      data[id] = parse(id, r.text);
      break;
    }
  }
  assert.equal(index, trials.length, 'Unmatched attempts');
  return {data, lines, trials};
}

export function loadRun(source, load = read) {
  verifyPlan(load);
  const fixed = JSON.parse(load('inputs.json'));
  if (source) assert.deepEqual(receipts(source), fixed);
  const raw = load('answers.jsonl');
  assert.equal(hash(raw), load('answers.sha256').trim(), 'Response archive');
  return replay(raw.trimEnd().split('\n').map(line => JSON.parse(line)), fixed);
}
