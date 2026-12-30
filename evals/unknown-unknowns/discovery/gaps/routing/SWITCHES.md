# Does one check require the README and the other code?

Post-hoc counts from the [original records](TRIALS.md). [Definitions and interpretation](README.md#when-does-the-named-check-require-a-different-source).
Groups share the indicated fields. Repeated groups have at least two checks.
Covered pairs have evidence for both checks under the indicated scoring.
Opposite pairs require different action types. Only the README qualifies for one check and only the assigned code for the other.
When grouping by question alone, two CODE actions can open different files.
Fixed and Any count checks covered by the best single action type per group and per check, respectively.
D and C count pairs with different recorded actions for the direct and cue prompts, including ask and stop.

| Scoring | Panel | Group by | Checks | Groups | Repeated | Pairs | Covered pairs | Opposite pairs | Fixed | Any | D | C |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Reference | nominated | question + path | 10 | 10 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 |
| Reference | other | question + path | 36 | 14 | 8 | 62 | 2 | 0 | 10 | 10 | 20 | 28 |
| Reference | all | question + path + order | 46 | 44 | 2 | 2 | 0 | 0 | 13 | 13 | 1 | 2 |
| Reference | all | question + path | 46 | 22 | 10 | 64 | 2 | 0 | 13 | 13 | 21 | 29 |
| Reference | all | question | 46 | 13 | 8 | 128 | 6 | 1 | 12 | 13 | 48 | 65 |
| Cited | nominated | question + path | 10 | 10 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 |
| Cited | other | question + path | 36 | 14 | 8 | 62 | 2 | 0 | 9 | 9 | 20 | 28 |
| Cited | all | question + path + order | 46 | 44 | 2 | 2 | 0 | 0 | 12 | 12 | 1 | 2 |
| Cited | all | question + path | 46 | 22 | 10 | 64 | 2 | 0 | 12 | 12 | 21 | 29 |
| Cited | all | question | 46 | 13 | 8 | 128 | 5 | 0 | 12 | 12 | 48 | 65 |
| Omit host | all | question + path | 46 | 22 | 10 | 64 | 2 | 0 | 12 | 12 | 21 | 29 |
| Omit host | all | question | 46 | 13 | 8 | 128 | 5 | 0 | 12 | 12 | 48 | 65 |
| Allow computers | all | question + path | 46 | 22 | 10 | 64 | 2 | 0 | 13 | 13 | 21 | 29 |
| Allow computers | all | question | 46 | 13 | 8 | 128 | 6 | 1 | 12 | 13 | 48 | 65 |
| Allow hold | all | question + path | 46 | 22 | 10 | 64 | 2 | 0 | 14 | 14 | 21 | 29 |
| Allow hold | all | question | 46 | 13 | 8 | 128 | 7 | 1 | 13 | 14 | 48 | 65 |

## Covered pairs across panels combined

- Reference, question + path — T12.free / T12.light, T13.mysql / T13.jdbc
- Reference, question — T01.host / T01.sparse (opposite), T05.computers / T05.history, T12.free / T12.light, T13.mysql / T13.jdbc, T13.mysql / T13.offset, T13.jdbc / T13.offset
- Cited, question + path — T12.free / T12.light, T13.mysql / T13.jdbc
- Cited, question — T05.computers / T05.history, T12.free / T12.light, T13.mysql / T13.jdbc, T13.mysql / T13.offset, T13.jdbc / T13.offset
