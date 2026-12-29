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

This was one deliberately chosen contrast and three controls, all
based on the [same offline fixture](../README.md). The marker test and
the two decisions were supplied. No reader had to infer the requirements
from a real request. The model did not choose or execute tool calls.
I would keep the current defaults. To measure actual stopping, a future
test would have to record whether the host opens B on its own.

## Replay

From this directory with Node 20 or newer run

```sh
node --test cases.test.mjs
node replay.mjs
node replay.mjs 1-both
```

The replay verifies the data hashes, regenerates prompts, compares
compatible outcomes, and scores the [manual labels](judgments.tsv).
The last command shows one prompt, full reply and the matching row numbers.
It cannot independently judge the prose. No network or packages are
needed.

To collect new readings, generate `prompt(args)` for the case IDs in
[order](inputs.json). Keep new results separate. Run one invocation
per prompt, with an empty working directory, new output paths and a
360-second timeout, using the stopping rules in the plan.

```sh
codex exec -m gpt-6.3-astra --effort max --ignore-user-config --ephemeral \
  --no-read-memories --no-subagents --web-search disabled --sandbox read-only \
  --skip-git-repo-check --cd "$empty" --json --output-last-message "$answer" \
  - < "$prompt" > "$events"
```
