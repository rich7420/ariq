# Recorded outcomes on the new questions

Of 600 anonymous searches, 599 returned HTTP 200. The R1 request on question
45721 returned HTTP 403 with no quota remaining. All ten slots of that
question were excluded. Under the [plan](PLAN.md), the analysis retained
**59 of 60 questions** with 5,806 repository occurrences.
The [live control](live/RESULTS.md) and [historical replay](HISTORY.md)
are separate.

## First three ordinary searches

Each A page used a different set of terms. Each corresponding R page used the
same terms with README text included. A match uses the repository named in the
accepted answer or its resolved name, ignoring case. The first table counts
questions before merging. The R1–R3 recoveries are a subset of those on
the seven pages outside A1–A3. The last column counts questions with no
target anywhere on the ten pages. The coverage field in the [offline
score](next.mjs) reproduces both tables.

| Ordinary results | Questions | A1–A3 hits | R1–R3 only vs A | Any of seven others after A miss | Never hit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Complete | 59 | 10 | 8 | 10 | 39 |
| All three nonempty | 58 | 10 | 8 | 10 | 38 |
| All 30 positions filled | 51 | 9 | 7 | 8 | 34 |

Mixed uses A1 R2 R3. The table compares each strategy with A on the same 59
questions. Each search returned at most ten names. The last two rows use the
first 15 names from ARIQ's standard merge.

| View | A hits | Other hits | Both | Other only | A only | Neither |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| R, union | 10 | 12 | 4 | 8 | 6 | 41 |
| Mixed, union | 10 | 15 | 8 | 7 | 2 | 42 |
| R, first 15 | 9 | 11 | 4 | 7 | 5 | 43 |
| Mixed, first 15 | 9 | 14 | 7 | 7 | 2 | 43 |

Appending Ri only if the corresponding Ai returned no candidates took one
additional request and produced no extra match. These counts use only the
first three query pairs in each block.

## Which questions get one more R2 search?

Eligible questions have three nonempty A pages, including questions where A
already hit. The priority score is the proportion of distinct names. Every
allocated request uses R2. Gains count first matches in the four-page union.
Uniform uses the same number of requests. The last two numeric columns are the
difference in expected gains and the conditional reference upper tail.

| Population | N | Calls | A hits | Recoverable | Priority | Uniform | Lift | Tail | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Eligible | 58 | 19 | 10 | 2 | 0.594 | 0.655 | -0.061 | 0.803 | threshold_not_met |
| Without the three slug cases | 55 | 18 | 7 | 2 | 0.581 | 0.655 | -0.074 | 0.814 | threshold_not_met |

The cutoff was 1.000. Of 58 eligible questions, 0 ranked above it and 32 tied
for 19 remaining slots. The number of recoveries ranged from 0 to 1 across tie
breaks. The expected number of new names was 173.375. The merged A lists
showed nine targets. Against stopping at A, the expected top-15 counts were
0.000 wins and 0.000 losses.

R2 added matches on questions 24589 and 52417. The allocation probabilities
were 0 and 19/32 respectively. Only 24589 brought the target into the first
15.

A supplementary arithmetic check specified after collection holds the score
groups and total number of recoveries fixed. Placing all recoveries at the
highest available scores gives an expected gain of 1.188, a lift of 0.532 and
a minimum reference tail of 0.300. This bound ignores the top-15 condition.
Even covering both recoveries with knowledge of the answers and ignoring all
score ties gives a maximum lift of 2 − (19 × 2 / 58) = 1.345 recoveries.

### A fourth search for each eligible question

Each fixed arm spends one extra request per eligible question. The uniform row
chooses among these four actions with equal probability. New names exclude the
A union and are distinct within a question. The final three columns compare
the remerged list with A at 15.

| Action | New names | Union gains | Wins | Losses | Net |
| --- | ---: | ---: | ---: | ---: | ---: |
| R1 | 479 | 3 | 1 | 0 | 1 |
| R2 | 504 | 2 | 1 | 0 | 1 |
| R3 | 488 | 5 | 4 | 0 | 4 |
| A4 | 543 | 1 | 1 | 0 | 1 |
| Uniform action | 503.5 | 2.75 | 1.75 | 0 | 1.75 |

With the answer known, an action could add a match to the union on 9
questions. At least one action could move the target into the first 15 on 6
questions, and every action would drop it on 0. These ceilings are computed
separately.

## Ranking a miss and ranking a recovery

The [secondary diagnostic](CONFIDENCE.md) scored 58 of 58 eligible questions.
It recorded 232 model attempts and 86,454 input tokens on completed
predictions. The paired budget was 19 R2 calls. A miss had 48 positives and 10
negatives. R2 recovery had 2 positives and 56 negatives overall and 2
positives and 46 negatives within misses.

AUC awards half credit for ties. Only the third AUC conditions on true misses.
The final columns are expected counts over allocation ties on all scored
questions.

| Ranking | Miss AUC | Gain AUC | Within misses | Gains | Top-15 wins | Top-15 losses |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Constant | 0.500 | 0.500 | 0.500 | 0.655 | 0.328 | 0.000 |
| Distinct fraction | 0.722 | 0.420 | 0.380 | 0.594 | 0.000 | 0.000 |
| Max owner share | 0.233 | 0.429 | 0.467 | 1.000 | 1.000 | 0.000 |
| Repeated positions | 0.274 | 0.580 | 0.620 | 1.000 | 1.000 | 0.000 |
| Missing query words | 0.371 | 0.576 | 0.587 | 1.000 | 0.000 | 0.000 |
| Model miss score | 0.458 | 0.460 | 0.467 | 0.750 | 0.000 | 0.000 |
| Model gain score | 0.608 | 0.594 | 0.592 | 0.500 | 0.500 | 0.000 |

## Exposure by budget

All policies below use the same 59 paired questions. Values before the last
column are mean percentages with at least one match, before merging. The last
column uses the standard list at three searches. Restarts use successive first
choices, including duplicates. At one slot, model restarts use just the first
run per question while model order averages ten first actions.

| Order | 1 | 3 | 5 | 10 | Top 15 at 3 |
| --- | ---: | ---: | ---: | ---: | ---: |
| A first | 11.86% | 16.95% | 20.34% | 33.90% | 15.25% |
| Mixed first | 11.86% | 25.42% | 28.81% | 33.90% | 23.73% |
| Uniform order | 6.27% | 16.13% | 23.27% | 33.90% | 14.22% |
| First displayed option | 6.27% | 17.63% | 22.88% | 33.90% | 15.76% |
| Model order | 7.12% | 16.10% | 23.39% | 33.90% | 14.07% |
| Uniform restarts | 6.27% | 14.81% | 20.17% | 27.19% | – |
| Model restarts | 10.17% | 15.25% | 16.95% | 18.64% | – |

The paired contrast subtracts Mixed from the model at three searches after
merging. It averages trajectories within each question before resampling.

| Population | N | Model | Mixed | Difference (pp) | Paired 95% interval (pp) |
| --- | ---: | ---: | ---: | ---: | ---: |
| All | 59 | 14.07% | 23.73% | -9.66 | -16.78 to -3.56 |
| Without the three slug cases | 56 | 12.32% | 19.64% | -7.32 | -13.57 to -2.14 |

Across all ten pages, 39 targets never appeared. Nine appeared on one page,
seven on two, two on three and two on four.

### Search and inference costs

Each cell reports mean distinct page keys / repository names per question. A
duplicate restart consumes a logical slot.

| Order | 1 | 3 | 5 | 10 |
| --- | ---: | ---: | ---: | ---: |
| A first | 1.00 / 9.63 | 3.00 / 27.85 | 5.00 / 46.14 | 10.00 / 84.02 |
| Mixed first | 1.00 / 9.63 | 3.00 / 28.58 | 5.00 / 46.92 | 10.00 / 84.02 |
| Uniform order | 1.00 / 9.84 | 3.00 / 28.28 | 5.00 / 45.42 | 10.00 / 84.02 |
| First displayed option | 1.00 / 9.79 | 3.00 / 28.18 | 5.00 / 45.40 | 10.00 / 84.02 |
| Model order | 1.00 / 9.96 | 3.00 / 27.30 | 5.00 / 44.14 | 10.00 / 84.02 |
| Uniform restarts | 1.00 / 9.84 | 2.71 / 25.65 | 4.10 / 37.73 | 6.51 / 57.57 |
| Model restarts | 1.00 / 9.92 | 2.19 / 20.46 | 2.80 / 25.78 | 3.92 / 34.97 |

Input tokens below are totals for one selection path on each paired question.
Sequential totals average over ten paths. Restart totals use the first k first
decisions per question.

| Logical slots per question | Sequential | Restarts |
| --- | ---: | ---: |
| 1 | 11,028.0 | 11,028 |
| 3 | 46,624.3 | 33,084 |
| 5 | 100,853.1 | 55,140 |
| 10 | 266,040.5 | 110,280 |

The actual ordering study recorded 590 trajectories, 5,310 inference attempts,
2,660,405 input tokens and 0 failed trajectories. The counts of first choices
by displayed letter A to J were 24, 26, 49, 85, 65, 63, 94, 83, 63, 38. All
ordering and binary calls reused saved pages. There were no GitHub requests
during this replay.

## Exploration receipt replay

The [lead-only replay](RECEIPTS.md) used the first eight positions of each
page. There were 58 eligible sessions, 0 rejected runs and 58 finishes with
only leads. The flag refers to the current observation. Previous, first and
absent partition each row.

| Step | New receipts | N | Leads added | Previous hit | First hit | Absent | Stop hint |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A3 | yes | 58 | 433 | 10 | 0 | 48 | 0 |
| A3 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| R2 | yes | 58 | 402 | 10 | 2 | 46 | 0 |
| R2 | no | 0 | 0 | 0 | 0 | 0 | 0 |

Among questions still missing the target after A3, the first column uses only
the signals returned at A3. The last column looks at all seven remaining pages
with the answer known.

| A3 observation | Still missing | Valid R2 | First on R2 | Any remaining page |
| --- | ---: | ---: | ---: | ---: |
| New leads | 48 | 48 | 2 | 10 |
| No new leads, no hint | 0 | 0 | 0 | 0 |
| No new leads, hint | 0 | 0 | 0 | 0 |

## Inputs and timing

All times are UTC on 2026-12-26. The run used Node 25.2.1 on macOS 26.1
arm64 and the ARIQ source at `6c11850`. [Hashes](SEALS.sha256) cover
the protocols, query and answer files and compact replay records.

- At 16:01:52 the sampler reused 167 cached Stack Exchange pages from
  the [shortlist sample](../shortlist/RESULTS.md#inputs-and-collection),
  seed 13, 80 windows. There were 224 candidate questions and 124 after
  excluding the earlier shortlist. The sampler had already excluded
  the original 100 IDs. No new Stack Exchange requests were made.
- One query writer saw titles and excerpts of up to 600 characters.
  Screening 96 prompts yielded 80 sets of five queries. The full
  set was sealed at 16:03:56 before matching the answers. The exact
  query writer build and pretraining exposure were not recorded.
- Resolution began at 16:04:21. The first 87 rows included 16 screened
  out as sensitive or unclear, ten 404s, one repeated target and 60
  retained questions. There were 79 GitHub HEAD requests across 71
  links, including eight redirects. Each retained question had a
  different resolved repository. Eight kept an earlier name as well.
  The older 200 IDs and their target names were checked for overlap.
- The [plan](PLAN.md), eligible queries, answers and collection code
  were committed in `8ba4563` before the first search. The anonymous
  GitHub source appended `is:public` to each query and requested ten
  repositories. The search order alternated A-first and R-first by
  question. No query was shortened after an empty response.
- The [reading check](READING.md) was sealed at 16:12:52 and the
  [prediction check](CONFIDENCE.md) at 16:14:57, during collection.
  The model implementation and prompts were hashed at 16:24:52
  before inference and committed in `1a51649`. The [receipt check](RECEIPTS.md)
  was added at 16:44:02. These were additional diagnostics. No primary
  outcome had been inspected when they were specified.
- The selector ran on the Apple M3 Pro GPU with Python 3.13.15,
  MLX 0.32.5, mlx-lm 0.32.2, transformers 5.26.0 and tokenizers 0.23.3.
  The local Qwen3-0.6B revision was
  `c1899de289a04d12100db370d81485cdf75e47ca`. Thinking was off, prefill
  chunks held 256 tokens and the temperature was 1. Each letter A–J
  encoded as one token, IDs 32–41. The [selector](model.py) shuffled
  the options and sampled from only the allowed letter logits.
- The menu shuffle seed was 13 plus the zero-based repeat plus
  100 times the original zero-based question index. The sampling
  seed added 10,000. The last choice was forced. The [depth score](depth.mjs)
  used all 720 ordered three-key permutations per question for the
  uniform top-15 reference. It drew 10,000 paired bootstrap samples
  of questions with seed 13 and took sorted values 250 and 9,750 (one-based).

The search journal ran from 16:09:49 through 17:20:22, with 598 distinct query
strings. The minimum gap from a response to the next send was 6.3 seconds. The
HTTP 403 on request 71 was followed by a 60.001-second pause. Of 5,896
positions in successful pages, 5,806 remained in complete blocks. Two
successful pages were empty. There were no retries, substitutions, partial
responses, interrupted calls or missing pages.

A comparison with the full journal used 1,593 offline calls to ARIQ's search
function with a stub source. Ordered names, query matches, demotions and merge
statistics agreed for 23,870 returned positions. These projections include
repeated orders. Recorded titles, all three input batches, page names in rank
order and model and tokenizer hashes were checked against the run records. A
separate implementation replayed the logits, the conditional tail, all ordered
triples, the paired interval and the allocation tables.
