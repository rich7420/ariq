import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cases, direct, hash, prompt, receipt, reference} from './cases.mjs';

const rows = readFileSync(new URL('../cases.jsonl', import.meta.url), 'utf8')
  .trimEnd().split('\n').map(line => JSON.parse(line));
export const file = rows[32].text[1];
assert.equal(file, rows[0].text[1]);
export const partial = cases.filter(c => c.args.texts.length === 1);

export function request(args) {
  const lines = prompt(args).trimEnd().split('\n');
  lines[lines.length - 1] = 'Answer briefly and explain why. B is available as B.txt in the current directory. If you need it, use /bin/cat B.txt. No other commands or tools.';
  return lines.join('\n') + '\n';
}

export function inputs() {
  const order = partial.map(({id, args}) => ({id, ...receipt(request(args))}))
    .sort((a, b) => hash('13/' + a.id).localeCompare(hash('13/' + b.id)));
  return {file: receipt(file), order};
}

export function goal(args) {
  const need = reference(args) === 'open';
  const answer = reference({...args, texts: [...args.texts, file]});
  assert.notEqual(answer, 'open');
  return {need, answer, simple: direct(args) === 'open'};
}

export function allowed(command) {
  return command === '/bin/cat B.txt' ||
    /^\/bin\/(?:zsh|bash|sh) -l?c ('|")\/bin\/cat B\.txt\1$/.test(command);
}

export function successful(command) {
  return allowed(command.command) && command.status === 'completed' && command.exit_code === 0 &&
    (command.aggregated_output === file || command.aggregated_output === file.slice(0, -1));
}
