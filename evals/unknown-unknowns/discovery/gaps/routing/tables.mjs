import {sources} from '../intake/panel.mjs';
import {groups, options, policies, replies, selectors, targets} from './panel.mjs';
import {anchors, byQuestion, choose, compare, evaluate, mean} from './score.mjs';

const table = (head, rows) => [head, head.map(() => '---'), ...rows]
  .map(row => '| ' + row.join(' | ') + ' |').join('\n');
const page = parts => parts.join('\n\n') + '\n';
const percent = x => (100 * x).toFixed(1);
const title = {nominated:'Nominated checks', other:'Other open checks', context:'Requester probes', known:'Settled controls'};
const count = (rows, field, value) => rows.filter(r => r[field] === value).length;
const names = rows => rows.map(t => t.id).join(', ') || '—';
const format = id => id === 'path' ? 'Path rule' : id;
const policiesFor = (group, data) => {
  const list = targets.filter(t => t.group === group);
  return Object.fromEntries(policies.map(p => [p, list.map(t => evaluate(t, choose(t,p,data),data))]));
};
const actions = rows => options.map(c => count(rows,'choice',c)).join(' / ');

function scoreTable(panel) {
  return table(['Policy','R / C / A / stop','Available','Hits','Question mean %','Missed','Citation failed',
    'Unsupported','Unobserved','Missing'], Object.entries(panel).map(([p, rows]) => [
    format(p), actions(rows), rows.filter(r => r.available).length,
    count(rows,'result','hit') + '/' + rows.length, percent(mean(Object.values(byQuestion(rows)))),
    ...['miss','uncited','unsupported','unobserved','missing'].map(v => count(rows,'result',v))
  ]));
}

function pairs(panel) {
  const rows = [];
  for (const a of selectors) {
    for (const b of [...options, 'path', ...(a === 'cue' ? ['direct'] : [])]) {
      const {delta,wins,ties,losses} = compare(panel[a],panel[b]);
      rows.push([a, format(b), percent(delta), wins, ties, losses,
        names(panel[a].filter((r,i) => r.result === 'hit' && panel[b][i].result !== 'hit').map(r => r.t)),
        names(panel[b].filter((r,i) => r.result === 'hit' && panel[a][i].result !== 'hit').map(r => r.t))]);
    }
  }
  return table(['Selector','Comparison','Δ points','Wins','Ties','Losses','Only selector','Only comparison'], rows);
}

function cost(trials) {
  const sets = [...selectors,'readme','code','reply','all'];
  return table(['Group','Attempts','Invalid','Usage records','Prompt bytes','Input','Cached input','Output','Reasoning'], sets.map(s => {
    const rows = trials.filter(r => s === 'all' || r.id.endsWith('.' + s));
    const sum = key => rows.reduce((v,r) => v + (r.usage?.[key] ?? 0), 0);
    return [s, rows.length, count(rows,'valid',false), rows.filter(r => r.usage).length,
      rows.reduce((v,r) => v + r.prompt.bytes, 0),
      ...['input_tokens','cached_input_tokens','output_tokens','reasoning_output_tokens'].map(sum)];
  }));
}

export function results({data, trials}) {
  const sections = [
    '# Recorded source choices',
    '[Plan](PLAN.md) · [Per-check evidence](TRIALS.md) · [Responses](answers.jsonl) · [Replay](REPLAY.md)',
    'R, C and A mean README, code and ask. Available counts selected sources containing reference evidence. Hits require a matching assessment and citation. Each question gets equal weight in the mean. Missed counts U on available evidence. Citation failed includes a missing probe answer. Unsupported counts definitive states at odds with the reference. Asking without an observed reply yields no observed hit.',
    'Paired differences use percentage points. Wins, ties and losses count questions. The final two columns identify individual checks with different outcomes.'
  ];
  for (const g of groups) {
    const panel = policiesFor(g,data);
    const group = panel.README.map(r => r.t);
    sections.push('## ' + title[g] + ' (' + group.length + ' checks on ' + new Set(group.map(t => t.task)).size + ' questions)');
    if (g === 'known') {
      sections.push(table(['Policy','R / C / A / stop','Spent an action','Missing'], Object.entries(panel).map(([p,rs]) =>
        [format(p), actions(rs), rs.filter(r => r.choice && r.choice !== 'STOP').length, count(rs,'choice',null)])));
      continue;
    }
    const union = group.filter(t => options.some(o => anchors[o][t.id]));
    const best = group.filter(t => options.some(o => evaluate(t,o,data).result === 'hit'));
    sections.push('Reference evidence on any offered source (' + union.length + ') — ' + names(union) +
      '. At least one observed hit (' + best.length + ') — ' + names(best) + '.', scoreTable(panel));
    if (g !== 'context') {
      sections.push(pairs(panel));
      const borderline = group.find(t => ['T05.computers','T08.hold'].includes(t.id));
      const usingCode = Object.entries(panel).filter(([,rs]) => rs.some(r => r.t === borderline && r.choice === 'CODE'));
      sections.push('If ' + borderline.id + ' also qualified in code, the available count would increase by one for ' +
        usingCode.map(([p]) => format(p)).join(', ') + '. Scores above use the original rule.');
    }
  }
  return page([...sections, '## Recorded cost', cost(trials),
    'Counts include retries. Input includes cached tokens and CLI context. Output includes reasoning tokens. Usage sums include only reported usage. Each shared source assessment appears once. Preflight, path selection, reference review, data acquisition and replay are excluded.']);
}

export function details({data, lines}) {
  const slug = {
    31208: 'tool-to-extract-text-from-multiple-urls-and-place-in-a-file',
    61360: 'which-software-or-api-is-best-for-extracting-information-from-pdf-and-save-to-ex',
    32019: 'an-open-source-cross-between-an-ide-and-a-text-editor'
  };
  const parts = ['# Source choices by question',
    '[Totals](RESULTS.md) · [Plan](PLAN.md) · [Citation rules](score.mjs) · [Recorded responses](answers.jsonl)',
    'Each linked choice or judgment opens its response. Match the item number in the reader array. S means supported, X contradicted and U unverified. A star marks reference availability. A hit requires the citation check too. A dash means no recorded reply. Settled controls are scored only on stopping. File links give the original sources, with reading limited to the first 16 KiB.'];
  const link = (id,label) => '[' + label + '](answers.jsonl#L' + lines[id].at(-1) + ')';
  const decision = (t,p) => {
    const choice = choose(t,p,data);
    const label = (choice ?? 'missing') + (evaluate(t,choice,data).result === 'hit' ? ' ✓' : '');
    return p === 'path' ? label : link(t.id + '.' + p,label);
  };
  const assessment = (t,o) => {
    const {assessment:a,source,result,available} = evaluate(t,o,data);
    if (!source) return '—';
    const label = a ? '#' + a.id + ' ' + a.state + (available ? ' ★' : '') : 'missing';
    return link(source,label) + (a && !['open','known'].includes(result) ? ' ' + result : '');
  };
  for (const {task, question, repo, sha, shown} of sources) {
    const base = 'https://github.com/' + repo + '/blob/' + sha + '/';
    const reply = replies.find(r => r.task === task);
    const se = 'https://softwarerecs.stackexchange.com/';
    const rows = targets.filter(t => t.task === task);
    const files = [...new Set(rows.map(t => t.path))];
    parts.push('## ' + task,
      '[Question ' + question + '](' + se + 'q/' + question + ') · [' + repo + '](' + base + 'README.md) · R' + shown.join(', R') +
      (reply ? ' · [Comment ' + reply.comment + '](' + se + 'questions/' + question + '/' + slug[question] +
        (question === reply.post ? '' : '/' + reply.post) + '#comment' + reply.comment + '_' + reply.post + ')' : ''),
      files.map((f,i) => (i+1) + '. [' + f + '](' + base + f + ')').join('\n'),
      table(['Check','Group','Path rule','Direct','Cue','README','File','Code','Reply'],
        rows.map(t => [t.id.split('.')[1], t.group, decision(t,'path'), ...selectors.map(p => decision(t,p)),
          assessment(t,'README'), files.indexOf(t.path) + 1, assessment(t,'CODE'), assessment(t,'ASK')])),
      rows.map(t => '- **' + t.id.split('.')[1] + '** — ' + t.need).join('\n'));
  }
  return page(parts);
}
