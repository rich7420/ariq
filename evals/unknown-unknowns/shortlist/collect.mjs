// One writer per directory. Start records consume a slot even if the process stops mid-request.
import {appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
import {GitHubRestSource} from '../../../src/infrastructure/github/github-rest-source.ts';
import {readStudy} from './study.mjs';

const TIMEOUT = 30_000;

export async function searchPage(query, send = fetch) {
  let attempted = false, partial = false;
  const signal = AbortSignal.timeout(TIMEOUT);
  const response = {};
  const source = new GitHubRestSource({
    version: 'shortlist-eval',
    fetch: async (url, init) => {
      const res = await send(url, {...init, redirect: 'error'});
      response.http = res.status;
      response.remaining = res.headers.get('x-ratelimit-remaining');
      response.reset = res.headers.get('x-ratelimit-reset');
      response.retryAfter = res.headers.get('retry-after');
      return res;
    },
  });
  try {
    const candidates = await source.search(query, 10, {
      signal,
      onHttpRequest() {
        if (attempted) throw new Error('One send per page');
        attempted = true;
      },
      onPartialSearch() { partial = true; },
    });
    return {...response, status: partial ? 'partial' : 'ok', candidates};
  } catch (error) {
    if (!attempted) throw error;
    return {...response, status: 'failed', error: signal.aborted ? 'timeout' : error.name};
  }
}

export function nextSend(page) {
  if (!page) return 0;
  if (!page.finished) return page.started + 60_000;
  const limited = page.http === 403 || page.http === 429 || (page.remaining === '0' && !(Number(page.reset) > 0));
  const reset = (limited || page.remaining === '0') && Number(page.reset) * 1000;
  const retry = page.retryAfter && (Number.isFinite(+page.retryAfter)
    ? page.finished + Number(page.retryAfter) * 1000 : Date.parse(page.retryAfter));
  return Math.max(page.finished + (limited ? 60_000 : 6300), reset || 0, retry || 0);
}

export const pathFor = (dir, page) => join(dir, `${page.id}-${page.key}.jsonl`);
const line = record => JSON.stringify(record) + '\n';
const start = (file, record) => writeFileSync(file, line(record), {flag: 'wx', flush: true});

export function readPage(dir, page) {
  const path = pathFor(dir, page);
  if (!existsSync(path)) return;
  const [header, body, tail, ...extra] = readFileSync(path, 'utf8').split('\n');
  const first = JSON.parse(header);
  if (tail || extra.length || first.id !== page.id || first.key !== page.key || first.query !== page.query || !first.started)
    throw new Error(`Journal mismatch in ${path}`);
  // Only a newline-terminated second record commits a result. A partial write still spent the send.
  return tail === undefined ? {...first, status: 'interrupted'} : {...first, ...JSON.parse(body)};
}

export async function collect(dir, {pages, seal}, search = searchPage) {
  mkdirSync(dir, {recursive: true});
  const path = join(dir, 'run.json');
  if (!existsSync(path)) start(path, {started: Date.now(), seal});
  const run = JSON.parse(readFileSync(path, 'utf8'));
  if (run.seal !== seal || !Number.isFinite(run.started)) throw new Error('Study changed since collection started');
  const stop = run.started + 3 * 60 * 60 * 1000;
  let previous;
  for (const [i, page] of pages.slice(0, 600).entries()) {
    const saved = readPage(dir, page);
    if (saved) {
      previous = saved;
      continue;
    }
    const earliest = nextSend(previous);
    if (earliest + TIMEOUT > stop) break;
    while (Date.now() < earliest) await sleep(earliest - Date.now());
    const started = Date.now();
    if (started + TIMEOUT > stop) break;
    const path = pathFor(dir, page);
    start(path, {...page, started});
    const result = await search(page.query);
    previous = {...result, finished: Date.now()};
    appendFileSync(path, line(previous), {flush: true});
    if ((i + 1) % 30 === 0 || result.status !== 'ok') console.log(i + 1, page.id, page.key, result.status, result.http);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv.length !== 3) throw new Error('usage: node --experimental-transform-types collect.mjs <journal-directory>');
  await collect(process.argv[2], readStudy());
}
