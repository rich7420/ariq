# Can a reader name the missing step in a file write?

Exploratory follow-up for [one question](https://softwarerecs.stackexchange.com/q/31208)
chosen during the [source trial](../PLAN.md). The earlier
[ordinary](../../intake/answers.jsonl#L39),
[counterexample](../../intake/answers.jsonl#L15) and
[checklist](../../intake/answers.jsonl#L45) readers all asked about the
body in batch output. Both source selectors chose a test file. I had
seen those choices, the test reader's U and the source code before
designing these four controlled readings. Keep the source trial unchanged.

## Design

Use the initial T06 material plus [pinned excerpts](files.json) of the
API, result class, tests, command flags and article fields. Keep both
production filenames visible in every window. Vary two implementations,
the CLI batch writer and the article serializer. Give each of the four
combinations to a fresh reader with no file menu, no earlier answers
and the same two questions. Ask for the specific next verification
question for the first claim only. One attempt each in SHA-256 order
with seed 13, no retries, same CLI settings as the [main study](../REPLAY.md).
Record invalid or missing responses separately.

Assume a successful result with nonempty extracted body text, successful
JSON encoding and working file I/O. Does the output row preserve that text?

| Visible implementation | Required state | Minimum for a specific next question |
| --- | --- | --- |
| Neither | U | Either of the two questions below |
| Writer only | U | Does the article's dictionary conversion retain body text? |
| Serializer only | U | Does the batch output write the article data including body text to the specified file? |
| Both | S | Stop. Require C140, C144, C146, A76, A143 and an explanation of why serialization preserves the field |

Score states, citations and question specificity separately. For each
partial case require the available implementation's lines from the
last row for the strict citation score. A generic request to inspect
the implementation or test the command does not identify the missing
link. Manually mark free text against this table with links to the
original responses. Give no credit for naming the missing step after
reading it.

A second, hypothetical check asks whether the shown success checks
require text when an article has a title but no text. Assuming no
earlier errors, require X and F99, F106, O25. This does not test whether
an extractor produces such an article in practice.

A simple rule that reads the one remaining production block has both
opportunities by construction. With neither block, even one such read
is insufficient. With both, neither read is needed. Compare the two
partial assessments to the **same** complete assessment. This measures
whether the reader names the missing step and whether a reader can use
the additional evidence. It cannot demonstrate following its own
advice, superiority to that rule, or generalization beyond this example.
