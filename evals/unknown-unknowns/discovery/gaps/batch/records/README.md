# Does a successful job deliver both notes?

The host found the missing evidence without being told which files
or words to check. **It read everything.** In six small CLI sessions
the first command listed records and the second returned every file.
Each run fit in about one kilobyte of file contents.

[Plan](PLAN.md) · [Job records](records.json) · [Commands and replies](answers.jsonl) · [Results](RESULTS.md)

## A status check that found an unrelated failure

The question in [S](answers.jsonl#L6) only asked whether the panel
reported saving both pages. The prompt already said it did. The host
opened the records and volunteered that the second prepared text had
lost the plant observation. This read was unnecessary for that narrow
question. It revealed a problem for the broader purpose of the job.

[Case N](answers.jsonl#L1) used the very same directory and asked
whether the user got both notes as separate plain-text copies. The
second prepared file was 73 bytes, with the same line lengths as
the [successful output](answers.jsonl#L4). It contained a heading
and site navigation. The actual observation was still in the SVG
markup in the input. The host checked both sides.

When the review copy lacked the second pair, the [reader](answers.jsonl#L2)
withheld judgment about the run. With one demonstrated failure and
the same missing second pair, it [rejected the delivery](answers.jsonl#L3).
These outcomes distinguish a known bad output from missing review data.

## What this changes

The [earlier file test](../decision/README.md) gave a marker and
a named command. Here the model located the prepared outputs itself
and judged them correctly on a tiny directory. A simple rule comparing
each article's text with its corresponding output did just as well.
That rule already knows the directory structure and the markup.

For [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
these results support checking the requested outcome in this setting.
They give little evidence of selective reading. For
[issue 1](https://github.com/handsomepidian9527/ariq/issues/1) the
extra observation in S raises a separate question. Would a user want
the host to look beyond an already answered question? No user was
asked here. I would keep the current defaults.

These are variations on a designed job with nearby, tiny files.
The five delivery prompts state the user's desired outcome. We tested
neither a live crawl nor the ability to infer an unstated preference.
No comparison with the earlier study isolates the effect of removing
a particular hint.

## Replay offline

From this folder with Node 20 or newer

```sh
node --test packets.test.mjs
node replay.mjs
node replay.mjs N
```

The replay checks input and response hashes and verifies that every
file appears separately in the second command's output. It uses the
recorded human-readable judgments. Inspect any trial with its ID.
No network, external packages or model calls are needed.

To create new prompts, use `prompt(id)` in [dispatch order](inputs.json).
For each trial, create an empty working directory at the same path,
write the corresponding `folders[id]` paths and contents from
[packets.mjs](packets.mjs), and preserve each run separately. Use the
[CLI invocation](../decision/README.md#replay) and [limits](PLAN.md).

To repeat the offline application run, follow the
[batch setup](../RESULTS.md#repeat-the-fixture-run). Replace
`probe.py` with `records/capture.py` from the parent directory
and use a new output location. This executes third-party code.
Replace the final `replay.py` command with this comparison in the
parent directory.

```sh
cmp "$work/run/records.json" records/records.json
```
