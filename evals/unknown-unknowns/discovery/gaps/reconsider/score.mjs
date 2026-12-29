import assert from 'node:assert/strict';
import {outcome} from './study.mjs';

function within([start, end], file) {
  assert(Number.isSafeInteger(start) && Number.isSafeInteger(end));
  assert(start > 0 && start <= end && end <= file.lines, file.path);
}

// Both semantic decisions are manual. Check that the gained facts can be
// traced to new lines in the right packet and to the answer that cites them.
export function assess(start, files, evidence, review, response) {
  const found = {};
  const reported = {};
  for (const [check, {value, path, lines}] of Object.entries(evidence)) {
    const file = files.find(f => f.path === path);
    assert(file && lines.length, check);
    lines.forEach(range => within(range, file));
    found[check] = value;
  }
  for (const [check, citations] of Object.entries(review.cited)) {
    const source = evidence[check];
    assert(source && citations.length, check);
    const file = files.find(f => f.path === source.path);
    assert(response.includes(source.path.split('/').at(-1)));
    for (const range of citations) {
      within(range, file);
      const [a, b] = range;
      assert(source.lines.some(([i, j]) => a <= j && b >= i), check);
      const mention = a === b ? String(a) : a + '[-–]' + b;
      assert(new RegExp('(?<![0-9])' + mention + '(?![0-9])').test(response), mention);
    }
    reported[check] = found[check];
  }
  return {available: outcome(start, found), cited: outcome(start, reported)};
}
