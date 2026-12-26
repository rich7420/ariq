import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {validateSearchQuery} from '../../../src/domain/privacy.ts';

export function schedule(tasks) {
  if (!tasks.length || tasks.length > 60) throw Error('Expected 1–60 tasks');
  const seen = new Set(), pages = [];
  for (const [i, {id, queries}] of tasks.entries()) {
    if (!Number.isSafeInteger(id) || id <= 0 || seen.has(id)) throw Error('Invalid or repeated task');
    seen.add(id);
    if (queries.length !== 5 || new Set(queries).size !== 5) throw Error('Expected five distinct queries');
    for (const [j, terms] of queries.entries()) {
      if (!/^[a-z0-9+]+( [a-z0-9+]+){1,2}$/.test(terms)) throw Error('Invalid public terms');
      for (const scope of i % 2 ? ['R', 'A'] : ['A', 'R']) {
        const query = scope === 'A' ? terms : terms + ' in:name,description,topics,readme';
        if (!validateSearchQuery(query).allowed) throw Error('Query failed privacy check');
        pages.push({id, key: scope + (j + 1), query});
      }
    }
  }
  return pages;
}

export function study() {
  const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
  const inputs = ['PLAN.md', 'queries.json', 'answers.json'].map(read);
  const tasks = JSON.parse(inputs[1]), answers = JSON.parse(inputs[2]);
  const pages = schedule(tasks);
  if (answers.length !== tasks.length || answers.some((a, i) => a.id !== tasks[i].id || !a.repo) ||
      new Set(answers.map(a => a.repo.toLowerCase())).size !== tasks.length)
    throw Error('Unpaired or repeated target');
  const seal = createHash('sha256').update(inputs.join('')).digest('hex');
  return {tasks, answers, pages, seal};
}
