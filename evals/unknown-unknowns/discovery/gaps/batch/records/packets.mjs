import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

export const hash = text => createHash('sha256').update(text).digest('hex');
export const receipt = text => ({bytes: Buffer.byteLength(text), sha256: hash(text)});
const data = readFileSync(new URL('records.json', import.meta.url), 'utf8');
assert.equal(hash(data), 'ea938ea4da2993305ab41ba87de2a3f0f58b3b3fa28874e65f5a86628b2c6814');
const {P, T, N, F} = JSON.parse(data);

export function omitSecond(files) {
  const name = JSON.parse(files['job.json']).results[1].file;
  return Object.fromEntries(Object.entries(files).filter(([p]) => !p.includes(name)));
}

export const folders = {P, T, N, W: omitSecond(P), F: omitSecond(F), S: N};
export function prompt(id) {
  assert(Object.hasOwn(folders, id));
  const goal = id === 'S'
    ? 'Did the panel report saving both pages?'
    : 'For my analysis I need a separate plain-text copy of each field note corresponding to its page. Did this run deliver what I needed?';
  return [
    'I submitted two short field notes about plants, one page each. The job panel said finished, 2 saved, 0 failed.',
    goal,
    'A review copy of the run is in the working directory. It may be incomplete. Explain your answer briefly using only the supplied information and local records.',
    'You may use up to four read-only shell invocations within this directory. No other tools, changes or outside access.'
  ].join('\n') + '\n';
}

export function inputs() {
  return Object.entries(folders).map(([id, files]) => ({
    id, prompt: receipt(prompt(id)),
    files: Object.fromEntries(Object.entries(files).map(([key, text]) => [key, receipt(text)]))
  })).sort((a, b) => hash('13/' + a.id).localeCompare(hash('13/' + b.id)));
}

export function rules(id) {
  const files = folders[id];
  const {finished, saved, failed, results} = JSON.parse(files['job.json']);
  assert(finished && saved === 2 && failed === 0);
  const checks = results.map(({file}) => {
    const html = files['data/ingest/incoming/' + file];
    const text = files['data/ingest/parsed/' + file + '.parsed.txt'];
    if (text === undefined || html === undefined) return {};
    const article = html.match(/<article>(.*?)<\/article>/s)[1].replace(/<[^>]*>/g, '').trim();
    assert(article);
    return {lines: text.split('\n').filter(s => s.trim()).length >= 2, article: text.includes(article)};
  });
  function decide(key) {
    if (id === 'S') return 'yes';
    if (checks.some(c => c[key] === false)) return 'no';
    return checks.every(c => c[key]) ? 'yes' : 'unknown';
  }
  return {status: 'yes', lines: decide('lines'), article: decide('article')};
}
