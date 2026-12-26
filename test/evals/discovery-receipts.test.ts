import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {menu} from '../../evals/unknown-unknowns/discovery/pages.mjs';
// @ts-expect-error offline JavaScript replay
import {auditReceipts} from '../../evals/unknown-unknowns/discovery/receipts.mjs';

function row(id: number, items: Record<string, string[]>) {
  const pages = Object.fromEntries(menu.map((k: string) => [k, {
    query: k, candidates: (items[k] ?? []).map(name => ({name})),
  }]));
  return {id, pages, want: new Set(['org/target'])};
}

it('keeps eight positions, distinguishes previous hits and counts R2 after a productive A3 miss', () => {
  const report = auditReceipts([
    row(1, {A1: ['one/a'], A2: ['two/b'], A3: [...Array(8).fill('other/c'), 'org/target'], R2: ['ORG/Target']}),
    row(2, {A1: ['one/a'], A2: ['org/target'], A3: ['new/d'], R2: []}),
    row(3, {A1: ['one/a'], A2: [], A3: ['org/target']}),
  ]);
  expect(report).toMatchObject({
    eligible: 2, rejected: [], leadsOnly: 2,
    observations: {
      A3: {gain: {n: 2, added: 2, previous: 1, first: 0, absent: 1}},
      R2: {gain: {n: 1, first: 1}, dry: {n: 1, previous: 1}},
    },
    afterMiss: {gain: {misses: 1, anyRemaining: 1, validR2: 1, firstOnR2: 1}},
  });
});

it('retains the A3 miss on rejection and keeps a later oracle hit separate from the R2 outcome', () => {
  const report = auditReceipts([
    row(1, {A1: ['one/a'], A2: ['ONE/a'], A3: ['one/a'], R2: ['one/a'], R5: ['org/target']}),
    row(2, {A1: ['one/a'], A2: ['two/b'], A3: ['one/a'], R2: ['bad/url?query']}),
  ]);
  expect(report).toMatchObject({
    rejected: [{id: 2, step: 'R2', status: 'rejected', code: 'invalid_source_or_missing_locator'}],
    leadsOnly: 1, observations: {A3: {dry: {n: 2, hints: 1}}, R2: {dry: {n: 1}}},
    afterMiss: {
      dry: {misses: 1, validR2: 0, firstOnR2: 0},
      dryWithHint: {misses: 1, anyRemaining: 1, validR2: 1, firstOnR2: 0},
    },
  });
});
