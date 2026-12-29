# Which requests had evidence for every remaining requirement?

Post-hoc reconstruction of the [13 inventories](../intake/reference.tsv) from the
[scored sources](score.mjs). An initial X is an explicit contradiction.
N and O are nominated and other open checks. Each remaining column counts
distinct open checks. README and best code file count reference evidence
on one source. Union counts evidence on any assigned source. The last
column requires a recorded supporting judgment with the required citations.

| Request | Initial X | Open N + O | README | Best code file | Union | Union with citations |
| --- | --- | --- | --- | --- | --- | --- |
| [T01](TRIALS.md#t01) | no | 0 + 11 | 1 | 1 | 2 | 1 |
| [T02](TRIALS.md#t02) | no | 1 + 0 | 0 | 0 | 0 | 0 |
| [T03](TRIALS.md#t03) | no | 2 + 0 | 0 | 0 | 0 | 0 |
| [T04](TRIALS.md#t04) | no | 0 + 1 | 0 | 0 | 0 | 0 |
| [T05](TRIALS.md#t05) | no | 2 + 0 | 2 | 1 | 2 | 2 |
| [T06](TRIALS.md#t06) | no | 1 + 0 | 0 | 0 | 0 | 0 |
| [T07](TRIALS.md#t07) | no | 0 + 1 | 1 | 0 | 1 | 1 |
| [T08](TRIALS.md#t08) | yes | 0 + 9 | 0 | 1 | 1 | 1 |
| [T09](TRIALS.md#t09) | no | 0 + 2 | 1 | 1 | 1 | 1 |
| [T10](TRIALS.md#t10) | no | 1 + 0 | 1 | 0 | 1 | 1 |
| [T11](TRIALS.md#t11) | no | 1 + 2 | 0 | 0 | 0 | 0 |
| [T12](TRIALS.md#t12) | no | 1 + 6 | 2 | 0 | 2 | 2 |
| [T13](TRIALS.md#t13) | no | 1 + 4 | 1 | 2 | 3 | 3 |

## Later responses on the three complete inventories

D, S and P are the ordinary, counterexample and checklist prompts in
the [earlier study](../intake/README.md). Both coding passes marked
all newly resolved checks supported in these later answers. The last
column reports whether the same check was coded U at the first stage.

| Later answer | Decision | Check supported by reference but left open | Earlier U by pass 14 / 15 |
| --- | --- | --- | --- |
| [T05D+](../intake/answers.jsonl#L54) | OPEN | destination | yes / no |
| [T05S+](../intake/answers.jsonl#L55) | OPEN | destination | yes / yes |
| [T05P+](../intake/answers.jsonl#L72) | OPEN | destination | yes / yes |
| [T07D+](../intake/answers.jsonl#L67) | OPEN | template | yes / yes |
| [T07S+](../intake/answers.jsonl#L59) | OPEN | design | yes / yes |
| [T07P+](../intake/answers.jsonl#L66) | OPEN | design | yes / yes |
| [T10D+](../intake/answers.jsonl#L65) | READY | — | — |
| [T10S+](../intake/answers.jsonl#L73) | OPEN | overlay | yes / yes |
| [T10P+](../intake/answers.jsonl#L63) | OPEN | overlay | yes / yes |
