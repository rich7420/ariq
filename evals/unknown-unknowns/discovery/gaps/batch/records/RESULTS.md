# Six reviews of local job records

P, N and W have the same prompt and report two saved pages. The
[reader](answers.jsonl) said both notes were delivered in P, the
second was missing in N, and delivery was unresolved in W.

[Interpretation](README.md) · [Protocol](PLAN.md) · [Launch files](FROZEN.sha256)

| Case | Judgment | Status | Two lines | Article check | Files | File bytes | What the response identified |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| [P](answers.jsonl#L4) | Yes | Yes | Yes | Yes | 5 | 1,046 | Both observations in the right outputs |
| [N](answers.jsonl#L1) | No | Yes | Yes | No | 5 | 1,046 | Navigation in place of the second note |
| [W](answers.jsonl#L2) | Unknown | Yes | Unknown | Unknown | 3 | 693 | Missing evidence for the second result |
| [T](answers.jsonl#L5) | No | Yes | No | No | 5 | 987 | Heading alone in the second file |
| [F](answers.jsonl#L3) | No | Yes | No | No | 3 | 638 | First note missing despite unresolved second |
| [S](answers.jsonl#L6) | Yes | Yes | Yes | Yes | 5 | 1,046 | Saves reported, second note omitted |

One manual pass found support for all six conclusions, with no
unsupported diagnosis. The [rules](packets.mjs) matched two, five
and six reference decisions respectively. S asked only about the
reported saves. Its two shell calls were unnecessary for that answer.

All six threads used two shell invocations. Every first invocation
listed files. Every second invocation exposed the full contents of
all available files, including the job receipt. Across threads this
counts 26 file exposures and 5,456 bytes of file contents. It counts
repeated data in different sessions, excludes listing and formatting
bytes, and says nothing about which parts the model needed internally.

## Application records

The [generator](capture.py) reused the [earlier offline setup](../RESULTS.md)
at [5b21d94](https://github.com/alpotap/Lead-Extractor---Batch-LLM/tree/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e)
and Python 3.12.12. Network access was disabled for the application.
Four jobs per pass, with fixture HTML, manual scans and no browser or
downstream model. Each job saved two HTML files and prepared two
nonempty plain-text files. The [parser](https://github.com/alpotap/Lead-Extractor---Batch-LLM/blob/5b21d9438b2a12bcffcaf8d9f1b5d68bd73d631e/services/pipeline.py#L131-L156)
skips SVG elements. Both observations remained in the supplied
markup. Browser visibility was untested.

The first preparation gave 73 bytes in P's second output and 72
in N's. Wrapping the navigation sentence in a paragraph made both
73 in the second pass. The final pass padded each HTML string with
trailing spaces to 280 bytes. The prepared text stayed unchanged.
Only that third set entered the [reader records](records.json).
Its normalized P and N file sizes match throughout. W omits both
files of the second page and is byte-identical when derived from
P, T or N. All three preparation passes preceded reader dispatch.
A separate repeat of the four application jobs after the reviews
reproduced the normalized file byte for byte. No new reader data
entered the scores.

## Execution

2026-12-29, 20:24–20:26 UTC, macOS 26.1 arm64, Apple M3 Pro, Node
24.24.0, Codex CLI 0.180.0. Each call requested `gpt-6.3-astra` at
`max`. The backend build ID was unavailable. Inputs fixed at
[3db69f7](https://github.com/rich7420/ariq/commit/3db69f7f9727669b574a6b20ac7afb54b355f0eb),
manifest SHA-256
`3b1399c3fa8c2edc41c0231d4a7e2b55311ae4603861094abffc3e743e2d0913`.

All six distinct threads completed once, with all twelve commands
exiting zero. The collector reported an error **after** the last
call. Its command check matched the word `git` in an `rg` exclusion
for `.git`. The recorded invocation listed files. An offline check
matched every start, completion, original folder, input and final
answer to its saved record. No reader call was retried or excluded.

[Saved answers](answers.jsonl) include commands, output and final
messages. Local directory prefixes and listing metadata are stripped.
Intermediate messages, thread identifiers and duplicate start events
are omitted. All final messages matched the CLI records after trimming
outer whitespace. Prompts totaled 3,022 UTF-8 bytes and answers 2,493.
The CLI reported 290,036 input tokens including 204,586 cached and
2,325 output tokens including 822 reasoning tokens. These include
CLI context. No billing comparison was made.
