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

async function items(kind, ids) {
  const result = await get('https://api.stackexchange.com/2.3/' + kind + '/' + ids.join(';') +
    '?site=softwarerecs&filter=withbody');
  return (await result.json()).items;
}

export async function questionTexts(ids) {
  const questions = await items('questions', ids);
  const selected = ids.map(id => {
    const q = questions.find(q => q.question_id === id);
    assert(q && typeof q.title === 'string', 'Missing question ' + id);
    return q;
  });
  const missing = selected.filter(q => q.body == null).map(q => q.question_id);
  const posts = missing.length ? await items('posts', missing) : [];
  return new Map(selected.map(({question_id:id, title, body}) => {
    const text = body ?? posts.find(p => p.post_type === 'question' && p.post_id === id)?.body;
    assert(typeof text === 'string', 'Missing body for question ' + id);
    return [id, plain(title) + '\n' + plain(text) + '\n'];
  }));
}

export async function restore() {
  const questions = await questionTexts(sources.map(s => s.question));
  const inputs = {};
  for (const s of sources) {
    const question = questions.get(s.question);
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
