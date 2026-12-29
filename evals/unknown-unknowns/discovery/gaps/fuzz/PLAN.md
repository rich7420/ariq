# Functional stress test for the evidence notebook

Target [PR 43](https://github.com/handsomepidian9527/ariq/pull/43)
at [9a461f3](https://github.com/rich7420/ariq/commit/9a461f32af1bda0e7cf0552fe83a59e735771a39)
using its own build, driver and anonymous MCP server over stdio.
All URLs and reports are generated public examples. No queries are sent.
This tests bookkeeping given host judgments. Detecting gaps is a separate
reading task.

## Before collecting results

Generate 256 histories per seed (13, 14, 15). Vary the declaration order,
which route gets which report, lead upgrades, aliases, passage order, repeated
links, batching, interview answers, follow-up and the final selection.
Each history has three executions in fresh sessions.

1. Record two inspected alternatives, a lead and route-specific checks.
   Add another check with a repeated observation. Use more than one passage
   on an existing capability and an accepted addition after the insertion point.
   Finish in full.
2. Repeat with a rejected two-row batch inserted. Its first row adds a
   passage and links a new requirement. Its second contradicts that report,
   links an undeclared ID, or links a lead. Assert the rejection code and
   compare every other reply with the first execution, omitting the random
   session ID. Check the subsequent receipt number, links, next query, budget
   and totals. Vary insertions between inspection and observation.
3. Repeat the first execution with a limited finish. Check displayed
   records and hidden counts against the full list. A hidden passage
   must still contribute to the same requirement report.

Check intermediate reports against declared IDs and the generated links.
A passage can support one route while ruling out another. Contradiction
across passages must survive. Unlinked checks must remain open. Check
the response to duplicate queries, evidence counts, search charges, and
absence of a semantic verdict. Track exposures by operation and outcome.
Use deliberate alterations to known-good responses to exercise the checks.

## Stopping and units

A single mismatch warrants inspection. Print the seed, zero-based history
and operation for replay. Stop on the first error, keep partial output,
and separate driver, generator and scoring failures from product failures.
Any corrected runs must identify the change. Count distinct inputs and
executions separately. No p-values, random-user failure rate, comparison
against earlier versions, or claim about arbitrary action sequences.
The target is these finite generated cases on the named revision.
