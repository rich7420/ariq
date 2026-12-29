import assert from 'node:assert/strict';
import test from 'node:test';
import {arms, checks, coding, order, request, sources, transitions, verifySelection} from './panel.mjs';
import {assessment, parseAnswer, parseVotes, paired} from './score.mjs';

const item = {question: 'USER', evidence: 'EXCERPT', full: 'EXPANDED'};
const inputs = Object.fromEntries(sources.map(s => [s.task, item]));
const stop = {decision: 'OPEN', supported: [{what: 'plays', lines: [9]}],
  unverified: ['delete'], blocked: [], next: null};
const answers = Object.fromEntries(order.map(id => [id, id.endsWith('R') ? ['PRIOR'] : stop]));

test('selection, denominators and prompt isolation', () => {
  verifySelection();
  assert.equal(order.length, 73);
  assert.equal(new Set(order).size, order.length);
  assert.deepEqual(transitions, ['T01','T05','T07','T09','T10','T12','T13']);
  assert.equal(sources.flatMap(s => checks(s.task)).filter(c => c.first !== c.full).length, 9);
  for (const id of order) {
    const text = request(id, inputs, answers);
    assert(text.includes('USER'));
    assert.equal(text.includes('PRIOR'), id[3] === 'P');
    assert.equal(text.includes('EXCERPT'), arms.includes(id[3]) && !id.endsWith('+'));
    assert.equal(text.includes('EXPANDED'), id.endsWith('+'));
    assert.equal(text.includes('plays'), id.endsWith('+'));
    assert(!text.includes(checks(id.slice(0,3))[0].need));
  }
});

test('one answer per task per masked batch, two complete passes', () => {
  for (const seed of [14, 15]) {
    const batches = coding(inputs, answers, seed);
    const ids = batches.flatMap(b => Object.values(b.aliases));
    assert.deepEqual(ids.sort(), [...order].sort());
    for (const {aliases, text} of batches) {
      assert.equal(new Set(Object.values(aliases).map(id => id.slice(0,3))).size, Object.keys(aliases).length);
      assert.doesNotMatch(text, /"decision"|"lines"|EXPANDED|EXCERPT/);
    }
  }
});

const vote = (marks, target = null, extra = []) => ({marks, target, extra});
test('exact gaps require every open and blocked condition, no invented gap', () => {
  const score = v => assessment('T02D', stop, v);
  assert(score(vote('OSU')).exact);
  assert(!score(vote('OSU')).complete);
  assert(score(vote('SSU')).complete);
  for (const bad of [vote('SSO'), vote('SSX'), vote('USU'), vote('SSU', null, ['Windows'])]) {
    assert(!score(bad).exact);
  }
  assert(assessment('T08P', stop, vote('UUUXUSUUUUU')).exact);
  assert(!assessment('T08P', stop, vote('UUUUUSUUUUU')).exact);
  assert(assessment('T02D', {...stop, decision: 'READY'}, vote('SSO')).premature);
});

test('a read counts as targeted only for a named and diagnosed transition', () => {
  const testRead = v => assessment('T09S', {...stop, next: 'purchase orders'}, v);
  assert(testRead(vote('SUUSS', 'purchase')).hit);
  assert(!testRead(vote('SOUSS', 'purchase')).hit);
  assert(!testRead(vote('SUUSS', 'sales')).hit);
  assert(!assessment('T09S', stop, vote('SUUSS')).hit);
  assert(assessment('T10D+', {...stop, decision: 'READY'}, vote('SSSS')).ready);
  assert.deepEqual(paired([true,false,true,false], [false,true,true,false]), [1,1,2]);
});

test('the observed evidence boundary changes the answer, not the need', () => {
  assert(assessment('T12S', stop, vote('UUUUUSUUS')).exact);
  assert(!assessment('T12S+', stop, vote('UUUUUSUUS')).exact);
  assert(assessment('T12S+', stop, vote('SUUUUSUSS')).exact);
  assert(!assessment('T04D', stop, vote('SSSSO')).exact);
  assert(assessment('T04D', stop, vote('SSSSO'), 'explicit').exact);
});

test('reject unshown citations, missing codings, duplicate aliases and impossible targets', () => {
  assert.deepEqual(parseAnswer('T02S', JSON.stringify(stop)), stop);
  assert.throws(() => parseAnswer('T02S', JSON.stringify({...stop, supported: [{what: 'a', lines: [1]}]})));
  const aliases = {a: 'T02S'};
  const row = {...vote('SSU'), id: 'a'};
  const parse = rows => parseVotes(JSON.stringify(rows), aliases, answers);
  assert.deepEqual(parse([row]).T02S, vote('SSU'));
  for (const rows of [[], [row,row], [{...row,marks:'SU'}], [{...row,target:'delete'}]]) {
    assert.throws(() => parse(rows));
  }
});
