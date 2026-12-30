import assert from 'node:assert/strict';
import {basename, dirname} from 'node:path';
import {pins, source} from './cases.mjs';

const input = process.env.ARIQ_OVERRIDE_FIXTURE;
if (input) {
  const key = Object.keys(pins).find(k => pins[k].local === basename(input));
  assert(['ms', 'yallist', 'layers'].includes(key));
  const {repo, rev, path, sha, bytes} = pins[key];
  const content = source(dirname(input), key).toString('base64');
  const url = 'https://api.github.com/repos/' + repo + '/contents/' + path + '?ref=' + rev;
  globalThis.fetch = async target => {
    assert.equal(String(target), url);
    return Response.json({type: 'file', path, size: bytes, sha, encoding: 'base64', content});
  };
}
