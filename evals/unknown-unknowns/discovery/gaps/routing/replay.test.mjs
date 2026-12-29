import assert from 'node:assert/strict';
import {test} from 'node:test';
import {receipt} from '../intake/panel.mjs';
import {byId, order, packets, read} from './panel.mjs';
import {loadRun, replay, verifyPlan} from './records.mjs';
import {revised, sensitivity} from './sensitivity.mjs';
import {details, results} from './tables.mjs';

const fixed = JSON.parse(read('inputs.json'));

test('replay binds the plan and response bytes to the recorded tables', () => {
  const run = loadRun();
  assert.equal(results(run), read('RESULTS.md'));
  assert.equal(details(run), read('TRIALS.md'));
  assert.equal(sensitivity(run), read('SENSITIVITY.md'));
  for (const path of ['FROZEN.sha256','files.json','../intake/votes.jsonl','answers.jsonl']) {
    const changed = name => read(name) + (name === path ? ' ' : '');
    assert.throws(() => loadRun(null,changed), {code:'ERR_ASSERTION'});
  }
});

test('post-hoc path variants keep requests for clarification separate', () => {
  assert.equal(revised(byId['T13.mysql'],false), 'CODE');
  assert.equal(revised(byId['T01.sparse'],false), 'README');
  assert.equal(revised(byId['T01.sparse'],true), 'CODE');
  assert.equal(revised(byId['T04.fit'],true), 'ASK');
});

test('reject mismatched, lost or repeated trials', () => {
  verifyPlan();
  const {trials} = loadRun();
  assert.throws(() => replay(trials.slice(1),fixed));
  assert.throws(() => replay([...trials,trials.at(-1)],fixed));
  const first = trials.findIndex(t => t.valid);
  for (const change of [{prompt:fixed[1]}, {text:'[]'}, {start:'broken'}, {usage:{}}]) {
    const altered = trials.with(first, {...trials[first], ...change});
    assert.throws(() => replay(altered,fixed));
  }
});

test('one same-input retry, no retry for an interpretable response, two failures keep a missing slot', () => {
  const {trials} = loadRun();
  const i = trials.findIndex((r,i) => r.valid && r.attempt === 1 && !packets[r.id] &&
    trials.slice(i+1).some(t => t.id !== r.id));
  const trial = trials[i];
  assert(order.includes(trial.id));
  const failed = {...trial, valid:false, reason:'format', text:'[]', response:receipt('[]'), end:trial.start};
  const retry = {...trial,attempt:2};
  const attempt = (a,b) => replay([...trials.slice(0,i),a,b,...trials.slice(i+1)],fixed);
  assert.deepEqual(attempt(failed,retry).data[trial.id], JSON.parse(trial.text));
  assert.equal(attempt(failed,{...failed,attempt:2}).data[trial.id],null);
  assert.throws(() => attempt({...trial,valid:false,reason:'format'},retry));
  assert.throws(() => attempt(failed,{...retry,prompt:{...retry.prompt,bytes:0}}));
});
