import assert from 'node:assert/strict';
import test from 'node:test';
import {byName, cases, compatible, decision, inputs, prompt, reference, visible, worlds} from './cases.mjs';

test('two complete programs with the same literals can give opposite content', () => {
  const runs = worlds();
  assert.equal(runs.length, 8);
  assert.equal(new Set(runs.map(w => JSON.stringify(w.args))).size, 8);
  const [first, , swapped] = cases;
  assert.deepEqual(first.args.toSorted(), swapped.args.toSorted());
  assert.equal(reference(compatible(first.args, runs)), 'SS');
  assert.equal(reference(compatible(swapped.args, runs)), 'XS');
  assert.equal(visible(first.args), visible(swapped.args));
  assert.equal(decision('XS'), 'no');
  assert.equal(decision('UX'), 'no');
  assert.equal(decision('SU'), 'open');
});

test('all consistent calls give exactly the same visible input for each mask', () => {
  const runs = worlds();
  assert.equal(new Set(inputs().map(r => r.sha256)).size, 12);
  for (const {args} of cases) {
    const set = compatible(args, runs);
    assert.equal(set.length, 2 ** args.filter(v => v === null).length);
    for (const w of set) {
      const masked = w.args.map((v, i) => args[i] === null ? null : v);
      assert.equal(prompt(masked), prompt(args));
    }
    assert.equal(byName(args).pair, reference(set));
  }
});

test('a hidden source can leave one field settled, and a hidden value can be immaterial', () => {
  const runs = worlds();
  const pairs = cases.map(c => reference(compatible(c.args, runs)));
  assert.deepEqual(pairs, ['SS', 'XX', 'XS', 'SX', 'US', 'UX', 'UU', 'UU', 'SU', 'XU', 'SS', 'XX']);
  assert.deepEqual(cases.map(c => byName(c.args).ask), [
    'stop', 'stop', 'stop', 'stop', 'a.js', 'b.js', 'source', 'source', 'source', 'source', 'stop', 'stop'
  ]);
});
