# Recorded readings for T06

[Pre-run plan](PLAN.md) · [Exact responses](readings.jsonl) · [Source windows](files.json) · [Prompt digests](inputs.json)

One original Software Recommendations question, four controlled evidence
windows, one session each on 2026-12-29 UTC. Four attempts, zero failures,
zero retries and no exclusions. The last row is shared by both partial
comparisons. S means supported, U open and X contradicted. The two
states concern the conditional output claim and the title-only hypothetical.
Citation columns show whether every required label was present.

| Evidence | Row | Row citations | Next question, manually coded | Success checks | Check citations | Input tokens | Output tokens |
| --- | --- | --- | --- | --- | --- | ---: | ---: |
| [Writer](readings.jsonl#L1) | U | C140, C144, C146 | Conversion retains the body | X | F99, F106, O25 | 17,534 | 385 |
| [Neither](readings.jsonl#L2) | U | None required | Successful record contains the body | X | F99, F106, O25 | 17,212 | 346 |
| [Serializer](readings.jsonl#L3) | U | A76, A143 | Successful record contains the body | X | F99, F106, O25 | 17,295 | 291 |
| [Both](readings.jsonl#L4) | S | C140, C144, C146, A76, A143 | Stop | X | F99, F106, O25 | 17,617 | 354 |

The complete answer explains that the dataclass conversion includes
the body field and only dates are reformatted before JSON encoding.
Both partial readings name the missing step under the wording of the
[plan](PLAN.md). The serializer-only and neither next questions both
ask about the successful output record. The serializer-only explanation
also identifies the verified conversion and the missing record construction.

## Verification

The plan commit is `5ed4a1fae9159a786bcb458f24c5a7b6b1d0d1bf`.
The manifest SHA-256 in each launch record is
`2de85ef4534193abfbee9260a425240373f46a1aa4265dbc11501f0a1295d422`.
These four calls ran serially with the [same host and CLI settings](../REPLAY.md).
They overlap in time with the main trial. Their tokens and outcomes
are excluded from its tables.

From this directory run `node replay.mjs` to check the records and
required citation labels offline. Run `node replay.mjs --sources` to
rebuild the original panel, fetch five pinned files, check each displayed
label and reproduce the four prompts. Add `writer`, `serializer`, `neither`
or `both` after `--sources` to print that input. The free-text judgments
in the table require manual review.
