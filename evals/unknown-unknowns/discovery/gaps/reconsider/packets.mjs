import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {answer, bundles, excerpt, order, read, receipt} from './study.mjs';
import {blob, raw, restore} from './restore.mjs';

export const rows = name => read(name).trimEnd().split('\n').map(s => JSON.parse(s));

export function menus() {
  const lines = read('paths.tsv').trimEnd().split('\n').slice(1).map(r => r.split('\t'));
  return JSON.parse(read('sources.json')).map(p => {
    const paths = lines.filter(([id]) => id === p.id).map(([, n, path]) => ({path, size: Number(n)}));
    assert.equal(paths.length, p.files);
    return {...p, paths};
  });
}

export function selections() {
  const replies = rows('selections.jsonl');
  return menus().flatMap(p => bundles(p, p.paths, replies));
}

export async function packets(tasks, fetchFile) {
  const files = [];
  const requests = [];
  const groups = selections();
  for (const task of tasks) {
    const these = groups.filter(g => g.id.startsWith(task.id + '-'));
    const text = new Map();
    for (const path of [...new Set(these.flatMap(g => g.files))].sort()) {
      const full = await fetchFile(task, path);
      assert.equal(full.length, task.paths.find(f => f.path === path).size, path);
      const prefix = excerpt(full);
      assert(full.subarray(0, Buffer.byteLength(prefix)).equals(Buffer.from(prefix)));
      text.set(path, prefix);
      files.push({id: task.id, path, git: blob(full), full: receipt(full), shown: receipt(prefix),
        lines: prefix.split('\n').length - Number(prefix.endsWith('\n'))});
    }
    for (const {id, files} of these) {
      const picked = Object.fromEntries(files.map(p => [p, text.get(p)]));
      requests.push({id, body: answer(task, picked)});
    }
  }
  const inputs = order(requests).map(({id, body}) => ({id, ...receipt(body)}));
  return {files, groups, requests, inputs};
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const {files, groups, inputs} = await packets(await restore(), raw);
  assert.deepEqual(files, JSON.parse(read('chosen.json')));
  assert.deepEqual(groups, JSON.parse(read('groups.json')));
  assert.deepEqual(inputs, JSON.parse(read('review-inputs.json')));
  console.log('Reconstructed', files.length, 'files and', inputs.length, 'answer packets.');
}
