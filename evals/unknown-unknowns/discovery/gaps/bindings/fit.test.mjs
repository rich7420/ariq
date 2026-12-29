import test from 'node:test';
import assert from 'node:assert/strict';
import {cases, compatible, decision, reference, worlds} from './cases.mjs';
import {enumerate, fit} from './fit.mjs';

test('two individually unknown checks can rule out joint fit', () => {
  const all = worlds();
  const possibilities = id => compatible(cases.find(c => c.id === id).args, all);
  const together = possibilities('B07');
  const apart = possibilities('B08');
  assert.equal(reference(together), 'UU');
  assert.equal(reference(apart), 'UU');
  assert.equal(decision('UU'), 'open');
  assert.equal(fit(together), 'open');
  assert.equal(fit(apart), 'no');
});

test('the required name and its own value suffice on every mask', () => {
  const rows = enumerate(worlds());
  assert.equal(new Set(rows.map(r => JSON.stringify(r.args))).size, 27);
  for (const row of rows) {
    const [left, right, source] = row.args;
    assert.equal(row.joint, row.direct);
    const needs = row.joint === 'open' ? Number(left === null) + Number(source === null) : 0;
    assert.equal(row.fitDepth, needs);
    const questions = source === null ? 1 + Number(left === null || right === null)
      : Number((source === 'a.js' ? left : right) === null);
    assert.equal(row.pairDepth, questions);
  }
});
