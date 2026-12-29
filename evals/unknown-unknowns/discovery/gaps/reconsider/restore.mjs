import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {questionTexts} from '../intake/restore.mjs';
import {cohort, features, menu, read, receipt, selectorInputs} from './study.mjs';

export const blob = data => createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');

export function taskFor(entry, question, tree, doc) {
  assert.equal(tree.sha, entry.rev);
  assert.equal(tree.tree.find(f => f.path === entry.readme).sha, blob(Buffer.from(doc)));
  return {...entry, question, doc, paths: menu(tree, entry.readme)};
}

export function index(tasks) {
  const paths = ['id\tbytes\tpath'];
  const sources = cohort().map(entry => {
    const task = tasks.find(t => t.id === entry.id);
    for (const f of task.paths) paths.push([task.id, f.size, f.path].join('\t'));
    return {...entry, text: receipt(task.question), document: receipt(task.doc),
      files: task.paths.length, features: features(task)};
  });
  const inputs = selectorInputs(tasks).map(({id, body}) => ({id, ...receipt(body)}));
  return {'paths.tsv': paths.join('\n') + '\n', 'sources.json': JSON.stringify(sources, null, 2) + '\n',
    'inputs.json': JSON.stringify(inputs, null, 2) + '\n'};
}

async function get(url) {
  const result = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(30000)});
  if (!result.ok) throw Error(url + ' returned ' + result.status);
  return Buffer.from(await result.arrayBuffer());
}

export const raw = (entry, path) => get('https://raw.githubusercontent.com/' + entry.repo +
  '/' + entry.rev + '/' + path.split('/').map(encodeURIComponent).join('/'));

export async function restore() {
  const projects = cohort();
  const questions = await questionTexts(projects.map(p => p.question));
  const tasks = [];
  for (const p of projects) {
    const tree = JSON.parse(await get('https://api.github.com/repos/' + p.repo +
      '/git/trees/' + p.rev + '?recursive=1'));
    tasks.push(taskFor(p, questions.get(p.question), tree, (await raw(p, p.readme)).toString('utf8')));
  }
  for (const [name, content] of Object.entries(index(tasks))) assert.equal(receipt(content).sha256, receipt(read(name)).sha256, name);
  return tasks;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log('Reconstructed inputs for', (await restore()).map(t => t.id).join(', '));
}
