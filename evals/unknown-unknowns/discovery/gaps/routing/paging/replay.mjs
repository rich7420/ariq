import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash, receipt} from '../../intake/panel.mjs';

const text = name => readFileSync(new URL(name, import.meta.url), 'utf8');

export function recount(tsv) {
  const [header, ...lines] = tsv.trimEnd().split('\n');
  assert.equal(header, 'engine\tlimit\toffset\tmethod\tsql\tvalues\tids\tstate\tcode');
  const rows = new Map();
  for (const line of lines) {
    const cells = line.split('\t');
    assert.equal(cells.length, 9);
    const key = cells.slice(0, 4).join('/');
    assert(!rows.has(key), 'duplicate ' + key);
    rows.set(key, cells.slice(4));
  }
  const ids = Array.from({length: 65}, (_, i) => i + 1);
  const results = [];
  for (const engine of ['hsql', 'mysql']) {
    const counts = {engine, pairs: 0, exact: 0, errors: [], primary: null};
    for (const limit of [null, 1, 3, 66]) {
      for (const offset of [null, 0, 1, 22, 64, 65, 66]) {
        const key = engine + '/' + limit + '/' + offset;
        const mapper = rows.get(key + '/mapper');
        assert(mapper, 'missing ' + key);
        assert.deepEqual(mapper, rows.get(key + '/jdbc'), key);
        const [sql, values, data, state, code] = mapper;
        assert.deepEqual(JSON.parse(values), [limit, offset].filter(n => n !== null));
        assert.equal(sql.split('?').length - 1, JSON.parse(values).length);
        counts.pairs++;
        if (state !== 'OK') {
          assert.equal(data, '-');
          counts.errors.push({limit, offset, sql, state, code});
          continue;
        }
        assert.equal(code, '0');
        const first = offset ?? 0;
        const actual = JSON.parse(data);
        assert.deepEqual(actual, ids.slice(first, first + (limit ?? ids.length)), key);
        counts.exact++;
        if (limit === 3 && offset === 22) counts.primary = actual;
      }
    }
    results.push(counts);
  }
  assert.equal(rows.size, 112);
  return results;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const plan = text('FROZEN.sha256');
  assert.equal(hash(plan), 'c5bfd698f64c9d81584a4bf962ea3a791c0aa6d46d979dc2615dd88b2bef9b9b');
  for (const row of plan.trimEnd().split('\n')) {
    const [sha, path] = row.split('  ');
    assert.equal(hash(text(path)), sha, path);
  }
  assert.equal(hash(text('answer.json')), 'c3733c48f194265bf961843de5c51d8e0ca0ff2f9c23f715a65c174bb25bcefd');
  const answer = JSON.parse(text('answer.json'));
  assert.deepEqual(answer.prompt, JSON.parse(text('inputs.json')).request);
  assert.deepEqual(receipt(answer.text), answer.response);
  const data = text('rows.tsv');
  assert.equal(hash(data), 'cb1e402de41a6ad95f5e337aa66f892c110c59e8aa638b80b7383300b232df98');
  console.log(JSON.stringify(recount(data), null, 2));
}
