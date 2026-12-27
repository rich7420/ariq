import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project} from '../../shortlist/score.mjs';
import {difference} from '../third/replay.mjs';
import {frozen} from './grouping.mjs';
import {score} from './replay.mjs';

const comparison = () => ({wins: [], losses: [], ties: [], unknown: [], net: [0, 0]});
const report = () => ({counts: {yes: 0, no: 0, unknown: 0}, stop: comparison(), stopPick: comparison()});

function compare(result, row, choice, grades, positive) {
  const binary = Object.fromEntries(Object.entries(grades).map(([name, grade]) =>
    [name, grade === 'unavailable' ? grade : positive.includes(grade) ? 'full' : 'unshown']));
  const reads = [...row.first, choice];
  const [low, high] = difference([], reads, binary);
  const status = low === 1 ? 'yes' : high === 0 ? 'no' : 'unknown';
  result.counts[status]++;
  for (const method of ['stop', 'stopPick']) {
    const pair = result[method];
    const [lo, hi] = difference(row.reads[method], reads, binary);
    pair.net[0] += lo;
    pair.net[1] += hi;
    const bucket = lo !== hi ? pair.unknown : lo > 0 ? pair.wins : lo < 0 ? pair.losses : pair.ties;
    bucket.push(row.id);
  }
  return status;
}

export function standard(tasks, input, supplement, pass = 0) {
  const primary = score(tasks, input, pass);
  const {cases, excluded} = frozen(tasks, input);
  if (excluded.length || cases.length !== tasks.length) throw Error('Expected complete StopPick choices');
  const choices = new Map(Object.entries(supplement.choices));
  const extra = new Map(Object.entries(supplement.grades));
  const direct = report(), operation = report(), rows = [];
  for (const [index, {id, pages}] of cases.entries()) {
    const row = primary.rows[index];
    const {shown, union} = project(pages, 'standard');
    const names = [...shown];
    const full = row.reads.stopPick[2];
    const choice = choices.get(String(id));
    if (!choices.delete(String(id))) throw Error('Missing displayed choice');
    if (shown.size === union.size && choice !== full) throw Error('Must reuse identical menu');
    if (choice === null) {
      excluded.push(id);
      continue;
    }
    if (!shown.has(choice) || row.first.includes(choice)) throw Error('Expected an unread displayed name');

    const grades = {...row.grades};
    if (!Object.hasOwn(grades, choice)) {
      const key = id + '/' + choice, pair = extra.get(key);
      const levels = ['direct', 'operation', 'blocked', 'unshown', 'unavailable'];
      if (!extra.delete(key) || !Array.isArray(pair) || pair.length !== 2 || !pair.every(g => levels.includes(g))
          || (pair.includes('unavailable') && pair[0] !== pair[1])) throw Error('Missing or invalid grade pair');
      grades[choice] = pair[pass];
    }
    rows.push({id, choice, rank: names.indexOf(choice) + 1, grade: grades[choice], initial: row.firstStatus,
      fullVisible: shown.has(full), same: choice === full, reusedMenu: shown.size === union.size,
      direct: compare(direct, row, choice, grades, ['direct']),
      operation: compare(operation, row, choice, grades, ['direct', 'operation', 'blocked'])});
  }
  if (extra.size || choices.size) throw Error('Unused supplemental records');
  return {excluded, direct, operation, rows};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(standard(load('queries'), load('outcomes'), load('standard'),
    process.argv.includes('--second') ? 1 : 0), null, 2));
}
