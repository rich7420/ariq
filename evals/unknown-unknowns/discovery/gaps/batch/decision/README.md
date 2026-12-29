# When does the missing file matter?

A job saved both pages and produced two nonempty files. Open A and
you see just the title. B is still closed. I gave the same model
the same evidence in two fresh sessions and changed one question.

- **Do both files contain their own bodies?** The [reader](answers.jsonl#L6)
  answered no from A alone. It also mentioned how to check B.
- **Which files lack their own bodies?** The [reader](answers.jsonl#L8)
  asked to check B. The complete list could be A or both A and B.

Both possibilities occurred in the same application.
[Row 33](../cases.jsonl#L33) contains B's text.
[Row 41](../cases.jsonl#L41) has just the title in B too.
The visible records are identical.

[Plan](PLAN.md) · [Counts and coding](RESULTS.md) · [Raw replies](answers.jsonl)

## Observed file reads

In a [separate run with file access](READS.md), the model **skipped B**
when A alone ruled out both bodies being present. Asked for the complete
list on the same evidence, it opened B, found the expected text and
answered A only. When A had its body, the model opened B for both
questions. The [three reads](reads.jsonl) matched the simple marker rule.

Only one pair distinguishes the actions. The same 27-byte file was
available in all four fresh CLI sessions. The prompt named the command.
These observations establish what those sessions did. They leave the
earlier reader's intent unresolved and give no measure of tool savings
on ordinary ARIQ requests.

## What changes for ARIQ?

For [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
it matters whether a missing fact blocks the requested answer.
One way to test this is to give two possible contents for the
missing file and check whether the answer would change.
Here the next read can change the list even though it cannot
change the rejection. The [earlier exercise](../../bindings/README.md)
asked readers to resolve fields even after a rejection.

The reader distinguished the two questions in prose. The first answer
still mentioned checking B. Counting that mention as a request erases
the advantage over inspecting every hidden file. A direct rule that
checks each file's expected phrase also matches all eight judgments.
It receives the task and visible fields already split out.

The prose study used one deliberately chosen contrast and three controls, all
based on the [same offline fixture](../README.md). The marker test and
the two decisions were supplied. No reader had to infer the requirements
from a real request. I would keep the current defaults. A harder test
would ask the host to find the relevant evidence without naming the
file or the condition that settles the question.

## Replay

From this directory with Node 20 or newer run

```sh
node --test cases.test.mjs
node replay.mjs
node replay.mjs 1-both
node --test reads.test.mjs
node replay-reads.mjs
node replay-reads.mjs 1-both
```

Both replays verify the data hashes, regenerate prompts and compare
compatible outcomes. They use [manual labels](judgments.tsv) for the
prose study and [coded answers](replay-reads.mjs) for the command
study. Supply a trial ID to see the prompt and final answer alongside
the matching row numbers or observed commands. Neither replay can
independently judge prose. No network or packages are needed.

To collect new readings, use `prompt(args)` from [cases.mjs](cases.mjs)
in [order](inputs.json) with an empty working directory for the prose
study. For the [file study](READ-PLAN.md) use `request(args)` from
[reads.mjs](reads.mjs) in [this order](read-inputs.json) and put only
its exported `file` string in `B.txt` in the working directory. Preserve
the final newline. Keep new results separate. Run one invocation per
prompt with new output paths and a 360-second timeout, using the
stopping rules in the corresponding plan.

```sh
codex exec -m gpt-6.3-astra --effort max --ignore-user-config --ephemeral \
  --no-read-memories --no-subagents --web-search disabled --sandbox read-only \
  --skip-git-repo-check --cd "$work" --json --output-last-message "$answer" \
  - < "$prompt" > "$events"
```
