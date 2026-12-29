import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {material, sources} from './panel.mjs';

async function get(url) {
  const response = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(30000)});
  if (!response.ok) throw Error(url + ' returned ' + response.status);
  return response;
}

// Only these entities occur in the archived questions. Any drift fails the digest check.
const plain = text => text.replace(/<[^>]+>/g, ' ').replaceAll('&quot;', '"')
  .replaceAll('&amp;', '&').trim().replace(/\s+/gu, ' ');

export async function restore() {
  const ids = sources.map(s => s.question).join(';');
  const result = await get('https://api.stackexchange.com/2.3/questions/' + ids +
    '?site=softwarerecs&filter=withbody');
  const {items} = await result.json();
  const inputs = {};
  for (const s of sources) {
    const item = items.find(q => q.question_id === s.question);
    assert(item, 'Missing question ' + s.question);
    const question = plain(item.title) + '\n' + plain(item.body) + '\n';
    assert(/^[\w.-]+\/[\w.-]+$/.test(s.repo) && /^[a-f0-9]{40}$/.test(s.sha));
    const raw = await get('https://raw.githubusercontent.com/' + s.repo + '/' + s.sha + '/README.md');
    const bytes = Buffer.from(await raw.arrayBuffer());
    assert.equal(bytes.length > 16384, s.truncated, s.repo);
    inputs[s.task] = material(s, question, bytes.subarray(0,16384).toString('utf8'));
  }
  return inputs;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log('Verified questions and README files for', Object.keys(await restore()).length, 'tasks.');
}
