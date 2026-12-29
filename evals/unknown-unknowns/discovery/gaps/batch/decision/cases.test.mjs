import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {cases, compatible, direct, inputs, prompt, reference} from './cases.mjs';

const rows = readFileSync(new URL('../cases.jsonl', import.meta.url), 'utf8')
  .trimEnd().split('\n').map(line => JSON.parse(line));

test('only the question differs within each pair', () => {
  assert.equal(new Set(inputs().map(item => item.sha256)).size, 8);
  for (let i = 0; i < 8; i += 2) {
    const [a, b] = cases.slice(i, i + 2).map(c => prompt(c.args).split('\n'));
    assert.deepEqual(a.filter((line, j) => line !== b[j]), ['Do both text files contain their respective bodies?']);
    assert.equal(b[5], 'Which text files lack their respective bodies? I need the complete list.');
  }
});

test('matches every compatible row and collapses repeated inputs', () => {
  const starts = [[33, 41], [1, 9], [1], [9]];
  for (const [i, {args}] of cases.entries()) {
    const samples = starts[Math.floor(i / 2)];
    const lines = compatible(args);
    assert.deepEqual(lines, samples.flatMap(n => Array.from({length: 8}, (_, j) => n + j)));
    assert.equal(new Set(lines.map(n => JSON.stringify(rows[n - 1].text))).size, samples.length);
    for (const n of lines) {
      const texts = rows[n - 1].text.slice(0, args.texts.length);
      assert.equal(prompt({...args, texts}), prompt(args));
    }
  }
});

test('the direct rule and executed outputs match the planned judgments', () => {
  const expected = ['no', 'open', 'open', 'open', 'yes', 'none', 'no', 'B'];
  for (const {args} of cases) assert.equal(reference(args), direct(args));
  assert.deepEqual(cases.map(c => reference(c.args)), expected);
});
