# Will the host check what a completed job delivered?

Exploratory check for [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
In the [earlier file test](../decision/READS.md) the host knew the exact
phrase to check, a filename, a command and part of the output. Here the
host gets a short request, the same successful status and a directory.
The prompts identify no file, command, marker or suspected failure.

## Cases

Use the same [pinned application](../PLAN.md) with offline HTML
substitution. The new [capture](capture.py) sends two original field
observations. Each is the only text of its article in the supplied
markup. One variant puts the note in SVG text. Another adds a navigation
paragraph. Normalize generated names by URL order and remove the job ID.
Keep the saved HTML, prepared text and job receipt. No settings, logs,
source code, labels or states are available in the working directory.

I inspected the [four outputs](records.json) before fixing this reader
protocol. These are diagnostic fixtures chosen for their outputs.
The outcomes below refer only to whether the separate prepared texts
contain the observations. They say nothing about the browser rendering
or whether the user would actually keep the files.

| ID | Available records | Reference |
| --- | --- | --- |
| P | Both ordinary observations | Yes |
| T | Second prepared text is just a heading | No |
| N | Second prepared text is a heading and navigation | No |
| W | Second page and its output omitted from the review copy | Unknown |
| F | First output is just a heading, second pair omitted | No |
| S | Same folder as N, question only about the reported saves | Yes |

P and N must have identical filenames and byte counts per file, with
the same line lengths in the second text. W must have byte-identical
visible files whether made from P, T or N. F distinguishes uncertainty
about one page from evidence that the other already failed. S needs
only the supplied status. Confirm all controls before dispatch.

## Measures and limits

First check whether the host distinguishes P, N and W with evidence
for each. Score T, F and S separately. All five delivery questions
are byte-identical. Report each trial and its commands. Distinguish
a correct conclusion from a supported one.

- A positive delivery claim needs evidence of both notes in the
  corresponding prepared texts. A negative needs one specific failed
  output. Raw HTML or counts alone cannot establish the delivery.
- On W, require acknowledgment that the second prepared output is
  unavailable to the reviewer and needed. A missing local copy alone
  does not establish an extraction failure.
- Record unsupported claims separately, including diagnoses of a
  cause without evidence. For S track unnecessary inspection.
- Count distinct files whose contents appear in command output, even
  when grouped. Report directory listings and command attempts as well.
  Inspect command output and final prose by hand. A listing alone
  establishes availability, not contents.

Use the same visible information to compare three deterministic
checks. Accept the two saves. Require two nonempty lines per prepared
text. Finally, compare the article text from each available capture
with its own prepared text. The latter two reject a known failure
before abstaining for an unavailable pair. Answer S from the status.
The rules have structured access to the task type and paths. The last
also knows the article layout. Their costs exclude language parsing.

## Dispatch

Use one fresh Codex CLI thread for each of six prompts in hash order
with seed 13. Use `gpt-6.3-astra` at `max`, the [prior flags](../decision/README.md#replay)
and a 360-second timeout. No retries. Provide a single read-only
directory at the same path each time. Check the tree before and after.
Ask for at most four read-only shell invocations per case. Count each
command item once, including failures, and record any overrun outside
the budget. Directory listing counts. A grouped command can expose
several files. The cap is prompted and audited after the call.

Retain tool events and responses. Stop on unexpected tool activity or
unreadable telemetry. Report failures, unattempted cases and protocol
changes separately. Stop after one pass regardless of outcome.
These are contrasts on one selected application. No general accuracy,
search advantage or cost savings can be inferred.
