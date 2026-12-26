// Export the public inputs to the offline scorer without repository descriptions or topic text.
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {readPage} from './collect.mjs';
import {pack} from './score.mjs';
import {readStudy} from './study.mjs';

const [dir, out] = process.argv.slice(2);
if (!dir || !out) throw new Error('usage: node --experimental-transform-types snapshot.mjs <journal-directory> <output-directory>');
const {pages, seal} = readStudy();
const run = JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8'));
if (run.seal !== seal) throw new Error('Study changed since collection started');
const split = Math.ceil(pages.length / 12) * 6;
for (const [i, part] of [pages.slice(0, split), pages.slice(split)].entries()) {
  const rows = [];
  for (const page of part) {
    const raw = readPage(dir, page);
    if (!raw) continue;
    const {query, candidates, ...rest} = raw;
    rows.push(JSON.stringify({...rest, items: candidates?.map(pack)}));
  }
  const data = `{"seal":"${seal}","started":${run.started},"pages":[\n${rows.join(',\n')}\n]}\n`;
  writeFileSync(join(out, `pages-${i + 1}.json`), data, {flag: 'wx'});
}
