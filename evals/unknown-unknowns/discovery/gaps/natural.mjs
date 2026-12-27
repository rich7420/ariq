import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {arms, read} from './controlled.mjs';

const cards = {L: JSON.parse(read('../note/queries.json')), U: JSON.parse(read('../combination/queries.json'))};
const count = (xs, f) => xs.filter(f).length;
const allShown = s => /^S+$/.test(s);
const sameGaps = (s, gold) => [...gold].every((v, i) => s[i] === v || (v === 'S' && s[i] === 'O'));
const sum = (items, f) => items.reduce((s, x) => s + f(x), 0);

export function request(c) {
  const q = cards[c.tag[0]].find(x => x.id === c.doc.id);
  return ['goal', 'avoid', 'direct', 'near'].map(key => key + ' = ' + q[key]).join('\n');
}

function spans(list, limits) {
  const lines = new Set();
  for (const part of list) {
    const match = /^([RF])([1-9]\d*)(?:-([1-9]\d*))?$/.exec(part);
    assert(match, part);
    const [, prefix, start, end = start] = match;
    assert(+start <= +end && +end <= limits[prefix], part);
    for (let i = +start; i <= +end; i++) lines.add(prefix + i);
  }
  return lines;
}

function citations(field, limits) {
  const refs = [];
  const rest = field.replace(/\[([^\[\]]+)\]/g, (_, group) => {
    refs.push(...group.split(','));
    return '';
  });
  assert(!/[\[\]]/.test(rest), 'Malformed citation');
  return spans(refs, limits);
}

export function parseResponses(cases, responses) {
  const pending = new Map();
  assert.equal(new Set(cases.map(c => c.doc.id)).size, cases.length);
  for (const c of cases) {
    for (const stage of c.stages) {
      assert(stage.gold.length === c.conditions.length && /^[SUX]+$/.test(stage.gold));
      assert.equal(stage.refs.length, stage.gold.length);
      assert(!pending.has(stage.tag + '/plain'), 'Duplicate snapshot ' + stage.tag);
      for (const arm of arms) pending.set(stage.tag + '/' + arm, {c, stage});
    }
  }
  assert.equal(pending.size, responses.length);
  return responses.map((r, i) => {
    const key = r.document + '/' + r.arm;
    assert(pending.has(key), 'Duplicate or unknown reading ' + key);
    const {c, stage} = pending.get(key);
    pending.delete(key);
    const [id, decision, ...fields] = r.reply.split('|');
    assert.equal(id, 'N' + String(i + 1).padStart(3, '0'));
    assert(Number.isInteger(r.bytes) && r.bytes > 0 && /^[a-f0-9]{64}$/.test(r.digest), id);
    assert(['OPEN', 'READY'].includes(decision) && fields.length === 4 && !/[\r\n]/.test(r.reply), id);
    assert(fields.every(s => s.trim()) && r.codes.length === 2, id);
    const {gold} = stage;
    for (const code of r.codes) {
      assert(Array.isArray(code) && code.length === 2 && code.every(x => typeof x === 'string'), id);
      const [prediction, targets] = code;
      assert(prediction.length === gold.length && /^[SUXO]+$/.test(prediction), id);
      assert(targets === '0' || (/^[1-9]+$/.test(targets) && [...new Set(targets)].sort().join('') === targets
        && Number(targets.at(-1)) <= gold.length), id);
    }
    const limits = {R: c.doc.lines, F: stage.group === 'after' ? c.extra.lines : 0};
    const cited = fields.map(text => citations(text, limits));
    const overlap = stage.refs.map((refs, j) => {
      assert.equal(refs === '', gold[j] === 'U', stage.tag);
      if (gold[j] === 'U') return true;
      const targets = spans(refs.split(' '), limits);
      return [...targets].some(line => cited[gold[j] === 'S' ? 0 : 2].has(line));
    });
    return {...r, c, stage, gold, id, ready: decision === 'READY', fields, overlap};
  });
}

export function codingPackets(rows, batches, instruction) {
  const packets = new Map();
  const byId = new Map(rows.map(r => [r.id, r]));
  assert.equal(batches.length, 2);
  for (const [pass, groups] of batches.entries()) {
    const seen = new Set(), labels = new Set();
    for (const [i, batch] of groups.entries()) {
      const id = 'K' + (pass + 1) + String(i + 1).padStart(2, '0');
      const questions = new Set();
      const items = Object.entries(batch.keys).map(([label, key]) => {
        const r = byId.get(key);
        assert(/^T\d{2}$/.test(label) && !labels.has(label) && r && !seen.has(key), id);
        assert(!questions.has(r.c.doc.id), 'Repeated question in ' + id);
        seen.add(key);
        labels.add(label);
        questions.add(r.c.doc.id);
        const checks = r.c.conditions.map((s, j) => (j + 1) + '. ' + s);
        const fields = ['shown', 'unverified', 'contradicted', 'next observation']
          .map((name, j) => name + ' = ' + r.fields[j].replace(/\[[^\]]*\]/g, '').trim());
        return [label, request(r.c), ...checks, ...fields].join('\n');
      });
      assert(items.length > 0 && items.length <= 7, id);
      const packet = [instruction, ...items].join('\n\n') + '\n';
      assert.equal(Buffer.byteLength(packet), batch.bytes, id);
      assert.equal(createHash('sha256').update(packet).digest('hex'), batch.digest, id);
      packets.set(id, packet);
    }
    assert.equal(seen.size, rows.length);
  }
  return packets;
}

export function evaluate(r, [prediction, targets], ready = r.ready) {
  const {gold, overlap} = r;
  const full = prediction === gold;
  const indices = [...gold].map((_, i) => i);
  const hits = s => count(indices, i => gold[i] === s && prediction[i] === s);
  const total = s => count([...gold], v => v === s);
  const claimed = s => count([...prediction], v => v === s);
  return {...r, prediction, exact: sameGaps(prediction, gold), full,
    strict: full && overlap.every(Boolean) && ready === allShown(gold),
    early: ready && !allShown(gold), cautious: !ready && allShown(gold),
    u: total('U'), x: total('X'), uHits: hits('U'), xHits: hits('X'),
    falseU: claimed('U') - hits('U'), falseX: claimed('X') - hits('X'), omits: claimed('O'),
    uPackets: gold.includes('U'),
    action: indices.some(i => gold[i] === 'U' && prediction[i] === 'U' && targets.includes(String(i + 1)))};
}

function totals(items) {
  const keys = ['exact', 'full', 'strict', 'early', 'cautious', 'u', 'x', 'uHits', 'xHits',
    'falseU', 'falseX', 'omits', 'uPackets', 'action'];
  return {n: items.length, ...Object.fromEntries(keys.map(key => [key, sum(items, r => +r[key])]))};
}

function alternate(r, rule) {
  if (r.c.tag === 'U017' && ['gesture', 'other'].includes(rule)) return 'SX' + r.gold.slice(2);
  if (r.document === 'V013' && ['polygons', 'other'].includes(rule)) return 'SSSSSU';
  if (r.c.tag === 'U027' && rule === 'sql') return 'SSS';
  return r.gold;
}

function paired(items) {
  const changed = [], unchanged = [];
  for (const before of items.filter(r => r.stage.group === 'before')) {
    const after = items.find(r => r.c === before.c && r.stage.group === 'after');
    assert(after, before.c.tag);
    const delta = [...before.gold].map((_, i) => i).filter(i => before.gold[i] !== after.gold[i]);
    const both = before.exact && after.exact;
    if (delta.length === 0) unchanged.push({tag: before.c.tag, both});
    for (const i of delta) {
      assert.equal(before.gold[i], 'U');
      const named = before.prediction[i] === 'U';
      const tracked = named && after.prediction[i] === after.gold[i];
      changed.push({tag: before.c.tag, check: i + 1, to: after.gold[i], named, tracked, both});
    }
  }
  return {changed, unchanged};
}

export function natural(cases, data, instruction) {
  const rows = parseResponses(cases, data.responses);
  const coders = codingPackets(rows, data.batches, instruction);
  const agreement = {
    vectors: count(rows, r => r.codes[0][0] === r.codes[1][0]),
    actions: count(rows, r => r.codes[0][1] === r.codes[1][1]),
    conditions: sum(rows, r => r.gold.length),
    matching: sum(rows, r => count([...r.codes[0][0]], (s, i) => s === r.codes[1][0][i])),
  };
  const scores = {};
  for (const arm of arms) {
    const replies = rows.filter(r => r.arm === arm);
    for (const pass of [0, 1]) {
      const items = replies.map(r => evaluate(r, r.codes[pass]));
      const groups = {}, alternatives = {};
      for (const label of ['before', 'after', 'positive', 'negative']) {
        groups[label] = totals(items.filter(r => r.stage.group === label));
      }
      for (const rule of ['gesture', 'polygons', 'other', 'sql']) {
        alternatives[rule] = count(items, r => sameGaps(r.prediction, alternate(r, rule)));
      }
      scores[arm + (pass + 1)] = {...totals(items), groups, alternatives, ...paired(items),
        bytes: sum(items, r => r.bytes), misses: items.filter(r => !r.exact).map(r => r.id)};
    }
  }
  const baselines = {};
  for (const [name, code] of Object.entries({allOpen: 'U', allReady: 'S', uncertain: 'O'})) {
    const trials = rows.filter(r => r.arm === 'plain');
    const {n, exact, full, early, cautious} = totals(trials.map(r =>
      evaluate(r, [code.repeat(r.gold.length), '0'], code === 'S')));
    baselines[name] = {n, exact, full, early, cautious};
  }
  return {responses: rows.length, batches: coders.size, coderBytes: data.batches.map(gs => sum(gs, g => g.bytes)),
    agreement, scores, baselines};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const {natural: cases} = JSON.parse(read('cases.json'));
  const result = natural(cases, JSON.parse(read('natural.json')), JSON.parse(read('instructions.json')).coder);
  if (process.argv.includes('--json')) console.log(JSON.stringify(result));
  else {
    const {scores, baselines, ...summary} = result;
    console.log(summary);
    console.table(Object.fromEntries(Object.entries(scores).map(([name, {groups, alternatives, changed, unchanged, misses, ...n}]) =>
      [name, {...n, ...alternatives, tracked: count(changed, x => x.tracked), both: count(changed, x => x.both)}])));
    console.table(baselines);
  }
}
