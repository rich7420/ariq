import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {readPage} from '../shortlist/collect.mjs';
import {pack} from '../shortlist/score.mjs';
import {study} from './study.mjs';

const [journal, out] = process.argv.slice(2);
if (!journal || !out) throw Error('usage: node --experimental-transform-types snapshot.mjs <journal> <out>');
const {pages, seal} = study();
const run = JSON.parse(readFileSync(join(journal, 'run.json'), 'utf8'));
if (run.seal !== seal) throw Error('Wrong study journal');

// Split at task boundaries. Omit descriptions, URLs and topic strings from the public replay.
for (let offset = 0; offset < pages.length; offset += 200) {
  const rows = [];
  for (const page of pages.slice(offset, offset + 200)) {
    const result = readPage(journal, page);
    if (!result) continue;
    const {query, candidates, ...record} = result;
    rows.push(JSON.stringify({...record, items: candidates?.map(pack)}));
  }
  const data = '{"seal":"' + seal + '","started":' + run.started + ',"pages":[\n' + rows.join(',\n') + '\n]}\n';
  writeFileSync(join(out, 'pages-' + (1 + offset / 200) + '.json'), data, {flag: 'wx'});
}
