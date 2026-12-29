import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {appendFileSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createInterface} from 'node:readline';
import {hash, read} from '../study.mjs';
import {repo, rev, file, source} from './fixture.mjs';

const [app, input, trace] = process.argv.slice(2);
assert(app && input, 'node run.mjs <built checkout> <pinned file> [new trace path]');
const server = resolve(app, 'dist/server.mjs');
const bundle = hash(readFileSync(server));
assert.equal(bundle, JSON.parse(read('../fuzz/results.json')).bundle);
const lines = source(input).toString('utf8').replace(/\n$/, '').split('\n');
assert.equal(lines.length, file.lines);
const zoom = [[269, 284], [427, 474], [478, 492]];
const width = [385, 414];
const child = spawn(process.execPath, ['--import', new URL('fixture.mjs', import.meta.url).href, server],
  {stdio: ['pipe', 'pipe', 'inherit'], env: {ARIQ_ANONYMOUS: '1', ARIQ_SLICE_FIXTURE: resolve(input)}});
const done = once(child, 'exit');
const replies = createInterface({input: child.stdout})[Symbol.asyncIterator]();
let id = 0;
async function rpc(method, params) {
  const message = {jsonrpc: '2.0', id: ++id, method, params};
  const timer = setTimeout(() => child.kill(), 15000);
  try {
    child.stdin.write(JSON.stringify(message) + '\n');
    const next = await replies.next();
    assert(!next.done, 'server closed');
    const reply = JSON.parse(next.value);
    if (trace) appendFileSync(trace, JSON.stringify({message, reply}) + '\n', {flag: id === 1 ? 'wx' : 'a'});
    assert.equal(reply.id, id);
    assert(!reply.error && !reply.result.isError, JSON.stringify(reply.error ?? reply.result.content?.[0]?.text?.slice(0, 200)));
    return reply.result;
  } finally {
    clearTimeout(timer);
  }
}

async function inspect(sessionId, range = {}) {
  const args = {repo, path: file.path, ref: rev, sessionId, depth: 'standard', outputMode: 'full', ...range};
  const reply = await rpc('tools/call', {name: 'ariq_read_file', arguments: args});
  const r = JSON.parse(reply.content[0].text);
  assert.equal(r.status, 'ok');
  const start = range.startLine ?? 1;
  const end = Math.min(file.lines, start + (range.maxLines ?? 400) - 1);
  assert.deepEqual([r.startLine, r.endLine, r.totalLines, r.sizeBytes, r.truncated],
    [start, end, file.lines, file.full.bytes, end < file.lines]);
  assert.equal(r.pinnedCommitSha, rev);
  assert.equal(r.permalink, 'https://github.com/' + repo + '/blob/' + rev + '/' + file.path + '#L' + start + '-L' + end);
  assert.equal(r.gaps.length, Number(r.truncated));
  assert.deepEqual(r.callExceededReasons, []);
  const actual = r.content.split('\n').slice(1, -1);
  const expected = lines.slice(start - 1, end).map((line, i) =>
    String(i + start).padStart(String(end).length) + ' | ' + line);
  assert.deepEqual(actual, expected);
  const {toolCalls, requestsMade, filesRead, bytesRead} = r.budget.used;
  const contains = ([first, last]) => start <= first && last <= end;
  return {start, end, truncated: r.truncated, gaps: r.gaps.length, priorGaps: r.budget.priorGapCount,
    toolCalls, requestsMade, filesRead, bytesRead, contentBytes: Buffer.byteLength(r.content),
    register: contains(zoom[0]), delegate: contains(zoom[1]), handler: contains(zoom[2]),
    allZoom: zoom.every(contains), initialFit: contains(width)};
}

try {
  await rpc('initialize', {protocolVersion: '2025-03-26', capabilities: {}, clientInfo: {name: 'slice-check', version: '1'}});
  child.stdin.write(JSON.stringify({jsonrpc: '2.0', method: 'notifications/initialized'}) + '\n');
  const head = await inspect('ordinary');
  const next = await inspect('ordinary', {startLine: head.end + 1});
  const whole = await inspect('whole', {maxLines: 600});
  const windows = [head];
  for (let start = 2; start <= file.lines - 399; start++) {
    windows.push(await inspect('offset-' + start, {startLine: start}));
  }
  const counts = {};
  for (const key of ['register', 'delegate', 'handler', 'allZoom', 'initialFit']) {
    counts[key] = windows.filter(w => w[key]).length;
  }
  const starts = windows.filter(w => w.allZoom && w.initialFit).map(w => w.start);
  console.log(JSON.stringify({bundle, calls: id - 1, head, next, whole, last: windows.at(-1),
    offsets: windows.length, counts, starts, windowsDigest: hash(JSON.stringify(windows))}, null, 2));
} finally {
  child.stdin.end();
  const [status] = await done;
  assert.equal(status, 0);
}
