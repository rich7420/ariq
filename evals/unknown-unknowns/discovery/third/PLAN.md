# Which project deserves a third read?

Exploratory check for [issue 1](https://github.com/handsomepidian9527/ariq/issues/1)
on ten more public questions. A [single example](../TERMS-RESULTS.md)
motivated the choice. Freeze prompts, task rules and searches before
the first request. Keep every outcome. No change to runtime defaults.

## Questions and queries

Use rows 97–124 of the [earlier sample](../PLAN.md) after removing the
two previous 100-question cohorts. Rows 1–96 were screened earlier.
Select the first ten prompts with a specific operation and a distinct
explicit condition that a README could address. Skip sensitive uses,
unclear requests, and conditions requiring a performance or preference
judgment. Use the title and up to 600 characters of public question
text. The pool already requires an accepted GitHub link. Keep the key
out of selection, queries and judgment. Score only the [two stated
requirements per task](queries.json). Other requirements may remain
untested. No participant is involved.

One fresh session writes three ordinary GitHub repository searches per
task. Two other fresh sessions see the same requirements and planned
queries. Ask both for one more query they would naturally try. Give
only the constraint writer this additional instruction.

> Choose a required condition that could rule out a plausible tool and
> include terms for that condition in the query.

Use two or three words, no operators or guessed project names. No
outside lookups. Both fourth queries are fixed before the first search.
These are paired query sets from different sessions, with no claim
that the instruction alone caused any difference.

## Holding the first two reads fixed

Use [standard merging](../../shortlist/score.mjs) on the first three
ordinary pages. Inspect the first two distinct names, or all if fewer
are available. Then allow at most one further inspection.

- **Stop searching.** Read the next name in that original list.
- **Merge.** Append the fourth page, merge again and read the first
  name outside the two already inspected.
- **Page.** Read the first unread name on the fourth page. If a
  successful page has none, use the original third choice.

Keep empty slots empty. Try both fourth queries for Merge and Page.
Also run a **Batch** control for each fourth query, taking the first
three names from the four-page merge with no prior reads. Each
four-query alternative spends the same search and inspection slots.

The primary pair compares Page with Merge using the identical constraint
query. Compare both with Stop, ordinary Page, and ordinary Batch.
Show all seven policies, including wins, losses, ties, unfilled slots
and whether a new match was already somewhere in the original pages.
A different project need not represent a different approach.

## Can a reader choose where to search?

Before sending either fourth query, show a fresh session the task,
three planned queries, proposed constraint query and first two excerpts per
eligible question, in shuffled task order (Python seed 17). Mark
missing slots and unavailable reads. Hide grades, answers and other
rankings. Obtain one support judgment and a strict ordering.

> Which requests have both requirements documented in a single
> excerpt? Cite the first supporting slot or zero. Rank all requests
> by how much you expect reading the first unread project on the
> proposed extra page to help compared with reading the ordinary
> third project. An extra page can displace a useful read.

Freeze that order. For n eligible questions give the top floor(n/3)
one extra constraint search and use Page. All others use Stop.
Compare with uniform allocation of the same count and with always
stopping. Evaluate all choices offline using the same records.
Count both gained and displaced successes. For each question multiply
Page minus Stop by its allocation probability. For the difference
use the difference of the probabilities on that same outcome.
Keep n, order and budget after failures. If no decisions differ, the
comparison cannot distinguish allocation rules.

## Requests, masking and failures

Use the anonymous [collector](../../shortlist/collect.mjs) once per
page, ten names, at least 6.3 seconds after a completed search.
Send all ordinary triples first. Alternate the fourth queries by task
index, ordinary first on even zero-based indices. Share identical
queries for a task. Cap at 50 search sends, three hours from the
first search. A missing, partial, interrupted or failed original page
excludes the task. A failed fourth page removes only its dependent
pairs. Keep its continuation unknown in the frozen allocation.

Use the [pinned README procedure](../READING.md#policies-and-costs)
with up to 11 projects per task and 220 sends total, one second apart,
waiting on rate limits. Stop at five hours from the first read request.
Reuse a project across policies and questions. No replacements or
retries. Treat failed, empty and missing reads as unavailable. The
first 16,384 bytes of each excerpt are the only admissible evidence.

Shuffle unique question and project pairs (Python seed 18). Hide
policies and rankings. Use the [earlier grades](../READING.md#grading).
Seal judgments before decoding. One full document suffices, including
an explicit example showing both requirements. Bound each paired
difference jointly over unknown grades, assigning a single value to
a shared question and project within each comparison. An unavailable
fourth page can add at most one qualifying read and cannot undo the
first two. Report request counts separately from logical budgets.
No significance test, developer feedback, executable check or tuning
on these results.
