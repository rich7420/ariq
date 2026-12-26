import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {loadCases, menu, mixed, names, noSlug, visibility} from './pages.mjs';
import {choose} from './next.mjs';

const budgets = [1, 3, 5, 10];
const sum = values => values.reduce((a, b) => a + b, 0);
const mean = values => sum(values) / values.length;

export function chance(h, slots, repeat) {
  return repeat ? 1 - (1 - h / 10) ** slots : 1 - choose(10 - h, slots) / choose(10, slots);
}

function curve(row, order) {
  const points = budgets.map(k => {
    const path = order.slice(0, k);
    const seen = new Set(path.flatMap(key => names(row.pages[key])));
    return {hit: Number([...row.want].some(name => seen.has(name))), pages: new Set(path).size, names: seen.size};
  });
  return {points, shown: visibility(row, order.slice(0, 3)).shown};
}

export function uniform(row) {
  const occurrences = new Map();
  let hits = 0;
  for (const key of menu) {
    const page = new Set(names(row.pages[key]));
    if ([...row.want].some(n => page.has(n))) hits++;
    for (const name of page) occurrences.set(name, (occurrences.get(name) ?? 0) + 1);
  }
  const points = repeat => budgets.map(k => ({
    hit: chance(hits, k, repeat), pages: 10 * chance(1, k, repeat),
    names: sum([...occurrences.values()].map(h => chance(h, k, repeat))),
  }));
  let shown = 0;
  for (const a of menu) for (const b of menu) for (const c of menu) {
    if (a !== b && a !== c && b !== c) shown += visibility(row, [a, b, c]).shown;
  }
  return {hits, permutation: {points: points(false), shown: shown / 720}, restarts: {points: points(true)}};
}

function average(curves) {
  const points = budgets.map((k, i) => ({
    k, hit: mean(curves.map(c => c.points[i].hit)), pages: mean(curves.map(c => c.points[i].pages)),
    names: mean(curves.map(c => c.points[i].names)),
  }));
  const shown = curves[0].shown === undefined ? undefined : mean(curves.map(c => c.shown));
  return {points, shown};
}

// Use the sampler's Mulberry32 stream. Resample question contrasts, never individual trajectories.
function interval(deltas) {
  let state = 13;
  const sample = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return deltas[Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * deltas.length)];
  };
  const draws = Array.from({length: 10_000}, () => mean(deltas.map(sample))).sort((a, b) => a - b);
  return {difference: mean(deltas), lower: draws[249], upper: draws[9749]};
}

function path(text) {
  const keys = text.match(/../g);
  if (text.length !== 20 || !menu.every(k => keys.includes(k))) throw Error('Invalid trajectory');
  return keys;
}

function task(row, runs) {
  const {hits, permutation, restarts} = uniform(row);
  const baseline = {ordinary: curve(row, menu), mixed: curve(row, mixed), permutation, restarts};
  const data = {id: row.id, hits, baseline};
  if (!runs || runs.length !== 10 || runs.some(r => r.error)) return data;

  const sampled = [], first = [], starts = [];
  for (const r of runs) {
    const order = path(r.order);
    if (r.choices.length !== 9 || r.tokens.length !== 9 ||
        r.choices.some((x, i) => !Number.isInteger(x) || x < 0 || x >= 10 - i) ||
        r.tokens.some(x => !Number.isInteger(x) || x < 1)) throw Error('Invalid call trace');
    sampled.push(curve(row, order));
    first.push(curve(row, path(r.first)));
    starts.push(order[0]);
  }
  const {points} = curve(row, starts);
  return {...data, runs, policies: {...baseline, model: average(sampled), position: average(first), fresh: {points}}};
}

export function analyze(rows, orders) {
  const tasks = rows.map(row => task(row, orders[row.id]));
  const complete = tasks.filter(t => t.policies);
  const summary = (items, field) => Object.fromEntries(
    Object.keys(items[0]?.[field] ?? {}).map(k => [k, average(items.map(t => t[field][k]))]));
  const repeats = complete.flatMap(t => t.runs);
  const positions = Array.from({length: 10}, (_, i) => repeats.filter(r => r.choices[0] === i).length);
  const usage = budgets.map(k => ({
    k, depthTokens: sum(repeats.map(r => sum(r.tokens.slice(0, k)))) / 10,
    freshTokens: sum(complete.map(t => sum(t.runs.slice(0, k).map(r => r.tokens[0])))),
  }));
  return {
    n: tasks.length, baseline: summary(tasks, 'baseline'), paired: complete.length,
    excluded: tasks.filter(t => !t.policies).map(t => t.id),
    estimates: summary(complete, 'policies'), firstChoicePositions: positions, usage,
    contrast: complete.length ? interval(complete.map(t => t.policies.model.shown - t.baseline.mixed.shown)) : null,
    cases: tasks.map(t => ({id: t.id, hitPages: t.hits, mixedShown: t.baseline.mixed.shown,
      modelShown: t.policies?.model.shown, modelUnion: t.policies?.model.points.map(p => p.hit)})),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const orders = JSON.parse(readFileSync(new URL('orders.json', import.meta.url), 'utf8'));
  const {rows} = loadCases();
  console.log(JSON.stringify({all: analyze(rows, orders), withoutSlug: analyze(rows.filter(noSlug), orders)}, null, 2));
}
