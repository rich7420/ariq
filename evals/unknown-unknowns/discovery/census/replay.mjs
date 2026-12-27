import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project} from '../../shortlist/score.mjs';
import {frozen} from '../workflow/grouping.mjs';

const labels = ['direct', 'operation', 'blocked', 'unshown', 'unavailable'];
const agree = values => values.every(x => x === values[0]) ? values[0] : '?';
const any = values => values.includes('yes') ? 'yes' : values.includes('?') ? '?' : 'no';

function value(row, field, pass) {
  const grades = [row.A, row.B].map(g => {
    if (g === 'unavailable') return '?';
    const qualifies = field === 'operation' ? g !== 'unshown' : g === 'direct';
    return qualifies ? 'yes' : 'no';
  });
  return pass === 'checked' ? agree([...grades, row[field]]) : grades[pass === 'A' ? 0 : 1];
}

export function assess(rows, choice, pass) {
  const earlier = new Set([0, 1, 2, choice - 1]);
  if (rows.length !== 15 || !Number.isInteger(choice) || choice < 4 || choice > 15 ||
      !['A', 'B', 'checked'].includes(pass)) throw Error('Invalid list, third choice or pass');
  for (const row of rows) {
    if (![row.A, row.B].every(g => labels.includes(g)) ||
        ![row.direct, row.operation].every(v => ['yes', 'no', '?'].includes(v)) ||
        (row.A === 'unavailable') !== (row.B === 'unavailable') ||
        (row.A === 'unavailable' && (row.direct !== '?' || row.operation !== '?')) ||
        (row.operation === 'no' && row.direct !== 'no') ||
        (row.direct === 'yes' && row.operation !== 'yes')) throw Error('Invalid assessment');
  }
  const initial = any(rows.slice(0, 2).map(r => value(r, 'operation', pass)));
  const direct = rows.map(r => value(r, 'direct', pass));
  const priorHit = any([...earlier].map(i => direct[i]));
  const other = any(direct.filter((_, i) => !earlier.has(i)));
  const miss = initial === 'no' || priorHit === 'yes' || other === 'no' ? 'no'
    : [initial, priorHit, other].includes('?') ? '?' : 'yes';
  const ranks = label => direct.flatMap((v, i) => i >= 2 && v === label ? [i + 1] : []);
  const hits = ranks('yes'), unknown = ranks('?');
  return {initial, priorHit, other, miss, hits, unknown, ceiling: any(direct.slice(2)),
    uniformNumerators: [hits.length, hits.length + unknown.length]};
}

export function replay(tasks, old, standard, records) {
  const prior = {...old.grades, ...standard.grades};
  const gaps = [], results = [], remaining = new Set(Object.keys(records));
  const {cases, excluded} = frozen(tasks, old);
  if (excluded.length || cases.length !== 20) throw Error('Expected all twenty earlier questions');
  for (const {id, pages} of cases) {
    const shown = [...project(pages, 'standard').shown];
    const keys = shown.map(n => id + '/' + n);
    const pair = keys.slice(0, 2).map(k => prior[k]);
    if (![0, 1].every(i => pair.some(p => ['operation', 'blocked'].includes(p[i])) &&
        pair.every(p => !['direct', 'unavailable'].includes(p[i])))) continue;
    gaps.push(id);
    const choice = shown.indexOf(standard.choices[id]) + 1;
    const earlier = [0, 1, 2, choice - 1].map(i => prior[keys[i]]);
    if (earlier.some(pair => pair?.every(g => g === 'direct'))) continue;
    if (earlier.some(pair => !pair || pair.some(g => ['direct', 'unavailable'].includes(g))))
      throw Error('Unresolved original quartet');
    const rows = keys.map((k, i) => {
      if (!remaining.delete(k)) throw Error('Missing or repeated assessment for ' + k);
      if (records[k].rank !== i + 1) throw Error('Mismatched rank for ' + k);
      return records[k];
    });
    results.push({id, choice, nonempty: pages.every(p => p.candidates.length > 0),
      A: assess(rows, choice, 'A'), B: assess(rows, choice, 'B'), checked: assess(rows, choice, 'checked')});
  }
  if (gaps.length !== 6 || results.length !== 4 || remaining.size) throw Error('Unexpected sample');
  return {gaps, results};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = path => JSON.parse(readFileSync(new URL(path + '.json', import.meta.url), 'utf8'));
  const old = name => load('../workflow/' + name);
  console.log(JSON.stringify(replay(old('queries'), old('outcomes'), old('standard'), load('reads')), null, 2));
}
