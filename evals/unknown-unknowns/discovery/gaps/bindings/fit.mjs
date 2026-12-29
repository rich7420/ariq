import assert from 'node:assert/strict';
import {compatible, decision, reference} from './cases.mjs';

export function fit(possible) {
  assert(possible.length);
  const meetsBoth = possible.map(({output}) =>
    output.sourcesContent.includes('alpha') && output.sources.includes('a.js'));
  if (meetsBoth.every(Boolean)) return 'yes';
  return meetsBoth.some(Boolean) ? 'open' : 'no';
}

export function direct([left, , source]) {
  if (source === 'b.js' || left === 'beta') return 'no';
  if (source === 'a.js' && left === 'alpha') return 'yes';
  return 'open';
}

// Each question reveals one caller literal. Minimize the worst remaining
// depth over its two answers. Further questions may depend on that answer.
export function depth(possible, label) {
  assert(possible.length);
  if (new Set(possible.map(w => label([w]))).size === 1) return 0;
  const costs = [];
  for (const slot of [0, 1, 2]) {
    const first = possible[0].args[slot];
    const yes = possible.filter(w => w.args[slot] === first);
    const no = possible.filter(w => w.args[slot] !== first);
    if (no.length) costs.push(1 + Math.max(depth(yes, label), depth(no, label)));
  }
  assert(costs.length);
  return Math.min(...costs);
}

export function enumerate(runs) {
  const values = ['alpha', 'beta', null];
  return values.flatMap(l => values.flatMap(r => ['a.js', 'b.js', null].map(name => {
    const args = [l, r, name];
    const set = compatible(args, runs);
    const pair = reference(set);
    return {args, pair, frozen: decision(pair), joint: fit(set), direct: direct(args),
      fitDepth: depth(set, fit), pairDepth: depth(set, reference)};
  })));
}
