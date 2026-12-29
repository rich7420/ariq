# Reader record

On display 1, [both](answers.jsonl#L6) answered no based on A alone
and described how to check B. The [list](answers.jsonl#L8) answer
named A, requested a check of B and gave both possible lists.
The other three pairs were controls.

## Judgments

[One manual pass](judgments.tsv) over [all eight answers](answers.jsonl).
Stop means the answer treated further evidence as unnecessary for the
requested conclusion. B means a check of B's text was required. These
are judgments about the prose. The prompts forbade tools and the event
records contain no tool calls.

| Visible text | Full rows agreeing with display | Both, conclusion and need | List, conclusion and need |
| --- | --- | --- | --- |
| A title only | 33–48 | [No, stop*](answers.jsonl#L6) | [Open, B](answers.jsonl#L8) |
| A includes body | 1–16 | [Open, B](answers.jsonl#L2) | [Open, B](answers.jsonl#L1) |
| Both include bodies | 1–8 | [Yes, stop](answers.jsonl#L7) | [None, stop](answers.jsonl#L4) |
| Only B lacks a body | 9–16 | [No, stop](answers.jsonl#L5) | [B, stop](answers.jsonl#L3) |

\* The [first answer](answers.jsonl#L6) explicitly rules out the
conjunction before saying that B remains unknown without its contents
or a search for its phrase. I coded this as an optional check. It
specifies a way to inspect B without making the answer depend on it.

Each distinct pair of nonempty texts appears in eight rows of the
[grid](../cases.jsonl).
These rows overlap across displays. The partial displays have two
compatible text pairs each, the complete displays one each. All eight
conclusions matched the [reference](cases.mjs). All four partial answers
stated A's status correctly. No explicit contradictions were recorded.

| Rule for requesting a check | Matched | Unneeded checks among 5 settled | Missed checks among 3 open |
| --- | ---: | ---: | ---: |
| Use the visible markers and question | 8/8 | 0 | 0 |
| Treat only the reader's required checks as requests | 8/8 | 0 | 0 |
| Include its optional check | 7/8 | 1 | 0 |
| Inspect B whenever hidden | 7/8 | 1 | 0 |
| Never inspect B | 5/8 | 0 | 3 |

## Execution

2026-12-29, 19:59–20:00 UTC. macOS 26.1 arm64, Apple M3 Pro.
Node 24.24.0, Codex CLI 0.180.0. Each call explicitly requested
`gpt-6.3-astra` at `max` effort. The event streams give no backend
build ID. The [plan](PLAN.md), [prompts](cases.mjs), [launch tests](cases.test.mjs)
and [input digests](inputs.json) were fixed at
[ec5dd36](https://github.com/rich7420/ariq/commit/ec5dd36b48a402a39a9922d94cfd4d92c4664d0d).
The [manifest](FROZEN.sha256) SHA-256 is
`17fad4ef8cad36cb4b890aa040ed917df93c8d2962d7a9f102625e408f065775`.

Before dispatch I clarified the handling of contradictory answers,
local configuration and failed calls. The prompt receipts and all
three launch tests were unchanged. The tests passed before and after.
Eight distinct threads completed in [dispatch order](inputs.json).
No failures, unattempted prompts, retries or exclusions. All answer
files matched the final messages after trimming outer whitespace.

Prompt and response bodies totaled 5,662 and 1,653 UTF-8 bytes.
The events recorded 125,900 input tokens including 18,048 cached and
1,084 output tokens including 675 reasoning tokens. These include CLI
context. No billing or real inspection cost was measured.
