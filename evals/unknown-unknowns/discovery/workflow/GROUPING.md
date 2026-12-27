# Same searches, different candidate lists

Retrospective check on 2026-12-27 UTC. This keeps the choice from
[the full metadata menu](PLAN.md#reading-choices) fixed. Before reading
the documents we saw that one call returned the chosen third project
on 13 of 20 questions. Three separate calls returned all 20. We then
checked intermediate groupings, a larger single call, a common limit
on names reviewed and two previously analyzed sets of questions.

Each row uses **three GitHub searches per question**. `2+1` sends the
first two in one `ariq_search_repos` call and the last by itself. Calls
are in query order. Standard returns up to 15 candidates per call and
Deep up to 25. Both use up to ten per query. Positions count repetitions
across calls. Distinct counts remove duplicates within each question.
A name mentioned only as a demoted candidate gets no credit.

To simulate reviewing at most 15 distinct names, take turns across
lists starting with the first. In one turn skip duplicates until the
next unseen name or the end of that list. The whole response is still
sent. This review order is a projection. No host chose again from a
shortened list.

## Twenty metadata choices after three ordinary searches

Exposure counts questions where the **StopPick** third project
appeared. In this sample the two reserved names were also available
whenever the third was. The pair columns show gains and losses
relative to one Standard call. Each review order showed 276 distinct
names in total after the limit. The last column measures the full
tool text before applying that limit.

| Grouping | Calls per task | Positions | Distinct | Exposed | + / − | At 15 | + / − | UTF-8 bytes |
| --- | ---: | ---: | ---: | ---: | --- | ---: | --- | ---: |
| Standard | 1 | 276 | 276 | 13 | 0 / 0 | 13 | 0 / 0 | 173,916 |
| 1+2 | 2 | 413 | 408 | 18 | 5 / 0 | 14 | 1 / 0 | 258,800 |
| 2+1 | 2 | 403 | 399 | 20 | 7 / 0 | 13 | 1 / 1 | 253,507 |
| 1+1+1 | 3 | 471 | 466 | 20 | 7 / 0 | 13 | 0 / 0 | 301,901 |
| Deep | 1 | 414 | 414 | 18 | 5 / 0 | 13 | 0 / 0 | 249,410 |

- On 20120, the chosen project ranked 19th in the original merge and
  14th in the `2+1` rotation. On 31725, the corresponding ranks were
  13 and 17. The two changes canceled at the review limit.
- In `1+2`, 16321 entered the first 15 with no loss. On 20018 and
  12018 the chosen projects ranked 28th and 30th in the original
  merge. Neither appeared in the Deep batch.
- `2+1` still omitted 67 of 466 distinct question–project pairs from
  candidate lists. Five of the 67 appeared as names in demotion hints.
  The ranked third choice under Stop appeared on all 20 questions
  under every grouping before the review limit.

## Earlier questions with historical targets

The target here is the repository linked by the accepted answer or
its recorded alias. All eligible questions count, including those
where no page contained the target. None of the three samples share
a question ID. Both earlier samples required a resolvable repository
link. This study of 20 did not.

- [Shortlist](../../shortlist/RESULTS.md) retained 93/100 questions.
  Five were excluded at query writing, one for a target name in the
  prompt and one for a repeated target. The three ordinary pages
  contained 27 targets. Two were beyond 15, at ranks 16 and 26.
- [Discovery](../RESULTS.md) retained 59/60 complete blocks. Question
  45721 lacked R1 after an HTTP 403. The ordinary pages contained
  ten targets. One was beyond 15, at rank 19.
- The [original 100](../HISTORY.md) lack the fields needed to
  reconstruct ARIQ's demotions. They are outside this comparison.

These are the three ordinary queries. Gains and losses at 15 use
the Standard row for that sample as the reference.

| Sample | Grouping | Positions | Distinct | Exposed | At 15 | Gained at 15 | Lost at 15 |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| 93 | Standard | 1,393 | 1,393 | 25 | 25 | – | – |
| 93 | 1+2 | 2,258 | 2,201 | 26 | 25 | 33756 | 19731 |
| 93 | 2+1 | 2,256 | 2,225 | 26 | 22 | – | 16422, 37511, 19731 |
| 93 | 1+1+1 | 2,675 | 2,607 | 27 | 24 | – | 19731 |
| 93 | Deep | 2,264 | 2,264 | 26 | 25 | – | – |
| 59 | Standard | 881 | 881 | 9 | 9 | – | – |
| 59 | 1+2 | 1,447 | 1,399 | 10 | 10 | 69967 | – |
| 59 | 2+1 | 1,446 | 1,416 | 10 | 9 | – | – |
| 59 | 1+1+1 | 1,712 | 1,643 | 10 | 9 | – | – |
| 59 | Deep | 1,445 | 1,445 | 10 | 9 | – | – |

Using ordinary search for the first query and including README text
on the other two (Mixed), the 15-name counts in the same row order
were 28, 28, 26, 28, 28 on the 93 and 14, 12, 12, 14, 14 on the 59.
The [replay](grouping.mjs) also reports all three README searches,
the paired IDs and uncapped ranks. Single-query calls expose every
recorded name by construction.

## Measurement

Run `node --experimental-transform-types evals/unknown-unknowns/discovery/workflow/grouping.mjs`
offline for counts and ranks. The input tuples preserve ordering
fields. They omit full descriptions and topic strings, so they
cannot reproduce the byte column.

We checked the lists with the [MCP server](../../../../src/infrastructure/mcp/server.ts)
on `bb13bed`, Node 25.2.1, MCP SDK 1.32.3, macOS 26.1 arm64.
An in-memory client used a distinct session for each task, query set
and grouping. The session clock was fixed and the anonymous source
served captured candidates with no quota headers or live requests.
Across 2,380 sessions, 4,284 calls requested 7,140 simulated pages. Each
query ran once within each grouping. None triggered a broader retry.
The candidate order and demotion hints matched the compact input
replay. Only the 20 current tasks used the original metadata for byte
counts. We summed UTF-8 lengths of the MCP result text. This excludes
tool inputs, protocol framing, other messages and document reads.
There is no measurement of billed tokens or elapsed search time.
