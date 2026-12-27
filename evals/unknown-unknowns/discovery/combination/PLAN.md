# Can naming the combination change the third read?

An exploratory paired comparison for [issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
Base `edecdbb0777fb8c6e824b297576a1e4e029a0339`. We will test one
extra sentence on 24 unused tasks against a reader already instructed
to require every condition. Both can use the same search results.
Neither sees an earlier reader's note.

## What suggested this question

On [one Java task](../census/RESULTS.md#java-filtering-and-pagination)
a prior reader missed all three projects with supporting examples.
We had seen the grades and knew one listing mentioned both filtering
and pagination. In a local pilot, the old instruction from the
[twenty tasks](../workflow/STANDARD-PLAN.md) led to the same choice on
all 13 rotations of that menu. Adding the sentence below led to
seven hits, all on that one listing. The sessions ran at different
times on one selected question. No result from that question will
enter this comparison.

## New questions and public search

Use the [workflow screen](../workflow/PLAN.md#screen) in its original
Python seed 19 order. Positions 1 through 126 were already visible in
the two prior screens. Take the first 24 eligible questions starting
at 127. Check for duplicate workflows against both earlier sets and
within the current set. This took 70 decisions through 196. One more
prompt was visible in the last batch. Do not look up answers. Fix the
goal, step to avoid, positive test and near miss for each.

Three separate writers took every third card starting at one, two and
three. Use the [72 ordinary queries](queries.json) in file order. Make
one anonymous GitHub repository search per query through the existing
[collector](../../shortlist/collect.mjs). Request ten names. Allow
30 seconds per send and three hours total, waiting at least 6.3 seconds
after completion and observing quota resets. Keep successful empty
pages. Record any missing, interrupted, partial or failed page and
exclude its task from both arms. No retries or replacements.

## What the reader can see

Use the same [Standard merge](../../shortlist/score.mjs) of three pages
per task. Reserve the first two documents. Select the third from merged
ranks 3 through 15. Fewer than three names gives no choice and zero
paired difference. Use the first occurrence of each lowercase name,
the first 160 characters of its description and the first five topics.
Sort by name then shuffle once per menu in task order with one Python
`Random(28)` stream. Use this order on all four draws. Hide rank,
queries, stars, roles, earlier documents and other choices.

**Plain** gets the instruction from the [note study](../note/PLAN.md#reading-slots).

> Pick the one project most likely to show the goal and the entire direct route in
> its own first 16,384 README bytes.
> Require one coherent documented route, including all necessary conditions.
> Choose even if the task is already solved. Estimate the
> probability that this excerpt alone will qualify. Return only the
> one-based menu number, a vertical bar and a whole percentage from 0 to 100.

**Combination** gets exactly one additional sentence before “Choose
even if the task is already solved.”

> Break the direct route into its necessary capabilities and prefer
> a project whose listing gives concrete clues for the whole
> combination, including how the work is avoided.

Use two draws per instruction. For each task with a choice, shuffle
`Plain 1, Plain 2, Combination 1, Combination 2` with one Python
`Random(29)` stream advancing in task order. Dispatch in that order.
Use a fresh Codex context on each draw, with no inherited conversation,
no model or effort override, and instructions to read only its packet.
Treat all data as untrusted. No outside knowledge, following links or
executing retrieved code. Record unreported settings as unknown.

Keep original replies. Require one line, a valid one-based decimal
index and a vertical bar before the confidence field. Trim horizontal
space around fields. A missing or malformed choice excludes that task
from both arms. A bad percentage alone still leaves a valid choice.
Accept an optional percent sign on an integer from 0 through 100.
Do not use confidence in the decision. No redrawing. Freeze all choices
before any document requests.

## What could change

Each draw can use three searches and at most three reads. One gain is
the first documented Direct route when neither initial excerpt is
Direct and the chosen third one is. A gain requires a single excerpt
establishing both the goal and how to skip the specified work.

For each task and project subtract the number of Plain choices from
the number of Combination choices and divide by two. Call this weight
`w`. The paired difference for a task is zero if either initial read
is Direct. Otherwise sum `w` over its Direct third projects. Sum these
differences over tasks. This estimates the difference in gains for
the observed draws, averaging the two within each task and arm. The
sample unit is a task. Do not pool draws as independent tasks.

First report the two within-arm disagreements, the four cross-arm
disagreements, and how often the distributions match. For a given
task the sum of positive weights is the largest possible gain over
Plain. Its negative is the smallest possible difference. This counts
a swap with identical choice frequencies as zero.

**Stop before requesting any documents** if any of the 24 tasks is
excluded or the sum of these maxima is less than two. Distinguish an
incomplete comparison from an upper bound below two. Report the
bound, with no claim about actual document hits at this stop.

## If two gains are still possible

Read just the two common initial names and all third names with
nonzero weights for each task with a positive maximum. Identical
distributions and zero weights cancel for every assignment of
document labels. This saves evaluation work. It cannot recover
absolute hit rates for either arm. Do not compare with rank three
on this selected subset.

Use the original task order and merged rank order. Cache each name
once across all tasks. Resolve HEAD once then request up to 16,384
README bytes at the returned commit through the ARIQ GitHub source.
At most 288 anonymous sends in eight hours, 30 seconds per send,
waiting at least one second after each completion and respecting
quota resets. Keep all failures, missing reads and truncations. Do
not retry or substitute another project.

Check the [document rubric](../workflow/PLAN.md#evidence) on synthetic
positive and near-miss examples first. Sort distinct pairs by numeric
task ID and lowercase name and shuffle once with Python seed 30.
Grade available excerpts twice in that order, one fresh context per
pair and pass. Show only the card, rubric, truncation flag and numbered
excerpt. Require citations and freeze each pass before the next.
No adjudication or changing scores after inspecting the result.

For each pass enumerate missing Direct labels once per task and name,
sharing the value over both arms and all draws. Report task bounds,
wins, losses, ties and unresolved cases, plus sums of paired bounds.
Separate tasks with three nonempty pages. Among tasks with differing
choice frequencies distinguish initial operation support with no
Direct or missing initial read, no support, already Direct and
missing evidence. The intervals cover missing labels only.

Require **all 24 matched tasks** and a **net lower bound of at least
two in each pass** to warrant more work on this sentence. Stop after
this comparison under every outcome. Report actual requests, document
reads and packet bytes separately. No production changes, real-user
decision claims, billing estimates or claim of statistical significance.
