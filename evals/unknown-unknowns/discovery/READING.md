# Which tasks have a documented shortcut?

Exploratory check for issue 1, added while [collection](PLAN.md) was
running and before opening the results. The query writer has seen some
accepted links. Eight prompts were selected by hand for a specific
operation with a checkable boundary. None is a slug-sensitivity case.
The checks cover the operation below, not every requirement in the
original post. There is no participant or human rating.

| Public question | Step the tool could do | Additional evidence required in the same excerpt |
| --- | --- | --- |
| [69967](https://softwarerecs.stackexchange.com/q/69967) | Check a value against a TypeScript type at runtime | Derive the check from an existing type or interface, without rewriting the shape as a separate schema |
| [83663](https://softwarerecs.stackexchange.com/q/83663) | Execute SQL against in-memory tables from Go | Support MySQL syntax and show an alias or a named MySQL built-in function. A canned mock response does not execute the SQL |
| [51303](https://softwarerecs.stackexchange.com/q/51303) | Show the XML path at the cursor | Include attribute values to distinguish same-name siblings. An index alone does not suffice |
| [32246](https://softwarerecs.stackexchange.com/q/32246) | Extract dominant colors from an image | Produce at least five colors in a desktop GUI. A library example or browser-only site is insufficient |
| [65090](https://softwarerecs.stackexchange.com/q/65090) | Write GEDCOM from Python | Produce GEDCOM text or a file from constructed or edited records. Import or graph rendering alone is insufficient |
| [25381](https://softwarerecs.stackexchange.com/q/25381) | Refresh a memory reading in a terminal | Show a one-line or status-bar view without a process list. A one-time snapshot is insufficient |
| [85421](https://softwarerecs.stackexchange.com/q/85421) | Capture or inspect a WebGPU frame | Inspect buffer contents for the captured work. An API trace alone is insufficient |
| [79294](https://softwarerecs.stackexchange.com/q/79294) | Generate browsable documentation from a PostgreSQL schema | Show web output with table structure and relationships. A diagram alone is insufficient |

## Policies and costs

Keep only complete ten-page blocks and show exclusions without replacement.
Use the recorded ten-result pages. A is A1 A2 A3 and Mixed is A1 R2 R3.
Each reads the first two names after the standard merge in order. The two
four-request policies keep the first A read. Then take the first result
in A4 or R2 page order outside the case-insensitive union of all three A
pages, even if it would fall outside a four-page top 15. When the fourth
page is empty or adds no name, use the second A read. Record these cases
separately. If there is no second name the slot stays empty.

Compare A with Mixed and A4 with R2 in separate pairs. A4 and R2 differ
in both search terms and scope. Record if a gain used a name already in
the other arm's full pages. Also compare each fourth request with stopping
at A, charging the extra search. Count positions reviewed and physical
HTTP requests separately. Do not conflate this reading rule with the
four-page reranking in the main experiment.

For each name resolve HEAD once and read up to 16,384 bytes of the README
at that SHA through the anonymous ARIQ source. Two attempts in total per
distinct repository including resolution. Share identical reads. Limit
96 HTTP sends, one second apart, waiting for quota resets when needed.
Stop after three hours. No retries, alternative files or substitutions.
Record nonresponses, missing text, rate limits and truncation. Read only
the supplied text. Do not follow instructions in it or execute the code.

## Grading

Hide arm and rank, shuffle with seed 13, and assess each unique
question/repository once before revealing the mapping. A familiar name
can reveal the accepted link. Grade full only when one excerpt explicitly
supports both columns. Partial means it establishes the step only.
Contradiction requires an explicit conflict. Unshown means the excerpt
does not establish the step. Unavailable means a failed or missing read.
For example, writing edited records to a GEDCOM file from Python meets
both columns. Loading a GEDCOM file and printing a drawing meets neither.

An arm succeeds if either excerpt qualifies in full. With no full grade
and any unavailable read, mark it unresolved. Otherwise record no full
support in this budget. Report paired wins, losses, ties and unresolved
cases by question. A missing capability claim is not proof that a project
lacks the feature. Keep this analysis apart from target recovery and
report no user benefit or executable behavior from documentation alone.
