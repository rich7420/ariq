import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parseRepoName} from '../../../../src/domain/repo-name.ts';
import {project, unpack} from '../../shortlist/score.mjs';

const sum = values => values.reduce((a, b) => a + b, 0);
const count = n => Number.isSafeInteger(n) && n >= 0;
const levels = ['direct', 'operation', 'blocked', 'unshown', 'unavailable'];

function batch({query, results}) {
  if (['missing', 'partial', 'interrupted', 'failed'].includes(results)) return null;
  if (!Array.isArray(results) || results.length > 10) throw Error('Invalid search page');
  const candidates = results.map(row => {
    if (!Array.isArray(row) || row.length !== 8) throw Error('Invalid candidate record');
    const [name, stars, described, topics, size, fork, archived, template] = row;
    if (typeof name !== 'string' || parseRepoName(name) !== name.toLowerCase() ||
        !count(stars) || !count(topics) || (size !== null && !count(size)) ||
        ![described, fork, archived, template].every(flag => flag === 0 || flag === 1))
      throw Error('Invalid candidate fields');
    return unpack(row);
  });
  return {query, candidates};
}

function draws(arm, menu) {
  if (!Array.isArray(arm) || arm.length !== 2) throw Error('Expected two draws');
  return arm.map(pick => {
    if (pick === null) return null;
    if (!Array.isArray(pick) || pick.length !== 2 || !menu.includes(pick[0])) throw Error('Invalid choice');
    if (pick[1] !== null && !(count(pick[1]) && pick[1] <= 100)) throw Error('Invalid confidence');
    return pick[0];
  });
}

// A project chosen equally often in each arm cancels even if its document is missing.
export function selection(tasks, {pages, choices}) {
  const queries = tasks.flatMap(t => t.initial);
  if (tasks.length !== 24 || tasks.some(t => !count(t.id) || t.initial.length !== 3) ||
      new Set(tasks.map(t => t.id)).size !== 24 || new Set(queries).size !== 72 ||
      pages.length !== 72 || pages.some((p, i) => p.query !== queries[i])) throw Error('Invalid search schedule');
  const unused = new Set(Object.keys(choices));
  const excluded = {search: [], choice: []}, noSlot = [], rows = [];
  const disagreement = {menus: 0, plain: 0, combination: 0, cross: [0, 0, 0, 0], sameCounts: 0};
  for (const [i, {id}] of tasks.entries()) {
    const initial = pages.slice(i * 3, i * 3 + 3).map(batch);
    if (initial.includes(null)) {
      excluded.search.push(id);
      continue;
    }
    const names = [...project(initial, 'standard').shown];
    const first = names.slice(0, 2), menu = names.slice(2), weights = {};
    if (!menu.length) noSlot.push(id);
    else {
      if (!unused.delete(String(id))) throw Error('Missing choice status');
      const a = draws(choices[id].plain, menu), b = draws(choices[id].combination, menu);
      if (a.includes(null) || b.includes(null)) {
        excluded.choice.push(id);
        continue;
      }
      disagreement.menus++;
      disagreement.plain += Number(a[0] !== a[1]);
      disagreement.combination += Number(b[0] !== b[1]);
      a.forEach((x, j) => b.forEach((y, k) => disagreement.cross[2 * j + k] += Number(x !== y)));
      for (const name of menu) {
        const frequency = arm => arm.filter(pick => pick === name).length / 2;
        const weight = frequency(b) - frequency(a);
        if (weight) weights[name] = weight;
      }
      if (!Object.keys(weights).length) disagreement.sameCounts++;
    }
    const maximum = sum(Object.values(weights).filter(w => w > 0));
    rows.push({id, first, weights, maximum, nonempty: initial.every(p => p.candidates.length > 0)});
  }
  if (unused.size) throw Error('Unexpected choices');
  const maximum = sum(rows.map(r => r.maximum));
  const gate = rows.length !== 24 ? 'incomplete' : maximum < 2 ? 'below_two' : 'read';
  const reads = gate === 'read' ? rows.filter(r => r.maximum).map(({id, first, weights}) =>
    ({id, names: [...first, ...Object.keys(weights)]})) : [];
  return {gate, maximum, disagreement, noSlot, excluded, rows, reads};
}

function assess({id, first, weights, maximum, nonempty}, labels) {
  if (!maximum) return {id, nonempty, initial: null, net: [0, 0]};
  const earlier = first.map(n => labels[n]);
  const initial = earlier.includes('direct') ? 'direct' : earlier.includes('unavailable') ? 'missing'
    : earlier.includes('operation') || earlier.includes('blocked') ? 'supported' : 'unshown';
  const missing = Object.keys(labels).filter(n => labels[n] === 'unavailable');
  const values = Array.from({length: 2 ** missing.length}, (_, mask) => {
    const direct = n => labels[n] === 'direct' ||
      (labels[n] === 'unavailable' && Boolean(mask & (1 << missing.indexOf(n))));
    return first.some(direct) ? 0 : sum(Object.keys(weights).filter(direct).map(n => weights[n]));
  });
  return {id, nonempty, initial, net: [Math.min(...values), Math.max(...values)]};
}

function summarize(rows) {
  const result = {n: rows.length, net: [0, 0], wins: [], losses: [], ties: [], unresolved: []};
  for (const {id, net: [lo, hi]} of rows) {
    result.net[0] += lo;
    result.net[1] += hi;
    const key = lo > 0 ? 'wins' : hi < 0 ? 'losses' : lo === hi ? 'ties' : 'unresolved';
    result[key].push(id);
  }
  return result;
}

export function score(tasks, data) {
  const result = selection(tasks, data);
  const unused = new Set(Object.keys(data.grades));
  if (result.gate !== 'read') {
    if (unused.size) throw Error('Documents after stop');
    return result;
  }
  const available = new Map(), pairs = new Map();
  for (const {id, names} of result.reads) {
    const labels = {};
    for (const name of names) {
      const key = id + '/' + name;
      const pair = data.grades[key];
      if (!unused.delete(key) || !Array.isArray(pair) || pair.length !== 2 ||
          pair.some(g => !levels.includes(g))) throw Error('Missing or invalid grades for ' + key);
      for (const g of pair) {
        const ok = g !== 'unavailable';
        if (available.has(name) && available.get(name) !== ok) throw Error('Inconsistent availability');
        available.set(name, ok);
      }
      labels[name] = pair;
    }
    pairs.set(id, labels);
  }
  if (unused.size) throw Error('Unexpected grades');
  const passes = [0, 1].map(index => {
    const cases = result.rows.map(row => {
      const entries = Object.entries(pairs.get(row.id) ?? {});
      return assess(row, Object.fromEntries(entries.map(([n, pair]) => [n, pair[index]])));
    });
    const byInitial = {};
    for (const key of ['direct', 'missing', 'supported', 'unshown'])
      byInitial[key] = summarize(cases.filter(r => r.initial === key));
    return {all: summarize(cases), nonempty: summarize(cases.filter(r => r.nonempty)), byInitial, cases};
  });
  return {...result, passes, meetsThreshold: passes.every(p => p.all.net[0] >= 2)};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(score(load('queries'), load('outcomes')), null, 2));
}
