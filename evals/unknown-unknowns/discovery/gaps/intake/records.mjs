import assert from 'node:assert/strict';
import {order, coding, read, request, receipt, hash, sources, verifySelection} from './panel.mjs';
import {parseAnswer, parseVotes} from './score.mjs';

export const passes = [14, 15];

export function loadRun(inputs, show = null, load = read) {
  verifySelection();
  const manifest = load('FROZEN.sha256');
  assert.equal(hash(manifest), '0f3ac957858cf991f7406bd9158b9d1de6e47e617e4a0ac3de69d457cd7ab481',
    'Protocol manifest differs from launch digest');
  for (const row of manifest.trimEnd().split('\n')) {
    const [digest, file] = row.split('  ');
    assert.equal(hash(load(file)), digest, file);
  }
  const fixed = JSON.parse(load('inputs.json'));
  const records = name => load(name).trimEnd().split('\n').map(s => JSON.parse(s));
  const trials = records('answers.jsonl');
  const codings = records('votes.jsonl');
  const responses = {}, answers = {}, votes = {}, batches = {};
  const used = [];
  let display;
  function take(rows, id, text, parse) {
    const attempts = rows.filter(r => r.id === id);
    assert(attempts.length === 1 || attempts.length === 2, 'Attempt count for ' + id);
    const locked = fixed.find(r => r.id === id);
    for (const [i, r] of attempts.entries()) {
      used.push(r);
      assert.equal(r.attempt, i + 1);
      assert.equal(typeof r.valid, 'boolean');
      if (i) assert.deepEqual(r.prompt, attempts[0].prompt, id + ' retry prompt');
      if (text) assert.deepEqual(receipt(text), r.prompt, id);
      if (locked) assert.deepEqual({id, ...r.prompt}, locked);
      if (show === id) display = text;
      if (r.text !== undefined) assert.deepEqual(receipt(r.text), r.response, id);
      if (!r.valid) {
        assert(['execution','unexpected events','format'].includes(r.reason));
        if (r.reason === 'format') assert.throws(() => parse(r.text));
        continue;
      }
      assert.equal(i, attempts.length - 1);
      for (const key of ['input_tokens', 'output_tokens', 'cached_input_tokens']) {
        assert(Number.isSafeInteger(r.usage[key]) && r.usage[key] >= 0);
      }
      return parse(r.text);
    }
    assert.equal(attempts.length, 2);
    return null;
  }

  for (const id of order) {
    const text = inputs && request(id, inputs, answers);
    answers[id] = take(trials, id, text, raw => parseAnswer(id, raw));
    assert(answers[id], 'Missing assessment ' + id);
    responses[id] = trials.findIndex(r => r.id === id && r.valid) + 1;
  }

  const masked = inputs ?? Object.fromEntries(sources.map(s => [s.task, {question: ''}]));
  for (const seed of passes) {
    const pass = {};
    for (const [i, b] of coding(masked, answers, seed).entries()) {
      const id = 'C' + seed + '-' + String(i + 1).padStart(2, '0');
      const result = take(codings, id, inputs && b.text, raw => parseVotes(raw, b.aliases, answers));
      const number = codings.findLastIndex(r => r.id === id) + 1;
      for (const [alias, key] of Object.entries(b.aliases)) {
        assert(!Object.hasOwn(pass, key));
        pass[key] = result?.[key] ?? null;
        batches[key] ??= [];
        batches[key].push({number, alias});
      }
    }
    assert.deepEqual(Object.keys(pass).sort(), [...order].sort());
    votes[seed] = pass;
  }
  assert.deepEqual(used, [...trials, ...codings]);
  if (show) assert(display, 'Unknown input id');
  return {trials, codings, responses, answers, votes, batches, display};
}
