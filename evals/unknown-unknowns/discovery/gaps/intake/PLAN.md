# Can a reader find the missing requirements in the original request?

Exploratory follow-up to [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
and [issue 1](https://github.com/handsomepidian9527/ariq/issues/1). Source base
`1465dc68951bdd71f43b15ced8df29c00e9ba79f`. Freeze this plan, source identities,
rubric, prompts, assignment, scorer and controls before seeing trial answers.
Use the first valid response. Preserve failures. No selection by outcome.

## Sample and evidence

Start with the [20 workflow questions](../../workflow/queries.json). In each,
take the lowest V number among candidates with two original `direct`
[grades](../../workflow/outcomes.json). Thirteen qualify. Use the union of both
readers' [cited lines](../../workflow/DOCUMENTS.md), in source order. The old
grades concern a particular action. The old [audit](../../workflow/AUDIT.md)
found that some candidates failed other constraints. Keep those cases.
No question overlaps the [earlier gap panels](../cases.json).

Use the Software Recommendations title and full body with HTML stripped,
entities decoded and internal whitespace collapsed. Exclude tags, answers,
old rewrites, titles of candidate files, rubric and grades. Include only
the original numbered README lines. Replace control/format/line-separator
characters with spaces and mask one example account in T05. The later
window is the same pinned README up to the archive's 16 KiB limit.
Only T06 was truncated. No code execution of candidate projects, new
search, user judgment or assumption that the accepted answer is optimal.

An independent reader saw just the 13 questions before seeing candidates.
I had seen old cards, grades and source excerpts. I reconciled that
inventory with the text and checked each evidence label against the
archive before the trial. The [reference](reference.tsv) is a working
interpretation of documentary evidence. It has neither user confirmation
nor an independent human adjudication.

## Decisions fixed before dispatch

One row per check. E is explicit, B a needed inference. S requires a
documented capability or concrete workflow. X requires an incompatible
statement. U covers silence, missing links and inadequate specificity.
Suffixes give README line numbers. `=` carries the first state forward.

- T01 requires actual grouping or filtering, a table for adding and editing,
  and the stated capacity. A CSV row can associate a reading with a point.
  Building and running the web client counts for self-hosting.
- T02 allows a pause. Both file operations must avoid a separate lookup.
  The text specifies no OS. T03 accepts independent DSN/schema inputs as
  application independence. A two-way diff alone cannot establish conflict detection.
- T04 distinguishes control of one Philips model from fit to the owner's
  unspecified monitor. T05 assumes the destination can run the server
  software. The host and time hierarchy supports multiple machines and days.
- T06 distinguishes writing JSONL from including extracted text in that
  file. No particular file format, concurrency or universal page support is
  required. T07 accepts one-time template setup. The explicit hundreds
  claim establishes capacity.
- T08's four-player limit contradicts eight players. The USB description
  leaves recognition of two sets open. A badge cannot establish a red light.
  The three listed quiz feeds do not explicitly exclude oral moderation.
- T09 treats company, date and amount as examples. Both order types matter.
  An Excel workbook populated with quantities qualifies. T10 needs Windows
  support, with Windows 10 a setup inference. Ignore price, rotation and scale.
- T11 accepts a digest covering several journals. Selection and retrieval
  across devices matter. Native app packaging and PDF access are unnecessary.
- T12 accepts either transport, a terminal plugin and an explicit small
  memory claim. Highlighting and completion each require the five named
  languages. Git, Python and Ruby are optional. T13 accepts Spring JDBC.
  A sample limit counts, while offset, left joins and date filters need evidence.

## Procedure

One fresh prompt per id in [the dispatch order](panel.mjs). Seed 13 orders
the phases by SHA-256. R first lists mandatory conditions without a source.
Then compare D (ordinary review), S (D plus one counterexample check)
and P (S plus the independent R list for that question). No model sees
these labels, a reference checklist or other arms' answers. P spends
two logical calls per initial assessment. All arms can nominate one
condition to check in the remaining README, or stop. See [exact instructions](instructions.json).

All 13 initial states are OPEN. In seven, nine checks change from U to S.
Run a forced second assessment in all three arms for these seven even after
a stop. Supply the same request, the arm's earlier answer, its original
instructions and the full numbered text. Disclose no expected change.
Three become READY (T05, T07, T10). Four retain gaps (T01, T09, T12, T13).
This conditional diagnostic does not estimate performance on unchanged sources.
Stop at 13 inventories, 39 first and 21 later answers, regardless of outcome.

Use two fresh coding passes, seeds 14 and 15, one response per task per
batch. Each sees only the request, key descriptions, and answer stripped
of decision, citations, treatment, stage, prior context and source.
List versus diagnosis is visible and wording may give clues. Preserve
both mappings independently. I denotes an item included in R. O means
omitted or too vague. A proposed test alone cannot establish a diagnosis.
Record invented mandatory requirements or gaps separately. Grouped statements
can cover multiple checks only when they explicitly apply to the whole group.

Use the local Codex CLI defaults, ephemeral read-only sessions with web,
memory and subagents disabled. Reject tool use. Record prompt and answer
bytes, hashes and reported token counts. Report any missing runtime identity
or settings. If transport, format or validation fails, retain that attempt
and retry once with identical input. Do not retry a valid answer. If still
invalid, preserve the failed denominator and mark dependent trials unavailable.
No claim of independent sampling, throughput, billing or host-level impact.

## Scoring

Primary unit is one original question per coding pass. Primary comparison
P vs S, then S vs D. Require the exact unverified and blocked sets and no
invented mandatory gap. Omitting a supported item is allowed here. Report
all-state accuracy separately, including supported items. Count correct
readiness, premature READY, omissions, lost inventory items and spurious
requirements. Compare paired wins, losses and ties, disagreement and
bounds from counting each disputed question either way. Never pool coding
passes, questions' checks, or stages as independent repetitions.

Also score E alone (ignore B rows, retain extra penalties) and split
omissions by E/B. As sensitivity checks, a broader interpretation accepts
color categories for T01, the implied payload for T06, batch generation for
T07 and the small-workspace description for T12. A narrower one leaves
self-hosting in T01, independence in T03 and Spring JDBC in T13 open.
These are alternative readings of the same responses.

A targeted hit requires READ and one uniquely identified condition that
the diagnosis calls U and the added text resolves. Separately count a read
with incidental gain, empty reads, and skipped opportunities. Compare
with always READ and always STOP. This measures availability of evidence
in one fixed continuation. Also report actual updates after forced reads,
and whether every persistent gap was named at both stages in the four
eligible questions. Distinguish both from choosing among sources.

This is a diagnostic. Always OPEN succeeds initially. Checklists above
six are retained in full and reported separately from the runtime limit.
Do not infer an optimal policy, an improvement in discovery, or real user
benefit. Consider a new prospective comparison only if both passes show
more exact diagnoses and targeted hits without more premature READY
decisions than the strongest simpler control.
