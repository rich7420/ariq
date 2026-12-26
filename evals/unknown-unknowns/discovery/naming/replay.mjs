import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project} from '../../shortlist/score.mjs';
import {loadCases, mixed, noSlug} from '../pages.mjs';

const hash = text => createHash('sha256').update(text.toLowerCase()).digest('hex');
const arms = ['title', 'both', 'list'];
const controls = ['orchard-demo/blue-basket', 'pallets/flask', 'facebook/react'];
const sum = values => values.reduce((a, b) => a + b, 0);

export function measure(trials, names, want, shown) {
  if (trials.length !== 10) throw Error('Expected ten attempts');
  const targets = [...want].map(hash);
  const components = [...want].map(s => hash(s.split('/')[1]));
  const positions = shown.map(hash);
  const counts = {hits: 0, hitOutside: 0, wrongOwner: 0, listed: 0, first: 0, outside: 0,
    invalid: 0, capped: 0, none: 0, error: 0, inputs: 0, outputs: 0};
  for (const [choice, input, output] of trials) {
    if (!(Number.isInteger(input) && input > 0 || input === null && choice === 'error') ||
        !Number.isInteger(output) || output < 0 || output > 32) throw Error('Invalid token counts');
    counts.inputs += input ?? 0;
    counts.outputs += output;
    if (['invalid', 'capped', 'none', 'error'].includes(choice)) {
      counts[choice]++;
      continue;
    }
    if (!Number.isInteger(choice) || !names[choice]) throw Error('Unknown response index');
    const [name, component] = names[choice];
    const rank = positions.indexOf(name);
    counts[rank === -1 ? 'outside' : 'listed']++;
    if (rank === 0) counts.first++;
    if (targets.includes(name)) {
      counts.hits++;
      if (rank === -1) counts.hitOutside++;
    } else if (components.includes(component)) counts.wrongOwner++;
  }
  return counts;
}

function summarize(rows) {
  const n = rows.length;
  if (!n) return {n};
  const result = {n};
  for (const arm of arms) {
    const total = Object.fromEntries(Object.keys(rows[0][arm]).map(k => [k, sum(rows.map(r => r[arm][k]))]));
    const cases = rows.filter(r => r[arm].hits).map(r => r.id);
    result[arm] = {total, oneDraw: total.hits / (10 * n), any: cases};
  }
  for (const a of ['title', 'list']) {
    const changed = rows.filter(r => r.both.hits !== r[a].hits);
    result[a + 'ToBoth'] = {
      added: changed.filter(r => !r[a].hits).map(r => r.id),
      lost: changed.filter(r => !r.both.hits).map(r => r.id),
      improved: changed.filter(r => r.both.hits > r[a].hits).length,
      worsened: changed.filter(r => r.both.hits < r[a].hits).length,
    };
  }
  for (const key of ['first', 'uniform', 'overlap']) result[key] = sum(rows.map(r => r[key])) / n;
  return result;
}

export function score(cases, {rows, names}) {
  const index = new Map(rows.map(r => [r.id, r]));
  if (rows.length !== cases.length + controls.length || rows.length !== index.size) throw Error('Unexpected records');
  const complete = [], failed = [];
  for (const {id, pages, want} of cases) {
    const row = index.get(id);
    const shown = [...project(mixed.slice(0, 3).map(key => pages[key]), 'standard').shown];
    if (row?.order !== hash(shown.join('\n'))) throw Error('Candidate order changed for ' + id);
    if (row.overlap.length !== shown.length || !row.overlap.every(x => Number.isInteger(x) && x >= 0))
      throw Error('Invalid overlap scores');
    const top = Math.max(...row.overlap);
    const tied = shown.filter((_, i) => row.overlap[i] === top);
    const fraction = xs => xs.filter(name => want.has(name)).length / xs.length;
    const stats = Object.fromEntries(arms.map(a => [a, measure(row[a], names, want, shown)]));
    const record = {id, ...stats, first: fraction(shown.slice(0, 1)), uniform: fraction(shown), overlap: fraction(tied)};
    (arms.some(a => stats[a].error) ? failed : complete).push(record);
  }
  return {
    controls: controls.map((name, i) => measure(index.get(i + 60).control, names, new Set([name]), [])),
    all: summarize(complete), visible: summarize(complete.filter(r => r.uniform > 0)),
    withoutSlug: summarize(complete.filter(noSlug)), failed, complete,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const sample = JSON.parse(readFileSync(new URL('samples.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(score(loadCases().rows, sample), null, 2));
}
