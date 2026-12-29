import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {arms, checks, hash, sources} from '../intake/panel.mjs';
import {loadRun} from '../intake/records.mjs';

export const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
export const files = JSON.parse(read('files.json'));
export const replies = JSON.parse(read('replies.json'));
const paths = JSON.parse(read('paths.json'));
const {votes} = loadRun();

export const targets = sources.flatMap(({task}) => {
  const all = checks(task);
  const control = all.find(c => c.first.startsWith('X')) ?? all.find(c => c.first.startsWith('S'));
  const nominations = new Set(arms.map(a => {
    const key = votes[14][task + a].target;
    assert.equal(key, votes[15][task + a].target);
    return key;
  }));
  const list = all.filter(c => c.first === 'U' || c === control);
  const probe = replies.find(r => r.task === task);
  if (probe) list.push(probe);
  assert.deepEqual(list.map(c => c.key), Object.keys(paths[task]));
  assert(new Set(Object.values(paths[task])).size <= 3);
  return list.map(c => {
    const file = task + '-' + paths[task][c.key];
    const group = c === control ? 'known' : c === probe ? 'context' :
      nominations.has(c.key) ? 'nominated' : 'other';
    return {id: task + '.' + c.key, task, group, need: c.need, file,
      path: files.find(f => f.id === file).path, first: c.first, full: c.full};
  });
});

export const options = ['README', 'CODE', 'ASK', 'STOP'];
export const selectors = ['direct', 'cue'];
export const policies = [...options, 'path', ...selectors];
export const groups = ['nominated', 'other', 'context', 'known'];
export const byId = Object.fromEntries(targets.map(t => [t.id, t]));
assert.equal(Object.keys(byId).length, targets.length);
assert.deepEqual(groups.map(g => targets.filter(t => t.group === g).length), [10,36,3,13]);
assert.deepEqual([...new Set(targets.map(t => t.file))].sort(), files.map(f => f.id).sort());

export function packet(t, choice) {
  if (choice === 'README') return t.task + '.readme';
  if (choice === 'CODE') return t.file + '.code';
  if (choice === 'ASK' && t.group === 'context') return t.task + '.reply';
  return null;
}

const ordered = (items, salt) => items.slice().sort((a,b) =>
  hash('13:' + salt + a).localeCompare(hash('13:' + salt + b)));
export const menu = id => ordered(options, id + ':');
const picks = targets.flatMap(t => selectors.map(s => t.id + '.' + s));
export const packets = {};
for (const t of targets) {
  for (const choice of options) {
    const p = packet(t, choice);
    if (p) (packets[p] ??= []).push(t);
  }
}
export const order = ordered([...picks, ...Object.keys(packets)], 'dispatch:');
assert.equal(new Set(order).size, 174);

function words(text) {
  return text.replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase().split(/[^a-z0-9]+/)
    .filter(w => w.length >= 3 && !['the','that','this','with','for','and','from','src','are','one'].includes(w))
    .map(w => w.replace(/s$/, ''));
}

export function pathRule(t) {
  if (/\b(requester|user)\b/i.test(t.need)) return 'ASK';
  const path = words(t.path.replace(/\.[^.]+$/, ''));
  return words(t.need).some(w => path.includes(w)) ? 'CODE' : 'README';
}
