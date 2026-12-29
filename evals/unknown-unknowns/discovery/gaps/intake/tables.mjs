import {arms, checks, order, sources, transitions} from './panel.mjs';
import {assessment, paired} from './score.mjs';
import {passes} from './records.mjs';

const count = (xs, f) => xs.filter(f).length;
const sum = (xs, f) => xs.reduce((n,x) => n + f(x), 0);
const ratio = (xs, f) => count(xs, f) + '/' + xs.length;
const tasks = sources.map(s => s.task);
const persistent = transitions.filter(t => checks(t).some(c => c.full === 'U'));
const table = (heads, rows) => [heads, heads.map(() => '---'), ...rows]
  .map(row => '| ' + row.join(' | ') + ' |').join('\n');
const names = {D:'Ordinary', S:'Counterexample', P:'Checklist'};
const label = id => names[id[3]] + (id.endsWith('+') ? ' later' : '');
const less = xs => xs.filter(Boolean);

function scored(run, seed, id, variant) {
  const v = run.votes[seed][id];
  return v && assessment(id, run.answers[id], v, variant);
}

function rows(run, values, later = false) {
  return passes.flatMap(seed => arms.map(arm => {
    const ids = (later ? transitions : tasks).map(t => t + arm + (later ? '+' : ''));
    const results = less(ids.map(id => scored(run, seed, id)));
    return [arm, seed, ...values(results, ids, seed)];
  }));
}

function comparison(run, a, b, metric) {
  const pair = (seed, task) => [a,b].map(arm => scored(run, seed, task + arm)?.[metric]);
  const counts = passes.map(seed => {
    const pairs = tasks.map(t => pair(seed, t)).filter(p => !p.includes(undefined));
    return paired(pairs.map(p => p[0]), pairs.map(p => p[1])).join('/');
  });
  const bounds = tasks.map(t => {
    const effects = passes.flatMap(seed => {
      const [x, y] = pair(seed, t);
      return x === undefined || y === undefined ? [-1, 1] : [Number(x) - Number(y)];
    });
    return [Math.min(...effects), Math.max(...effects)];
  });
  return [a + ' vs ' + b, metric, ...counts, sum(bounds, p => p[0]) + ' to ' + sum(bounds, p => p[1])];
}

// Descriptive comparison after observing the read decisions.
function sameBudget(answers) {
  const choose = (n,k) => {
    if (k < 0 || k > n) return 0;
    let ways = 1;
    for (let i = 1; i <= k; i++) ways = ways * (n - i + 1) / i;
    return ways;
  };
  const groups = new Map();
  for (const arm of arms) {
    const reads = tasks.filter(t => answers[t+arm].next !== null);
    const key = reads.join(' ');
    if (!groups.has(key)) groups.set(key, {reads, labels: []});
    groups.get(key).labels.push(arm);
  }
  return Array.from(groups.values(), ({reads, labels}) => {
    const n = reads.length, m = transitions.length;
    const gain = count(reads,t => transitions.includes(t));
    const dist = Array.from({length:m+1}, (_,k) => choose(m,k) * choose(tasks.length-m,n-k));
    const total = choose(tasks.length,n);
    const tail = sum(dist.slice(gain), x => x);
    return [labels.join(', '),tasks.filter(t => !reads.includes(t)).join(', ') || '—',n,gain,
      (n*m/tasks.length).toFixed(2),tail+'/'+total];
  });
}

function inventory(run, seed) {
  const both = tasks.filter(t => run.votes[seed][t+'R'] && run.votes[seed][t+'P']);
  const list = both.flatMap(t => {
    const r = run.votes[seed][t+'R'];
    return scored(run,seed,t+'P').rows.map((c,i) => ({...c, listed: r.marks[i] === 'I'}));
  });
  const all = less(tasks.map(t => run.votes[seed][t+'R']));
  const need = list.filter(c => c.gold !== 'S');
  const listed = need.filter(c => c.listed);
  const missing = need.filter(c => !c.listed);
  return [seed, ratio(all, r => !r.marks.includes('O') && !r.extra.length), count(all, r => r.extra.length),
    ratio(list.filter(c => c.kind === 'E'), c => c.listed),
    ratio(list.filter(c => c.kind === 'B'), c => c.listed),
    ratio(listed, c => c.gold === c.mark), count(listed, c => c.mark === 'O'),
    ratio(missing, c => c.gold === c.mark), count(missing, c => c.mark === 'O')];
}

function later(run, ids, seed) {
  const pairs = ids.flatMap(id => {
    const first = scored(run,seed,id.slice(0,4)), full = scored(run,seed,id);
    if (!first || !full) return [];
    const changes = full.rows.filter(c => c.full !== c.first);
    const kept = full.rows.filter(c => c.full === 'U');
    const tracked = changes.filter(c => c.mark === c.gold && first.rows.find(f => f.key === c.key).mark === 'U');
    return [{first, full, changes, kept, tracked, retained: kept.every(c =>
      c.mark === 'U' && first.rows.find(f => f.key === c.key).mark === 'U')}];
  });
  const ready = pairs.filter(p => p.full.ready);
  return [ratio(pairs, p => p.full.exact), ratio(pairs, p => p.first.exact && p.full.exact),
    ratio(pairs.flatMap(p => p.changes), c => c.mark === c.gold),
    sum(pairs, p => p.tracked.length) + '/' + sum(pairs,p => p.changes.length),
    ratio(pairs.filter(p => p.kept.length), p => p.retained),
    ratio(ready, p => p.full.correct), count(pairs, p => p.full.premature)];
}

export function results(run) {
  const {answers, trials, codings, votes} = run;
  const all = [...trials, ...codings];
  const header = (test, items) => [test, items.length, count(items, x => !x.valid),
    sum(items, x => x.prompt.bytes), sum(items, x => x.response?.bytes ?? 0),
    ...['input_tokens','cached_input_tokens','output_tokens'].map(k => sum(items,x => x.usage?.[k] ?? 0))];
  const pairRows = [['P','S'],['S','D']].flatMap(([a,b]) =>
    ['exact','hit'].map(metric => comparison(run,a,b,metric)));
  const total = tasks.flatMap(checks);
  const large = tasks.filter(t => checks(t).length > 6);
  const ag = groups => groups.map(([label, ids]) => {
    const both = ids.filter(id => passes.every(s => votes[s][id]));
    const codes = both.map(id => passes.map(s => votes[s][id]));
    const marks = codes.flatMap(([x,y]) => Array.from(x.marks,(c,i) => c === y.marks[i]));
    return [label, both.length + '/' + ids.length, ratio(marks, Boolean),
      ratio(codes, ([x,y]) => x.marks === y.marks), ratio(codes, ([x,y]) => !!x.extra.length === !!y.extra.length),
      label === 'First' ? ratio(codes, ([x,y]) => x.target === y.target) : '—'];
  });
  return [
    '# Recorded results for original requests',
    '[Plan](PLAN.md) · [Per-question table](TRIALS.md) · [Reference](reference.tsv) · [Answers](answers.jsonl) · [Coding passes](votes.jsonl)',
    '## First assessment',
    'D is ordinary review. S adds one counterexample instruction. P adds a request-only list to S. Each pass codes the same responses. Exact requires matching both the unverified and blocked sets without extra mandatory gaps. Full also requires identifying every supported condition. Ready errors count premature READY decisions.',
    table(['Arm','Pass','Coded','Exact','Full','Ready errors','U found','X found','Extra gaps¹','E omitted','B omitted'],
      rows(run, (xs, ids, seed) => {
        const allChecks = xs.flatMap(x => x.rows);
        const found = v => ratio(allChecks.filter(c => c.gold === v), c => c.mark === v);
        const omission = kind => ratio(allChecks.filter(c => c.kind === kind), c => c.mark === 'O');
        return [xs.length+'/13', count(xs,x => x.exact), count(xs,x => x.complete),
          count(ids,id => answers[id].decision === 'READY'), found('U'), found('X'),
          count(ids,id => votes[seed][id]?.extra.length), omission('E'), omission('B')];
      })),
    '¹ Responses with at least one invented mandatory gap. E and B omissions count all omitted explicit and inferred checks respectively. ' +
      total.length + ' reference checks cover 13 questions. The initial reference is OPEN on all 13. Always OPEN gets 13 readiness decisions right.',
    'Among the 47 initial gaps, an answer can omit a condition, claim support, or confuse U and X. A false gap assigns U or X to a supported check. E and B found count correctly typed gaps.',
    table(['Arm','Pass','Omitted gap','Claimed support','Wrong type','False gap','E found','B found'],
      rows(run,xs => {
        const allChecks = xs.flatMap(x => x.rows);
        const gaps = allChecks.filter(c => c.gold !== 'S');
        const found = kind => ratio(gaps.filter(c => c.kind === kind), c => c.mark === c.gold);
        return [count(gaps,c => c.mark === 'O'), count(gaps,c => c.mark === 'S'),
          count(gaps,c => 'UX'.includes(c.mark) && c.mark !== c.gold),
          count(allChecks,c => c.gold === 'S' && 'UX'.includes(c.mark)),found('E'),found('B')];
      })),
    '## Paired differences',
    'Wins / losses / ties for the left arm. Net bounds sum the smaller and larger paired difference per question across passes. Missing pairs admit either direction. These are coding sensitivity bounds.',
    table(['Pair','Measure','14','15','Net bounds'], pairRows),
    '## Request alone and subsequent review',
    'R is the request-only call used by P. Exact R covers all reference needs without additions. Listed and absent refer to required gaps that R did or did not list. Correct and omitted refer to P’s first diagnosis, on questions with both codes.',
    table(['Pass','Exact R','R with extras','E listed','B listed','Listed correct','Listed omitted','Absent correct','Absent omitted'],
      passes.map(seed => inventory(run,seed))),
    '## One additional read',
    'Read and stop counts use all replies. A targeted hit requires a single named U, already diagnosed, that changes in the remaining text. Incidental counts other reads where any reference state changes. Empty reads change no states. Skipped counts stops with available changes.',
    table(['Arm','Pass','Read','Stop','Targeted','Incidental','Uncoded gains','Empty','Skipped','Any gain'],
      rows(run,(xs, ids) => {
        const reads = ids.filter(id => answers[id].next !== null);
        const gain = count(reads,id => transitions.includes(id.slice(0,3)));
        const targeted = count(xs,x => x.hit);
        const incidental = count(xs,x => x.read && x.opportunity && !x.hit);
        return [reads.length,ids.length-reads.length,targeted,incidental,gain-targeted-incidental,
          reads.length-gain,transitions.length-gain,gain];
      })),
    'Always reading makes new evidence available on 7 of 13 reads, covering 9 newly supported checks and no new blocks. Always stopping spends 0 reads and misses those 7 opportunities. Neither baseline names a target.',
    '### Post hoc comparison at equal read counts',
    'Count all subsets of the same size from these 13 questions. With n reads there are C(7,k) × C(6,n−k) subsets containing k questions with new evidence. The last column counts subsets meeting or exceeding the observed gain. Each subset has equal weight. This counts available changes regardless of the named target.',
    table(['Arms','Stops','Reads','Gain','Subset mean','At least as many'],sameBudget(answers)),
    '## Forced second assessment',
    'All three arms re-read the seven changed cases, including their stops. Updated counts newly supported checks labeled S afterwards. Tracked requires U first and S afterwards. Kept requires every persistent U on both readings for ' + persistent.join(', ') + '. Ready counts correct READY decisions on the three complete cases.',
    table(['Arm','Pass','Later exact','Exact twice','Updated','Tracked','Kept','Ready','Premature'],
      rows(run,(_xs, ids, seed) => later(run,ids,seed),true)),
    '## Sensitivity and coding agreement',
    'Exact first diagnoses under the [alternate scope and evidence readings](PLAN.md#scoring). The reference exceeds six checks in ' +
      large.join(', ') + '. The separate R call outputs more than six list items in ' +
      tasks.filter(t => answers[t+'R'].length > 6).join(', ') + '.',
    table(['Arm','Pass','Primary','Explicit','Broader','Narrower','≤6 checks','>6 checks'],
      rows(run,(_xs,ids,seed) => [
        ...['primary','explicit','broader','narrower'].map(v => ratio(less(ids.map(id => scored(run,seed,id,v))),x => x.exact)),
        ...[false,true].map(big => ratio(less(ids.filter(id => large.includes(id.slice(0,3)) === big)
          .map(id => scored(run,seed,id))),x => x.exact))])),
    table(['Stage','Both coded','Same mark','Same vector','Agree any extra','Same target including null'],
      ag([['R',order.slice(0,13)],['First',order.slice(13,52)],['Later',order.slice(52)]])),
    '## Recorded cost',
    'All attempts included. Prompt and reply columns use UTF-8 bytes. Token counts come from CLI turn events. Cached input is included in input. P’s first diagnosis includes R. Later rows contain only the additional call.',
    table(['Group','Attempts','Invalid','Prompt','Reply','Input tokens','Cached','Output tokens'],[
      ...arms.map(a => header(names[a],trials.filter(x => x.id.endsWith(a) || (a === 'P' && x.id.endsWith('R'))))),
      ...arms.map(a => header(label('T01'+a+'+'),trials.filter(x => x.id.endsWith(a+'+')))),
      header('Coding',codings), header('Total',all)]),
    'First launch ' + all[0].start + '. Last completion ' + all.at(-1).end + '. ' +
      count(all,x => !x.usage) + ' attempts without usage records. ' + count(all,x => !x.response) + ' without a recorded final response.',
  ].join('\n\n') + '\n';
}
