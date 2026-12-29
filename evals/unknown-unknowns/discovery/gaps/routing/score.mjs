import assert from 'node:assert/strict';
import {sources} from '../intake/panel.mjs';
import {files, options, packet, packets, pathRule, selectors, targets} from './panel.mjs';

// A citation must intersect every inner set. Numbers refer to the added source.
export const anchors = {
  README: {
    'T01.host': [[30,32]],
    'T05.computers': [[162,163]],
    'T05.history': [[163]],
    'T07.scale': [[8]],
    'T09.purchase': [[3,32,79]],
    'T10.win10': [[16]],
    'T12.free': [[52]],
    'T12.light': [[50]],
    'T13.jdbc': [[13,64,65,75,78]]
  },
  CODE: {
    'T01.sparse': [[54]],
    'T05.history': [[82,83,88,100,220]],
    'T08.devices': [[93,97,111,112,121], [74,89,130]],
    'T09.purchase': [[27], [65,66,72]],
    'T13.mysql': [[49,50,58]],
    'T13.jdbc': [[58,60]],
    'T13.offset': [[75,85,118,128,142,152,187,197,210,220,255,265]]
  },
  ASK: {'T06.os': [[1]], 'T09.language': [[1]], 'T12.server': [[1]]},
  STOP: {}
};
const answer = {
  'T06.os': /\bwindows\b/i,
  'T09.language': /\b(free to choose|any (?:\w+ )?language|unrestricted|not (?:fixed|prescribed|required)|no (?:\w+ )?(?:language|restriction|constraint))\b/i,
  'T12.server': /\bdebian\b/i
};
const prefix = {README: 'R', CODE: 'C', ASK: 'A'};
const sorted = xs => xs.map(t => t.id).sort();
assert.deepEqual(sorted(targets.filter(t => t.first === 'U' && t.full !== 'U')),
  Object.keys(anchors.README).sort());
assert.deepEqual(sorted(targets.filter(t => t.group === 'context')), Object.keys(anchors.ASK).sort());

function visible(t, choice, line) {
  if (!/^[RCA][1-9]\d*$/.test(line)) return false;
  const n = Number(line.slice(1));
  const s = sources.find(s => s.task === t.task);
  if (line[0] === 'R') return s.shown.includes(n) || (choice === 'README' && n <= s.lineCount);
  if (line[0] === 'C') return choice === 'CODE' && n <= files.find(f => f.id === t.file).lines;
  return choice === 'ASK' && t.group === 'context' && n === 1;
}

export function grade(t, choice, assessment) {
  assert(options.includes(choice));
  const source = packet(t, choice);
  if (t.group === 'known') return 'known';
  if (!source) return choice === 'STOP' ? 'stopped' : 'unobserved';
  if (!assessment) return 'missing';
  const {state, lines, why} = assessment;
  const expected = anchors[choice][t.id];
  if (state === 'U') return expected ? 'miss' : 'open';
  if (state !== 'S' || !expected) return 'unsupported';
  if (lines.length > 8 || !lines.every(l => visible(t, choice, l)) ||
      !expected.every(group => group.some(n => lines.includes(prefix[choice] + n))) ||
      (choice === 'ASK' && !answer[t.id].test(why))) return 'uncited';
  return 'hit';
}

export function evaluate(t, choice, data) {
  const source = packet(t, choice);
  const assessment = source ? data[source]?.[packets[source].indexOf(t)] : null;
  const available = !!anchors[choice]?.[t.id];
  return {t, choice, source, assessment, available,
    result: choice ? grade(t, choice, assessment) : 'missing'};
}

export function choose(t, policy, data) {
  if (policy === 'path') return pathRule(t);
  if (selectors.includes(policy)) return data[t.id + '.' + policy]?.choice ?? null;
  assert(options.includes(policy));
  return policy;
}

export function byQuestion(rows, metric = row => row.result === 'hit') {
  const groups = new Map();
  for (const row of rows) {
    const key = row.t.task;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(Number(metric(row)));
  }
  return Object.fromEntries(Array.from(groups, ([task, values]) => [task, mean(values)]));
}

export const mean = xs => xs.reduce((sum,x) => sum + x, 0) / xs.length;

export function compare(rows, baseline) {
  const a = byQuestion(rows), b = byQuestion(baseline);
  assert.deepEqual(sorted(rows.map(r => r.t)), sorted(baseline.map(r => r.t)));
  const delta = Object.keys(a).map(t => a[t] - b[t]);
  return {delta: mean(delta), wins: delta.filter(d => d > 0).length,
    ties: delta.filter(d => d === 0).length, losses: delta.filter(d => d < 0).length};
}
