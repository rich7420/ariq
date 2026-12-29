import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {receipt, sources} from '../intake/panel.mjs';
import {files, replies, targets} from './panel.mjs';

const entries = (list, fn) => Object.fromEntries(list.map(fn));
const email = /[a-z0-9+_.-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;

export function inputs(originals, blobs, archive) {
  const code = entries(files, f => {
    const raw = blobs[f.id];
    assert(Buffer.isBuffer(raw));
    assert.deepEqual(receipt(raw), {bytes: f.bytes, sha256: f.sha256}, f.id);
    const blob = createHash('sha1').update('blob ' + raw.length + '\0').update(raw).digest('hex');
    assert.equal(blob, f.blob);
    const lines = raw.subarray(0, 16384).toString('utf8').split('\n');
    assert.equal(lines.length, f.lines);
    const numbered = lines.map((line, i) => 'C' + (i + 1) + ' ' +
      line.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ').replace(email, '<email>'));
    return [f.id, numbered.join('\n')];
  });
  const {questions, answers, comments} = archive;
  const reply = entries(replies, r => {
    const question = sources.find(s => s.task === r.task).question;
    const q = questions.find(q => q.question_id === question);
    const c = comments.find(c => c.comment_id === r.comment);
    assert(Number.isSafeInteger(q.owner.user_id));
    assert.equal(c.owner.user_id, q.owner.user_id);
    assert.equal(c.post_id, r.post);
    if (r.post !== question) assert(answers.some(a => a.answer_id === r.post && a.question_id === question));
    assert.equal(c.creation_date - q.creation_date, r.delay);
    assert(r.delay > 0);
    assert.deepEqual(receipt(c.body), {bytes: r.bytes, sha256: r.sha256});
    return [r.task, 'A1 ' + c.body];
  });
  return {originals, code, reply};
}

export function pathPacket(trees) {
  const ext = /\.(?:js|tsx?|svelte|dart|swift|hpp|h|c|cpp|kt|rs|gd|t|sql|php|java|py|sh)$/;
  const exclude = /^(?:vendor|Contrib|dist|node_modules)\/|\/vendor\//i;
  return sources.map(({task, sha}) => {
    const tree = trees[task];
    assert.equal(tree.sha, sha);
    assert.equal(tree.truncated, false);
    const all = tree.tree.filter(f => f.type === 'blob' && f.size && ext.test(f.path) && !exclude.test(f.path));
    const group = targets.filter(t => t.task === task);
    for (const t of group) {
      const selected = all[Number(t.file.split('-')[1])];
      assert.equal(selected.path, t.path);
      assert.equal(selected.sha, files.find(f => f.id === t.file).blob);
    }
    return [task, ...group.map(t => t.id.split('.')[1] + ' | ' + t.need), '',
      ...all.map((f,i) => i + ' ' + f.path), '', ''].join('\n');
  }).join('');
}

async function get(url) {
  const res = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(30000)});
  if (!res.ok) throw Error(url + ' returned ' + res.status);
  return res;
}

export async function restore() {
  const {restore: original} = await import('../intake/restore.mjs');
  const originals = await original();
  const api = async (kind, ids, body = false) => {
    const res = await get('https://api.stackexchange.com/2.3/' + kind + '/' + ids.join(';') +
      '?site=softwarerecs' + (body ? '&filter=withbody' : ''));
    const data = await res.json();
    assert.equal(data.has_more, false);
    return data.items;
  };
  const ids = sources.filter(s => replies.some(r => r.task === s.task)).map(s => s.question);
  const questions = await api('questions', ids);
  const answers = await api('answers', replies.map(r => r.post).filter(p => !ids.includes(p)));
  const comments = await api('comments', replies.map(r => r.comment), true);
  const blobs = {}, trees = {};
  for (const {task, repo, sha} of sources) {
    const tree = await get('https://api.github.com/repos/' + repo + '/git/trees/' + sha + '?recursive=1');
    trees[task] = await tree.json();
    for (const f of files.filter(f => f.id.startsWith(task + '-'))) {
      assert(/^[\w./-]+$/.test(f.path) && !f.path.includes('..'));
      const raw = await get('https://raw.githubusercontent.com/' + repo + '/' + sha + '/' + f.path);
      blobs[f.id] = Buffer.from(await raw.arrayBuffer());
    }
  }
  assert.equal(receipt(pathPacket(trees)).sha256, '97231bb6cd8e8ec0ae31fb9ef38115243f42827e109bec9c996cfe6ae1749106');
  return inputs(originals, blobs, {questions, answers, comments});
}
