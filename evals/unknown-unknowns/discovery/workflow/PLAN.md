# Can a search find a way to skip a named step?

Exploratory study for [issue 1](https://github.com/handsomepidian9527/ariq/issues/1),
prepared on `400da77`. In the [previous ten questions](../third/RESULTS.md),
two projects suggested different ways of working after the first two
reads already met the requirements. Here the work to avoid and what
would count as avoiding it are specified before searching.

## Screen

Use the 83 archived question pages from the [shortlist sample](../../shortlist/PLAN.md)
on Software Recommendations Stack Exchange. Those pages required an
accepted answer. Do not look at the answers or require a GitHub link.
Deduplicate by question ID. Remove all IDs from the original 100, the
next 100 and the entire 124-question blind pool used for later screens.

Use titles and up to 1,600 characters of body text. A fixed English
cue filter looks for existing work, repetition or an alternative.
Examples include *currently*, *each time* and *by hand*. Apply a topic
filter, sort IDs, shuffle once with Python seed 19 and screen up to
320 in order. Take the first 20 eligible questions after checking the
screen against the original prompts. No replacements after freezing
the [task cards](queries.json).

Require a concrete input and result, and work the asker does, must do
under a described method, or has tried and wants to avoid. Exclude
sensitive, unsafe or ambiguous tasks, simple feature requests without
an existing step, and criteria that hinge on preferences, performance
or cost. Take one step per question. Specify what one-time preparation
is acceptable and an example of insufficient evidence. Only this part
of each request is scored. A documented way to skip a step gives no
measurement of time saved, novelty or developer adoption.

## Queries

Use separate fresh sessions, each with ten alternating cards, for
each role. All get the same card contents including the criterion
and near miss. Use two or three public terms per GitHub search, no
operators or guessed project names. No outside lookups. The first
writer proposes three distinct searches. Two more writers see those
queries and each propose one additional search before retrieving
anything. The ordinary writer receives this request.

> The last three columns give searches already planned. Give one
> additional query per request, the next one you would try.

The workflow writer gets one additional instruction.

> Name a tool category or mechanism that could take the starting input
> to the intended result while eliminating the unwanted step. Use its
> search terms.

Also test a fixed control that extends the second ordinary query with
`in:name,description,topics,readme`. Share identical searches and retain
their ties. The primary comparison is between these particular sets
of ordinary and workflow queries. Different sessions wrote them.

## Reading choices

All policies start with the [standard merge](../../shortlist/score.mjs)
of the first three ten-result pages and reserve the first two distinct
names. Compare these ways to spend the third reading slot.

| Method | Search slots | Third choice |
| --- | ---: | --- |
| Stop | 3 | Next name in the standard list |
| Ordinary | 4 | First unread name on the ordinary fourth page |
| Workflow | 4 | First unread name on the workflow fourth page |
| README | 4 | First unread name on the control fourth page |

When a successful fourth page has no unread name, use Stop's third
choice. Leave an empty slot empty. **Workflow versus Ordinary** with
this rule is the primary pair.

For a stronger control, repeat all four methods with a chooser that
sees the metadata already returned. Show all distinct unread names in
the available pages, including those beyond the standard top 15.
Use the first occurrence of each name, up to 160 characters of its
description and the first five topics. Show the same task criteria.
Hide query terms, policy, rank, popularity, documents and grades.
Shuffle the names once per task with seed 20 plus the zero-based
task index, preserving relative order in subsets. Reuse an identical
menu on the same question. Rotate the four methods across four fresh
sessions so no session sees two menus for one task. Ask for the one
project most likely to document the direct route. Empty menus supply
no extra read. Freeze all choices before fetching documents.

Log the numbers of metadata rows and input bytes separately. The
chooser costs an extra judgment and can inspect a different number
of names. No claim of equal token cost. These are offline reading
policies applied to captured pages. There is no tool or skill change.

## Evidence

Read at most the first 16,384 bytes of one README at a resolved
commit per name. No link following or execution. Shuffle distinct
question and project pairs with Python seed 21. Conceal policies,
rankings, choices and other assessments. Repository identity can be
visible in a document. Record one of these judgments with line
references. Require one coherent documented route.

- **Direct** establishes the requested operation and positive evidence
  for the specified way around the work. A worked example counts.
- **Operation** establishes the broader operation only. Silence about
  the unwanted step cannot show that the tool removes it.
- **Blocked** establishes the operation and explicitly requires the
  unwanted work or conflicts with the direct criterion.
- **Unshown** does not establish the operation.
- **Unavailable** records missing, failed, blank or interrupted reads.

Before grading check a known positive and near miss. For example,
for exporting tables from a directory of spreadsheets without opening
each workbook, a single command taking the directory and exporting
all tables qualifies. A batch exporter starting from CSVs the user
must first create by hand does not. Freeze the first assessment and
collect a second masked pass as a sensitivity check before revealing
the policy outcomes. Retain both. No majority vote.

## Comparisons and failures

The unit is one question. Success requires at least one direct read.
Separately count support for the operation, including Direct and
Blocked. Show both outcomes after two reads and for each policy.
On every pair report gains, displaced successes, ties, unknowns and
exclusions. Bound the net by giving each shared unavailable read a
single value in both arms, as in the [earlier replay](../third/replay.mjs).
Report the two-read state for new direct routes, and whether their
names were already somewhere in the three initial pages. Separate
first evidence of an operation from a direct route on an already
supported operation. Only count an earlier route as requiring the work when the
cited lines explicitly require it. A platform mismatch alone does
not establish that the earlier route required the step. No significance test,
winner selection, or deployment decision.

Use the [anonymous collector](../../shortlist/collect.mjs) once per
distinct query, at most 120 searches in three hours, 30 seconds per
request. Keep at least 6.3 seconds between one completion and the
next send. Within a question send the three initial searches, then
rotate Ordinary, Workflow and README by question index. Omit a
duplicate request. Retain failures, interrupted, partial and missing
pages separately. A failed initial page excludes that question.
A failed fourth page excludes only its dependent comparisons. An
invalid or missing choice excludes only the affected chooser arm.
Report exclusions without substitution.

Share document requests across policies. Resolve HEAD and read
the pinned README through the ARIQ source, at most 400 anonymous
HTTP sends, one second apart, waiting for rate limit resets, up
to nine hours after document collection starts. No retries or
replacement projects. Keep the lengths and truncation flags.
Report physical counts apart from logical search and read budgets.
