import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project} from '../shortlist/score.mjs';
import {loadCases, mixed, names, ordinary} from './pages.mjs';

export const questions = [69967, 83663, 51303, 32246, 65090, 25381, 85421, 79294];

export function selectReads(pages) {
  const topTwo = keys => [...project(keys.map(k => pages[k]), 'standard').shown].slice(0, 2);
  const A = topTwo(ordinary);
  const seen = new Set(ordinary.flatMap(k => names(pages[k])));
  const arms = {A, mixed: topTwo(mixed.slice(0, 3))};
  const fallback = {};
  for (const action of ['A4', 'R2']) {
    const page = names(pages[action]);
    const fresh = page.find(n => !seen.has(n));
    if (!fresh) fallback[action] = page.length ? 'no_new_name' : 'empty';
    arms[action] = fresh ? [...A.slice(0, 1), fresh] : A;
  }
  return {arms, fallback};
}

const grades = ['full', 'partial', 'contradicted', 'unshown', 'unavailable'];
const comparisons = [['A', 'mixed'], ['A4', 'R2'], ['A', 'A4'], ['A', 'R2']];

export function readingReport(cases, readings) {
  const rows = [], skipped = [], used = new Set();
  for (const id of questions) {
    const row = cases.find(r => r.id === id);
    if (!row) {
      skipped.push(id);
      continue;
    }
    const {arms, fallback} = selectReads(row.pages);
    const full = {}, status = {};
    for (const [arm, names] of Object.entries(arms)) {
      const values = names.map(name => {
        const key = id + '/' + name;
        const grade = readings[key];
        if (!grades.includes(grade)) throw Error('Missing or invalid grade at ' + key);
        used.add(key);
        return grade;
      });
      full[arm] = names.filter((_, i) => values[i] === 'full');
      status[arm] = full[arm].length ? 'supported' : values.includes('unavailable') ? 'unresolved' : 'unshown';
    }
    const pool = keys => new Set(keys.flatMap(k => names(row.pages[k])));
    const retrieved = {A: pool(ordinary), mixed: pool(mixed.slice(0, 3)),
      A4: pool([...ordinary, 'A4']), R2: pool([...ordinary, 'R2'])};
    const pairs = {};
    for (const [base, alt] of comparisons) {
      const pair = base + '_vs_' + alt;
      if ([status[base], status[alt]].includes('unresolved')) pairs[pair] = {result: 'unresolved'};
      else if (status[base] === status[alt]) pairs[pair] = {result: 'tie'};
      else {
        const [winner, other] = full[alt].length ? [alt, base] : [base, alt];
        pairs[pair] = {result: winner === alt ? 'win' : 'loss',
          evidence: full[winner].map(name => ({name, alreadyRetrieved: retrieved[other].has(name)}))};
      }
    }
    rows.push({id, arms, fallback, status, pairs});
  }
  if (used.size !== Object.keys(readings).length) throw Error('Unscheduled grade');
  return {skipped, rows};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const grades = JSON.parse(readFileSync(new URL('grades.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(readingReport(loadCases().rows, grades), null, 2));
}
