import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project, unpack} from '../shortlist/score.mjs';
import {continuation, thirdReads} from './continue.mjs';
import {loadCases, names, ordinary} from './pages.mjs';
import {questions} from './reading.mjs';

const grid = ['palette generator', 'desktop palette generator', 'palette extractor', 'desktop palette extractor'];

export function gainRange(rows) {
  const before = [0, 0], after = [0, 0], difference = [0, 0];
  for (const {before: a, after: b} of rows) {
    const shared = a.query === b.query || (a.name && a.name === b.name);
    for (const i of [0, 1]) {
      before[i] += a.gain ?? i;
      after[i] += b.gain ?? i;
      if (!shared) difference[i] += (b.gain ?? i) - (a.gain ?? (1 - i));
    }
  }
  return {before, after, difference};
}

// Post hoc. Two reads are already spent when the fourth page arrives.
function readOrder(pages, extra) {
  const base = ordinary.map(k => pages[k]);
  const [one, two, next] = project(base, 'standard').shown;
  const unread = n => n !== one && n !== two;
  const merged = [...project([...base, extra], 'standard').shown];
  const pageFirst = names(extra).find(unread) ?? next;
  return {one, two, next, pageFirst, mergedFirst: merged.find(unread), rank: merged.indexOf(pageFirst) + 1};
}

function thirdLinks(cases) {
  const result = {};
  for (const key of ['R1', 'R2', 'R3', 'A4']) {
    const record = {eligible: 0, alreadyRead: [], next: [], pageFirst: [], mergedFirst: []};
    for (const {id, pages, want} of cases) {
      if (!ordinary.every(k => pages[k].candidates.length)) continue;
      const order = readOrder(pages, pages[key]);
      record.eligible++;
      if (want.has(order.one) || want.has(order.two)) {
        record.alreadyRead.push(id);
        continue;
      }
      for (const name of ['next', 'pageFirst', 'mergedFirst']) {
        if (want.has(order[name])) record[name].push(id);
      }
    }
    result[key] = record;
  }
  return result;
}

export function termReport(cases, first, previous, {before, pages, grades}) {
  const records = new Map(pages.map(({query, results}) =>
    [query, Array.isArray(results) ? {query, candidates: results.map(unpack)} : results]));
  const expected = new Set([...Object.values(before), ...previous.ranking.map(r => r.query), ...grid]);
  if (Object.keys(before).length !== questions.length || questions.some(id => !before[id]) ||
      records.size !== pages.length || records.size !== expected.size || [...expected].some(q => !records.has(q)))
    throw Error('Unexpected queries');
  const list = query => {
    const page = records.get(query);
    return typeof page === 'string' ? page : names(page);
  };

  // Reuse the two continuation slots for the queries written before and after seeing excerpts.
  const ranking = previous.ranking.map(r => ({...r, A4: list(before[r.id]), proposed: list(r.query)}));
  const known = {...first, ...previous.grades};
  const run = continuation(cases, known, {ranking, grades});
  const rows = run.rows.map(({id, initialFull, choices}, i) => ({
    id, initialFull, before: {query: before[id], ...choices.A4}, after: {query: ranking[i].query, ...choices.proposed},
    samePage: Array.isArray(ranking[i].proposed) && Array.isArray(previous.ranking[i].proposed)
      ? JSON.stringify(ranking[i].proposed) === JSON.stringify(previous.ranking[i].proposed) : null,
  }));

  const target = 'demol1shed/palettemaker';
  const task = cases.find(r => r.id === 32246);
  const palette = grid.map(query => {
    const results = list(query);
    const {choices} = thirdReads(task.pages, {A4: results, proposed: results});
    if (choices.A4.status) return {query, status: choices.A4.status};
    return {query, rank: results.indexOf(target) + 1, read: choices.A4.name};
  });
  const all = {...known, ...grades};
  const gaps = rows.filter(r => !r.initialFull).map(({id, before, after}) => {
    const inspect = ({query, status}) => {
      if (status) return {status};
      const {pages} = cases.find(r => r.id === id);
      const {mergedFirst, rank} = readOrder(pages, records.get(query));
      return {pageChoiceRank: rank, mergedFirst, grade: all[id + '/' + mergedFirst] ?? 'ungraded'};
    };
    return {id, before: inspect(before), after: inspect(after)};
  });
  return {rows, gains: gainRange(rows), palette, gaps, thirdLinks: thirdLinks(cases)};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
  const report = termReport(loadCases().rows, load('grades.json'), load('continuations.json'), load('terms.json'));
  console.log(JSON.stringify(report, null, 2));
}
