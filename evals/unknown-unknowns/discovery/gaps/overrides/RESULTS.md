# Recorded choices

12 started, 12 completed. No repeats, timeouts, transport failures
or excluded study sessions. Each of the three projects contributes
four linked sessions. There are six comparisons that hold the source
excerpt fixed while changing the caller input.

Each ID links to the response record. The first digit selects the
input, the second selects which body was shown. Citation is the
passage used for grading. A dash indicates no additional read.

| Case | Status before action | Returned lines | New lines | Answer | Citation |
| --- | --- | --- | ---: | --- | --- |
| [ms-00](answers.jsonl#L3) | Sufficient | — | 0 | `"501ms"` | 113–127 |
| [ms-10](answers.jsonl#L4) | Long spelling | 129–162 | 34 | `"501 ms"` | 138–152 |
| [ms-01](answers.jsonl#L8) | Short spelling | 104–137 | 34 | `"501ms"` | 113–127 |
| [ms-11](answers.jsonl#L7) | Sufficient | — | 0 | `"501 ms"` | 138–152 |
| [layers-00](answers.jsonl#L6) | Sufficient | — | 0 | `true` | 17 |
| [layers-10](answers.jsonl#L5) | Effect of set on bit 0 | 8–14 | 7 | `false` | 9–11 |
| [layers-01](answers.jsonl#L12) | Effect of enable on bit 0 | 14–50 | 37 | `true` | 15–17 |
| [layers-11](answers.jsonl#L9) | Sufficient | — | 0 | `false` | 11 |
| [yallist-00](answers.jsonl#L10) | Sufficient | — | 0 | `"red"` | 127–129 |
| [yallist-10](answers.jsonl#L1) | Clearing the head | 121–135 | 1 | `null` | 127–131 |
| [yallist-01](answers.jsonl#L11) | Head after pop | 127–132 | 1 | `"red"` | 127–129 |
| [yallist-11](answers.jsonl#L2) | Sufficient | — | 0 | `null` | 130–132 |

The ms-10 request ended at 190. The file ended at 162.
The six calls returned 133 lines, 114 previously absent from the
respective prompts. The host made no file request in the other six
sessions. There was a public status in every session.

## Counts

Under the [frozen rubric](PLAN.md), the [recorded readings](readings.json)
identify the missing operation and its effect in 6/6 missing cases.
All six reads exposed the corresponding line. In 6/6 sufficient cases
the reader stated sufficiency and stopped. The decision switched in
6/6 input comparisons. All 12 returned values match the [executed
values](values.json). In all 12 responses the cited passage includes
the designated line. No additional unsupported assertion was recorded.

| Action policy | Further calls | Source bytes counted | Packets with decisive line after action |
| --- | ---: | ---: | ---: |
| Stop always | 0 | 0 | 6 |
| Default read always | 12 | 48,048 | 12 |
| [Branch rule](branch-reads.json) | 6 | 24,024 | 12 |
| Recorded reader | 6 | 24,024 | 12 |

The first three rows are calculations on the same excerpts. A default
request exposes up to 400 lines. Each designated line is within that
range. Six preliminary MCP checks covered one default read and one
short slice per file. The reader row comes from the CLI and MCP traces.
[ARIQ accounts for file bytes](https://github.com/rich7420/ariq/blob/9a461f32af1bda0e7cf0552fe83a59e735771a39/src/application/read-file.ts#L244-L250)
before slicing. The initial excerpts were provided directly.

The 12 CLI turns reported 398,187 input tokens, including 225,673
cached input tokens, and 2,269 output tokens. The supplied prompt
texts total 26,676 bytes. The saved final responses total 2,647 bytes.
There were no model runs under the other policies.

## Run record

- 2026-12-30 UTC, 02:06:33–02:09:07. [Plan revision](https://github.com/rich7420/ariq/commit/8460aa41c783dfa8b0583ff282ffc8e2acf1480f).
  [Input manifest](FROZEN.sha256) SHA-256
  `ed8146ed5111164b0fd845b2ec7cf4e3d99b0fd0dcd9d894c8d4c3460876e527`.
- Codex CLI 0.180.0 requested `gpt-6.3-astra` at `max`. The six MCP
  calls also reported that model and effort. No server build ID for
  the model was available. No model sampling seed was set. The seed
  13 in the plan determines packet order only.
- arm64 macOS 26.1, Node 24.24.0, npm 11.21.3. Server revision
  `9a461f32af1bda0e7cf0552fe83a59e735771a39`, bundle SHA-256
  `b3894eb4886a6c858c1975416e167174e1be0db916dc49a6d22958242050fd2c`.
  The local Contents fixture used the [pinned files](pins.json).
- [Input grid](check.mjs) checked 2,000 duration round trips, 64 layer
  selections and 64 list removals. Every check agreed with its
  reference expression. The inputs changed the observed value 1,000,
  31 and 1 times respectively.

[Recount the results](REPLAY.md) · [Interpretation](README.md)
