import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {score} from './replay.mjs';

const policies = ['joint', 'gap', 'binary', 'uniform'];

export function allocate({rows, excluded}, forecasts) {
  const remaining = new Set(Object.keys(forecasts));
  const included = [], ineligible = [...excluded], invalid = [];
  for (const {id, first, reads, firstStatus, grades} of rows) {
    if (first.length !== 2 || reads.stopPick?.length !== 3) {
      ineligible.push(id);
      continue;
    }
    const prediction = forecasts[id];
    if (!remaining.delete(String(id)) || prediction === null) {
      invalid.push(id);
      continue;
    }
    if (!Array.isArray(prediction) || prediction.length !== 3) throw Error('Invalid forecast');
    const [marks, gap, joint] = prediction;
    if (typeof marks !== 'string' || !/^[YN?]{2}$/.test(marks) ||
        first.some((name, i) => (marks[i] === '?') !== (grades[name] === 'unavailable')) ||
        !Number.isInteger(gap) || !Number.isInteger(joint) || joint < 0 || joint > gap || gap > 100)
      throw Error('Invalid forecast for ' + id);
    const third = grades[reads.stopPick[2]];
    const certain = firstStatus.direct === 'no' && third === 'direct';
    const possible = firstStatus.direct !== 'yes' && (third === 'direct' || third === 'unavailable');
    included.push({id, initial: firstStatus, gain: [Number(certain), Number(possible)],
      priority: {joint, gap, binary: Number(!marks.includes('Y')), uniform: 0}});
  }
  if (remaining.size) throw Error('Forecast on unknown or ineligible task');
  const n = included.length, k = Math.floor(n / 3);
  const tasks = included.map(row => {
    const weights = {};
    for (const key of policies) {
      const above = included.filter(r => r.priority[key] > row.priority[key]).length;
      const tied = included.filter(r => r.priority[key] === row.priority[key]).length;
      weights[key] = Math.min(1, Math.max(0, k - above) / tied);
    }
    return {id: row.id, initial: row.initial, gain: row.gain, weights};
  });
  // A missing read has the same outcome in both allocations. Subtract weights before taking bounds.
  const bounds = weight => [0, 1].map(side => tasks.reduce((sum, {weights, gain}) => {
    const w = weight(weights);
    return sum + w * gain[w < 0 ? 1 - side : side];
  }, 0));
  const gains = {}, jointMinus = {};
  for (const key of policies) {
    gains[key] = bounds(w => w[key]);
    if (key !== 'joint') jointMinus[key] = bounds(w => w.joint - w[key]);
  }
  const ceiling = bounds(() => 1).map(count => Math.min(count, k));
  return {n, k, ineligible, invalid, gains, jointMinus, ceiling, tasks};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  const input = load('outcomes');
  const report = score(load('queries'), input, process.argv.includes('--second') ? 1 : 0);
  console.log(JSON.stringify(allocate(report, input.forecasts), null, 2));
}
