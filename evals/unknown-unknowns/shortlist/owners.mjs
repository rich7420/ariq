// Exploratory comparison for issue 4. It changes no live response and makes no additional requests.
import {pathToFileURL} from 'node:url';
import {mergeResults} from '../../../src/domain/candidate.ts';
import {DEPTH_PRESETS} from '../../../src/domain/depth.ts';
import {pairedCases, prefixes, readRecords} from './score.mjs';
import {readStudy} from './study.mjs';

const owner = c => c.name.split('/')[0].toLowerCase();

export function diversify(ranked, limit) {
  const selected = ranked.slice(0, limit);
  const owners = new Set(), repeats = [];
  selected.forEach((c, i) => {
    if (owners.has(owner(c))) repeats.unshift(i);
    owners.add(owner(c));
  });
  const duplicateSlots = repeats.length;
  const swaps = [];
  for (let i = limit; i < ranked.length && repeats.length; i++) {
    const next = ranked[i];
    if (owners.has(owner(next))) continue;
    const slot = repeats.find(j => {
      const prev = selected[j];
      if (!!prev.demotedFor !== !!next.demotedFor || prev.matchCount !== next.matchCount) return false;
      return prev.matchedQueries.every(q => next.matchedQueries.includes(q)
        || selected.some(c => c !== prev && c.matchedQueries.includes(q)));
    });
    if (slot === undefined) continue;
    swaps.push({deferred: selected[slot].name, fromRank: slot + 1, promoted: next.name, atRank: i + 1, reason: 'repeated_owner'});
    selected[slot] = next;
    owners.add(owner(next));
    repeats.splice(repeats.indexOf(slot), 1);
  }
  return {candidates: ranked.filter(c => selected.includes(c)), duplicateSlots, swaps};
}

export function compareOwners(cases, arm, depth) {
  const limit = DEPTH_PRESETS[depth].maxCandidates;
  const duplicates = [], changes = [], wins = [], losses = [];
  let extraOwners = 0;
  for (const {id, want, batches} of cases) {
    const ranked = mergeResults(prefixes(batches[arm], depth), Infinity);
    const {candidates, duplicateSlots, swaps} = diversify(ranked, limit);
    if (duplicateSlots) duplicates.push(id);
    if (!swaps.length) continue;
    extraOwners += swaps.length;
    changes.push({id, swaps});
    const hit = c => want.has(c.name.toLowerCase());
    const before = ranked.slice(0, limit).some(hit), after = candidates.some(hit);
    if (after && !before) wins.push(id);
    if (before && !after) losses.push(id);
  }
  return {duplicates, changes, extraOwners, wins, losses};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const study = readStudy();
  const {cases} = pairedCases(study, readRecords(study.seal));
  const result = {n: cases.length};
  for (const depth of ['standard', 'quick']) {
    result[depth] = {};
    for (const arm of ['A', 'Mixed', 'R']) result[depth][arm] = compareOwners(cases, arm, depth);
  }
  console.log(JSON.stringify(result, null, 2));
}
