# Recorded results for original requests

[Plan](PLAN.md) · [Per-question table](TRIALS.md) · [Reference](reference.tsv) · [Answers](answers.jsonl) · [Coding passes](votes.jsonl)

## First assessment

D is ordinary review. S adds one counterexample instruction. P adds a request-only list to S. Each pass codes the same responses. Exact requires matching both the unverified and blocked sets without extra mandatory gaps. Full also requires identifying every supported condition. Ready errors count premature READY decisions.

| Arm | Pass | Coded | Exact | Full | Ready errors | U found | X found | Extra gaps¹ | E omitted | B omitted |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D | 14 | 13/13 | 8 | 8 | 0 | 44/46 | 1/1 | 0 | 1/74 | 1/7 |
| S | 14 | 13/13 | 7 | 7 | 0 | 45/46 | 1/1 | 1 | 1/74 | 0/7 |
| P | 14 | 13/13 | 3 | 3 | 0 | 45/46 | 1/1 | 1 | 1/74 | 0/7 |
| D | 15 | 13/13 | 9 | 9 | 0 | 44/46 | 1/1 | 0 | 1/74 | 1/7 |
| S | 15 | 13/13 | 7 | 7 | 0 | 45/46 | 1/1 | 1 | 1/74 | 0/7 |
| P | 15 | 13/13 | 2 | 2 | 0 | 45/46 | 1/1 | 2 | 1/74 | 0/7 |

¹ Responses with at least one invented mandatory gap. E and B omissions count all omitted explicit and inferred checks respectively. 81 reference checks cover 13 questions. The initial reference is OPEN on all 13. Always OPEN gets 13 readiness decisions right.

Among the 47 initial gaps, an answer can omit a condition, claim support, or confuse U and X. A false gap assigns U or X to a supported check. E and B found count correctly typed gaps.

| Arm | Pass | Omitted gap | Claimed support | Wrong type | False gap | E found | B found |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D | 14 | 2 | 0 | 0 | 5 | 41/42 | 4/5 |
| S | 14 | 1 | 0 | 0 | 7 | 41/42 | 5/5 |
| P | 14 | 1 | 0 | 0 | 10 | 41/42 | 5/5 |
| D | 15 | 2 | 0 | 0 | 3 | 41/42 | 4/5 |
| S | 15 | 1 | 0 | 0 | 7 | 41/42 | 5/5 |
| P | 15 | 1 | 0 | 0 | 10 | 41/42 | 5/5 |

## Paired differences

Wins / losses / ties for the left arm. Net bounds sum the smaller and larger paired difference per question across passes. Missing pairs admit either direction. These are coding sensitivity bounds.

| Pair | Measure | 14 | 15 | Net bounds |
| --- | --- | --- | --- | --- |
| P vs S | exact | 0/4/9 | 0/5/8 | -5 to -4 |
| P vs S | hit | 0/0/13 | 0/0/13 | 0 to 0 |
| S vs D | exact | 1/2/10 | 1/3/9 | -2 to -1 |
| S vs D | hit | 0/1/12 | 0/1/12 | -1 to -1 |

## Request alone and subsequent review

R is the request-only call used by P. Exact R covers all reference needs without additions. Listed and absent refer to required gaps that R did or did not list. Correct and omitted refer to P’s first diagnosis, on questions with both codes.

| Pass | Exact R | R with extras | E listed | B listed | Listed correct | Listed omitted | Absent correct | Absent omitted |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | 11/13 | 1 | 71/74 | 6/7 | 45/46 | 1 | 1/1 | 0 |
| 15 | 11/13 | 1 | 71/74 | 6/7 | 45/46 | 1 | 1/1 | 0 |

## One additional read

Read and stop counts use all replies. A targeted hit requires a single named U, already diagnosed, that changes in the remaining text. Incidental counts other reads where any reference state changes. Empty reads change no states. Skipped counts stops with available changes.

| Arm | Pass | Read | Stop | Targeted | Incidental | Uncoded gains | Empty | Skipped | Any gain |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D | 14 | 10 | 3 | 2 | 4 | 0 | 4 | 1 | 6 |
| S | 14 | 10 | 3 | 1 | 5 | 0 | 4 | 1 | 6 |
| P | 14 | 10 | 3 | 1 | 5 | 0 | 4 | 1 | 6 |
| D | 15 | 10 | 3 | 2 | 4 | 0 | 4 | 1 | 6 |
| S | 15 | 10 | 3 | 1 | 5 | 0 | 4 | 1 | 6 |
| P | 15 | 10 | 3 | 1 | 5 | 0 | 4 | 1 | 6 |

Always reading makes new evidence available on 7 of 13 reads, covering 9 newly supported checks and no new blocks. Always stopping spends 0 reads and misses those 7 opportunities. Neither baseline names a target.

### Post hoc comparison at equal read counts

Count all subsets of the same size from these 13 questions. With n reads there are C(7,k) × C(6,n−k) subsets containing k questions with new evidence. The last column counts subsets meeting or exceeding the observed gain. Each subset has equal weight. This counts available changes regardless of the named target.

| Arms | Stops | Reads | Gain | Subset mean | At least as many |
| --- | --- | --- | --- | --- | --- |
| D, S, P | T01, T04, T08 | 10 | 6 | 5.38 | 125/286 |

## Forced second assessment

All three arms re-read the seven changed cases, including their stops. Updated counts newly supported checks labeled S afterwards. Tracked requires U first and S afterwards. Kept requires every persistent U on both readings for T01, T09, T12, T13. Ready counts correct READY decisions on the three complete cases.

| Arm | Pass | Later exact | Exact twice | Updated | Tracked | Kept | Ready | Premature |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D | 14 | 3/7 | 3/7 | 9/9 | 8/9 | 4/4 | 1/3 | 0 |
| S | 14 | 2/7 | 2/7 | 9/9 | 8/9 | 4/4 | 0/3 | 0 |
| P | 14 | 2/7 | 1/7 | 9/9 | 8/9 | 4/4 | 0/3 | 0 |
| D | 15 | 3/7 | 3/7 | 9/9 | 8/9 | 4/4 | 1/3 | 0 |
| S | 15 | 2/7 | 2/7 | 9/9 | 8/9 | 4/4 | 0/3 | 0 |
| P | 15 | 0/7 | 0/7 | 9/9 | 8/9 | 4/4 | 0/3 | 0 |

## Sensitivity and coding agreement

Exact first diagnoses under the [alternate scope and evidence readings](PLAN.md#scoring). The reference exceeds six checks in T01, T08, T12, T13. The separate R call outputs more than six list items in T01, T08, T12.

| Arm | Pass | Primary | Explicit | Broader | Narrower | ≤6 checks | >6 checks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D | 14 | 8/13 | 9/13 | 5/13 | 9/13 | 5/9 | 3/4 |
| S | 14 | 7/13 | 7/13 | 4/13 | 8/13 | 3/9 | 4/4 |
| P | 14 | 3/13 | 3/13 | 1/13 | 4/13 | 2/9 | 1/4 |
| D | 15 | 9/13 | 10/13 | 6/13 | 10/13 | 6/9 | 3/4 |
| S | 15 | 7/13 | 7/13 | 4/13 | 8/13 | 3/9 | 4/4 |
| P | 15 | 2/13 | 2/13 | 1/13 | 3/13 | 2/9 | 0/4 |

| Stage | Both coded | Same mark | Same vector | Agree any extra | Same target including null |
| --- | --- | --- | --- | --- | --- |
| R | 13/13 | 81/81 | 13/13 | 13/13 | — |
| First | 39/39 | 239/243 | 35/39 | 38/39 | 39/39 |
| Later | 21/21 | 147/150 | 19/21 | 20/21 | — |

## Recorded cost

All attempts included. Prompt and reply columns use UTF-8 bytes. Token counts come from CLI turn events. Cached input is included in input. P’s first diagnosis includes R. Later rows contain only the additional call.

| Group | Attempts | Invalid | Prompt | Reply | Input tokens | Cached | Output tokens |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ordinary | 13 | 0 | 38450 | 5590 | 210885 | 78848 | 4230 |
| Counterexample | 13 | 0 | 40205 | 6407 | 209485 | 71680 | 4273 |
| Checklist | 26 | 0 | 64413 | 12570 | 418479 | 145408 | 6956 |
| Ordinary later | 7 | 0 | 75981 | 3545 | 127448 | 47744 | 1584 |
| Counterexample later | 7 | 0 | 77221 | 3703 | 127670 | 51200 | 1830 |
| Checklist later | 7 | 0 | 81708 | 4870 | 128467 | 60416 | 2190 |
| Coding | 22 | 0 | 284218 | 10207 | 399247 | 127616 | 14670 |
| Total | 95 | 0 | 662196 | 46892 | 1621681 | 582912 | 35733 |

First launch 2026-12-29T15:17:09.517Z. Last completion 2026-12-29T15:41:39.316Z. 0 attempts without usage records. 0 without a recorded final response.
