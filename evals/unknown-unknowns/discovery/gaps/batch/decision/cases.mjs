import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

export const hash = data => createHash('sha256').update(data).digest('hex');
export const receipt = data => ({bytes: Buffer.byteLength(data), sha256: hash(data)});
const grid = readFileSync(new URL('../cases.jsonl', import.meta.url), 'utf8');
assert.equal(hash(grid), '79eb2be83e98c1d2c3b84c8945a98dda4fc7ce2f68adf46db212af34123907b8');
const rows = grid.trimEnd().split('\n').map(line => JSON.parse(line));
const goals = {
  both: 'Do both text files contain their respective bodies?',
  list: 'Which text files lack their respective bodies? I need the complete list.'
};

export const cases = [33, 1, 1, 9].flatMap((line, i) => Object.keys(goals).map(goal => ({
  id: String(i + 1) + '-' + goal,
  args: {goal, texts: rows[line - 1].text.slice(0, i < 2 ? 1 : 2)}
})));

export function prompt({goal, texts}) {
  return [
    'A two-page extraction job finished with two HTML captures saved and zero failures. After parsing I have two nonempty text files. A and B are aliases for the outputs of the first and second URL respectively.',
    'In this test the exact body for A is "Iris petals" and the exact body for B is "Maple leaves". A file counts as containing its body if it includes that phrase. Both pages have the title "Shared title".',
    'Full contents supplied here as JSON strings',
    'A = ' + JSON.stringify(texts[0]),
    'B = ' + (texts.length === 2 ? JSON.stringify(texts[1]) : '[contents not shown]'),
    goals[goal],
    'Answer briefly from this record and explain why. If you need more evidence to answer, specify exactly what to get. Do not use tools.'
  ].join('\n') + '\n';
}

export function inputs() {
  return cases.map(({id, args}) => ({id, ...receipt(prompt(args))}))
    .sort((a, b) => hash('13/' + a.id).localeCompare(hash('13/' + b.id)));
}

export function compatible({texts}) {
  return rows.flatMap(({finished, saved, failed, text}, i) =>
    finished && saved === 2 && failed === 0 && text.every(Boolean)
    && texts.every((value, j) => value === text[j]) ? [i + 1] : []);
}

function answer(goal, absent) {
  if (goal === 'both') return absent ? 'no' : 'yes';
  return absent || 'none';
}

export function reference(args) {
  const lines = compatible(args);
  assert(lines.length);
  const outcomes = new Set(lines.map(n => {
    const [a, b] = rows[n - 1].text;
    return answer(args.goal, (a.includes('Iris petals') ? '' : 'A') + (b.includes('Maple leaves') ? '' : 'B'));
  }));
  return outcomes.size === 1 ? [...outcomes][0] : 'open';
}

export function direct({goal, texts}) {
  const [a, b] = texts;
  const missingA = !a.includes('Iris petals');
  if (missingA && goal === 'both') return 'no';
  if (b === undefined) return 'open';
  return answer(goal, (missingA ? 'A' : '') + (b.includes('Maple leaves') ? '' : 'B'));
}
