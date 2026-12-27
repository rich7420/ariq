import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {allocate} from './allocation.mjs';
import {frozen, summarize} from './grouping.mjs';
import {score} from './replay.mjs';

export function metadata(tasks, input, predictions, pass = 0) {
  const {cases, excluded} = frozen(tasks, input);
  if (excluded.length) throw Error('Expected complete StopPick choices');
  const {ranks} = summarize(cases);
  const forecasts = {...input.forecasts};
  const unused = new Set(Object.keys(predictions));
  for (const {id} of tasks) {
    if (!ranks[id] || !forecasts[id]) throw Error('Missing original rank or forecast');
    const p = predictions[id];
    if (!unused.delete(String(id)) || (p !== null && (!Number.isInteger(p) || p < 0 || p > 100)))
      throw Error('Expected prediction or null for ' + id);
    if (p === null) forecasts[id] = null;
  }
  if (unused.size) throw Error('Unexpected prediction');
  const base = allocate(score(tasks, input, pass), forecasts);
  const {n, k, invalid} = base;
  const rows = base.tasks.map(({id, weights, gain}) => ({
    id, gain, rank: ranks[id], weights: {joint: weights.joint, uniform: weights.uniform},
    priority: {rank: -ranks[id], metadata: predictions[id], marked: predictions[id] + (forecasts[id][0].includes('Y') ? 0 : 101)},
  }));
  for (const row of rows) {
    for (const [method, value] of Object.entries(row.priority)) {
      const above = rows.filter(r => r.priority[method] > value).length;
      const tied = rows.filter(r => r.priority[method] === value).length;
      row.weights[method] = Math.min(1, Math.max(0, k - above) / tied);
    }
  }
  const bounds = (method, compare) => [0, 1].map(side => rows.reduce((sum, {weights, gain}) => {
    const delta = weights[method] - (compare ? weights.joint : 0);
    return sum + delta * gain[delta < 0 ? 1 - side : side];
  }, 0));
  const gains = {joint: base.gains.joint}, minusJoint = {};
  for (const method of ['metadata', 'rank', 'uniform', 'marked']) {
    gains[method] = bounds(method, false);
    minusJoint[method] = bounds(method, true);
  }
  return {n, k, invalid, gains, minusJoint, rows};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  const result = metadata(load('queries'), load('outcomes'), load('relevance'), process.argv.includes('--second') ? 1 : 0);
  console.log(JSON.stringify(result, null, 2));
}
