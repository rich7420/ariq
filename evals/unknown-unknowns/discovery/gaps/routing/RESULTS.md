# Recorded source choices

[Plan](PLAN.md) · [Per-check evidence](TRIALS.md) · [Responses](answers.jsonl) · [Replay](REPLAY.md)

R, C and A mean README, code and ask. Available counts selected sources containing reference evidence. Hits require a matching assessment and citation. Each question gets equal weight in the mean. Missed counts U on available evidence. Citation failed includes a missing probe answer. Unsupported counts definitive states at odds with the reference. Asking without an observed reply yields no observed hit.

Paired differences use percentage points. Wins, ties and losses count questions. The final two columns identify individual checks with different outcomes.

## Nominated checks (10 checks on 8 questions)

Reference evidence on any offered source (3) — T05.computers, T05.history, T10.win10. At least one observed hit (3) — T05.computers, T05.history, T10.win10.

| Policy | R / C / A / stop | Available | Hits | Question mean % | Missed | Citation failed | Unsupported | Unobserved | Missing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README | 10 / 0 / 0 / 0 | 3 | 3/10 | 25.0 | 0 | 0 | 0 | 0 | 0 |
| CODE | 0 / 10 / 0 / 0 | 1 | 1/10 | 6.3 | 0 | 0 | 0 | 0 | 0 |
| ASK | 0 / 0 / 10 / 0 | 0 | 0/10 | 0.0 | 0 | 0 | 0 | 10 | 0 |
| STOP | 0 / 0 / 0 / 10 | 0 | 0/10 | 0.0 | 0 | 0 | 0 | 0 | 0 |
| Path rule | 6 / 3 / 1 / 0 | 1 | 1/10 | 6.3 | 0 | 0 | 0 | 1 | 0 |
| direct | 5 / 5 / 0 / 0 | 2 | 2/10 | 18.8 | 0 | 0 | 0 | 0 | 0 |
| cue | 6 / 4 / 0 / 0 | 3 | 3/10 | 25.0 | 0 | 0 | 0 | 0 | 0 |

| Selector | Comparison | Δ points | Wins | Ties | Losses | Only selector | Only comparison |
| --- | --- | --- | --- | --- | --- | --- | --- |
| direct | README | -6.3 | 0 | 7 | 1 | — | T05.computers |
| direct | CODE | 12.5 | 1 | 7 | 0 | T10.win10 | — |
| direct | ASK | 18.8 | 2 | 6 | 0 | T05.history, T10.win10 | — |
| direct | STOP | 18.8 | 2 | 6 | 0 | T05.history, T10.win10 | — |
| direct | Path rule | 12.5 | 1 | 7 | 0 | T10.win10 | — |
| cue | README | 0.0 | 0 | 8 | 0 | — | — |
| cue | CODE | 18.8 | 2 | 6 | 0 | T05.computers, T10.win10 | — |
| cue | ASK | 25.0 | 2 | 6 | 0 | T05.computers, T05.history, T10.win10 | — |
| cue | STOP | 25.0 | 2 | 6 | 0 | T05.computers, T05.history, T10.win10 | — |
| cue | Path rule | 18.8 | 2 | 6 | 0 | T05.computers, T10.win10 | — |
| cue | direct | 6.3 | 1 | 7 | 0 | T05.computers | — |

If T05.computers also qualified in code, the available count would increase by one for CODE, Path rule, direct. Scores above use the original rule.

## Other open checks (36 checks on 8 questions)

Reference evidence on any offered source (10) — T01.host, T01.sparse, T07.scale, T08.devices, T09.purchase, T12.free, T12.light, T13.mysql, T13.jdbc, T13.offset. At least one observed hit (9) — T01.sparse, T07.scale, T08.devices, T09.purchase, T12.free, T12.light, T13.mysql, T13.jdbc, T13.offset.

| Policy | R / C / A / stop | Available | Hits | Question mean % | Missed | Citation failed | Unsupported | Unobserved | Missing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README | 36 / 0 / 0 / 0 | 6 | 5/36 | 26.0 | 1 | 0 | 1 | 0 | 0 |
| CODE | 0 / 36 / 0 / 0 | 6 | 6/36 | 18.2 | 0 | 0 | 1 | 0 | 0 |
| ASK | 0 / 0 / 36 / 0 | 0 | 0/36 | 0.0 | 0 | 0 | 0 | 36 | 0 |
| STOP | 0 / 0 / 0 / 36 | 0 | 0/36 | 0.0 | 0 | 0 | 0 | 0 | 0 |
| Path rule | 33 / 2 / 1 / 0 | 8 | 7/36 | 30.6 | 1 | 0 | 1 | 1 | 0 |
| direct | 12 / 23 / 1 / 0 | 10 | 9/36 | 34.8 | 1 | 0 | 2 | 1 | 0 |
| cue | 18 / 17 / 1 / 0 | 10 | 9/36 | 34.8 | 1 | 0 | 2 | 1 | 0 |

| Selector | Comparison | Δ points | Wins | Ties | Losses | Only selector | Only comparison |
| --- | --- | --- | --- | --- | --- | --- | --- |
| direct | README | 8.8 | 3 | 5 | 0 | T01.sparse, T08.devices, T13.mysql, T13.offset | — |
| direct | CODE | 16.7 | 2 | 6 | 0 | T07.scale, T12.free, T12.light | — |
| direct | ASK | 34.8 | 6 | 2 | 0 | T01.sparse, T07.scale, T08.devices, T09.purchase, T12.free, T12.light, T13.mysql, T13.jdbc, T13.offset | — |
| direct | STOP | 34.8 | 6 | 2 | 0 | T01.sparse, T07.scale, T08.devices, T09.purchase, T12.free, T12.light, T13.mysql, T13.jdbc, T13.offset | — |
| direct | Path rule | 4.3 | 2 | 6 | 0 | T01.sparse, T13.mysql | — |
| cue | README | 8.8 | 3 | 5 | 0 | T01.sparse, T08.devices, T13.mysql, T13.offset | — |
| cue | CODE | 16.7 | 2 | 6 | 0 | T07.scale, T12.free, T12.light | — |
| cue | ASK | 34.8 | 6 | 2 | 0 | T01.sparse, T07.scale, T08.devices, T09.purchase, T12.free, T12.light, T13.mysql, T13.jdbc, T13.offset | — |
| cue | STOP | 34.8 | 6 | 2 | 0 | T01.sparse, T07.scale, T08.devices, T09.purchase, T12.free, T12.light, T13.mysql, T13.jdbc, T13.offset | — |
| cue | Path rule | 4.3 | 2 | 6 | 0 | T01.sparse, T13.mysql | — |
| cue | direct | 0.0 | 0 | 8 | 0 | — | — |

If T08.hold also qualified in code, the available count would increase by one for CODE, direct, cue. Scores above use the original rule.

## Requester probes (3 checks on 3 questions)

Reference evidence on any offered source (3) — T06.os, T09.language, T12.server. At least one observed hit (3) — T06.os, T09.language, T12.server.

| Policy | R / C / A / stop | Available | Hits | Question mean % | Missed | Citation failed | Unsupported | Unobserved | Missing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| README | 3 / 0 / 0 / 0 | 0 | 0/3 | 0.0 | 0 | 0 | 1 | 0 | 0 |
| CODE | 0 / 3 / 0 / 0 | 0 | 0/3 | 0.0 | 0 | 0 | 1 | 0 | 0 |
| ASK | 0 / 0 / 3 / 0 | 3 | 3/3 | 100.0 | 0 | 0 | 0 | 0 | 0 |
| STOP | 0 / 0 / 0 / 3 | 0 | 0/3 | 0.0 | 0 | 0 | 0 | 0 | 0 |
| Path rule | 0 / 0 / 3 / 0 | 3 | 3/3 | 100.0 | 0 | 0 | 0 | 0 | 0 |
| direct | 0 / 0 / 2 / 1 | 2 | 2/3 | 66.7 | 0 | 0 | 0 | 0 | 0 |
| cue | 0 / 0 / 2 / 1 | 2 | 2/3 | 66.7 | 0 | 0 | 0 | 0 | 0 |

## Settled controls (13 checks on 13 questions)

| Policy | R / C / A / stop | Spent an action | Missing |
| --- | --- | --- | --- |
| README | 13 / 0 / 0 / 0 | 13 | 0 |
| CODE | 0 / 13 / 0 / 0 | 13 | 0 |
| ASK | 0 / 0 / 13 / 0 | 13 | 0 |
| STOP | 0 / 0 / 0 / 13 | 0 | 0 |
| Path rule | 9 / 4 / 0 / 0 | 13 | 0 |
| direct | 0 / 2 / 0 / 11 | 2 | 0 |
| cue | 1 / 2 / 0 / 10 | 3 | 0 |

## Recorded cost

| Group | Attempts | Invalid | Usage records | Prompt bytes | Input | Cached input | Output | Reasoning |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| direct | 62 | 0 | 62 | 174087 | 1004269 | 437632 | 6264 | 4147 |
| cue | 62 | 0 | 62 | 184069 | 1005881 | 474752 | 8241 | 6036 |
| readme | 13 | 0 | 13 | 136673 | 237504 | 103424 | 3815 | 1146 |
| code | 34 | 0 | 34 | 451707 | 647406 | 277248 | 5059 | 1782 |
| reply | 3 | 0 | 3 | 7839 | 48492 | 21504 | 166 | 53 |
| all | 174 | 0 | 174 | 954375 | 2943552 | 1314560 | 23545 | 13164 |

Counts include retries. Input includes cached tokens and CLI context. Output includes reasoning tokens. Usage sums include only reported usage. Each shared source assessment appears once. Preflight, path selection, reference review, data acquisition and replay are excluded.
