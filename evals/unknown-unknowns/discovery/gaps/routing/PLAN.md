# Which source can settle this particular check?

Exploratory extension of [the original-request study](../intake/README.md)
at `bf85cb0abb8f5b4da7ac43adb9c6e982e009c890` for
[issue 42](https://github.com/handsomepidian9527/ariq/issues/42).
Freeze the prompts, working labels, panel, source assignments and score
before running either selector or reading the returned material with the
trial model. I have already inspected the sources for the reference.
This is an open-book study of policies on one fixed menu.

## Selection

1. Recompute the [old votes](../intake/votes.jsonl) using the previous
   replay. Take each first-pass D, S and P next check on which both
   coding passes agree. Keep initially unverified checks from the
   [reference](../intake/reference.tsv). Deduplicate within question.
   Ten nominations across eight questions form the primary panel.
2. Score the other 36 initially unverified checks separately. For each
   of the 13 questions also use the first initially contradicted check,
   otherwise the first initially supported one, as a stopping control.
3. Three extra probes ask about the requester's situation. I screened
   all 18 question comments and 12 comments under 18 answers with the
   Stack Exchange API. Of the 5 and 7 comments respectively by question
   authors, I selected three explicit clarifications absent from the
   current question text. These are deliberately positive controls.
   [Reply IDs](replies.json) include the post and delay in seconds.
   Verify owner IDs, chronology and question linkage. No answer text
   or author profile goes to the readers. No one is contacted.

The named checks come from the reference, including the exact wording
of a nominated condition. The earlier answers can mention several
checks or none. This tests choosing a source **given one target**.
It cannot score whether the selector could formulate that target.

## Source budget and prior decisions

Use the same [original question, lines and revision](../intake/sources.json).
Offer the remaining README lines, one named code or test path, one question
to the requester, or stop. At most one action per target. Each file window
ends at byte 16,384, with the same UTF-8 decoding convention as the earlier
study. Number code from C1, replace formatting/control characters with
spaces and mask email addresses. A1 is the later requester comment.
No reply is observable for product checks. A request for a reply there
has unknown value and contributes zero *observed* resolutions. Keep it
distinct from negative evidence. Do not score stopping as a resolution.

A separate reader saw the checks and numbered paths from each recursive
tree, without source contents. It picked [one path per check](paths.json)
under a cap of three distinct files per question. The path list and
extension filter are in [sources.mjs](sources.mjs). Its input SHA-256 was
`97231bb6cd8e8ec0ae31fb9ef38115243f42827e109bec9c996cfe6ae1749106`.
I recorded the choices before retrieving the [34 blobs](files.json).
Keep every assignment even when a different path looks more useful.
This setup costs one path-selection session, 13 tree listings and 34
blob fetches for the full audit. Path choices are shared and their
token usage is unknown. No candidate software is executed.

## Reference and citation rule

Use the previous [documentary criteria](../intake/PLAN.md) including
building the web client for T01, computer and time directories for T05,
an explicit capacity claim for T07 and Spring JDBC for T13. Two readers
checked the code windows before dispatch. This is a working rubric with
no human user validation. Follow [the line sets](score.mjs) for scoring.

| Code check | Evidence admitted in this window |
| --- | --- |
| T01.sparse | Empty fields and padding missing cells to header width |
| T05.history | Snapshot identity includes time, with previous manifests |
| T08.devices | Enumerate, open and retain multiple matching adapters. Eight players remain contradicted |
| T09.purchase | Build a sample purchase order and feed it to extraction |
| T13.mysql | MySQL container and data source in a query test |
| T13.jdbc | JDBC URL and transaction setup in that test |
| T13.offset | Builder or rendered offset in the tests |

T05.computers stays open in code. One effective backup ID does not show
how hosts are distinguished at a common destination. T08.hold requires
a stopped question under manual moderation. A temporary lock that can
reopen the same question is insufficient. T06.payload needs the body in
the saved batch. An empty batch file and a separate text test leave the
bridge open. T13.joins needs multiple left joins in the visible window.
Show sensitivity to the two borderline code cases T05.computers and
T08.hold as alternative source opportunities only.

A new **hit** requires an available source for the exact condition,
a matching state and at least one cited line in each specified set.
All positive opportunities here are S. At most eight individual labels
from visible lines. Probes must also name the answer. Count a wrong
definitive state or a definitive answer on unresolved material as
unsupported. Report citation failures and missed available evidence
separately. Audit the positive matches and apparent overclaims in
context without changing the primary rule after dispatch. A matching
line is a checkable proxy, with no guarantee of complete entailment.

## Comparison

Use [two prompts](prompts.mjs). The second adds one sentence about the
kind of evidence needed. Each sees one target, the same original request,
initial excerpts and the same permuted menu. Use SHA-256 ordering with
seed 13 for menus and dispatch. One fresh session per prompt per target.
Compare with always reading the README, opening the offered file, asking,
stopping and a [simple rule](panel.mjs) that asks on requester or user
wording, chooses code on path token overlap and otherwise reads the README.

Assess every observable source once per question and file, including
unselected options. Bundle checks assigned to that file in reference
order. Readers see initial evidence plus one source and applicable
checks, with no choices, earlier answers, reference states or other
source text. Share those 50 readings across all policies. Grouping and
shared errors mean these are counterfactual replays, not separate live
end-to-end runs. Report raw source availability as well as outcomes.

Run 124 choices and 50 assessments with the same local CLI defaults
in ephemeral read-only sessions, with no tools, web search, subagents or
read memories. Keep raw final responses and usage. One identical retry
only on execution failure or malformed response structure. A bad
citation, weak explanation or factual error receives no retry. Halt
on unexpected tool activity. Preserve failures and count any missing
trial as no observed resolution. No interim selection or model changes.

Primary measure is the mean across the eight original questions of
the fraction of nominated checks with hits within each question.
Compare each selector to each fixed policy and to each other by paired
question differences and wins, ties and losses. Show raw checks too.
Do the same separately on remaining product checks. Report requester
answers and unnecessary actions on already settled controls separately.
Report actions and selector and shared reader costs separately. A reply,
a document and an extra model call have different costs.

If a policy cannot beat the best simple comparison on the primary
measure, infer no advantage on that panel. Even a gain here would need
new questions, path assignments and repeated runs before changing the
default. The primary menu has no code-only opportunity. Compare the
secondary panel where file choice can add evidence. Do not pool panels,
estimate live response rates, or infer changes in user decisions.
