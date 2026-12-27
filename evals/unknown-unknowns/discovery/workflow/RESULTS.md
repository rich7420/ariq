# Searching for a way to skip a step

On the [20 questions](queries.json), the [primary comparison](PLAN.md#reading-choices)
gave **zero certain gains and two certain losses** for the Workflow
prompt against an ordinary fourth query. There were 16 ties and two
unresolved comparisons. The net ranged from **−3 to −1 questions**
in each assessment. Both methods used four searches and three reads
per task. The two writers had the same description of the work to avoid.

The tables retain the frozen assessments, including a shared error
about USB buzzers. The [citation audit](AUDIT.md) reports the effect of
withholding that credit and of three stricter readings. Neither changes
the primary difference. See the [interpretation](../README.md#which-read-can-remove-a-step)
and [separate check with the displayed list](STANDARD.md).

## What counted

A **Direct** excerpt must show the operation and how to avoid the
specified work in one documented route. **Operation** in the tables
includes Direct, operation alone and explicit conflicts with the
shortcut. All three can establish the broader task. Each question
counts once per policy. An unsupported task with an unavailable read
is unknown. A negative applies only to the excerpts read.

Everyone kept the first two names after the standard merge of the
three initial GitHub pages. Stop took the third name. Ordinary,
Workflow and README took the first unread name from their additional
page, falling back to Stop. README added README text to the second
query. Each Pick variant replaced the third choice with a judgment
from the corresponding shuffled list of unread names, descriptions
and topics. It included names beyond the usual display limit.

Each count is **yes / no / unknown** out of 20. First uses only the
two shared reads. Bytes sum the decoded UTF-8 excerpts for all
logical slots of that policy. Failed reads contribute no text.

| Policy | Direct A | Direct B | Operation A | Operation B | Bytes read |
| --- | --- | --- | --- | --- | --- |
| First | 4 / 14 / 2 | 4 / 14 / 2 | 11 / 8 / 1 | 12 / 7 / 1 | 226,785 |
| Stop | 6 / 12 / 2 | 6 / 12 / 2 | 13 / 6 / 1 | 13 / 6 / 1 | 367,176 |
| Ordinary | 7 / 10 / 3 | 7 / 10 / 3 | 14 / 4 / 2 | 14 / 4 / 2 | 329,844 |
| Workflow | 6 / 13 / 1 | 6 / 13 / 1 | 12 / 7 / 1 | 12 / 7 / 1 | 333,445 |
| README | 4 / 14 / 2 | 4 / 14 / 2 | 13 / 7 / 0 | 14 / 6 / 0 | 460,722 |
| StopPick | 10 / 8 / 2 | 10 / 8 / 2 | 16 / 3 / 1 | 17 / 2 / 1 | 304,962 |
| OrdinaryPick | 11 / 8 / 1 | 11 / 8 / 1 | 17 / 3 / 0 | 18 / 2 / 0 | 317,506 |
| WorkflowPick | 12 / 8 / 0 | 12 / 8 / 0 | 16 / 4 / 0 | 17 / 3 / 0 | 305,651 |
| READMEPick | 10 / 8 / 2 | 10 / 8 / 2 | 16 / 3 / 1 | 17 / 2 / 1 | 307,794 |

## Paired comparisons

Read from left to right. Each cell is **gained / lost / tied / unresolved**.
No questions were excluded. One unavailable document must take the
same value on both sides. Two policies reading the same unknown
evidence can tie even though both outcomes are unknown. The
[replay](replay.mjs) reports the IDs and net bounds for every pair.
Those ranges describe missing evidence only.

| From | To | Direct A | Direct B | Operation A | Operation B |
| --- | --- | --- | --- | --- | --- |
| Stop | Ordinary | 2/1/16/1 | 2/1/16/1 | 1/0/18/1 | 1/0/18/1 |
| Stop | Workflow | 1/2/16/1 | 1/2/16/1 | 0/1/19/0 | 0/1/19/0 |
| Stop | README | 0/2/18/0 | 0/2/18/0 | 1/2/16/1 | 1/1/17/1 |
| Stop | StopPick | 4/0/15/1 | 4/0/15/1 | 3/0/17/0 | 4/0/16/0 |
| Stop | OrdinaryPick | 4/0/15/1 | 4/0/15/1 | 3/0/16/1 | 4/0/15/1 |
| Stop | WorkflowPick | 4/0/14/2 | 4/0/14/2 | 2/0/17/1 | 3/0/16/1 |
| Stop | READMEPick | 4/0/15/1 | 4/0/15/1 | 3/0/17/0 | 4/0/16/0 |
| Ordinary | Workflow | 0/2/16/2 | 0/2/16/2 | 0/2/17/1 | 0/2/17/1 |
| Ordinary | README | 0/3/16/1 | 0/3/16/1 | 1/3/14/2 | 1/2/15/2 |
| Ordinary | StopPick | 4/1/13/2 | 4/1/13/2 | 2/0/17/1 | 3/0/16/1 |
| Ordinary | OrdinaryPick | 4/1/13/2 | 4/1/13/2 | 2/0/16/2 | 3/0/15/2 |
| Ordinary | WorkflowPick | 4/1/12/3 | 4/1/12/3 | 1/0/17/2 | 2/0/16/2 |
| Ordinary | READMEPick | 4/1/13/2 | 4/1/13/2 | 2/0/17/1 | 3/0/16/1 |
| Workflow | README | 0/1/18/1 | 0/1/18/1 | 1/1/17/1 | 1/0/18/1 |
| Workflow | StopPick | 5/0/14/1 | 5/0/14/1 | 4/0/16/0 | 5/0/15/0 |
| Workflow | OrdinaryPick | 5/0/13/2 | 5/0/13/2 | 4/0/15/1 | 5/0/14/1 |
| Workflow | WorkflowPick | 5/0/14/1 | 5/0/14/1 | 3/0/16/1 | 4/0/15/1 |
| Workflow | READMEPick | 5/0/14/1 | 5/0/14/1 | 4/0/16/0 | 5/0/15/0 |
| README | StopPick | 6/0/13/1 | 6/0/13/1 | 5/1/13/1 | 4/0/15/1 |
| README | OrdinaryPick | 6/0/13/1 | 6/0/13/1 | 5/1/14/0 | 4/0/16/0 |
| README | WorkflowPick | 6/0/12/2 | 6/0/12/2 | 4/1/15/0 | 3/0/17/0 |
| README | READMEPick | 6/0/13/1 | 6/0/13/1 | 5/1/13/1 | 4/0/15/1 |
| StopPick | OrdinaryPick | 0/0/18/2 | 0/0/18/2 | 0/0/19/1 | 0/0/19/1 |
| StopPick | WorkflowPick | 0/0/18/2 | 0/0/18/2 | 0/1/18/1 | 0/1/18/1 |
| StopPick | READMEPick | 0/0/20/0 | 0/0/20/0 | 0/0/20/0 | 0/0/20/0 |
| OrdinaryPick | WorkflowPick | 0/0/19/1 | 0/0/19/1 | 0/1/19/0 | 0/1/19/0 |
| OrdinaryPick | READMEPick | 0/0/18/2 | 0/0/18/2 | 0/0/19/1 | 0/0/19/1 |
| WorkflowPick | READMEPick | 0/0/18/2 | 0/0/18/2 | 1/0/18/1 | 1/0/18/1 |

### Which questions moved

- On [35474](DOCUMENTS.md#question-35474), the first two reads
  supported a Windows overlay. V007 did not establish per-pixel
  opacity. The ordinary query `png alpha viewer` returned V113 first.
  Its transparent work area uses image alpha on Windows. The initial
  pages and `layered window png` did not list that project.
- On [56703](DOCUMENTS.md#question-56703), the initial pair did not
  establish a combined list of new economics abstracts. Stop found
  V039 at rank three. Ordinary read V125, which describes filtering
  by title and abstract. Workflow read V012, which documents journal
  classification codes. A [separate check](AUDIT.md#journal-abstracts)
  withholding V125 alone allows a tie in the main comparison.
- On [23549](DOCUMENTS.md#question-23549), `mockup template automation`
  returned V035 first. It applies a directory of designs to saved
  placement templates. Neither the initial pages nor the ordinary
  fourth page listed V035. V134 established shirt mockups and V093
  returned 404. The shared missing document allows a tie or a Workflow
  gain. On [20120](DOCUMENTS.md#question-20120), V049 was missing only
  on the Ordinary side of the primary pair, allowing a tie or a loss.
- On [31208](DOCUMENTS.md#question-31208), V112 showed page extraction.
  Its batch example accepts search queries. V027 and V067 documented a
  list of URLs as input. Ordinary instead read V137, which explicitly
  calls for manually saving pages for its batch mode. V137 was a
  third choice. **None of the shared initial pairs** had a Blocked
  grade. We did not infer a mandatory step from incomplete evidence.
- With the three initial searches alone, the full chooser gained
  [84469](DOCUMENTS.md#question-84469), [28306](DOCUMENTS.md#question-28306),
  [32019](DOCUMENTS.md#question-32019) and [12018](DOCUMENTS.md#question-12018)
  over Stop under both sets of labels. The net of +4 to +5 becomes
  +3 to +4 after the USB correction and +1 to +2 in the strict
  [audit](AUDIT.md). Adding the Workflow page to that chooser had a
  net of 0 to +2 on the frozen grades. Both possible gains involved
  a missing initial read (23549 and 61360).

### Third documents

These are all third choices graded Direct or unavailable. Ranks
refer to the full merge of the initial pages and to the two fourth
pages individually. A dash means the name was absent. A and B show
**initial Direct / initial operation / third grade**. Thus
`no/yes/direct` adds a route for an already supported operation and
`no/no/direct` also supplies the first operation evidence. A Direct
third after `unknown` resolves the observed record but may duplicate
a missing positive. [All excerpts](DOCUMENTS.md) have separate rows
for each question and project.

| Question | Third read | Policy | Initial rank | Ordinary fourth | Workflow fourth | A | B |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 85063 | V014 | StopPick, WorkflowPick, READMEPick | 10 | – | – | yes/yes/unavailable | yes/yes/unavailable |
| 85063 | V053 | OrdinaryPick | 12 | – | – | yes/yes/unavailable | yes/yes/unavailable |
| 84469 | V052 | StopPick, OrdinaryPick, WorkflowPick, READMEPick | 7 | – | – | no/no/direct | no/no/direct |
| 31725 | V109 | Ordinary | – | 1 | 7 | yes/yes/direct | yes/yes/direct |
| 31725 | V066 | Workflow | – | – | 1 | yes/yes/direct | yes/yes/direct |
| 31725 | V031 | StopPick, WorkflowPick | 13 | – | – | yes/yes/direct | yes/yes/direct |
| 31725 | V042 | OrdinaryPick | – | 3 | – | yes/yes/direct | yes/yes/direct |
| 31725 | V071 | READMEPick | 19 | – | – | yes/yes/direct | yes/yes/direct |
| 80971 | V033 | OrdinaryPick | – | 3 | – | yes/yes/direct | yes/yes/direct |
| 16321 | V127 | Workflow | – | – | 1 | yes/yes/direct | yes/yes/direct |
| 16321 | V006 | StopPick, OrdinaryPick, WorkflowPick, READMEPick | 18 | – | 7 | yes/yes/direct | yes/yes/direct |
| 31208 | V027 | Stop | 3 | – | – | no/yes/direct | no/yes/direct |
| 31208 | V067 | StopPick, OrdinaryPick, WorkflowPick, READMEPick | 4 | – | – | no/yes/direct | no/yes/direct |
| 23549 | V035 | Workflow, WorkflowPick | – | – | 1 | unknown/yes/direct | unknown/yes/direct |
| 23549 | V056 | StopPick, READMEPick | 8 | – | – | unknown/yes/unavailable | unknown/yes/unavailable |
| 28306 | V003 | StopPick, OrdinaryPick, WorkflowPick, READMEPick | 16 | – | – | no/yes/direct | no/yes/direct |
| 20120 | V049 | Ordinary | – | 1 | – | no/no/unavailable | no/no/unavailable |
| 61360 | V038 | OrdinaryPick | – | 7 | – | unknown/unknown/direct | unknown/unknown/direct |
| 61360 | V087 | WorkflowPick | 25 | 3 | – | unknown/unknown/direct | unknown/unknown/direct |
| 35474 | V113 | Ordinary | – | 1 | – | no/yes/direct | no/yes/direct |
| 56703 | V039 | Stop, StopPick, OrdinaryPick, WorkflowPick, READMEPick | 3 | – | – | no/no/direct | no/no/direct |
| 56703 | V125 | Ordinary | – | 1 | – | no/no/direct | no/no/direct |
| 32019 | V076 | StopPick, OrdinaryPick, WorkflowPick, READMEPick | 20 | – | – | no/yes/direct | no/yes/direct |
| 12018 | V111 | Ordinary, Workflow, OrdinaryPick, WorkflowPick, READMEPick | – | 1 | 1 | no/yes/direct | no/yes/direct |
| 12018 | V130 | StopPick | 30 | – | – | no/yes/direct | no/yes/direct |

### When an operation was already supported

The first pair supported the operation on 11 questions in A and 12
in B. In each pass four of these already met Direct and one was
unresolved (23549). That left six known gaps in A and seven in B.
The extra gap in B was 85153.

Across the eight policies, at least one third choice supplied a
Direct route on five of those questions in both passes. Withholding
V003 leaves four. The [strict audit](AUDIT.md) leaves three.

| Question | Qualifying third reads under the strict check | Where they came from |
| --- | --- | --- |
| [31208](DOCUMENTS.md#question-31208) | V027 and V067 | Initial ranks 3 and 4 |
| [35474](DOCUMENTS.md#question-35474) | V113 | Ordinary fourth page only |
| [12018](DOCUMENTS.md#question-12018) | V130 | Initial rank 30 |

This is a cross-tabulation of the preceding table. No one policy
found all three. The union spends more than one third read per task.

## Six more reads across twenty questions

The [allocation](ALLOCATION.md) used StopPick's proposed third project.
It measures a **first Direct** over the two initial reads. One isolated
forecast per question provided two marks and two integer probabilities.
All 20 responses were valid. The rules spent six slots across this
pool, splitting cutoff ties uniformly in expectation.

- **Joint** ranks the chance that both initial reads fall short and the
  proposed third qualifies.
- **Gap** ranks just the chance that both initial reads fall short.
- **Binary** puts all 16 questions without an initial positive mark
  first. **Uniform** uses no forecast.
- With foreknowledge, one can spend up to six reads on actual gains.
  This row uses the grades and is only a ceiling.

| Rule | Gains A | Gains B | Joint minus rule A | Joint minus rule B |
| --- | --- | --- | --- | --- |
| Joint | 5 | 5 | – | – |
| Gap | 24/11 | 24/11 | 31/11 | 31/11 |
| Binary | 9/4 to 21/8 | 9/4 to 21/8 | 19/8 to 11/4 | 19/8 to 11/4 |
| Uniform | 9/5 to 21/10 | 9/5 to 21/10 | 29/10 to 16/5 | 29/10 to 16/5 |
| With foreknowledge | 6 | 6 | – | – |

Here are all possible gains. The final four columns are probabilities
of receiving the third read. Eleven Gap predictions tied at 100%.
Four of these eleven were gains. The fifth Joint success was 31208.
The remaining Joint selection was [85153](DOCUMENTS.md#question-85153)
at 66%, one point above 20120. V118 showed HTML conversion after
installation. It did not demonstrate the required standalone use.

| Question | Direct gain A | Direct gain B | Initial operation A / B | Gap / Joint (%) | Joint | Gap | Binary | Uniform |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 84469 | 1 | 1 | no / no | 100 / 83 | 1 | 6/11 | 3/8 | 3/10 |
| 31208 | 1 | 1 | yes / yes | 99 / 90 | 1 | 0 | 3/8 | 3/10 |
| 23549 | 0 to 1 | 0 to 1 | yes / yes | 73 / 44 | 0 | 0 | 3/8 | 3/10 |
| 28306 | 1 | 1 | yes / yes | 80 / 30 | 0 | 0 | 3/8 | 3/10 |
| 56703 | 1 | 1 | no / no | 100 / 88 | 1 | 6/11 | 3/8 | 3/10 |
| 32019 | 1 | 1 | yes / yes | 100 / 83 | 1 | 6/11 | 3/8 | 3/10 |
| 12018 | 1 | 1 | yes / yes | 100 / 93 | 1 | 6/11 | 3/8 | 3/10 |

The [audit](AUDIT.md) leaves Joint at five when removing only V003
and at three when withholding all four disputed credits. Corresponding
Gap expectations are 24/11 and 12/11. These are scores on the same
questions and predictions, with the same tie weights.

The 20 packets for predicting contained **251,162 bytes**, including
226,785 bytes of the 38 available initial excerpts. Joint's six
selected third excerpts added 26,138 bytes. Reading all twenty third
choices would add 78,177 bytes, with two failures. The difference
of 52,039 bytes concerns third excerpts alone. The original reads,
metadata selection, context reuse, forecast overhead and tool costs
matter separately. The study did not measure billed tokens.
The [metadata comparison](METADATA.md) was planned after this result.

## Lists and assessments

Bytes here count menu packets before deduplication across policies.
The last two columns count third choices already on the initial pages
and the subset ranked below 15. The [grouping replay](GROUPING.md)
holds those choices fixed when changing the number of calls.
The [Standard comparison](STANDARD.md) makes a fresh choice when
that single call would show a shorter list.

| Policy | Menus | Rows | Bytes | Third from first three pages | Outside first 15 on those pages |
| --- | --- | --- | --- | --- | --- |
| Stop | 0 | 0 | 0 | 20 | 0 |
| Ordinary | 0 | 0 | 0 | 0 | 0 |
| Workflow | 0 | 0 | 0 | 1 | 0 |
| README | 0 | 0 | 0 | 0 | 0 |
| StopPick | 20 | 426 | 83,016 | 20 | 7 |
| OrdinaryPick | 20 | 584 | 109,449 | 15 | 5 |
| WorkflowPick | 20 | 577 | 109,401 | 16 | 6 |
| READMEPick | 20 | 624 | 114,968 | 19 | 7 |

These counts cross-tabulate **document** grades. A and B saw the
same numbered excerpts in separate contexts. They disagreed on
V081, V083 and V086. They agreed on all 27 Direct labels. Agreement
does not rule out shared errors. The unavailable excerpts were V014
and V053 on 85063, V048 on 61360, V049 on 20120, and V056 and V093 on
23549. The [line references](DOCUMENTS.md) retain both passes.

| A / B | direct | operation | blocked | unshown | unavailable |
| --- | --- | --- | --- | --- | --- |
| direct | 27 | 0 | 0 | 0 | 0 |
| operation | 0 | 21 | 0 | 0 | 0 |
| blocked | 0 | 0 | 4 | 0 | 0 |
| unshown | 0 | 3 | 0 | 81 | 0 |
| unavailable | 0 | 0 | 0 | 0 | 6 |

## Sample and timing

This is an exploratory comparison on Software Recommendations Stack
Exchange questions with an accepted answer. We screened only the
prompts. Of 3,059 distinct question IDs across 83 archived pages,
63 overlapped the original 100, 100 overlapped the shortlist study
and 124 overlapped the later blind pool. Of 2,772 others, 716 matched
the wording filter and 624 remained after the topic filter. We used
Python 3.15.2 and seed 19 to shuffle the sorted IDs. We checked the
screen against the prompts before generating queries, dropping three
provisional inclusions and admitting one previously excluded prompt.
The twentieth inclusion was at position 66. We also saw position 67.
No task was replaced after the [cards](queries.json) were frozen.

We collected the data on an Apple M3 Pro running macOS 26.1 with Node
25.2.1. The [plan](PLAN.md) and task cards were committed at `b2cf60f`.
Their concatenated bytes had SHA-256
`14296ae3b18cbf61b14bc692effbb7361ef71d28ae5afbbc9efac38802c71eb6`.
Times are UTC on 2026-12-27.

- 02:11:51 to 02:25:17. Anonymous GitHub repository searches used the
  [shortlist collector](../../shortlist/collect.mjs). All 117 requests
  returned HTTP 200. Four pages were empty. We recorded 975 positions
  and 938 distinct repository names. The shortest gap after a
  completed request was 6.3 seconds. On 28306, 37339 and 12018 the
  Ordinary and Workflow queries were identical, so 120 logical slots
  used 117 requests. We shared those responses and kept their ties.
- 02:22:20. The [allocation check](ALLOCATION.md) was recorded at
  `bb13bed` during search collection, before opening candidate lists.
- 02:25:19 to 02:27:11. We froze the shuffled menus and then the
  choices. Each menu contained the card and numbered rows with name,
  up to 160 description characters and up to five topics. We used
  Python seed 20 plus the zero-based question index for the shuffle.
  All 80 logical choices were valid. Sharing identical menus left
  76 distinct decisions, 2,120 rows and 399,939 UTF-8 bytes of packets,
  including the cards and excluding the common instructions.
- 02:27:15. Document collection began at `bb13bed`. The eight
  policies each used three reading slots on every question. The
  480 slots reduced to 142 distinct question–project pairs, each with
  a different project. Forty were initial reads and 102 were third
  choices. One Workflow page had no unread candidate. It used the
  fallback to Stop.
- 03:04:16 to 03:06:00. We recorded the separate [Standard check](STANDARD-PLAN.md)
  at `827b5ef` and froze its choices after seeing the lists and
  aggregate HTTP counts. Its seven additional pairs are reported
  [separately](STANDARD.md).
- 06:28:31. The main collection finished after 284 anonymous HTTP
  requests, 142 successful revision lookups and 142 pinned README
  requests. The latter returned 136 texts and six HTTP 404 responses.
  The first 16,384 bytes per read yielded 882,792 decoded UTF-8 bytes
  with 21 truncations. Four waits for quota were included. No retry
  or replacement was made.
- 06:31:50. We froze the forecasts. A local input check had initially
  failed before writing packets because the manifest mixed relative
  and absolute paths. We checked all hashes and normalized the paths
  for comparison without changing the inputs.
- 06:36:17 and 06:40:53. We froze A then B before joining assessments
  to choices. Each pass used 14 fresh contexts on the same seed-21
  order, at most 12 documents per batch. Readers saw a task card and
  numbered lines. They had no search or policy labels, ranking, choice,
  forecast or other assessment. The text could reveal project identity.
  Two earlier calibration contexts each classified four synthetic
  examples as specified, including a direct route and a near miss.
- 06:43:21. After reviewing the positive citations we recorded the
  [audit scenarios](AUDIT.md) before computing their effects.

Query writers, metadata choosers, forecasters and assessors used
separate Codex contexts from the same model family. The exact serving
snapshot, sampling parameters, training data, billed tokens and
system overhead are unknown. Both fourth-query writers saw the same
explicit criteria. Ordinary was the extra query the writer would try
next. These are particular outputs under short-query instructions.
No end-to-end comparison with an unrestricted coding agent was run.

## Offline records

Run the [offline commands](../README.md#reproduce-the-scores-offline).
The [input](outcomes.json) contains ordered candidate tuples,
selections, grades in A then B order and forecasts in the order
`[two marks, gap percent, joint percent]`. Names in keys are lowercase.
The [task file](queries.json) and [hashes](SEALS.sha256) fix the input.
The compact records permit rescoring. Repeating the searches, prompts
and judgments or reconstructing packet lengths needs information
outside the replay. We did not execute the projects, verify full
requirements or ask developers to evaluate alternatives.
