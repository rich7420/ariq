// Logical passage numbers are chosen before transport. The oracle never needs
// to match normalized queries, URLs, capabilities or locators to receipts.
function sampler(seed, index) {
  let state = (seed * 256 + index) ^ 0x1a31c18d;
  return size => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) % size;
  };
}

const first = 'export documents';
const options = [
  {label: 'Tables', evidence: 'e1', query: 'table export'},
  {label: 'Charts', evidence: 'e2', query: 'chart export'}
];
const lead = n => ({url: 'https://example.org/manual/' + n, kind: 'docs',
  capability: 'Export files', level: 'lead'});
const source = (n, links = {}, route = n % 2) => ({...lead(route), level: 'inspected',
  locator: 'Section ' + n, ...links});

export function history(seed, index) {
  const draw = sampler(seed, index);
  const depth = ['quick', 'standard', 'deep'][draw(3)];
  const budget = {quick: 2, standard: 5, deep: 10}[depth];
  const routes = ['tables:export', 'charts:export'];
  if (draw(2)) routes.reverse();
  const open = 'tables:offline';
  const extra = 'charts:offline';
  const mode = ['direct', 'same_batch', 'later'][draw(3)];
  const question = draw(5);
  const side = draw(2) ? 'supports' : 'rulesOut';
  const other = side === 'supports' ? 'rulesOut' : 'supports';
  const calls = [];
  function emit(step, fields, expect) {
    const args = {activated: true, step, ...(calls.length ? {sessionId: '$session'} : {depth}), ...fields};
    calls.push({args, expect: {remainingSearches: budget - 1, ...expect}});
  }
  const passages = new Map();
  const checks = [...routes];
  function report() {
    return checks.map(id => {
      const links = {};
      for (const sign of ['supports', 'rulesOut']) {
        const ids = [...passages.values()].filter(p => p[sign].has(id)).map(p => p.id);
        if (ids.length) links[sign] = ids;
      }
      const state = links.supports && links.rulesOut ? 'conflicting' :
        links.supports ? 'reported_support' : links.rulesOut ? 'reported_block' : 'unresolved';
      return {id, state, ...links};
    });
  }
  let ignored = 0;
  function record(step, fields, rows, last = false) {
    const added = [], upgraded = [];
    let duplicates = 0;
    for (const [n, row] of rows) {
      if (!passages.has(n)) {
        const id = 'e' + (1 + passages.size);
        passages.set(n, {id, supports: new Set(), rulesOut: new Set()});
        added.push({id, level: row.level});
      }
      const p = passages.get(n);
      if (p.row && p.row.level === 'inspected') {
        duplicates++;
      } else {
        const {supports, rulesOut, url, ...rest} = row;
        const created = added.find(a => a.id === p.id);
        if (created) created.level = row.level;
        else upgraded.push(p.id);
        p.row = {id: p.id, source: url, ...rest};
      }
      for (const sign of ['supports', 'rulesOut']) {
        for (const id of row[sign] ?? []) p[sign].add(id);
      }
    }
    ignored += duplicates;
    emit(step, {...fields, sources: rows.map(([, row]) => row)}, {
      status: 'recorded', requirements: report(), added, upgraded, duplicates,
      newInformationGained: !!(added.length + upgraded.length),
      followedProposedQuery: last && next ? true : null,
      remainingSearches: budget - (last ? 2 : 1)
    });
  }
  let next;
  if (draw(2)) emit('plan', {query: first}, {status: 'planned'});
  const primary = source(0, {[side]: [routes[0]]});
  const start = [[0, mode === 'direct' ? primary : lead(0)], [1, source(1)], [2, lead(2)]];
  if (mode === 'same_batch') start.push([0, primary]);
  record('observe', {query: first, requirements: routes}, start);
  if (mode === 'later') record('inspect', {query: first}, [[0, primary]]);
  checks.push(open);
  emit('observe', {query: ' EXPORT   documents ', requirements: [open], sources: [lead(7)]},
    {status: 'duplicate', code: 'already_reported', requirements: report()});
  if (question) {
    emit('question', {dimension: 'output', prompt: 'Which output?', options}, {status: 'ask'});
    const answer = [{}, {choice: 1}, {choice: 2}, {skip: true},
      {freeAnswer: 'Both formats', newQuery: 'combined export'}][question];
    next = answer.newQuery ?? options[answer.choice - 1]?.query;
    emit('answer', answer, {status: 'answered',
      ...(next ? {nextPublicQuery: next} : {continueWithoutQuestion: true})});
  }
  const follow = next ?? 'export samples';
  const rejectAt = calls.length;
  const bad = draw(3);
  const rejected = 'tables:preview';
  const attempt = source(90, {supports: [rejected]});
  const second = [source(90, {rulesOut: [rejected]}),
    source(91, {supports: ['unknown:export']}), {...lead(1), supports: [rejected]}][bad];
  const reject = {activated: true, sessionId: '$session', requirements: [rejected],
    sources: [attempt, second], ...(draw(2) ? {step: 'observe', query: follow} : {step: 'inspect', query: first})};
  const code = ['contradictory_receipt', 'invalid_requirement_link', 'matching_inspection_required'][bad];

  checks.push(extra);
  const count = 1 + draw(7);
  const rows = [[4, source(4, {[other]: [routes[0]]})],
    [0, {...primary, capability: ' EXPORT   files ', locator: ' Section 0 ', [other]: [routes[1]]}]];
  for (let n = 5; n < count + 5; n++) {
    const sign = draw(2) ? 'supports' : 'rulesOut';
    const check = [...routes, extra][draw(3)];
    const row = [n, source(n, {[sign]: [check]}, draw(2))];
    rows.push(row);
    if (draw(2)) rows.push(row);
  }
  for (let i = rows.length - 1; i > 0; i--) {
    const j = draw(i + 1);
    [rows[i], rows[j]] = [rows[j], rows[i]];
  }
  while (rows.length) record('inspect', {query: first, requirements: [extra]},
    rows.splice(0, 1 + draw(8)));
  const outcome = ['empty', 'unavailable', 'results'][draw(3)];
  record('observe', {query: follow, outcome}, outcome === 'results' ? [[0, primary]] : [], true);
  const evidence = [...passages.values()].map(p => p.row);
  const requirements = report();
  const limited = [{format: 'compact'}, {format: 'full', picks: ['e3']},
    {format: 'compact', picks: [evidence.at(-1).id, 'e2', 'e3', 'e1']}][draw(3)];
  const finish = {status: 'finished', requirements, searchesReported: 2,
    questions: Number(!!question), pendingQuestion: false, unperformedFollowup: false,
    semanticAssessment: 'unknown_not_evaluated_by_tool', forgotten: true,
    evidenceSummary: {searchesReported: 2, newReceiptsAdded: evidence.length,
      receiptsUpgraded: Number(mode === 'later'), duplicateReceiptsIgnored: ignored, noGainSearches: 1,
      inspectedCount: evidence.length - 1, leadCount: 1, unavailableSearches: Number(outcome === 'unavailable')}};
  return {calls, rejectAt, reject, code, finish, evidence, limited, mode, depth, outcome};
}
