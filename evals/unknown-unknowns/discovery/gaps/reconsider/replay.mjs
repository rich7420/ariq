import assert from 'node:assert/strict';
import {cohort, hash, order, read, receipt} from './study.mjs';
import {menus, rows, selections} from './packets.mjs';
import {assess} from './score.mjs';

const json = file => JSON.parse(read(file));
for (const line of read('FROZEN.sha256').trimEnd().split('\n')) {
  const [digest, path] = line.split('  ');
  assert.equal(hash(read(path)), digest, path);
}
const projects = menus();
assert.deepEqual(projects.map(({id, repo, question, rev, readme}) =>
  ({id, repo, question, rev, readme})), cohort());
const groups = selections();
assert.deepEqual(groups, json('groups.json'));
const chosen = json('chosen.json');
const evidence = json('evidence.json');
const {anticipated, readings} = json('coding.json');
const reference = read('reference.tsv').trimEnd().split('\n').slice(1).map(line => line.split('\t'));

function responses(file, inputs, ids, digest) {
  assert.equal(hash(read(file)), digest);
  const logs = rows(file);
  assert.deepEqual(logs.map(r => r.id), order(ids.map(id => ({id}))).map(r => r.id));
  assert.deepEqual(logs.map(r => ({id: r.id, ...r.prompt})), json(inputs));
  for (const r of logs) assert.deepEqual(r.response, receipt(r.text), r.id);
  return logs;
}
const selectors = responses('selections.jsonl', 'inputs.json', projects.flatMap(p => [p.id + '-D', p.id + '-R']),
  'dad10b3b3d5438b241dddcad42d913baf08b3f96991e7bc936bcfc485b32b717');
const answers = responses('answers.jsonl', 'review-inputs.json', groups.map(g => g.id),
  'a0bda341c42cd1a52fd5eac29152fe494f7871f3c50f43698d1eb90f4d9c7941');
assert.deepEqual(Object.keys(anticipated).sort(), selectors.map(s => s.id).sort());
for (const source of [readings, evidence]) assert.deepEqual(Object.keys(source).sort(), groups.map(g => g.id).sort());

const sum = (list, amount) => list.reduce((n, r) => n + amount(r), 0);
function usage(logs) {
  return {calls: logs.length, promptBytes: sum(logs, r => r.prompt.bytes),
    answerBytes: sum(logs, r => r.response.bytes), input: sum(logs, r => r.usage.input_tokens),
    cached: sum(logs, r => r.usage.cached_input_tokens), output: sum(logs, r => r.usage.output_tokens)};
}

const detail = groups.map(g => {
  const project = projects.find(p => g.id.startsWith(p.id + '-'));
  const start = Object.fromEntries(reference.filter(r => r[0] === project.id).map(([, name, s]) => [name, s]));
  const files = g.files.map(path => {
    const file = chosen.find(f => f.id === project.id && f.path === path);
    assert.equal(file.full.bytes, project.paths.find(f => f.path === path).size);
    assert(file.shown.bytes <= Math.min(16384, file.full.bytes));
    return file;
  });
  const reply = readings[g.id];
  const facts = evidence[g.id];
  const {available, cited} = assess(start, files, facts, reply, answers.find(r => r.id === g.id).text);
  for (const key of reply.notNamed) assert(start[key] === 'U' && !facts[key]);
  const hits = {};
  for (const [arm, tag] of [['Direct', 'D'], ['Reconsider', 'R']]) {
    if (!g.arms.includes(arm)) continue;
    const asked = anticipated[project.id + '-' + tag];
    for (const key of asked) assert.equal(start[key], 'U');
    hits[arm] = asked.filter(key => reply.cited[key]);
  }
  return {id: g.id, arms: g.arms, reads: files.length, bytes: sum(files, f => f.shown.bytes),
    available, cited, anticipatedAndCited: hits};
});

const policies = {};
for (const arm of ['README', 'Words', 'Direct', 'Reconsider']) {
  const subset = detail.filter(d => d.arms.includes(arm));
  assert.equal(subset.length, projects.length);
  policies[arm] = {reads: sum(subset, d => d.reads), bytes: sum(subset, d => d.bytes),
    projectsWithGain: subset.filter(d => d.cited.newChecks > 0).length,
    projectsWithConflict: subset.filter(d => d.cited.decision === 'conflict').length,
    recommended: subset.filter(d => readings[d.id].recommend).length};
}
console.log(JSON.stringify({selectors: usage(selectors), answers: usage(answers),
  distinctFiles: chosen.length, fullBytes: sum(chosen, f => f.full.bytes),
  shownBytes: sum(chosen, f => f.shown.bytes), policies, detail}, null, 2));
