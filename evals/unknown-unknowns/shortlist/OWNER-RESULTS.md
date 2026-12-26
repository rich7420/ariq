# Owner comparison on the 93 recorded questions

Offline replay on 2026-12-26, Node 25.2.1, `d003fdf`. All rows reuse
the [same pages and answer key](RESULTS.md). A uses three ordinary
queries, Mixed adds README text on queries two and three, and R adds it
on all three. Quick uses five-result prefixes. The six rows overlap.

The first two numeric columns count questions with at least one repeated
owner and with at least one swap. Each swap adds one owner to that list.
Hits are counts of questions with the accepted name or its alias.

| Depth | Arm | Repeat | Changed | Swaps | Hits before → after |
| --- | --- | ---: | ---: | ---: | ---: |
| Standard | A | 22 | 20 | 26 | 25 → 24 |
| Standard | Mixed | 27 | 27 | 37 | 28 → 28 |
| Standard | R | 27 | 22 | 33 | 26 → 25 |
| Quick | A | 10 | 9 | 9 | 19 → 19 |
| Quick | Mixed | 16 | 15 | 16 | 21 → 21 |
| Quick | R | 12 | 11 | 13 | 20 → 19 |

There were no wins. All three losses were [question 16422](https://softwarerecs.stackexchange.com/q/16422),
a request for batch website screenshots on the command line. The
[linked answer](https://softwarerecs.stackexchange.com/a/16438) named
`sindresorhus/pageres-cli`. The library `sindresorhus/pageres` ranked
first in each list. The following exchanges deferred the CLI.

| List | CLI rank | Replacement | Original rank |
| --- | ---: | --- | ---: |
| Standard A | 12 | `swizec/lambda-screenshot-as-a-service` | 16 |
| Standard R | 5 | `kevva/screenshot-stream` | 16 |
| Quick R | 5 | `checkly/headless-recorder` | 9 |

In both Mixed lists the CLI matched two queries and stayed at #2.
In Quick A it was outside the original cap.

## Checking the companion link

This separate read-only check was selected after seeing the losses.
The
[library README](https://github.com/sindresorhus/pageres/blob/e633a102b76d0e78b721200d4b6c0c45e0f6331a/readme.md#L6-L8)
links to the CLI. The [CLI's usage section](https://github.com/sindresorhus/pageres-cli/blob/46e474a33a9d4ecf6d3fab927db0e10cee604fa4/readme.md#L19-L38)
describes multiple URLs. Neither project was run.

The built MCP server at `3ee7179` inspected these pins anonymously with
`includeCi: false`. These HTTP counts are outside the search study.

| Inspection | HTTP requests | Result |
| --- | ---: | --- |
| Quick, library with excerpt | 0 | Budget capped |
| Standard, library with default README setting | 4 | No CLI link in the response |
| Standard, library with excerpt | 5 | CLI link in the first 3,072 bytes |
| Same excerpt session, then CLI with excerpt | 5 more | Multiple-URL usage in the first 3,072 bytes |

The first driver failed while saving stderr after all four replies. A
corrected run repeated the four calls and returned identical counts, pins
and link checks. Together they used 28 HTTP requests. The table describes
one run. [Interpretation and method](OWNERS.md).
