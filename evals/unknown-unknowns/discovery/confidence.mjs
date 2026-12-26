import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {loadCases} from './pages.mjs';
import {gate, outcomes} from './next.mjs';

export function auc(scores, labels) {
  if (scores.length !== labels.length || !scores.every(Number.isFinite)) throw Error('Invalid score');
  const positives = scores.filter((_, i) => labels[i]);
  const negatives = scores.filter((_, i) => !labels[i]);
  let credit = 0;
  for (const p of positives) for (const n of negatives) credit += p === n ? 0.5 : Number(p > n);
  const pairs = positives.length * negatives.length;
  return {yes: positives.length, no: negatives.length, auc: pairs ? credit / pairs : null};
}

export function diagnose(rows, predictions) {
  const eligible = rows.map(outcomes).filter(r => r.eligible);
  const cases = [], excluded = [];
  let partialTokens = 0, incompleteCalls = 0, missing = 0;
  for (const row of eligible) {
    const pred = predictions[row.id];
    if (!pred || pred.error) {
      if (pred) {
        partialTokens += pred.completed.reduce((a, b) => a + b, 0);
        incompleteCalls += pred.attempts;
      } else missing++;
      excluded.push(row.id);
      continue;
    }
    const mean = pair => {
      if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isFinite)) throw Error('Invalid margins');
      return (pair[0] + pair[1]) / 2;
    };
    if (!Array.isArray(pred.tokens) || pred.tokens.length !== 4 || !pred.tokens.every(n => Number.isInteger(n) && n > 0))
      throw Error('Invalid token counts');
    const {disagreement, ownerShare, repeats, missingWords} = row.scores;
    const scores = {constant: 0, disagreement, ownerShare, repeats, missingWords,
      modelMiss: mean(pred.miss), modelGain: mean(pred.gain)};
    cases.push({...row, scores});
  }
  const inputTokens = cases.reduce((n, r) => n + predictions[r.id].tokens.reduce((a, b) => a + b), 0);
  const results = {};
  for (const key of Object.keys(cases[0]?.scores ?? {})) {
    const scores = cases.map(r => r.scores[key]);
    const misses = cases.filter(r => !r.before.hit);
    const {expected, lift, wins, losses, newNames} = gate(cases, scores);
    results[key] = {
      miss: auc(scores, cases.map(r => !r.before.hit)),
      gain: auc(scores, cases.map(r => r.after.R2.gain)),
      withinMiss: auc(misses.map(r => r.scores[key]), misses.map(r => r.after.R2.gain)),
      expected, lift, wins, losses, newNames,
    };
  }
  return {eligible: eligible.length, excluded, n: cases.length, budget: Math.floor(cases.length / 3),
    scoredCalls: cases.length * 4, inputTokens, missing,
    reportedAttempts: cases.length * 4 + incompleteCalls, partialTokens, results};
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const predictions = JSON.parse(readFileSync(new URL('predictions.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(diagnose(loadCases().rows, predictions), null, 2));
}
