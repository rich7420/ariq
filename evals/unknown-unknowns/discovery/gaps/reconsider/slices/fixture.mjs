import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {read, receipt} from '../study.mjs';

export const {repo, rev} = JSON.parse(read('sources.json')).find(p => p.id === 'V083');
export const file = JSON.parse(read('chosen.json')).find(f => f.path === 'Classes/XANPDFScrollView.m');

export function source(path) {
  const bytes = readFileSync(path);
  assert.deepEqual(receipt(bytes), file.full);
  return bytes;
}

if (process.env.ARIQ_SLICE_FIXTURE) {
  const content = source(process.env.ARIQ_SLICE_FIXTURE).toString('base64');
  const url = 'https://api.github.com/repos/' + repo + '/contents/' + file.path + '?ref=' + rev;
  globalThis.fetch = async target => {
    assert.equal(String(target), url);
    return Response.json({type: 'file', path: file.path, size: file.full.bytes,
      sha: file.git, encoding: 'base64', content});
  };
}
