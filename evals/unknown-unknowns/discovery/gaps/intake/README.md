# Can a reader identify the missing evidence from the original request?

**On these 13 requests, a separate checklist did not improve the
choice of what to verify.** Both prompts asking for a counterexample
raised a question that ordinary review left implicit.
Could the moderator [reset the buzzers](TRIALS.md#t08) for the next
round? A single counterexample instruction picked up that inferred
requirement. Giving the reader a separate checklist recovered no
additional gap and raised more doubts about supported claims. I would
keep ordinary review as the default on this evidence.

[Results](RESULTS.md) · [Each question and answer](TRIALS.md) ·
[Protocol](PLAN.md) · [Reproduce offline](REPLAY.md)

The [next comparison](../routing/README.md) reuses the ten distinct
open checks nominated here and tests which source can resolve each one.

| First assessment | Exact gap sets out of 13 | Unverified identified out of 46 | Supported checks flagged as gaps out of 34 | Targeted hits on 10 reads | Calls |
| --- | ---: | ---: | ---: | ---: | ---: |
| D · Ordinary review | 8–9 | 44 | 3–5 | 2 | 13 |
| S · D with a counterexample check | 7 | 45 | 7 | 1 | 13 |
| P · S with a prior request-only list | 2–3 | 45 | 10 | 1 | 26 |

Ranges show disagreement between two coding passes on the same answers.
All three recognized the [one explicit conflict](TRIALS.md#t08), a
four-player cap for an eight-person request. Exact means identifying every
unverified or blocked requirement with the right status and no additional
mandatory gaps. Just saying OPEN would have been right on all 13.

The request-only lists matched the full inventory on 11 of 13 questions.
They already included 46 of the 47 unverified or blocked conditions.
**Only one required gap was missing from the lists.** The reader picked
that one up. A single opportunity tells us very little about how often a
reader can recover a requirement it never listed.

All three approaches chose the same ten reads. Six contained new support.
Only one or two supported the particular check the reader proposed to
verify. In a [post hoc comparison](RESULTS.md#post-hoc-comparison-at-equal-read-counts),
125 of the 286 possible sets of ten contained at least six gains.

When given the rest of the text on all seven changed cases, each approach
recognized all nine new supports. All three kept every persistent gap open
on the four questions with gaps left. They still disagreed with the
reference about what counted as sufficient proof.

## What the list missed and what the answer lost

The [shirt mockup request](TRIALS.md#t07) concerns hundreds of products.
The [request-only list](answers.jsonl#L12) picked up that scale. The
[checklist-assisted diagnosis](answers.jsonl#L33) described automatic
combinations but left the volume unstated, and asked about masking a
design onto an existing photo. The [later assessment](answers.jsonl#L66)
explicitly mentioned hundreds, citing [line 8](https://github.com/ctdave001/automated_mockups/blob/77936c5c53b79b6c69e834d3e177bad3acb71c69/README.md#L8).
The first excerpts did not include that line. Our main rubric separates
batch support from capacity at the requested scale. The broader scoring
rule credits batch generation alone. The README gives the project's own
claim about capacity, without a measured workload.

The [monitor list](answers.jsonl#L11) went the other way. It mentioned
Philips monitors and picture settings. After seeing a specific supported
model, the [reader](answers.jsonl#L28) explicitly left the owner's model,
OS and connection open. A useful checklist needs room for conditions
that only become apparent when examining a candidate.

## Which question did a read answer?

In the [editor request](TRIALS.md#t12), opening a folder on the local
machine was already documented. All three readers wanted to verify
opening a remote directory. The [rest of the README](https://github.com/shahriar-ahmed-seam/markpad-ide/blob/db833c826ce7b3bc32269aa84bfb7d70b10fcb57/README.md#L50-L53)
added a memory claim and free, open-source status. It still left remote
directories unresolved. An available gain and a hit on the stated target
are different events.

The [PNG viewer](TRIALS.md#t10) shows how the reading standard matters.
The first excerpt says the viewer uses image alpha to reveal the desktop
on Windows. D asked about Windows 10. S and P wanted to verify that a
live window would remain visible through the image. The later text
explicitly listed Windows 10. Only D marked the case READY. If the user
needs a demonstration with a live microscope feed, a follow-up about that
setup is reasonable even though our reference accepts the desktop claim.

There was similar caution about hosting backup software on a particular
[storage machine](TRIALS.md#t05) and how [shirt mockups](TRIALS.md#t07)
would look on existing photos. The reference accepted the stated platform
and template workflows. Treat those disagreements as a reason to separate
a documented capability from fit to someone's actual setup.

## Implications for ARIQ

Keep the checks supplied by the host. In a [separate stdio reproduction](REPLAY.md#separate-check-of-the-mcp-boundary)
of [PR 43](https://github.com/handsomepidian9527/ariq/pull/43), the query
mentioned renaming and deleting videos. If the host declared only
renaming, there was no deletion entry at finish. Declaring deletion later
on the same query kept it open without reporting a second search.
This says what the server preserved. In the [actual reading task](TRIALS.md#t02),
all three readers noticed deletion.

I would keep the current default and skip a mandatory second pass.
Four reference inventories exceeded the six-check session limit. A check
can group related conditions, so that count alone cannot specify a new
limit. The next comparison should hold the number of calls fixed and ask for
one evidence status per requirement. Track both dropped requirements
and demands for extra proof. Give the reader a choice between a product
document and asking for a missing user detail. A document can name a
supported monitor. Identifying the monitor on someone’s desk can require
their input.

## Scope

These 13 questions came from a prior screen for plausible candidates.
Readers received no reference checklist, grading hints or rewritten task cards.
The [previous 44/44](../README.md) used two named checks and four related
states on each of 11 other questions. Do not pool these panels.

The two coding passes classify the same answers under the same CLI
defaults, with no independent user judgments. Each continuation uses the
remainder of one README. Only the first decision is scored on all 13.
The second assessment includes only the seven tasks with changed evidence.
We did not measure live discovery, run any candidate products, or ask
users what they knew or whether they changed decisions.
The [recorded results](RESULTS.md) include alternative interpretations
and disagreements. The [replay instructions](REPLAY.md)
give the runtime, hashes and reconstruction commands.
