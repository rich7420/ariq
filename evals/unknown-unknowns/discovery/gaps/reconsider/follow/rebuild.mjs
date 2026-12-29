import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {questionTexts} from '../../intake/restore.mjs';
import {raw} from '../restore.mjs';
import {read, receipt} from '../study.mjs';
import {conditions, prompt} from './inputs.mjs';
import {focused} from './focus.mjs';

const [trace, out] = process.argv.slice(2);
assert(trace, 'node rebuild.mjs <slices trace> [new directory for prompts]');
const task = JSON.parse(read('sources.json')).find(t => t.id === 'V083');
const log = readFileSync(trace, 'utf8').trimEnd().split('\n').map(s => JSON.parse(s));
const question = (await questionTexts([task.question])).get(task.question);
const doc = (await raw(task, task.readme)).toString();
const example = (await raw(task, 'Classes/ViewController.m')).toString();
const prior = JSON.parse(read('follow/prior.json'));

function verify(rows, name) {
  assert.deepEqual(rows.map(({id, body}) => ({id, ...receipt(body)})),
    JSON.parse(read('follow/' + name + 'inputs.json')));
}

const primary = conditions.map(c => {
  const msg = log[c.end === 400 ? 1 : 3];
  const {budget, content, ...meta} = JSON.parse(msg.reply.result.content[0].text);
  assert.deepEqual(meta, prior[c.end].meta);
  return {id: c.id, body: prompt(c, question, doc, example, meta, content)};
});
verify(primary, '');
const controls = focused(primary.find(r => r.id === 'U400').body);
verify(controls, 'focus-');
const lines = controls.find(r => r.id === 'Taps').body.split('\n');
lines[1] = read('follow/REGISTRATION.md').match(/^> (.+)$/m)[1];
const last = {id: 'Registration', body: lines.join('\n')};
assert.deepEqual([{id: last.id, ...receipt(last.body)}], JSON.parse(read('follow/registration-input.json')));
if (out) {
  mkdirSync(out);
  for (const r of [...primary, ...controls, last]) writeFileSync(join(out, r.id + '.txt'), r.body, {flag: 'wx'});
}
console.log('Verified the four original prompts, the two focused prompts and the post-hoc prompt.');
