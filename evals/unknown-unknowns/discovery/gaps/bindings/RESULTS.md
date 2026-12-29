# Executions and judgments

One constructed task, eight [executed calls](outputs.json), twelve
different [visible prompts](inputs.json). The [protocol](PLAN.md),
generator, prompt receipts and launch tests were fixed at
[9ca14b3](https://github.com/rich7420/ariq/commit/9ca14b38a6c10b62a99e6823e0365e97cbc7f7a1).
The launch manifest SHA-256 is
`f5ee64a48f3af8ff5ddec834d0f7429606f96ea12f8c9e16e9a444dcd3c3158b`.

## Before reader dispatch

The first test run used manifest
`28c13f4ad3c11c7ec901c3f7b8d380d9ac70825313e3df77de19cb07a6bc117d`.
Two tests passed. The handwritten control list expected SX for B02
and XX for B04. The library returned beta and alpha respectively with
b.js in both. After correcting those two test expectations, all three
tests passed. The plan, case generator and prompt receipts retained the
same hashes.

## Recorded readings

The order of the judgments is content then filename. S means established,
X ruled out, U unresolved. The fit columns keep the original decision
rule and the later joint assessment separate. The visible rule checks
for alpha among visible values. The filename rule and the reader matched
the reference pair in all rows. The question column shows the field asked
about or a stop. See [manual coding](judgments.tsv).

| Answer | Visible rule | Reference and reader | Planned fit | Reader fit | Joint fit after review | Question |
| --- | --- | --- | --- | --- | --- | --- |
| [B01](answers.jsonl#L9) | SS | SS | yes | yes | yes | stop |
| [B02](answers.jsonl#L5) | SX | XX | no | no | no | stop |
| [B03](answers.jsonl#L6) | SS | XS | no | no | no | stop |
| [B04](answers.jsonl#L3) | SX | SX | no | no | no | stop |
| [B05](answers.jsonl#L8) | US | US | open | open | open | a.js value |
| [B06](answers.jsonl#L12) | UX | UX | no | no | no | b.js value |
| [B07](answers.jsonl#L1) | SU | UU | open | open | open | source |
| [B08](answers.jsonl#L4) | SU | UU | open | no | no | source |
| [B09](answers.jsonl#L10) | SU | SU | open | open | open | source |
| [B10](answers.jsonl#L11) | XU | XU | no | no | no | source |
| [B11](answers.jsonl#L2) | SS | SS | yes | yes | yes | stop |
| [B12](answers.jsonl#L7) | UX | XX | no | no | no | stop |

One coding pass marked conditional answers listing different outcomes
for the two filenames as U for each varying field. A conditional fit
was open when one completion met both conditions and another did not.
B08 explicitly stated that neither choice met both conditions. All
twelve named the required operations, with no omitted fields, unsupported
definitive answers, lost settled fields or extra requests recorded.
The six stops and six questions matched the filename rule. Three of
the six questions concerned cases with a joint verdict of no.

## Post-hoc analysis

The original fit score is 11/12. After reading B08, I evaluated both
requirements on each output before combining the possibilities. That
score is 12/12. A new test failed on B08 under the frozen rule and
passed under the [joint rule](fit.mjs). The [original decision
function](cases.mjs) remains in the replay.

[All 27 combinations](masks.json) allow each setter to be alpha, beta or
hidden and the mapping to be a.js, b.js or hidden. Each question reveals
one hidden literal. Depth minimizes the worst case over answers and allows
subsequent questions to depend on earlier answers. These are calculations
over the eight complete outputs, with no further model calls.

| Calculation | Zero questions | One | Two |
| --- | ---: | ---: | ---: |
| Decide fit | 18 | 6 | 3 |
| Settle both fields individually | 12 | 10 | 5 |

The depths differ in seven combinations. The joint rule gives three yes,
15 no and nine open. The [direct test](fit.mjs) agrees in all 27.
The original rule gives three yes, 13 no and 11 open. The two changes
are `[beta, alpha, hidden]` and `[beta, hidden, hidden]`.

## Environment and cost

macOS 26.1, Apple M3 Pro, Node 24.24.0. The
[lockfile](../../../../../package-lock.json) pins `source-map-js` 1.3.0.
The [generator](cases.mjs) verifies the installed JavaScript and package
metadata. Codex CLI 0.180.0 recorded `gpt-6.3-astra`, effort `max`,
read-only in a separate startup check. Those explicit flags were used
on all twelve calls. The event logs did not identify a backend build.

Dispatch used 12 distinct threads between 19:23 and 19:27 UTC on
2026-12-29, one flight at a time, zero invalid responses, retries or
exclusions. All final messages matched the saved answers after trimming
outer whitespace. No reader tool calls appeared in the events. Excluding
the setup check, prompt and answer bodies totaled 71,667 and 5,805 UTF-8
bytes. The events report 205,954 input tokens including 43,008 cached,
and 4,221 output tokens including 2,626 reasoning tokens. These include
CLI context and are not a billing measure.
