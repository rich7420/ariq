import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {describe, expect, it, vi} from 'vitest';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {readStudy, schedule} from '../../evals/unknown-unknowns/shortlist/study.mjs';
// @ts-expect-error plain JavaScript evaluation script without type declarations
import {collect, nextSend, pathFor, readPage, searchPage} from '../../evals/unknown-unknowns/shortlist/collect.mjs';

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
