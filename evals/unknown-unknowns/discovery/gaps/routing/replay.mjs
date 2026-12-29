import assert from 'node:assert/strict';
import {byId, options, order, read, selectors} from './panel.mjs';
import {prompt} from './prompts.mjs';
import {loadRun, verifyPlan} from './records.mjs';
import {anchors, choose, evaluate} from './score.mjs';
import {checkMentions, sensitivity} from './sensitivity.mjs';
import {restore} from './sources.mjs';
import {details, results} from './tables.mjs';

const [mode, id, ...rest] = process.argv.slice(2);
assert(!rest.length && (!mode || (mode === '--case' && Object.hasOwn(byId,id)) ||
  (mode === '--sources' && (!id || order.includes(id)))), 'Expected --case CHECK or --sources [TRIAL]');
verifyPlan();
const source = mode === '--sources' ? await restore() : undefined;
const run = loadRun(source);
if (source) checkMentions(source.originals);
for (const [path, expected] of [['RESULTS.md', results(run)], ['TRIALS.md', details(run)],
  ['SENSITIVITY.md', sensitivity(run)]]) {
  assert.equal(read(path), expected, path + ' differs from replay');
}

if (mode === '--case') {
  const t = byId[id];
  const routes = Object.fromEntries(['path', ...selectors].map(policy => {
    const choice = choose(t,policy,run.data);
    const row = evaluate(t,choice,run.data);
    return [policy, {choice, why: run.data[id + '.' + policy]?.why, result:row.result}];
  }));
  const readings = Object.fromEntries(options.slice(0,3).map(o => {
    const {source, assessment, result} = evaluate(t,o,run.data);
    return [o, {trial:source, linesInArchive:run.lines[source], required:anchors[o][id], assessment, result}];
  }));
  console.log(JSON.stringify({target:t, routes, readings}, null, 2));
} else if (id) {
  process.stdout.write(prompt(id,source));
} else {
  console.log(order.length, 'trials,', run.trials.length, 'attempts,',
    run.trials.filter(r => !r.valid).length, 'invalid. Reproduced results, trial details and sensitivity checks.');
  if (source) console.log('Rebuilt every prompt from the public sources.');
}
