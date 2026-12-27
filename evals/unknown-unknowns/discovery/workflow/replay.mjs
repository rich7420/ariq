import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parseRepoName} from '../../../../src/domain/repo-name.ts';
import {project, unpack} from '../../shortlist/score.mjs';
import {difference, select} from '../third/replay.mjs';

const methods = ['stop', 'ordinary', 'workflow', 'readme'];
const policies = [...methods, ...methods.map(key => key + 'Pick')];
const extras = task => ({
  ordinary: task.ordinary, workflow: task.workflow, readme: task.initial[1] + ' in:name,description,topics,readme',
});

function candidate(row) {
  if (!Array.isArray(row) || row.length !== 8) throw Error('Invalid candidate record');
  const [name, stars, described, topics, size, fork, archived, template] = row;
  const count = n => Number.isSafeInteger(n) && n >= 0;
  if (typeof name !== 'string' || parseRepoName(name) !== name.toLowerCase() ||
      !count(stars) || !count(topics) || !(size === null || count(size)) ||
      ![described, fork, archived, template].every(flag => flag === 0 || flag === 1))
    throw Error('Invalid candidate fields');
  return unpack(row);
}

export function menus(tasks, pages) {
  const wanted = new Set(tasks.flatMap(t => [...t.initial, ...Object.values(extras(t))]));
  const records = new Map();
  for (const {query, results} of pages) {
    if (!wanted.delete(query)) throw Error('Unexpected or repeated page');
    if (Array.isArray(results) && results.length <= 10)
      records.set(query, {query, candidates: results.map(candidate)});
    else if (['failed', 'interrupted', 'partial', 'missing'].includes(results)) records.set(query, results);
    else throw Error('Invalid page');
  }
  if (wanted.size) throw Error('Missing page status');
  if (new Set(tasks.map(t => t.id)).size !== tasks.length) throw Error('Duplicate question');
  const rows = [], excluded = [];
  for (const task of tasks) {
    const initial = task.initial.map(q => records.get(q));
    if (initial.some(page => typeof page === 'string')) {
      excluded.push(task.id);
      continue;
    }
    const fourth = Object.fromEntries(Object.entries(extras(task)).map(([k, q]) => [k, records.get(q)]));
    const {first, arms} = select(initial, fourth);
    const options = {};
    for (const key of methods) {
      const ranked = key === 'stop' ? arms.stop : arms[key + 'Page'];
      if (!ranked) continue;
      const pages = key === 'stop' ? initial : [...initial, fourth[key]];
      const unread = [...project(pages, 'standard').union].filter(name => !first.includes(name));
      options[key] = {ranked, unread};
    }
    rows.push({id: task.id, first, options});
  }
  return {rows, excluded};
}

export function selectReads(tasks, {pages, choices}) {
  const {rows, excluded} = menus(tasks, pages);
  const unused = new Set(Object.keys(choices));
  const selected = rows.map(({id, first, options}) => {
    const reads = {}, byMenu = new Map(), picks = choices[id] ?? {};
    unused.delete(String(id));
    if (Object.keys(picks).some(k => !Object.hasOwn(options, k))) throw Error('Unscheduled choice');
    for (const [key, {ranked, unread}] of Object.entries(options)) {
      reads[key] = ranked;
      const name = picks[key] ?? null;
      if (!unread.includes(name)) {
        if (!unread.length && name === null) reads[key + 'Pick'] = first;
        continue;
      }
      const menu = [...unread].sort().join('\n');
      if (byMenu.has(menu) && byMenu.get(menu) !== name) throw Error('Different choices on identical menus');
      byMenu.set(menu, name);
      reads[key + 'Pick'] = [...first, name];
    }
    const prefix = new Set([...first, ...options.stop.unread]);
    const origins = Object.fromEntries(Object.values(reads).flat().map(n => [n, prefix.has(n)]));
    return {id, first, reads, origins};
  });
  if (unused.size) throw Error('Unexpected choice for excluded or unknown task');
  return {rows: selected, excluded};
}

const levels = ['direct', 'operation', 'blocked', 'unshown', 'unavailable'];
const outcomes = {direct: ['direct'], operation: ['direct', 'operation', 'blocked']};

function summarize(rows, initialFailures, field) {
  const counts = {}, pairs = {};
  for (const [index, a] of policies.entries()) {
    const status = key => rows.filter(r => r.status[a]?.[field] === key).length;
    counts[a] = {
      used: rows.reduce((sum, r) => sum + (r.reads[a]?.length ?? 0), 0),
      yes: status('yes'), no: status('no'), unknown: status('unknown'), missing: initialFailures.length + status(undefined),
    };
    for (const b of policies.slice(index + 1)) {
      const wins = [], losses = [], ties = [], unknown = [], excluded = [...initialFailures], net = [0, 0];
      for (const {id, reads, grades} of rows) {
        if (!reads[a] || !reads[b]) {
          excluded.push(id);
          continue;
        }
        const binary = Object.fromEntries(Object.entries(grades).map(([name, g]) =>
          [name, g === 'unavailable' ? g : outcomes[field].includes(g) ? 'full' : 'unshown']));
        const [lo, hi] = difference(reads[a], reads[b], binary);
        net[0] += lo;
        net[1] += hi;
        (lo !== hi ? unknown : lo > 0 ? wins : lo < 0 ? losses : ties).push(id);
      }
      pairs[a + '_vs_' + b] = {wins, losses, ties, unknown, excluded, net};
    }
  }
  return {counts, pairs};
}

export function score(tasks, input, pass = 0) {
  if (pass !== 0 && pass !== 1) throw Error('Invalid assessment pass');
  const {rows, excluded} = selectReads(tasks, input);
  const unused = new Set(Object.keys(input.grades));
  for (const row of rows) {
    const grades = {};
    for (const name of Object.keys(row.origins)) {
      const key = row.id + '/' + name;
      const pair = input.grades[key];
      if (!unused.delete(key) || !Array.isArray(pair) || pair.length !== 2 || pair.some(g => !levels.includes(g))
          || (pair.includes('unavailable') && pair[0] !== pair[1])) throw Error('Invalid grade pair for ' + key);
      grades[name] = pair[pass];
    }
    const status = names => Object.fromEntries(Object.entries(outcomes).map(([field, accepted]) =>
      [field, names.some(n => accepted.includes(grades[n])) ? 'yes'
        : names.some(n => grades[n] === 'unavailable') ? 'unknown' : 'no']));
    row.grades = grades;
    row.firstStatus = status(row.first);
    row.status = Object.fromEntries(Object.entries(row.reads).map(([k, names]) => [k, status(names)]));
  }
  if (unused.size) throw Error('Unscheduled grade');
  return {excluded, direct: summarize(rows, excluded, 'direct'),
    operation: summarize(rows, excluded, 'operation'), rows};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(score(load('queries'), load('outcomes'), process.argv.includes('--second') ? 1 : 0), null, 2));
}
