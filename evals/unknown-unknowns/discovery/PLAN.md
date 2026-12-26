# Budgeted discovery on new questions

Exploratory protocol, 2026-12-26 UTC. Based on ARIQ 6c11850. Frozen after
the historical replay and answer alignment, before searching these questions.
This can support a larger test, never a change to shipped defaults on its own.

## Inputs

The [original study](../RESULTS.md) and the [shortlist study](../shortlist/README.md)
are exposed development material. The original three ordinary searches (A)
recovered 19 of 100 accepted links. Appending the README version of the
second query (R2) recovered 11 more, versus 5 each for R1 and R3.
On the later 93 the respective gains were 6, 6 and 4. Among questions with
three nonempty A pages, ranking by distinct names divided by returned
positions and spending one extra R2 request on the top third gave slightly
more recoveries than allocating uniformly on each archive in expectation.
These choices are post hoc. The new evaluation tests them unchanged.

Use the next questions in the shortlist sampler's archived candidate order
(seed 13, 80 windows). Exclude both earlier sets of 100 questions including
their exclusions. Freeze five distinct two- or three-term public queries
per usable prompt with the key hidden. Skip sensitive or unclear prompts.
Then resolve links and retain up to 60 distinct eligible targets among the
80 prepared prompts. Exclude a reused or prompt-named target, old or resolved.
Three queries contain a normalized answer slug as a substring on questions
35609, 19967 and 82969. Keep them and show a sensitivity check excluding
those questions. No textual amendments after seeing the answers.

Each task has ten possible GitHub searches. A1–A5 use the frozen terms.
R1–R5 add `in:name,description,topics,readme`. Collect in query order,
alternating A-first and R-first by task. Use the anonymous shortlist
collector with ten public repositories per page, at least 6.3 seconds
between completed requests and new sends, 30 seconds per attempt, one send
per page. Stop at 600 slots or three hours. Journal failures, partial pages,
interruptions and missing pages. Never replace them or count them as empty.
Use complete ten-page blocks and report all exclusions. Reuse each page
across every policy. Only the public search is live. The trajectories are
offline and do not represent independent index samples or actual host calls.

## RQ2 — Does another search help after three nonempty pages?

A target is either name in the accepted link pair, case insensitive.
The primary population includes **all** tasks with A1–A3 nonempty, even
if A already hit. Let n be this count. Spend exactly floor(n / 3) further
requests on R2, at most one per task. Allocate by decreasing ratio of
distinct full repository names to total positions in A1–A3. Use no answer
or later page as input. Compare to uniform allocation of the same R2 calls.
Average uniformly over cutoff ties, also report the size of the tie.
This is a batch allocation experiment. It uses scores across tasks.

Primary outcome is additional questions with a target in the union of
the three ordinary pages and the appended page. Report lift versus uniform,
every gain and the range across ties. For a conditional reference tail,
hold the number of recoverable questions fixed and uniformly permute
their labels over the eligible questions. Enumerate counts above, at and
below the cutoff by the multivariate hypergeometric distribution. Report
the probability of at least the observed tie-averaged gain. Only an A miss
recovered by R2 counts for this test. Use expectations over cutoff ties
for both lift and the net change in the top 15.
The reference tail assumes exchangeable labels. It is separate from the
expected recovery under uniform allocation. A follow-up needs at least 40
eligible questions, a lift of at least two recoveries, a reference upper
tail at most .05 and no net target loss on the top-15 view versus stopping.
With fewer questions the result is inconclusive. Failure to advance
does not establish equivalence. No tuning on these observations.

Report the secondary four-way choice R1, R2, R3 or A4 after A on every
eligible task. Include equal-probability choice, the fixed pages and
the best action with the answer known as a ceiling. Count wins and
losses after remerging the four pages at 15, plus new distinct names
and unmerged gains. Also audit zero-only retries on all complete tasks.
A target can be retained in the union but lost from the displayed list.
Use the production merge as an offline projection only.

## RQ1 — How often is the target visible?

Use local Qwen3-0.6B c1899de289a04d12100db370d81485cdf75e47ca with MLX,
thinking disabled. Show only the original public title, the available
queries with their search scopes, and the ordered names on previously
selected pages. Never supply labels or the future results. Sample one
allowed letter at temperature 1 from its next-token logits. Permute
the menu anew before each choice using a separate random stream.
Use fresh context per choice, ten trajectories per task with seeds 13–22
and task-index offsets of 100. Specify exact prompt, model hashes, label
token IDs and random streams in the run record before inference. Keep
failed trajectories separately. Force the sole remaining choice at step ten.
Record input counts and selections. No retry or tuning after the first score.

Measure at 1, 3, 5 and 10 slots in two ways.

- Depth without replacement within each trajectory. Compare with first
  displayed option at every step, a uniform permutation,
  A1 through A5 then R1 through R5 and A1 R2 R3 A4 A5 R1 A2 A3 R4 R5.
  For the position control use the same per-step shuffles of the remaining
  menu in canonical order after removing that control's own choices.
- Repeated starts taking just the first action of the first k trajectories.
  Duplicates cost a logical slot. Compare to uniform sampling with replacement.
  Report distinct pages, distinct names and logical slots separately.

For h hit pages the exact uniform union probabilities at k are
1 − C(10 − h, k) / C(10, k) and 1 − (1 − h / 10)^k respectively.
At depth ten the union necessarily ties. Use all 720 ordered triples
without replacement for the uniform three-page top-15 comparison.
The primary model contrast is the difference in top-15 hit rate at
depth three against A1 R2 R3. Average trajectories per question first.
Report a descriptive paired 95% interval using 10,000 question bootstrap
samples with seed 13. Include only questions with all ten trajectories
in model contrasts, retaining all retrieval blocks in deterministic results.
Do not treat ten trajectories as ten independent questions.

This is a fixed-menu selector, not open-ended query generation. A hit
measures exposure only. Neither an accepted link nor a new repository name
demonstrates task fit, an unknown approach, adoption or developer benefit.
No human observations enter this study.
