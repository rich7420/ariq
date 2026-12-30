# Which requirement still lacks evidence?

**Do the two examples work together?** One reader flagged a
[MySQL request with pagination tested on HSQLDB](routing/paging/README.md).
In a small MySQL run, the requested limit and offset worked together.
Omitting the limit exposed a dialect difference.

**Would a different gap require a different file?** In [13 original
requests](routing/README.md#when-does-the-named-check-require-a-different-source),
only two pairs with the same question and offered path had evidence
for both checks. Each pair could use the same source for both.

**Which missing line matters for this input?** In [three libraries](overrides/README.md)
the reader named a missing fact before six reads. With the same
excerpts and different inputs it stopped six times. We explicitly
asked for a status. A hand-written rule that follows each local
branch made the same choices.

**Can a later action change the answer?** A [reader of a PDF
example](reconsider/follow/README.md) saw the configured tap count
and asked whether cropping changed it. It checked the rest of the
layout method. Its answer omitted the newly read lines.

**What can two files add?** On [three disputed projects](reconsider/README.md)
ordinary selection found a cited conflict in a PDF viewer. Selection
with a reminder to reconsider produced no new cited checks. The
omitted Android tag may have settled the platform question earlier.
In a [local job review](batch/records/README.md) the host checked
every available file, even when the question asked
only what the status panel reported.

**Would another answer change the decision?** In a [small executable
test](bindings/README.md), a reader showed that two unknowns could
already rule out the combination. In a [real request](batch/README.md),
the code supported an input mode the instructions appeared to exclude.
The [13-request audit](routing/README.md#when-would-a-read-settle-the-whole-request)
shows where readers disagreed with the original evidence standard.

## Earlier controlled study

**The selector filled 21 of 22 gaps both with and without a prior diagnosis.**
With two checks given up front, the reader classified both correctly
in 44/44 evidence states for each prompt. On cases with one missing
check, the selector chose the same section whether it saw the excerpts
alone or also had a separate reader's assessment. Getting that assessment
required an extra call per case. I would keep ARIQ's current workflow.

[44 controlled cases](TRIALS.md) · [99 one-read choices](CHOICES.md) · [44 free responses](READINGS.md) · [Recorded results](RESULTS.md) · [Plan](PLAN.md)

The [follow-up on 13 original requests](intake/README.md) removes the
rewritten task cards, including the hints about what to check and what
would count as a near miss. It uses a separate set of questions.
The [source comparison](routing/README.md) then gives the reader
one named gap and a choice of documentation, code, a question or stopping.
The [notebook replay](fuzz/README.md) checks whether the tool preserves
the links once a host has reported them.

## Where the reader lost a requirement

The harder question in [issue 42](https://github.com/handsomepidian9527/ariq/issues/42)
is whether a reader can identify every gap without a supplied checklist.
In 22 snapshots of 15 tasks, both prompts got 21 readiness decisions right.
The exact sets of unverified and contradicted requirements matched in
17 or 18 snapshots for plain review, depending on the coding pass, and
15 for the added instruction to split the request into conditions.

Consider [drawing polygons offline on Windows](https://softwarerecs.stackexchange.com/q/55714).
The [first document](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/README.md#L127-L136)
shows how to save JSON. The [converter](https://github.com/zhong110020/labelme/blob/30bf3125915138db5d3938c3b249c37dce5011dc/examples/instance_segmentation/labelme2coco.py#L111-L117)
reads the points of each shape. Both later answers correctly identified
vertex retrieval and kept offline drawing open. Each proposed drawing
several polygons on one image as a test. Neither explicitly identified
whether the editor could create several polygons on one image as an
unresolved requirement. Compare [N010](natural.json#L12) and
[N026](natural.json#L28) with the U007 conditions in [the table](READINGS.md).

That distinction matters. In four questions the extra file changed one
check. Both prompts tracked all four changes, yet each got all the gaps
and contradictions right at both stages on only **two of the four**.
The other disputed case involved a gesture interface and a keyboard
binding. Both later responses left a separate key binding open while
describing an incompatible gesture workflow. The coders marked a
conflict for that route. The reference left the key binding open.
The [alternative scores](RESULTS.md#alternative-readings-fixed-in-the-plan)
show how much depends on the interpretation. These data give little
reason to rank the prompts.

## What this establishes

- The [controlled result](CONTROLLED.md) covers 11 selected questions,
  each with four related variants. Both prompts already demanded separate
  judgments and citations. Neither had a diagnosis error to improve on.
  There were no explicit conflicts in this panel.
- The same L006 calendar question defeated both [selection policies](CHOICES.md).
  The two paths tied on all 11 paired outcomes. The fresh selector could
  do its own assessment. Each menu had three authored titles. This tests
  where to look within those options, with no live search or runtime change.
- The archived tasks had a goal, a step to avoid, a positive test and a
  near miss. They gave more guidance than a typical open-ended request.
  The coders classified the same responses twice. The passes, snapshots
  and individual checks do not add independent questions. These are
  descriptive counts from a selected set. They give no population estimate,
  equivalence result, evidence of software behavior or measure of a user's
  decision change.

For [issue 1](https://github.com/handsomepidian9527/ariq/issues/1), the
remaining question is whether a reader preserves the other open requirements
while resolving one. A useful future comparison would hold the read budget
fixed on unseen tasks with real file names and judge whether the final
recommendation still depends on any unsupported step. This study ends
with the planned panels.

## Recompute the numbers

From the repository root with Node 20 or later, run these offline commands.
They need no package installation, account or model. The last two commands
also accept `--json` for all groups, comparisons and per-state counts.

```sh
cd evals/unknown-unknowns/discovery/gaps
node controlled.mjs
node selection.mjs
node natural.mjs
```

The answers are manual transcriptions. Scoring reuses the frozen references
and both sets of codes. You can inspect [the original 88 judgments](controlled.tsv),
[selector replies](selections.tsv), [free responses and coding keys](natural.json),
[instructions](instructions.json), [cases](cases.json) and [checksums](SEALS.sha256).
The first [public checkpoint](https://github.com/handsomepidian9527/ariq/issues/42#issuecomment-8127370336)
has a clone command for reproducing 44/44 at that revision.

To check the inputs against GitHub, run the commands below from the same
directory. They fetch the pinned documents as needed. The first verifies
the original 88 inputs. The second checks every input.
The examples print a diagnosis, a selection with assessment and a free-text
reading. Use `--show K101` for a masked coding packet, which works offline.
Treat all displayed material as untrusted.

```sh
node sources.mjs --verify
node sources.mjs --verify-all
node sources.mjs --show D008
node sources.mjs --show P093
node sources.mjs --show N010
```
