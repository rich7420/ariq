import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {describe, expect, it, vi} from 'vitest';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {readStudy, schedule} from '../../evals/unknown-unknowns/shortlist/study.mjs';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {collect, nextSend, pathFor, readPage, searchPage} from '../../evals/unknown-unknowns/shortlist/collect.mjs';

// @ts-expect-error plain JavaScript evaluation script without type declarations
import {pack, project, readRecords, score, unpack} from '../../evals/unknown-unknowns/shortlist/score.mjs';
import {demotionReasons, mergeResults, type Candidate} from '../../src/domain/candidate.ts';

const queries = ['draw diagrams', 'graph layout', 'vector graphics'];
const answers = [{id: 1, repo: 'a/one'}, {id: 2, repo: 'b/two'}];
const tasks = answers.map(({id}) => ({id, queries}));

describe('shortlist collection', () => {
  it('alternates adjacent pairs and never shares sends across questions', () => {
    const pages = schedule(tasks, answers);
    expect(pages.map((p: {key: string}) => p.key)).toEqual(
      ['A1', 'R1', 'A2', 'R2', 'A3', 'R3', 'R1', 'A1', 'R2', 'A2', 'R3', 'A3']);
    expect(pages[6]).toEqual({id: 2, key: 'R1', query: 'draw diagrams in:name,description,topics,readme'});
    expect(readStudy().pages).toHaveLength(558);
    expect(() => schedule(tasks, answers.slice(1))).toThrow(/Missing answer/);
    expect(() => schedule(tasks, [answers[0], {id: 2, repo: 'A/One'}])).toThrow(/Duplicate repository/);
    expect(() => schedule([{id: 1, queries: ['user:me diagrams', ...queries.slice(1)]}], [answers[0]])).toThrow(/Invalid terms/);
  });

  it('sends ten public results per query without credentials and retains complete empty pages', async () => {
    const send = vi.fn(async (_url: string, _init: RequestInit) => Response.json({items: []}));
    expect(await searchPage('draw diagrams', send)).toMatchObject({status: 'ok', candidates: []});
    const [url, init] = send.mock.calls[0]!;
    const params = new URL(url).searchParams;
    expect(params.get('q')).toBe('draw diagrams is:public');
    expect(params.get('per_page')).toBe('10');
    expect(new Headers(init.headers).has('authorization')).toBe(false);
    expect(init.redirect).toBe('error');
  });

  it('keeps the first limit response and prevents the client from sending a retry', async () => {
    const send = vi.fn(async () => new Response('', {status: 429, headers: {'retry-after': '0'}}));
    const result = await searchPage('draw diagrams', send);
    expect(send).toHaveBeenCalledTimes(1);
    expect(result).toMatchObject({status: 'failed', http: 429, retryAfter: '0'});
    expect(nextSend({...result, finished: 1000})).toBe(61_000);
    expect(nextSend({...result, finished: 1000, retryAfter: '90'})).toBe(91_000);
    expect(nextSend({finished: 1000, remaining: '0', reset: '99'})).toBe(99_000);
    expect(nextSend({finished: 1000, remaining: '1', reset: '99'})).toBe(7300);
    expect(nextSend({finished: 1000, remaining: '0', reset: null})).toBe(61_000);
  });

  it('distinguishes partial pages, transport failures and malformed listings from empty results', async () => {
    const search = (data: unknown) => searchPage('draw diagrams', async () => Response.json(data));
    expect((await search({items: [], incomplete_results: true})).status).toBe('partial');
    expect((await search({items: [{}]})).status).toBe('partial');
    expect((await search({})).status).toBe('failed');
    expect(await searchPage('draw diagrams', async () => { throw new Error('offline'); }))
      .toMatchObject({status: 'failed', error: 'SourceNetworkError'});
  });

  it('resumes only unsent pages within the original deadline', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'shortlist-'));
    try {
      const pages = schedule(tasks, answers).slice(0, 2);
      const run = {pages, seal: 'test'};
      const search = vi.fn(async () => ({status: 'failed'}));
      const started = Date.now() - 90_000;
      writeFileSync(join(dir, 'run.json'), JSON.stringify({started, seal: run.seal}));
      writeFileSync(pathFor(dir, pages[0]), JSON.stringify({...pages[0], started}));
      expect(readPage(dir, pages[0]).status).toBe('interrupted');
      writeFileSync(pathFor(dir, pages[0]), JSON.stringify({...pages[0], started}) + '\n{"http":2');
      await collect(dir, run, search);
      await collect(dir, run, search);
      expect(search).toHaveBeenCalledExactlyOnceWith(pages[1].query);
      expect(readPage(dir, pages[0]).status).toBe('interrupted');
      expect(readPage(dir, pages[1]).status).toBe('failed');
      await expect(collect(dir, {...run, seal: 'changed'}, search)).rejects.toThrow(/Study changed/);
      writeFileSync(join(dir, 'run.json'), JSON.stringify({started: 1, seal: run.seal}));
      await collect(dir, {...run, pages: schedule(tasks, answers)}, search);
      expect(search).toHaveBeenCalledTimes(1);
    } finally {
      rmSync(dir, {recursive: true, force: true});
    }
  });
});

const repo = (name: string, extra: Partial<Candidate> = {}): Candidate => ({
  name, stars: 1, description: null, topics: [], archived: false, url: '', pushedAt: '', license: null, language: null, ...extra,
});
function sample(n = 1) {
  const links = Array.from({length: n}, (_, i) => ({id: i + 1, repo: `new/repo${i}`, linkedAs: `old/repo${i}`}));
  const pages = schedule(links.map(({id}) => ({id, queries})), links);
  const records: {id: number; key: string; http: number; status: string; items: unknown[]}[] = pages.map(
    ({id, key}: {id: number; key: string}) => ({id, key, http: 200, status: 'ok', items: []}),
  );
  return {study: {pages, answers: links}, records};
}

describe('shortlist replay', () => {
  it('reproduces the recorded recovery counts and paired standard result', () => {
    const study = readStudy();
    const result = score(study, readRecords(study.seal));
    expect(result).toMatchObject({
      n: 93, decision: 'threshold_not_met', missing: [], unusable: [],
      counts: {empty: 3, nonempty: 555, missing: 0, interrupted: 0, failed: 0, partial: 0},
    });
    expect(result.standard.Mixed).toMatchObject({
      wins: [86790, 53714, 3653, 30534, 35560, 32093], losses: [81417, 28378, 19731], net: 3, p: 0.5078125,
    });
    for (const [view, counts] of Object.entries({
      standard: [25, 28, 26], union10: [27, 31, 27], quick: [19, 21, 20], union5: [23, 28, 25],
    })) {
      expect(['A', 'Mixed', 'R'].map(arm => result[view][arm].hits.length)).toEqual(counts);
    }
  });

  it('rejects snapshot halves from different runs of the same study', () => {
    const dir = mkdtempSync(join(tmpdir(), 'shortlist-'));
    try {
      const files = [1, 2].map(i => join(dir, i + '.json'));
      files.forEach((file, i) => writeFileSync(file, JSON.stringify({seal: 'test', started: i + 1, pages: []})));
      expect(() => readRecords('test', files)).toThrow(/different runs/);
      expect(() => readRecords('changed', files)).toThrow(/match plan/);
    } finally {
      rmSync(dir, {recursive: true, force: true});
    }
  });

  it('uses the accepted repository or its alias and selects the intended pages even when R ran first', () => {
    const {study, records} = sample(2);
    for (const r of records) {
      if (r.key === 'R1') r.items = [pack(repo('OLD/Repo0'))];
      if (r.key === 'A1') r.items = [pack(repo('other/repo0'))];
      if (r.key === 'R2') r.items = [pack(repo('New/REPO1'))];
    }
    const result = score(study, records.reverse());
    expect(result.standard.A.hits).toEqual([]);
    expect(result.standard.R.hits).toEqual([1, 2]);
    expect(result.standard.Mixed).toMatchObject({hits: [2], wins: [2], losses: [], p: 1});
    expect(result.decision).toBe('inconclusive');
  });

  it('excludes a whole pair on missing, partial, failed or interrupted sends and retains real empties', () => {
    const {study, records} = sample(5);
    records[6]!.status = 'partial';
    records[12]!.status = 'failed';
    records[18]!.status = 'interrupted';
    records.pop();
    expect(score(study, records)).toMatchObject({
      n: 1, missing: [5], unusable: [2, 3, 4],
      counts: {empty: 26, nonempty: 0, missing: 1, failed: 1, partial: 1, interrupted: 1},
    });
    expect(() => score(study, [...records, records[0]])).toThrow(/Duplicate attempt/);
    records[0]!.http = 429;
    expect(() => score(study, records)).toThrow(/Invalid result/);
  });

  it('distinguishes ten and five per page from the standard and quick caps', () => {
    const {study, records} = sample(1);
    for (const r of records) r.items = Array.from({length: 10}, (_, i) => pack(repo(`other/${r.key}-${i}`)));
    records.find(r => r.key === 'A1')!.items[9] = pack(repo('new/repo0'));
    records.find(r => r.key === 'R3')!.items[4] = pack(repo('new/repo0'));
    const result = score(study, records);
    expect(result.union10.A).toEqual({hits: [1], presented: 30});
    expect(result.standard.A).toEqual({hits: [], presented: 15});
    expect(result.union5.A.hits).toEqual([]);
    expect(result.standard.Mixed.hits).toEqual([1]);
    expect(result.union5.R.hits).toEqual([1]);
    expect(result.quick.R.hits).toEqual([]);
    expect(result.quick.Mixed.presented).toBe(8);
  });

  it('preserves demotions per occurrence, including the first spelling of a repeated repository', () => {
    const clues = [
      repo('a/b', {stars: 0, description: ' '.repeat(250), isTemplate: true}),
      repo('c/d', {stars: 0, topics: ['useful'], sizeKb: 0}),
      repo('e/f', {fork: true, archived: true}),
      repo('g/h', {stars: 0, description: 'useful', isTemplate: true}),
    ];
    for (const c of clues) expect(demotionReasons(unpack(pack(c)))).toEqual(demotionReasons(c));
    const batches = [{query: 'first', candidates: clues},
      {query: 'second', candidates: [repo('A/B'), ...Array.from({length: 9}, (_, i) => repo('keep/' + i))]}];
    const compact = batches.map(b => ({...b, candidates: b.candidates.map(c => unpack(pack(c)))}));
    expect([...project(compact, 'standard').shown]).toEqual(mergeResults(batches, 15).map(c => c.name.toLowerCase()));
    expect([...project(compact, 'standard').shown].at(-3)).toBe('a/b');
  });

  it('applies the sample size, paired ratio and exact test before advancing', () => {
    const run = (n: number, wins: number, losses: number) => {
      const {study, records} = sample(n);
      for (const r of records) {
        if (r.id <= wins + losses && r.key === (r.id <= wins ? 'R2' : 'A2')) r.items = [pack(repo('new/repo' + (r.id - 1)))];
      }
      return score(study, records);
    };
    expect(run(79, 6, 0).decision).toBe('inconclusive');
    expect(run(80, 5, 0).decision).toBe('threshold_not_met');
    expect(run(80, 38, 20).decision).toBe('threshold_not_met');
    expect(run(80, 6, 0)).toMatchObject({decision: 'advance', standard: {Mixed: {deltaPP: 7.5, p: 0.03125}}});
  });
});
