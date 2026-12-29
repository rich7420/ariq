// Post-hoc endpoint. Reassemble the original inventory without giving any
// selector access to another panel's observations or crediting unscored files.
import assert from 'node:assert/strict';
import {arms, checks, sources} from '../intake/panel.mjs';
import {loadRun as intake, passes} from '../intake/records.mjs';
import {packet, targets} from './panel.mjs';
import {loadRun} from './records.mjs';
import {evaluate} from './score.mjs';

const {data} = loadRun();
const {answers, responses, votes} = intake();
const gaps = targets.filter(t => ['nominated', 'other'].includes(t.group));

function review(task, variant = '') {
  const all = checks(task);
  const open = gaps.filter(t => t.task === task);
  assert.deepEqual(open.map(t => t.id), all.filter(c => c.first === 'U').map(c => task + '.' + c.key));
  const blocked = all.some(c => c.first.startsWith('X'));
  const files = new Map();
  const credited = new Set(), hits = new Set();
  for (const t of open) {
    for (const kind of ['README', 'CODE']) {
      const {available, result} = evaluate(t, kind, data);
      if (result === 'hit') hits.add(t.id);
      if (variant === 'remove-host' && t.id === 'T01.host' && kind === 'README') continue;
      if (!available && !(variant === 'allow-computers' && t.id === 'T05.computers' && kind === 'CODE')) continue;
      const file = packet(t, kind);
      if (!files.has(file)) files.set(file, new Set());
      files.get(file).add(t.id);
      credited.add(t.id);
    }
  }
  const readme = files.get(task + '.readme')?.size ?? 0;
  const code = Math.max(0, ...[...files].filter(([name]) => name.endsWith('.code')).map(([,ids]) => ids.size));
  const split = ['nominated', 'other'].map(group => open.filter(t => t.group === group).length);
  const covers = n => !blocked && n === open.length;
  return {task, blocked, split, readme, code, credited: credited.size, hits: hits.size,
    byReadme: covers(readme), byCode: covers(code), byUnion: covers(credited.size), byHits: covers(hits.size)};
}

const rows = sources.map(s => review(s.task));
const complete = (set, key) => set.filter(r => r[key]).map(r => r.task);
console.log('# Which requests had evidence for every remaining requirement?\n');
console.log('Post-hoc reconstruction of the [13 inventories](../intake/reference.tsv) from the');
console.log('[scored sources](score.mjs). An initial X is an explicit contradiction.');
console.log('N and O are nominated and other open checks. Each remaining column counts');
console.log('distinct open checks. README and best code file count reference evidence');
console.log('on one source. Union counts evidence on any assigned source. The last');
console.log('column requires a recorded supporting judgment with the required citations.\n');
console.log('| Request | Initial X | Open N + O | README | Best code file | Union | Union with citations |');
console.log('| --- | --- | --- | --- | --- | --- | --- |');
for (const r of rows) {
  const link = '[' + r.task + '](TRIALS.md#' + r.task.toLowerCase() + ')';
  console.log('| ' + [link, r.blocked ? 'yes' : 'no', r.split.join(' + '), r.readme, r.code,
    r.credited, r.hits].join(' | ') + ' |');
}
const candidates = complete(rows, 'byUnion');
assert.deepEqual(complete(rows, 'byReadme'), candidates);
assert.deepEqual(complete(rows, 'byCode'), []);
assert.deepEqual(complete(rows, 'byHits'), candidates);
for (const variant of ['remove-host', 'allow-computers']) {
  const changed = sources.map(s => review(s.task, variant));
  for (const key of ['byReadme', 'byCode', 'byUnion']) {
    assert.deepEqual(complete(changed, key), complete(rows, key));
  }
}

console.log('\n## Later responses on the three complete inventories\n');
console.log('D, S and P are the ordinary, counterexample and checklist prompts in');
console.log('the [earlier study](../intake/README.md). Both coding passes marked');
console.log('all newly resolved checks supported in these later answers. The last');
console.log('column reports whether the same check was coded U at the first stage.\n');
console.log('| Later answer | Decision | Check supported by reference but left open | Earlier U by pass 14 / 15 |');
console.log('| --- | --- | --- | --- |');
for (const task of candidates) {
  const all = checks(task);
  for (const arm of arms) {
    const first = task + arm, id = first + '+';
    const later = passes.map(p => votes[p][id].marks);
    assert.equal(later[0], later[1]);
    const disputed = all.filter((c, i) => later[0][i] === 'U' && c.first.startsWith('S'));
    assert(all.every((c, i) => c.first !== 'U' || later[0][i] === 'S'));
    const previous = disputed.map(c => passes.map(p =>
      votes[p][first].marks[all.indexOf(c)] === 'U' ? 'yes' : 'no').join(' / '));
    const link = '[' + id + '](../intake/answers.jsonl#L' + responses[id] + ')';
    console.log('| ' + [link, answers[id].decision, disputed.map(c => c.key).join(', ') || '—',
      previous.join(', ') || '—'].join(' | ') + ' |');
  }
}
