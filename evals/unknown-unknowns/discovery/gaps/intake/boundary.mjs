import assert from 'node:assert/strict';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';

const client = new Client({name:'intake-replay', version:'1'});
await client.connect(new StdioClientTransport({
  command:process.execPath, args:['dist/server.mjs'], env:{ARIQ_ANONYMOUS:'1'}
}));
async function call(args) {
  const res = await client.callTool({name:'ariq_explore',arguments:{activated:true,...args}});
  assert(!res.isError);
  const data = JSON.parse(res.content[0].text);
  const {status,code,requirements,researchOutcome,searchesReported,disclosures} = data;
  console.log(JSON.stringify({status,code,requirements,researchOutcome,searchesReported,disclosures}));
  return data;
}
const rename = 'player:rename', remove = 'player:delete';
const evidence = {
  step:'observe', query:'video player rename and delete files',
  sources:[{
    url:'https://github.com/metel-sky/video_player_fik/blob/52ee51ae1d12fe63f6be2014e70fd3846008f31e/README.md#L11',
    kind:'docs', level:'inspected', locator:'README.md L11',
    capability:'Rename the video file on disk from the playlist', supports:[rename]
  }]
};
try {
  for (const mode of ['omitted','declared','late']) {
    const {sessionId} = await call({...evidence,requirements:mode==='declared'?[rename,remove]:[rename]});
    assert(sessionId);
    if (mode==='late') {
      const duplicate = await call({...evidence,sessionId,requirements:[remove]});
      assert.equal(duplicate.code,'use_inspect_for_requirement_links');
      const updated = await call({step:'observe',query:evidence.query,sessionId,requirements:[remove]});
      assert.equal(updated.status,'duplicate');
      assert.equal(updated.requirements.length,2);
    }
    const done = await call({step:'finish',sessionId});
    assert.equal(done.searchesReported,1);
    assert.equal(done.requirements[0].state,'reported_support');
    assert.equal(done.requirements.length,mode==='omitted'?1:2);
    if(mode!=='omitted') assert.deepEqual(done.requirements[1],{id:remove,state:'unresolved'});
  }
} finally {
  await client.close();
}
