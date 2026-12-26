import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {validateSearchQuery} from '../../../src/domain/privacy.ts';

export function schedule(tasks, answers) {
  const byId = new Map(answers.map(a => [a.id, a]));
  const ids = new Set(), repos = new Set(), pages = [];
  if (byId.size !== answers.length) throw new Error('Duplicate answer ID');
  for (const {id, queries, exclude} of tasks) {
    if (!Number.isSafeInteger(id) || ids.has(id)) throw new Error('Invalid question ID');
    ids.add(id);
    if (exclude) continue;
    const answer = byId.get(id);
    if (!answer) throw new Error(`Missing answer for ${id}`);
    byId.delete(id);
    if (answer.exclude) continue;
    const repo = answer.repo.toLowerCase();
    if (repos.has(repo)) throw new Error(`Duplicate repository for ${id}`);
    const order = repos.size % 2 ? ['R', 'A'] : ['A', 'R'];
    repos.add(repo);
    if (queries.length !== 3 || new Set(queries).size !== 3) throw new Error(`Expected three distinct queries for ${id}`);
    queries.forEach((plain, i) => {
      if (!/^[a-z0-9+]+( [a-z0-9+]+){1,2}$/.test(plain)) throw new Error(`Invalid terms for ${id}`);
      for (const arm of order) {
        const query = arm === 'A' ? plain : plain + ' in:name,description,topics,readme';
        if (!validateSearchQuery(query).allowed) throw new Error(`Unsafe query for ${id}`);
        pages.push({id, key: arm + (i + 1), query});
      }
    });
  }
  if (byId.size) throw new Error('Unmatched answer');
  return pages;
}

export function readStudy() {
  const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
  const questions = read('queries.json'), links = read('answers.json');
  const seal = createHash('sha256').update(read('PLAN.md')).update(questions).update(links).digest('hex');
  const answers = JSON.parse(links);
  return {seal, answers, pages: schedule(JSON.parse(questions), answers)};
}
