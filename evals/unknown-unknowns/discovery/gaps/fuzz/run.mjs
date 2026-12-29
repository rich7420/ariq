import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createInterface} from 'node:readline';
import {once} from 'node:events';
import {history} from './histories.mjs';

function check(reply, expected) {
  for (const key of Object.keys(expected)) assert.deepEqual(reply[key], expected[key], key);
  assert.equal(reply.queryDeviations, undefined);
}

function finishView(h, limited) {
  // The generated histories contain one persistent lead, e3, after e1 and e2.
  const picks = limited?.picks;
  const ordered = picks ? picks.map(id => h.evidence.find(r => r.id === id)) : h.evidence;
  const evidence = limited?.format === 'compact' ? ordered.slice(0, 3) : ordered;
  const additionalUnshown = h.evidence.length - evidence.length;
  const lead = Number(!evidence.some(r => r.id === 'e3'));
  return {...h.finish, evidence, additionalUnshown,
    unshownByLevel: {inspected: additionalUnshown - lead, lead},
    selection: picks ? 'caller_picks' : limited ? 'mixed_evidence_not_relevance' : 'all'};
}

function controls(full, limited, charged, expected, view, search) {
  const lost = structuredClone(limited);
  const conflict = lost.requirements.find(r => r.state === 'conflicting');
  delete conflict.rulesOut;
  assert.throws(() => check(lost, view), /requirements/);
  const swapped = structuredClone(full);
  const [a, b] = swapped.requirements;
  swapped.requirements[0] = {...b, id: a.id};
  swapped.requirements[1] = {...a, id: b.id};
  assert.throws(() => check(swapped, expected), /requirements/);
  assert.throws(() => check({...charged, remainingSearches: charged.remainingSearches - 1}, search),
    /remainingSearches/);
}

const [root, seedArg, indexArg] = process.argv.slice(2).filter(x => x !== '--trace');
assert(root, 'node run.mjs <built checkout> [seed [index]] [--trace]');
const seeds = seedArg === undefined ? [13, 14, 15] : [Number(seedArg)];
const indices = indexArg === undefined ? Array.from({length: 256}, (_, i) => i) : [Number(indexArg)];
assert(seeds.every(s => [13, 14, 15].includes(s)) && indices.every(i => Number.isInteger(i) && i >= 0 && i < 256));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const bundle = sha(readFileSync(resolve(root, 'dist/server.mjs')));
const child = spawn(process.execPath, [resolve(root, 'scripts/explore.mjs'), '--interactive'],
  {stdio: ['pipe', 'pipe', 'inherit']});
const exited = once(child, 'exit');
const lines = createInterface({input: child.stdout})[Symbol.asyncIterator]();
async function read() {
  const line = await lines.next();
  assert(!line.done, 'driver stopped');
  return JSON.parse(line.value);
}

const counts = {};
const unique = new Set();
const bump = key => counts[key] = (counts[key] ?? 0) + 1;
const runs = [];
let current;
try {
  const setup = await read();
  assert.equal(setup.event, 'setup');
  assert(setup.listed.includes('ariq_explore'));
  assert.equal(setup.runtimeSha256, bundle);
  for (const seed of seeds) {
    const digest = createHash('sha256');
    for (const index of indices) {
      const h = history(seed, index);
      unique.add(sha(JSON.stringify([h.calls.map(c => c.args), h.reject, h.limited])));
      const reference = [];
      for (const variant of ['full', 'insert', 'limited']) {
        bump('sessions');
        let session;
        async function call(args, position) {
          current = {seed, index, variant, position, step: args.step};
          child.stdin.write(JSON.stringify(args) + '\n');
          const out = await read();
          assert.equal(out.event, 'tools/call');
          assert.equal(out.name, 'ariq_explore');
          assert.equal(out.isError, false);
          assert.equal(out.result.validationError, undefined);
          assert.deepEqual(out.arguments, args.sessionId ? {...args, sessionId: session} : args);
          const {sessionId, ...result} = out.result;
          if (!session) {
            assert(sessionId);
            session = sessionId;
          }
          if (!['rejected', 'finished'].includes(result.status)) assert.equal(sessionId, session);
          const line = JSON.stringify({...current, args, result}) + '\n';
          digest.update(line);
          if (process.argv.includes('--trace')) process.stdout.write(line);
          bump('calls');
          bump('step_' + args.step);
          return result;
        }
        for (const [i, {args, expect}] of h.calls.entries()) {
          if (i === h.rejectAt && variant === 'insert') {
            const rejection = await call(h.reject, 'extra');
            assert.deepEqual(rejection, {status: 'rejected', code: h.code});
            bump(h.code);
            bump('rejected_' + h.reject.step);
          }
          const reply = await call(args, i);
          check(reply, expect);
          if (variant === 'full') reference.push(reply);
          else assert.deepEqual(reply, reference[i], 'replay at ' + i);
        }
        const limited = variant === 'limited' && h.limited;
        const finish = await call({activated: true, step: 'finish', sessionId: '$session',
          ...(limited || {format: 'full'})}, 'end');
        const view = finishView(h, limited);
        check(finish, view);
        if (variant === 'full') {
          reference.push(finish);
          for (const r of finish.requirements) bump('final_' + r.state);
          for (const k of [h.depth, h.mode, h.outcome]) bump(k);
        }
        if (variant === 'insert') assert.deepEqual(finish, reference.at(-1), 'replay at finish');
        if (limited) {
          bump(limited.picks ? limited.format + '_picks' : 'compact');
          if (index === indices[0]) {
            controls(reference.at(-1), finish, reference[h.rejectAt], finishView(h), view, h.calls[h.rejectAt].expect);
            bump('control_triples');
          }
        }
      }
      bump('histories');
    }
    runs.push({seed, histories: indices.length, sha256: digest.digest('hex')});
  }
} catch (error) {
  console.error('Stopped at', current);
  throw error;
} finally {
  child.stdin.end();
  const [code] = await exited;
  assert.equal(code, 0);
}
console.error(JSON.stringify({node: process.version, bundle, runs, distinct: unique.size, counts}, null, 2));
