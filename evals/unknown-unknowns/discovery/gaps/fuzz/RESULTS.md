# Run record

2026-12-29 UTC, macOS 26.1 arm64, Apple M3 Pro. Research base
`900a0fb576b9fa391c014786deaa3ddecde59c59` plus the [three files](FROZEN.sha256)
fixed at launch by SHA-256
`85f577eb35176e58ef83e9321d0bfe1fccc8b8498a0928125abe1d84bac5cb77`.
The input-only check counted 768 distinct triples of action sequences.
Before the first dispatch I changed the swapped-route control to exchange
link assignments while retaining ID order, and updated the plan link.

The app came from `git archive 9a461f32af1bda0e7cf0552fe83a59e735771a39`.
Node 24.24.0, npm 11.21.3, offline install. At umask 077
`npm run check` recorded 556 passes and 3 failures in
`scoped-manager.test.ts` expecting 0640 and seeing 0600.
A separate creation probe requested 0640 and observed 0600 under 077
and 0640 under 022. On the same checkout with umask 022 the command
passed all 559 tests. The build used for the runs has the
[recorded bundle digest](results.json). The SHA-256 of `scripts/explore.mjs`
was `8d2d72d6271ea74e3957e6f3ae06ce70cd2eb58d58064172d04e64f893e90a6c`.

## Generated histories

Ran `node run.mjs "$app" --trace`. All 768 histories completed on
Node 24.24.0, with zero transport failures, exclusions, unexpected
responses or retries. Replays on Node 20.20.2 and 22.22.0 with the
same bundle yielded byte-identical normalized traces. These replays
reuse the inputs. Counts below are for one run.

| Unit | Count |
| --- | ---: |
| Distinct histories | 768 |
| Sessions | 2,304 |
| MCP tool calls | 20,844 |
| Rejections on observe / inspect | 384 / 384 |
| Opposed link on the same passage / undeclared check / linked lead | 254 / 284 / 230 |
| Full reports with and without the extra batch matching | 768 |
| Limited reports retaining the complete checks | 768 |
| Deliberately altered replies detected | 9 of 9 |

The first history of each seed supplied the three altered copies.
A separate read of the full traces recomputed the links by URL, normalized
capability and trimmed locator in 5,098 reports from the baseline sessions.

## Post-hoc visibility counts

[Count the limited reports](visibility.mjs) once per history. Of 1,314
conflicting checks, all lacked at least one side among the displayed
rows. Both sides were absent for 719 checks across 493 histories.
