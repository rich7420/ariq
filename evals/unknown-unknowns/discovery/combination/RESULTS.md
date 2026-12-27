# A third read with and without a combination instruction

**Zero additional questions solved in both passes.** All 24 questions
tied on first documented routes, including the 20 where every search
returned names. No questions were excluded. The planned threshold
was two net gains in each pass.

[Plan](PLAN.md) · [Questions and queries](queries.json) ·
[Document evidence](DOCUMENTS.md) · [Pilot](PILOT.md) ·
[Interpretation](../README.md#does-naming-the-combination-help-on-new-questions)

## How often choices changed

Plain already required one documented route covering every condition.
Combination also asked the reader to break it into capabilities and
look for clues to the whole combination. Each instruction got two
draws on the same shuffled menu. Each draw could use three searches
and three reads. The first two reads were common. Neither reader saw
them before choosing the third.

| Comparison | Different projects | Comparisons |
| --- | ---: | ---: |
| Plain 1 vs Plain 2 | 5 | 24 |
| Combination 1 vs Combination 2 | 5 | 24 |
| Plain 1 vs Combination 1 | 5 | 24 |
| Plain 1 vs Combination 2 | 6 | 24 |
| Plain 2 vs Combination 1 | 2 | 24 |
| Plain 2 vs Combination 2 | 5 | 24 |

On 16 questions all four draws chose the same project. On another
three, each instruction chose the same two names once each. Both
selected ranks 6 and 11 on question 79720. They selected ranks 10
and 15 in opposite orders on 25153, and ranks 4 and 9 in opposite
orders on 37460. These 19 questions contribute zero under every
assignment of document grades. The four cross comparisons reuse
the same 24 questions.

## Five questions with different frequencies

Each pair below gives the two selected **merged ranks**, with the
first two ranks reserved. The maximum is the largest possible net
gain before reading any documents. Both passes agreed on the initial
state and the final paired difference for each question.

| Question | Page sizes | Plain | Combination | Maximum | First two | Net |
| ---: | ---: | ---: | ---: | ---: | --- | ---: |
| 84363 | 6 / 10 / 1 | 4, 4 | 4, 6 | 0.5 | Operation | 0 |
| 56615 | 10 / 10 / 10 | 7, 4 | 4, 4 | 0.5 | Direct | 0 |
| 75875 | 10 / 10 / 0 | 5, 9 | 9, 9 | 0.5 | Unshown | 0 |
| 3511 | 10 / 10 / 10 | 3, 3 | 5, 5 | 1 | Direct | 0 |
| 46891 | 10 / 10 / 10 | 14, 14 | 14, 4 | 0.5 | Operation | 0 |

The pre-read range was −3 to +3. On 3511 the first read documented
Linux download resumption and the Combination choice added another
qualifying excerpt. On 56615 the second read described loading a new
set of expansion rules. The first-hit score gives no additional credit
on either question. Given just these initial grades, the range becomes
−1.5 to +1.5. This last calculation is a post hoc diagnostic.

On 84363 and 46891 the first two reads established the operation
without the requested shortcut. On 75875 neither established the
operation. Neither third option qualified on any of these three
questions. The two passes agreed on 19 of 20 full grades and all 20
Direct decisions. They differed on whether [an image comparison](DOCUMENTS.md#ratings-for-a-series-of-images)
established individual ratings.

| Questions | N | Wins | Losses | Ties | Unresolved | Net bounds in A and B |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| All | 24 | 0 | 0 | 24 | 0 | [0, 0] |
| Three nonempty pages | 20 | 0 | 0 | 20 | 0 | [0, 0] |
| At least one empty page | 4 | 0 | 0 | 4 | 0 | [0, 0] |

The bounds vary missing labels only. There were none among the
20 required documents. We left the other 60 distinct projects in
the union of initial reads and choices ungraded. The paired
difference is identified for these draws. Neither arm's absolute
hit rate can be recovered.

## Capture

On 2026-12-27 UTC, we continued the [earlier screen](../workflow/PLAN.md#screen)
of archived Software Recommendations Stack Exchange questions.
The 24 inclusions came from positions 127–196, with 46 exclusions
and one additional prompt visible at 197. We used only questions,
without opening answers, for this sample. The IDs in [queries.json](queries.json)
refer to `https://softwarerecs.stackexchange.com/q/ID`.

The [frozen revision](https://github.com/rich7420/ariq/commit/4e24b447c82b7e49b69a9668b28f770238986186)
preceded retrieval. SHA-256 of the plan followed by the query file
was `db6e5d1e5cf75fcb3d98f63fc5313cebc8e9075f07f5c69cb07c5be5b57c2097`.
The local driver used Node 25.2.1 and Python 3.15.2 on an Apple M3 Pro
with macOS 26.1.

- **12:21–12:29** — 72 anonymous search requests, all complete.
  Four empty pages, 574 returned positions, 296 unread menu entries.
  Twenty-one menus had 13 choices. The other three had 3, 9 and 11.
- **12:29–12:40** — 96 valid choices with valid percentages.
  Plain received 153,848 packet bytes and Combination received
  162,152. The difference was 173 bytes per choice. We transcribed
  the terminal messages by session name, checked them a second time
  and froze them before requesting documents. No redraws.
- **12:40–12:41** — Eight synthetic rubric controls matched the
  expected grades. These were separate from the 24 questions.
- **12:41–12:42** — 20 HEAD resolutions and 20 pinned README reads,
  all successful. Three excerpts reached the limit with text omitted.
  The 20 excerpts totaled 125,380 decoded bytes.
- **12:42–12:47** — 20 single-document assessments per pass,
  188,705 packet bytes each pass. The first pass was frozen at
  12:45:17 and the second at 12:47:50 before scoring.

Each writer, chooser and assessor ran in a fresh Codex context
without a model or effort override. We instructed each reader to
use only its packet. We did not enforce that restriction in software.
Model snapshot, sampling, caching, billed tokens and effective effort
were unreported. Packet counts exclude outer instructions and replies.
The 112 HTTP sends were shared evaluation work. They do not estimate
the cost of running a single policy.

## Offline replay

Use Node 22.22 or 24 from the repository root.

```sh
d=evals/unknown-unknowns/discovery/combination
(cd "$d" && shasum -a 256 -c SEALS.sha256)
node --experimental-transform-types "$d/replay.mjs"
npm test -- test/evals/discovery-combination.test.ts
```

[Outcomes](outcomes.json) stores the [compact ranking tuples](../../shortlist/README.md#reproduce-without-network-access)
in query order, two `[name, confidence]` draws per arm and the two
grades per required question and project. The replay rebuilds the
Standard merge, validates the choices, derives the exact set of
required grades and computes both passes. Raw descriptions, topics,
excerpts and model sessions are outside this repository. The replay
does not regenerate the model decisions or query GitHub.
