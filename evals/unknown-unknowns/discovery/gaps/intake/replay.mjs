import assert from 'node:assert/strict';
import {local, read} from './panel.mjs';
import {loadRun} from './records.mjs';
import {restore} from './restore.mjs';
import {results} from './tables.mjs';
import {trials} from './trials.mjs';

const [option, arg, ...rest] = process.argv.slice(2);
assert(!rest.length && (
  (arg && ['--local', '--show'].includes(option)) ||
  (!arg && [undefined, '--sources'].includes(option))
), 'Use node replay.mjs [--local DIR | --sources | --show ID]');
const inputs = option === '--local' ? local(arg) : option ? await restore() : null;
const run = loadRun(inputs, option === '--show' ? arg : null);
assert.equal(results(run), read('RESULTS.md'), 'Results table changed');
assert.equal(trials(run), read('TRIALS.md'), 'Per-question table changed');
if (run.display) process.stdout.write(run.display);
else {
  console.log('Verified', run.trials.length, 'answer attempts and', run.codings.length,
    'coding attempts. Both reports match.');
  if (inputs) console.log('Also verified original sources and all reconstructed prompt hashes.');
}
