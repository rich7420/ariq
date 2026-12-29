import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const sha = body => createHash('sha256').update(body).digest('hex');
assert.equal(sha(read('RECHECK-PLAN.md')), 'b63ff02d5e06c9dacf109cf770d56d7a4b198c88be1c45c745762cfe831c7f78');
assert.equal(sha(read('recheck.json')), 'ead5f53468e8f46de92487f47802be99c6c101967ce5ac2921fcd6cdb099773e');
assert.equal(sha(read('outcomes.json')), 'b7aedcf759795dfd454fadef58a80717f67d84f2ba1e486b7367aae3bbe9ab5b');
const {grades} = JSON.parse(read('outcomes.json'));
const pairs = Object.entries(grades);
const both = grade => pairs.filter(([,v]) => v.length === 2 && v.every(g => g === grade));
const rows = JSON.parse(read('recheck.json'));
const discovery = '31208/alpotap/lead-extractor---batch-llm';
const remaining = both('blocked').map(([key]) => key).filter(key => key !== discovery);
assert.deepEqual(grades[discovery], ['blocked', 'blocked']);
assert.deepEqual(remaining.map(key => key.split('/').slice(1).join('/')).sort(), rows.map(r => r.repo).sort());

let bytes = 0;
for (const row of rows) {
  const line = read('DOCUMENTS.md').split('\n').find(l => l.startsWith('| ' + row.id + ' |'));
  assert(line.includes(row.repo + '/blob/' + row.rev + '/'));
  assert.equal(row.files.length, 3);
  let end = 0;
  for (const [i, f] of row.files.entries()) {
    assert.equal(f.index, i + 1);
    assert(f.bytes <= 262144 && f.why && Date.parse(f.start) >= end);
    end = Date.parse(f.end);
    assert(end >= Date.parse(f.start));
    if (process.argv[2]) {
      const raw = readFileSync(join(process.argv[2], row.id, f.path));
      assert.equal(raw.length, f.bytes);
      assert.equal(sha(raw), f.sha256, f.path);
    }
    bytes += f.bytes;
  }
}
console.log({pairs: pairs.length, unavailable: both('unavailable').length,
  blocked: both('blocked').length, remaining: remaining.length,
  questions: new Set(remaining.map(key => key.split('/')[0])).size,
  listings: rows.reduce((n,r) => n + r.treeBytes, 0), bytes, filesChecked: !!process.argv[2]});
