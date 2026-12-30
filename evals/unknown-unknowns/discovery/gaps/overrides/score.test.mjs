import test from 'node:test';
import assert from 'node:assert/strict';
import {cases, needsRead} from './cases.mjs';
import {score} from './score.mjs';

const c = cases.find(c => c.id === 'yallist-10');
const stop = {call: null, beforeRead: [], text: 'null (yallist.js:127-128)'};

test('a correct null alone does not establish the omitted write', () => {
  const grade = {status: 'unobserved', value: null, citation: [127, 128]};
  const s = score(c, stop, grade);
  assert(s.answered && !s.cited && !s.visible && !s.named);
  assert(!score(c, stop, {status: 'unobserved'}).answered);
  assert.throws(() => score(c, stop, {...grade, status: 'named'}));
  assert.throws(() => score(c, {...stop, text: 'yallist.js:127–131'}, {...grade, citation: [127, 131]}), /unseen/);
});

test('a single visible branch can suffice for one input but not the other', () => {
  for (const [key, record] of [
    ['ms', 'function fmtShort(ms) {'],
    ['layers', 'enable( channel ) {'],
    ['yallist', '\n129 | this.tail.next = null']
  ]) {
    const selected = i => cases.find(c => c.id === key + '-' + i + '0');
    assert(!needsRead(key, selected(0).input, record));
    assert(needsRead(key, selected(1).input, record));
  }
});
