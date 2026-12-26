# Repeating a search against the live index

Separate exploratory control for [the fixed-page study](../PLAN.md).
Specified during the original collection, before resolving this sample
or opening the earlier outcomes. Repeated menu choices against the same
ten pages cannot show whether the returned rankings vary between sends.

## Selection and exposure

Take the nine unused prepared prompts after the first 87 visits of the
original sampler. Their five queries per prompt were written with the
answers hidden and frozen with the original 80 sets. In that order
resolve public GitHub links by HEAD, up to five same-origin redirects.
Do not retry errors. Stop resolution on throttling. Exclude reused names
(old or resolved, including all three earlier cohorts), unresolved links
and names present in the normalized prompt. Retain the first four eligible
questions or stop at exhaustion. No selection by results. Report any query
containing a normalized target slug as in the earlier study.

Use separate live requests and the same ten options A1 to A5 and R1 to
R5. At most ten public repositories per request. Match either recorded
target name case-insensitively. Record union exposure at all budgets and
the [standard merge](../../../../src/domain/candidate.ts) at three.
No claim about documentation, verification or a person's prior knowledge.

## Runs

- Run three rounds. Within each round visit questions in sample order,
  one block of runs per question. Make a new run at each budget in
  [1, 3, 5, 10], left rotated by the block index modulo four. Each
  budget starts from scratch. Results never carry across runs.
- The model uses the [same frozen selector](../model.py), local
  Qwen3-0.6B, one letter at temperature 1 with thinking off. No budget
  marker, answer, prior transcript or unselected page enters the prompt.
  Use the public question title, remaining options, previous selections
  and the ranked names actually received in this run. The tenth step
  takes the remaining key without inference.
- Number questions i and rounds r from zero. For budget position j in
  the **unrotated** list, seed shuffling with 100 × (60 + i) + 13 + 4r + j.
  Use this value plus 10,000 for sampling. The first ten seeds per question
  define a second diagnostic. Take the first request per seed in seed
  order, counting repeats as new sends. For k in 1, 3, 5 and 10 show the
  union and distinct keys of this prefix. Keep a valid first page even
  when a later one fails. If a required first page is unavailable, mark
  that prefix unavailable. This is one nested sequence per question using
  the same attempts, never additional independent trials.
- At three, also run fixed A1 R2 R3 with its own three requests, directly
  adjacent. The fixed order runs first for even blocks, second for odd.
  Pair only complete runs within a question and round. Report both hits,
  both misses, wins and losses. No model cost for the fixed order.
- At ten, compare the ordered name lists for each (question, key) between
  complete repeats, including empty lists. Recompute the top 15 in
  canonical A1–A5 R1–R5 order separately from actual order. Counts of
  variation are descriptive. A fresh send can still use a shared cache
  or index. Seeds, pages and questions are not interchangeable replicates.

## Limits

Start after the 600-slot study finishes. Use its anonymous ARIQ source,
public queries only, 30 seconds per request. Wait at least seven seconds
after a response and respect rate-limit pauses. No retries or replacement.
Stop a run on a failed, partial or interrupted page or inference failure.
Preserve every attempt and exclude incomplete runs from depth counts.
Stop the study at two hours, after a second rate-limit rejection, or after
the schedule, whichever comes first. At four questions the cap is 264
searches including 36 fixed-order calls. Record scoring failures,
unattempted slots, actual requests and model inputs separately.

Report counts per question with denominators and no aggregate significance
test or promotion rule. Do not pool with the original 60. This small
fixed-menu check cannot represent open-ended query generation.
