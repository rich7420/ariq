import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {arms, parseTrials, read} from './controlled.mjs';
import {codingPackets, parseResponses, request} from './natural.mjs';
import {parseSelections} from './selection.mjs';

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

const checksText = c => c.goal + '\nA. ' + c.checks[0] + '\nB. ' + c.checks[1];

function controlledBody({c, state}, lines) {
  const excerpts = slices(c, state.gold).map(span => section(lines, span));
  const body = [checksText(c),
    ...excerpts.map((s, i) => 'Excerpt ' + (i + 1) + '\n' + s)].join('\n\n');
  assert.equal(Buffer.byteLength(body), state.bytes);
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
  return body;
}

function render(vote, parts) {
  const packet = parts.filter(Boolean).join('\n\n').replace('TAG|', vote.id + '|') + '\n';
  assert.equal(sha(packet), vote.digest, vote.id);
  assert.equal(Buffer.byteLength(packet), vote.bytes, vote.id);
  return packet;
}

export function reconstruct(row, arm, lines, instructions) {
  return render(row[arm], [instructions.general, arm === 'split' && instructions.care,
    instructions.pair, controlledBody(row, lines)]);
}

export function selectorPacket(row, arm, lines, instructions) {
  const {c, plain} = row;
  const menu = 'Sections\n' + c.menu.map((m, i) => (i + 1) + '. ' + m.title).join('\n');
  if (arm === 'menu') return render(row.menu, [instructions.general, instructions.blind, checksText(c), menu]);
  const note = arm === 'shared' && 'Assessment from the previous reader (may be mistaken). A '
    + plain.prediction[0] + ', B ' + plain.prediction[1] + ', ' + (plain.ready ? 'READY' : 'OPEN')
    + '. S shown, U unverified, X contradicted.';
  return render(row[arm], [instructions.general, instructions.select, controlledBody(row, lines), note, menu]);
}

function numbered(prefix, doc, lines) {
  return prefix + ' ' + doc.path + ' truncated=' + doc.truncated + '\n'
    + lines.map((line, i) => prefix + (i + 1) + ' ' + line).join('\n');
}

export function naturalPacket(row, initial, extra, instructions) {
  const {c, stage} = row;
  const body = [request(c), numbered('R', c.doc, initial),
    stage.group === 'after' && numbered('F', c.extra, extra)].filter(Boolean).join('\n\n');
  assert.equal(Buffer.byteLength(body), stage.bytes, row.id);
  return render(row, [instructions.general, row.arm === 'split' && instructions.care, instructions.natural, body]);
}

async function fetchLines(doc) {
  const valid = part => /^[\w.-]+$/.test(part) && part !== '..' && part !== '.';
  assert(doc.name.split('/').length === 2 && doc.name.split('/').every(valid));
  assert(/^[a-f0-9]{40}$/.test(doc.sha) && doc.path.split('/').every(valid));
  const url = `https://raw.githubusercontent.com/${doc.name}/${doc.sha}/${doc.path}`;
  const response = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw Error(doc.name + ' returned ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length > 16384, doc.truncated, doc.name);
  const lines = bytes.subarray(0, 16384).toString('utf8').split('\n')
    .map(s => s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' '));
  assert.equal(lines.length, doc.lines);
  assert.equal(sha(JSON.stringify(lines) + '\n'), doc.visible, doc.name);
  return lines;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [option, id] = process.argv.slice(2);
  const show = option === '--show';
  const all = option === '--verify-all';
  assert(option === '--verify' || all || (show && /^[DNPK]\d{3}$/.test(id)),
    'Use --verify, --verify-all or --show D001');
  const {controlled, natural} = JSON.parse(read('cases.json'));
  const instructions = JSON.parse(read('instructions.json'));
  const docs = new Map();
  const lines = async doc => {
    if (!docs.has(doc)) docs.set(doc, await fetchLines(doc));
    return docs.get(doc);
  };
  const wanted = key => !show || key === id;
  const seen = new Set();
  const record = (key, packet) => {
    assert(!seen.has(key), key);
    seen.add(key);
    if (show) process.stdout.write(packet);
  };
  const trials = parseTrials(controlled, read('controlled.tsv'));
  for (const row of trials) {
    for (const arm of arms) {
      if (wanted(row[arm].id)) record(row[arm].id, reconstruct(row, arm, await lines(row.c.doc), instructions));
    }
  }
  if (all || (show && id.startsWith('P'))) {
    for (const row of parseSelections(trials, read('selections.tsv'))) {
      for (const arm of ['fresh', 'shared', 'menu']) {
        const key = row[arm].id;
        if (!wanted(key) || seen.has(key)) continue;
        const source = arm === 'menu' ? null : await lines(row.c.doc);
        record(key, selectorPacket(row, arm, source, instructions));
      }
    }
  }
  if (all || (show && /^[NK]/.test(id))) {
    const data = JSON.parse(read('natural.json'));
    const rows = parseResponses(natural, data.responses);
    for (const row of rows) {
      if (!wanted(row.id)) continue;
      const initial = await lines(row.c.doc);
      const extra = row.stage.group === 'after' && await lines(row.c.extra);
      record(row.id, naturalPacket(row, initial, extra, instructions));
    }
    for (const [key, packet] of codingPackets(rows, data.batches, instructions.coder)) {
      if (wanted(key)) record(key, packet);
    }
  }
  assert(seen.size > 0, 'Unknown trial');
  if (!show) console.log('Verified', seen.size, 'inputs from', docs.size, 'pinned documents.');
}
