import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project, unpack} from '../../../shortlist/score.mjs';
import {selection} from '../replay.mjs';

const sum = xs => xs.reduce((a, b) => a + b, 0);
const mean = xs => sum(xs) / xs.length;
const range = xs => [Math.min(...xs), Math.max(...xs)];
const first = ['firstTwo', 'third', 'byThree', 'firstGain', 'alreadyCovered'];
const later = ['rank', 'choice', 'inside', 'vsRank', 'vsChoice'];
const gain = g => ['direct', 'documented', 'implemented'].includes(g);

function references(spans, limit) {
  assert.equal(typeof spans, 'string');
  if (!spans) return;
  for (const span of spans.split(',')) {
    assert.match(span, /^[1-9]\d*(-[1-9]\d*)?$/);
    const [lo, hi = lo] = span.split('-').map(Number);
    assert(lo <= hi && hi <= limit, 'Out-of-range citation');
  }
}

function grades(doc, extra, earlier) {
  const levels = ['operation', 'blocked', 'unshown', 'unavailable'];
  if (!extra) levels.push('direct');
  else levels.push('documented', 'implemented');
  if (earlier) levels.push('old_only');
  assert(Array.isArray(doc.grades) && doc.grades.length === 2 && doc.grades.every(g => levels.includes(g)));
  if (!doc.path) {
    assert(doc.grades.every(g => g === 'unavailable') && doc.reason, 'Missing document');
    return doc.grades;
  }
  assert.match(doc.commit, /^[0-9a-f]{40}$/);
  assert(Number.isSafeInteger(doc.length) && doc.length > 0 && typeof doc.truncated === 'boolean');
  assert(Array.isArray(doc.lines) && doc.lines.length === 2);
  if (earlier) {
    assert(earlier.commit === doc.commit && earlier.path !== doc.path, 'Expected another file at the same commit');
    assert(Array.isArray(doc.earlier) && doc.earlier.length === 2);
  }
  doc.grades.forEach((g, i) => {
    const old = earlier ? doc.earlier[i] : '';
    references(doc.lines[i], doc.length);
    references(old, earlier?.length);
    assert.equal(Boolean(old || doc.lines[i]), g !== 'unavailable');
    if (gain(g)) assert(doc.lines[i], 'Missing new citation');
    if (g === 'old_only') assert(old);
  });
  return doc.grades;
}

// Each unavailable text gets one binary outcome, shared wherever it was read.
function bounds(values, keys, compute) {
  const missing = [...new Set(values.filter(v => typeof v === 'string'))];
  const trials = Array.from({length: 2 ** missing.length}, (_, bits) => compute(...values.map(v =>
    typeof v === 'string' ? (bits >> missing.indexOf(v)) & 1 : v)));
  return Object.fromEntries(keys.map((k, i) => [k, range(trials.map(t => t[i]))]));
}

function forecast(rows) {
  const points = rows.filter(r => typeof r.hit === 'number');
  const n = points.length;
  if (!n) return {n};
  const meanForecast = mean(points.map(r => r.p)), total = sum(points.map(r => r.hit));
  const observed = total / n;
  const errors = points.map(r => (r.p - r.hit) ** 2);
  const result = {n, meanForecast, observed, difference: meanForecast - observed, brier: mean(errors), half: 0.25};
  if (n > 1) {
    const other = points.map(r => (total - r.hit) / (n - 1));
    result.otherRateBrier = mean(other.map((p, i) => (p - points[i].hit) ** 2));
    result.leaveOutRate = range(other);
    result.leaveOutBrier = range(errors.map(e => (sum(errors) - e) / (n - 1)));
  }
  return result;
}

function summarize(rows, keys) {
  const ids = rows.map(r => r.id);
  const totals = Object.fromEntries(keys.map(k => [k, [0, 1].map(i => sum(rows.map(r => r.bounds[k][i])))]));
  const result = {n: ids.length, ids, bounds: totals};
  if (keys === first) return {...result, thirdForecast: forecast(rows)};
  const paired = {};
  for (const key of ['vsRank', 'vsChoice']) {
    const lists = {wins: [], losses: [], ties: [], unresolved: []};
    for (const row of rows) {
      const [lo, hi] = row.bounds[key];
      lists[lo !== hi ? 'unresolved' : lo > 0 ? 'wins' : lo < 0 ? 'losses' : 'ties'].push(row.id);
    }
    paired[key] = lists;
  }
  return {...result, paired};
}

export function replay(tasks, data, {reads, follow}) {
  const {rows, noSlot} = selection(tasks, data);
  assert(rows.length === tasks.length && !noSlot.length, 'Expected complete original choices');
  const unused = new Set(Object.keys(reads)), extra = new Set(Object.keys(follow));
  const initial = [[], []], next = [[], []], eligible = [];
  for (const [index, {id, first: pair, nonempty}] of rows.entries()) {
    const {plain, combination} = data.choices[id];
    const picks = [...plain, ...combination];
    const chosen = picks[0][0];
    if (!picks.every(([name]) => name === chosen)) continue;
    assert(picks.every(([, p]) => Number.isInteger(p)));
    const p = mean(picks.map(([, percent]) => percent)) / 100;
    function read(name, additional) {
      const key = id + '/' + name;
      assert(unused.delete(key), 'Missing or repeated read ' + key);
      return grades(reads[key], additional);
    }
    const names = [...pair, chosen];
    const labels = names.map(name => read(name, false));
    for (const pass of [0, 1]) {
      const values = labels.map((g, j) => g[pass] === 'unavailable' ? names[j] : Number(gain(g[pass])));
      const limits = bounds(values, first, (a, b, c) => [a || b, c, a || b || c, (a || b) ? 0 : c, (a || b) && c]);
      initial[pass].push({id, nonempty, p, hit: values[2], bounds: limits});
    }
    if (labels.flat().some(g => g === 'direct' || g === 'unavailable')) continue;

    const joint = [2, 0, 1].find(j => labels[j].every(g => g === 'operation'));
    const anchor = names[joint ?? 2];
    const item = {id, nonempty, anchor, joint: joint !== undefined};
    eligible.push(item);
    assert(extra.delete(String(id)) && follow[id].anchor === anchor, 'Wrong follow-up or anchor');
    const {choice, inside} = follow[id];
    const pages = data.pages.slice(index * 3, index * 3 + 3);
    const shown = project(pages.map(({query, results}) => ({query, candidates: results.map(unpack)})), 'standard').shown;
    const menu = [...shown].filter(n => !names.includes(n));
    const rank = menu[0] ?? 'noSlot';
    assert(menu.length ? menu.includes(choice) || choice === 'unknown' : choice === 'noSlot');
    const breadth = new Map([...new Set([rank, choice])].filter(n => menu.includes(n)).map(n => [n, read(n, true)]));
    const file = typeof inside === 'string' ? null : grades(inside, true, reads[id + '/' + anchor]);
    assert(file || inside === 'unknown' || inside === 'noSlot');
    for (const pass of [0, 1]) {
      function outcome(key, g) {
        if (g) return g[pass] === 'unavailable' ? key : Number(gain(g[pass]));
        return key === 'noSlot' ? 0 : key;
      }
      const values = [outcome(rank, breadth.get(rank)), outcome(choice, breadth.get(choice)),
        outcome(inside === 'noSlot' ? 'noSlot' : 'file', file)];
      const limits = bounds(values, later, (a, b, c) => [a, b, c, c - a, c - b]);
      next[pass].push({...item, rank, choice, bounds: limits});
    }
  }
  assert(!unused.size && !extra.size, 'Unexpected evidence');
  const passes = initial.map((cases, i) => {
    const more = next[i];
    return {all: summarize(cases, first), nonempty: summarize(cases.filter(r => r.nonempty), first), cases,
      follow: {all: summarize(more, later), nonempty: summarize(more.filter(r => r.nonempty), later),
        joint: summarize(more.filter(r => r.joint), later), other: summarize(more.filter(r => !r.joint), later), cases: more}};
  });
  return {eligible, passes};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = name => JSON.parse(readFileSync(new URL(name + '.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(replay(load('../queries'), load('../outcomes'), load('evidence')), null, 2));
}
