# Exploratory checks after observing the responses

These variants use the [same readings](answers.jsonl). I inspected the two differences between the selectors and the frozen path rule before choosing the variants. The [original scores](RESULTS.md) stand.

Keep the original decision unless it was README. **Intact** switches to code on any exact shared token between the check and full path. Split lowercase text on non-alphanumeric characters and keep tokens of at least three characters. **Plus stem** also switches to code if an initial README line contains the filename before the first dot as a token. No new model calls.

| Group | Rule | README | Code | Ask | Stop | Hits | Mean % | Unsupported | Changes from original path rule |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nominated | Original | 6 | 3 | 1 | 0 | 1/10 | 6.3 | 0 | — |
| nominated | Intact | 6 | 3 | 1 | 0 | 1/10 | 6.3 | 0 | — |
| nominated | Plus stem | 5 | 4 | 1 | 0 | 1/10 | 6.3 | 0 | T03.conflict |
| other | Original | 33 | 2 | 1 | 0 | 7/36 | 30.6 | 1 | — |
| other | Intact | 32 | 3 | 1 | 0 | 8/36 | 33.7 | 1 | T13.mysql |
| other | Plus stem | 28 | 7 | 1 | 0 | 9/36 | 34.8 | 1 | T01.sparse, T01.scale, T12.highlight, T12.complete, T13.mysql |
| context | Original | 0 | 0 | 3 | 0 | 3/3 | 100.0 | 0 | — |
| context | Intact | 0 | 0 | 3 | 0 | 3/3 | 100.0 | 0 | — |
| context | Plus stem | 0 | 0 | 3 | 0 | 3/3 | 100.0 | 0 | — |
| known | Original | 9 | 4 | 0 | 0 | — | — | — | — |
| known | Intact | 9 | 4 | 0 | 0 | — | — | — | — |
| known | Plus stem | 7 | 6 | 0 | 0 | — | — | — | T07.template, T10.png |

Plus stem versus direct on the other open checks — 0 wins, 8 ties and 0 losses by question.

## Requester probe sensitivity

Omit T12.server because the original request already names Linux. Keep the probes about the requester’s operating system and choice of implementation language.

- direct — 2/2
- cue — 2/2
- path — 2/2
