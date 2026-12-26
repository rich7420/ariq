// Offline only. The three arms reuse six pages, even when two questions share a query.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {mergeResultsWithStats} from '../../../src/domain/candidate.ts';
import {DEPTH_PRESETS} from '../../../src/domain/depth.ts';
import {mcnemar} from '../score.mjs';
import {readStudy} from './study.mjs';

const arms = {A: ['A1', 'A2', 'A3'], Mixed: ['A1', 'R2', 'R3'], R: ['R1', 'R2', 'R3']};

// Keep each occurrence separately. The merge uses the first occurrence for demotion.
export function pack(c) {
  return [c.name, c.stars, Number(!!c.description?.trim()), c.topics.length, c.sizeKb ?? null,
    Number(!!c.fork), Number(!!c.archived), Number(!!c.isTemplate)];
}

export function unpack([name, stars, described, topics, sizeKb, fork, archived, isTemplate]) {
  return {name, stars, description: described ? 'present' : null, topics: topics ? ['present'] : [],
    sizeKb: sizeKb ?? undefined, fork: !!fork, archived: !!archived, isTemplate: !!isTemplate};
}

export function readRecords(seal, files = ['pages-1.json', 'pages-2.json'].map(name => new URL(name, import.meta.url))) {
  let started;
  return files.flatMap(file => {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    if (data.seal !== seal) throw new Error('Snapshot does not match plan, queries and answers');
    started ??= data.started;
    if (!Number.isFinite(started) || started !== data.started) throw new Error('Snapshots come from different runs');
    return data.pages;
  });
}

export function pairedCases({pages, answers}, records) {
  const byPage = new Map();
  const counts = {missing: 0, interrupted: 0, failed: 0, partial: 0, empty: 0, nonempty: 0};
  for (const record of records) {
    const key = record.id + '/' + record.key;
    if (byPage.has(key)) throw new Error(`Duplicate attempt at ${key}`);
    byPage.set(key, record);
  }
  const groups = new Map(), missing = new Set(), unusable = new Set();
  for (const {id, key, query} of pages) {
    if (!groups.has(id)) groups.set(id, {});
    const name = id + '/' + key;
    const record = byPage.get(name);
    if (!record) {
      missing.add(id);
      counts.missing++;
      continue;
    }
    byPage.delete(name);
    if (['interrupted', 'failed', 'partial'].includes(record.status)) {
      unusable.add(id);
      counts[record.status]++;
      continue;
    }
    if (record.status !== 'ok' || record.http !== 200 || !Array.isArray(record.items) || record.items.length > 10)
      throw new Error(`Invalid result for ${name}`);
    counts[record.items.length ? 'nonempty' : 'empty']++;
    groups.get(id)[key] = {query, candidates: record.items.map(unpack)};
  }
  if (byPage.size) throw new Error('Unscheduled results');
  const cases = [];
  const truth = new Map(answers.map(a => [a.id, a]));
  for (const [id, group] of groups) {
    if (missing.has(id) || unusable.has(id)) continue;
    const {repo, linkedAs} = truth.get(id);
    const want = new Set([repo, linkedAs ?? repo].map(n => n.toLowerCase()));
    const batches = Object.fromEntries(Object.entries(arms).map(([arm, keys]) => [arm, keys.map(k => group[k])]));
    cases.push({id, want, batches});
  }
  return {counts, missing: [...missing], unusable: [...unusable], cases};
}

export function prefixes(batches, depth) {
  const size = depth === 'quick' ? 5 : 10;
  return batches.map(({query, candidates}) => ({query, candidates: candidates.slice(0, size)}));
}

export function project(batches, depth) {
  const sliced = prefixes(batches, depth);
  const union = new Set(sliced.flatMap(b => b.candidates.map(c => c.name.toLowerCase())));
  const merged = mergeResultsWithStats(sliced, DEPTH_PRESETS[depth].maxCandidates).candidates;
  return {union, shown: new Set(merged.map(c => c.name.toLowerCase()))};
}

export function compare(hits, baseline, n) {
  const wins = hits.filter(id => !baseline.includes(id));
  const losses = baseline.filter(id => !hits.includes(id));
  const net = wins.length - losses.length;
  return {wins, losses, net, deltaPP: n ? 100 * net / n : null, p: mcnemar(wins.length, losses.length)};
}

export function score(study, records) {
  const {cases, ...traffic} = pairedCases(study, records);
  const n = cases.length;
  const results = {standard: {}, union10: {}, quick: {}, union5: {}};
  for (const arm of Object.keys(arms)) {
    for (const result of Object.values(results)) result[arm] = {hits: [], presented: 0};
    for (const {id, want, batches} of cases) {
      const standard = project(batches[arm], 'standard'), quick = project(batches[arm], 'quick');
      const sets = {standard: standard.shown, union10: standard.union, quick: quick.shown, union5: quick.union};
      for (const [key, names] of Object.entries(sets)) {
        const result = results[key][arm];
        result.presented += names.size;
        if ([...want].some(name => names.has(name))) result.hits.push(id);
      }
    }
    if (arm !== 'A') for (const table of Object.values(results))
      Object.assign(table[arm], compare(table[arm].hits, table.A.hits, n));
  }
  const {wins, losses, deltaPP, p} = results.standard.Mixed;
  const decision = n < 80 ? 'inconclusive'
    : deltaPP >= 6 && wins.length >= 2 * losses.length && p <= 0.05 ? 'advance' : 'threshold_not_met';
  return {n, decision, ...traffic, ...results};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const study = readStudy();
  console.log(JSON.stringify(score(study, readRecords(study.seal, process.argv.length > 2 ? process.argv.slice(2) : undefined)), null, 2));
}
