import assert from 'node:assert/strict';

export function coverage(prior, call, cited) {
  const {endLine, totalLines} = prior;
  const seen = new Set(Array.from({length: endLine}, (_, i) => i + 1));
  let overlap = 0;
  if (call) {
    const {first, last, arguments: args} = call;
    assert.equal(args.repo, prior.repo);
    assert.equal(args.ref, prior.pinnedCommitSha);
    assert.equal(args.path, prior.path);
    assert.equal(first, args.startLine);
    assert.equal(last, Math.min(args.endLine, first + (args.maxLines ?? 400) - 1, totalLines));
    assert(Number.isInteger(first) && Number.isInteger(last) && first > 0 && first <= last);
    for (let n = first; n <= last; n++) {
      if (seen.has(n)) overlap++;
      seen.add(n);
    }
  }
  const spans = (a, b) => {
    for (let n = a; n <= b; n++) if (!seen.has(n)) return false;
    return true;
  };
  assert(cited[0] > 0 && cited[1] >= cited[0] && spans(...cited), 'citation not visible');
  return {added: seen.size - endLine, overlap, handler: spans(478, 492), action: seen.has(491),
    fit: spans(385, 414), citationUsesNewLines: cited[1] > endLine};
}
