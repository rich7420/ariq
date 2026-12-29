import assert from 'node:assert/strict';
import test from 'node:test';
import {sources} from './panel.mjs';
import * as api from './restore.mjs';

function respond(t, questions, posts) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async url => {
    const path = new URL(url).pathname;
    calls.push(path);
    return Response.json({items: path.startsWith('/2.3/questions/') ? questions : posts});
  });
  return calls;
}

test('one fallback for missing bodies joins out-of-order posts by question ID', async t => {
  const calls = respond(t, [
    {question_id:2,title:'Second',body:'Original'},
    {question_id:1,title:'First'},
    {question_id:3,title:'Third',body:null}
  ], [
    {post_id:3,post_type:'question',body:'<p>Third body</p>'},
    {post_id:1,post_type:'question',body:'First body'}
  ]);
  const text = await api.questionTexts([1,2,3]);
  assert.deepEqual([...text], [[1,'First\nFirst body\n'],[2,'Second\nOriginal\n'],[3,'Third\nThird body\n']]);
  assert.deepEqual(calls, ['/2.3/questions/1;2;3','/2.3/posts/1;3']);
});

test('a missing body cannot be filled by an answer or an unrelated post', async t => {
  const first = sources[0].question;
  respond(t, sources.map(s => ({question_id:s.question,title:'Q'})), [
    {post_id:first,post_type:'answer',body:'An answer'},
    {post_id:1,post_type:'question',body:'Wrong question'}
  ]);
  await assert.rejects(api.restore(), new RegExp('Missing body for question ' + first));
});

test('a changed fallback body still fails the original digest check', async t => {
  const ids = sources.map(s => s.question);
  t.mock.method(globalThis, 'fetch', async url => {
    if (url.includes('/questions/')) return Response.json({items:ids.map(question_id => ({question_id,title:'Q'}))});
    if (url.includes('/posts/')) return Response.json({items:ids.map(post_id => ({post_id,post_type:'question',body:'Changed'}))});
    return new Response('readme');
  });
  await assert.rejects(api.restore(), {code:'ERR_ASSERTION',message:/^T01 question\b/});
});
