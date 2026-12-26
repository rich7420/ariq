import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {project} from '../shortlist/score.mjs';
import {loadCases, names, ordinary} from './pages.mjs';
import {questions} from './reading.mjs';

export function thirdReads(pages, {A4, proposed}) {
  const {shown, union} = project(ordinary.map(k => pages[k]), 'standard');
  const [one, two, next] = shown;
  if (!next) throw Error('Expected three ordinary candidates');
  const choices = {};
  for (const [action, page] of Object.entries({next: [next], R3: names(pages.R3), A4, proposed})) {
    if (['missing', 'failed', 'partial', 'interrupted'].includes(page)) {
      choices[action] = {status: page};
      continue;
    }
    if (!Array.isArray(page) || page.length > 10) throw Error('Invalid continuation page');
    const unread = page.map(n => n.toLowerCase()).find(n => n !== one && n !== two);
    const name = unread ?? next;
    choices[action] = {name, fallback: !unread, origin: shown.has(name) ? 'shown' : union.has(name) ? 'retrieved' : 'new'};
  }
  return {initial: [one, two], choices};
}

// Keep both possible values of an unknown gain. Compute the cost of skipping it separately.
function bounds(rows) {
  const gains = rows.map(r => r.choices.R3.gain);
  return [gains.filter(x => x === 1).length, gains.filter(x => x !== 0).length];
}

export function allocatePair(rows) {
  const pairs = rows.flatMap((a, i) => rows.slice(i + 1).map(b => [a, b]));
  const priority = field => {
    const supported = pair => pair.filter(r => r[field]).length;
    const min = Math.min(...pairs.map(supported));
    return pairs.filter(pair => supported(pair) === min);
  };
  const summarize = options => {
    const average = f => options.reduce((s, pair) => s + f(pair), 0) / options.length;
    const expected = select => [0, 1].map(i => average(pair => bounds(select(pair))[i]));
    return {
      pairs: options.length,
      gains: expected(pair => pair),
      forgone: expected(pair => rows.filter(r => !pair.includes(r))),
      alreadySupported: average(pair => pair.filter(r => r.initialFull).length),
    };
  };
  return {ranked: summarize([rows.slice(0, 2)]), uniform: summarize(pairs),
    checklist: summarize(priority('predicted')), reference: summarize(priority('initialFull')),
    best: bounds(rows).map(x => Math.min(2, x))};
}

export function continuation(cases, prior, {ranking, grades}) {
  if (ranking.length !== questions.length || questions.some(id => !ranking.some(r => r.id === id)))
    throw Error('Unexpected tasks');
  const used = new Set();
  const rows = ranking.map(record => {
    const {id, read} = record;
    if (![1, 2, null].includes(read)) throw Error('Invalid evidence reference');
    const {initial, choices} = thirdReads(cases.find(row => row.id === id).pages, record);
    const first = initial.map(name => prior[id + '/' + name]);
    if (first.some(g => !g || g === 'unavailable')) throw Error('Incomplete initial assessment');
    const initialFull = first.includes('full');
    for (const item of Object.values(choices)) {
      const key = id + '/' + item.name;
      if (item.name && !Object.hasOwn(prior, key)) used.add(key);
      item.grade = item.name ? prior[key] ?? grades[key] : 'unavailable';
      if (!['full', 'partial', 'contradicted', 'unshown', 'unavailable'].includes(item.grade))
        throw Error('Missing or invalid assessment at ' + key);
      item.gain = initialFull ? 0 : item.grade === 'unavailable' ? null : Number(item.grade === 'full');
    }
    return {id, initialFull, predicted: read !== null, citedFull: read && first[read - 1] === 'full', choices};
  });
  if (used.size !== Object.keys(grades).length) throw Error('Unscheduled grade');
  return {rows, allocation: allocatePair(rows)};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const load = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
  console.log(JSON.stringify(continuation(loadCases().rows, load('grades.json'), load('continuations.json')), null, 2));
}
