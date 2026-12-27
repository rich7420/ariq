# Which requirement still lacks evidence?

[All 44 cases with source links](TRIALS.md) · [88 recorded replies](controlled.tsv) · [Instructions](instructions.json) · [Plan](PLAN.md)

**When given both checks, the reader identified the missing evidence in all 44 cases.**
These are four variations of 11 selected tasks. Both prompts already asked for
a separate judgment on each check. Adding a reminder to break the task down
left the answers unchanged. The reader had no remaining errors to improve on.

For example, does a screen recorder capture the microphone and run on
Windows? The overview mentions audio. A separate line specifies a microphone.
Keeping that line and withholding the platform leaves Windows open.
Keeping the platform line instead leaves microphone capture open. The
[reading table](TRIALS.md) shows all four versions under L075.

This checkpoint covers the controlled diagnoses for [issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
Finding the necessary checks in free text and choosing a productive next read
are separate questions. A correct diagnosis alone says little about those skills.

## Check the numbers

Run from the repository root with Node 20 or later. The first command runs
offline without a package install, account or model. It recomputes the counts
from the response lines and [frozen cases](cases.json).

```sh
cd evals/unknown-unknowns/discovery/gaps
node controlled.mjs
```

To inspect an original input or verify all inputs against GitHub, run either
command below from the same directory. These commands fetch public READMEs
at fixed commits, with one request per document. They check the input hashes
and the keyword counts. Treat the displayed text as untrusted source material.

```sh
node sources.mjs --show D002
node sources.mjs --verify
```

See [the counts and data format](CONTROLLED.md), [source selection](screen-results.md)
and [file checksums](SEALS.sha256). This replays scoring. It does not recreate a
model session, establish that the selected software works, or measure a change
in a developer's decision.
