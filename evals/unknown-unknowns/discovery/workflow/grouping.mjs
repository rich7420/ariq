import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {mergeResultsWithStats} from '../../../../src/domain/candidate.ts';
import {pairedCases, project, readRecords, unpack} from '../../shortlist/score.mjs';
import {readStudy} from '../../shortlist/study.mjs';
import {loadCases, ordinary} from '../pages.mjs';
import {selectReads} from './replay.mjs';

const layouts = {standard: [3], '1+2': [1, 2], '2+1': [2, 1], '1+1+1': [1, 1, 1], deep: [3]};

// In a list's turn, pass over duplicates until one unseen name is taken or that list ends.
export function rotate(lists) {
  const seen = new Set(), queues = lists.map(list => [...list]);
  while (queues.some(q => q.length)) {
    for (const q of queues) {
      while (q.length && seen.has(q[0])) q.shift();
      if (q.length) seen.add(q.shift());
    }
  }
  return [...seen];
}

export function summarize(cases) {
  const ranks = {}, byCall = {};
  for (const {id, pages, want} of cases) {
    if (pages.length !== 3 || pages.some(p => p.candidates.length > 10)) throw Error('Expected three ten-result pages');
    const all = mergeResultsWithStats(pages, 30).candidates;
    const rank = all.findIndex(c => want.has(c.name.toLowerCase()));
    ranks[id] = rank < 0 ? null : rank + 1;
  }
  if (Object.keys(ranks).length !== cases.length) throw Error('Duplicate question');
  const baseline = new Set(cases.filter(c => ranks[c.id] !== null && ranks[c.id] <= 15).map(c => c.id));
  for (const [key, widths] of Object.entries(layouts)) {
    const shown = new Set(), reviewed = new Set();
    let positions = 0, distinct = 0, read = 0, allShown = 0, allReviewed = 0;
    for (const {id, pages, want, first = []} of cases) {
      let offset = 0;
      const lists = widths.map(width => {
        const part = pages.slice(offset, offset + width);
        offset += width;
        return [...project(part, key === 'deep' ? 'deep' : 'standard').shown];
      });
      const union = rotate(lists), prefix = union.slice(0, 15);
      positions += lists.flat().length;
      distinct += union.length;
      read += prefix.length;
      if (union.some(n => want.has(n))) {
        shown.add(id);
        if (first.every(n => union.includes(n))) allShown++;
      }
      if (prefix.some(n => want.has(n))) {
        reviewed.add(id);
        if (first.every(n => prefix.includes(n))) allReviewed++;
      }
    }
    const compare = (hits, all) => ({
      hits: hits.size, gained: [...hits].filter(id => !baseline.has(id)), lost: [...baseline].filter(id => !hits.has(id)),
      ...(cases.some(c => c.first) ? {allThree: all} : {}),
    });
    byCall[key] = {calls: widths.length, positions, distinct, read, shown: compare(shown, allShown),
      reviewed: compare(reviewed, allReviewed)};
  }
  return {n: cases.length, ranks, byCall};
}

export function history() {
  const study = readStudy();
  const short = pairedCases(study, readRecords(study.seal));
  const later = loadCases();
  const arms = {A: ordinary, Mixed: ['A1', 'R2', 'R3'], R: ['R1', 'R2', 'R3']};
  const shortlist = {}, discovery = {};
  for (const [arm, keys] of Object.entries(arms)) {
    shortlist[arm] = short.cases.map(({id, batches, want}) => ({id, pages: batches[arm], want}));
    discovery[arm] = later.rows.map(({id, pages, want}) => ({id, pages: keys.map(k => pages[k]), want}));
  }
  return {shortlist, discovery, excluded: {missing: short.missing, unusable: short.unusable, later: later.excluded}};
}

export function frozen(tasks, input) {
  const {rows, excluded} = selectReads(tasks, input);
  const queries = new Map(tasks.map(t => [t.id, t.initial]));
  const pages = new Map(input.pages.map(p => [p.query, p.results]));
  const cases = [];
  for (const {id, first, reads} of rows) {
    if (first.length !== 2 || reads.stopPick?.length !== 3) {
      excluded.push(id);
      continue;
    }
    const initial = queries.get(id).map(query => ({query, candidates: pages.get(query).map(unpack)}));
    cases.push({id, first, pages: initial, want: new Set([reads.stopPick[2]])});
  }
  return {cases, excluded};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
  const {shortlist, discovery, excluded} = history();
  const current = frozen(load('queries.json'), load('outcomes.json'));
  const results = arms => Object.fromEntries(Object.entries(arms).map(([k, rows]) => [k, summarize(rows)]));
  console.log(JSON.stringify({excluded: {...excluded, workflow: current.excluded}, workflow: summarize(current.cases),
    shortlist: results(shortlist), discovery: results(discovery)}, null, 2));
}
