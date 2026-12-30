import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {recount} from './replay.mjs';

const raw = readFileSync(new URL('rows.tsv', import.meta.url), 'utf8');

test('the requested page and offset-only queries are scored separately', () => {
  const [hsql, mysql] = recount(raw);
  for (const db of [hsql, mysql]) assert.deepEqual(db.primary, [23, 24, 25]);
  assert.equal(hsql.exact, 28);
  assert.equal(mysql.exact, 22);
  assert.deepEqual(mysql.errors.map(e => e.offset), [0, 1, 22, 64, 65, 66]);
  assert(mysql.errors.every(e => e.limit === null && e.state === '42000' && e.code === '1064'));
});

test('matching row counts cannot conceal reordered IDs in both methods', () => {
  const edited = raw.replaceAll('\t[23, 24, 25]\t', '\t[24, 23, 25]\t');
  assert.throws(() => recount(edited), /hsql\/3\/22/);
});

test('a duplicate or a mapper and JDBC disagreement cannot supply a pair', () => {
  assert.throws(() => recount(raw + raw.split('\n')[1] + '\n'), /duplicate/);
  assert.throws(() => recount(raw.replace('42000\t1064', '08001\t0')), /mysql\/null\/0/);
});
