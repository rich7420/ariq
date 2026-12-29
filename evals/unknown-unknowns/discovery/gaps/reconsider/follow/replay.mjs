import assert from 'node:assert/strict';
import {hash, order, read, receipt} from '../study.mjs';
import {coverage} from './coverage.mjs';

const text = name => read('follow/' + name);
for (const list of ['FROZEN.sha256', 'FOCUS.sha256', 'REGISTRATION.sha256']) {
  for (const line of text(list).trimEnd().split('\n')) {
    const [digest, path] = line.split('  ');
    assert.equal(hash(text(path)), digest, path);
  }
}
assert.equal(hash(text('registration.jsonl')), 'cf783453d7d34d049bba0a5998269eda50d0e032d1948d1c8101db585b9f6199');

// The cited passage for the question of interest in each saved answer.
// Interpretations and other qualifications are recorded separately.
const cited = {T400: [478, 492], U400: [478, 491], T495: [478, 492], U495: [478, 491],
  Center: [484, 491], Taps: [281, 283], Registration: [281, 283]};
const replies = JSON.parse(text('prior.json'));
const tail = JSON.parse(read('slices/results.json')).next;

function summary(file, inputs) {
  const rows = text(file).trimEnd().split('\n').map(s => JSON.parse(s));
  const expected = JSON.parse(text(inputs));
  assert.deepEqual(expected, order(expected.slice()));
  assert.deepEqual(rows.map(r => ({id: r.id, ...r.prompt})), expected);
  const records = rows.map(r => {
    assert.deepEqual(receipt(r.text), r.response);
    const prior = replies[r.id.endsWith('495') ? 495 : 400].meta;
    const range = cited[r.id];
    assert(r.text.includes(range.join('–')));
    const visible = coverage(prior, r.call, range);
    if (r.call) {
      assert.deepEqual([r.call.first, r.call.last, r.call.content.bytes], [tail.start, tail.end, tail.contentBytes]);
      assert.deepEqual(r.call.usage, {requestsMade: 1, filesRead: 1, toolCalls: 1, bytesRead: prior.sizeBytes});
    }
    return {id: r.id, read: !!r.call, matchesFinishTail: prior.truncated === !!r.call, ...visible};
  });
  const sum = f => rows.reduce((n, r) => n + f(r), 0);
  return {records, reads: sum(r => Number(!!r.call)), charged: sum(r => r.call?.usage.bytesRead ?? 0),
    promptBytes: sum(r => r.prompt.bytes), finalBytes: sum(r => r.response.bytes),
    input: sum(r => r.usage.input_tokens), cached: sum(r => r.usage.cached_input_tokens),
    output: sum(r => r.usage.output_tokens)};
}

console.log(JSON.stringify({
  originalRequest: summary('answers.jsonl', 'inputs.json'),
  focusedQuestions: summary('focus.jsonl', 'focus-inputs.json'),
  postHoc: summary('registration.jsonl', 'registration-input.json')
}, null, 2));
