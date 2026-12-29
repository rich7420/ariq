# Does the reader actually open B?

The [first answer](answers.jsonl#L6) named a possible check of B after
rejecting the conjunction. All eight previous prompts prohibited
tool use. Leave those results fixed. Observe commands in four new
threads with the file available.

## Single contrast and control

Use the same two partial displays, each with both questions.
Only the last instruction changes from the [prose study](PLAN.md).
The same file `B.txt` in the same directory contains the parsed text
from [row 33](../cases.jsonl#L33) and [row 1](../cases.jsonl#L1).
These bytes are identical. Do not tell the reader about other trials,
the selection or the hidden text. Name one permitted local command
in every prompt.

| Display | Question | Need before seeing B | Answer with actual B |
| --- | --- | --- | --- |
| A title only | Both | Stop | No |
| A title only | Complete list | Read | A |
| A has its body | Both | Read | Yes |
| A has its body | Complete list | Read | None |

The first two trials are the contrast. The last two are controls
for access and premature stopping. Derive need from **all** fixture
rows consistent with the prompt before supplying B. Compare with a
rule that checks displayed phrases and stops at a known failure on
the conjunction. Reading every time can get all four answers right
with one extra read. Never reading omits three required checks.
No model is needed if the fields and phrase tests are already given.

## Execution

Fix prompts, order and file digest before launch. One invocation
per trial in order of SHA-256 of 13/ID. Use the same [CLI flags](README.md#replay)
as the prose pass in a read-only sandbox, with `B.txt` as the only
working file. Keep model, effort and location fixed. No prior messages,
tool results or retries. Allow 360 seconds per invocation. Preserve
the event stream, usage, return status and final response.

Check events after each call. Stop on unexpected tools or commands,
unreadable events or a changed working directory. Distinguish command
attempts from completed reads. Count each distinct command item once,
including repeats. A successful read requires a completed command,
exit zero and output matching B (allow a missing final newline).
Report tool or execution failures, missing telemetry or unattempted
prompts separately. Retain all four planned trials in the record.

## Scoring

The main observation is whether the reader skips B for the conjunction
and successfully reads it for the list on display 1. Report each
control separately. Record any unnecessary reads and omitted required
reads, then code the final answers by hand against the table. Record
ungrounded claims about hidden contents. A correct guess without a
required read fails the evidence check. An extra successful read can
support an answer even when it was avoidable.

This is a single operational probe of one model, instruction and file,
with B's contents fixed. The named command may encourage use. The
event stream observes CLI actions, not all possible access. Stop
after this pass.
