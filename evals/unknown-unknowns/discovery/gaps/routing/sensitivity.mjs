import assert from 'node:assert/strict';
import {groups, options, pathRule, targets} from './panel.mjs';
import {byQuestion, choose, compare, evaluate, mean} from './score.mjs';

// Offline copy of matches on the initial excerpts. Recompute with --sources.
const mentions = {
  'T01.sparse':[3], 'T01.scale':[3], 'T03.conflict':[55,56,58],
  'T04.brand':[3,55], 'T05.history':[3,13,99,100], 'T07.template':[62],
  'T10.png':[4,69], 'T12.highlight':[18,33,34,35], 'T12.complete':[18,33,34,35]
};
const words = text => text.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length >= 3);
const stem = t => t.path.split('/').at(-1).split('.')[0].toLowerCase();

export function checkMentions(originals) {
  const actual = {};
  for (const t of targets) {
    const rows = originals[t.task].evidence.split('\n').filter(line =>
      words(line.replace(/^R\d+ /,'')).includes(stem(t)));
    if (rows.length) actual[t.id] = rows.map(line => Number(line.match(/^R(\d+)/)[1]));
  }
  assert.deepEqual(actual, mentions);
}

export function revised(t, includeStem) {
  const choice = pathRule(t);
  if (choice !== 'README') return choice;
  const intact = words(t.need).some(w => words(t.path).includes(w));
  return intact || (includeStem && mentions[t.id]) ? 'CODE' : 'README';
}

export function sensitivity({data}) {
  const lines = ['# Exploratory checks after observing the responses', '',
    'These variants use the [same readings](answers.jsonl). I inspected the two differences between the selectors and the frozen path rule before choosing the variants. The [original scores](RESULTS.md) stand.', '',
    'Keep the original decision unless it was README. **Intact** switches to code on any exact shared token between the check and full path. Split lowercase text on non-alphanumeric characters and keep tokens of at least three characters. **Plus stem** also switches to code if an initial README line contains the filename before the first dot as a token. No new model calls.', '',
    '| Group | Rule | README | Code | Ask | Stop | Hits | Mean % | Unsupported | Changes from original path rule |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |'];
  for (const group of groups) {
    const list = targets.filter(t => t.group === group);
    for (const variant of ['Original','Intact','Plus stem']) {
      const rows = list.map(t => evaluate(t, variant === 'Original' ? pathRule(t) : revised(t,variant === 'Plus stem'),data));
      const changed = rows.filter(r => r.choice !== pathRule(r.t)).map(r => r.t.id);
      const counts = options.map(o => rows.filter(r => r.choice === o).length);
      const hits = rows.filter(r => r.result === 'hit').length;
      const avg = (100 * mean(Object.values(byQuestion(rows)))).toFixed(1);
      lines.push('| ' + [group, variant, ...counts, ...(group === 'known' ? ['—','—','—'] :
        [hits + '/' + list.length, avg, rows.filter(r => r.result === 'unsupported').length]),
        changed.join(', ') || '—'].join(' | ') + ' |');
    }
  }
  const other = targets.filter(t => t.group === 'other');
  const matches = other.map(t => evaluate(t,revised(t,true),data));
  const baseline = other.map(t => evaluate(t,choose(t,'direct',data),data));
  const {wins,ties,losses} = compare(matches,baseline);
  lines.push('', 'Plus stem versus direct on the other open checks — ' + wins + ' wins, ' + ties + ' ties and ' + losses + ' losses by question.',
    '', '## Requester probe sensitivity', '',
    'Omit T12.server because the original request already names Linux. Keep the probes about the requester’s operating system and choice of implementation language.', '');
  for (const policy of ['direct','cue','path']) {
    const probes = targets.filter(t => t.group === 'context' && t.id !== 'T12.server');
    const hits = probes.filter(t => evaluate(t,choose(t,policy,data),data).result === 'hit').length;
    lines.push('- ' + policy + ' — ' + hits + '/' + probes.length);
  }
  return lines.join('\n') + '\n';
}
