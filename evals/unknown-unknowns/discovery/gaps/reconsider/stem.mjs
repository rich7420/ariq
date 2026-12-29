import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {compare, excerpt, read, receipt} from './study.mjs';
import {blob, raw} from './restore.mjs';
import {menus} from './packets.mjs';

// Post-hoc file availability only. No reader was given these packets.
export function picks() {
  return menus().map(({id, repo, rev, paths}) => {
    const name = repo.split('/')[1].toLowerCase();
    const matches = paths.filter(p => p.path.split('/').at(-1).split('.')[0].toLowerCase() === name);
    matches.sort((a, b) => b.size - a.size || compare(a.path, b.path));
    return {id, repo, rev, ...matches[0]};
  });
}

export async function windows(get) {
  const files = [];
  for (const p of picks()) {
    const data = await get(p, p.path);
    assert.equal(data.length, p.size);
    const prefix = excerpt(data);
    assert(data.subarray(0, Buffer.byteLength(prefix)).equals(Buffer.from(prefix)));
    files.push({id: p.id, path: p.path, git: blob(data), full: receipt(data), shown: receipt(prefix),
      lines: prefix.split('\n').length - Number(prefix.endsWith('\n'))});
  }
  return files;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = JSON.parse(read('stem.json'));
  assert.deepEqual(picks().map(p => [p.id, p.path, p.size]), files.map(f => [f.id, f.path, f.full.bytes]));
  if (process.argv.includes('--restore')) assert.deepEqual(await windows(raw), files);
  console.log(files.map(f => [f.id, f.path, f.shown.bytes]));
}
