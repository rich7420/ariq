import {checks, order, sources} from './panel.mjs';
import {passes} from './records.mjs';
import {assessment} from './score.mjs';

function cite(value, url) {
  if (value === 'U') return 'U';
  return value[0] + ' ' + value.slice(1).split(',').map(span =>
    '[' + span + '](' + url + '#L' + span.replace('-', '-L') + ')').join(', ');
}

function rating(run, id, seed, index) {
  const v = run.votes[seed][id];
  const {number, alias} = run.batches[id][index];
  const link = '[' + alias + '](votes.jsonl#L' + number + ')';
  if (!v) return 'Unavailable ' + link;
  const hit = id.endsWith('R') ? !v.marks.includes('O') && !v.extra.length
    : assessment(id, run.answers[id], v).exact;
  const text = [hit ? '✓' : '×', '`' + v.marks + '`', v.extra.length ? '+' + v.extra.length : '',
    v.target ? '→ ' + v.target : '', link];
  return text.filter(Boolean).join(' ');
}

export function trials(run) {
  const out = [
    '# Original requests and evidence checks', '',
    '[Recorded results](RESULTS.md) · [Protocol](PLAN.md) · [Machine-readable checks](reference.tsv)', '',
    'E is explicit and B is inferred. Marks follow the key order in each table. ' +
      'I means included in the request-only list. S, U, X and O mean supported, unverified, blocked and omitted. ' +
      'A checkmark denotes exact coverage of the list or exact gap sets. ' +
      'A number after + counts invented mandatory items. An arrow identifies the targeted check when unique.', '',
    'R is the request-only list. D is ordinary review. S adds a counterexample check. P also sees R. ' +
      'A trailing + on the answer id indicates forced follow-up. ' +
      'Open an answer id for the recorded reply and a coding id for its masked mapping. ' +
      'Look up the eight-character id in that batch. The two passes use different ids.', '',
    sources.map(({task}) => '[' + task + '](#' + task.toLowerCase() + ')').join(' · '), ''];
  for (const {task, question, repo, sha, doc, shown, truncated} of sources) {
    const url = 'https://github.com/' + repo + '/blob/' + sha + '/README.md';
    out.push('## ' + task, '',
      '[Question ' + question + '](https://softwarerecs.stackexchange.com/q/' + question + ') · ' +
      '[' + repo + '](' + url + ') · ' + doc + (truncated ? ' (16 KiB prefix)' : ''), '',
      'First lines ' + shown.join(', ') + '.', '',
      '| Key | Kind | Requirement | First | With remainder |',
      '| --- | --- | --- | --- | --- |');
    for (const {key, kind, need, first, full} of checks(task)) {
      out.push('| ' + [key, kind, need, cite(first, url), first === full ? '=' : cite(full,url)].join(' | ') + ' |');
    }
    out.push('', '| Answer | Decision | Next | Pass 14 | Pass 15 |','| --- | --- | --- | --- | --- |');
    for (const id of order.filter(x => x.startsWith(task)).sort((a,b) =>
      ['R','D','S','P','D+','S+','P+'].indexOf(a.slice(3)) - ['R','D','S','P','D+','S+','P+'].indexOf(b.slice(3)))) {
      const reply = run.answers[id];
      const action = id.length === 4 && reply.decision ? (reply.next ? 'Read' : 'Stop') : '—';
      const cols = ['[' + id + '](answers.jsonl#L' + run.responses[id] + ')', reply.decision ?? '—',
        action, ...passes.map((s,i) => rating(run,id,s,i))];
      out.push('| ' + cols.join(' | ') + ' |');
    }
    out.push('');
  }
  return out.join('\n');
}
