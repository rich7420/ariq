import assert from 'node:assert/strict';
import {hash, receipt} from '../../intake/panel.mjs';
import {files, order, read, restore, windows} from './windows.mjs';

const args = process.argv.slice(2);
assert(!args.length || (args[0] === '--sources' && args.length <= 2 && (!args[1] || order.includes(args[1]))));
const manifest = read('FROZEN.sha256');
assert.equal(hash(manifest), '2de85ef4534193abfbee9260a425240373f46a1aa4265dbc11501f0a1295d422');
for (const row of manifest.trimEnd().split('\n')) {
  const [digest, path] = row.split('  ');
  assert.equal(hash(read(path)), digest, path);
}
const fixed = JSON.parse(read('inputs.json'));
const raw = read('readings.jsonl');
assert.equal(hash(raw), 'f80ac609f6f604a012a230666e863c64d5ca38abeac771a7ec2e405ff2eeb226');
const trials = raw.trimEnd().split('\n').map(r => JSON.parse(r));
assert.deepEqual(trials.map(r => ({id:r.id,...r.prompt})), fixed);
assert.deepEqual(trials.map(r => r.id), order);
const inputs = args.length ? await restore() : null;

const needed = {C:['C140','C144','C146'], A:['A76','A143']};
for (const {id,text,response,prompt,usage} of trials) {
  assert.deepEqual(receipt(text), response);
  if (inputs) assert.deepEqual(receipt(inputs[id]), prompt);
  const {row, checks} = JSON.parse(text);
  const active = windows[id];
  assert.equal(row.state, id === 'both' ? 'S' : 'U');
  assert(id === 'both' ? row.next === null : typeof row.next === 'string' && row.next.trim());
  assert.equal(checks.state, 'X');
  for (const label of active.flatMap(key => needed[key])) assert(row.lines.includes(label));
  for (const label of ['F99','F106','O25']) assert(checks.lines.includes(label));
  const citations = [...row.lines, ...checks.lines];
  if (inputs) {
    const shown = new Set(inputs[id].split('\n').map(line => line.split(' ')[0]));
    assert(citations.every(label => shown.has(label)));
    for (const f of files.filter(f => f.additional)) {
      assert.equal(shown.has(f.label + f.additional.split('-')[0]), active.includes(f.label));
    }
  }
  if (!args[1]) console.log(id, row.state, checks.state, usage.input_tokens, usage.output_tokens, row.next);
}
if (args[1]) process.stdout.write(inputs[args[1]]);
