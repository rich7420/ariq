import {pathToFileURL} from 'node:url';
import {loadCases, menu, mixed, names, noSlug, ordinary, scoped, visibility} from './pages.mjs';
import {signals, weights} from './replay.mjs';

const actions = ['R1', 'R2', 'R3', 'A4'];
const sum = xs => xs.reduce((a, b) => a + b, 0);
const count = (xs, test) => xs.filter(test).length;

export function observe(prefix) {
  const A = prefix.map(names);
  const words = new Set(prefix.flatMap(p => p.query.toLowerCase().split(' ')));
  const candidates = A.flat();
  const absent = count([...words], word => !candidates.some(name => name.includes(word)));
  return {...signals(A).scores, missingWords: absent / words.size};
}

export function outcomes(row) {
  const prefix = ordinary.map(k => row.pages[k]);
  const before = visibility(row, ordinary);
  const after = {};
  for (const key of actions) {
    const page = visibility(row, [...ordinary, key]);
    after[key] = {gain: page.hit - before.hit, net: page.shown - before.shown, names: page.names - before.names};
  }
  return {id: row.id, eligible: prefix.every(p => p.candidates.length), scores: observe(prefix), before, after};
}

export function choose(n, k) {
  if (k < 0 || k > n) return 0;
  let value = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) value = value * (n - i + 1) / i;
  return value;
}

// Under the conditional null distribute the R2 gains across the three fixed score groups.
// Multiply by the number tied so equal weighted gains compare as integers.
export function allocation(scores, gains, budget) {
  if (scores.length !== gains.length || !scores.every(Number.isFinite) || gains.some(x => x !== 0 && x !== 1))
    throw Error('Invalid allocation input');
  const probs = weights(scores, budget);
  const n = gains.length, total = sum(gains);
  const result = {n, total, budget, uniform: n ? total * budget / n : 0};
  if (!budget) return {...result, above: 0, tied: 0, slots: 0, min: 0, max: 0, expected: 0, tail: null, probs};

  const cutoff = [...scores].sort((a, b) => b - a)[budget - 1];
  const above = count(scores, x => x > cutoff), tied = count(scores, x => x === cutoff);
  const slots = budget - above;
  const a = sum(gains.filter((_, i) => scores[i] > cutoff));
  const t = sum(gains.filter((_, i) => scores[i] === cutoff));
  const observed = a * tied + t * slots;
  let extreme = 0;
  for (let i = 0; i <= Math.min(total, above); i++) {
    for (let j = 0; j <= Math.min(total - i, tied); j++) {
      if (i * tied + j * slots < observed) continue;
      extreme += choose(above, i) * choose(tied, j) * choose(n - above - tied, total - i - j);
    }
  }
  return {...result, above, tied, slots, cutoff, hitsAbove: a, hitsTied: t,
    min: a + Math.max(0, t + slots - tied), max: a + Math.min(t, slots),
    expected: observed / tied, tail: Math.min(1, extreme / choose(n, total)), probs};
}

function comparisons(rows) {
  const table = {};
  for (const action of actions) {
    const ids = test => rows.filter(r => test(r.after[action])).map(r => r.id);
    table[action] = {
      gained: ids(a => a.gain), wins: ids(a => a.net === 1), losses: ids(a => a.net === -1),
      newNames: sum(rows.map(r => r.after[action].names)),
    };
  }
  const uniform = {};
  for (const field of ['gained', 'wins', 'losses', 'newNames']) {
    uniform[field] = sum(actions.map(k => field === 'newNames' ? table[k][field] : table[k][field].length)) / actions.length;
  }
  const any = test => rows.filter(r => actions.some(k => test(r.after[k]))).map(r => r.id);
  const ceiling = {
    unionGains: any(a => a.gain), shownGains: any(a => a.net > 0), possibleLosses: any(a => a.net < 0),
    unavoidableLosses: rows.filter(r => actions.every(k => r.after[k].net < 0)).map(r => r.id),
  };
  return {table, uniform, ceiling};
}

export function gate(rows, scores) {
  const gains = rows.map(r => r.after.R2.gain);
  const {probs, ...metrics} = allocation(scores, gains, Math.floor(rows.length / 3));
  const {n, total, budget, cutoff, tied, slots} = metrics;
  const units = scores.map(x => x === cutoff ? slots : x > cutoff ? tied : 0);
  const numerator = fn => sum(rows.map((r, i) => units[i] * fn(r.after.R2)));
  const weighted = fn => tied ? numerator(fn) / tied : 0;
  const lift = tied ? (numerator(a => a.gain) * n - total * budget * tied) / (tied * n) : 0;
  return {...metrics, lift, newNames: weighted(a => a.names),
    wins: weighted(a => Number(a.net > 0)), losses: weighted(a => Number(a.net < 0)),
    gains: rows.flatMap((r, i) => gains[i] ? [{id: r.id, probability: probs[i]}] : [])};
}

export function evaluate(cases) {
  const all = cases.map(outcomes);
  const rows = all.filter(r => r.eligible);
  const primary = gate(rows, rows.map(r => r.scores.disagreement));
  const decision = rows.length < 40 ? 'inconclusive'
    : primary.lift >= 2 && primary.tail <= 0.05 && primary.wins >= primary.losses ? 'follow_up' : 'threshold_not_met';
  let matchedRetries = 0;
  const retryGains = [];
  for (const row of cases) {
    const extra = ordinary.flatMap((k, i) => row.pages[k].candidates.length ? [] : ['R' + (i + 1)]);
    matchedRetries += extra.length;
    if (extra.length && !visibility(row, ordinary).hit && visibility(row, extra).hit) retryGains.push(row.id);
  }
  return {complete: all.length, matchedRetries, retryGains, eligible: rows.length,
    ordinaryHits: sum(rows.map(r => r.before.hit)), ordinaryShown: sum(rows.map(r => r.before.shown)),
    primary, decision, ...comparisons(rows)};
}

export function coverage(rows) {
  const views = rows.map(row => ({
    minimum: Math.min(...ordinary.map(key => row.pages[key].candidates.length)),
    A: visibility(row, ordinary),
    R: visibility(row, scoped.slice(0, 3)),
    mixed: visibility(row, mixed.slice(0, 3)),
    any: menu.some(key => names(row.pages[key]).some(name => row.want.has(name))),
  }));
  const group = minimum => {
    const subset = views.filter(r => r.minimum >= minimum);
    return {
      n: subset.length, ordinary: count(subset, r => r.A.hit),
      recoveredByR: count(subset, r => !r.A.hit && r.R.hit),
      recoveredByAny: count(subset, r => !r.A.hit && r.any),
      never: count(subset, r => !r.any),
    };
  };
  const pair = (arm, field) => {
    const bucket = (a, b) => count(views, r => r.A[field] === a && r[arm][field] === b);
    return {both: bucket(1, 1), added: bucket(0, 1), lost: bucket(1, 0), neither: bucket(0, 0)};
  };
  const compare = arm => ({union: pair(arm, 'hit'), top15: pair(arm, 'shown')});
  return {complete: group(0), nonempty: group(1), filled30: group(10), R: compare('R'), mixed: compare('mixed')};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const {rows, ...traffic} = loadCases();
  console.log(JSON.stringify({
    traffic, all: evaluate(rows), withoutSlug: evaluate(rows.filter(noSlug)), coverage: coverage(rows),
  }, null, 2));
}
