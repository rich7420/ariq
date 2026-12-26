// Offline replay. An action costs one recorded page, even if another task used the same query.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {pairedCases, readRecords} from '../shortlist/score.mjs';
import {readStudy} from '../shortlist/study.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const names = candidates => candidates.map(c => c.name.toLowerCase());
const indices = [0, 1, 2];
const count = (rows, predicate) => rows.filter(predicate).length;

export function original(plan, db, answers) {
  const truth = new Map(answers.map(a => [a.task, a]));
  if (truth.size !== answers.length || plan.length !== truth.size) throw Error('Unpaired answers');
  return plan.map(({task: id, arms}) => {
    const answer = truth.get(id);
    if (!answer || arms.A.length !== 3) throw Error('Invalid task ' + id);
    truth.delete(id);
    const pages = arm => arms.A.map((q, i) => {
      const query = arm === 'A' ? q : q + ' in:name,description,topics,readme';
      const page = db.searches[query];
      if (db.tasks[id]?.[arm]?.[i] !== query || page?.status !== 'ok' ||
          !Array.isArray(page.repos) || page.repos.length > 10) throw Error('Invalid page ' + id + '/' + arm + (i + 1));
      return names(page.repos);
    });
    const want = new Set([answer.repo, answer.linkedAs ?? answer.repo].map(n => n.toLowerCase()));
    return {id, want, A: pages('A'), R: pages('R')};
  });
}

export function archives() {
  const legacy = split => original(...['queries', 'results', 'answers'].map(k => read('../data/' + split + '-' + k + '.json')));
  const study = readStudy();
  const {cases, missing, unusable} = pairedCases(study, readRecords(study.seal));
  if (missing.length || unusable.length) throw Error('Incomplete shortlist archive');
  const pages = batches => batches.map(b => names(b.candidates));
  const shortlist = cases.map(({id, want, batches}) => ({id, want, A: pages(batches.A), R: pages(batches.R)}));
  return {dev: legacy('dev'), holdout: legacy('holdout'), shortlist};
}

const hit = (row, pages, k = 10) => pages.some(p => p.slice(0, k).some(name => row.want.has(name)));
const ordinary = row => hit(row, row.A);
const recoverable = row => !ordinary(row) && hit(row, row.R);

function prefix(rows, k) {
  const A = rows.filter(r => hit(r, r.A, k)), R = rows.filter(r => hit(r, r.R, k));
  const mixed = rows.filter(r => hit(r, [r.A[0], ...r.R.slice(1)], k));
  const compare = selected => ({
    hits: selected.length,
    wins: count(selected, r => !A.includes(r)),
    losses: count(A, r => !selected.includes(r)),
  });
  const curve = indices.concat([3, 4, 5]).map(i => count(rows, r => hit(r, [...r.A, ...r.R].slice(0, i + 1), k)));
  return {k, A: A.length, R: compare(R), mixed: compare(mixed), curve};
}

// Page choices receive only observed ordinary results. Break ties in query order.
export function signals(A) {
  const flat = A.flat(), unique = new Set(flat);
  const owners = new Map();
  for (const name of unique) {
    const owner = name.split('/')[0];
    owners.set(owner, (owners.get(owner) ?? 0) + 1);
  }
  const repeated = A.map((page, i) => count(page, name => A.some((p, j) => i !== j && p.includes(name))));
  const lengths = A.map(p => p.length);
  const index = (values, fn) => values.indexOf(fn(...values));
  return {
    pages: {R1: 0, R2: 1, R3: 2, shortest: index(lengths, Math.min), longest: index(lengths, Math.max),
      mostShared: index(repeated, Math.max), leastShared: index(repeated, Math.min)},
    scores: {
      fewNames: -unique.size,
      repeats: flat.length - unique.size,
      disagreement: unique.size ? unique.size / flat.length : 0,
      ownerShare: unique.size ? Math.max(...owners.values()) / unique.size : 0,
    },
  };
}

function append(rows, choose) {
  let requests = 0, newNames = 0;
  const gained = [];
  for (const row of rows) {
    const selected = choose(row.A).map(i => row.R[i]);
    requests += selected.length;
    const previous = new Set(row.A.flat());
    newNames += new Set(selected.flat().filter(name => !previous.has(name))).size;
    if (!ordinary(row) && hit(row, selected)) gained.push(row.id);
  }
  return {requests, gained, newNames};
}

// Tied questions split the remaining slots. These are expected counts, not fractional observations.
export function weights(scores, budget) {
  if (!Number.isInteger(budget) || budget < 0 || budget > scores.length) throw Error('Invalid budget');
  if (!budget) return scores.map(() => 0);
  const cutoff = [...scores].sort((a, b) => b - a)[budget - 1];
  const share = (budget - count(scores, x => x > cutoff)) / count(scores, x => x === cutoff);
  return scores.map(x => x === cutoff ? share : Number(x > cutoff));
}

export function allocate(rows) {
  const n = rows.length, budget = Math.floor(n / 3);
  const possible = count(rows, recoverable);
  const measures = rows.map(r => signals(r.A));
  const ranks = {uniform: rows.map(() => 0), first: rows.map((_, i) => -i)};
  for (const key of Object.keys(measures[0]?.scores ?? {})) ranks[key] = measures.map(s => s.scores[key]);
  const gates = {};
  for (const [gate, scores] of Object.entries(ranks)) {
    const probs = weights(scores, budget);
    const estimate = page => {
      let gained = 0, newNames = 0;
      rows.forEach((row, i) => {
        const selected = page === 'uniform' ? indices : [measures[i].pages[page]];
        const before = new Set(row.A.flat());
        for (const j of selected) {
          const w = probs[i] / selected.length;
          if (!ordinary(row) && hit(row, [row.R[j]])) gained += w;
          newNames += w * new Set(row.R[j].filter(name => !before.has(name))).size;
        }
      });
      return {gained, noGain: budget - gained, missed: possible - gained, newNames};
    };
    const choices = ['uniform', ...Object.keys(measures[0]?.pages ?? {})];
    gates[gate] = Object.fromEntries(choices.map(page => [page, estimate(page)]));
  }
  return {n, budget, possible, gates};
}

export function replay(rows) {
  const extra = {};
  for (const key of Object.keys(signals([[], [], []]).pages)) extra[key] = append(rows, A => [signals(A).pages[key]]);
  const empty = A => indices.filter(i => !A[i].length);
  const retries = {
    matched: append(rows, empty),
    anyEmpty: append(rows, A => empty(A).length ? indices : []),
    allEmpty: append(rows, A => empty(A).length === 3 ? indices : []),
    all: append(rows, () => indices),
  };
  const audit = rows.filter(recoverable).map(({id, A, R, want}) => ({
    id, ordinaryLengths: A.map(p => p.length), readmeRanks: R.map(p => p.findIndex(x => want.has(x)) + 1),
  }));
  return {
    n: rows.length, depth: Array.from({length: 10}, (_, i) => prefix(rows, i + 1)),
    retries, extra, audit,
    allNonempty: allocate(rows.filter(r => !empty(r.A).length)),
    anyNonempty: allocate(rows.filter(r => empty(r.A).length < 3)),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  console.log(JSON.stringify(Object.fromEntries(Object.entries(archives()).map(([key, rows]) => [key, replay(rows)])), null, 2));
}
