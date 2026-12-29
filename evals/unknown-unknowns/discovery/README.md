# When should ARIQ keep looking?

**Nonempty results can hide a recoverable miss.** On 58 new questions
all three ordinary GitHub queries returned candidates. They missed
the repository linked by the accepted answer on 48 questions. Trying
all seven remaining searches recovered ten of those links. Where all
30 positions were filled, eight of 42 misses were recoverable.
The counts apply to one set of queries and rankings.

**Keep the current defaults.** None of the evidence below justifies
automatically spending another request or asking a model to choose
queries. This is an exploratory study for
[issue 1](https://github.com/handsomepidian9527/ariq/issues/1).
It changes no runtime, skill or search budget.

[Plan](PLAN.md) · [Search results](RESULTS.md) ·
[Documentation checks](READING-RESULTS.md) ·
[Third reads](CONTINUE-RESULTS.md) ·
[Fourth-query control](TERMS-RESULTS.md) · [Fresh requests](live/RESULTS.md) ·
[Naming controls](naming/RESULTS.md) · [Ten new reading tasks](third/RESULTS.md) ·
[Twenty workflows](workflow/RESULTS.md) · [Citation audit](workflow/AUDIT.md) ·
[One sentence on 24 new questions](note/RESULTS.md) · [Four source checks](note/TRACE.md) ·
[All 15 candidates on four unresolved questions](census/RESULTS.md) ·
[One extra instruction on another 24 questions](combination/RESULTS.md) ·
[Four matching picks](combination/agreement/RESULTS.md) ·
[Evidence gaps](gaps/README.md) · [13 requests](gaps/intake/README.md) ·
[Source choice](gaps/routing/README.md) ·
[Input hashes](SEALS.sha256)

## A miss and a useful next search are different predictions

A1 through A5 use short public queries. R1 through R5 repeat those
terms with README text included. In the [original 100](HISTORY.md),
switching A1 A2 A3 to R1 R2 R3 added 14 links and lost five. All 21
pages responsible for those 14 recoveries had a nonempty ordinary
counterpart. Retrying only empty queries added 233 names but no link.
Four of the 14 questions did have a different empty query. These
observations informed the new test.

The new comparison allocated 19 extra R2 requests across the 58
eligible questions. It gave priority to tasks whose ordinary results
overlapped least. The [allocation](RESULTS.md#which-questions-get-one-more-r2-search)
recovered **0.59 links in expectation** over ties. Uniform allocation
recovered **0.66**. Thirty-two questions tied for first. The rule
missed the only R2 recovery that would enter the top 15.

Only two targets were recoverable via R2. Even perfect allocation
would beat uniform by at most 1.35 links, below the planned two.
The rule did not advance. There is too little information to judge
whether a better predictor could help elsewhere. In the
[diagnostic](RESULTS.md#ranking-a-miss-and-ranking-a-recovery),
the distinct-name fraction ranked missing targets with AUC 0.72
but ranked recoveries among those misses with AUC 0.38. The model's
recovery score added 0.50 expected links under the same budget.

[Replaying the actual exploration service](RESULTS.md#exploration-receipt-replay)
with a simulated host gave an especially clear failure of discrimination.
At the third search, every session reported `newInformationGained`.
Only two of the 48 outstanding misses were recovered on R2. The
flag correctly tracked new leads under this encoding. It offered no
variation for allocating the next call. There were no upgrades or
source inspections in this replay.

## What the search budget bought

On the [59 complete questions](RESULTS.md#exposure-by-budget), three
fixed searches A1 R2 R3 put 14 linked repositories in the first 15.
Three ordinary queries put nine there. Seven entered and two left.
The measured top-15 rate for a local Qwen3-0.6B selector was 14.07%,
against 23.73% for the fixed mix. The question-level difference was
−9.66 percentage points with a descriptive paired 95% bootstrap
interval of −16.78 to −3.56. The fixed order took no model calls.

The model selected among ten prepared searches. Ten fresh starts
taking one action each used only 3.92 distinct keys per question on
average. They exposed a target on 11 of 59 questions. Ten steps
without replacement covered every key and exposed 20. The 39 other
targets were outside all recorded pages. More permutations of this
menu cannot expose those targets. Each question has just one historical
target. This design cannot tell us whether a search that already hit
it missed a better solution.

For example, only R3 returned the linked project for the Go database
question (83663). The selector found it in 1, 5, 7 and 10 of ten
trajectories at depths 1, 3, 5 and 10. A uniformly shuffled menu would
expose it with probability 10%, 30%, 50% and 100% respectively.
See the per-question `cases` in the [depth replay](depth.mjs).

The [live control](live/RESULTS.md) made 264 requests on four other
questions. Only one target appeared. On that question the selector
found it in 0, 1, 2 and 3 of three fresh runs per budget. The fixed mix
found it all three times at budget three. Ten first actions sampled only
three different keys and missed both versions of `css print pdf`, where
the target ranked first. The three rounds may have shared a cache or
index. They do not add twelve independent questions to the main sample.

## Can the model name what it sees?

In [free responses](naming/RESULTS.md), Qwen3-0.6B produced no exact
historical matches from titles, from titles plus the first 15 names,
or from those names alone. Choosing the first name would match on
four of the 59 questions, one after removing the three slug cases.

The model also failed all ten attempts to copy a supplied identifier.
After changing the format instruction it abstained on every copy
attempt. We cannot use the zeros to estimate how many solutions
the model knew. A list can contain an answer while the response
still fails to name it.

## What two inspections can change

[Eight checks](READING-RESULTS.md) required an operation and a
constraint in the same pinned README excerpt. The ordinary strategy
met both requirements on three tasks. The mixed strategy did so on
two. Just one of the four qualifying projects was a historical link.

- On [25381](READING-RESULTS.md#question-25381), ten searches missed
  the linked repository. The second ordinary read described a tmux
  memory display that refreshes periodically. Replacing that read with
  a new project from a fourth search lost the only qualifying excerpt.
- On [83663](READING-RESULTS.md#question-83663), the mixed list showed
  the accepted repository in position 12. Two reads still gave no
  evidence of executing MySQL syntax on in-memory tables from Go.
- On [69967](READING-RESULTS.md#question-69967), neither shortlist
  showed the accepted link. Both read a different project whose
  transformer derives a runtime validator from a TypeScript type.

## Where should the third read go?

In the [follow-up](CONTINUE-RESULTS.md), a reader with no grades or
answer key identified the same three supported tasks and five gaps.
No additional task met both requirements by reading the third ordinary
name or by using R3. Even the best pair of R3 requests gained nothing.
The allocation comparison has no positive outcomes to rank.

A new query targeting the missing requirement added one documented
match over the first two reads. A second case remains unresolved
after a failed revision lookup. Under the same four searches and
three reads per task, the previously planned A4 query added none.

On [the color extraction question](TERMS-RESULTS.md#four-ways-to-search-for-a-desktop-palette-tool),
`desktop palette extractor` ranked PaletteMaker first. The project
had three stars and appeared on none of the ten earlier pages.
Dropping `desktop` or switching `extractor` to `generator` put it
outside the first ten. Two details limit what this example tells us.

- An independent writer given only the requirements and planned
  queries chose the **same words**. Across the eight questions the
  writers tied on first qualifying documents even though their terms
  differed on six tasks. This example needs no feedback to explain
  how those words could be chosen.
- The project ranked **sixth after merging**. Reading the first new
  page result brought it into view. Taking the next unread project
  on the merged list would have returned the original third choice
  on all five gaps. The desktop app documents an adjustable limit,
  up to 48 colors. The [source check](TERMS-RESULTS.md#selected-source-check-outside-scoring)
  leaves Windows 10 operation and full task fit unverified.

Reserving a read for the last page can also cost a match. On the
[58-question name replay](TERMS-RESULTS.md#historical-names-under-the-same-reading-budget)
reading the third ordinary result added two historical links. Spending
another search on R3 and taking its first unread result added two
**different** links. This is a post hoc comparison on exposed tasks.

## Another project or a first solution?

On [ten more questions](third/PLAN.md), a writer proposed an ordinary
fourth query. A second writer was asked to include a constraint that
could rule out a plausible tool. Both wrote before any searches. Each
four-query policy had three reading slots. Simply reading the original
third name saved a search.

**The first two reads already covered all four confirmed tasks.**
On the same constraint queries, reading from the new page first changed
the third project seven times. It made no difference to first support
on any task compared with reading from the merged list. Against the
cheaper policy the net was −1 to 0, with one missing README on an
unresolved task. In the [allocation check](third/RESULTS.md#spending-three-extra-searches)
a reader recognized initial support or its absence on 9/10 tasks, yet
none of 120 ways to spend three searches could add a first match.

The [post hoc comparison](third/RESULTS.md#other-qualifying-projects)
shows what this measure misses. Two qualifying projects we read were
absent from the initial pages. Both ranked first on their own fourth
page and fourth after merging. The constraint query found a drag-and-drop
SVG viewer where the earlier example required embedding a library.
The ordinary query found a client with developer-defined REST routes
where the earlier example targeted one CRM. Each query style supplied
one such example. Unread results could offer similar workflows.

## Which read can remove a step?

On [20 new questions](workflow/PLAN.md), we specified one piece of
work the asker wanted to avoid before writing any queries. A Direct
route needed positive evidence for skipping it. The first two reads
established the broader operation on 11 questions in the first
assessment and 12 in the second. Only four already had a Direct route.

**An instruction to search for a mechanism that skips the step did
not beat an ordinary fourth query.** Both writers saw the same
criteria. With four searches and three ranked reads each, the
[prompt comparison](workflow/RESULTS.md#paired-comparisons) had no
certain gains, two losses and two unresolved cases. The net was −3
to −1 questions across possible outcomes for the missing reads.
In a [separate check](workflow/AUDIT.md#journal-abstracts) withholding
credit for one abstract feed the range was −2 to 0. The writers
worked in separate sessions. These results compare the
particular queries they produced.

The [cases where the operation was already supported](workflow/RESULTS.md#when-an-operation-was-already-supported)
show three different reasons to keep looking even under a stricter
[citation check](workflow/AUDIT.md).

- The third ranked project already described processing a
  [batch of URLs](workflow/DOCUMENTS.md#question-31208).
- A [Java example](workflow/DOCUMENTS.md#question-12018) at rank 30
  showed filters and pagination without editing SQL. It uses
  [Spring Data JPA](https://github.com/maninasrollahi/spring-pagination-dynamic-filter/blob/035f23025d0f967fdb061e190dafa2c6f17d8da7/README.md#L1-L13).
  Preserving the asker's existing optimized JDBC queries with multiple
  joins was outside the test.
- The ordinary fourth page found a [Windows viewer](workflow/DOCUMENTS.md#question-35474)
  that uses the PNG alpha channel over the desktop. The viewer was
  absent from the first three pages. Given all four pages of
  metadata, the chooser passed it over.

No single policy found all three. These are documented ways to avoid
a step. The original projects might also work. Their excerpts did
not demonstrate the shortcut. A [separate source check](workflow/TRACE.md)
followed one implementation per question at its recorded revision,
including the rank-four URL converter. The PNG viewer needs a
restart after enabling the transparent work area.

**Choosing what to read mattered on this sample.** Keeping three
searches and three reads, choosing from all unread names, descriptions
and topics gained four certain Direct routes over taking rank three
in both passes. Both counted the same four-player USB quiz as
support for two sets of buzzers. Withholding that shared error left
three certain gains. Withholding three borderline examples as well
left one, the Java example. This comparison charges an additional
judgment per task. A [single Standard call](workflow/GROUPING.md)
showed only 13 of the 20 full-menu choices.

**Seven hidden projects did not mean seven lost solutions.** When
readers [chose from the displayed list](workflow/STANDARD.md),
they saw 236 unread entries instead of 426. The original grades
gave eight Direct routes compared with ten from the full menu.
Removing the USB error left a difference of one. Under the strict
check both lists gave seven. The short list lost the Java example
at rank 30 but gained a Linux code editor at rank ten with explicit
directory support. The full chooser picked a Markdown editor there.
New readers made the choices on changed lists, so the two cases
do not isolate an effect of list length.

**Allocate six reads across all twenty questions.** The
[first-gain forecast](workflow/RESULTS.md#six-more-reads-across-twenty-questions)
gained five Direct routes. Ranking just the chance that a route was
missing gained 2.18 in expectation. Eleven forecasts tied for first.
A [later control](workflow/METADATA.md) using just the task and the
proposed project's metadata gained three. The strict audit left
both the first-gain and metadata rankings with the same three gains.
Prioritizing tasks with no previous positive mark and then sorting
by metadata recovered all five original gains, plus one unresolved
case. It retained all three strict gains. This required **both** sets
of forecasts, totaling 269,413 input bytes. The original forecasts
alone took 251,162 bytes, including the initial excerpts again. All
twenty proposed third excerpts totaled 78,177 bytes. This provides
no evidence of net token savings.

## Can the first reader help choose the third document?

**The extra sentence fell short of the two-question threshold.**
On [24 new questions](note/RESULTS.md) we fixed the three searches,
first two reads and visible menu. The Plain chooser saw the task,
names, descriptions and topics. Note also saw one sentence describing
what the first reader had found or still needed. Each made two
separate choices per available slot. Averaged within each question,
Note gained **1.5** more documented routes than Plain in both grading
passes. The two methods selected the same projects with the same
frequencies on 17 of 23 menus. One question had no third project.

On the [18 questions with three nonempty pages](note/RESULTS.md#when-all-three-searches-returned-candidates),
reading rank three added zero routes. Plain added three and Note
added 4.5. All of this evidence was already in the displayed list.
The six questions with an empty page contributed nothing to the
paired difference. This comparison measures which document to read
after a search. It cannot estimate the value of a new query.

**Only half a gain came after the basic operation was established.**
Five questions had that support without a Direct route or a missing
initial document. Plain gained one and Note gained 1.5. In
[asset entry](note/DOCUMENTS.md#question-70273), one Note draw found
an explicit way to enter a tagged asset. Both Plain draws picked a
project whose entire README is 211 bytes. Its [backend](note/TRACE.md#entering-individual-assets)
also accepts individual assets without requiring a product reference.
The other gain, [a graph query](note/DOCUMENTS.md#question-30918),
was the first evidence of the requested operation. Both Note draws
picked a browser client that shows property filters on outgoing
edges. The Plain choice also has [code for matching edges](note/TRACE.md#filtering-a-directed-graph-in-browser-javascript).
We did not run these projects. Better documentation can change this
score even when a competing project has a suitable implementation.

**A forecast about a document can spend reads on solved questions.**
When allocating [seven reads across 23 questions](note/RESULTS.md#seven-reads-across-23-questions),
the most confident Note choices spent five reads on questions already
marked as solved in each draw. Prioritizing questions without that
mark first increased the mean gains from two to 3.5. Plain gained
two under either rule. This secondary result depends on the same
two projects as the primary difference. The sentence and label
added 4,553 bytes per set of choices. Producing those notes and
marks required 23 judgments over 296,986 input bytes. We have no
measurement of net token savings or decision changes.

The [citation checks](note/RESULTS.md#checking-the-citations) show
how much depends on allowing a batch of caption variants to stand
for repeated text within one video. Withholding Direct credit only
for `overlay-text-video-editor` leaves one extra gain. There is
little support here for adding a mandatory reader.

## Was the alternative on the list?

**The Java question had three more chances inside the first 15.**
The [earlier comparison](workflow/STANDARD.md) found a documented
route at rank 30 and lost it when the reader saw only the first 15.
That left two explanations open. A longer list might be necessary,
or a different choice within the short list might suffice.

We [checked all 60 positions](census/RESULTS.md) on four selected
questions from the twenty workflows. Each had evidence for the
operation. Neither rank three nor the earlier choice from the
displayed names showed how to skip the work. On the Java question,
both new passes and a line check found [examples at 9, 12 and 13](census/RESULTS.md#java-filtering-and-pagination).
At nine a single request specifies a year filter and a page size.
All three projects appeared on the original menu. Two came from
the pagination query and one from the query builder search.
The later README capture leaves their earlier text unverified.

On the form question all 15 excerpts were available. None showed
an export of the edited HTML fields and settings. Reordering those
same excerpts could not supply that evidence under this rubric.
One unreadable project each left the quiz and PNG questions open.
These cases distinguish a missed choice from a shortfall in the
available documentation. They cannot estimate the frequency of
either failure. The hindsight ceiling uses every candidate's
grade. The chooser could see only metadata before spending the last read.

## Does naming the combination help on new questions?

**No extra first solutions on [24 new questions](combination/RESULTS.md).**
The control already asked for one route that met all the conditions.
We added a sentence asking the reader to split the route into
capabilities and look for clues to the entire combination. In the
[Java pilot](combination/PILOT.md), the old reader chose rank seven
on all 13 rotations. With the sentence it chose a qualifying project
on seven rotations. We knew the grades when we devised the prompt.
This was one selected question with a different base instruction.

On the new questions, 19 of 24 menus gave identical choice counts.
The other five could have yielded at most three additional first
solutions. Two already had a solution in the first two reads.
On the remaining three, each switch involved just one of two draws.
At that point even three perfect switches could only add 1.5
solutions, below the two required to continue. In both passes every
question tied, including the 20 with three nonempty search pages.

The [download question](combination/DOCUMENTS.md#resuming-a-download-on-linux)
shows why it matters what we count. The new prompt picked a second
documented way to resume a transfer. The first read had already
established one. Crediting another qualifying document would reward
a switch that left the number of solved problems unchanged. Whether
the alternative would change a developer's choice is still unknown.

This result gives no reason to add the sentence to the default
workflow. It leaves open how much the reader could improve with
different evidence. The comparison skipped any document that could
not affect the paired difference. It cannot tell us how often both
readers missed another project on the menu.

## Does agreement predict a complete answer?

**Treat agreement as a reading preference.** On [16 questions](combination/agreement/RESULTS.md)
all four draws chose the same third project. For the 15 readable
choices the mean forecast was 69%. Five excerpts qualified in
one pass and four in the other. Predicting 50% every time gave
lower squared error in both passes, even after dropping any one
question. We did not measure how disagreement would compare.

The [folder merge](https://github.com/leonsilicon/dirs-merge/blob/a4f546e9740c0c334d057efbcbc4c9253201a026/readme.md#L1)
choice averaged 70%. Its entire README was a heading. The Finder
task had three full pages. Only the third returned Flipic, which
documented browsing from one opened image. This was the only
first gain both passes confirmed. Three other qualifying choices
repeated earlier successes.

On seven unresolved questions each method got two more requests
per question. Continuing by rank added no solutions. Choosing
another project found Cimian's central update policy. Looking
inside a project found how Labelme reads vertices from JSON.
**Requiring explicit evidence of offline Windows use leaves
zero supported gains for looking inside.** The example leaves
that condition open. Neither choice warrants automation here.

## What was measured

- **Exposure.** For one question and one search budget, count how often
  the linked repository appeared in any returned page. Average the ten
  trajectories within a question first. This is conditional on a fixed
  menu of queries and a captured set of rankings. The [live control](live/PLAN.md)
  makes fresh requests on a separate set of questions.
- **Visibility.** At three searches, apply ARIQ's standard merge and
  ask whether that name survives in the first 15. A fourth page can
  add a match to the union while pushing another match off the list.
- **Evidence.** In [eight selected cases](READING.md) and
  [ten more](third/DOCUMENTS.md), one pinned README excerpt must show
  an operation and a required constraint. Any qualifying project counts.
  In the [twenty workflows](workflow/DOCUMENTS.md), the additional
  requirement is a documented way to avoid the specified work.
- **Decision.** Whether a developer knew an approach, expected it or
  changed their plan remains unmeasured. A search trace alone cannot
  answer these questions.

[Retrievability](https://www.dcs.gla.ac.uk/~leif/papers/azzopardi2008retrievability.pdf)
motivates varying the query and rank cutoff. For allocation, the
question is how much the next request adds at a fixed cost. This is
related to [budget-aware retrieval](https://arxiv.org/abs/2607.24010)
with a different outcome, exposure of a particular repository.
[SearchHorizonBench](https://arxiv.org/abs/2610.34714) also separates
answer quality from the value of continuing. Its
[policy evaluation](https://github.com/EthanNing/SearchHorizonBench/blob/5d340bf26412f545d5fc472bcfc3924bce4702bd/scripts/score_search_policy.py#L62-L74)
accounts for prediction cost. Here we observe a fixed next document
and measure input lengths separately.
The [confidence check](CONFIDENCE.md) asks about two retrieval events.
It does not test whether a model [knows its own answers](https://www.anthropic.com/research/language-models-mostly-know-what-they-know)
or whether a developer [found something unexpected](https://will-qianzhao.github.io/pubs/kotkov2018sac.pdf).

## Reproduce the scores offline

Run from the repository root with Node 22.22 or 24. The scorers need no GitHub
access, model weights or API keys. The tests use the project dependencies
and Python 3.13.

```sh
d=evals/unknown-unknowns/discovery
(cd "$d" && shasum -a 256 -c SEALS.sha256)
(cd "$d/naming" && shasum -a 256 -c SEALS.sha256)
(cd "$d/third" && shasum -a 256 -c SEALS.sha256)
(cd "$d/workflow" && shasum -a 256 -c SEALS.sha256)
(cd "$d/note" && shasum -a 256 -c SEALS.sha256)
(cd "$d/census" && shasum -a 256 -c SEALS.sha256)
(cd "$d/combination" && shasum -a 256 -c SEALS.sha256)
(cd "$d/combination/agreement" && shasum -a 256 -c SEALS.sha256)
for script in replay next receipts confidence depth reading continue terms live/score naming/replay third/replay; do
  node --experimental-transform-types "$d/$script.mjs"
done
node --experimental-transform-types "$d/workflow/grouping.mjs"
for script in replay allocation metadata standard; do
  node --experimental-transform-types "$d/workflow/$script.mjs"
  node --experimental-transform-types "$d/workflow/$script.mjs" --second
done
node --experimental-transform-types "$d/note/replay.mjs"
node --experimental-transform-types "$d/note/replay.mjs" --second
node --experimental-transform-types "$d/census/replay.mjs"
node --experimental-transform-types "$d/combination/replay.mjs"
node --experimental-transform-types "$d/combination/agreement/replay.mjs"
npm test -- test/evals/discovery
python3 -B "$d/test_model.py"
python3 -B "$d/naming/test_naming.py"
```

The [retrospective](HISTORY.md) uses the older checked-in archives.
The new [queries](queries.json) and [answers](answers.json) share sample order.
Use the IDs in `https://softwarerecs.stackexchange.com/q/ID` for questions
and `https://softwarerecs.stackexchange.com/a/ID` for answers.
The three numbered page files follow the [shortlist format](../shortlist/README.md#reproduce-without-network-access).
They retain the fields needed to replay ranking, omitting free text.
The [order file](orders.json) records ten trajectories per complete question.
Each two-character pair is a page key. `first` takes the first displayed
option at every step. `choices` records zero-based sampled positions.
The [predictions](predictions.json) are signed logit differences and input
lengths. The [grades](grades.json) are keyed by question and repository.
The [continuation file](continuations.json) lists questions in the reader's
priority order. Each record gives the chosen read or null, a proposed
query and the two fresh name lists or failure statuses. The accompanying
grades cover only newly read pairs. The [terms file](terms.json) uses
the same compact tuples as the original pages. Each question uses a
new query in `before` and the earlier reader's query from the continuation
file. They share one page when the query strings match. The [live
runs](live/pages.json) use newly collected pages on separate questions.
The [naming records](naming/RESULTS.md#capture-and-replay) store response
statuses and hashed paths. The [ten-task replay](third/outcomes.json)
uses the [requirements and queries](third/queries.json), public ranking
tuples, the reader's priorities and one grade per task and project.
The [workflow records](workflow/RESULTS.md#offline-records) use
two grades per pair. The [audit recipe](workflow/AUDIT.md#replay)
recomputes both sensitivity checks in memory.
The [note replay](note/RESULTS.md#reproduce-the-scores-offline) adds
paired draws on the same menus and a separate citation check.
The [four-list replay](census/RESULTS.md#offline-replay) rebuilds
the earlier choices and checks the remaining displayed projects.
The [combination replay](combination/RESULTS.md#offline-replay)
checks a paired comparison using only documents that could affect it.
None of these scores re-runs a search or asks a model to answer the post.

## Optional collection

The collector sends the public queries for the 60-question study to
GitHub. The second command exports the saved responses. Use one writer,
a fresh journal directory and an empty output directory outside the
checkout. Set `journal` and `out` to these paths first. A restart
against the same journal attempts only unsent slots. A started request
remains spent. No results are replaced.

```sh
node --experimental-transform-types "$d/collect.mjs" "$journal"
node --experimental-transform-types "$d/snapshot.mjs" "$journal" "$out"
```

Live results can change. Use an isolated copy of the study and generate
new decisions and grades for any changed inputs. The optional
[selector](model.py) expects a local MLX model directory, an unused
output path for traces and `HF_HUB_OFFLINE=1`. See the recorded
[environment](RESULTS.md#inputs-and-timing) for versions. Supply a JSON
array of objects with zero-based
`index` in the frozen task list, question `id`, public `title`,
five `queries`, and `pages` mapping the ten keys to ranked names
in recorded case. Omit incomplete blocks and all answer labels.
[Compaction](compact.py) checks retained choices against their logits
and seed streams. Exact regeneration needs the original titles, runtime
and private traces. They are outside this repository.

```sh
HF_HUB_OFFLINE=1 python3 -B "$d/model.py" "$model" "$inputs" "$traces"
python3 -B "$d/compact.py" "$out" "$inputs" "$traces"
```
