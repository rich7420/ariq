import {project, readRecords, unpack} from '../shortlist/score.mjs';
import {study} from './study.mjs';

export const plain = ['A1', 'A2', 'A3', 'A4', 'A5'];
export const scoped = ['R1', 'R2', 'R3', 'R4', 'R5'];
export const menu = [...plain, ...scoped];
export const mixed = ['A1', 'R2', 'R3', 'A4', 'A5', 'R1', 'A2', 'A3', 'R4', 'R5'];
export const ordinary = plain.slice(0, 3);
export const noSlug = row => ![35609, 19967, 82969].includes(row.id);

export function blocks({pages, answers}, records) {
  const index = new Map(records.map(r => [r.id + '/' + r.key, r]));
  if (records.length !== index.size) throw Error('Duplicate page');
  const counts = {missing: 0, interrupted: 0, failed: 0, partial: 0, empty: 0, nonempty: 0};
  const groups = new Map(), excluded = [];
  for (const {id, key, query} of pages) {
    const token = id + '/' + key;
    if (!groups.has(id)) groups.set(id, {});
    const r = index.get(token);
    index.delete(token);
    if (!r || ['interrupted', 'failed', 'partial'].includes(r.status)) {
      const status = r?.status ?? 'missing';
      counts[status]++;
      excluded.push({id, key, status});
      continue;
    }
    if (r.status !== 'ok' || r.http !== 200 || !Array.isArray(r.items) || r.items.length > 10)
      throw Error('Invalid page ' + token);
    counts[r.items.length ? 'nonempty' : 'empty']++;
    groups.get(id)[key] = {query, candidates: r.items.map(unpack)};
  }
  if (index.size) throw Error('Unscheduled page');
  const rows = [];
  for (const {id, repo, linkedAs} of answers) {
    const pages = groups.get(id);
    if (!menu.every(k => pages[k])) continue;
    const want = new Set([repo, linkedAs ?? repo].map(n => n.toLowerCase()));
    rows.push({id, pages, want});
  }
  return {planned: answers.length, counts, excluded, rows};
}

export function loadCases() {
  const input = study();
  const files = [1, 2, 3].map(i => new URL('pages-' + i + '.json', import.meta.url));
  return blocks(input, readRecords(input.seal, files));
}

export const names = page => page.candidates.map(c => c.name.toLowerCase());

export function visibility({pages, want}, keys) {
  const {union, shown} = project(keys.map(k => pages[k]), 'standard');
  const hit = set => Number([...want].some(name => set.has(name)));
  return {hit: hit(union), shown: hit(shown), names: union.size};
}
