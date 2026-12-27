import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parseRepoName} from '../../../../src/domain/repo-name.ts';
import {project, unpack} from '../../shortlist/score.mjs';

const methods = ['rank', 'plain', 'note'];
const supported = ['direct', 'operation', 'blocked'];
const mapKeys = (keys, fn) => Object.fromEntries(keys.map(key => [key, fn(key)]));
const mean = values => values.reduce((a, b) => a + b, 0) / values.length;

function searchPages(tasks, pages) {
  const wanted = new Set(tasks.flatMap(t => t.initial));
  const records = new Map();
  const count = n => Number.isSafeInteger(n) && n >= 0;
  for (const {query, results} of pages) {
    if (!wanted.delete(query)) throw Error('Unexpected or duplicate query');
    if (['partial', 'failed', 'interrupted', 'missing'].includes(results)) {
      records.set(query, null);
      continue;
    }
    if (!Array.isArray(results) || results.length > 10) throw Error('Invalid search page');
    const candidates = results.map(row => {
      const [name, stars, described, topics, size, fork, archived, template] = row;
      if (row.length !== 8 || parseRepoName(name) !== name.toLowerCase() || !count(stars) ||
          !count(topics) || (size !== null && !count(size)) ||
          ![described, fork, archived, template].every(flag => flag === 0 || flag === 1))
        throw Error('Invalid candidate');
      return unpack(row);
    });
    records.set(query, {query, candidates});
  }
  if (wanted.size) throw Error('Missing page status');
  return records;
}

function rowsFor(tasks, {pages, choices, grades}, pass) {
  const records = searchPages(tasks, pages);
  const votes = new Set(Object.keys(choices)), unused = new Set(Object.keys(grades));
  const available = new Map(), seen = new Set(), rows = [], excluded = {page: [], choice: []};
  for (const {id, initial} of tasks) {
    if (seen.has(id) || initial.length !== 3 || new Set(initial).size !== 3) throw Error('Invalid task');
    seen.add(id);
    const pages = initial.map(q => records.get(q));
    if (pages.includes(null)) {
      excluded.page.push(id);
      continue;
    }
    const shown = [...project(pages, 'standard').shown];
    const first = shown.slice(0, 2), menu = shown.slice(2);
    const labels = new Map();
    function grade(name) {
      if (labels.has(name)) return labels.get(name);
      const key = id + '/' + name;
      const pair = grades[key];
      if (!unused.delete(key) || !Array.isArray(pair) || pair.length !== 2 ||
          pair.some(g => ![...supported, 'unshown', 'unavailable'].includes(g)))
        throw Error('Missing or invalid grades for ' + key);
      for (const value of pair) {
        const ok = value !== 'unavailable';
        if (available.has(name) && available.get(name) !== ok) throw Error('Inconsistent availability');
        available.set(name, ok);
      }
      labels.set(name, pair[pass]);
      return pair[pass];
    }
    const earlier = first.map(grade);
    const operation = earlier.some(g => supported.includes(g)) ? 'supported'
      : earlier.includes('unavailable') ? 'unknownOperation' : 'unshown';
    let marks = null;
    const picks = {rank: [null], plain: [null, null], note: [null, null]};
    if (menu.length) {
      if (!votes.delete(String(id))) throw Error('Missing response status');
      const vote = choices[id];
      marks = vote.marks;
      if (marks !== null && (typeof marks !== 'string' || !/^[YN?]{2}$/.test(marks) ||
          first.some((n, i) => (marks[i] === '?') === available.get(n)))) throw Error('Invalid initial marks');
      picks.rank = [[menu[0], null]];
      picks.plain = vote.plain;
      picks.note = vote.note;
      if (![vote.plain, vote.note].every(a => Array.isArray(a) && a.length === 2)) throw Error('Expected two draws');
      const ballots = [...vote.plain, ...vote.note];
      for (const p of ballots) {
        if (p === null) continue;
        if (!Array.isArray(p) || p.length !== 2 || !menu.includes(p[0])) throw Error('Invalid menu choice');
        if (p[1] !== null && !(Number.isInteger(p[1]) && p[1] >= 0 && p[1] <= 100))
          throw Error('Invalid confidence');
      }
      if (marks === null || ballots.includes(null)) {
        excluded.choice.push(id);
        continue;
      }
      for (const [name] of Object.values(picks).flat()) grade(name);
    }
    rows.push({id, first, operation, picks, marks, worlds: completions(labels, first, picks)});
  }
  if (unused.size || votes.size) throw Error('Surplus grades or responses');
  return {rows, excluded};
}

// One unknown bit per question and name. Repeated choices see the same completion.
function completions(labels, first, picks) {
  const missing = [...labels.keys()].filter(name => labels.get(name) === 'unavailable');
  return Array.from({length: 2 ** missing.length}, (_, mask) => {
    const direct = name => labels.get(name) === 'direct' ||
      (labels.get(name) === 'unavailable' && Boolean(mask & (1 << missing.indexOf(name))));
    const solved = Number(first.some(direct));
    const draws = mapKeys(methods, m => picks[m].map(p => Number(!solved && p !== null && direct(p[0]))));
    return {solved, draws, gain: mapKeys(methods, m => mean(draws[m]))};
  });
}

function range(row, evaluate) {
  const values = row.worlds.map(world => evaluate(world, row));
  return [Math.min(...values), Math.max(...values)];
}

function sumBounds(rows, evaluate) {
  const total = [0, 0];
  for (const row of rows) {
    const [lo, hi] = range(row, evaluate);
    total[0] += lo;
    total[1] += hi;
  }
  return total;
}

function contrast(rows, a, b) {
  const diff = w => w.gain[a] - w.gain[b];
  const pair = {wins: [], losses: [], ties: [], unknown: [], net: sumBounds(rows, diff)};
  for (const row of rows) {
    const [lo, hi] = range(row, diff);
    const key = lo > 0 ? 'wins' : hi < 0 ? 'losses' : lo === hi ? 'ties' : 'unknown';
    pair[key].push(row.id);
  }
  return pair;
}

function allocation(eligible) {
  const invalid = eligible.filter(({picks}) => [...picks.plain, ...picks.note].some(p => p[1] === null));
  const rows = eligible.filter(r => !invalid.includes(r));
  const n = rows.length, k = Math.floor(n / 3);
  const policies = {};
  for (const m of methods) {
    const rules = m === 'rank' ? ['gap', 'uniform'] : ['joint', 'confidence', 'gap', 'uniform'];
    for (const rule of rules) {
      const priority = new Map(rows.map(r => {
        const gap = Number(!r.marks.includes('Y'));
        const scores = r.picks[m].map(([, p]) => ({joint: 101 * gap + p, confidence: p, gap, uniform: 0})[rule]);
        return [r, scores];
      }));
      const weights = new Map(rows.map(r => [r, priority.get(r).map((score, i) => {
        const above = rows.filter(other => priority.get(other)[i] > score).length;
        const tied = rows.filter(other => priority.get(other)[i] === score).length;
        return Math.min(1, Math.max(0, k - above) / tied);
      })]));
      policies[m + '_' + rule] = (w, r) => mean(w.draws[m].map((gain, i) => gain * weights.get(r)[i]));
    }
  }
  const gains = mapKeys(Object.keys(policies), key => sumBounds(rows, policies[key]));
  const net = {};
  for (const a of ['plain_joint', 'note_joint']) {
    for (const b of Object.keys(policies)) {
      if (a === b || (a === 'plain_joint' && b.startsWith('note_'))) continue;
      net[a + '_vs_' + b] = sumBounds(rows, (w, r) => policies[a](w, r) - policies[b](w, r));
    }
  }
  return {n, k, invalid: invalid.map(r => r.id), gains, net};
}


export function score(tasks, data, pass = 0) {
  if (![0, 1].includes(pass)) throw Error('Expected pass 0 or 1');
  const {rows, excluded} = rowsFor(tasks, data, pass);
  const eligible = rows.filter(r => r.marks !== null);
  const disagreement = {plain: 0, note: 0, across: 0};
  for (const {picks} of eligible) {
    for (const m of ['plain', 'note']) disagreement[m] += Number(picks[m][0][0] !== picks[m][1][0]);
    for (const [p] of picks.plain) for (const [q] of picks.note) disagreement.across += Number(p !== q);
  }
  return {
    n: rows.length, excluded, noSlot: rows.filter(r => r.marks === null).map(r => r.id),
    first: sumBounds(rows, w => w.solved), disagreement,
    methods: mapKeys(methods, m => ({
      gain: sumBounds(rows, w => w.gain[m]),
      total: sumBounds(rows, w => w.solved + w.gain[m]),
      draws: (m === 'rank' ? [0] : [0, 1]).map(i => sumBounds(rows, w => w.draws[m][i])),
      ...mapKeys(['supported', 'unshown', 'unknownOperation'], key =>
        sumBounds(rows.filter(r => r.operation === key), w => w.gain[m])),
    })),
    pairs: {
      note_plain: contrast(rows, 'note', 'plain'),
      note_rank: contrast(rows, 'note', 'rank'),
      plain_rank: contrast(rows, 'plain', 'rank'),
    },
    allocation: allocation(eligible),
    cases: rows.map(row => ({
      id: row.id, first: row.first, operation: row.operation, picks: row.picks,
      solved: range(row, w => w.solved), gain: mapKeys(methods, m => range(row, w => w.gain[m])),
    })),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(score(load('queries'), load('outcomes'), process.argv.includes('--second') ? 1 : 0), null, 2));
}
