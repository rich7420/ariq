import {readFileSync} from 'node:fs';
import {expect, it} from 'vitest';
import {Explorations, type Explore, type Source} from '../../src/application/exploration.ts';

const data = JSON.parse(readFileSync(new URL('../../evals/unknown-unknowns/data/dev-results.json', import.meta.url), 'utf8'));
const initial = 'markdown editor javascript';
const neutral = initial + ' in:name,description,topics,readme';
const source = 'code highlighting textarea';
const formatted = 'wysiwyg markdown editor';
const render = 'topic:gfm';

function page(query: string): Source[] {
  const {status, repos} = data.searches[query];
  expect(status).toBe('ok');
  return repos.slice(0, 5).map(({name}: {name: string}) => ({
    url: 'https://github.com/' + name.toLowerCase(), kind: 'repository', level: 'lead', capability: 'editor or renderer candidate',
  }));
}

function session(mode: 'settled' | 'lookup' | 'choice' = 'choice') {
  const svc = new Explorations();
  const leads = page(initial);
  const first = svc.call({activated: true, depth: 'standard', step: 'observe', query: initial, sources: leads,
    facts: mode === 'settled' ? [{key: 'editing', basis: 'confirmed_now', note: 'Keep the source textarea'}] : []});
  expect(first.status).toBe('recorded');
  const run = (args: Omit<Explore, 'activated'>) =>
    svc.call({activated: true, sessionId: first.sessionId as string, ...args});
  const inspect = (i: number, locator: string) => ({...leads[i]!, level: 'inspected' as const, locator});
  expect(leads[0]!.url).toBe('https://github.com/sparksuite/simplemde-markdown-editor');
  expect(leads[4]!.url).toBe('https://github.com/outline/rich-markdown-editor');
  const receipts = [inspect(0, 'README.md L80-81')];
  if (mode === 'choice') receipts.push(inspect(4, 'README.md L8-10'));
  expect(run({step: 'inspect', query: initial, sources: receipts})).toMatchObject({
    upgraded: mode === 'choice' ? ['e1', 'e5'] : ['e1'], remainingSearches: 4,
  });
  return run;
}

const ask: Omit<Explore, 'activated'> = {step: 'question', dimension: 'editing', prompt: 'Which editing surface should the fallback offer?', options: [
  {evidence: 'e1', label: 'Highlight source in a textarea', query: source},
  {evidence: 'e5', label: 'Edit rendered content', query: formatted},
]};

it.each(['settled', 'lookup'] as const)('allows a direct answer after one README check (%s)', mode => {
  const run = session(mode);
  const end = run({step: 'finish', format: 'full'});
  expect(end).toMatchObject({questions: 0, searchesReported: 1, evidenceSummary: {inspectedCount: 1}});
  expect(end.facts).toHaveLength(mode === 'settled' ? 1 : 0);
});

it('can skip and finish immediately without reserving a second search', () => {
  const run = session();
  expect(run(ask).status).toBe('ask');
  expect(run({step: 'answer', skip: true})).toMatchObject({continueWithoutQuestion: true, remainingSearches: 4});
  const end = run({step: 'finish', format: 'full'});
  expect(end).toMatchObject({questions: 1, searchesReported: 1, unperformedFollowup: false});
  expect(end.evidence).toHaveLength(5);
});

it.each([
  {answer: null, query: neutral, added: 2, exclusive: 0},
  {answer: {skip: true}, query: neutral, added: 2, exclusive: 0},
  {answer: {choice: 1}, query: source, added: 5, exclusive: 5},
  {answer: {choice: 2}, query: formatted, added: 4, exclusive: 3},
  {answer: {freeAnswer: 'Just render a preview', newQuery: render}, query: render, added: 4, exclusive: 4},
])('replays D46 with $answer and $query', ({answer, query, added, exclusive}) => {
  const run = session();
  const selected = answer !== null && !('skip' in answer);
  if (answer) {
    expect(run(ask).status).toBe('ask');
    const response = run({step: 'answer', ...answer});
    expect(response.status).toBe('answered');
    expect(response.nextPublicQuery).toBe(selected ? query : undefined);
  }
  expect(run({step: 'observe', query, sources: page(query)})).toMatchObject({
    remainingSearches: 3, followedProposedQuery: selected ? true : null,
  });
  const end = run({step: 'finish', format: 'full'});
  expect(end).toMatchObject({questions: answer ? 1 : 0, searchesReported: 2, unperformedFollowup: false});
  const seen = new Set(page(initial).map(r => r.url));
  const baseline = new Set(page(neutral).map(r => r.url));
  const extra = (end.evidence as {source: string}[]).filter(r => !seen.has(r.source));
  expect(extra).toHaveLength(added);
  expect(extra.filter(r => !baseline.has(r.source))).toHaveLength(exclusive);
});
