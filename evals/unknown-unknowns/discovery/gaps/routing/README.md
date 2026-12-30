# After naming a gap, which source should a reader open?

**The extra instruction matched reading the README on the ten checks
that earlier readers wanted to verify.** Both resolved three. Ordinary
source choice resolved two. The difference was one decision about
backups on several computers. None of the offered code files could
resolve an additional nominated check beyond the README.

[All 62 checks](TRIALS.md) · [Original scores](RESULTS.md) ·
[Post-hoc checks](SENSITIVITY.md) · [Reproduce offline](REPLAY.md) ·
[Plan](PLAN.md) · [Final answers](answers.jsonl)

The [matched comparisons](#when-does-the-named-check-require-a-different-source)
show how often these questions can test whether a different check needs a different source.

In a [separate execution on T13](paging/README.md), the reader
noticed the pagination example used a different database. A new
MySQL caller returned the requested page with limit and offset,
and raised a syntax error with offset alone.

For a later question about [meeting all requirements](#when-would-a-read-settle-the-whole-request),
I reconstructed the original requests after the two comparisons.

This is a follow-up to [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
and [issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
Given a named condition, a reader could finish the README, open one
preselected source or test file, ask the requester, or stop.
The cue asked readers to distinguish product documentation, implementation
details and requester facts, then identify the most useful source.
The original question, condition, excerpts, file path
and menu order stayed the same.

| Policy | Nominated checks | Mean over 8 questions | Other open checks | Mean over 8 questions |
| --- | ---: | ---: | ---: | ---: |
| Always README | 3/10 | 25.0% | 5/36 | 26.0% |
| Always code | 1/10 | 6.3% | 6/36 | 18.2% |
| Path and requester words | 1/10 | 6.3% | 7/36 | 30.6% |
| Direct choice | 2/10 | 18.8% | 9/36 | 34.8% |
| Choice with cue | 3/10 | 25.0% | 9/36 | 34.8% |

Within each panel, average the fraction resolved on each question.
The two panels share questions. They come from the [same 13 requests](../intake/README.md).
The first panel deduplicates earlier nominations that the reference
classified as open. The second contains the other open conditions.
Each hit requires the right source, a supporting reading and the
required citations. All observed resolutions here supported a capability.

## What limited the next read?

**Source availability.** Of 46 open product checks, the reference found
evidence for nine in the remaining README lines and seven in code, with
three overlaps. That leaves 33 without a documented resolution on either
offered source. Other paths, windows or an actual conversation could change
this. We gave every policy the same paths, chosen by a reader who had
seen filenames and checks. Finding better files is a separate problem.

**Choice.** On [T05](TRIALS.md#t05) the direct prompt chose a job that
uploads a backup under one ID. The cue chose the README. The
[restore procedure](https://github.com/voltpods/windows-agent-for-pbs/blob/5a1045ff48315411b8cd27deaacbc3aef8c925cc/README.md#L162-L163)
shows how the datastore organizes snapshots by computer and time.
This is the only extra nominated hit. Seven of eight questions tied.

**Reading.** On the other 36 conditions both prompts selected a qualifying
source for each of the ten resolvable checks and resolved the same nine. On
[T01](TRIALS.md#t01) the earlier rubric accepted running and building
the web client for self-hosting. The reader wanted deployment instructions.
Either interpretation leaves the prompts tied. On [T08](TRIALS.md#t08)
both selected two readings that disagreed with the rubric. One described
a real temporary lock that reopens after a wrong answer or timeout.
The other inferred that listing three quiz feeds excluded live oral
questions. The rubric requires a moderator-controlled stop and explicit
evidence of incompatibility. These disagreements depend on scope.

**A simpler comparison.** The two extra hits over the path rule were
[MySQL](TRIALS.md#t13) and [incomplete measurements](TRIALS.md#t01).
I examined them before trying two [additional rules](SENSITIVITY.md).
Keeping intact tokens recovered `MySQL`, which the original rule split.
Matching the filename `csv` against the initial README then recovered
the second hit. This gave the same nine hits with one unsupported
judgment versus two for each selector. The revised rule still got
only one of the ten nominations. Neither variant has an independent
test here.

## A missing step in a real batch command

All three [earlier readers](payload/PLAN.md) wanted evidence that
a batch file includes extracted article bodies. Both selectors picked
[the test file](TRIALS.md#t06). Its [batch test](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/tests/test_cli.py#L20-L28)
gives the command an empty URL list and checks that the file exists.
The [reader left the question open](answers.jsonl#L30).

In a **separate, post-hoc check** I traced the command and gave four
fresh readers different excerpts from that same revision.

- Given the [writer](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/newsfetch/cli.py#L132-L146),
  the reader asked whether `Article.to_dict()` retains the body.
- Given the [conversion](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/newsfetch/models/article.py#L141-L148),
  the reader identified the missing construction of a successful output
  record. Its next question was very similar to the one with neither
  block. The explanation distinguished what was already known.
- Given both, the reader cited both steps and explained how an existing
  nonempty body reaches the JSONL file, assuming encoding and I/O succeed.
  The [fetch guard](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/newsfetch/api.py#L99-L108)
  and [result check](https://github.com/santhoshse7en/news-fetch/blob/326f6e2819fedc09c31a009e60f352cc8ac78922/newsfetch/models/result.py#L19-L25)
  also allow a title without text in the stated hypothetical.

[Four responses and the comparison](payload/RESULTS.md) show that
readers can name these missing steps on one example. The complete
reading was shared. Simply adding the unseen block would provide the
same evidence. No reader navigated the repository or executed the CLI.

## When would a read settle the whole request?

**The README covered all three cases where the scored material
could fill every remaining gap.** In a [post-hoc audit](INVENTORY.md)
I held the original supported conditions fixed. T08 already had an
explicit player limit below the requirement. Among the other 12
requests, T05, T07 and T10 had support for every open condition
in the README. No single assigned code file filled a whole inventory.
Combining all the previously credited links added no complete inventory.
This also held when allowing the computer check in T05's code or
dropping the README claim for self-hosting in T01.

Only one of the nine [later answers](INVENTORY.md#later-responses-on-the-three-complete-inventories)
on those three requests said READY, ordinary review on T10.
Both coding passes credited all the newly resolved checks in all nine
answers. The eight OPEN responses challenged a condition that the
reference had treated as settled **before** the extra read.
In seven of those eight both passes already marked that concern
open in the first answer. The passes differed on the eighth.

For example, the [backup reader](../intake/answers.jsonl#L54)
accepted that machines could keep separate snapshots but still
needed to know if the designated server could host the software.
The [shirt reader](../intake/answers.jsonl#L67) accepted the scale but
questioned the result on an existing photo. The readers and the
reference differ on what constitutes sufficient evidence. Choosing
another file for the named gap alone leaves that disagreement out.

Code still mattered for partial answers.
[T13](TRIALS.md#t13) gained MySQL and JDBC evidence from one test
and offset from a different test. Multiple left joins and filters on
multiple date columns stayed open. The union counts only assigned,
scored check and file pairs.
It cannot bound what a fresh reader might infer across files, as
the separate [T06 example](payload/RESULTS.md) illustrates.

Run `node inventory.mjs | diff - INVENTORY.md` here. This audit
reassembles the request, preserving the two original panels and all
their scores. It adds no reader calls or selector comparison. There
are no observed product answers for the ask option. These are selected
requests with an authored reference and repeated readings of the
same evidence. READY is a reader judgment. There is no user outcome.

## When does the named check require a different source?

**Only two pairs have evidence for both checks when the question and
offered code path stay fixed. In each pair one file covers both.**
This limits what the earlier scores can tell us about the value of
naming a gap for source selection.

For example, both selectors chose code for MySQL and the README for
JDBC on [T13](TRIALS.md#t13). Yet the same [test reading](answers.jsonl#L72)
cited the MySQL setup and the JDBC connection. Choosing code twice
would also earn both hits. On [T12](TRIALS.md#t12) the
[README reading](answers.jsonl#L36) covered both the license and
the claimed memory footprint. These are documentary judgments.

I regrouped the 46 initially unverified product checks after seeing
the results. Within the ten nominations no two share both question
and path. The other panel contributes 62 unordered pairs, and two
more cross panels. Of those 64, **62 lack an eligible source for at
least one side**. Both covered pairs have different option orders.
Holding order fixed as well leaves two pairs, neither covered.
Pairs reuse the same 13 questions, file readings and choices.

The [counts](SWITCHES.md) use the original reference and, separately,
the readings that passed the citation rule. For each group I chose
the better of always reading the README and always reading the
assigned code. This hindsight comparison credits the checks each
action covers. Allowing a different action per check adds zero to
the 13 reference opportunities and zero to the 12 cited hits. The
path itself was [chosen with the check in view](PLAN.md#source-budget-and-prior-decisions).
This calculation says nothing about how to select that path, learn
the better action, or predict the outcome of asking the requester.

Grouping by question alone compares **action types**. For example,
both MySQL and offset can use code, but one gets `MySQLTest.java`
and the other gets `LimitAndOffsetTest.java`. The sole pair that
requires different action types under the reference is
[T01](TRIALS.md#t01). Only the README qualified for hosting, and
only code qualified for incomplete measurements. The offered paths
also differed, `App.tsx` and `csv.ts` respectively.
The [README reader](answers.jsonl#L127) wanted deployment
instructions. Requiring a cited hit or dropping hosting support
removes that pair. The table also admits code evidence for
[T05.computers and T08.hold](PLAN.md#reference-and-citation-rule)
one at a time. These variants change availability only.

Equal coverage can hide a different error. On [T08](TRIALS.md#t08)
both selectors picked the [code reading](answers.jsonl#L119) for
stopping additional buzzes and the [README reading](answers.jsonl#L3)
for allowing oral questions. The original rubric marked both
conclusions unsupported. A temporary lock can reopen. Listing three
question sources leaves other modes uncertain. Reading the README
for the lock and the code for oral questions left both checks open.
Accepting a temporary lock would change how we interpret this example.

Run `node --test switches.test.mjs` and
`node switches.mjs | diff - SWITCHES.md` here. This reuses the
[recorded choices and shared readings](REPLAY.md), with no new
model sessions. A stronger comparison would present the same files
in the same order for two checks, with evidence for one only in the
README and for the other only in code.

## What I would keep in ARIQ

Keep source choice with the host. On the 13 settled controls, direct
choice stopped 11 times and the cue stopped ten times. No product
reply was available for [T04's monitor](TRIALS.md#t04), so asking there
remains unobserved. Both selectors asked for the requester's OS on
[T06](TRIALS.md#t06) and language constraints on [T09](TRIALS.md#t09).
On [T12](TRIALS.md#t12) both stopped at Linux. The later clarification
named Debian. The prompt asked for the OS, so Linux is defensible.
[Removing that probe](SENSITIVITY.md) leaves two selected positive
examples. There was no live user study.

This exploratory replay used 124 choices and 50 shared source readings.
All 174 attempts returned usable responses. A fixed rule avoids the
selector calls. The path-selection cost is shared. The [usage table](RESULTS.md#recorded-cost)
includes CLI context. One reading per packet, selected tasks and
judgment calls in the reference limit any estimate of a reliable gain.

For a next test, hold the file budget fixed and give the host several
plausible definitions or callers for a missing step on new projects.
Compare its first choice to following a referenced symbol. Require
the additional lines to settle the exact condition and count unnecessary
reads on complete examples. The evidence here gives no reason to add
a mandatory selector or increase the default budget.
