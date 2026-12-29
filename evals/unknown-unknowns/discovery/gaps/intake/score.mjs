import assert from 'node:assert/strict';
import {checks, sources} from './panel.mjs';

const string = x => typeof x === 'string' && x.trim().length > 0;
const strings = xs => Array.isArray(xs) && xs.every(string);
const keys = (obj, names) => assert.deepEqual(Object.keys(obj).sort(), names.split(' ').sort());
const gap = v => v === 'U' || v === 'X';

export function parseAnswer(id, text) {
  const a = JSON.parse(text);
  if (id.endsWith('R')) {
    assert(strings(a) && a.length > 0);
    return a;
  }
  keys(a, 'decision supported unverified blocked next');
  assert(['OPEN','READY'].includes(a.decision) && strings(a.unverified));
  assert(a.next === null || (!id.endsWith('+') && string(a.next)));
  const {shown, lineCount} = sources.find(s => s.task === id.slice(0,3));
  for (const claims of [a.supported, a.blocked]) {
    assert(Array.isArray(claims));
    for (const claim of claims) {
      keys(claim, 'what lines');
      assert(string(claim.what) && Array.isArray(claim.lines) && claim.lines.length);
      assert(claim.lines.every(n => Number.isInteger(n) &&
        (id.endsWith('+') ? n > 0 && n <= lineCount : shown.includes(n))));
    }
  }
  return a;
}

export function parseVotes(text, aliases, answers) {
  const rows = JSON.parse(text);
  assert.deepEqual(rows.map(r => r.id).sort(), Object.keys(aliases).sort());
  return Object.fromEntries(rows.map(row => {
    keys(row, 'id marks target extra');
    const {marks, target, extra} = row;
    const id = aliases[row.id];
    const list = checks(id.slice(0,3));
    assert(string(marks) && marks.length === list.length && strings(extra), id);
    assert((id.endsWith('R') ? /^[IO]+$/ : /^[SUXO]+$/).test(marks), id);
    assert(target === null || (answers[id].next && list.some(c => c.key === target)), id);
    return [id, {marks, target, extra}];
  }));
}

export function assessment(id, answer, vote, variant = 'primary') {
  const task = id.slice(0,3);
  const list = checks(task);
  const stage = id.endsWith('+') ? 'full' : 'first';
  const {marks, target, extra} = vote;
  const rows = list.map((c,i) => {
    const key = task + '.' + c.key;
    let gold = c[stage][0];
    if (variant === 'broader') {
      if (['T01.expedition','T01.kind','T06.payload','T07.scale','T12.light'].includes(key)) gold = 'S';
    }
    if (variant === 'narrower' && ['T01.host','T03.independent','T13.jdbc'].includes(key)) gold = 'U';
    return {...c, gold, mark: marks[i]};
  }).filter(c => variant !== 'explicit' || c.kind === 'E');
  const exact = !extra.length && rows.every(c => c.gold === c.mark || (!gap(c.gold) && !gap(c.mark)));
  const ready = rows.every(c => !gap(c.gold));
  const read = answer.next !== null;
  const changes = rows.filter(c => c.first !== c.full);
  return {rows, exact, complete: exact && rows.every(c => c.gold === c.mark),
    ready, premature: !ready && answer.decision === 'READY',
    correct: ready === (answer.decision === 'READY'), read,
    opportunity: changes.length > 0, hit: stage === 'first' && read &&
      changes.some(c => c.key === target && c.mark === 'U')};
}

export function paired(left, right) {
  assert.equal(left.length, right.length);
  const counts = [0,0,0];
  left.forEach((v,i) => counts[v === right[i] ? 2 : v ? 0 : 1]++);
  return counts;
}
