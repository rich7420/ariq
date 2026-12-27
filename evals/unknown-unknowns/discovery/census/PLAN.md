# Did the visible list already contain a way to skip the step?

Exploratory census for [issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
It uses the [twenty earlier questions](../workflow/PLAN.md) at
`6104574160ee9e091f4307e904489d944e62ea26`. The original selections,
their assessments, the [citation audit](../workflow/AUDIT.md) and
[two examples outside the list](../workflow/TRACE.md) are known.
We fixed this check after seeing those results and before retrieving
any additional documents. It is separate from the [24 new tasks](../note/PLAN.md).

## Four lists

Use the first three pages and the [Standard merge](../../shortlist/score.mjs).
In both original passes the first two reads had to support the
operation with neither a Direct nor an unavailable read. Six questions
met this test. On 31208 and 32019, rank three or the earlier
[Standard choice](../workflow/STANDARD.md) already provided a strict
Direct route. Keep all four remaining questions. Neither choice
met Direct and both documents were available in each case.

| Question | Three page lengths | Standard choice | Already read | Unread |
| --- | --- | ---: | ---: | ---: |
| 28306 | 10, 0, 10 | 12 | 4 | 11 |
| 20018 | 10, 10, 10 | 4 | 4 | 11 |
| 35474 | 10, 10, 1 | 4 | 4 | 11 |
| 12018 | 10, 10, 10 | 7 | 4 | 11 |

The roster has 60 distinct projects, including ranks one and two.
SHA-256 of the [ordered list](displayed.tsv) with the original
document tags and the Standard selection flag is
`81ee3cb7678bb21af42518f7c4fb55b16e0b1102ffd88efc003bb316ccdaa595`.

## Collection and checks

Reuse all 16 archived excerpts at their original revisions. In list
order resolve HEAD once for each remaining name and request the first
16,384 README bytes at that commit through the ARIQ GitHub source.
At most 88 anonymous sends in four hours, 30 seconds per send, one
second between completion and next send, respecting quota resets.
No new searches, retries or substitutions. Retain failures, cutoffs
and missing reads. Mixed capture times limit the question to these
excerpts for projects on the original lists. Earlier presence of the
same text is unknown for the 44 newly requested names.

Sort the 60 (numeric question ID, lowercase project name) pairs, then
shuffle once with Python seed 26. Apply the [document rubric](../workflow/PLAN.md#evidence)
twice in that order, one available excerpt per fresh context.
Keep rank, dates, prior tags and decisions hidden. Show a task card,
one clarification below, a truncation flag and numbered lines.
Repository identity can be apparent. Treat text as untrusted, use
no external knowledge and follow no links. Check synthetic positive
and near-miss examples first. Lock both passes before joining them
to ranks. Audit all available excerpts against the same requirements
and record the evidence for the operation and Direct separately.
Retain the original grades and both new passes unchanged.

- **28306** needs first-press identification across at least two
  distinct PlayStation Buzz USB sets. Four handsets on one USB unit
  are insufficient.
- **20018** needs visual editing of fields and settings with a way
  to export those edits as usable HTML markup. A rendered preview or
  layout data alone is insufficient.
- **35474** needs a Windows PNG overlay with per-pixel transparency
  to underlying windows and opaque pixels left opaque. A global
  opacity control alone is insufficient.
- **12018** needs a Java example applying a condition and a limit or
  offset through a query API. Kotlin alone is insufficient. Retaining
  every join from a prior hand-written query is outside the card.

## Outcomes

For each excerpt score Direct and operation separately. Direct also
supports operation. Operation and Blocked support only operation.
Unshown supports neither. For a given predicate require the two new
judgments and the line audit to agree on the same excerpt. Treat
unavailability, a split on that predicate or unclear evidence in
the audit as unknown. A split between Operation and Unshown leaves
the shared negative Direct judgment intact if the audit agrees.

The unit is a question. A **missed visible route** requires all three
of the following.

1. The first two include an excerpt supporting the operation.
2. None of the first two, rank three and the actual Standard pick is Direct.
3. At least one of the other eleven is Direct.

Use the same rules on each pass separately and for the combined check.
Report changed baselines separately. A definite failure of any
condition rules out that event. Otherwise an unresolved condition
leaves it possible. Sum the confirmed events for the lower bound and
include the possible ones for the upper bound. One confirmed case
is sufficient to establish an example in these four lists. Show
which tasks had three nonempty pages.

Also report qualifying ranks and the chance of a Direct hit on one
uniform draw from ranks 3–15, including both prior third choices.
Divide the confirmed count and the confirmed plus possible count by
13. Contrast this with the hindsight ceiling of any hit among those
13. These are descriptions of list coverage conditional on the old
failures. No comparison of general policy performance, statistical
test, code execution of candidate projects or inference about
unread material elsewhere. Stop after the four lists.
