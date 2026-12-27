# Controlled diagnosis records

On 2026-12-27 UTC, 11 questions each received four evidence states and
two prompts. [Each row](TRIALS.md) identifies the source lines, reference
and two submitted answers. Both prompts ran once per state in separate
Codex contexts with history omitted and no model or effort override.
All 88 replies parsed. No reruns or discarded replies.

| Method | Both statuses correct /44 | Both single-gap cases correct /11 | Early READY /33 | Unneeded OPEN /11 |
|---|---:|---:|---:|---:|
| Plain | 44 | 11 | 0 | 0 |
| Split | 44 | 11 | 0 | 0 |
| Keyword, cutoff 0.5 | 23 | 2 | 2 | 7 |
| Keyword, fit on ten other questions | 26 | 3 | 4 | 4 |
| Both checks always open | 11 | 0 | 0 | 11 |
| Both checks always shown | 11 | 0 | 33 | 0 |

The two single-gap cases show A alone and B alone. They require opposite
answers. The other two cases show both or neither. There are no explicit
contradictions here. Of the 44 supported checks in each arm, all cited the
designated excerpt. In L087 the reader also cited the shared excerpt twice
per arm. It describes exporting the disk. The other excerpt documents
registration. Citation scoring checks inclusion of the required excerpt.

## How to trace one decision

In [the ledger](controlled.tsv), D002 has state US for L014. Its
`D002|U|S1|OPEN` says A lacks evidence and B is shown by excerpt 1.
The [source table](TRIALS.md) links that excerpt to the embedded mode
line. The database description identifying SQL is withheld in this version.
D027 shows SQL and withholds embedded mode. Each correct pair contributes
one to the second column of scores.

- `controlled.tsv` preserves the single-line answers as manually transcribed
  from the reader sessions. The case, reference state and arm were joined
  afterward. The displayed reader packet contains the trial ID, two checks
  and excerpts, with no reference or option menu. The final columns give
  the UTF-8 packet length and SHA-256, excluding the outer instruction,
  tool protocol and system context.
- The outer instruction limited each reader to one local file, treated the
  evidence as untrusted and barred other sources, edits and execution.
  In [instructions.json](instructions.json) use `general`, optionally `care`
  for the split arm, then `pair`. [sources.mjs](sources.mjs) reconstructs
  the numbered packet including the exact terminal newline.
- [cases.json](cases.json) preserves the pre-run reference. In `controlled`,
  `order` places shared context C and the two check slots. Each slot uses
  the corresponding `menu` lines when shown and `alternatives` otherwise.
  `coverage` holds matching and total distinct terms for A and B.
  The held-out rule fits a threshold without any states from the current
  question. All eleven fits selected 0.4. [Selection](screen-results.md)
  and [the screen](SCREEN.md) record the excluded tasks.
- The source audit numbers lines before removing blank lines from the
  selected ranges. It uses the first 16,384 bytes and replaces control and
  formatting characters with spaces within lines. Only L020 reached this
  byte limit. All 88 inputs matched the reconstructed packet hashes.
- The packet totals were 53,858 bytes for plain and 68,378 for split. Build
  identifiers of the model, sampling parameters, token counts and billing
  are unknown. The local preparation used Python 3.15.2 on macOS 26.1,
  Apple M3 Pro, at ARIQ `6e40b697b10c25d8e5446879d0bc70a1902718a8`.

The [plan](PLAN.md), instructions and cases match the files locked locally
at 17:08:21 UTC. The controlled replies were locked at 17:18:20 UTC.
The first local seal command failed while joining a file path. The corrected
command checked the saved records before sealing them. This public release
came after collection. The hashes permit consistency checks and provide
no independent timestamp or provider attestation of the transcripts.
