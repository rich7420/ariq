import assert from 'node:assert/strict';
import {test} from 'node:test';
import {answer, bundles, choice, cohort, cue, excerpt, features, menu, outcome, rank, read, select} from './study.mjs';

const paths = ['z/foo.txt', 'a/MySQLDriver.cpp', 'x/script.js'].map(path => ({path, size: 10}));
const task = {repo: 'test/editor', question: 'A MySQLDriver script', doc: 'See FOO.txt', paths};

test('include every original disagreement and no later extension', () => {
  assert.deepEqual(cohort().map(c => [c.id, c.question]), [['V081', 32019], ['V083', 19706], ['V086', 85153]]);
});

test('filter the full tree and exclude links, art, the supplied file and oversize entries', () => {
  const file = {size: 1, type: 'blob', mode: '100644', path: 'a'};
  const tree = [{}, {path: 'README'}, {mode: '120000'}, {size: 0}, {path: 'a.JPG'},
    {path: 'run', mode: '100755', size: 1048576}, {size: 1048577}].map(p => ({...file, ...p}));
  assert.throws(() => menu({tree, truncated: true}, 'README'));
  assert.deepEqual(menu({tree, truncated: false}, 'README'), [{path: 'a', size: 1}, {path: 'run', size: 1048576}]);
});

test('identical menus, only one extra sentence, and canonical answer input with no selector notes', () => {
  const direct = select(task, false);
  assert.equal(select(task, true).replace(cue + '\n', ''), direct);
  assert(!direct.includes(cue));
  assert(!direct.includes('reference.tsv'));
  assert.equal(answer(task, {b: 'B', a: 'A'}), answer(task, {a: 'A', b: 'B'}));
  assert(!answer(task, {}).includes('MySQLDriver.cpp'));
});

test('word ranking counts whole names and parts once, and resolves ties by path', () => {
  const f = features(task);
  const ranked = rank(paths, f);
  assert.deepEqual(ranked[0].matches, ['driver', 'mysqldriver', 'sql']);
  assert.equal(ranked.at(-1).mentioned, true);
  assert.deepEqual(rank(paths, {terms: [], mentions: []}).map(r => r.path), paths.map(r => r.path).sort());
});

test('charge complete lines in bytes and keep exact EOF', () => {
  assert.equal(excerpt(Buffer.from('a'.repeat(16384))).length, 16384);
  assert.equal(excerpt(Buffer.from('a'.repeat(16385))), '');
  assert.equal(excerpt(Buffer.from('one\n' + '藍'.repeat(6000))), 'one\n');
  assert.equal(excerpt(Buffer.from('a'.repeat(16383) + '\nb')).length, 16384);
});

test('reject excess, duplicate, unexplained and off-menu choices, and share identical packets', () => {
  const rows = paths.map(({path}) => ({path, reason: 'inspect this'}));
  for (const bad of [rows, [rows[0], rows[0]], [{path: 'z/foo.txt'}], [{path: 'none', reason: 'why'}]]) {
    assert.throws(() => choice(JSON.stringify(bad), paths));
  }
  const groups = bundles({id: 'v', features: features(task)}, paths,
    [{id: 'v-D', text: '[]'}, {id: 'v-R', text: JSON.stringify(rows.slice(1).reverse())}]);
  assert.deepEqual(groups.map(g => g.arms), [['README', 'Direct'], ['Words', 'Reconsider']]);
});

function earlier(id) {
  return Object.fromEntries(read('../intake/reference.tsv').split('\n').filter(r => r.startsWith(id + '\t'))
    .map(r => r.split('\t')).map(([, key,, value]) => [key, value[0]]));
}

test('T08 retains the four-player conflict even with support for both adapters', () => {
  const start = earlier('T08');
  assert.equal(outcome(start, {devices: 'S'}).decision, 'conflict');
  assert.throws(() => outcome(start, {players: 'S'}));
  assert.throws(() => outcome(start, {first: 'S'}));
});

test('T13 leaves multiple joins and dates open after three new supported checks', () => {
  const start = earlier('T13');
  assert.deepEqual(outcome(start, {mysql: 'S', jdbc: 'S', offset: 'S'}),
    {newChecks: 3, open: 2, decision: 'incomplete'});
  assert.equal(outcome(start, {offset: 'X'}).decision, 'conflict');
  assert.equal(outcome(start, {}).newChecks, 0);
  assert.throws(() => outcome(start, {unlisted: 'S'}));
});
