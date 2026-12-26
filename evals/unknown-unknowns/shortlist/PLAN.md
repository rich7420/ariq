# Does a broader search survive the shortlist?

Plan for a fresh comparison on 2026-12-26, based on ARIQ `cdfdf30`.
The [earlier study](../RESULTS.md) counted the union of three top-ten pages.
Its mixed recipe was picked after seeing the answers. Replays of those tasks
are exploratory only. This run tests one recipe on new questions.

## Sample and queries

- Run the existing `sample.mjs` with seed 13 and 80 date windows. If it falls
  short of 100, extend to 120 windows with the same seed when quota permits,
  reusing already fetched pages. Stop if still short. Retain sampling failures
  separately from search attempts.
- Pool the two files of 50 without tuning. Bind every row to its numeric
  Software Recommendations question ID and the sealed plan. Drop later copies
  of duplicate IDs, questions in the original 100, or prompts that cannot
  safely be expressed as public technical terms. List exclusions, no replacement.
- A single query writer sees the title and excerpt, with no answers or search
  results. Write three ordered, distinct two- or three-word queries per question.
  Use plain public terms without search qualifiers or product names absent from
  the question. Put the most natural query first. Freeze and hash all queries
  before looking at any answers or results. Check for a renamed repository's
  current slug in the title or excerpt using the sampler's normalization.
  Exclude such questions. Keep the first question per resolved repository for
  the primary comparison. Also report how many questions share a repository.
- The baseline is a host given short-query guidance. It differs from the
  earlier unrestricted native arm. A known answer in model training remains
  possible. No model judges the returned candidates.

## Collection

For each question collect the same three queries twice. **A** uses ordinary
[GitHub repository search](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories).
**R** adds `in:name,description,topics,readme`. Alternate which goes first by
question, pairing the two versions of each query. **Mixed** reuses A1, R2 and
R3. Each arm uses three pages. Capture each page once per question, even if
another question uses the same words. No extra query, second page, or inspection.

Use the anonymous ARIQ GitHub source with `is:public`, ten items per page,
privacy validation on both forms, at least 6.3 seconds between sends and a
30-second network timeout per send. Allow one HTTP attempt per page, including
any retry proposed by the client. Log status, time, partial results, transport
failures and limit information. Honor limits before the next request. Keep
complete empty pages. Do not replace failed, partial or interrupted attempts.
On restart continue only with unsent pages. Stop after 600 search requests or
three hours of collection, whichever comes first. Record sampling traffic
separately. Do not change credentials.

## Scoring and decision

Only questions with all six pages complete in one attempt enter the paired
analysis. Report missing and unusable blocks separately. Compare full
case-insensitive `owner/repo` against the accepted link and its resolved
name. A different valid solution gets no credit. This measures recovery of
one documented answer, not novelty or developer utility.

- **Primary** — Mixed versus A after ARIQ's production merge at the
  `standard` cap of 15. Keep per-occurrence ordering and demotion inputs.
  The unit is one question per distinct accepted repository. Report both
  hit counts, paired wins and losses with IDs, net change and the exact
  two-sided McNemar p from the existing scorer. Treat questions as independent,
  with shared topics and a single query writer as limitations.
- **Decision** — Advance this recipe for further testing only with at least
  80 usable pairs, a net gain of at least six percentage points, at least
  twice as many wins as losses, and p ≤ 0.05. A smaller sample is inconclusive.
  Failure to pass does not establish equivalence. This study alone cannot
  change runtime defaults.
- **Secondary** — Report R, the ten-per-query union, the first five per query
  and the merged eight-candidate `quick` projection. The first five are prefixes
  of recorded pages. This is a replay of one repository-search call, without
  host selection, branching or follow-up. Owner diversity and individual
  examples are exploratory.
