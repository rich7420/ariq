// Post-hoc coverage check on the limited finish replies only.
import {createInterface} from 'node:readline';
import assert from 'node:assert/strict';

const seen = new Set();
let conflicts = 0, oneOrMore = 0, both = 0, histories = 0;
for await (const line of createInterface({input: process.stdin})) {
  const {seed, index, variant, step, result} = JSON.parse(line);
  if (variant !== 'limited' || step !== 'finish') continue;
  const key = seed + '/' + index;
  assert(!seen.has(key) && result.status === 'finished');
  seen.add(key);
  const shown = new Set(result.evidence.map(row => row.id));
  const before = both;
  for (const check of result.requirements) {
    if (check.state !== 'conflicting') continue;
    conflicts++;
    const missing = [check.supports, check.rulesOut].filter(ids => ids.every(id => !shown.has(id)));
    if (missing.length) oneOrMore++;
    if (missing.length === 2) both++;
  }
  if (both > before) histories++;
}
assert(seen.size);
console.log({limited: seen.size, conflicts, oneOrMore, both, histories});
