import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

export const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
export const hash = text => createHash('sha256').update(text).digest('hex');
export const receipt = text => ({bytes: Buffer.byteLength(text), sha256: hash(text)});
export const sources = JSON.parse(read('sources.json'));
export const arms = ['D', 'S', 'P'];
const instructions = JSON.parse(read('instructions.json'));
const rows = read('reference.tsv').trimEnd().split('\n').slice(1);
const spans = s => s.split(',').flatMap(range => {
  const [lo, hi = lo] = range.split('-').map(Number);
  assert(lo >= 1 && hi >= lo);
  return Array.from({length: hi - lo + 1}, (_, i) => lo + i);
});

export function checks(task) {
  return rows.filter(row => row.startsWith(task + '\t')).map(row => {
    const [, key, kind, first, extra, need] = row.split('\t');
    assert(['B', 'E'].includes(kind) && need);
    return {key, kind, need, first, full: extra === '=' ? first : extra};
  });
}

// Resolve eligibility from both old grades and the original citation table.
export function verifySelection() {
  const queries = JSON.parse(read('../../workflow/queries.json'));
  const {grades} = JSON.parse(read('../../workflow/outcomes.json'));
  const docs = read('../../workflow/DOCUMENTS.md').split('\n').filter(l => /^\| V\d+ /.test(l)).sort();
  const old = JSON.parse(read('../cases.json'));
  const ids = new Set([...old.natural, ...old.controlled].map(c => c.doc.id));
  const selected = queries.flatMap(({id}) => {
    const line = docs.find(l => grades[id + '/' + l.split('`')[1]]?.join() === 'direct,direct');
    if (!line) return [];
    const refs = [...line.matchAll(/\[([\d-]+)\]\(/g)].flatMap(m => spans(m[1]));
    return [{question: id, doc: line.split(' ')[1], repo: line.split('`')[1],
      sha: line.match(/\/blob\/([a-f0-9]{40})\//)[1], shown: [...new Set(refs)].sort((a,b) => a-b)}];
  });
  assert.deepEqual(sources.map(({question, doc, repo, sha, shown}) => ({question, doc, repo, sha, shown})), selected);
  assert.equal(sources.length, 13);
  assert.equal(sources.reduce((n, s) => n + checks(s.task).length, 0), rows.length);
  sources.forEach(({task, question, shown}, i) => {
    assert.equal(task, 'T' + String(i + 1).padStart(2, '0'));
    assert(!ids.has(question));
    const list = checks(task);
    assert(list.length && new Set(list.map(c => c.key)).size === list.length);
    for (const {first, full} of list) {
      for (const state of [first, full]) assert(/^(U|[SX][0-9,-]+)$/.test(state));
      if (first !== 'U') {
        assert.equal(first, full);
        assert(spans(first.slice(1)).every(n => shown.includes(n)));
      } else if (full !== first) assert(spans(full.slice(1)).some(n => !shown.includes(n)));
    }
  });
}

export function material(source, question, readme) {
  const {task, digest, bytes, readmeHash, readmeBytes, shown} = source;
  assert.deepEqual(receipt(question), {bytes, sha256: digest}, task + ' question');
  assert.deepEqual(receipt(readme), {bytes: readmeBytes, sha256: readmeHash}, task + ' README');
  const lines = readme.split('\n');
  assert.equal(lines.length, source.lineCount);
  for (const {full} of checks(task)) {
    if (full !== 'U') assert(spans(full.slice(1)).every(n => n <= lines.length));
  }
  const numbered = lines.map((line, i) => {
    const n = i + 1;
    let text = line.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ');
    if (task === 'T05') text = text.replace(/winbackup@pbs(!agent)?/g, '<example>');
    return 'R' + n + ' ' + text;
  });
  return {question: question.trimEnd(), evidence: shown.map(n => numbered[n - 1]).join('\n'),
    full: numbered.join('\n'), lines: lines.length};
}

export function local(dir) {
  return Object.fromEntries(sources.map(s => {
    const load = ext => readFileSync(join(dir, s.task + '.' + ext), 'utf8');
    return [s.task, material(s, load('question'), load('readme'))];
  }));
}

const joinParts = parts => parts.filter(Boolean).join('\n\n') + '\n';
export function prompt({question, evidence, full}, arm, list, earlier) {
  const pre = 'Request\n' + question;
  const {general, inventory, review, challenge, prior, next, format} = instructions;
  if (arm === 'R') return joinParts([general, inventory, pre]);
  assert(arms.includes(arm));
  if (arm === 'P') assert(Array.isArray(list) && list.length);
  return joinParts([general, review, arm !== 'D' && challenge, earlier ? instructions.later : next, format, pre,
    arm === 'P' && prior + '\n' + JSON.stringify(list),
    earlier && 'Earlier answer\n' + JSON.stringify(earlier), 'Evidence\n' + (earlier ? full : evidence)]);
}

const ordered = (xs, seed) => xs.slice().sort((a,b) => hash(seed + a).localeCompare(hash(seed + b)));
const tasks = sources.map(s => s.task);
export const transitions = tasks.filter(t => checks(t).some(c => c.first !== c.full));
export const order = [...ordered(tasks.map(t => t + 'R'), '13:'),
  ...ordered(tasks.flatMap(t => arms.map(a => t + a)), '13:'),
  ...ordered(transitions.flatMap(t => arms.map(a => t + a + '+')), '13:')];

export function request(id, inputs, answers) {
  const task = id.slice(0, 3);
  const previous = id.endsWith('+') ? answers[id.slice(0, 4)] : null;
  if (id.endsWith('+')) assert(previous);
  return prompt(inputs[task], id[3], answers[task + 'R'], previous);
}

export function coding(inputs, answers, seed) {
  const batches = [];
  for (let wave = 0; wave < 7; wave++) {
    const group = ordered(wave < 4 ? tasks : transitions, seed + ':' + wave + ':').map(task => {
      const id = ordered(order.filter(id => id.startsWith(task)), seed + ':' + task + ':')[wave];
      const keys = checks(task).map(c => c.key + ' ' + c.need);
      const alias = hash(seed + ':' + id).slice(0, 8);
      const a = answers[id];
      const answer = Array.isArray(a) ? a : {supported: a.supported.map(c => c.what),
        unverified: a.unverified, blocked: a.blocked.map(c => c.what), next: a.next};
      return {id, alias, item: {id: alias, request: inputs[task].question, keys, answer}};
    });
    for (const part of [group.slice(0, 7), group.slice(7)]) {
      if (!part.length) continue;
      batches.push({aliases: Object.fromEntries(part.map(x => [x.alias, x.id])),
        text: joinParts([instructions.general, instructions.coding, JSON.stringify(part.map(x => x.item))])});
    }
  }
  return batches;
}
