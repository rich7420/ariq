import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {menu, selectors, targets} from './panel.mjs';
import {loadRun} from './records.mjs';
import {choose, evaluate} from './score.mjs';

export function compare(rows, key) {
  const groups = new Map();
  for (const row of rows) {
    const id = key(row);
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(row);
  }
  const repeated = [...groups.values()].filter(g => g.length > 1);
  const pairs = [], covered = [], opposite = [];
  let fixed = 0;
  for (const group of groups.values()) {
    const count = action => group.filter(r => r.eligible.includes(action)).length;
    fixed += Math.max(count('README'), count('CODE'));
    for (const [i, a] of group.entries()) {
      for (const b of group.slice(i + 1)) {
        pairs.push([a, b]);
        if (!a.eligible.length || !b.eligible.length) continue;
        const ids = [a.id, b.id];
        covered.push(ids);
        if (!a.eligible.some(action => b.eligible.includes(action))) opposite.push(ids);
      }
    }
  }
  const changes = selectors.map(s => pairs.filter(([a, b]) => a[s] !== b[s]).length);
  return {checks: rows.length, groups: groups.size, repeated: repeated.length, pairs: pairs.length,
    covered, opposite, fixed, any: rows.filter(r => r.eligible.length).length, changes};
}

function rowsFor(data, variant) {
  return targets.filter(t => t.group === 'nominated' || t.group === 'other').map(t => {
    const eligible = ['README', 'CODE'].filter(kind => {
      const {available, result} = evaluate(t, kind, data);
      assert(!['missing', 'unobserved'].includes(result), t.id);
      if (variant === 'Cited') return result === 'hit';
      if (variant === 'Omit host' && t.id === 'T01.host' && kind === 'README') return false;
      if (variant === 'Allow computers' && t.id === 'T05.computers' && kind === 'CODE') return true;
      if (variant === 'Allow hold' && t.id === 'T08.hold' && kind === 'CODE') return true;
      return available;
    });
    const choices = Object.fromEntries(selectors.map(s => [s, choose(t, s, data)]));
    assert(choices.direct && choices.cue, t.id);
    return {...t, ...choices, eligible};
  });
}

export function report() {
  const {data} = loadRun();
  const path = t => JSON.stringify([t.task, t.path]);
  const order = t => JSON.stringify([t.task, t.path, menu(t.id)]);
  const task = t => t.task;
  const lines = [
    '# Does one check require the README and the other code?',
    '',
    'Post-hoc counts from the [original records](TRIALS.md). [Definitions and interpretation](README.md#when-does-the-named-check-require-a-different-source).',
    'Groups share the indicated fields. Repeated groups have at least two checks.',
    'Covered pairs have evidence for both checks under the indicated scoring.',
    'Opposite pairs require different action types. Only the README qualifies for one check and only the assigned code for the other.',
    'When grouping by question alone, two CODE actions can open different files.',
    'Fixed and Any count checks covered by the best single action type per group and per check, respectively.',
    'D and C count pairs with different recorded actions for the direct and cue prompts, including ask and stop.',
    '',
    '| Scoring | Panel | Group by | Checks | Groups | Repeated | Pairs | Covered pairs | Opposite pairs | Fixed | Any | D | C |',
    '| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |'
  ];
  const list = [];
  for (const variant of ['Reference', 'Cited', 'Omit host', 'Allow computers', 'Allow hold']) {
    const rows = rowsFor(data, variant);
    const main = variant === 'Reference' || variant === 'Cited';
    function add(panel, label, key) {
      const subset = rows.filter(r => panel === 'all' || panel === r.group);
      const r = compare(subset, key);
      lines.push('| ' + [variant, panel, label, r.checks, r.groups, r.repeated, r.pairs,
        r.covered.length, r.opposite.length, r.fixed, r.any, ...r.changes].join(' | ') + ' |');
      if (panel === 'all' && main && key !== order) {
        const names = r.covered.map(pair => pair.join(' / ') + (r.opposite.includes(pair) ? ' (opposite)' : ''));
        list.push('- ' + variant + ', ' + label + ' — ' + (names.join(', ') || 'none'));
      }
    }
    if (main) {
      for (const panel of ['nominated', 'other']) add(panel, 'question + path', path);
      add('all', 'question + path + order', order);
    }
    add('all', 'question + path', path);
    add('all', 'question', task);
  }
  return [...lines, '', '## Covered pairs across panels combined', '', ...list, ''].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.stdout.write(report());
