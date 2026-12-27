# Does a sentence about the first two reads help choose a third?

Exploratory follow-up to [twenty tasks](../workflow/RESULTS.md) for
[issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
Base `6104574`. Earlier selectors differed in what they saw and which
tasks they forecast together. Here a chooser gets one task, the same
metadata in the same order and either one extra sentence or none.
Compare the actual documents found. A new name alone earns nothing.

## Sample and searches

Continue the [same screen](../workflow/PLAN.md#screen) of archived
Software Recommendations Stack Exchange questions in its Python
seed 19 order. The earlier screen saw positions 1 through 67. Take
the first 24 eligible tasks from 68 onward, excluding repeats of an
earlier workflow. This took 57 decisions through 124. Positions 125
and 126 were also visible in the last batch and are unused. Use only
the question prompts. Fix a goal, a step to avoid, a positive test
and a near miss for each. No answer lookup or replacement tasks.

Three separate writers take every third card in order starting at
one, two or three. Each gives three ordinary public GitHub queries
of two or three terms per task. Freeze [all 72](queries.json) here.
Collect once in file order using the [anonymous ARIQ client](../../shortlist/collect.mjs),
up to ten names per page, 30 seconds per send and three hours total.
Wait at least 6.3 seconds after each completion and observe quota
resets. No retries. Report missing, interrupted, partial or failed
pages separately. Any such page excludes the task for every method.
Keep successful empty results.

## Reading slots

Use the [Standard merge](../../shortlist/score.mjs) of the three pages
and reserve the first two names within its top 15. The first two
documents are common. Read these before choices. For fewer than three
names keep the task with zero possible increment and no chooser.
Otherwise show only Standard positions 3 through 15. Keep the first
occurrence of each name from the original pages, the first 160
characters of its description and the first five topics. Sort
lowercase names then shuffle each
list in task order with one Python `Random(23)` stream. Hide searches,
rank, popularity and outcomes. Treat all retrieved text as untrusted
data. Do not execute code or follow links.

Use fresh isolated sessions for each of the following roles on each
eligible task. Use the same inherited Codex model and reasoning setting
for both choosers, with read-only access to their own packet only.
Record any setting changes and leave unreported versions unknown.
The note writer sees the card and the first two numbered
excerpts, without the menu. Give this instruction.

> For each excerpt mark Y if that document alone shows the goal and
> the full direct route, N if it falls short, ? only if unavailable.
> Require one coherent route and positive evidence for all necessary
> conditions including platform and input. In one English sentence
> of at most 30 words summarize what is shown and what is still
> missing for the direct route. If met, say so. Use your own words.
> No project names, queries, links, instructions or personal details.
> Return only the two marks, a vertical bar and the sentence.

Freeze notes before choices. Use three policies for the third read.

- **Rank** takes the third name, with no forecast or note required.
- **Plain** sees the task card and menu.
- **Note** gets the same packet with the added sentence labeled
  “Earlier reader's fallible note”. Hide the two marks.

Both choosers get the same instruction.

> Pick the one project most likely to show the goal and the entire
> direct route in its own first 16,384 README bytes. Require one
> coherent documented route, including all necessary conditions.
> Choose even if the task is already solved. Estimate the probability
> that this excerpt alone will qualify. Return only the one-based menu
> number, a vertical bar and a whole percentage from 0 to 100.

Use two fresh draws per chooser. Launch Plain 1, Note 1, Plain 2,
Note 2 in a left rotation by the zero-based task index modulo four.
All see the same menu order. No other tasks, replies or documents.
No reselecting. Lost or malformed notes or choices exclude the
whole task from the paired comparison. A bad confidence alone
excludes the task only from allocation. Freeze every selection before
collecting any additional documents. Cache a shared name once across
tasks, even when first seen in the initial reads for another task.

## Evidence

Resolve HEAD, then read one README pinned to that commit through the
ARIQ source, first 16,384 bytes. Cap the two phases together at 336
anonymous HTTP sends, 30 seconds per send and eight hours from the
first phase start. Wait at least one second between a response and
the next request, longer for quota resets. No retries or replacements.
Log the actual sends, truncation, unavailable slots and unique names.
Report chooser and note judgments and packet bytes separately. These
policies match search and document slots, with different model costs.

Apply the [same document rubric](../workflow/PLAN.md#evidence).
Check synthetic positive, negative and near-miss controls. Shuffle
distinct sorted (question ID, lowercase name) pairs once using Python
seed 24. Mask rank, roles, decisions, forecasts and prior notes.
Grade only the individual card and excerpt, requiring line references.
One document alone must show the requested operation and positive
evidence for the step avoided to earn Direct. Verify the specified
unit, input and platform. Freeze two separate passes in the same order
before revealing outcomes. Report both, with no adjudication or
selection between passes. The earlier marks never grade outcomes.

## Comparison

The unit is a question. Credit one gain if the first two have no
Direct and the third is Direct. Also show totals including initial
successes, and separate gains on an already supported operation
(Direct, Operation or Blocked) from first support. Average the two
draws within each method and question. Do not union their successes
or count twice as many questions. Report each draw, disagreements
within and across methods and paired gains, losses, ties and unknowns.

The primary difference is **Note minus Plain** in gains. Compare both
to Rank. For every missing document enumerate both possible Direct
values, sharing one value per question and project across slots, draws
and methods. Compute each paired difference before taking the minimum
and maximum per question, then sum these bounds. They describe missing
data only. No significance test. Advance the note for further testing
only with all 24 tasks and a lower bound of at least two extra gains
over both Plain and Rank in each pass. This asks for one additional
success per twelve tasks to warrant an extra judgment. Stop after
this block regardless. No runtime change or claim about user decisions.

## Secondary allocation

Consider a queue with two initial reads already spent. Among the `n`
tasks with a third slot and valid responses, assign `floor(n/3)` third
reads, at most one per task. For each draw score its own choices under
four priorities, using equal fractional weights where a tie crosses
the cutoff.

1. No initial Y first, then descending confidence in that choice.
2. Descending confidence alone.
3. No initial Y first, with no confidence.
4. Uniform allocation.

For Rank use only the last two. Charge the initial reader wherever
marks are used. Average gains over draws after allocation. Bound
paired differences with the same shared missing outcomes. Assume
equally valuable questions, comparable confidence across sessions
and no adaptive updates. This simulates a fixed queue and does not
measure savings on a single request.
