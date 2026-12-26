import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project, unpack} from '../../shortlist/score.mjs';

const list = batches => [...project(batches, 'standard').shown];

export function select(initial, extras) {
  const ordinary = project(initial, 'standard');
  const stop = [...ordinary.shown].slice(0, 3);
  const first = stop.slice(0, 2);
  const arms = {stop};
  const fourth = {};
  for (const [key, page] of Object.entries(extras)) {
    if (typeof page === 'string') {
      fourth[key] = {failure: page};
      continue;
    }
    const unread = name => !first.includes(name);
    const merged = list([...initial, page]);
    const next = page.candidates.map(c => c.name.toLowerCase()).find(unread);
    const fromPage = next ?? stop[2];
    const append = name => name ? [...first, name] : first;
    arms[key + 'Merge'] = append(merged.find(unread));
    arms[key + 'Page'] = append(fromPage);
    arms[key + 'Batch'] = merged.slice(0, 3);
    fourth[key] = {fallback: !next, firstUnread: fromPage ?? null,
      alreadyRetrieved: fromPage ? ordinary.union.has(fromPage) : null};
  }
  return {first, arms, fourth};
}

const valid = ['full', 'partial', 'contradicted', 'unshown', 'unavailable'];

// Within one task, both policies share the grade of every common project.
export function difference(base, alternative, grades) {
  const names = [...new Set([...base, ...alternative])];
  if (names.some(n => !valid.includes(grades[n]))) throw Error('Missing or invalid grade');
  const unknown = names.filter(n => grades[n] === 'unavailable');
  const possible = Array.from({length: 2 ** unknown.length}, (_, mask) => {
    const full = new Set(unknown.filter((_, i) => mask & (1 << i)));
    const hit = list => Number(list.some(n => grades[n] === 'full' || full.has(n)));
    return hit(alternative) - hit(base);
  });
  return [Math.min(...possible), Math.max(...possible)];
}

// Compute differences before rounding the uniform allocation probability.
export function allocate(deltas) {
  const n = deltas.length, k = Math.floor(n / 3);
  const bounds = weight => [0, 1].map(side => deltas.reduce((sum, range, index) => {
    const w = weight(index);
    return sum + w * range[w < 0 ? 1 - side : side];
  }, 0) / (n || 1));
  const ranked = i => i < k ? n : 0;
  return {n, k, selected: bounds(ranked), uniform: bounds(() => k), lift: bounds(i => ranked(i) - k)};
}

const policies = ['stop', 'ordinaryMerge', 'ordinaryPage', 'ordinaryBatch',
  'constraintMerge', 'constraintPage', 'constraintBatch'];

function paired(rows, a, b) {
  const wins = [], losses = [], ties = [], unknown = [], excluded = [], net = [0, 0];
  for (const {id, arms, grades} of rows) {
    if (!arms[a] || !arms[b]) {
      excluded.push(id);
      continue;
    }
    const [min, max] = difference(arms[a], arms[b], grades);
    net[0] += min;
    net[1] += max;
    (min !== max ? unknown : min > 0 ? wins : min < 0 ? losses : ties).push(id);
  }
  return {wins, losses, ties, unknown, excluded, net};
}

export function score(tasks, {pages, ranking, grades}) {
  const wanted = new Set(tasks.flatMap(t => [...t.initial, t.ordinary, t.constraint]));
  const records = new Map();
  for (const {query, results} of pages) {
    if (!wanted.delete(query)) throw Error('Unexpected or repeated page');
    if (Array.isArray(results) && results.length <= 10)
      records.set(query, {query, candidates: results.map(unpack)});
    else if (['failed', 'interrupted', 'partial', 'missing'].includes(results)) records.set(query, results);
    else throw Error('Invalid page');
  }
  if (wanted.size) throw Error('Missing page status');
  const inputs = new Map(), excluded = [], used = new Set();
  for (const {id, initial, ordinary, constraint} of tasks) {
    const base = initial.map(q => records.get(q));
    if (base.some(p => typeof p === 'string')) excluded.push(id);
    else inputs.set(id, select(base, {ordinary: records.get(ordinary), constraint: records.get(constraint)}));
  }
  if (tasks.length !== new Set(tasks.map(t => t.id)).size || ranking.length !== inputs.size)
    throw Error('Unexpected task count');
  const rows = ranking.map(({id, read}) => {
    const item = inputs.get(id);
    if (!item || ![0, 1, 2].includes(read) || read > item.first.length) throw Error('Invalid prediction');
    inputs.delete(id);
    const local = {};
    for (const name of Object.values(item.arms).flat()) {
      const key = id + '/' + name;
      if (!valid.includes(grades[key])) throw Error('Missing or invalid grade for ' + key);
      used.add(key);
      local[name] = grades[key];
    }
    const {arms, first} = item;
    const support = names => names.some(n => local[n] === 'full') ? 'yes'
      : names.some(n => local[n] === 'unavailable') ? 'unknown' : 'no';
    const status = Object.fromEntries(Object.entries(arms).map(([key, names]) => [key, support(names)]));
    // A missing fourth page can neither remove a prior read nor guarantee a new match.
    const delta = arms.constraintPage ? difference(arms.stop, arms.constraintPage, local)
      : difference(arms.stop, [...first, '?'], {...local, '?': 'unavailable'});
    return {id, read, initial: support(first), ...item, grades: local, status, delta};
  });
  if (used.size !== Object.keys(grades).length) throw Error('Unscheduled grade');
  const counts = Object.fromEntries(policies.map(key => {
    const count = status => rows.filter(row => row.status[key] === status).length;
    const used = rows.reduce((n, row) => n + (row.arms[key]?.length ?? 0), 0);
    return [key, {used, yes: count('yes'), no: count('no'), unknown: count('unknown'), missing: count(undefined)}];
  }));
  const pairs = {};
  for (const b of ['constraintPage', 'constraintMerge']) {
    for (const a of policies) if (a !== b) pairs[a + '_vs_' + b] = paired(rows, a, b);
  }
  return {excluded, counts, pairs, allocation: allocate(rows.map(row => row.delta)), rows};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(score(load('queries'), load('outcomes')), null, 2));
}
