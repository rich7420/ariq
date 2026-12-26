import {pathToFileURL} from 'node:url';
import {Explorations} from '../../../src/application/exploration.ts';
import {loadCases, menu, names, ordinary} from './pages.mjs';

const steps = [...ordinary, 'R2'];
const counts = () => ({n: 0, added: 0, hints: 0, previous: 0, first: 0, absent: 0});
const split = () => ({gain: counts(), dry: counts()});
const follow = () => ({misses: 0, anyRemaining: 0, validR2: 0, firstOnR2: 0});

// The observed searches are real. The mapping to host-reported leads is synthetic.
export function auditReceipts(rows) {
  const eligible = rows.filter(r => ordinary.every(k => r.pages[k].candidates.length));
  const observations = {A3: split(), R2: split()};
  const afterMiss = {gain: follow(), dry: follow(), dryWithHint: follow()};
  const rejected = [];
  let leadsOnly = 0;
  for (const {id, pages, want} of eligible) {
    const service = new Explorations();
    const prefix = k => names(pages[k]).slice(0, 8);
    const hit = k => prefix(k).some(name => want.has(name));
    let sessionId, followup, found = false;
    for (const k of steps) {
      const sources = prefix(k).map(name => ({
        url: 'https://github.com/' + name, kind: 'repository', level: 'lead', capability: 'Repository search lead',
      }));
      const result = service.call({activated: true, step: 'observe', sessionId, depth: 'standard',
        query: pages[k].query, outcome: sources.length ? 'results' : 'empty', sources});
      if (result.status !== 'recorded') {
        rejected.push({id, step: k, status: result.status, code: result.code});
        break;
      }
      sessionId = result.sessionId;
      const first = !found && hit(k);
      if (observations[k]) {
        const flag = result.newInformationGained ? 'gain' : 'dry';
        const group = observations[k][flag];
        group.n++;
        group.added += result.added.length;
        group.hints += Number(!!result.stoppingHint);
        group[found ? 'previous' : first ? 'first' : 'absent']++;
        if (k === 'A3' && !found && !first) {
          followup = afterMiss[result.stoppingHint ? 'dryWithHint' : flag];
          followup.misses++;
          followup.anyRemaining += Number(menu.some(key => !ordinary.includes(key) && hit(key)));
        }
        if (k === 'R2' && followup) {
          followup.validR2++;
          followup.firstOnR2 += Number(first);
        }
      }
      found ||= first;
      if (k === 'R2') {
        const finished = service.call({activated: true, step: 'finish', sessionId});
        if (finished.researchOutcome !== 'leads_only') throw Error('Unexpected finish for ' + id);
        leadsOnly++;
      }
    }
  }
  return {eligible: eligible.length, observations, afterMiss, rejected, leadsOnly};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href)
  console.log(JSON.stringify(auditReceipts(loadCases().rows), null, 2));
