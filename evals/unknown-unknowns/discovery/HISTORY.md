# When an ordinary search looks successful

Retrospective replay on 2026-12-26 UTC. All three cohorts had been scored
before this analysis. Input files and sampling limitations are in the
[original report](../RESULTS.md) and [shortlist report](../shortlist/RESULTS.md).
The former used unconstrained native queries. The latter requested short
queries, retained one question per resolved repository, and recorded more
ranking fields. Three of the later 93 targets also appear in the original
100 when matching both names. No fresh network requests or conversation
logs were used.

## Three planned searches per arm

A uses three ordinary queries. R uses those queries with README text
included in the index. Mixed uses A1 R2 R3. Each cell counts questions
where an accepted name or its recorded alias occurred at least once.
The first five are a prefix of a recorded ten-result page. These are
unions before merging. The old pages lack the metadata for a production
ranking replay.

| Cohort | First result A / R | First five A / R | First ten A / R / Mixed | Both A and R at ten | A only | R only | Neither |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original dev, 50 | 8 / 9 | 10 / 11 | 10 / 15 / 15 | 10 | 0 | 5 | 35 |
| Original holdout, 50 | 6 / 3 | 8 / 8 | 9 / 13 / 15 | 4 | 5 | 9 | 32 |
| Original combined, 100 | 14 / 12 | 18 / 19 | 19 / 28 / 30 | 14 | 5 | 14 | 67 |
| Short queries, 93 | 10 / 10 | 23 / 25 | 27 / 27 / 31 | 16 | 11 | 11 | 55 |

The combined row pools the two preceding splits. For example, switching
from A to R at ten added 14 targets and lost five, a net gain of nine.
Keeping all six pages instead retained 33 targets at twice the search budget.

## Two different empty-result rules

All rows start with A1 A2 A3 and keep the original results. "Matched"
appends Ri only when Ai returned no repositories. "Any" appends all
three R pages if at least one A page was empty. New names exclude any
repository on the three A pages and are deduplicated within each question.
Costs are logical page slots. The original study did not log all retries.

| Cohort | Matched calls | New names | Extra targets | Any calls | Extra targets | All three A pages empty |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original dev | 18 | 174 | 0 | 48 | 3 | 0 |
| Original holdout | 6 | 59 | 0 | 15 | 1 | 0 |
| Original combined | 24 | 233 | 0 | 63 | 4 | 0 |
| Short queries | 3 | 28 | 0 | 9 | 0 | 0 |

In the original 100, 21 R pages recovered targets missed by A across
14 different questions. Every one of the 21 corresponding ordinary
queries returned candidates. Ten of the 14 questions had three nonempty
ordinary pages. Four had another query with no candidates. Five had
all 30 positions filled. Among the 93 later questions, 16 such pages
covered 11 questions. Nine of those 11 had all 30 positions filled.

As a post hoc reference, draw 24 distinct R slots uniformly from the
original 300, allowing several slots per question. Seven of the 14
missed targets occurred on one R page each, seven on two each.
The expected number recovered is 1.637. For a target on h pages its
contribution is `1 − C(300 − h, 24) / C(300, 24)`.
The chance of recovering none is `C(279, 24) / C(300, 24)`, or 16.28%.
The corresponding values for three slots among the later 279 are 0.172
and 83.71% (six single-page and five two-page targets). This draw uses
different slots from the one-R2-per-question rule below.

### The fourteen original recoveries

Numbers are ordered by query. A dash in the last column means the target
did not appear. The fourth request policy R2 uses the middle entry.
Source records are [dev](../data/dev-results.json) and
[holdout](../data/holdout-results.json).

| ID | Ordinary lengths | R ranks |
| --- | --- | --- |
| D04 | 0 / 8 / 10 | – / – / 7 |
| D16 | 7 / 10 / 10 | 3 / 1 / – |
| D18 | 10 / 10 / 0 | 1 / 4 / – |
| D35 | 10 / 0 / 10 | 3 / – / 7 |
| D38 | 10 / 3 / 10 | – / – / 8 |
| H02 | 6 / 8 / 10 | – / 5 / – |
| H09 | 10 / 10 / 10 | – / 6 / – |
| H12 | 10 / 10 / 10 | – / 10 / – |
| H17 | 6 / 10 / 10 | 6 / 5 / – |
| H25 | 10 / 10 / 10 | – / 9 / – |
| H34 | 10 / 10 / 10 | – / 4 / 5 |
| H37 | 10 / 7 / 4 | – / 3 / 3 |
| H39 | 0 / 10 / 10 | – / 9 / – |
| H45 | 10 / 10 / 10 | 6 / 1 / – |

## Which fourth request?

Append one page per question. Shortest and longest select the ordinary
page with fewest or most results. Shared counts positions whose name
also appeared on another ordinary page. All ties use earlier query order.
The all-six column spends three extra requests per question. No ordinary
hit can be lost in an append-only union.

| Cohort | R1 | R2 | R3 | Shortest | Longest | Most shared | Least shared | All six, extra |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original dev | 3 | 2 | 3 | 1 | 4 | 3 | 2 | 5 |
| Original holdout | 2 | 9 | 2 | 3 | 3 | 2 | 4 | 9 |
| Short queries | 6 | 6 | 4 | 6 | 6 | 6 | 4 | 11 |

Restricting to tasks with three nonempty ordinary pages, the next table
spends R2 calls on one third, rounded down. The distinct-name ratio is
the number of distinct names divided by returned positions. Uniform
chooses questions uniformly and uses the same R2 action. Expected gains
average random selection at the cutoff. The other rankings and actions
tried on these data are in [replay.mjs](replay.mjs).

| Cohort | Eligible | Budget | R2 gains if all eligible searched | Highest distinct-name ratio | Uniform |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original dev | 34 | 11 | 1 | 0.58 | 0.32 |
| Original holdout | 45 | 15 | 8 | 3.00 | 2.67 |
| Short queries | 90 | 30 | 6 | 2.68 | 2.00 |

The [new protocol](PLAN.md) records which rule was taken forward.
