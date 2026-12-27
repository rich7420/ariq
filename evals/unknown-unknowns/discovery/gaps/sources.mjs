import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {arms, parseTrials, read} from './controlled.mjs';

const sha = text => createHash('sha256').update(text).digest('hex');
const omit = new Set('a an and are as at be by can for from in into is it of on or that the this to with'.split(' '));
const words = s => new Set((s.toLowerCase().match(/[a-z0-9]+/g) ?? [])
  .filter(w => !omit.has(w)).map(w => w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w));

export function slices(c, gold) {
  const selected = {C: c.shared};
  for (const [i, role] of ['A', 'B'].entries()) {
    selected[role] = gold[i] === 'S' ? c.menu.find(m => m.shows === role).lines : c.alternatives[i];
  }
  return [...c.order].map(role => selected[role]);
}

function section(lines, ranges) {
  return ranges.split(',').flatMap(span => {
    const [start, end = start] = span.split('-').map(Number);
    assert(start >= 1 && start <= end && end <= lines.length, span);
    return lines.slice(start - 1, end);
  }).filter(s => s.trim()).join('\n');
}

export function reconstruct(row, arm, lines, instructions) {
  const {c, state} = row;
  const vote = row[arm];
  const excerpts = slices(c, state.gold).map(span => section(lines, span));
  const body = [c.goal + '\nA. ' + c.checks[0] + '\nB. ' + c.checks[1],
    ...excerpts.map((s, i) => 'Excerpt ' + (i + 1) + '\n' + s)].join('\n\n');
  assert.equal(Buffer.byteLength(body), state.bytes);
  const packet = [instructions.general, arm === 'split' && instructions.care,
    instructions.pair.replace('TAG|', vote.id + '|'), body].filter(Boolean).join('\n\n') + '\n';
  assert.equal(sha(packet), vote.digest, vote.id);
  assert.equal(Buffer.byteLength(packet), vote.bytes);
  const seen = words(excerpts.join('\n'));
  const checks = c.checks.map(s => [...words(s)]);
  assert.deepEqual(checks.map(ws => [ws.filter(w => seen.has(w)).length, ws.length]), state.coverage);
  for (const [i, item] of c.menu.entries()) {
    const text = section(lines, item.lines);
    assert.equal(sha(text), item.digest);
    assert.equal(Buffer.byteLength(text), item.bytes);
    const title = words(item.title);
    const counts = discount => checks.map(ws => ws.filter(w => title.has(w) && !(discount && seen.has(w))).length);
    assert.deepEqual(counts(false), state.title[i]);
    assert.deepEqual(counts(true), state.unseen[i]);
  }
  return packet;
}

async function fetchLines(doc) {
  assert(/^[\w.-]+\/[\w.-]+$/.test(doc.name) && /^[a-f0-9]{40}$/.test(doc.sha) && doc.path === 'README.md');
  const url = `https://raw.githubusercontent.com/${doc.name}/${doc.sha}/${doc.path}`;
  const response = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw Error(doc.name + ' returned ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  const lines = bytes.subarray(0, 16384).toString('utf8').split('\n')
    .map(s => s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' '));
  assert.equal(lines.length, doc.lines);
  assert.equal(sha(JSON.stringify(lines) + '\n'), doc.visible, doc.name);
  return lines;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [option, id] = process.argv.slice(2);
  assert(option === '--verify' || (option === '--show' && /^D\d{3}$/.test(id)), 'Use --verify or --show D001');
  const {controlled} = JSON.parse(read('cases.json'));
  const instructions = JSON.parse(read('instructions.json'));
  const docs = new Map();
  let verified = 0;
  for (const trial of parseTrials(controlled, read('controlled.tsv'))) {
    for (const arm of arms) {
      if (option === '--show' && trial[arm].id !== id) continue;
      const {doc} = trial.c;
      if (!docs.has(doc)) docs.set(doc, await fetchLines(doc));
      const packet = reconstruct(trial, arm, docs.get(doc), instructions);
      if (option === '--show') process.stdout.write(packet);
      verified++;
    }
  }
  assert(verified > 0, 'Unknown trial');
  if (option === '--verify') console.log('Verified', verified, 'inputs from', docs.size, 'pinned documents.');
}
