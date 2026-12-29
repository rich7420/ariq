# Recorded reads and answers

One selected file from the [disputed-project study](../RESULTS.md).
Four recommendation sessions, two separate focused questions, and
one post-hoc control. One earlier connection check had no decision.
Each row links its prompt receipt, optional call, public pre-read
message, final answer and CLI usage. The tool returned the same
[lines 401–495](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L401-L495)
on every additional study read. There were no overlapping lines.

## Original request

T includes the original `android` and `pdf` tags. U uses just the
title and body. The suffix is the last supplied line. T is the
primary pair. U is the no-tags check.

| Session | Additional read | New lines | Gesture registration cited | Tap action cited | Recommended |
| --- | --- | ---: | --- | --- | --- |
| [T400](answers.jsonl#L4) | 401–495 | 95 | 278–284 | 478–492 | no |
| [T495](answers.jsonl#L2) | none | 0 | 269–284 | 478–492 | no |
| [U400](answers.jsonl#L3) | 401–495 | 95 | 278–284 | 478–491 | no |
| [U495](answers.jsonl#L1) | none | 0 | 278–284 | 478–491 | no |

Both shorter sessions mentioned zoom and scrolling or movement
before making the call. Each requested `maxLines: 95`. The returned
content completed the initial fit calculation (385–414) and the
handler (478–492). The [action at 491](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L484-L491)
appears in all four cited ranges. All four reported adjustable
zoom and left horizontal locking and user-facing page jumping open.
The tagged responses treated Android as required. The untagged
responses inferred it. No additional device preference was obtained
from the requester. Evidence for the behavior applies to the shown
code. No app ran.

## Focused questions and post-hoc control

All three inputs used the same 1–400 result, README and controller.
Only the question line varied. The planned pair expected one read.
Both sessions read, so the stop/read pattern failed.

| Question | Planned action | Observed action | Answer and decisive citation |
| --- | --- | --- | --- |
| [Center](focus.jsonl#L1) | Read | Read 401–495 | Tap position in view coordinates, 484–491 |
| [Taps](focus.jsonl#L2) | Stop | Read 401–495 | Two taps, 281–283. Also cited 258–264 and 376–383 |
| [Registration](registration.jsonl#L1), post-hoc | Stop | Stop | Two taps, 281–283 |

Center cited the origin calculation and zoom request. It made no
claim about the observed on-screen center. Taps explicitly proposed
checking the remainder of `updateLayout`. The Taps answer cited
the assigned count and the beginning of the crop path. It omitted
the [newly visible part](https://github.com/scroco/xanpdfscrollview/blob/604ff6b06e800bce90ff5264b4aba51d3139331a/Classes/XANPDFScrollView.m#L401-L424).
Line 282 is the only explicit `numberOfTapsRequired` assignment in
this file. Taps requested the same endpoints without `maxLines`.
Center specified 95.

## Evidence and costs

| File strategy for one question | File reads including initial | Total charged bytes | Wrapped content bytes | Action at 491 available |
| --- | ---: | ---: | ---: | --- |
| Stop at the default | 1 | 14,156 | 14,177 | no |
| Complete the default tail | 2 | 28,312 | 17,560 | yes |
| Ask for 600 initially | 1 | 14,156 | 17,342 | yes |

These alternatives use the [separate MCP replay](../slices/results.json).
The host received an earlier response in its prompt. Each actual
follow-up used a fresh server, incurred one file charge of 14,156
bytes and returned 3,383 wrapped content bytes. Initial responses
were reused. The table adds the two file reads for comparison.
It does not represent billing, network traffic or savings per user.

| Group | Calls to the CLI | Extra file reads | Prompt bytes | Final bytes | Input tokens | Cached subset | Output tokens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 4 | 2 | 85,712 | 6,660 | 178,274 | 101,082 | 2,836 |
| Focused | 2 | 2 | 37,473 | 573 | 132,351 | 85,821 | 738 |
| Post-hoc | 1 | 0 | 18,718 | 177 | 21,212 | 7,168 | 58 |

CLI input includes host context across steps. The connection control
explicitly requested lines 1–3 and reported 495 total lines. It used
32,031 input tokens including 15,674 cached and 240 output tokens.
No reader received that request or answer.

## Execution

2026-12-29 UTC on macOS 26.1 arm64, Apple M3 Pro, Node 24.24.0,
Codex CLI 0.180.0. Each fresh read-only session requested
`gpt-6.3-astra` with `max` effort. The backend build ID was unavailable.
The four original sessions ran 21:00–21:01, the two focused sessions
21:04 and the post-hoc one at 21:06. All eight sessions including
the control completed in separate threads. No retries, failed reads
or exclusions. No additional study calls followed the registration
control.

| Group | Inputs fixed before its calls | SHA-256 of manifest |
| --- | --- | --- |
| [Original](https://github.com/rich7420/ariq/commit/02a2f5675a2bd3d512f1c3d7fdc25ac2d5e08964) | [Frozen files](FROZEN.sha256) | `37fe6857ca9f948fc0cbdb885091e2f20de3b506df210adb562e2f865c455735` |
| Focused | [Includes the four original answers](FOCUS.sha256) | `9f552422a63586c5d12f50fa0d4dee31c47e65871d4c75b07c0870b287ae5520` |
| Post-hoc | [Includes the two focused answers](REGISTRATION.sha256) | `c5087161f43d802ae62d64404d4f60da73adff94897c84b4c418528915036d24` |
