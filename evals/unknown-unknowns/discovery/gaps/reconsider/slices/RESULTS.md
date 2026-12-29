# One MCP file read, 96 offsets

2026-12-29 20:53 UTC, macOS 26.1 arm64, Apple M3 Pro. Node 24.24.0.
[Plan and scripts](https://github.com/rich7420/ariq/commit/8fa971ccba7ebd8e6eb26a33f969089681a073eb)
fixed at launch with [manifest](FROZEN.sha256) SHA-256
`a2c8db2a0ac3bb3801728a56ec326886e0dd96eaa9eaed62896f3ddf6cd055e9`.
The source bytes matched [V083](../chosen.json) and the server matched
the [prior build](../../fuzz/RESULTS.md). The [fixture](fixture.mjs)
answered the pinned GitHub URL with the full file encoded in base64.
Each request used the standard depth and full output.

| Call | Returned lines | Truncated | Current / prior gaps | Cumulative requests | Cumulative bytes charged | Content bytes in this reply |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Default | 1–400 | yes | 1 / 0 | 1 | 14,156 | 14,177 |
| Same session, start 401 | 401–495 | no | 0 / 1 | 2 | 28,312 | 3,383 |
| New session, max 600 | 1–495 | no | 0 / 0 | 1 | 14,156 | 17,342 |
| New session, start 96 | 96–495 | no | 0 / 0 | 1 | 14,156 | 14,212 |

The first two replies together contain all cited ranges in 17,560
content bytes. Line numbers and wrapping count toward content size.
Each logical Contents request incremented tool call, file read and
request counts by one. The fixture made no network requests.
The cumulative charges come from `budget.used.bytesRead`.

| Previous citation | Full 400-line windows containing the entire range |
| --- | ---: |
| Registration, 269–284 | 96 |
| Initial fit, 385–414 | 82 |
| Zoom delegate, 427–474 | 22 |
| Handler, 478–492 | 4 |
| All four together | 4 |

The four starts were 93, 94, 95 and 96. The first default response
also served as start 1. One continuation, one 600-line read and 95
other starting offsets brought the total to 98 calls over 97 sessions.
All completed, with no retries or excluded calls. No new reader was
invoked for this check. The normalized [results](results.json) matched
byte for byte on Node 20.20.2, 22.22.0 and 24.24.0. Each replay reused
the same inputs. An independent comparison of all three saved traces
matched the source lines, budget counters, ranges and gap counts.
