import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {unpack} from '../../shortlist/score.mjs';
import {menu, mixed, names, visibility} from '../pages.mjs';
import {schedule} from '../study.mjs';
import {budgets, scheduleRuns} from './runs.mjs';

const sum = items => items.reduce((total, x) => total + x, 0);
const unique = items => new Set(items).size;
const tally = rows => ({n: rows.length, hits: sum(rows.map(r => r.result.hit))});

function question({id, repo, linkedAs}, runs) {
  const want = new Set([repo, linkedAs ?? repo].map(n => n.toLowerCase()));
  const model = runs.filter(r => r.policy === 'model').sort((a, b) => a.seed - b.seed);
  const completed = model.filter(r => r.result);
  const depth = {}, starts = {};
  for (const k of budgets) {
    depth[k] = tally(completed.filter(r => r.budget === k));
    const first = model.slice(0, k).map(r => r.first);
    starts[k] = first.every(Boolean) ? {
      keys: unique(first.map(p => p.key)),
      hit: Number(first.some(p => p.items.some(([name]) => want.has(name.toLowerCase())))),
    } : null;
  }

  const fixed = runs.filter(r => r.policy === 'fixed');
  const pairs = fixed.map(r => {
    const other = model.find(m => m.round === r.round && m.budget === 3);
    return {round: r.round, fixed: r.result, model: other.result};
  });
  const ten = completed.filter(r => r.budget === 10);
  const varying = ten.length < 2 ? null : menu.filter(k =>
    unique(ten.map(r => JSON.stringify(names(r.pages[k])))) > 1);
  const atTen = ten.map(r => ({round: r.round, actual: r.result.shown,
    canonical: visibility({pages: r.pages, want}, menu).shown}));
  return {id, depth, starts, fixed: tally(fixed.filter(r => r.result)), pairs, varying, atTen};
}

export function score(tasks, records) {
  const queries = new Map(schedule(tasks).map(p => [p.id + '/' + p.key, p.query]));
  const plan = scheduleRuns(tasks);
  if (records.length !== plan.length) throw Error('Missing or extra run');
  let sends = 0, modelSends = 0, calls = 0, tokens = 0;
  const failures = [];
  const runs = plan.map((spec, i) => {
    const r = records[i], {id, budget, policy} = spec;
    if (['id', 'round', 'budget', 'policy', 'seed'].some(k => r[k] !== spec[k]) || r.pages.length > budget)
      throw Error('Run does not match schedule');
    const pages = {}, keys = [];
    for (const [j, p] of r.pages.entries()) {
      const query = queries.get(id + '/' + p.key);
      if (!query || keys.includes(p.key) || (policy === 'fixed' && p.key !== mixed[j])) throw Error('Invalid choice');
      sends++;
      if (policy === 'model') modelSends++;
      if (policy === 'model' && j < 9) {
        if (!Number.isInteger(p.tokens) || p.tokens < 1) throw Error('Missing model call');
        calls++;
        tokens += p.tokens;
      }
      if (p.status !== 'ok') {
        if (j + 1 !== r.pages.length || p.status !== r.status) throw Error('Failed page must stop the run');
        break;
      }
      if (p.http !== 200 || !Array.isArray(p.items) || p.items.length > 10) throw Error('Invalid page');
      keys.push(p.key);
      pages[p.key] = {query, candidates: p.items.map(unpack)};
    }
    const first = r.pages[0]?.status === 'ok' ? r.pages[0] : null;
    if (r.status !== 'ok') {
      if (keys.length === budget) throw Error('Complete run marked as failed');
      failures.push({i, ...spec, status: r.status, sends: r.pages.length});
      return {...spec, result: null, first};
    }
    if (keys.length !== budget) throw Error('Incomplete run');
    const {repo, linkedAs} = tasks.find(t => t.id === id);
    const want = new Set([repo, linkedAs ?? repo].map(n => n.toLowerCase()));
    const {hit, shown} = visibility({pages, want}, keys);
    return {...spec, pages, result: {hit, shown}, first};
  });
  const tasksReport = tasks.map(t => question(t, runs.filter(r => r.id === t.id)));
  const paired = tasksReport.flatMap(t => t.pairs).filter(p => p.fixed && p.model);
  const compare = key => ({
    both: paired.filter(p => p.model[key] && p.fixed[key]).length,
    neither: paired.filter(p => !p.model[key] && !p.fixed[key]).length,
    modelOnly: paired.filter(p => p.model[key] && !p.fixed[key]).length,
    fixedOnly: paired.filter(p => !p.model[key] && p.fixed[key]).length,
  });
  return {planned: sum(plan.map(p => p.budget)), sends, modelSends, fixedSends: sends - modelSends,
    calls, tokens, failures, tasks: tasksReport, union: compare('hit'), top15: compare('shown')};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
  const inputs = read('inputs.json'), snapshot = JSON.parse(read('pages.json'));
  const seal = createHash('sha256').update(read('PLAN.md') + inputs).digest('hex');
  if (seal !== snapshot.seal) throw Error('Mismatched live study');
  const {attemptedCalls, inputTokens, unknownTokens} = snapshot;
  const report = score(JSON.parse(inputs), snapshot.runs);
  if (report.calls > attemptedCalls - unknownTokens || report.tokens > inputTokens) throw Error('Invalid cost record');
  console.log(JSON.stringify({...report, attemptedCalls, inputTokens, unknownTokens}, null, 2));
}
