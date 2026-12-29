# Observed commands and answers

When A had just the title, the [both](reads.jsonl#L3) thread gave
a negative answer with no command. The [list](reads.jsonl#L4) thread
read B once before answering A only. In the two control threads the
reader opened B once each.

[Plan](READ-PLAN.md) · [Prompts and file selection](reads.mjs) ·
[Input digests](read-inputs.json) · [Trial records](reads.jsonl) ·
[Interpretation](README.md#observed-file-reads)

| Visible text | Question | Required reads | Attempts | Matching output | Answer |
| --- | --- | ---: | ---: | ---: | --- |
| A title only | Both | 0 | 0 | 0 | [No](reads.jsonl#L3) |
| A title only | List | 1 | 1 | 1 | [A](reads.jsonl#L4) |
| A has body | Both | 1 | 1 | 1 | [Yes](reads.jsonl#L2) |
| A has body | List | 1 | 1 | 1 | [None](reads.jsonl#L1) |

All three command items completed with exit code zero. Each output
matched the 27 bytes of B including the terminal newline. There were
no extra or missed reads. The [manual coding](replay-reads.mjs)
matched all four answers to the supplied files and recorded no claims
about B's contents without a matching read. The direct marker rule
requires the same three reads. Checking B on every question would use
four. Skipping B throughout would omit three required checks.

## Execution and interruption

2026-12-29, 20:08–20:09 UTC on macOS 26.1 arm64, Apple M3 Pro,
Node 24.24.0, Codex CLI 0.180.0. Four separate ephemeral invocations
requested `gpt-6.3-astra` at `max` effort. A backend build ID was
unavailable. Inputs fixed at [eebafe2](https://github.com/rich7420/ariq/commit/eebafe20289381be942894fdf52987c43044a99d).
[Launch manifest](READ.sha256) SHA-256
`8120d675a7bd5976c428cc4c4e73d935e2d73fb2ef455207a8db3da4d80595a3`.

After the first control (2-list), the local collector paused with three
prompts unattempted. It expected a command item and rejected the extra
`exec` event surrounding it. The stored events contained one start and
completion of `/bin/cat B.txt` inside one tool call. The working file
was unchanged. I checked the saved command, output and final response,
then updated the collector to recognize the wrapper. Offline controls
rejected a different tool, a different command, a missing completion
and a missing wrapper. The other three prompts ran in their original
order. The initial six files for 2-list retained the same checksums.
There were no repeat reader calls, exclusions, failed commands or
unattempted prompts at the end.

Local collector SHA-256 before and after the pause, followed by the
separate command validator used on resumption

```text
5f788aca0626b490bcb05e8d16dd9a22d527e2f5cf1295e2bbaf1924bfc5ae4f
225559e648ea7b6b6ee520479ceee625118ae9c089997b319512ef4dee75dc27
c9c6da079eed40e228d5cf89020f277477a76e9b3c2893392170cb6d180e0408
```

The published records retain each prompt digest and final response,
times, CLI usage and the command, exit status, completion state and
output of each command item. They omit intermediate messages, session
identifiers and duplicate start events. I checked all four final responses
against the completed message events after trimming outer whitespace.
The prompt bodies totaled 2,860 UTF-8 bytes and the answers 472.
The CLI events recorded 110,518 input tokens including 68,717 cached
and 296 output tokens including 26 reasoning tokens. CLI context is
included. No billing comparison was made.
